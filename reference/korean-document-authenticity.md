# 등본·외국인등록증 진위 확인(이미지·PDF) (Korean document authenticity check from image or PDF)

**주민등록등본과 외국인등록증 이미지·PDF의 진위를 확인하는 API.**

**Check whether a resident register copy or alien registration card image or PDF is authentic.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주민등록등본 진위 확인(이미지·PDF) | `identi_card_image4` | Verify the authenticity of a Korean resident registration certificate from an image or PDF file. 주민등록등본 이미지 또는 PDF 파일을 업로드하면 문서확인번호 등 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 |
| 외국인등록증 진위 확인(이미지·PDF) | `identi_card_image5` | Verify the authenticity of a Korean alien registration card (residence card) from an image or PDF file. 외국인등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. card_sn(뒷면 일련번호 11자리)은 선택 입력이며, 2011-01-01 이후 발급된 등록증은 필수입니다 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주민등록등본 진위 확인(이미지·PDF) / Resident registration copy verification (image or PDF)

- **하는 일 / Purpose**: 주민등록등본 진위 확인(이미지·PDF) / Resident registration copy verification (image or PDF). REST `POST /rest/identi_card_image/4`, 60P / 60 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identi_card_image/5 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"card_sn":"sample-card_sn","image_url":"sample-image_url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image_url` | string | 선택 / Optional | image_url | image_url |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 110370,
    "type": 4,
    "result": 1,
    "msg": "",
    "parsed": {
      "doc_num1": "1234",
      "doc_num2": "5678",
      "doc_num3": "9012",
      "doc_num4": "3456",
      "type": 1
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 5712,
    "pl_id": 115877
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 값을 읽지 못해 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission because values could not be read. |
| `data.type` | integer | 신분증·문서 종류입니다. 이 API는 항상 4(주민등록등본)입니다. | ID/document type. This API always returns 4 (주민등록등본, resident registration certificate). |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 실제 발급된 등본0: 일치하는 발급 문서 없음2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청) | Verification result. Treat it as authenticity verified only when it is 1. 1: Actually issued certificate 0: No matching issued document 2: Could not determine (check the msg guidance and request again) 3: Processing timed out (request again shortly) |
| `data.msg` | string | 결과 안내 문구입니다. 빈 문자열일 수 있으므로 판정은 문구가 아니라 result 값으로 하세요. | Result message. It may be an empty string, so decide based on the result value, not the message. |
| `data.parsed` | object | 파일에서 읽은 값입니다. 판정에 쓴 값이 무엇인지 확인하거나, 실패했을 때 어느 항목을 읽지 못했는지 확인할 때 씁니다. 읽지 못한 항목은 null입니다. | Values read from the file. Use them to check which values were used for the verdict, or which item could not be read on failure. Items that could not be read are null. |
| `data.parsed.doc_num1` | string | 읽은 문서확인번호 첫째 구획 4자리입니다. | First 4-digit segment of the document verification number that was read. |
| `data.parsed.doc_num2` | string | 읽은 문서확인번호 둘째 구획 4자리입니다. | Second 4-digit segment of the document verification number that was read. |
| `data.parsed.doc_num3` | string | 읽은 문서확인번호 셋째 구획 4자리입니다. | Third 4-digit segment of the document verification number that was read. |
| `data.parsed.doc_num4` | string | 읽은 문서확인번호 넷째 구획 4자리입니다. | Fourth 4-digit segment of the document verification number that was read. |
| `data.parsed.type` | integer | 판정에 쓴 발급 경로 구분입니다. 파일 입력은 항상 1(인터넷으로 발급한 등본)입니다. | Issuance channel used for the verdict. For file input it is always 1 (certificate issued online). |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없으며, 값이 있으면 아래 오류 응답 표에서 원인과 조치를 확인하세요. | Failure reason message. Absent from normal responses; if present, check the error response table below for the cause and action. |
| `data.success` | integer | 처리 상태입니다. 1이면 판정이 끝난 정상 응답, 0이면 실패 응답(요금 차감 없음)입니다. | Processing status. 1 is a normal response with a finished verdict; 0 is a failure response (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. true여도 진위 판정은 data.result로 따로 확인해야 합니다. | Whether the request was received and processed normally. Even if true, check data.result separately for the verification verdict. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | - | 이미지 또는 PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | JPG 이미지로 변환한 뒤 다시 보내 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 외국인등록증 진위 확인(이미지·PDF) / Alien registration card verification (image or PDF)

- **하는 일 / Purpose**: 외국인등록증 진위 확인(이미지·PDF) / Alien registration card verification (image or PDF). REST `POST /rest/identi_card_image/5`, 60P / 60 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `card_sn` | string | 선택 / Optional | 뒷면 일련번호 (11자리). 2011-01-01 이후 발급분은 필수 | Back-side serial number (11 digits). Required for those issued on or after 2011-01-01 |
| `image_url` | string | 선택 / Optional | image_url | image_url |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 110371,
    "type": 5,
    "result": 1,
    "msg": "",
    "parsed": {
      "name": "HONG GILDONG",
      "rrn1": "900101",
      "rrn2": "5******",
      "rrn": "9001015******",
      "made_date": "2020-01-01",
      "card_sn": "12345678901"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 5712,
    "pl_id": 115878
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 값을 읽지 못해 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission because values could not be read. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 5(외국인등록증)입니다. | ID type. This API always returns 5 (alien registration card). |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치0: 불일치2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청) | Verdict. Treat the verification as passed only when it is 1.1: Match0: Mismatch2: Verdict could not be determined (check the msg guidance, then request again)3: Processing timed out (request again shortly) |
| `data.msg` | string | 결과 안내 문구입니다. 등록번호·발급일자 같은 입력값이 함께 들어 있을 수 있으므로 화면이나 로그에 그대로 남기지 마세요. 판정은 result 값으로 하세요. | Result message. It may include input values such as the registration number and issue date, so do not leave it as-is on screen or in logs. Base the verdict on the result value. |
| `data.parsed` | object | 파일에서 읽은 값입니다. 판정에 쓴 값이 무엇인지 확인하거나, 실패했을 때 어느 항목을 읽지 못했는지 확인할 때 씁니다. 읽지 못한 항목은 null입니다. | Values read from the file. Use them to check which values were used for the verdict, or which item could not be read on failure. Items that could not be read are null. |
| `data.parsed.name` | string | 읽은 성명입니다. 판정에는 쓰이지 않습니다. | Name that was read. Not used for the verdict. |
| `data.parsed.rrn1` | string | 읽은 외국인등록번호 앞 6자리입니다. | First 6 digits of the alien registration number that was read. |
| `data.parsed.rrn2` | string | 읽은 외국인등록번호 뒤 7자리입니다. 저장·로그에 남기지 마세요. 문서 예시는 가린 값입니다. | Last 7 digits of the alien registration number that was read. Do not store or log it. The documentation example is a masked value. |
| `data.parsed.rrn` | string | 읽은 외국인등록번호 13자리입니다. 판정에 이 값을 씁니다. | 13-digit alien registration number that was read. This value is used for the verdict. |
| `data.parsed.made_date` | string | 읽은 발급일자입니다. 10자리(YYYY-MM-DD)입니다. | Issue date that was read. 10 characters (YYYY-MM-DD). |
| `data.parsed.card_sn` | string | 요청에 보낸 뒷면 일련번호입니다. 보내지 않았다면 빈 문자열입니다. | Back-side serial number sent in the request. Empty string if not sent. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없으며, 값이 있으면 아래 오류 응답 표에서 원인과 조치를 확인하세요. | Failure reason message. Absent from normal responses; if present, check the error response table below for the cause and action. |
| `data.success` | integer | 처리 상태입니다. 1이면 판정이 끝난 정상 응답, 0이면 실패 응답(요금 차감 없음)입니다. | Processing status. 1 is a normal response with a finished verdict; 0 is a failure response (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. true여도 진위 판정은 data.result로 따로 확인해야 합니다. | Whether the request was received and processed normally. Even if true, check data.result separately for the verification verdict. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | - | 이미지 또는 PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | JPG 이미지로 변환한 뒤 다시 보내 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 424 | - | 하이코리아 외국인등록증/거소증 유효확인 서비스가 잠정 중단됐습니다. 재개 시 하이코리아 공지사항으로 안내됩니다. |


