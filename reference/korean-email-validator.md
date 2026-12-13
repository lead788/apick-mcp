# 이메일 유효성·위험도 검사 (Korean email validation and risk check)

**이메일 주소의 유효성과 위험도를 검사하는 API.**

**Validate email addresses and score their risk, single or in batch.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 이메일 유효성 검사 | `check_email_valid` | Validate email syntax, MX availability, and free or disposable domain status. 이메일 형식, MX 수신 가능 여부, 무료·일회용 메일 여부를 검사합니다. |
| 이메일 위험도 일괄 검사 | `email_risk_batch` | Check up to 100 emails at once and return syntax, disposable, free, role-account flags and a risk level for each. 이메일 주소 목록을 한 번에 100건까지 받아 형식·일회용 메일·무료 메일·공용 주소 여부와 위험 등급(high·medium·low)을 돌려줍니다. 도메인 목록으로 판정하며 메일 서버 조회는 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 이메일 유효성 검사 / Email validity check

- **하는 일 / Purpose**: 이메일 유효성 검사 / Email validity check. REST `POST /rest/check_email_valid`, 10P / 10 P.
- **필수 입력 / Required input**: `email`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/email_risk_batch \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"emails":"sample-emails"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `email` | string | 필수 / Required | 검사할 이메일 주소 하나입니다. @와 도메인을 포함한 전체 주소를 보내며 앞뒤 공백은 지우고 검사합니다. 형식이 틀리면 검사하지 않고 입력 오류로 끝납니다. 예: user@example.com | A single email address to check. Send the full address including @ and the domain; leading/trailing spaces are removed before checking. If the format is wrong, no check is made and it ends with an input error. Example: user@example.com |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "이메일": "user@example.com",
    "유효성": true,
    "제공자": "google.com",
    "도메인": "gmail.com",
    "도메인상태": "ok",
    "무료이메일여부": true,
    "일회용이메일여부": false,
    "개인용이메일여부": true,
    "MX-IP": "172.253.118.26",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 248,
    "pl_id": 405
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 검사 결과 묶음입니다. 실패하면 아래 필드 대신 error 문구가 들어 있습니다. | Check result group. On failure, an error message is returned instead of the fields below. |
| `data.이메일` | string | 검사한 이메일 주소입니다. 앞뒤 공백을 지운 값입니다. | Email address checked. Value with leading and trailing whitespace removed. |
| `data.유효성` | boolean | 메일을 보낼 수 있는 주소인지 종합 판정입니다. 형식이 맞고 도메인상태가 ok일 때만 true입니다. 가입 허용 여부는 이 값으로 먼저 판단하세요. | Overall verdict on whether the address can receive mail. true only when the format is valid and 도메인상태 is ok. Use this value first to decide whether to allow sign-up. |
| `data.제공자` | string | 이 도메인의 메일을 실제로 받아 주는 메일 서비스의 도메인입니다. 회사 도메인이라도 구글·마이크로소프트 메일을 쓰면 google.com 등으로 옵니다. 확인하지 못하면 null입니다. | Domain of the mail service that actually receives mail for this domain. Even for a company domain, if it uses Google or Microsoft mail, it comes as google.com and so on. null if it could not be determined. |
| `data.도메인` | string | 주소의 @ 뒤 도메인입니다. 예: example.com | Domain after the @ of the address. Example: example.com |
| `data.도메인상태` | string | 도메인의 메일 수신 상태입니다.ok: 메일을 받을 수 있는 도메인invalid: 도메인 이름 형식이 잘못됨no-service: 도메인 소유자가 메일을 받지 않는다고 설정함no-mail: 메일을 받을 서버 설정이 없음(도메인 오타일 가능성 큼)re... | Mail reception status of the domain. ok: domain can receive mail; invalid: domain name format is invalid; no-service: the domain owner has configured it not to receive mail; no-mail: no mail server is configured (likely a domain typo); re... |
| `data.무료이메일여부` | boolean | gmail.com·naver.com처럼 누구나 무료로 만드는 메일 도메인이면 true입니다. 기업 전용 도메인이면 false입니다. | true if it is a mail domain anyone can create for free, such as gmail.com or naver.com. false for corporate domains. |
| `data.일회용이메일여부` | boolean | 짧은 기간만 쓰고 버리는 일회용 메일 도메인이면 true입니다. 가입 남용을 막으려면 true인 주소를 거절하세요. | true if it is a disposable mail domain used only for a short period and discarded. Reject addresses that are true to prevent sign-up abuse. |
| `data.개인용이메일여부` | boolean | 개인이 쓰는 주소로 보이면 true입니다. 일회용 도메인이거나 info·admin·support처럼 여러 사람이 함께 쓰는 공용 주소면 false입니다. | true if it looks like an address used by an individual. false if it is a disposable domain or a role address shared by multiple people, such as info, admin, or support. |
| `data.MX-IP` | string | 이 도메인의 메일을 받는 서버의 IP 주소입니다. 확인하지 못하면 null입니다. | IP address of the server that receives mail for this domain. null if it could not be determined. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없으며, 값이 있으면 아래 오류 응답 표에서 원인과 조치를 확인하세요. | Failure reason message. Absent from normal responses; if present, check the error response table below for the cause and action. |
| `data.success` | integer | 처리 상태입니다. 1이면 검사가 끝난 정상 응답(요금 차감), 0이면 실패 응답(차감 없음)입니다. | Processing status. 1 is a normal response where the check completed (charged); 0 is a failure response (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 주소가 쓸 만한지는 data.유효성으로 확인하세요. | Whether the request was received and processed normally. Check data.유효성 to see whether the address is usable. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 이메일 형식이 맞지 않습니다. |
| 424 | - | 이메일 검사를 완료하지 못했습니다. |

### 이메일 위험도 일괄 검사 / Bulk email risk check

- **하는 일 / Purpose**: 이메일 위험도 일괄 검사 / Bulk email risk check. REST `POST /rest/email_risk_batch`, 20P / 20 P.
- **필수 입력 / Required input**: `emails`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `emails` | string | 필수 / Required | 검사할 주소 목록입니다. 줄바꿈 또는 쉼표로 구분해 1~100건을 보냅니다. 빈 값은 건너뜁니다. 예: a@example.com,b@example.com | List of addresses to check. Send 1~100 entries separated by line breaks or commas. Empty values are skipped. Example: a@example.com,b@example.com |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "items": [
      {
        "email": "user@example.com",
        "valid_syntax": true,
        "domain": "gmail.com",
        "disposable": false,
        "free": true,
        "role_account": false,
        "risk": "medium"
      },
      {
        "email": "user@example.com",
        "valid_syntax": true,
        "domain": "mailinator.com",
        "disposable": true,
        "free": false,
        "role_account": false,
        "risk": "high"
      }
    ],
    "summary": {
      "total": 3,
      "invalid": 0,
      "disposable": 1,
      "free": 1,
      "role_account": 1,
      "high": 1,
      "medium": 2,
      "low": 0
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 12,
    "pl_id": 50234
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 검사 결과 묶음입니다. 실패하면 아래 필드 대신 error 문구가 들어 있습니다. | Check result group. On failure, an error message is returned instead of the fields below. |
| `data.items` | array | 보낸 순서대로 담긴 건별 결과입니다. 주소 하나가 잘못돼도 나머지는 그대로 판정합니다. | Per-item results in the order sent. Even if one address is invalid, the rest are judged as usual. |
| `data.items[].email` | string | 검사한 주소입니다. 앞뒤 공백을 지운 값입니다. | Address checked. Value with leading and trailing whitespace removed. |
| `data.items[].valid_syntax` | boolean | 주소 형식이 맞는지 여부입니다. | Whether the address format is valid. |
| `data.items[].domain` | string | @ 뒤 도메인입니다. 형식이 맞지 않으면 null입니다. | Domain after the @. null if the format is invalid. |
| `data.items[].disposable` | boolean | 짧은 기간만 쓰고 버리는 일회용 메일 도메인이면 true입니다. | true if it is a disposable mail domain used only for a short period. |
| `data.items[].free` | boolean | 누구나 무료로 만드는 메일 도메인이면 true입니다. | true if it is a mail domain anyone can create for free. |
| `data.items[].role_account` | boolean | info·admin·support처럼 여러 사람이 함께 쓰는 공용 주소면 true입니다. | true if it is a role address shared by multiple people, such as info, admin, or support. |
| `data.items[].risk` | string | 위험 등급입니다.high: 형식 오류 또는 일회용 메일medium: 무료 메일 또는 공용 주소low: 그 밖의 주소 | Risk level. high: invalid format or disposable mail; medium: free mail or role address; low: any other address |
| `data.summary` | object | 건수 요약입니다. total, invalid, disposable, free, role_account, high, medium, low가 들어 있습니다. | Count summary. Contains total, invalid, disposable, free, role_account, high, medium, and low. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없습니다. | Failure reason message. Absent from normal responses. |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. 여러 이메일을 한 번에 묶어 보내도 요청 1회 단가(20P)이며, 이메일 개수가 늘어도 단가가 늘어나지 않습니다. data.error가 있는 실패 응답은 0입니다. | Points deducted in this call. Even if you send multiple emails at once, it is the per-request price (20P) and does not increase with the number of emails. 0 for failure responses that have data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. | Time (milliseconds) taken from receiving the request to building the response. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 이메일 목록이 필요합니다. |
| 400 | - | 이메일은 한 번에 100건까지 검사할 수 있습니다. |


