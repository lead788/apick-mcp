# JSON·base64 변환(엑셀·이미지) (JSON to Excel and base64 to image converter)

**JSON 데이터를 엑셀 파일로, base64 문자열을 이미지 파일로 바꾸는 API.**

**Convert JSON data to an Excel file and base64 strings to image files.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| JSON 데이터 엑셀 변환 | `json_to_excel` | Convert JSON data into an Excel (XLSX) file. JSON 데이터를 EXCEL(XLSX) 파일로 변환해 반환합니다. data_list 는 객체 배열([{"컬럼":"값", ...}, ...]) 또는 2차원 배열([[...], ...]) 형식을 지원합니다. |
| base64 이미지 변환 | `base64_to_image` | Decode a base64-encoded image string back into an image file. base64 로 인코딩된 이미지 문자열을 원본 이미지 파일로 디코딩해 반환합니다. "data:image/타입;base64," 접두어가 붙은 문자열도 허용됩니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### JSON 데이터 엑셀 변환 / JSON data to Excel conversion

- **하는 일 / Purpose**: JSON 데이터 엑셀 변환 / JSON data to Excel conversion. REST `POST /rest/json_to_excel`, 10P / 10 P.
- **필수 입력 / Required input**: `data_list`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/base64_to_image \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"base64":"sample-base64"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `data_list` | string | 필수 / Required | 변환할 데이터 목록. 객체 배열 또는 2차원 배열 (2차원 배열은 모든 행의 열 개수가 같아야 함) | List of data to convert. Array of objects or 2D array (for a 2D array, all rows must have the same number of columns) |
| `sheet_name` | string | 선택 / Optional | 엑셀 시트 이름 | Excel sheet name |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 파일 생성에 성공한 것입니다. | 1 means the file was created successfully. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다(셀 수 × 셀당 요금). | Points charged for this request (number of cells × fee per cell). |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### base64 이미지 변환 / Base64 to image conversion

- **하는 일 / Purpose**: base64 이미지 변환 / Base64 to image conversion. REST `POST /rest/base64_to_image`, 10P / 10 P.
- **필수 입력 / Required input**: `base64`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `base64` | string | 필수 / Required | 이미지 base64 문자열 (data:image/타입;base64, 접두어 허용) | Image base64 string (data:image/type;base64, prefix allowed) |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 변환에 성공한 것입니다. | 1 means the conversion succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |


