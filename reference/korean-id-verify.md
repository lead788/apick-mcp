# 신분증 진위확인 (Korean ID card authenticity verification)

**주민등록증·운전면허증·여권·외국인등록증 진위를 확인하는 API.**

**Verify Korean resident ID, driver license, passport and alien registration card authenticity.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주민등록증 진위확인 | `identi_card1` | Verify the authenticity of a Korean resident registration card (jumin-deungnokjeung) using text input. 주민등록증의 기재 정보를 입력해 진위 여부를 확인합니다. name, rrn1, rrn2, date 네 항목을 모두 입력해야 하며, date는 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 |
| 운전면허증 진위확인 | `identi_card2` | Check Korean driver license number and personal details. ghost_num is optional: when sent (6 letters/digits), the match decision also covers the printed ghost(serial) number. 운전면허번호와 인적사항을 조회합니다. birth_y, birth_m, birth_ |
| 여권 진위확인 | `identi_card3` | Verify the authenticity of a Korean passport using text input. 여권의 기재 정보를 입력해 진위 여부를 확인합니다. name, pass_num, made_date, exp_date, birth_date 다섯 항목을 모두 입력해야 하며, 일자 세 항목은 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우 |
| 외국인등록증 진위확인 | `identi_card5` | Verify the authenticity of a Korean alien registration card (residence card) using text input. 외국인등록증의 기재 정보를 입력해 진위 여부를 확인합니다. rrn(외국인등록번호 13자리)과 made_date(발급일자 10자리, 예: 2020-01-01)는 필수이며, card_sn(뒷면 일련번호)은 입력 시 11자리여야 |
| 주민등록등본 진위 확인(텍스트) | `identi_card4` | Verify the authenticity of a Korean resident registration certificate (jumin-deungnok-deungbon) using text input. 주민등록등본·초본의 문서확인번호로 진위 여부를 확인합니다. 문서확인번호를 네 구획으로 나눈 doc_num1~doc_num4(마지막 구획은 4~5자리)와 발급 종류 type(1: 온라인 발급, |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주민등록증 진위확인 / ID card verification

- **하는 일 / Purpose**: 주민등록증 진위확인 / ID card verification. REST `POST /rest/identi_card/1`, 40P / 40 P.
- **필수 입력 / Required input**: `name`, `rrn1`, `rrn2`, `date`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identi_card/2 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"birth_y":"sample-birth_y","birth_m":"sample-birth_m","birth_d":"sample-birth_d","name":"sample-name","licen_no0":"sample-licen_no0","licen_no1":"sample-licen_no1","licen_no2":"sample-licen_no2","licen_no3":"sample-licen_no3"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 주민등록증 앞면에 적힌 성명(그림 1번)입니다. 한글 이름을 공백 없이 보냅니다. 예: 홍길동 | Name printed on the front of the resident registration card (figure no. 1). Send the Korean name without spaces. Example: 홍길동 |
| `rrn1` | string | 필수 / Required | 주민등록번호 앞 6자리(그림 2번)입니다. 하이픈 없이 숫자 6자리로 보냅니다. 예: 900101 | First 6 digits of the resident registration number (figure no. 2). Send exactly 6 digits without a hyphen. Example: 900101 |
| `rrn2` | string | 필수 / Required | 주민등록번호 뒤 7자리(그림 3번)입니다. 하이픈 없이 숫자 7자리로 보냅니다. 문서 예시는 뒷자리를 가린 값입니다. | Last 7 digits of the resident registration number (figure no. 3). Send exactly 7 digits without a hyphen. The documentation example uses a masked value. |
| `date` | string | 필수 / Required | 주민등록증 앞면 아래쪽의 발급일자(그림 4번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20230101. 점·하이픈·공백이 섞이면 입력 오류입니다. | Issue date at the bottom of the front of the resident registration card (figure no. 4). Send 8 digits (YYYYMMDD). Example: 20230101. Mixing in dots, hyphens, or spaces is an input error. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 99721,
    "type": 1,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 4032,
    "pl_id": 103894
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 입력 오류로 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission due to input errors. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 1입니다.1: 주민등록증2: 운전면허증3: 여권4: 주민등록등본5: 외국인등록증 | ID document type. Always 1 for this API.1: Resident registration card2: Driver's license3: Passport4: Resident registration extract5: Alien registration card |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치(유효한 주민등록증)0: 불일치(기재 내용 또는 발급일자가 다름)2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청)2·3은 판정이... | Verdict. Treat the verification as passed only when it is 1.1: Match (valid resident registration card)0: Mismatch (the entered details or issue date differ)2: Verdict could not be determined (check the msg guidance, then request again)3: Processing timed out (request again shortly)2·3 are the verdict... |
| `data.msg` | string | 결과 안내 문구입니다. 일치·불일치 응답에서는 빈 문자열일 수 있으므로, 판정은 문구가 아니라 result 값으로 하세요. | Result message. It may be an empty string for match/mismatch responses, so decide based on the result value, not the message. |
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
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 운전면허증 진위확인 / Driver's license verification

- **하는 일 / Purpose**: 운전면허증 진위확인 / Driver's license verification. REST `POST /rest/identi_card/2`, 40P / 40 P.
- **필수 입력 / Required input**: `birth_y`, `birth_m`, `birth_d`, `name`, `licen_no0`, `licen_no1`, `licen_no2`, `licen_no3`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identi_card/3 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","pass_num":"sample-pass_num","made_date":"sample-made_date","exp_date":"sample-exp_date","birth_date":"sample-birth_date"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `birth_y` | string | 필수 / Required | 생년월일의 연도 4자리(그림 1번)입니다. 예: 1990 | 4-digit birth year (figure no. 1). Example: 1990 |
| `birth_m` | string | 필수 / Required | 생년월일의 월 2자리(그림 2번)입니다. 한 자리 월은 앞에 0을 붙입니다. 예: 01 | 2-digit birth month (figure no. 2). Pad single-digit months with a leading 0. Example: 01 |
| `birth_d` | string | 필수 / Required | 생년월일의 일 2자리(그림 3번)입니다. 한 자리 일은 앞에 0을 붙입니다. 예: 01 | 2-digit birth day (figure no. 3). Pad single-digit days with a leading 0. Example: 01 |
| `name` | string | 필수 / Required | 면허증에 적힌 성명(그림 4번)입니다. 공백 없이 보냅니다. 예: 홍길동 | Name printed on the license (figure no. 4). Send without spaces. Example: 홍길동 |
| `licen_no0` | string | 필수 / Required | 면허번호 첫째 구획 2자리(그림 5번)입니다. `11-22-333333-44`라면 11입니다. | First segment of the license number, 2 digits (figure no. 5). For `11-22-333333-44`, this is 11. |
| `licen_no1` | string | 필수 / Required | 면허번호 둘째 구획 2자리(그림 6번)입니다. `11-22-333333-44`라면 22입니다. | Second segment of the license number, 2 digits (figure no. 6). For `11-22-333333-44`, this is 22. |
| `licen_no2` | string | 필수 / Required | 면허번호 셋째 구획 6자리(그림 7번)입니다. `11-22-333333-44`라면 333333입니다. | Third segment of the license number, 6 digits (figure no. 7). For `11-22-333333-44`, this is 333333. |
| `licen_no3` | string | 필수 / Required | 면허번호 넷째 구획 2자리(그림 8번)입니다. `11-22-333333-44`라면 44입니다. | Fourth segment of the license number, 2 digits (figure no. 8). For `11-22-333333-44`, this is 44. |
| `ghost_num` | string | 선택 / Optional | 면허증 앞면 오른쪽 작은 사진 아래의 암호일련번호(그림 9번, 영문·숫자 6자리)입니다. 보내면 암호일련번호 일치 여부까지 판정합니다. 생략·빈 값이면 면허번호와 인적사항만 판정합니다. 6자리가 아니면 입력 오류로 응답합니다. | Encrypted serial number (figure no. 9, 6 letters/digits) below the small photo on the right of the license front. If sent, the response also judges whether the encrypted serial number matches. If omitted or empty, only the license number and personal details are judged. A value that is not 6 characters returns an input error. |
| `rrn1` | string | 선택 / Optional | 주민등록번호 앞 6자리입니다. 보내지 않아도 조회됩니다. 판정에 필요한 값은 생년월일·성명·면허번호입니다. | First 6 digits of the resident registration number. The lookup works without it. The values needed for the judgment are birth date, name, and license number. |
| `rrn2` | string | 선택 / Optional | 주민등록번호 뒤 7자리입니다. 보내지 않아도 조회됩니다. 보낼 때는 하이픈 없이 숫자 7자리로 보냅니다. | Last 7 digits of the resident registration number. The lookup works without it. When sent, use exactly 7 digits without a hyphen. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 102325,
    "type": 2,
    "result": 1,
    "msg": "운전면허 정보가 일치합니다.",
    "ghost_match": 1,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 3038,
    "pl_id": 106496
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 입력 오류로 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission due to input errors. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 2입니다.1: 주민등록증2: 운전면허증3: 여권4: 주민등록등본5: 외국인등록증 | ID document type. Always 2 for this API.1: Resident registration card2: Driver's license3: Passport4: Resident registration extract5: Alien registration card |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치0: 불일치(면허번호와 인적사항, 또는 암호일련번호가 맞지 않음. ghost_match로 구분)2: 판정 확인 실패(HTTP 424, 잠시 후 다시 요청)3: 처리 시간 초과(HT... | Verdict. Treat the verification as passed only when it is 1.1: Match0: Mismatch (license number and personal details, or the encrypted serial number, do not match. Distinguish using ghost_match)2: Verdict check failed (HTTP 424, request again shortly)3: Processing timed out (HT... |
| `data.msg` | string | 결과 안내 문구입니다. 일치면 "운전면허 정보가 일치합니다.", 불일치면 result 0과 함께 불일치 안내 문구가 오며 빈 문자열일 수도 있습니다. 판정은 result와 ghost_match로 하세요. | Result message. For a match: "운전면허 정보가 일치합니다."; for a mismatch, a mismatch message is returned with result 0 and may be an empty string. Decide using result and ghost_match. |
| `data.ghost_match` | integer | 암호일련번호 일치 여부입니다. ghost_num을 보낸 요청에만 들어가며, 보내지 않은 요청에는 필드가 없습니다(기존 응답과 같음).1: 암호일련번호 일치0: 암호일련번호 불일치판정이 끝난 응답(result 0·1)에만 있습니다. result는 ... | Whether the encrypted serial number matches. Included only in requests that sent ghost_num; the field is absent otherwise (same as the existing response).1: Encrypted serial number matches0: Encrypted serial number does not matchPresent only in responses with a finished verdict (result 0·1). result is ... |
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
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 조회 결과를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 여권 진위확인 / Passport authenticity verification

- **하는 일 / Purpose**: 여권 진위확인 / Passport authenticity verification. REST `POST /rest/identi_card/3`, 40P / 40 P.
- **필수 입력 / Required input**: `name`, `pass_num`, `made_date`, `exp_date`, `birth_date`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identi_card/5 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rrn":"sample-rrn","made_date":"sample-made_date","card_sn":"sample-card_sn"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 여권의 한글 성명(그림 1번)입니다. 공백 없이 보냅니다. 예: 홍길동 | Korean name on the passport (figure no. 1). Send without spaces. Example: 홍길동 |
| `pass_num` | string | 필수 / Required | 여권번호(그림 2번)입니다. 영문자와 숫자를 붙여서 보내며, 소문자로 보내도 대문자로 바꿔 확인합니다. 예: M12345678 | Passport number (figure no. 2). Send letters and digits together; lowercase is converted to uppercase for checking. Example: M12345678 |
| `made_date` | string | 필수 / Required | 발급일(그림 3번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20230101 | Issue date (figure no. 3). Send 8 digits (YYYYMMDD). Example: 20230101 |
| `exp_date` | string | 필수 / Required | 기간만료일(그림 4번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20330101 | Expiry date (figure no. 4). Send 8 digits (YYYYMMDD). Example: 20330101 |
| `birth_date` | string | 필수 / Required | 생년월일(그림 5번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 19900101 | Date of birth (figure no. 5). Send 8 digits (YYYYMMDD). Example: 19900101 |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 103155,
    "type": 3,
    "result": 1,
    "msg": "[유효한 여권]여권정보가 일치 합니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 5042,
    "pl_id": 107408
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 입력 오류로 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission due to input errors. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 3입니다.1: 주민등록증2: 운전면허증3: 여권4: 주민등록등본5: 외국인등록증 | ID document type. Always 3 for this API.1: Resident registration card2: Driver's license3: Passport4: Resident registration extract5: Alien registration card |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치(유효한 여권)0: 불일치 또는 유효하지 않은 여권2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청)2·3은 판정이 끝나지 않아 ... | Verdict. Treat the verification as passed only when it is 1.1: Match (valid passport)0: Mismatch or invalid passport2: Verdict could not be determined (check the msg guidance, then request again)3: Processing timed out (request again shortly)2·3 mean the verdict was not completed, so ... |
| `data.msg` | string | 결과 안내 문구입니다. 예: "[유효한 여권]여권정보가 일치 합니다." 빈 문자열일 수 있으므로 판정은 문구가 아니라 result 값으로 하세요. | Result message. Example: "[유효한 여권]여권정보가 일치 합니다." It may be an empty string, so decide based on the result value, not the message. |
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
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 외국인등록증 진위확인 / Alien registration card verification

- **하는 일 / Purpose**: 외국인등록증 진위확인 / Alien registration card verification. REST `POST /rest/identi_card/5`, 40P / 40 P.
- **필수 입력 / Required input**: `rrn`, `made_date` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identi_card/4 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"doc_num1":"sample-doc_num1","doc_num2":"sample-doc_num2","doc_num3":"sample-doc_num3","doc_num4":"sample-doc_num4","type":"sample-type"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `rrn` | string | 필수 / Required | 외국인등록번호 13자리(그림 1번)입니다. 하이픈 없이 숫자 13자리로 보냅니다. 하이픈을 넣으면 14자가 되어 입력 오류입니다. | 13-digit foreign registration number (figure no. 1). Send 13 digits without a hyphen. Including a hyphen makes it 14 characters, which is an input error. |
| `made_date` | string | 필수 / Required | 발급일자(그림 2번)입니다. 하이픈을 넣은 10자리(YYYY-MM-DD)로 보냅니다. 예: 2020-01-01. 다른 진위 확인 API와 달리 숫자 8자리가 아닙니다. | Issue date (figure no. 2). Send 10 characters with hyphens (YYYY-MM-DD). Example: 2020-01-01. Unlike other verification APIs, this is not 8 digits. |
| `card_sn` | string | 조건부 / Conditional | 카드 뒷면의 일련번호 11자리(그림 3번)입니다. 2011-01-01 이후 발급된 등록증은 필수이고, 그 이전 발급분은 생략하거나 빈 문자열로 보냅니다. 값을 보낼 때는 반드시 11자리여야 합니다. | 11-digit serial number on the back of the card (figure no. 3). Required for cards issued on or after 2011-01-01; for earlier cards, omit it or send an empty string. When a value is sent, it must be exactly 11 digits. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 121305,
    "type": 5,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 2020,
    "pl_id": 128605
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 입력 오류로 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission due to input errors. |
| `data.type` | integer | 신분증 종류입니다. 이 API는 항상 5입니다.1: 주민등록증2: 운전면허증3: 여권4: 주민등록등본5: 외국인등록증 | ID document type. Always 5 for this API.1: Resident registration card2: Driver's license3: Passport4: Resident registration extract5: Alien registration card |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 일치0: 불일치2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청)2·3은 판정이 끝나지 않아 요금 차감 없음(api.cost 0). | Verdict. Treat the verification as passed only when it is 1.1: Match0: Mismatch2: Verdict could not be determined (check the msg guidance, then request again)3: Processing timed out (request again shortly)2·3 mean the verdict was not completed, so no charge (api.cost 0). |
| `data.msg` | string | 결과 안내 문구입니다. 입력한 등록번호·발급일자·일련번호가 문구 안에 함께 들어 있을 수 있으므로 화면이나 로그에 그대로 남기지 마세요. 판정은 result 값으로 하세요. | Result message. The registration number, issue date, and serial number you entered may appear in the message, so do not leave it as is on screen or in logs. Decide based on the result value. |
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
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 424 | - | 하이코리아 외국인등록증/거소증 유효확인 서비스가 잠정 중단됐습니다. 재개 시 하이코리아 공지사항으로 안내됩니다. |

### 주민등록등본 진위 확인(텍스트) / Resident registration copy verification (text)

- **하는 일 / Purpose**: 주민등록등본 진위 확인(텍스트) / Resident registration copy verification (text). REST `POST /rest/identi_card/4`, 40P / 40 P.
- **필수 입력 / Required input**: `doc_num1`, `doc_num2`, `doc_num3`, `doc_num4`, `type`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `doc_num1` | string | 필수 / Required | 문서확인번호 첫째 구획 4자리(그림 1번)입니다. `1234-5678-9012-3456`이라면 1234입니다. | First segment of the document verification number, 4 digits (figure no. 1). For `1234-5678-9012-3456`, this is 1234. |
| `doc_num2` | string | 필수 / Required | 문서확인번호 둘째 구획 4자리(그림 2번)입니다. 위 예라면 5678입니다. | Second segment of the document verification number, 4 digits (figure no. 2). In the example above, 5678. |
| `doc_num3` | string | 필수 / Required | 문서확인번호 셋째 구획 4자리(그림 3번)입니다. 위 예라면 9012입니다. | Third segment of the document verification number, 4 digits (figure no. 3). In the example above, 9012. |
| `doc_num4` | string | 필수 / Required | 문서확인번호 넷째 구획(그림 4번)입니다. 위 예라면 3456이며, 발급 문서에 따라 5자리(예: 91183)일 수 있습니다. | Fourth segment of the document verification number (figure no. 4). In the example above, 3456; depending on the issued document, it may be 5 digits (e.g., 91183). |
| `type` | string | 필수 / Required | 등본·초본을 발급받은 경로 구분입니다. 1: 온라인 발급본, 2: 그 밖의 경로로 발급한 서류. 1과 2 외의 값은 입력 오류입니다. | Channel through which the full/abstract copy was issued. 1: issued online, 2: document issued through another channel. Any value other than 1 or 2 is an input error. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 120404,
    "type": 4,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 5024,
    "pl_id": 127620
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 진위 확인 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있으므로 먼저 error 유무를 확인하세요. | Verification result group. On failure an error message is included, so check for error first. |
| `data.ic_id` | integer | 이번 진위 확인 요청에 부여된 번호입니다. 결과 기록이나 문의 때 함께 전달하세요. 입력 오류로 접수 전에 멈춘 요청에는 없습니다. | Number assigned to this verification request. Provide it when recording results or making inquiries. Absent for requests stopped before submission due to input errors. |
| `data.type` | integer | 신분증·문서 종류입니다. 이 API는 항상 4이며, 요청의 발급 경로 구분(type)과는 다른 값입니다.1: 주민등록증2: 운전면허증3: 여권4: 주민등록등본5: 외국인등록증 | ID document/document type. Always 4 for this API; it is a different value from the issuance route type (type) in the request.1: Resident registration card2: Driver's license3: Passport4: Resident registration extract5: Alien registration card |
| `data.result` | integer | 판정 결과입니다. 1일 때만 진위 확인 통과로 처리하세요.1: 실제 발급된 등본0: 일치하는 발급 문서 없음2: 판정을 확정하지 못함(msg 안내 확인 후 다시 요청)3: 처리 시간 초과(잠시 후 다시 요청)2·3은 판정이 끝나지 않아 요금 차감... | Verdict. Treat the verification as passed only when it is 1.1: Actually issued extract0: No matching issued document2: Verdict could not be determined (check the msg guidance, then request again)3: Processing timed out (request again shortly)2·3 mean the verdict was not completed, so no charge... |
| `data.msg` | string | 결과 안내 문구입니다. 빈 문자열일 수 있으므로 판정은 문구가 아니라 result 값으로 하세요. | Result message. It may be an empty string, so decide based on the result value, not the message. |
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
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |


