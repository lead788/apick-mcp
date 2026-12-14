# 한국어 웹 검색 (Korean web search)

**네이버·다음·구글을 한 번에 검색하고 사이트 안 검색까지 하는 동기 API.**

**Search Naver, Daum and Google at once, then search inside a site — synchronously.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 여러 검색엔진 통합 검색 | `web_search` | 네이버·다음·구글에서 검색해 제목·링크·스니펫을 요청 안에서 바로 돌려줍니다. 검색, 네이버, 다음, 구글, 웹 검색 API. |
| 사이트 안 검색 | `web_site_search` | 사이트맵·링크에서 검색어가 들어간 URL을 찾아 상위 몇 건의 본문을 가져옵니다. 사이트 검색, 본문, 웹 데이터 API. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server. REST·Firecrawl·Jina 호환 경로(`POST /rest/web_search`, `/rest/v1/search`, `/rest/v2/search`, `GET /rest/s/<query>`, `GET /rest/jina/search?q=`)로도 같은 결과를 받습니다.

## 사용법 / Usage

모든 검색 도구는 동기 응답입니다. 호출 한 번에 결과를 돌려주고, 결과가 없으면 과금하지 않습니다(0P). / All search tools are synchronous and charge 0P when empty.

### 여러 검색엔진 통합 검색

- **하는 일 / Purpose**: 여러 검색엔진 통합 검색. REST `POST /rest/web_search`, 건당 20P, 결과가 없으면 0P / 20P per query, 0P when empty.
- **필수 입력 / Required input**: `query`.

**MCP 호출 예 / MCP example**

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"web_search","arguments":{"query":"에이픽","sources":["naver","google"],"limit":10}}}
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 검색어(한글 가능, 1~200자). | Search query (Korean allowed, 1~200 chars). |
| `sources` | array | 선택 / Optional | naver·daum·google 중 선택(기본 셋 다). | One or more of `naver`, `daum`, `google` (default: all). |
| `limit` | integer | 선택 / Optional | 결과 수(1~30, 기본 10). | Result count (1~30, default 10). |
| `site` | string | 선택 / Optional | 특정 사이트로 좁히는 도메인(예: gov.kr). | Restrict results to a domain (e.g. `gov.kr`). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked.

```json
{
  "data": {
    "success": true,
    "query": "에이픽",
    "total": 1,
    "data": [
      { "url": "https://example.com/news/1", "title": "예시 뉴스 제목", "description": "검색 결과 설명 ...", "source": "naver", "source_label": "네이버" }
    ],
    "results": [
      { "url": "https://example.com/news/1", "title": "예시 뉴스 제목", "description": "검색 결과 설명 ...", "source": "naver", "source_label": "네이버" }
    ],
    "errors": []
  },
  "api": { "cost": 20, "success": true, "ms": 1240 }
}
```

### 사이트 안 검색

- **하는 일 / Purpose**: 사이트 안 검색. REST `POST /rest/web_site_search`, 건당 80P / 80P.
- **필수 입력 / Required input**: `url`, `search`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 사이트 첫 화면 주소. | Site start URL. |
| `search` | string | 필수 / Required | 찾을 문자열. | Text to search for. |
| `limit` | integer | 선택 / Optional | 본문을 가져올 페이지 수(1~10, 기본 3). | Pages to fetch (1~10, default 3). |

**응답 샘플 / Sample response**

```json
{
  "data": {
    "success": true,
    "origin": "https://example.com",
    "matched": 4,
    "pages": [
      { "url": "https://example.com/news/1", "title": "예시 뉴스", "markdown": "# 본문 ...", "status_code": 200 }
    ],
    "source": "sitemap"
  },
  "api": { "cost": 80, "success": true, "ms": 1240 }
}
```

**오류 / Errors**

| 코드 Code | 의미 | Meaning |
| --- | --- | --- |
| `WEB_SEARCH_EMPTY` | 모든 소스에서 결과가 0건(`errors` 에 남음, 0P). | No results from any source (in `errors`, 0P). |
| `WEB_INPUT_INVALID` | 검색어·인자 형식 오류. | Invalid query or parameter. |
| `INSUFFICIENT_POINTS` | 포인트 부족. | Not enough points. |
