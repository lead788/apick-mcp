# 이미지·PDF 워터마크 삽입과 조회 (Image and PDF watermarking)

**눈에 보이는 워터마크와 보이지 않는 워터마크를 이미지·PDF에 넣고 확인하는 API.**

**Add visible or invisible watermarks to images and PDFs and read invisible ones back.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 비가시성 워터마크 삽입 | `set_watermark` | Embed an invisible watermark code into an image. 원본 이미지에 보이지 않는 워터마크 코드를 삽입한 PNG 이미지를 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |
| 비가시성 워터마크 조회 | `get_watermark` | Read the invisible watermark code embedded in an image. 이미지에 삽입된 비가시성 워터마크 코드를 조회해 JSON 으로 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |
| PDF 워터마크 삽입 | `draw_watermark_pdf` | Draw a visible text watermark across every page of a PDF file. PDF 파일 전체 페이지에 텍스트 워터마크를 삽입한 PDF 를 반환합니다. 글자 크기·색상·투명도·각도·밀집도·적용 영역을 조절할 수 있으며, PDF 형식의 파일만 허용됩니다. |
| 이미지 워터마크 삽입 | `draw_watermark_image` | Draw a visible text watermark across an image. 이미지 파일에 텍스트 워터마크를 삽입한 PNG 이미지를 반환합니다. 글자 크기·색상·투명도·밀집도를 조절할 수 있으며, PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 비가시성 워터마크 삽입 / Invisible watermark insertion

- **하는 일 / Purpose**: 비가시성 워터마크 삽입 / Invisible watermark insertion. REST `POST /rest/set_watermark`, 10P / 10 P.
- **필수 입력 / Required input**: `code`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_watermark \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"image_url":"sample-image_url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `code` | integer | 필수 / Required | 삽입할 워터마크 코드 (1 ~ 21,767,823,359 사이의 숫자) | Watermark code to insert (a number from 1 to 21,767,823,359) |
| `image_url` | string | 선택 / Optional | image_url | image_url |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 삽입에 성공한 것입니다. | 1 means the insertion succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 코드는 1 ~ 21,767,823,359 사이의 숫자만 입력 가능합니다. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 비가시성 워터마크 조회 / Invisible watermark lookup

- **하는 일 / Purpose**: 비가시성 워터마크 조회 / Invisible watermark lookup. REST `POST /rest/get_watermark`, 10P / 10 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/draw_watermark_pdf \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"wm":"sample-wm"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image_url` | string | 선택 / Optional | image_url | image_url |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": 1541577,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 1034,
    "pl_id": 8250799
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 결과 | Query result |
| `data.result` | integer | 이미지에서 읽은 숫자 코드입니다. 삽입 때 보낸 code와 같은지 비교하세요. | Numeric code read from the image. Compare it with the code sent at insertion. |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### PDF 워터마크 삽입 / PDF watermark insertion

- **하는 일 / Purpose**: PDF 워터마크 삽입 / PDF watermark insertion. REST `POST /rest/draw_watermark_pdf`, 10P / 10 P.
- **필수 입력 / Required input**: `wm`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/draw_watermark_image \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"wm":"sample-wm"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `wm` | string | 필수 / Required | 워터마크 문자열 (최대 30자) | Watermark string (up to 30 characters) |
| `font_size` | integer | 선택 / Optional | 워터마크 글자 크기 (8 ~ 30, 기본값 10) | Watermark font size (8 to 30, default 10) |
| `color` | string | 선택 / Optional | 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) | Watermark color HEX (000000 to FFFFFF, default EEEEEE) |
| `opacity` | number | 선택 / Optional | 워터마크 투명도 (0 ~ 1, 기본값 0.05) | Watermark opacity (0 to 1, default 0.05) |
| `angle` | integer | 선택 / Optional | 워터마크 각도 (0 ~ 360, 기본값 35) | Watermark angle (0 to 360, default 35) |
| `density` | integer | 선택 / Optional | 워터마크 글자 밀집도 (100 ~ 200, 기본값 150) | Watermark character density (100 to 200, default 150) |
| `width` | integer | 선택 / Optional | 워터마크 적용 너비 (0 ~ 2000, 기본값 550, A4 기준) | Watermark width (0 to 2000, default 550, A4 basis) |
| `height` | integer | 선택 / Optional | 워터마크 적용 높이 (0 ~ 2000, 기본값 800, A4 기준) | Watermark height (0 to 2000, default 800, A4 basis) |
| `pdf_url` | string | 선택 / Optional | pdf_url | pdf_url |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 처리에 성공한 것입니다. | 1 means processing succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 마킹 문자는 최대 30자까지 허용됩니다. |
| 424 | - | opacity·angle·font_size·density·width·height 값은 … 값만 허용됩니다. |
| 400 | - | PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |

### 이미지 워터마크 삽입 / Image watermark insertion

- **하는 일 / Purpose**: 이미지 워터마크 삽입 / Image watermark insertion. REST `POST /rest/draw_watermark_image`, 10P / 10 P.
- **필수 입력 / Required input**: `wm`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `wm` | string | 필수 / Required | 워터마크 문자열 (최대 30자) | Watermark string (up to 30 characters) |
| `font_size` | integer | 선택 / Optional | 워터마크 글자 크기 (10 ~ 100, 기본값 10) | Watermark font size (10 to 100, default 10) |
| `color` | string | 선택 / Optional | 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) | Watermark color HEX (000000 to FFFFFF, default EEEEEE) |
| `opacity` | number | 선택 / Optional | 워터마크 투명도 (0 ~ 1, 기본값 0.5) | Watermark opacity (0 to 1, default 0.5) |
| `density` | integer | 선택 / Optional | 워터마크 글자 밀집도 (5 ~ 15, 기본값 10) | Watermark character density (5 to 15, default 10) |
| `image_url` | string | 선택 / Optional | image_url | image_url |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 처리에 성공한 것입니다. | 1 means processing succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 마킹 문자는 최대 30자까지 허용됩니다. |
| 424 | - | opacity·font_size·density 값은 … 값만 허용됩니다. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |


