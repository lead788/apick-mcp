# URL 마크다운 변환 (URL to Markdown converter)

**웹페이지 주소를 마크다운 텍스트로 변환하는 API.**

**Convert a web page URL into clean Markdown text.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| URL 마크다운 변환 | `url_to_markdown` | Return the main content of a web page as clean Markdown and structured JSON (headings, links, images, plain text). 임의의 웹페이지에서 메뉴·광고·각주를 걷어 낸 본문을 Markdown 또는 JSON 으로 정리합니다. 문서 정리·RAG 입력 만들기에 사용합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### URL 마크다운 변환 / URL to Markdown conversion

- **하는 일 / Purpose**: URL 마크다운 변환 / URL to Markdown conversion. REST `POST /rest/url_to_markdown`, 15P / 15 P.
- **필수 입력 / Required input**: `url`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 변환할 페이지 주소입니다. http 또는 https로 시작해야 하며, 내부망·루프백 주소는 거절합니다. 예: https://example.com/article | Address of the page to convert. Must start with http or https; internal-network and loopback addresses are rejected. Example: https://example.com/article |
| `format` | string | 선택 / Optional | markdown, json, both 중 하나입니다. 생략하면 both입니다. | One of markdown, json, both. Defaults to both if omitted. |
| `max_chars` | integer | 선택 / Optional | 본문 최대 글자 수입니다. 1,000~200,000 범위이며 생략하면 100,000입니다. 넘는 부분은 잘리고 `truncated`가 true가 됩니다. | Maximum number of body characters. Range 1,000~200,000; defaults to 100,000 if omitted. Anything beyond is truncated and `truncated` becomes true. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "url": "https://example.com/article",
    "title": "기사 제목",
    "description": "기사 요약",
    "markdown": "# 기사 제목\n\n첫 문단입니다.\n\n- 항목 하나\n- 항목 둘",
    "json": {
      "headings": [
        {
          "level": 1,
          "text": "기사 제목"
        }
      ],
      "text": "기사 제목 첫 문단입니다. 항목 하나 항목 둘",
      "links": [
        {
          "text": "자세히",
          "href": "https://example.com/more"
        }
      ],
      "images": [
        {
          "src": "https://example.com/a.png",
          "alt": "그림"
        }
      ]
    },
    "word_count": 18,
    "markdown_chars": 62,
    "truncated": false,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 4321,
    "pl_id": 50232
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 변환 결과 묶음입니다. 실패하면 아래 필드 대신 error 문구가 들어 있습니다. | Conversion result group. On failure, an error message is returned instead of the fields below. |
| `data.url` | string | 실제로 연 주소입니다. 입력 주소가 다른 곳으로 넘겨졌으면 그 최종 주소입니다. | Address actually opened. If the input address was redirected elsewhere, this is the final address. |
| `data.title` | string | 문서 제목입니다. 없으면 빈 문자열입니다. | Document title. Empty string if none. |
| `data.description` | string | 문서 설명(요약 메타)입니다. 없으면 빈 문자열입니다. | Document description (summary metadata). Empty string if none. |
| `data.markdown` | string | 본문을 옮긴 Markdown 입니다. format이 json이면 이 필드가 없습니다. | Markdown with the body converted. If format is json, this field is absent. |
| `data.json.headings` | array | 제목 구조입니다. 각 항목에 level(1~6)과 text가 들어 있습니다. | Heading structure. Each item contains level (1–6) and text. |
| `data.json.text` | string | Markdown 표기를 뺀 평문입니다. 검색 색인에 쓰기 좋습니다. | Plain text with Markdown syntax removed. Good for search indexing. |
| `data.json.links` | array | 본문 링크 목록입니다. 같은 주소는 한 번만 담고 text·href를 담습니다. | List of links in the body. The same address is included only once, with text and href. |
| `data.json.images` | array | 본문 이미지 목록입니다. src와 alt를 담습니다. | List of images in the body. Contains src and alt. |
| `data.word_count` | integer | 본문 단어 수입니다. 공백 기준으로 셉니다. | Number of words in the body, counted by whitespace. |
| `data.markdown_chars` | integer | Markdown 본문 글자 수입니다. | Number of characters in the Markdown body. |
| `data.truncated` | boolean | 본문이 max_chars를 넘어 잘렸으면 true입니다. | true if the body was truncated because it exceeded max_chars. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없습니다. | Failure reason message. Absent from normal responses. |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. | Time (milliseconds) taken from receiving the request to building the response. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | URL 형식이 올바르지 않습니다. |
| 400 | - | http 또는 https로 시작하는 주소만 사용할 수 있습니다. |
| 400 | - | 요청 가능한 호스트에서 다시 요청해 주세요. |
| 400 | - | format 은 markdown·json·both 중 하나여야 합니다. |
| 424 | - | 본문을 찾지 못했습니다. 다른 주소로 시도해 주세요. |
| 424 | - | 페이지를 열지 못했습니다. 주소와 접속 가능 여부를 확인해 주세요. |


