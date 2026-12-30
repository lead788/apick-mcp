# 개인 소득·신고 내역 조회 (Korean personal income and tax filing records)

**근로소득지급명세서, 금융소득, 신고내역과 신고서 PDF, 소득 통합 조회를 본인 승인으로 받아오는 API.**

**Fetch Korean personal income statements, financial income and tax filing records.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 국세 신고·납부 통합 조회 요청 | `req_tax_bundle` | 국세 신고·납부 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 국세 신고·납부 통합 결과 조회 | `get_tax_bundle` | req_tax_bundle의 transactionId로 승인 상태와 국세 신고·납부 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvail |
| 소득 통합 조회 요청 | `req_income_bundle` | 소득 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 소득 통합 결과 조회 | `get_income_bundle` | req_income_bundle의 transactionId로 승인 상태와 소득 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailabl |
| 국세 신고내역 조회 요청 | `req_tax_return_history` | 국세 신고내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_return_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 국세 신고내역 결과 조회 | `get_tax_return_history` | req_tax_return_history의 transactionId로 승인 상태와 국세 신고내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, |
| 국세 신고서 원본 PDF 조회 요청 | `req_tax_return_pdf` | 국세 신고서 원본 PDF를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_return_pdf에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 국세 신고서 원본 PDF 결과 조회 | `get_tax_return_pdf` | req_tax_return_pdf의 transactionId로 승인 상태와 국세 신고서 원본 PDF 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultA |
| 근로소득지급명세서 조회 요청 | `req_wage_income_statement` | 근로소득지급명세서 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_wage_income_statement에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 근로소득지급명세서 결과 조회 | `get_wage_income_statement` | req_wage_income_statement의 transactionId로 승인 상태와 근로소득지급명세서 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. r |
| 금융소득(이자·배당) 조회 요청 | `req_personal_income` | 금융소득(이자·배당) 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_personal_income에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 금융소득(이자·배당) 결과 조회 | `get_personal_income` | req_personal_income의 transactionId로 승인 상태와 금융소득(이자·배당) 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, |
| 소득자료 확인 조회 요청 | `req_income_data_check` | 소득자료 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_data_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 소득자료 확인 결과 조회 | `get_income_data_check` | req_income_data_check의 transactionId로 승인 상태와 소득자료 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvai |
| 지급명세서 제출내역 조회 요청 | `req_withholding_submit_history` | 지급명세서 제출내역조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_withholding_submit_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 지급명세서 제출내역 결과 조회 | `get_withholding_submit_history` | req_withholding_submit_history의 transactionId로 승인 상태와 지급명세서 제출내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 국세 신고·납부 통합 조회 요청 / National tax filing and payment combined lookup request

