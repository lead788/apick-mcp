# PDF·문서 변환 (PDF and document conversion)

**HTML·DOCX를 PDF로, PDF를 DOCX·이미지로 바꾸고 PDF를 합치는 API.**

**Convert HTML/DOCX to PDF, PDF to DOCX/images, and merge PDFs.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| HTML을 PDF로 변환 | `html_to_pdf` | Render HTML code into a PDF file. HTML 코드를 렌더링해 PDF 파일로 변환합니다. HTML 문자열을 입력하면 변환된 PDF 파일을 반환합니다. |
| DOCX를 PDF로 변환 | `docx_to_pdf` | Convert a DOCX (Word) file to a PDF file. DOCX 파일을 PDF 파일로 변환해 반환합니다. DOC, XLSX, PPTX, HWP, HWPX 파일도 주소의 확장자가 맞으면 받습니다. |
| PDF를 DOCX로 변환 | `pdf_to_docx` | Convert a PDF file to a DOCX (Word) file. PDF 파일을 DOCX 파일로 변환해 반환합니다. PDF 형식의 파일만 허용됩니다. |
| PDF를 이미지로 변환 | `pdf_to_image` | Convert each page of a PDF file to PNG images, returned as a ZIP archive. PDF 파일의 각 페이지를 PNG 이미지로 변환하고 ZIP 파일로 묶어 반환합니다. PDF 형식의 파일만 허용됩니다. |
| PDF 합치기 | `pdf_merge` | Merge two PDF files into one. 두 개의 PDF 파일을 순서대로 하나의 PDF 파일로 합쳐 반환합니다. PDF 형식의 파일만 허용됩니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### HTML을 PDF로 변환 / Convert HTML to PDF

- **하는 일 / Purpose**: HTML을 PDF로 변환 / Convert HTML to PDF. REST `POST /rest/html_to_pdf`, 30P / 30 P.
- **필수 입력 / Required input**: `html`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/docx_to_pdf \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F docx=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `html` | string | 필수 / Required | PDF로 만들 HTML 코드 전체입니다. 공백만 있으면 중단됩니다. 한글이 깨지지 않도록 `<meta charset="utf-8">`를 넣는 것을 권장합니다. | The entire HTML code to turn into a PDF. It is aborted if it contains only whitespace. Including `<meta charset="utf-8">` is recommended so Korean text is not garbled. |
| `pagination` | integer | 선택 / Optional | 페이지 번호 표시 여부입니다. `1`: 표시, `0` 또는 생략: 표시하지 않음. | Whether to show page numbers. `1`: show, `0` or omitted: do not show. |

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
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### DOCX를 PDF로 변환 / Convert DOCX to PDF

- **하는 일 / Purpose**: DOCX를 PDF로 변환 / Convert DOCX to PDF. REST `POST /rest/docx_to_pdf`, 80P / 80 P.
- **필수 입력 / Required input**: `docx`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/pdf_to_docx \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F pdf=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `docx` | file | 필수 / Required | 변환할 문서 파일 한 개입니다. DOCX가 아닌 형식은 50MB까지 받습니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### PDF를 DOCX로 변환 / Convert PDF to DOCX

- **하는 일 / Purpose**: PDF를 DOCX로 변환 / Convert PDF to DOCX. REST `POST /rest/pdf_to_docx`, 30P / 30 P.
- **필수 입력 / Required input**: `pdf`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/pdf_to_image \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F pdf=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `pdf` | file | 필수 / Required | 변환할 PDF 파일 한 개입니다. | A single PDF file to convert. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 변환에 성공한 것입니다. | 1 means the conversion succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다(페이지 수 × 페이지당 요금). | Points deducted for this request (number of pages x per-page rate). |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### PDF를 이미지로 변환 / Convert PDF to images

- **하는 일 / Purpose**: PDF를 이미지로 변환 / Convert PDF to images. REST `POST /rest/pdf_to_image`, 15P / 15 P.
- **필수 입력 / Required input**: `pdf`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/pdf_merge \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F pdf1=@./sample.jpg \
  -F pdf2=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `pdf` | file | 필수 / Required | 이미지로 바꿀 PDF 파일 한 개입니다. 모든 페이지를 변환합니다. | A single PDF file to convert to images. All pages are converted. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 변환을 시작해 ZIP을 보내는 중입니다. | 1 means conversion has started and the ZIP is being sent. |
| `ms` | integer | 변환을 시작하기까지 걸린 시간(밀리초)입니다. | Time taken to start the conversion (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | PDF 이미지 변환을 완료하지 못했습니다. |
| 424 | - | 변환 결과가 비어 있습니다. 다른 문서로 다시 요청해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### PDF 합치기 / Merge PDF files

- **하는 일 / Purpose**: PDF 합치기 / Merge PDF files. REST `POST /rest/pdf_merge`, 15P / 15 P.
- **필수 입력 / Required input**: `pdf1`, `pdf2`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `pdf1` | file | 필수 / Required | 결과에서 가장 앞에 올 PDF 파일입니다. | The PDF file that comes first in the result. |
| `pdf2` | file | 필수 / Required | 두 번째로 이어 붙일 PDF 파일입니다. | The PDF file to append second. |
| `pdf3` | file | 선택 / Optional | 세 번째 PDF 파일입니다. 더 합치려면 `pdf4`, `pdf5` … 처럼 번호를 이어서 보냅니다. | The third PDF file. To merge more, continue numbering as `pdf4`, `pdf5`, and so on. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 합치기에 성공한 것입니다. | 1 means the merge succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다(전체 페이지 수 × 페이지당 요금). | Points deducted for this request (total number of pages x per-page rate). |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |


