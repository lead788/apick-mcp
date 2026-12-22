// stdio <-> Streamable HTTP bridge for the APICK MCP server.
//
// APICK serves MCP over Streamable HTTP at https://apick.app/mcp/{server}. Clients that
// speak remote HTTP should connect there directly. This bridge exists for clients that
// only launch local stdio processes.
//
// It is a pump, not a protocol implementation: every JSON-RPC message read from stdin is
// forwarded verbatim, and every message the server returns is written verbatim to stdout.
// Capability and version negotiation, tool schemas and errors are all handled end to end
// by the client and the server.

export const DEFAULT_ENDPOINT = 'https://apick.app/mcp';

// 기능·상품·서비스별 서버 이름(예: web-llmstxt, biz-detail). 경로 한 칸만 허용한다.
export const SERVER_NAME = /^[a-z0-9][a-z0-9-]{0,63}$/;
export function isServerName(name) {
	return typeof name === 'string' && SERVER_NAME.test(name);
}

// 대표 분야 서버. 이 밖의 기능·상품·서비스별 서버 목록은 https://apick.app/mcp-servers/ 에 있다.
export const SERVERS = [
	'all',
	'business',
	'identity',
	'ocr',
	'finance',
	'web',
	'web-data',
	'convert',
	'vision',
	'ai',
	'subagent'
];

// A key must never reach stdout, stderr or an error message.
export function redact(text, apiKey) {
	if (!text) return text;
	let out = String(text);
	if (apiKey) out = out.split(apiKey).join('***');
	return out.replace(/(Bearer\s+)[\w.\-]+/gi, '$1***');
}

// Streamable HTTP replies with either a single JSON body or an SSE stream carrying one or
// more JSON-RPC messages. Both shapes reduce to "a list of messages".
function parseEventStream(text) {
	const messages = [];
	for (const block of text.split(/\r?\n\r?\n/)) {
		const data = block
			.split(/\r?\n/)
			.filter((line) => line.startsWith('data:'))
			.map((line) => line.slice(5).trim())
			.join('\n');
		if (!data) continue;
		try {
			messages.push(JSON.parse(data));
		} catch {
			// Keep-alive or comment frame - nothing to forward.
		}
	}
	return messages;
}

export function createBridge(options = {}) {
	const server = options.server || 'all';
	if (server === 'skills') throw new Error('SKILLS_MOVED: https://reqeo.com/mcp/skills — 계정·포인트·인증키는 별개입니다. Accounts, points and API keys are separate.');
	const apiKey = options.apiKey || '';
	const endpoint = (options.endpoint || DEFAULT_ENDPOINT).replace(/\/+$/, '') + '/' + server;
	const fetchImpl = options.fetch || globalThis.fetch;
	const write = options.write || ((line) => process.stdout.write(line + '\n'));
	const warn = options.warn || ((line) => process.stderr.write(line + '\n'));

	// The gateway is stateless, but honour a session id and the negotiated protocol
	// version if the server ever starts sending them.
	let sessionId = null;
	let protocolVersion = null;

	function headers() {
		const h = {
			'content-type': 'application/json',
			accept: 'application/json, text/event-stream',
			'user-agent': 'apick-mcp-bridge'
		};
		if (apiKey) h.authorization = 'Bearer ' + apiKey;
		if (sessionId) h['mcp-session-id'] = sessionId;
		if (protocolVersion) h['mcp-protocol-version'] = protocolVersion;
		return h;
	}

	function remember(message) {
		const negotiated = message && message.result && message.result.protocolVersion;
		if (negotiated) protocolVersion = negotiated;
	}

	async function send(message) {
		let res;
		try {
			res = await fetchImpl(endpoint, {
				method: 'POST',
				headers: headers(),
				body: JSON.stringify(message)
			});
		} catch (err) {
			return fail(message, -32001, 'Cannot reach ' + endpoint + ': ' + redact(err.message, apiKey));
		}

		const incomingSession = res.headers.get && res.headers.get('mcp-session-id');
		if (incomingSession) sessionId = incomingSession;

		let body;
		try {
			body = await res.text();
		} catch (err) {
			return fail(message, -32001, 'Connection to ' + endpoint + ' dropped: ' + redact(err.message, apiKey));
		}
		if (!body) {
			// 202 for notifications and responses - nothing to forward. A request still needs a reply.
			if (res.ok && !isRequest(message)) return;
			return fail(message, -32002, 'Empty response (HTTP ' + res.status + ') from ' + endpoint);
		}

		const contentType = (res.headers.get && res.headers.get('content-type')) || '';
		let messages;
		if (contentType.includes('text/event-stream')) {
			messages = parseEventStream(body);
		} else {
			try {
				const parsed = JSON.parse(body);
				messages = Array.isArray(parsed) ? parsed : [parsed];
			} catch {
				return fail(message, -32002, 'HTTP ' + res.status + ' from ' + endpoint + ': unexpected response body');
			}
		}

		// stdout carries JSON-RPC only; a gateway error body is turned into a JSON-RPC error below.
		let answered = false;
		for (const out of messages) {
			if (!out || typeof out !== 'object' || out.jsonrpc !== '2.0') continue;
			let reply = out;
			if (isRequest(message) && ('result' in out || 'error' in out)) {
				// A gateway failure comes back with id null; the waiting request only matches its own id.
				if (out.id === null && out.error) reply = { ...out, id: message.id };
				if (answered && reply.id === message.id) continue;
				answered = true;
			}
			remember(reply);
			write(JSON.stringify(reply));
		}
		if (!answered && isRequest(message)) {
			return fail(message, -32002, 'No JSON-RPC reply (HTTP ' + res.status + ') from ' + endpoint);
		}
	}

	function isRequest(message) {
		return Boolean(message && typeof message.method === 'string' && message.id !== undefined && message.id !== null);
	}

	// Only a request (one carrying an id) can be answered with an error; a failed
	// notification is reported on stderr so the client is not left waiting on a reply.
	function fail(message, code, text) {
		const detail = redact(text, apiKey);
		if (message && message.id !== undefined && message.id !== null) {
			write(JSON.stringify({ jsonrpc: '2.0', id: message.id, error: { code, message: detail } }));
		} else {
			warn('apick-mcp: ' + detail);
		}
	}

	// Newline-delimited JSON in, newline-delimited JSON out.
	function handleLine(line) {
		const trimmed = line.trim();
		if (!trimmed) return Promise.resolve();
		let message;
		try {
			message = JSON.parse(trimmed);
		} catch {
			warn('apick-mcp: ignoring unparseable input line');
			return Promise.resolve();
		}
		return send(message);
	}

	function attach(input) {
		// Only the new chunk is scanned for newlines; a large line arrives in many chunks.
		let parts = [];
		const pending = new Set();
		input.setEncoding('utf8');
		input.on('data', (chunk) => {
			let start = 0;
			let index;
			while ((index = chunk.indexOf('\n', start)) !== -1) {
				parts.push(chunk.slice(start, index));
				const line = parts.join('');
				parts = [];
				start = index + 1;
				const task = handleLine(line).catch((err) => warn('apick-mcp: ' + redact(err.message, apiKey)));
				pending.add(task);
				task.finally(() => pending.delete(task));
			}
			if (start < chunk.length) parts.push(chunk.slice(start));
		});
		return new Promise((resolve) => {
			input.on('end', async () => {
				const rest = parts.join('');
				if (rest.trim()) await handleLine(rest).catch(() => {});
				await Promise.allSettled([...pending]);
				resolve();
			});
		});
	}

	return { endpoint, attach, handleLine };
}