- **하는 일 / Purpose**: 국세 신고·납부 통합 조회 요청 / National tax filing and payment combined lookup request. REST `POST /rest/req_tax_bundle`, 230P / 230 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_tax_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "tax_bundle",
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
    "cost": 230,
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
    "product": "tax_bundle",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "국세 신고내역 조회",
        "type": "TAX_RETURN_HISTORY",
        "status": "SUCCESS"
      },
      {
        "source": "국세 납부·환급·체납 내역",
        "type": "TAX_PAYMENT_HISTORY",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "taxReturnHistory": {
        "조회기간": {
          "시작": "20210101",
          "끝": "20251231"
        },
        "합계": {
          "건수": 12,
          "납부금액": 1280000,
          "고지금액": 0
        },
        "신고내역": [
          {
            "신고일": "20250531",
            "과세기간": "2024-01-01 ~ 2024-12-31",
            "신고서": "종합소득세",
            "신고구분": "정기신고",
            "신고상세": "일반",
            "세목": "소득세",
            "작성방법": "전자신고",
            "납부년월": "202505",
            "납부금액": 1280000,
            "고지금액": 0
          }
        ]
      },
      "taxPaymentHistory": {
        "조회기간": {
          "시작": "20210101",
          "끝": "20251231"
        },
        "합계": {
          "납부건수": 12,
          "납부금액": 1280000,
          "환급건수": 1,
          "환급금액": 154000,
          "체납건수": 0,
          "체납잔액": 0,
          "압류건수": 0
        },
        "납부내역": [
          {
            "납부일": "2025-03-14",
            "세목": "소득세",
            "귀속연도": "2024",
            "납부금액": 1280000,
            "국세": 1152000,
            "지방소득세": 115200,
            "농어촌특별세": 0,
            "가산금": 12800,
            "납부구분": "자진납부",
            "전자납부번호": "2025-0001234"
          }
        ],
        "환급내역": [
          {
            "세목": "소득세",
            "환급금액": 154000,
            "환급방법": "계좌이체",
            "과세기간시작": "2024-01-01",
            "과세기간종료": "2024-12-31",
            "환급결정일": "2025-03-14",
            "처리상태": "환급완료",
            "은행": "국민은행"
          }
        ],
        "체납내역": [
          {
            "세목": "소득세",
            "고지세액": 1280000,
            "감액세액": 0,
            "일부납부세액": 0,
            "잔여납부할세액": 1280000,
            "전자납부번호": "2025-0001234"
          }
        ],
        "압류재산내역": [
          {
            "압류기관": "(기관명)",
            "재산종류": "자동차",
            "압류일자": "2025-03-14"
          }
        ]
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
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 국세 신고·납부 통합 결과 조회 / National tax filing and payment combined lookup result

- **하는 일 / Purpose**: 국세 신고·납부 통합 결과 조회 / National tax filing and payment combined lookup result. REST `POST /rest/get_tax_bundle`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_income_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 소득 통합 조회 요청 / Income combined lookup request

- **하는 일 / Purpose**: 소득 통합 조회 요청 / Income combined lookup request. REST `POST /rest/req_income_bundle`, 188P / 188 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_income_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "income_bundle",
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
    "cost": 188,
    "ms": 1284,
    "pl_id": 4902
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 소득 통합 결과 조회 / Income combined lookup result

- **하는 일 / Purpose**: 소득 통합 결과 조회 / Income combined lookup result. REST `POST /rest/get_income_bundle`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_tax_return_history \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 국세 신고내역 조회 요청 / National tax filing history lookup request

- **하는 일 / Purpose**: 국세 신고내역 조회 요청 / National tax filing history lookup request. REST `POST /rest/req_tax_return_history`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_tax_return_history \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "tax_return_history",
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
    "product": "tax_return_history",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "국세 신고내역 조회",
        "type": "TAX_RETURN_HISTORY",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "taxReturnHistory": {
        "조회기간": {
          "시작": "20210101",
          "끝": "20251231"
        },
        "합계": {
          "건수": 12,
          "납부금액": 1280000,
          "고지금액": 0
        },
        "신고내역": [
          {
            "신고일": "20250531",
            "과세기간": "2024-01-01 ~ 2024-12-31",
            "신고서": "종합소득세",
            "신고구분": "정기신고",
            "신고상세": "일반",
            "세목": "소득세",
            "작성방법": "전자신고",
            "납부년월": "202505",
            "납부금액": 1280000,
            "고지금액": 0
          }
        ]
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
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 국세 신고내역 결과 조회 / National tax filing history lookup result

- **하는 일 / Purpose**: 국세 신고내역 결과 조회 / National tax filing history lookup result. REST `POST /rest/get_tax_return_history`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_tax_return_pdf \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","docs":"sample-docs","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 국세 신고서 원본 PDF 조회 요청 / National tax return original PDF lookup request

- **하는 일 / Purpose**: 국세 신고서 원본 PDF 조회 요청 / National tax return original PDF lookup request. REST `POST /rest/req_tax_return_pdf`, 100P / 100 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `docs` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_tax_return_pdf \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `docs` | string | 필수 / Required | 받을 신고서 선택(최대 10건). 항목: year(연도 4자리)·taxType(세목명). 같은 연도·세목 신고가 여러 건이면 formName(신고서명)·reportDate(신고일)를 함께 주세요. 예: [{"year":"2023","taxType":"부가가치세"}] | Select the returns to receive (up to 10). Fields: year (4-digit year), taxType (tax type name). If there are multiple returns for the same year and tax type, also provide formName (return form name) and reportDate (filing date). Example: [{"year":"2023","taxType":"부가가치세"}] |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "tax_return_pdf",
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
    "cost": 100,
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
    "product": "tax_return_pdf",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "국세 신고서 원본 PDF",
        "type": "TAX_RETURN_PDF",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "taxReturnPdf": {
        "문서": [
          {
            "세목": "부가가치세",
            "과세기간": "202501",
            "서식명": "부가가치세 확정신고서",
            "문서파일명": "신고서_D300100.pdf",
            "문서해시": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
            "문서크기": 165432,
            "발급문서": "JVBERi0xLjQK...",
            "PDF데이터": {
              "사용가능": true,
              "페이지수": 1,
              "문서제목": "증명서",
              "항목": {
                "성명": "홍길동",
                "발급일": "2026년 1월 2일"
              },
              "표": [
                {
                  "쪽": 1,
                  "열": [
                    "구분",
                    "내용"
                  ],
                  "행": [
                    {
                      "구분": "1",
                      "내용": "예시"
                    }
                  ]
                }
              ],
              "텍스트": "문서확인번호 0000-0000-0000-0000 ..."
            }
          }
        ]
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
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 국세 신고서 원본 PDF 결과 조회 / National tax return original PDF lookup result

- **하는 일 / Purpose**: 국세 신고서 원본 PDF 결과 조회 / National tax return original PDF lookup result. REST `POST /rest/get_tax_return_pdf`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_wage_income_statement \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 근로소득지급명세서 조회 요청 / Earned income payment statement lookup request

- **하는 일 / Purpose**: 근로소득지급명세서 조회 요청 / Earned income payment statement lookup request. REST `POST /rest/req_wage_income_statement`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_wage_income_statement \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `year` | string | 선택 / Optional | 귀속연도 4자리. 없으면 전체 | Attribution year, 4 digits. All if omitted |
| `kind` | string | 선택 / Optional | 지급명세서 종류 코드(예: A0051). 없으면 전체 | Payment statement type code (e.g., A0051). All if omitted |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "wage_income_statement",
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
    "product": "wage_income_statement",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "근로소득지급명세서 조회",
        "type": "WAGE_INCOME_STATEMENT",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "wageIncomeStatement": {
        "합계": {
          "건수": 9
        },
        "지급명세서": [
          {
            "귀속연도": "2025",
            "지급명세서": "근로소득지급명세서",
            "사업장": "주식회사 코드라인",
            "사업자등록번호": "439-87-00761",
            "총급여": 104469506,
            "제출일자": "20260227",
            "제출방법": "전자파일"
          }
        ]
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
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 근로소득지급명세서 결과 조회 / Earned income payment statement lookup result

- **하는 일 / Purpose**: 근로소득지급명세서 결과 조회 / Earned income payment statement lookup result. REST `POST /rest/get_wage_income_statement`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_personal_income \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 금융소득(이자·배당) 조회 요청 / Financial income (interest and dividends) lookup request

- **하는 일 / Purpose**: 금융소득(이자·배당) 조회 요청 / Financial income (interest and dividends) lookup request. REST `POST /rest/req_personal_income`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_personal_income \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "personal_income",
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
    "product": "personal_income",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "금융소득(이자·배당) 조회",
        "type": "PERSONAL_INCOME",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "personalIncome": {
        "조회연도": [
          "2025"
        ],
        "연도별": [
          {
            "귀속연도": "2025",
            "소득종류별": {
              "이자소득": {
                "건수": 12,
                "소득금액": 1280000,
                "소득세": 154000,
                "지방소득세": 15400,
                "농어촌특별세": 0,
                "세액합계": 169400
              },
              "배당소득": {
                "건수": 12,
                "소득금액": 1280000,
                "소득세": 154000,
                "지방소득세": 15400,
                "농어촌특별세": 0,
                "세액합계": 169400
              }
            },
            "합계": {
              "건수": 12,
              "소득금액": 1280000,
              "소득세": 154000,
              "지방소득세": 15400,
              "농어촌특별세": 0,
              "세액합계": 169400
            }
          }
        ]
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
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 금융소득(이자·배당) 결과 조회 / Financial income (interest and dividends) lookup result

- **하는 일 / Purpose**: 금융소득(이자·배당) 결과 조회 / Financial income (interest and dividends) lookup result. REST `POST /rest/get_personal_income`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_income_data_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 소득자료 확인 조회 요청 / Income data check lookup request

- **하는 일 / Purpose**: 소득자료 확인 조회 요청 / Income data check lookup request. REST `POST /rest/req_income_data_check`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_income_data_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "income_data_check",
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
    "product": "income_data_check",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "소득자료 확인",
        "type": "INCOME_DATA_CHECK",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "incomeDataCheck": {
        "조회연도": [
          "2025"
        ],
        "연도별": [
          {
            "귀속연도": "2025",
            "연간소득총액": 242634500,
            "근로소득": 104469506,
            "근로소득(간이)": 0,
            "사업소득(간이)": 0,
            "원천징수 사업소득": 0,
            "사업장 사업소득": 0,
            "금융소득": 33695488,
            "연금소득": 0,
            "기타소득": 0,
            "종교인소득": 0
          }
        ],
        "근로소득상세": {
          "귀속연도": "2026",
          "신청 구분": "상반기분",
          "근로소득 합계": 40666665,
          "상반기 근로소득": 40666665,
          "하반기 근로소득": 0,
          "상용근로소득": 40666665,
          "상반기 상용근로소득": 40666665,
          "하반기 상용근로소득": 0,
          "일용근로소득": 0,
          "상반기 일용근로소득": 0,
          "하반기 일용근로소득": 0
        },
        "지급자별": [
          {
            "자료출처": "지급명세서(사업소득)",
            "지급자 상호(법인명)": "예시주식회사",
            "지급자 사업자등록번호": "1234567890",
            "수입금액": 1280000,
            "업종": "서비스업",
            "업종코드": "940909"
          }
        ]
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
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 소득자료 확인 결과 조회 / Income data check lookup result

- **하는 일 / Purpose**: 소득자료 확인 결과 조회 / Income data check lookup result. REST `POST /rest/get_income_data_check`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_withholding_submit_history \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 지급명세서 제출내역 조회 요청 / Payment statement submission history lookup request

- **하는 일 / Purpose**: 지급명세서 제출내역 조회 요청 / Payment statement submission history lookup request. REST `POST /rest/req_withholding_submit_history`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_withholding_submit_history \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 이름 | Name |
| `birthDate` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `authProvider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `year` | string | 선택 / Optional | 귀속연도 4자리. 없으면 올해 | Attribution year, 4 digits. This year if omitted |
| `kind` | string | 선택 / Optional | 지급명세서 종류 코드. 없으면 전체 | Payment statement type code. All if omitted |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "withholding_submit_history",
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
    "product": "withholding_submit_history",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "지급명세서 제출내역 조회",
        "type": "WITHHOLDING_SUBMIT_HISTORY",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "withholdingSubmitHistory": {
        "귀속연도": "2026",
        "합계": {
          "건수": 3
        },
        "제출내역": [
          {
            "귀속연도": "2026",
            "지급명세서": "근로소득 지급명세서",
            "사업자등록번호": "439-87-00761",
            "제출일자": "20260310",
            "징수의무자": "주식회사 코드라인",
            "신고방법": "전자신고"
          }
        ]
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
| `data` | object | 조회 요청 결과 | - |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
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

### 지급명세서 제출내역 결과 조회 / Payment statement submission history lookup result

- **하는 일 / Purpose**: 지급명세서 제출내역 결과 조회 / Payment statement submission history lookup result. REST `POST /rest/get_withholding_submit_history`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


