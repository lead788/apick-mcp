import assert from 'node:assert/strict';
import test from 'node:test';
import { createBridge } from '../src/bridge.js';
import { readFileSync } from 'node:fs';

test('신분증 structuredContent 오류 코드를 변경 없이 전달한다', async () => {
	const output = [];
	const serverMessage = {
		jsonrpc: '2.0', id: 7,
		result: {
			isError: true,
			content: [{ type: 'text', text: '[422] IDENTITY_TEXT_UNREADABLE' }],
			structuredContent: { error_code: 'IDENTITY_TEXT_UNREADABLE', error: '글자를 읽지 못했습니다.' }
		}
	};
	const bridge = createBridge({
		server: 'identity',
		write: (line) => output.push(JSON.parse(line)),
		fetch: async () => new Response(JSON.stringify(serverMessage), { status: 200, headers: { 'content-type': 'application/json' } })
	});
	await bridge.handleLine(JSON.stringify({ jsonrpc: '2.0', id: 7, method: 'tools/call', params: { name: 'identity_document_id_card', arguments: {} } }));
	assert.deepEqual(output, [serverMessage]);
});

test('공개 메타데이터는 대상 1051개·Convert 63개·AI 35개와 이미지 작업 계약에 일치한다', () => {
	const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
	const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
	const tools = readFileSync(new URL('../TOOLS.md', import.meta.url), 'utf8');
	assert.equal(pkg.version, '5.47.0');
	assert.match(pkg.description, /1050 Korean data, AI, image & video tools/);
	assert.match(readme, /\| \[AI · LLM\]\(TOOLS\.md#ai\) \| `https:\/\/apick\.app\/mcp\/ai` \| 35 \|/);
	assert.match(tools, /\| \*\*All 통합\*\* \| `\/mcp\/all` \| \*\*1051\*\* \|/);
	assert.match(tools, /`https:\/\/apick\.app\/mcp\/business` — 826 tools/);
	assert.match(tools, /`https:\/\/apick\.app\/mcp\/web` — 72 tools/);
	assert.doesNotMatch(tools, /`check_pccc`/);
	assert.doesNotMatch(readme, /`check_pccc`/);
	assert.match(tools, /\| `birthday` \| `string` \| \*\*필수 \/ required\*\* \| 생년월일 8자리/);
	assert.match(tools, /\| `tx_id` \| `string` \| \*\*필수 \/ required\*\* \| req_pccc/);
	assert.match(tools, /조회된 개인통관고유부호가 없습니다/);
	assert.doesNotMatch(tools, /`auth_key`/);
	assert.doesNotMatch(tools, /인증번호 6자리/);
	assert.match(tools, /`https:\/\/apick\.app\/mcp\/convert` — 63 tools/);
	assert.match(tools, /`https:\/\/apick\.app\/mcp\/ai` — 35 tools/);
	for (const name of ['image_generate','image_edit','image_batch_create','image_batch_status','image_batch_result']) assert.match(tools, new RegExp('`'+name+'`'));
	assert.doesNotMatch(tools, /image_batch_cancel/);
	assert.match(tools, /최대 28,000자/);
	assert.match(tools, /접수된 작업은 취소할 수 없습니다/);
	assert.doesNotMatch(tools.split('### `image_edit`')[1].split('\n### ')[0], /mask_url/);
	assert.doesNotMatch(tools, /output_compression/);
	assert.match(tools, /reference_image_url/);
	assert.match(tools, /image_count/);
	assert.match(tools, /`quality`별 장당 고정가입니다\. `basic`\(기본\) 40P, `advanced`\(고급\) 350P, `premium`\(최고급\) 1,400P/);
	assert.doesNotMatch(tools + readme, /(?<!회|매출)원가(?!입)|×\s?1\.[24](?![\d배])|cost\s?×\s?(the pinned )?exchange|cost plus \d+%|markup_percent|per million tokens/i);
	for (const retired of ['ai_' + 'image_generation', 'person_' + 'detection', 'car_' + 'detection']) {
		assert.doesNotMatch(readme, new RegExp(retired));
		assert.doesNotMatch(tools, new RegExp(retired));
	}
	assert.doesNotMatch(readme, /`tts`(?!_jobs)|text-to-speech|음성합성\(TTS\)/i);
	assert.doesNotMatch(tools, /`tts`(?!_jobs)|text-to-speech|음성합성\(TTS\)/i);
	for (const name of ['tts_jobs_create', 'tts_jobs_status', 'tts_jobs_cancel', 'tts_jobs_result', 'tts_jobs_subtitles', 'tts_gemini_create', 'tts_openai_create', 'tts_options']) {
		assert.match(readme, new RegExp('`' + name + '`'));
		assert.match(tools, new RegExp('`' + name + '`'));
	}
	assert.match(tools, /재다운로드할 수 없습니다/);
	assert.match(tools, /MP3\(`audio\/mpeg`\)/);
	assert.match(tools, /`waiting` 또는 `processing` 상태에서 취소/);
	assert.match(readme, /already performed paid work is settled/);
	assert.doesNotMatch(tools, /완료된 ZIP 결과/);
	assert.match(readme, /MP3와 ASS 자막은 서로 독립된 1회용 원본/);
	assert.match(tools, /최대 2,000자/);
	for(const section of tools.matchAll(/### `(tts[^`]+)`([\s\S]*?)(?=\n### |$)/g))assert.doesNotMatch(section[2], /20,000자/);
	assert.match(tools, /ASS 타이밍 자막/);
	assert.match(readme, /8MB/);
	assert.match(readme, /허용 IP가 공란이면 제한 없이/);
	for (const document of ['외국인등록증', '영주증', '외국국적동포 국내거소신고증']) {
		assert.match(readme, new RegExp(document));
		assert.match(tools, new RegExp(document));
	}
	assert.match(tools, /마스킹만 지원하며 진위확인 Tool의 범위에는 포함되지 않습니다/);
	assert.match(tools, /`google_lens_search`/);
	assert.match(tools, /`face_detection`/);
});

test('3.7.0 find_tools·stt artifact_filter·llm_chat relevance 계약이 문서화돼 있다', () => {
	const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
	const tools = readFileSync(new URL('../TOOLS.md', import.meta.url), 'utf8');
	const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
	// find_tools: all 서버 전용, 무료, 인증키 불필요, task 2~500자, limit 1~10(기본 5)
	const entry = tools.split('### `find_tools`')[1].split('\n---')[0];
	assert.match(entry, /읽기 전용 \/ read-only/);
	assert.match(entry, /server `all`/);
	assert.match(entry, /\| `task` \| `string` \| \*\*필수 \/ required\*\* \| [^\n]*2~500자/);
	assert.match(entry, /\| `limit` \| `integer` \| 선택 \/ optional \| [^\n]*1~10 \(기본 5\)/);
	for (const field of ['tools[].name', 'tools[].title', 'tools[].description', 'tools[].relevance', 'message']) assert.ok(entry.includes('`' + field + '`'), field);
	assert.match(entry, /`high` · `medium` · `low`/);
	assert.match(entry, /인증키 없이/);
	assert.match(readme, /### Find the right tool \/ 알맞은 Tool 찾기 — `find_tools`/);
	assert.match(readme, /works without an API key, and is available on the `all` server only/);
	assert.match(readme, /`bank_code`·`info`·`llm_models`·`find_tools`는 무료입니다/);
	assert.match(readme, /"name":"find_tools"/);
	// find_tools 는 all 전용이라 분야별 서버 수는 그대로다.
	assert.match(readme, /`https:\/\/apick\.app\/mcp\/convert` \| 63 \|/);
	assert.match(readme, /`https:\/\/apick\.app\/mcp\/ai` \| 35 \|/);
	// stt artifact_filter
	assert.match(tools, /\| `artifact_filter` \| `string` \| 선택 \/ optional \| [^\n]*`flag`, `remove` \|/);
	for (const field of ['segments[].suspect', 'artifact_filter.mode', 'artifact_filter.applied', 'artifact_filter.suspect_count', 'artifact_filter.removed']) assert.ok(tools.includes('`' + field + '`'), field);
	// llm_chat compact.strategy relevance
	assert.match(tools, /strategy: 'none'\(기본\) \\\| 'sliding_window' \\\| 'relevance'/);
	assert.match(changelog, /## 3\.7\.0[\s\S]*`find_tools`[\s\S]*`artifact_filter`[\s\S]*`relevance`[\s\S]*## 3\.6\.0/);
});

test('README 는 클라이언트 MCP 도구 대기 시간을 안내한다', () => {
	const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
	assert.match(readme, /Tool wait time \/ 도구 대기 시간/);
	assert.match(readme, /"timeout": 660000/);
	assert.match(readme, /MCP_TOOL_TIMEOUT=660000/);
	assert.match(readme, /최소 120초/);
});

test('문서 도구의 중첩 JSON과 요청 식별자를 그대로 전달한다', async()=>{ let sent;const output=[];const args={document_id:'test-document-id',version:2,request_id:'test-request-id',content:{type:'doc',content:[{type:'paragraph',content:[{type:'text',text:'한글'}]}]}};const bridge=createBridge({server:'convert',write:line=>output.push(JSON.parse(line)),fetch:async(url,options)=>{sent=JSON.parse(options.body);return new Response(JSON.stringify({jsonrpc:'2.0',id:8,result:{content:[{type:'text',text:'저장됨'}]}}),{headers:{'content-type':'application/json'}});}});await bridge.handleLine(JSON.stringify({jsonrpc:'2.0',id:8,method:'tools/call',params:{name:'document_update',arguments:args}}));assert.deepEqual(sent.params.arguments,args);assert.equal(sent.params.name,'document_update');assert.equal(output[0].id,8);});

test('문서 작업의 중첩 입력·예산·검증 결과를 변형하지 않는다',async()=>{
 const output=[],requests=[];const request={jsonrpc:'2.0',id:31,method:'tools/call',params:{name:'document_workflow_start',arguments:{text:'제안서',max_points:20,total_max_points:100,request_id:'document-request-01'}}};const reply={jsonrpc:'2.0',id:31,result:{content:[{type:'text',text:'접수됨'}],structuredContent:{job_id:'document-job-001',state:'queued',charged_points:0}}};const bridge=createBridge({server:'convert',write:line=>output.push(JSON.parse(line)),fetch:async(url,options)=>{requests.push(JSON.parse(options.body));return new Response(JSON.stringify(reply),{headers:{'content-type':'application/json'}});}});await bridge.handleLine(JSON.stringify(request));assert.deepEqual(requests[0],request);assert.deepEqual(output[0],reply);
});

test('서버 이름은 형식만 검사한다(기능·상품·서비스별 서버 허용)', async () => {
	const { isServerName, SERVERS } = await import('../src/bridge.js');
	for (const name of SERVERS) assert.equal(isServerName(name), true, name);
	for (const name of ['web-llmstxt', 'web-research', 'biz-detail', 'tool-ocr']) assert.equal(isServerName(name), true, name);
	for (const name of ['', '../all', 'Web', 'a/b', 'x'.repeat(65), '-all']) assert.equal(isServerName(name), false, name);
});

test('every request gets exactly one JSON-RPC reply even when the server misbehaves', async () => {
	const json = (body, status = 200) => new Response(body, { status, headers: { 'content-type': 'application/json' } });
	const broken = [
		() => new Response(new ReadableStream({ start(c) { c.error(new Error('reset')); } })),
		() => json('{"data":{"error":"too many"}}', 429),
		() => json(''),
		() => json('null'),
		() => new Response('data: {bad\n\n', { headers: { 'content-type': 'text/event-stream' } })
	];
	for (const respond of broken) {
		const lines = [];
		const bridge = createBridge({ fetch: async () => respond(), write: (line) => lines.push(JSON.parse(line)), warn: () => {} });
		await bridge.handleLine('{"jsonrpc":"2.0","id":7,"method":"tools/list"}');
		assert.equal(lines.length, 1);
		assert.equal(lines[0].id, 7);
		assert.ok(lines[0].error.code);
	}
});

test('a gateway error with a null id still answers the waiting request once', async () => {
	for (const body of ['{"jsonrpc":"2.0","id":null,"error":{"code":-32603,"message":"x"}}']) {
		const lines = [];
		const bridge = createBridge({ fetch: async () => new Response(body, { headers: { 'content-type': 'application/json' } }), write: (line) => lines.push(JSON.parse(line)), warn: () => {} });
		await bridge.handleLine('{"jsonrpc":"2.0","id":5,"method":"tools/list"}');
		assert.equal(lines.filter((line) => line.id === 5).length, 1);
	}
});
