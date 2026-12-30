# 사업자등록증명 발급 (Korean business registration certificate issuance)

**사업자등록증명을 발급받는 API(요청→승인→결과).**

**Issue a Korean business registration certificate with an approve-and-wait flow.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 사업자등록증명 발급 요청 | `req_business_registration_cert` | 사업자등록증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_registration_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 사업자등록증명 결과 조회 | `get_business_registration_cert` | req_business_registration_cert의 transactionId로 승인 상태와 사업자등록증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 사업자등록증명 발급 요청 / Business registration certificate issue request

- **하는 일 / Purpose**: 사업자등록증명 발급 요청 / Business registration certificate issue request. REST `POST /rest/req_business_registration_cert`, 80P / 80 P.
- **필수 입력 / Required input**: `business_no`, `use_purpose`, `submit_to`, `delivery` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_business_registration_cert \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `business_no` | string | 필수 / Required | 사업자등록번호 | Business registration number |
| `use_purpose` | string | 필수 / Required | 사용 용도 | Purpose of use |
| `submit_to` | string | 필수 / Required | 제출처 | Submission destination |
| `delivery` | string | 필수 / Required | 수령 방법 코드(04 팩스, 12 전자문서지갑 등) | Delivery method code (04 fax, 12 electronic document wallet, etc.) |
| `fax_no` | string | 조건부 / Conditional | delivery 가 04 일 때 팩스번호 | Fax number when delivery is 04 |
| `wallet_address` | string | 조건부 / Conditional | delivery 가 12 일 때 지갑 주소 | Wallet address when delivery is 12 |
| `engl_yn` | string | 선택 / Optional | 영문 발급 여부 | Whether to issue in English |
| `quantity` | integer | 선택 / Optional | 발급 부수 | Number of copies to issue |
| `email` | string | 선택 / Optional | 수신 이메일 | Recipient email |
| `format` | string | 선택 / Optional | 결과 형식 | Result format |
| `agreed` | boolean | 선택 / Optional | 대표자 본인 확인 동의 | Consent to verify the representative's identity |
| `bind_id` | string | 선택 / Optional | 확인된 대표자 식별자(90일 유효) | Verified representative identifier (valid for 90 days) |
| `business_type` | string | 선택 / Optional | corporate 또는 personal | corporate or personal |
| `auth_type` | string | 선택 / Optional | certificate 또는 simple | certificate or simple |
| `certificate_id` | string | 선택 / Optional | 등록한 인증서 식별자 | Registered certificate identifier |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "business_registration_cert",
    "status": "AUTH_REQUESTED",
    "resultAvailable": false,
    "charged": true,
    "sources": [],
    "message": "인증 대기중입니다.",
    "approvals": 1,
    "expiresAt": "2026-09-20T05:24:07+09:00",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 80,
    "ms": 1284,
    "pl_id": 4902
  }
}
```

_결과 도착 / When the result is ready_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "business_registration_cert",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "사업자등록증명",
        "type": "BUSINESS_REGISTRATION_CERT",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "businessRegistrationCert": {
        "문서확인번호": "0000-0000-0000-0000"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 0,
    "ms": 318,
    "pl_id": 4903
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 발급 접수 결과 | Issuance submission result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 발급 접수 완료) | - |
| `data.message` | string | 상태 메시지 (고정값: "인증 대기중입니다.") | Status message (fixed value: "인증 대기중입니다.") |
| `data.approvals` | integer | 사용자가 휴대폰에서 승인해야 하는 횟수. 같은 인증으로 처리되는 조회는 묶음이어도 1회입니다. | Number of times the user must approve on their phone. Lookups handled by the same authentication count as 1 even when bundled. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 인증 요청 응답은 항상 false 입니다. | Whether result data is included. Always false in the authentication request response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 실제 발송·선결제에 성공하면 true 입니다. | Whether a charge occurred for this call. true if delivery and prepayment succeeded. |
| `data.expiresAt` | string | 인증 유효 기한(ISO 8601). 이 시각까지 승인하지 못하면 인증 실패 처리됩니다. | Authentication expiry (ISO 8601). If not approved by this time, authentication fails. |
| `data.success` | integer | 과금 여부0: 실패 또는 재사용(무과금)1: 접수·선결제 완료(과금) | Charge status0: Failure or reuse (not charged)1: Submission and prepayment completed (charged) |
| `api` | object | API 호출 공통 데이터 | Common API call data |
| `api.success` | boolean | API 서버 정상 응답 여부 | Whether the API server responded normally |
| `api.cost` | integer | API 호출 요금 | API call charge |
| `api.ms` | integer | API 응답 시간 | API response time |
| `api.pl_id` | integer | API 결제 로그 ID | API payment log ID |
| `data` | object | 상태·결과 | Status and result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 트랜잭션 ID | Transaction ID |
| `data.product` | string | 조회 항목 코드. 인증요청 응답과 같은 값입니다. | Lookup item code. Same value as in the authentication request response. |
| `data.status` | string | 처리 상태 (위 표 참고) | Processing status (see the table above) |
| `data.resultAvailable` | boolean | 실제 결과 포함 여부. | Whether the actual result is included. |
| `data.charged` | boolean | 이번 호출의 차감 여부. 결과 첫 수신은 false(무료), 2회부터 true입니다. | Whether this call was charged. false (free) for the first result delivery, true from the second. |
| `data.sources` | array | 항상 포함됩니다. 값이 없으면 빈 배열 [] 입니다. 항목이 여러 개인 상품에서 어느 것이 성공·실패했는지 알려줍니다. 각 항목은 source(자료 이름), type(데이터 종류), status(SUCCESS/FAILED). 결과 준비가 끝나기 ... | Always included. An empty array [] if there are no values. For products with multiple items, it tells you which succeeded or failed. Each item has source (data name), type (data kind), and status (SUCCESS/FAILED). Until the result is ready ... |

### 사업자등록증명 결과 조회 / Business registration certificate lookup result

- **하는 일 / Purpose**: 사업자등록증명 결과 조회 / Business registration certificate lookup result. REST `POST /rest/get_business_registration_cert`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


