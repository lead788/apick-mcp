# 도메인 WHOIS·IP 조회 (Domain WHOIS and IP lookup)

**도메인 WHOIS, 도메인↔IP 조회와 IP 변경 이력을 제공하는 API.**

**Domain WHOIS, domain-to-IP and reverse IP lookup with IP history.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| WHOIS 조회 | `whois` | WHOIS lookup for a domain or IP address, returning registration and ownership information. 특정 도메인 또는 IP의 WHOIS(등록·소유) 정보를 조회합니다. .kr/.한국 도메인, 국내 IP, AS번호(예: AS9318)도 조회할 수 있습니다. |
| 도메인으로 IP 조회 | `nslookup` | Resolve a domain name to its currently registered IP addresses (DNS lookup). 도메인에 현재 등록된 IP 주소 목록을 조회합니다. 도메인 형식이 아닌 값은 오류로 응답합니다. |
| IP로 도메인 조회 | `reverse_ip` | Reverse IP lookup: list domains that have been hosted on a given IP address. 특정 IP에 등록된 도메인 이력 정보를 조회합니다. IP 주소 형식만 허용됩니다. |
| IP 변경 이력 조회 | `ip_history` | Look up the historical IP address changes of a domain. 도메인에 대한 IP 주소 변경 이력 정보를 조회합니다. 최상위 도메인 기준으로 조회되며 하위 도메인은 추적되지 않습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### WHOIS 조회 / WHOIS information lookup

- **하는 일 / Purpose**: WHOIS 조회 / WHOIS information lookup. REST `POST /rest/whois`, 100P / 100 P.
- **필수 입력 / Required input**: `address`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/nslookup \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"domain":"sample-domain"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 필수 / Required | 조회할 대상입니다. 다음 중 하나를 보냅니다.· 도메인: `example.com`, `example.co.kr`, `예시.한국` (`https://`·경로 없이)· IPv4 주소: `168.126.63.1`· 국내 IPv6 주소, 국내 AS번호: `AS9318`처럼 AS를 붙여서 | Target to look up. Send one of the following: · Domain: `example.com`, `example.co.kr`, `예시.한국` (without `https://` or a path) · IPv4 address: `168.126.63.1` · Domestic IPv6 address, domestic AS number: prefix with AS, like `AS9318` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": "> query : example.co.kr\n\n\n# KOREAN(UTF8)\n\n도메인이름                  : example.co.kr\n등록인                      : 홍길동\n책임자                      ...",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 100,
    "ms": 98,
    "pl_id": 1595643
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result` | string | WHOIS 텍스트 원문입니다. 줄바꿈(\n)으로 구분됩니다. .kr·.한국 도메인과 국내 IP·AS번호는 # KOREAN(UTF8) 구역과 # ENGLISH 구역이 함께 오며, 그 밖의 도메인은 영문 WHOIS 원문 형식입니다. | Raw WHOIS text. Separated by line breaks (\n). For .kr and .한국 domains and domestic IPs and AS numbers, a # KOREAN(UTF8) section and a # ENGLISH section are both returned; for other domains, it is in the English WHOIS raw format. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |

### 도메인으로 IP 조회 / IP lookup by domain

- **하는 일 / Purpose**: 도메인으로 IP 조회 / IP lookup by domain. REST `POST /rest/nslookup`, 10P / 10 P.
- **필수 입력 / Required input**: `domain`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/reverse_ip \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ip":"sample-ip"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `domain` | string | 필수 / Required | 조회할 도메인입니다. 예: `apick.app`, `www.example.co.kr`. `https://`·경로·포트·끝의 점은 빼고 호스트 이름만 보냅니다. 맨 앞 마디는 3자 이상이어야 하고, 그 뒤 마디(`.co`, `.kr` 등)는 영문자만 쓸 수 있습니다. 한글 도메인은 받지 않습니다. | Domain to look up. Example: `apick.app`, `www.example.co.kr`. Send only the host name, without `https://`, path, port, or trailing dot. The first label must be at least 3 characters, and the labels after it (`.co`, `.kr`, etc.) may contain letters only. Korean-language domains are not accepted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": [
      "203.0.113.10"
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 63,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result[]` | array | 도메인에 연결된 IPv4 주소 문자열 목록입니다. 여러 대의 서버를 쓰는 도메인은 여러 개가 옵니다. 연결된 주소가 없으면 빈 배열일 수 있습니다. | List of IPv4 address strings linked to the domain. Domains that use multiple servers return multiple entries. May be an empty array if there are no linked addresses. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### IP로 도메인 조회 / Domain lookup by IP

- **하는 일 / Purpose**: IP로 도메인 조회 / Domain lookup by IP. REST `POST /rest/reverse_ip`, 100P / 100 P.
- **필수 입력 / Required input**: `ip`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/ip_history \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"domain":"sample-domain"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `ip` | string | 필수 / Required | 조회할 IPv4 주소입니다. 예: `168.126.63.1`. IPv6와 도메인은 받지 않습니다. 도메인만 알면 먼저 도메인으로 IP 조회로 IP를 얻으세요. | IPv4 address to look up. Example: `168.126.63.1`. IPv6 and domains are not accepted. If you only know the domain, first get the IP with the IP lookup by domain. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "domain_count": "2",
    "domains": [
      {
        "name": "kns.kornet.net",
        "last_resolved": "2026-10-18"
      },
      {
        "name": "example.com",
        "last_resolved": "2025-03-02"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 100,
    "ms": 1071,
    "pl_id": 1595639
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.domain_count` | string | 찾은 도메인 수입니다. 숫자가 문자열로 옵니다(예: "2"). | Number of domains found. The number is returned as a string (e.g., "2"). |
| `data.domains[]` | array | 도메인 목록입니다. | Domain list. |
| `data.domains[].name` | string | 도메인 이름입니다. | Domain name. |
| `data.domains[].last_resolved` | string | 이 IP에 연결된 것이 마지막으로 확인된 날짜(YYYY-MM-DD)입니다. | Date (YYYY-MM-DD) when the link to this IP was last confirmed. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |

