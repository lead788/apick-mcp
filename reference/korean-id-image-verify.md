# 신분증 이미지 진위확인 (Korean ID image authenticity verification)

**신분증 사진을 올리면 판독 후 진위를 확인하는 API.**

**Verify Korean ID authenticity directly from an ID photo.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주민등록증 이미지 진위확인 | `identi_card_image1` | Verify the authenticity of a Korean resident registration card from an image or PDF file. 주민등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| 운전면허증 이미지 진위확인 | `identi_card_image2` | Verify the authenticity of a Korean driver license from an image or PDF file. The ghost(serial) number read from the card is also checked against the official record. 운전면허증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다 |
| 여권 이미지 진위확인 | `identi_card_image3` | Verify the authenticity of a Korean passport from an image or PDF file. 여권 인적사항면 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주민등록증 이미지 진위확인 / ID card image verification

- **하는 일 / Purpose**: 주민등록증 이미지 진위확인 / ID card image verification. REST `POST /rest/identi_card_image/1`, 60P / 60 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identi_card_image/2 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 주민등록증 앞면 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. | A single image (JPG, PNG, etc.) or PDF file of the front of the resident registration card. Up to 50MB; for PDFs, only the first page is checked. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 122050,
    "type": 1,
    "result": 1,
    "msg": "",
    "parsed": {
      "name": "홍길동",
      "rrn1": "900101",
      "rrn2": "1******",
      "date": "20230101"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 4700,
    "pl_id": 129505
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 값을 읽지 못해 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission because values could not be read. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 1(주민등록증)입니다. | ID document type. Always 1 (resident registration card) for this API. |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치0: 불일치2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청) | Verdict. Treat the verification as passed only when it is 1.1: Match0: Mismatch2: Verdict could not be determined (check the msg guidance, then request again)3: Processing timed out (request again shortly) |
| `data.msg` | string | 결과 안내 문구입니다. 빈 문자열일 수 있으므로 판정은 문구가 아니라 result 값으로 하세요. | Result message. It may be an empty string, so decide based on the result value, not the message. |
| `data.parsed` | object | 파일에서 읽은 값입니다. 판정에 쓴 값이 무엇인지 확인하거나, 실패했을 때 어느 항목을 읽지 못했는지 확인할 때 씁니다. 읽지 못한 항목은 null입니다. | Values read from the file. Use them to check which values were used for the verdict, or which item could not be read on failure. Items that could not be read are null. |
| `data.parsed.name` | string | 읽은 성명입니다. | Name read. |
| `data.parsed.rrn1` | string | 읽은 주민등록번호 앞 6자리입니다. | First 6 digits of the resident registration number read. |
| `data.parsed.rrn2` | string | 읽은 주민등록번호 뒤 7자리입니다. 저장·로그에 남기지 마세요. 문서 예시는 가린 값입니다. | Last 7 digits of the resident registration number read. Do not store them or leave them in logs. Examples in the documentation are masked values. |
| `data.parsed.date` | string | 읽은 발급일자입니다. 숫자 8자리(YYYYMMDD)입니다. | Issue date read. 8 digits (YYYYMMDD). |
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

### 운전면허증 이미지 진위확인 / Driver's license image verification

