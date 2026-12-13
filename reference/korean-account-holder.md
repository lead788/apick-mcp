# 계좌 예금주 조회 (Korean bank account holder lookup)

**은행과 계좌번호로 예금주명을 확인하는 API.**

**Look up the account holder name of a Korean bank account from the bank and account number.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 예금주 조회 | `account_realname` | Look up the account holder name of a Korean bank account. 대한민국 은행 계좌의 예금주명을 조회합니다. 송금 전 예금주 확인 등에 사용합니다. bank_code 또는 bank_name 중 하나는 입력해야 합니다. |
| 은행코드 목록 | `bank_code` | List Korean bank codes and names. 대한민국 은행 코드·은행명 전체 목록을 반환합니다. transfer_1won, account_realname Tool의 bank_code 입력값을 찾을 때 사용합니다. 무료입니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 예금주 조회 / Account holder name lookup

- **하는 일 / Purpose**: 예금주 조회 / Account holder name lookup. REST `POST /rest/account_realname`, 60P / 60 P.
- **필수 입력 / Required input**: `account_num` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/bank_code \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `account_num` | string | 필수 / Required | 조회할 계좌번호입니다. 하이픈과 공백 없이 숫자만 보냅니다. 앞자리 0이 사라지지 않도록 문자열로 보내세요. 예: 12345678901234 | Account number to look up. Send digits only, without hyphens or spaces. Send it as a string so leading zeros are not lost. Example: 12345678901234 |
| `bank_code` | string | 조건부 / Conditional | 은행 코드 3자리입니다. 예: 004(국민), 088(신한), 050(저축은행). `bank_name`과 둘 중 하나는 필수이며, 둘 다 보내면 `bank_code`만 사용합니다. | 3-digit bank code. Example: 004 (Kookmin), 088 (Shinhan), 050 (savings bank). Either this or `bank_name` is required; if both are sent, only `bank_code` is used. |
| `bank_name` | string | 조건부 / Conditional | 은행명입니다. 은행코드 조회 API의 `name`과 글자까지 똑같이 보내야 합니다. 예: 국민, 카카오뱅크. `국민은행`처럼 다르게 쓰면 은행을 찾지 못합니다. | Bank name. Must match the `name` from the bank code lookup API exactly, character for character. Example: 국민, 카카오뱅크. A variant such as `국민은행` will not find the bank. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "은행코드": "004",
    "은행명": "국민",
    "계좌번호": "12345678901234",
    "계좌실명": "홍길동",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 841,
    "pl_id": 224
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 결과 묶음입니다. 실패하면 아래 네 필드 대신 error 문구가 들어 있습니다. | Result group for the lookup. On failure, an error message is returned instead of the four fields below. |
| `data.은행코드` | string | 조회한 계좌의 은행 코드 3자리입니다. 예: 004 | 3-digit bank code of the queried account. Example: 004 |
| `data.은행명` | string | 조회한 계좌의 은행명입니다. 은행코드 조회 API의 name과 같은 표기입니다. 예: 국민 | Bank name of the queried account. Same spelling as name in the bank code lookup API. Example: 국민 |
| `data.계좌번호` | string | 조회한 계좌번호입니다. 요청한 계좌와 같은지 확인할 때 씁니다. | Queried account number. Use it to verify it matches the requested account. |
| `data.계좌실명` | string | 예금주명입니다. 일부 계좌는 일정 길이(10자)에서 잘려 제공될 수 있으므로 위 '예금주명 길이'를 참고해 비교하세요. | Account holder name. Some accounts may be truncated to a fixed length (10 characters), so refer to the account holder name length above when comparing. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없으며, 값이 있으면 아래 오류 응답 표에서 원인과 조치를 확인하세요. | Failure reason message. Absent from normal responses; if present, check the error response table below for the cause and action. |
| `data.success` | integer | 처리 상태입니다. 1이면 예금주명을 받은 정상 응답(요금 차감), 0이면 실패 응답(차감 없음)입니다. | Processing status. 1 is a normal response with the account holder name (charged); 0 is a failure response (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 예금주명을 받았는지는 data.계좌실명으로 확인하세요. | Whether the request was received and processed normally. Check data.계좌실명 to see whether the account holder name was returned. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | `INVALID_ACCOUNT_NUM` | 계좌번호는 숫자 8~16자리로 입력해 주세요. 하이픈(-)과 공백은 빼고 보냅니다. |
| 400 | - | 잘못된 은행명 또는 은행코드를 입력했습니다. |
| 400 | `BANK_ACCOUNT_INVALID` | 존재하지 않거나 잘못된 형식의 계좌번호입니다. |
| 424 | `BANK_ACCOUNT_RESTRICTED` | 해당 계좌는 은행에서 입금을 받을 수 없는 상태입니다. 해약·거래중지·입금 제한 등이 원인일 수 있으니 은행에 확인해 주세요. |
| 424 | `BANK_UNAVAILABLE` | 은행 점검 또는 이용 가능 시간 때문에 처리되지 않았습니다. 잠시 후 다시 요청해 주세요. |
| 424 | `BANK_LOOKUP_FAILED` | 알 수 없는 이유로 금융정보를 불러오지 못했습니다. |

### 은행코드 목록 / Bank code list

- **하는 일 / Purpose**: 은행코드 목록 / Bank code list. REST `POST /rest/bank_code`, 0P / 0 P.
- **필수 입력 / Required input**: -.

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": [
      {
        "code": "088",
        "name": "신한"
      },
      {
        "code": "035",
        "name": "제주"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 0,
    "ms": 431,
    "pl_id": -1
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 은행 코드 목록 묶음입니다. 실패하면 result 대신 error 문구가 들어 있습니다. | Bank code list group. On failure, an error message is returned instead of result. |
| `data.result` | array | 은행 코드 목록입니다. 항목마다 코드(code)와 은행명(name)이 한 쌍으로 들어 있습니다. | Bank code list. Each item contains a code and a bank name (name) as a pair. |
| `data.result[].code` | string | 은행 코드 3자리입니다. 앞자리 0까지 문자열 그대로 쓰세요. 예: 004(국민), 088(신한), 050(저축은행) | 3-digit bank code. Use it as a string, including leading zeros. Example: 004 (국민), 088 (신한), 050 (저축은행) |
| `data.result[].name` | string | 은행명입니다. 계좌 API의 bank_name에 넣을 때는 이 값을 그대로 씁니다. 예: 국민, 카카오뱅크 | Bank name. Use this value as is for bank_name in the account API. Example: 국민, 카카오뱅크 |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없습니다. "알 수 없는 이유로 금융정보를 불러오지 못했습니다."가 오면(HTTP 424) 잠시 후 다시 요청하세요. | Failure reason message. Absent from normal responses. If "알 수 없는 이유로 금융정보를 불러오지 못했습니다." is returned (HTTP 424), retry after a moment. |
| `data.success` | integer | 처리 상태입니다. 1이면 정상 응답, 0이면 실패 응답입니다. | Processing status. 1 is a normal response; 0 is a failure response. |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 목록을 받았는지는 data.result로 확인하세요. | Whether the request was received and processed normally. Check data.result to see whether the list was returned. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 없으면 -1이거나 필드가 없습니다. | Point charge record number. -1 or the field is absent if nothing was charged. |


