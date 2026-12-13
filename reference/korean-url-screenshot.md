# URL 화면캡처·HTML 추출 (URL screenshot and HTML extraction)

**웹 페이지의 화면 캡처와 HTML을 가져오는 API.**

**Capture a screenshot or fetch the HTML of a web page.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| URL 화면캡처 | `url_screenshot` | Capture a screenshot of a web page and return it as a JPEG image. 입력한 URL의 화면을 캡처해 JPEG 이미지로 반환합니다. |
| URL HTML 추출 | `url_html` | Fetch a web page and return its rendered HTML source. 입력한 URL의 페이지를 열어 HTML을 추출해 반환합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### URL 화면캡처 / URL screenshot capture

- **하는 일 / Purpose**: URL 화면캡처 / URL screenshot capture. REST `POST /rest/url_screenshot`, 10P / 10 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/url_html \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 캡처할 페이지의 전체 주소입니다. `https://`까지 포함해서 보냅니다. 예: `https://www.naver.com/`, `https://example.com/event` | Full address of the page to capture, including `https://`. Example: `https://www.naver.com/`, `https://example.com/event` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "error": "요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
    "success": 0
  },
  "api": {
    "success": true,
    "cost": 0,
    "ms": 3120
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `본문` | file | 성공하면 JPEG 이미지 파일 본문입니다. | On success, the body of the JPEG image file. |
| `Content-Disposition` | string | 응답 헤더입니다. attachment; filename=output.jpeg입니다. | Response header. Value is attachment; filename=output.jpeg. |
| `success` | integer | 응답 헤더입니다. 성공하면 1입니다. | Response header. 1 on success. |
| `cost` | integer | 응답 헤더입니다. 차감된 포인트입니다. | Response header. Points deducted. |
| `ms` | integer | 응답 헤더입니다. 처리 시간(밀리초)입니다. | Response header. Processing time in milliseconds. |
| `msg` | string | 응답 헤더입니다. 캡처 결과 안내 문구이며 URL 인코딩되어 있으므로 디코딩해서 읽습니다. | Response header. Capture result message, URL-encoded; decode it before reading. |

### URL HTML 추출 / URL HTML extraction

- **하는 일 / Purpose**: URL HTML 추출 / URL HTML extraction. REST `POST /rest/url_html`, 10P / 10 P.
- **필수 입력 / Required input**: `url`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | HTML을 가져올 페이지의 전체 주소입니다. `https://`까지 포함해서 보냅니다. 예: `https://apick.app`, `https://example.com/news/1001` | Full address of the page to fetch HTML from, including `https://`. Example: `https://apick.app`, `https://example.com/news/1001` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "search_result_page": "https://apick.app/",
    "html": "<!DOCTYPE html><html lang=\"ko\"><head><meta charset=\"utf-8\"><title>에이픽</title></head><body>…</body></html>",
    "illegal_score": 2,
    "illegal_category": "none",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 4551,
    "pl_id": 3022117
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.html` | string | 페이지의 HTML 전체입니다. 크기가 큰 페이지는 수 MB가 될 수 있습니다. | Full HTML of the page. Large pages can be several MB. |
| `data.search_result_page` | string | 최종 페이지 주소입니다. 리디렉션이 있었다면 요청한 url과 다릅니다. | Final page URL. Differs from the requested url if there was a redirect. |
| `data.illegal_score` | integer | 페이지가 성인·도박·불법 복제·마약·사기 같은 불법·유해 서비스를 제공하거나 광고할 가능성 점수(0~100)입니다. 클수록 가능성이 높습니다. | Score (0-100) for the likelihood that the page offers or advertises illegal or harmful services such as adult content, gambling, piracy, drugs, or fraud. Higher means more likely. |
| `data.illegal_category` | string | 점수가 50 이상일 때 가장 가까운 범주입니다. adult·gambling·piracy·drugs·fraud·other_crime, 해당 없으면 none입니다. 응답에 없을 수도 있으니 없으면 illegal_score만으로 판단하세요. | Closest category when the score is 50 or higher: adult, gambling, piracy, drugs, fraud, other_crime, or none if not applicable. May be absent from the response; if so, judge by illegal_score alone. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. 시간 초과로 실패하면 3입니다. | 1 means the request was processed normally and billed. 3 if it failed due to timeout. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |


