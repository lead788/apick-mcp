# 부동산종합보고서 PDF 자동 생성 (Korean real estate comprehensive report PDF generator)

**지번 정보로 토지·건물 대장 정보와 도면을 모은 부동산종합보고서(PDF)를 만드는 API.**

**Generate a comprehensive Korean real estate report PDF from a parcel address.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 부동산종합보고서 생성 접수 | (REST 전용 / REST only) | - |
| 보고서 작업 상태 조회 | (REST 전용 / REST only) | - |
| 완성된 보고서 PDF 내려받기 | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 부동산종합보고서 생성 접수 / Comprehensive real estate report job request

- **하는 일 / Purpose**: 부동산종합보고서 생성 접수 / Comprehensive real estate report job request. REST `POST /rest/realestate_report_jobs`, 건당 100P(접수 시 예약, 완료 시 확정, 실패 시 환불) / 건당 100P(접수 시 예약, 완료 시 확정, 실패 시 환불).
- **필수 입력 / Required input**: `bjd_code`, `bonbun`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/realestate_report_jobs/status \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"job_id":"JOB_ID"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `bjd_code` | string | 필수 / Required | 법정동코드 10자리 | Legal-dong code, 10 digits |
| `bonbun` | string | 필수 / Required | 지번 본번 | Lot main number |
| `bubun` | string | 선택 / Optional | 지번 부번 | Lot sub number |
| `division` | string | 선택 / Optional | 1(대지, 기본) 또는 2(산) | 1 (land, default) or 2 (mountain) |
| `address` | string | 선택 / Optional | 표시용 주소(최대 200자) | Display address (up to 200 characters) |
| `idempotency_key` | string | 선택 / Optional | 같은 요청의 중복 접수를 막는 키 | Key that prevents duplicate submission of the same request |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 보고서 작업 상태 조회 / Report job status lookup

- **하는 일 / Purpose**: 보고서 작업 상태 조회 / Report job status lookup. REST `POST /rest/realestate_report_jobs/status`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/realestate_report_jobs/pdf \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"job_id":"JOB_ID"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 완성된 보고서 PDF 내려받기 / Download completed report PDF

- **하는 일 / Purpose**: 완성된 보고서 PDF 내려받기 / Download completed report PDF. REST `POST /rest/realestate_report_jobs/pdf`, 추가 요금 없음 / 추가 요금 없음.
- **필수 입력 / Required input**: `job_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
// application/pdf 파일 본문(Buffer)을 돌려줍니다.
```