### IP 변경 이력 조회 / IP change history lookup

- **하는 일 / Purpose**: IP 변경 이력 조회 / IP change history lookup. REST `POST /rest/ip_history`, 100P / 100 P.
- **필수 입력 / Required input**: `domain`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `domain` | string | 필수 / Required | 이력을 조회할 등록 도메인입니다. 예: `apick.app`, `example.co.kr`. `https://`·경로는 빼고 보내며, 맨 앞 마디는 3자 이상이어야 합니다. 한글 도메인은 받지 않습니다. | Registered domain whose history to look up. Example: `apick.app`, `example.co.kr`. Send without `https://` or a path; the first label must be at least 3 characters. Korean-language domains are not accepted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "records": [
      {
        "ip": "203.0.113.10",
        "location": "Seoul - South Korea",
        "owner": "Example ISP",
        "lastseen": "2026-10-18"
      },
      {
        "ip": "203.0.113.25",
        "location": "Seoul - South Korea",
        "owner": "Example ISP",
        "lastseen": "2025-02-03"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 100,
    "ms": 1081,
    "pl_id": 1595642
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.records[]` | array | IP 이력 목록입니다. 보통 최근에 확인된 것부터 옵니다. 순서가 중요하면 lastseen으로 직접 정렬하세요. | IP history list. Usually starts from the most recently confirmed. If order matters, sort by lastseen yourself. |
| `data.records[].ip` | string | 도메인이 연결됐던 IPv4 주소입니다. | IPv4 address the domain was linked to. |
| `data.records[].location` | string | 그 IP의 위치 표기(영문)입니다. 예: Seoul - South Korea. | Location notation (in English) of that IP. Example: Seoul - South Korea. |
| `data.records[].owner` | string | 그 IP를 쓰는 통신사·호스팅 업체 이름(영문)입니다. | Name (in English) of the carrier or hosting company using that IP. |
| `data.records[].lastseen` | string | 그 IP 연결이 마지막으로 확인된 날짜(YYYY-MM-DD)입니다. | Date (YYYY-MM-DD) when that IP link was last confirmed. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |


