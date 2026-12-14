# 웹페이지 캡처+텍스트 좌표·URL 유사도 비교 (Web page capture with text boxes and URL similarity)

**웹페이지를 캡처해 글자 위치와 함께 돌려주고 두 URL 페이지의 유사도를 비교하는 API.**

**Capture a web page with text coordinates and compare the similarity of two URLs.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 웹페이지 캡처+텍스트 좌표 | `web_capture_extract` | Capture a full-page screenshot and return the on-screen text blocks with their x/y/width/height coordinates. 웹페이지 전체 화면 이미지와 화면에 보이는 제목·문단·목록·표의 글자와 위치를 함께 반환합니다. 이미지 위에 글자 위치를 표시하거나 화면 구성을 분석할 때 사용합니다. |
| URL 유사도 비교 | `url_similarity` | Compare two web pages and judge how similar they are. 입력한 두 사이트 페이지의 유사 여부를 분석해 유사도 결과를 반환합니다. 피싱·복제 사이트 판별 등에 활용할 수 있습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 웹페이지 캡처+텍스트 좌표 / Web page capture with text coordinates

- **하는 일 / Purpose**: 웹페이지 캡처+텍스트 좌표 / Web page capture with text coordinates. REST `POST /rest/web_capture_extract`, 20P / 20 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/url_similarity \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url1":"sample-url1","url2":"sample-url2"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 캡처할 페이지 주소 (http·https) | Page URL to capture (http or https) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "page": {
      "url": "https://example.com/",
      "title": "예시 페이지",
      "viewport": {
        "width": 1280,
        "height": 720
      },
      "document_size": {
        "width": 1280,
        "height": 2410
      }
    },
    "blocks": [
      {
        "tag": "h1",
        "text": "예시 페이지",
        "x": 64,
        "y": 120,
        "width": 420,
        "height": 48
      },
      {
        "tag": "p",
        "text": "첫 문단입니다.",
        "x": 64,
        "y": 188,
        "width": 980,
        "height": 24
      }
    ],
    "block_count": 2,
    "truncated": false,
    "image_base64": "/9j/4AAQSkZJRgABAQ...",
    "image_bytes": 184320,
    "image_format": "jpeg",
    "full_page": true,
    "warnings": [],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 6120,
    "pl_id": 50233
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 캡처 결과 묶음입니다. 실패하면 아래 필드 대신 error 문구가 들어 있습니다. | Capture result group. On failure, an error message is returned instead of the fields below. |
| `data.page` | object | 연 페이지 정보입니다. url, title, viewport(창 너비·높이), document_size(문서 전체 너비·높이)가 들어 있습니다. | Opened page info: url, title, viewport (window width and height) and document_size (full document width and height). |
| `data.blocks` | array | 화면에 보이는 글자 블록입니다. 각 항목에 tag(h1·p·li·td 등), text, x, y, width, height가 들어 있습니다. | Visible text blocks. Each item has tag (h1, p, li, td, …), text, x, y, width and height. |
| `data.block_count` | integer | 돌려준 글자 블록 수입니다. | Number of text blocks returned. |
| `data.truncated` | boolean | 글자 블록이 200개를 넘어 잘렸으면 true입니다. | true if the text blocks were cut off because there were more than 200. |
| `data.image_base64` | string | JPEG 이미지를 base64로 담은 값입니다. 2MB를 넘으면 null이고 warnings에 안내가 들어갑니다. | The JPEG image as base64. null if it exceeds 2 MB, with a note in warnings. |
| `data.image_bytes` | integer | 이미지 크기(바이트)입니다. 이미지를 싣지 않았으면 0입니다. | Image size in bytes. 0 if no image is included. |
| `data.image_format` | string | 이미지 형식입니다. 항상 jpeg입니다. | Image format. Always jpeg. |
| `data.full_page` | boolean | 전체 페이지를 담았으면 true입니다. 크기 때문에 화면에 보이는 영역만 담으면 false입니다. | true if the full page is captured; false if only the visible area was captured because of size. |
| `data.warnings` | array | 이미지를 싣지 못한 이유 같은 안내 문구입니다. 없으면 빈 배열입니다. | Notes such as why the image was not included. An empty array if none. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없습니다. | Failure reason message. Absent from normal responses. |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. | Time (milliseconds) taken from receiving the request to building the response. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | URL 형식이 올바르지 않습니다. |
| 400 | - | 요청 가능한 호스트에서 다시 요청해 주세요. |
| 424 | - | 페이지를 캡처하지 못했습니다. 주소와 접속 가능 여부를 확인해 주세요. |

### URL 유사도 비교 / URL similarity comparison

- **하는 일 / Purpose**: URL 유사도 비교 / URL similarity comparison. REST `POST /rest/url_similarity`, 10P / 10 P.
- **필수 입력 / Required input**: `url1`, `url2`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url1` | string | 필수 / Required | 비교할 첫 번째 페이지 URL | First page URL to compare |
| `url2` | string | 필수 / Required | 비교할 두 번째 페이지 URL | Second page URL to compare |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "style": 0,
    "structural": 0.1896551724137931,
    "total": 0.09482758620689655,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 4125,
    "pl_id": 99911
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.style` | number | 스타일(디자인) 유사도 0~1입니다. 1에 가까울수록 색·글꼴·배치 같은 스타일이 비슷합니다. | Style (design) similarity from 0 to 1. Closer to 1 means more similar colors, fonts and layout. |
| `data.structural` | number | HTML 구조 유사도 0~1입니다. 1에 가까울수록 태그 구성과 배치가 비슷합니다. | HTML structure similarity from 0 to 1. Closer to 1 means more similar tag structure and layout. |
| `data.total` | number | 전체 유사도 0~1입니다. 스타일과 구조 유사도를 함께 반영한 값입니다. | Overall similarity from 0 to 1, combining style and structure similarity. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. 시간 초과로 실패하면 3입니다. | 1 means the request was processed normally and billed. 3 if it failed due to timeout. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |


