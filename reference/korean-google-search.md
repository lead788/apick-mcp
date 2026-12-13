# 구글 검색 결과 조회 (Google search results API)

**키워드의 구글 검색 결과를 JSON 으로 받는 API.**

**Get Google search results as JSON by keyword.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 구글 검색 | `google_search` | Google keyword search: return web search results (link, title, snippet) for a keyword. 특정 키워드의 구글 검색 결과(링크·제목·요약)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 구글 검색 / Google web search

- **하는 일 / Purpose**: 구글 검색 / Google web search. REST `POST /rest/google_search`, 20P / 20 P.
- **필수 입력 / Required input**: `keyword`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 필수 / Required | 검색어입니다. 여러 단어는 공백으로 구분합니다. 500자를 넘는 부분은 잘라서 검색합니다. 예: `apick 주소 검색 API` | Search query. Separate multiple words with spaces. Anything beyond 500 characters is truncated before searching. Example: `apick 주소 검색 API` |
| `page` | integer | 선택 / Optional | 결과 페이지 번호 1~10입니다. 생략하거나 숫자가 아니면 1, 10보다 크면 10으로 조회합니다. 1페이지는 1~10번째, 2페이지는 11~20번째 결과입니다. | Result page number 1~10. If omitted or non-numeric, 1 is used; values above 10 are treated as 10. Page 1 is results 1~10, page 2 is results 11~20. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "search_result_page": "/workspace/tools/google-search",
    "items": [
      {
        "link": "https://apick.app/dev_guide/geo_standardize",
        "text1": "주소 정제·표준화 API - 에이픽",
        "text2": "지번·도로명 주소를 표준 표기와 지역 코드, 좌표, 우편번호로 바꿉니다."
      },
      {
        "link": "https://example.com/blog/address-api",
        "text1": "주소 검색 API 비교 정리",
        "text2": "주소 검색 API를 고를 때 확인할 점을 정리했습니다."
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 1553,
    "pl_id": 1595645
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.items[]` | array | 검색 결과 목록입니다. 페이지당 최대 10건이며 결과가 비어 있으면 빈 배열입니다. | List of search results. Up to 10 per page; an empty array if there are no results. |
| `data.items[].link` | string | 검색 결과 페이지의 주소(http·https)입니다. | Address of the search result page (http, https). |
| `data.items[].text1` | string | 검색 결과 제목입니다. | Search result title. |
| `data.items[].text2` | string | 검색 결과에 표시되는 요약 문장입니다. 없으면 빈 문자열입니다. | Summary sentence shown in the search result. Empty string if none. |
| `data.search_result_page` | string | 에이픽 웹 화면의 검색 페이지 경로입니다. 항상 같은 값이며 연동에는 쓰지 않아도 됩니다. | Search page path on the Apick web screen. Always the same value; you do not need to use it for integration. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. 실패하면 0입니다. | 1 means a normally processed, charged response. 0 on failure. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. 과금 문의 때 함께 알려 주세요. | Payment record number. Provide it when making billing inquiries. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |


