# 개인통관고유부호 조회 (Korean personal customs clearance code lookup)

**본인 승인 후 개인통관고유부호를 조회하는 API.**

**Look up a Korean personal customs clearance code after phone approval.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 개인통관고유부호 조회 요청 | `req_pccc` | Request simple authentication (KakaoTalk, Toss, PASS, etc.) to retrieve a Korean Personal Customs Clearance Code (PCCC). 이름, 생년월일, 휴대전화번호와 간편인증 방식을 입력하면 해당 휴대폰으로 인증 요청이 발송되고, 응답을 기다리지 않고 tx_id 를 즉시 반환합니다. 인증 요청이 실제 발송된 접 |
| 개인통관고유부호 결과 조회 | `get_pccc` | Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc 로 받은 tx_id 를 입력하면 처리 상태를 확인합니다. 아직 승인 전이면 status 는 pending, message 는 "인증 대기중입니다." 이며 과금되지 않습니다. 승인이 끝나면 개인통관고유부호·주소와 함께 조회 완료 시각 check |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 개인통관고유부호 조회 요청 / Personal customs ID lookup request

- **하는 일 / Purpose**: 개인통관고유부호 조회 요청 / Personal customs ID lookup request. REST `POST /rest/req_pccc`, 60P / 60 P.
- **필수 입력 / Required input**: `name`, `birthday`, `phone`, `provider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pccc \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tx_id":"sample-tx_id"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthday` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 휴대폰 번호 | Mobile phone number |
| `provider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | provider 가 pass 일 때 통신사 | Carrier when provider is pass |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "tx_id": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "status": "pending",
    "message": "인증 대기중입니다.",
    "provider": "kakao",
    "expires_at": "2026-09-19T11:24:07.512Z",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 1284,
    "pl_id": 4902
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "tx_id": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "status": "pending",
    "message": "인증 대기중입니다.",
    "success": 0
  },
  "api": {
    "success": true,
    "cost": 0,
    "ms": 96,
    "pl_id": -1
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.tx_id` | string | 결과 조회에 쓰는 거래 ID(32자리 영소문자·숫자)입니다. get_pccc에 그대로 넣습니다. | Transaction ID (32 lowercase letters/digits) used for result lookup. Pass it to get_pccc as is. |
| `data.status` | string | 새로 보냈으면 pending(승인 대기)입니다. 기존 요청을 돌려줬으면 그 요청의 현재 상태이므로 결과는 get_pccc로 확인합니다. | pending (awaiting approval) if newly sent. If an existing request was returned, it is that request's current status, so check the result with get_pccc. |
| `data.message` | string | 상태 안내 문구입니다. 예: 인증 대기중입니다. | Status message. Example: 인증 대기중입니다. |
| `data.provider` | string | 사용한 간편인증 방식(허용값 표의 값)입니다. 새로 보냈을 때만 옵니다. | Simple authentication method used (a value from the allowed values table). Returned only when newly sent. |
| `data.expires_at` | string | 인증 유효 기한(ISO 8601, UTC Z 표기)입니다. 이 시각까지 승인하지 않으면 만료됩니다. 새로 보냈을 때만 옵니다. | Authentication expiry (ISO 8601, UTC Z notation). It expires if not approved by this time. Returned only when newly sent. |
| `data.success` | integer | 1: 새로 발송(과금), 0: 기존 요청 재사용 또는 실패(과금 없음). | 1: Newly sent (charged), 0: Existing request reused or failure (not charged). |
| `api.cost` | integer | 차감된 포인트입니다. 재사용·실패는 0입니다. | Points charged. 0 for reuse or failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. 재사용 응답은 -1입니다. | Payment record number. -1 for a reuse response. |

### 개인통관고유부호 결과 조회 / Personal customs ID lookup result

- **하는 일 / Purpose**: 개인통관고유부호 결과 조회 / Personal customs ID lookup result. REST `POST /rest/get_pccc`, 1회 무료, 2회부터 20P / first free, then 20 P.
- **필수 입력 / Required input**: `tx_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `tx_id` | string | 필수 / Required | 접수 응답의 tx_id 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