- **하는 일 / Purpose**: 운전면허증 이미지 진위확인 / Driver's license image verification. REST `POST /rest/identi_card_image/2`, 60P / 60 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identi_card_image/3 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 운전면허증 앞면 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. | A single image (JPG, PNG, etc.) or PDF file of the front of the driver's license. Up to 50MB; for PDFs, only the first page is checked. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 124343,
    "type": 2,
    "result": 1,
    "msg": "운전면허 정보가 일치합니다.",
    "ghost_match": 1,
    "parsed": {
      "name": "홍길동",
      "birth_y": "1990",
      "birth_m": "01",
      "birth_d": "01",
      "rrn1": "900101",
      "rrn2": "1******",
      "licen_no0": "11",
      "licen_no1": "22",
      "licen_no2": "333333",
      "licen_no3": "44",
      "ghost_num": "1A2B3C"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 4319,
    "pl_id": 132194
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 값을 읽지 못해 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission because values could not be read. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 2(운전면허증)입니다. | ID document type. Always 2 (driver's license) for this API. |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치0: 불일치(면허번호·인적사항 또는 암호일련번호가 맞지 않음. ghost_match로 구분)2: 판정 확인 실패(HTTP 424, 잠시 후 다시 요청)3: 처리 시간 초과(HTTP... | Verdict. Treat the verification as passed only when it is 1.1: Match0: Mismatch (license number/personal details or encrypted serial number do not match. Distinguish using ghost_match)2: Verdict check failed (HTTP 424, request again shortly)3: Processing timed out (HTTP... |
| `data.msg` | string | 결과 안내 문구입니다. 일치면 "운전면허 정보가 일치합니다.", 불일치면 result 0과 함께 불일치 안내 문구가 오며 빈 문자열일 수도 있습니다. 판정은 result와 ghost_match로 하세요. | Result message. For a match: "운전면허 정보가 일치합니다."; for a mismatch, a mismatch message is returned with result 0 and may be an empty string. Decide using result and ghost_match. |
| `data.ghost_match` | integer | 이미지에서 읽은 암호일련번호의 일치 여부입니다. 판정이 끝난 응답(result 0·1)에만 들어가며, 암호일련번호를 읽지 못하면 필드가 없습니다.1: 일치0: 불일치result는 면허번호·인적사항 판정이고, 암호일련번호는 이 필드로 따로 확인하세요. | Whether the encrypted serial number read from the image matches. Included only in responses with a finished verdict (result 0·1); the field is absent if the encrypted serial number could not be read.1: Match0: Mismatchresult is the verdict for the license number and personal details; check the encrypted serial number separately with this field. |
| `data.parsed` | object | 파일에서 읽은 값입니다. 판정에 쓴 값이 무엇인지 확인하거나, 실패했을 때 어느 항목을 읽지 못했는지 확인할 때 씁니다. 읽지 못한 항목은 null입니다. | Values read from the file. Use them to check which values were used for the verdict, or which item could not be read on failure. Items that could not be read are null. |
| `data.parsed.name` | string | 읽은 성명입니다. | Name read. |
| `data.parsed.birth_y` | string | 읽은 생년월일의 연도 4자리입니다. | Year of birth read (4 digits). |
| `data.parsed.birth_m` | string | 읽은 생년월일의 월 2자리입니다. | Month of birth read (2 digits). |
| `data.parsed.birth_d` | string | 읽은 생년월일의 일 2자리입니다. | Day of birth read (2 digits). |
| `data.parsed.rrn1` | string | 읽은 주민등록번호 앞 6자리입니다. | First 6 digits of the resident registration number read. |
| `data.parsed.rrn2` | string | 읽은 주민등록번호 뒤 7자리입니다. 저장·로그에 남기지 마세요. 문서 예시는 가린 값입니다. | Last 7 digits of the resident registration number read. Do not store them or leave them in logs. Examples in the documentation are masked values. |
| `data.parsed.licen_no0` | string | 읽은 면허번호 첫째 구획 2자리입니다. | First group of the license number read (2 digits). |
| `data.parsed.licen_no1` | string | 읽은 면허번호 둘째 구획 2자리입니다. | Second group of the license number read (2 digits). |
| `data.parsed.licen_no2` | string | 읽은 면허번호 셋째 구획 6자리입니다. | Third group of the license number read (6 digits). |
| `data.parsed.licen_no3` | string | 읽은 면허번호 넷째 구획 2자리입니다. | Fourth group of the license number read (2 digits). |
| `data.parsed.ghost_num` | string | 읽은 암호일련번호입니다. 판독에 성공하면 이 값으로 암호일련번호 일치 여부까지 판정하며, 판독하지 못하면 빈 값이고 면허번호·인적사항만 판정합니다. | Encrypted serial number read. If reading succeeds, the verdict also includes whether the encrypted serial number matches; if it could not be read, it is empty and only the license number and personal details are judged. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없으며, 값이 있으면 아래 오류 응답 표에서 원인과 조치를 확인하세요. | Failure reason message. Absent from normal responses; if present, check the error response table below for the cause and action. |
| `data.success` | integer | 처리 상태입니다. 1이면 판정이 끝난 정상 응답, 0이면 실패 응답(요금 차감 없음)입니다. | Processing status. 1 is a normal response with a finished verdict; 0 is a failure response (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. true여도 진위 판정은 data.result로 따로 확인해야 합니다. | Whether the request was received and processed normally. Even if true, check data.result separately for the verification verdict. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | - | 이미지 또는 PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | JPG 이미지로 변환한 뒤 다시 보내 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 조회 결과를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 여권 이미지 진위확인 / Passport image verification

- **하는 일 / Purpose**: 여권 이미지 진위확인 / Passport image verification. REST `POST /rest/identi_card_image/3`, 60P / 60 P.
- **필수 입력 / Required input**: `image`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 여권 인적사항면(사진이 있는 면) 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. | A single image (JPG, PNG, etc.) or PDF file of the passport data page (the page with the photo). Up to 50MB; for PDFs, only the first page is checked. |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
{
  "data": {
    "ic_id": 125556,
    "type": 3,
    "result": 1,
    "msg": "여권정보가 일치 합니다.",
    "parsed": {
      "name": "홍길동",
      "pass_num": "M12345678",
      "made_date": "20230101",
      "exp_date": "20330101",
      "birth_date": "19900101",
      "pass_code": "M12345678<KOR9001011M3301011<<<<<<<<<<<<<<00"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 5786,
    "pl_id": 133627
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 값을 읽지 못해 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission because values could not be read. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 3(여권)입니다. | ID document type. Always 3 (passport) for this API. |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치(유효한 여권)0: 불일치 또는 유효하지 않은 여권2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청) | Verdict. Treat the verification as passed only when it is 1.1: Match (valid passport)0: Mismatch or invalid passport2: Verdict could not be determined (check the msg guidance, then request again)3: Processing timed out (request again shortly) |
| `data.msg` | string | 결과 안내 문구입니다. 예: "여권정보가 일치 합니다." 빈 문자열일 수 있으므로 판정은 문구가 아니라 result 값으로 하세요. | Result message. Example: "여권정보가 일치 합니다." It may be an empty string, so decide based on the result value, not the message. |
| `data.parsed` | object | 파일에서 읽은 값입니다. 판정에 쓴 값이 무엇인지 확인하거나, 실패했을 때 어느 항목을 읽지 못했는지 확인할 때 씁니다. 읽지 못한 항목은 null입니다. | Values read from the file. Use them to check which values were used for the verdict, or which item could not be read on failure. Items that could not be read are null. |
| `data.parsed.name` | string | 읽은 한글 성명입니다. | Korean name read. |
| `data.parsed.pass_num` | string | 읽은 여권번호입니다. | Passport number read. |
| `data.parsed.made_date` | string | 읽은 발급일입니다. 숫자 8자리(YYYYMMDD)입니다. | Issue date read. 8 digits (YYYYMMDD). |
| `data.parsed.exp_date` | string | 읽은 기간만료일입니다. 숫자 8자리(YYYYMMDD)입니다. | Expiry date read. 8 digits (YYYYMMDD). |
| `data.parsed.birth_date` | string | 읽은 생년월일입니다. 숫자 8자리(YYYYMMDD)입니다. | Date of birth read. 8 digits (YYYYMMDD). |
| `data.parsed.pass_code` | string | 인적사항면 맨 아래 영문·숫자 코드(MRZ)에서 읽은 문자열입니다. 여권번호·생년월일이 들어 있으므로 저장·로그에 주의하세요. | String read from the bottom letter/digit code (MRZ) of the personal details page. It contains the passport number and date of birth, so handle storage and logs with care. |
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


