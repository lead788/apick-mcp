# 채용·대출·회생·폐업 패키지 조회 (Korean hiring, loan and closure check packages)

**경력 검증, 운전직 채용, 사업자 대출, 개인회생, 연말정산, 폐업 정리용 묶음 조회를 본인 승인으로 받아오는 API.**

**Bundled Korean checks for career verification, driver hiring, business loans, rehabilitation, year-end tax and closure.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 경력 검증 패키지 조회 요청 | `req_pkg_career_verification` | 경력 검증 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_career_verification에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인 |
| 경력 검증 패키지 결과 조회 | `get_pkg_career_verification` | req_pkg_career_verification의 transactionId로 승인 상태와 경력 검증 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. re |
| 운전직 채용 패키지 조회 요청 | `req_pkg_driver_hiring_check` | 운전직 채용 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_driver_hiring_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승 |
| 운전직 채용 패키지 결과 조회 | `get_pkg_driver_hiring_check` | req_pkg_driver_hiring_check의 transactionId로 승인 상태와 운전직 채용 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. r |
| 사업자 대출·정책자금 패키지 조회 요청 | `req_pkg_business_loan_check` | 사업자 대출·정책자금 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_business_loan_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 |
| 사업자 대출·정책자금 패키지 결과 조회 | `get_pkg_business_loan_check` | req_pkg_business_loan_check의 transactionId로 승인 상태와 사업자 대출·정책자금 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마 |
| 개인회생·파산 신청 패키지 조회 요청 | `req_pkg_personal_rehabilitation_check` | 개인회생·파산 신청 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_personal_rehabilitation_check에 transactionId를 전달하세요. 승인 대기 중 인증 |
| 개인회생·파산 신청 패키지 결과 조회 | `get_pkg_personal_rehabilitation_check` | req_pkg_personal_rehabilitation_check의 transactionId로 승인 상태와 개인회생·파산 신청 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 |
| 연말정산·종소세 패키지 조회 요청 | `req_pkg_year_end_tax_check` | 연말정산·종소세 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_year_end_tax_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 |
| 연말정산·종소세 패키지 결과 조회 | `get_pkg_year_end_tax_check` | req_pkg_year_end_tax_check의 transactionId로 승인 상태와 연말정산·종소세 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. |
| 폐업 정리 패키지 조회 요청 | `req_pkg_business_closure_check` | 폐업 정리 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_business_closure_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 |
| 폐업 정리 패키지 결과 조회 | `get_pkg_business_closure_check` | req_pkg_business_closure_check의 transactionId로 승인 상태와 폐업 정리 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 경력 검증 패키지 조회 요청 / Career verification package lookup request

- **하는 일 / Purpose**: 경력 검증 패키지 조회 요청 / Career verification package lookup request. REST `POST /rest/req_pkg_career_verification`, 230P / 230 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `year`, `use_purpose`, `submit_to`, `delivery` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_career_verification \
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
| `from` | string | 선택 / Optional | 조회 시작 연월(YYYY-MM). 기본 1988-01 | Lookup start year-month (YYYY-MM). Default 1988-01 |
| `to` | string | 선택 / Optional | 조회 종료 연월(YYYY-MM). 기본 이번 달 | Lookup end year-month (YYYY-MM). Default this month |
| `insuranceYears` | string | 선택 / Optional | 보험료 조회 연수(1~3). 기본 1 | Number of years of insurance premiums to look up (1~3). Default 1 |
| `se` | string | 선택 / Optional | 구분 코드. 기본 01. 실측에서 확정한다. | Category code. Default 01. To be confirmed through real measurement. |
| `fromYm` | string | 선택 / Optional | 조회시작년월 YYYYMM. 기본 올해 1월 | Lookup start year-month YYYYMM. Default January of this year |
| `toYm` | string | 선택 / Optional | 조회종료년월 YYYYMM. 기본 이번 달 | Lookup end year-month YYYYMM. Default this month |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |
| `year` | string | 필수 / Required | 귀속연도 4자리(최근 5년) | Attribution year, 4 digits (last 5 years) |
| `use_purpose` | string | 필수 / Required | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit purpose-of-use code. If unknown, send 99 (other). |
| `submit_to` | string | 필수 / Required | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit submission destination code. If unknown, send 99 (other). |
| `delivery` | string | 필수 / Required | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. | Delivery method (06 printer · 10 screen · 04 fax · 12 electronic document wallet). The document is received in the response, so 06 is usually sent. |
| `amount_open_yn` | string | 선택 / Optional | 금액 공개 여부 Y/N(생략 시 N) | Whether to disclose the amount Y/N (N if omitted) |
| `income_source_open_yn` | string | 선택 / Optional | 소득발생처 공개 여부 Y/N(생략 시 Y) | Whether to disclose the income source, Y/N (Y if omitted) |
| `withholding_all_print_yn` | string | 선택 / Optional | 원천징수의무자 전체 표시 Y/N(생략 시 N) | Whether to show all withholding agents, Y/N (N if omitted) |
| `address_open_yn` | string | 선택 / Optional | 주소 공개 여부 Y/N(생략 시 N) | Whether to disclose the address, Y/N (N if omitted) |
| `resno_open_yn` | string | 선택 / Optional | 주민등록번호 공개 여부 Y/N(생략 시 N) | Whether to disclose the resident registration number, Y/N (N if omitted) |
| `quantity` | string | 선택 / Optional | 발급희망수량 1~5(생략 시 1) | Desired number of copies 1~5 (1 if omitted) |
| `email` | string | 선택 / Optional | 이메일(미입력 시 회원정보) | Email (member information if not entered) |
| `fax_no` | string | 선택 / Optional | 팩스번호(팩스 발송 시 필수) | Fax number (required when sending by fax) |
| `format` | string | 선택 / Optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) | Response format (pdf=PDF only, json=PDF parsed into JSON, both=both, default both) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_career_verification",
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
    "product": "pkg_career_verification",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "국민연금 경력 이력 조회",
        "type": "NPS_CAREER_HISTORY",
        "status": "SUCCESS"
      },
      {
        "source": "재직·보험료 확인",
        "type": "EMPLOYMENT",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "npsCareerHistory": {
        "조회기간": {
          "시작": "1988-01",
          "끝": "2025-09"
        },
        "합계": {
          "사업장수": 3,
          "경력건수": 4,
          "사업장납부개월": 36,
          "사업장납부금액": 3840000,
          "사업장외납부개월": 0
        },
        "경력": [
          {
            "사업장": "주식회사 예시",
            "시작": "2021-03",
            "종료": "2023-08",
            "기준소득월액": 3000000,
            "납부개월": 30,
            "미납개월": 0,
            "납부금액": 3200000
          }
        ],
        "사업장외가입": [
          {
            "시작": "2023-09",
            "종료": "2024-02",
            "가입자구분": "지역가입자",
            "납부개월": 6,
            "납부금액": 640000
          }
        ]
      },
      "employment": {
        "재직상태": "EMPLOYED",
        "이력": [
          {
            "사업장": "주식회사 예시",
            "취득일": "2021-03-02",
            "상실일": "2023-08-31",
            "자격구분": "가입자"
          }
        ],
        "보험료연도": [
          "2026"
        ],
        "보험료": [
          {
            "사업장": "주식회사 예시",
            "고지년월": "2026-08",
            "보수월액": 3800000,
            "건강보험 산정보험료": 135280,
            "건강보험 정산보험료": 0,
            "건강보험 고지보험료": 135280,
            "건강보험 연말정산보험료": 0,
            "장기요양 산정보험료": 17490,
            "장기요양 정산보험료": 0,
            "장기요양 고지보험료": 17490,
            "장기요양 연말정산보험료": 0,
            "가입자부담금": 152770
          }
        ]
      },
      "nhisPremiumStatus": {
        "조회결과": "조회 결과가 없습니다."
      },
      "incomeAmountCert": {
        "문서확인번호": "0000-0000-0000-0000",
        "귀속연도": "2025",
        "응답형식": "both"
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

### 경력 검증 패키지 결과 조회 / Career verification package lookup result

- **하는 일 / Purpose**: 경력 검증 패키지 결과 조회 / Career verification package lookup result. REST `POST /rest/get_pkg_career_verification`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_pkg_driver_hiring_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","rrn":"sample-rrn","licenseNo":"sample-licenseNo","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 운전직 채용 패키지 조회 요청 / Driver hiring package lookup request

- **하는 일 / Purpose**: 운전직 채용 패키지 조회 요청 / Driver hiring package lookup request. REST `POST /rest/req_pkg_driver_hiring_check`, 454P / 454 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `licenseNo` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_driver_hiring_check \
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
| `rrn` | string | 필수 / Required | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 | Requester's own resident registration number, 13 digits or the last 7 digits |
| `licenseNo` | string | 필수 / Required | 운전면허번호 12자리. 예: 111465276810 | Driver's license number, 12 digits. Example: 111465276810 |
| `reason` | string | 선택 / Optional | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' | Reason for issuance. Entered in the 'purpose' field of the application. 'Other' if omitted |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_driver_hiring_check",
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
    "cost": 454,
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

### 운전직 채용 패키지 결과 조회 / Driver hiring package lookup result

- **하는 일 / Purpose**: 운전직 채용 패키지 결과 조회 / Driver hiring package lookup result. REST `POST /rest/get_pkg_driver_hiring_check`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_pkg_business_loan_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","business_no":"sample-business_no","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","year":"sample-year","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","address":"sample-address","unifiedNo":"sample-unifiedNo","businessNo":"sample-businessNo","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 사업자 대출·정책자금 패키지 조회 요청 / Business loan and policy fund package lookup request

- **하는 일 / Purpose**: 사업자 대출·정책자금 패키지 조회 요청 / Business loan and policy fund package lookup request. REST `POST /rest/req_pkg_business_loan_check`, 454P / 454 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `use_purpose`, `submit_to`, `delivery`, `year`, `cert_type`, `itrf_cd`, `address`, `unifiedNo`, `businessNo` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_business_loan_check \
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
| `business_no` | string | 필수 / Required | 사업자등록번호 10자리 | Business registration number, 10 digits |
| `engl_yn` | string | 선택 / Optional | 영문 증명 여부 Y/N(기본 N) | Whether to issue an English certificate, Y/N (default N) |
| `use_purpose` | string | 필수 / Required | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit purpose-of-use code. If unknown, send 99 (other). |
| `submit_to` | string | 필수 / Required | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit submission destination code. If unknown, send 99 (other). |
| `delivery` | string | 필수 / Required | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. | Delivery method (06 printer · 10 screen · 04 fax · 12 electronic document wallet). The document is received in the response, so 06 is usually sent. |
| `quantity` | string | 선택 / Optional | 발급희망수량 1~5(생략 시 1) | Desired number of copies 1~5 (1 if omitted) |
| `email` | string | 선택 / Optional | 이메일(미입력 시 회원정보) | Email (member information if not entered) |
| `fax_no` | string | 선택 / Optional | 팩스번호(팩스 발송 시 필수) | Fax number (required when sending by fax) |
| `format` | string | 선택 / Optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) | Response format (pdf=PDF only, json=PDF parsed into JSON, both=both, default both) |
| `year` | string | 필수 / Required | 귀속연도 4자리(최근 5년) | Attribution year, 4 digits (last 5 years) |
| `period` | string | 선택 / Optional | 과세기간(1=1기, 2=2기, all=연간) | Tax period (1=first half, 2=second half, all=full year) |
| `cert_type` | string | 필수 / Required | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. | Certificate type (optional; B0006 tax payment certificate, B0010 emigration). Defaults to B0006. For emigration, send submit_to as 06. |
| `start_month` | string | 선택 / Optional | 수납기간 시작월 2자리(01~12, 생략 시 01) | Payment period start month, 2 digits (01~12, 01 if omitted) |
| `end_month` | string | 선택 / Optional | 수납기간 종료월 2자리(01~12, 생략 시 12) | Payment period end month, 2 digits (01~12, 12 if omitted) |
| `itrf_cd` | string | 필수 / Required | 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) | 2-digit tax item code (10 comprehensive income tax · 41 value-added tax · 99 other) |
| `issuance` | string | 선택 / Optional | 발급유형(1 한글·2 영문, 생략 시 1) | Issuance type (1 Korean · 2 English, 1 if omitted) |
| `address` | string | 필수 / Required | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 | Taxpayer address (base address). Example: 1 Digital-ro, Guro-gu, Seoul |
| `zipcode` | string | 선택 / Optional | 우편번호 5자리. 생략 가능 | Postal code, 5 digits. Optional |
| `addressDetail` | string | 선택 / Optional | 상세주소. 예: 101동 1001호 | Detailed address. Example: Building 101, Unit 1001 |
| `purpose` | string | 선택 / Optional | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 | Purpose. One of payment receipt, overseas emigration, real estate trust registration, or other. Default: other |
| `rrnoDisplay` | string | 선택 / Optional | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 | Resident registration number display. Full or partial. Default: partial |
| `payer` | string | 선택 / Optional | 납세자명. 생략하면 신청인 성명 | Taxpayer name. If omitted, the applicant's name is used |
| `unifiedNo` | string | 필수 / Required | 통합납부번호 | Integrated payment number |
| `businessNo` | string | 필수 / Required | 사업자등록번호 10자리 | Business registration number, 10 digits |
| `businessYear` | string | 선택 / Optional | 귀속연도 4자리. 없으면 지난해 | Attribution year, 4 digits. Last year if omitted |
| `from` | string | 선택 / Optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 | Query start date, 8 digits (YYYYMMDD). Last 90 days if omitted |
| `to` | string | 선택 / Optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 | Query end date, 8 digits (YYYYMMDD). Today if omitted |
| `agreed` | boolean | 선택 / Optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true | Set to true to consent to checking business information when there is no binding |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_business_loan_check",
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
    "cost": 454,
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
    "product": "pkg_business_loan_check",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "사업자등록증명",
        "type": "BUSINESS_REGISTRATION_CERT",
        "status": "SUCCESS"
      },
      {
        "source": "부가가치세 과세표준증명",
        "type": "VAT_TAX_BASE_CERT",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "businessRegistrationCert": {
        "문서확인번호": "0000-0000-0000-0000"
      },
      "vatTaxBaseCert": {
        "문서확인번호": "0000-0000-0000-0000",
        "귀속연도": "2025"
      },
      "financialStatementCert": {
        "문서확인번호": "0000-0000-0000-0000",
        "귀속연도": "2025"
      },
      "taxClearanceCert": {
        "문서확인번호": "0000-0000-0000-0000"
      },
      "localTaxClearanceCert": {
        "문서확인번호": "ABCD-EFGH-IJKL",
        "발급일자": "20250314",
        "성명": "홍길동",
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
        },
        "문서파일명": "지방세납세증명서.pdf"
      },
      "socialInsuranceWorkplace": {
        "조회결과": "조회 결과가 없습니다."
      },
      "businessSales": {
        "사업자등록번호": "1234567890",
        "귀속연도": "2025",
        "반기": "상반기",
        "매출건수": 12,
        "매출공급가액": 12800000,
        "매출세액": 1280000,
        "매출합계금액": 14080000
      },
      "businessPurchase": {
        "사업자등록번호": "1234567890",
        "귀속연도": "2025",
        "반기": "상반기",
        "매입건수": 8,
        "매입공급가액": 6400000,
        "매입세액": 640000,
        "매입합계금액": 7040000
      },
      "etaxSalesSummary": {
        "사업자등록번호": "1234567890",
        "구분": "매출",
        "조회기간": {
          "시작": "20260701",
          "끝": "20260930"
        },
        "거래처수": 15,
        "건수": 42,
        "합계": {
          "공급가액": 12800000,
          "세액": 1280000,
          "합계금액": 14080000
        },
        "거래처": [
          {
            "사업자등록번호": "9876543210",
            "상호": "주식회사 예시",
            "건수": 3,
            "공급가액": 3000000,
            "세액": 300000,
            "합계금액": 3300000,
            "수취구분": "사업자등록번호"
          }
        ]
      },
      "etaxPurchaseSummary": {
        "사업자등록번호": "1234567890",
        "구분": "매입",
        "조회기간": {
          "시작": "20260701",
          "끝": "20260930"
        },
        "거래처수": 9,
        "건수": 21,
        "합계": {
          "공급가액": 6400000,
          "세액": 640000,
          "합계금액": 7040000
        },
        "거래처": [
          {
            "사업자등록번호": "9876543210",
            "상호": "주식회사 예시",
            "건수": 2,
            "공급가액": 1600000,
            "세액": 160000,
            "합계금액": 1760000,
            "수취구분": "사업자등록번호"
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

### 사업자 대출·정책자금 패키지 결과 조회 / Business loan and policy fund package lookup result

- **하는 일 / Purpose**: 사업자 대출·정책자금 패키지 결과 조회 / Business loan and policy fund package lookup result. REST `POST /rest/get_pkg_business_loan_check`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_pkg_personal_rehabilitation_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","address":"sample-address","sido":"sample-sido","sigungu":"sample-sigungu","carNumber":"sample-carNumber","ownerName":"sample-ownerName","rrn":"sample-rrn","add_info":"sample-add_info","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 개인회생·파산 신청 패키지 조회 요청 / Personal rehabilitation and bankruptcy filing package lookup request

- **하는 일 / Purpose**: 개인회생·파산 신청 패키지 조회 요청 / Personal rehabilitation and bankruptcy filing package lookup request. REST `POST /rest/req_pkg_personal_rehabilitation_check`, 650P / 650 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `year`, `use_purpose`, `submit_to`, `delivery`, `cert_type`, `itrf_cd`, `address`, `sido`, `sigungu`, `carNumber`, `ownerName`, `rrn`, `add_info` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_personal_rehabilitation_check \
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
| `year` | string | 필수 / Required | 귀속연도 4자리(최근 5년) | Attribution year, 4 digits (last 5 years) |
| `use_purpose` | string | 필수 / Required | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit purpose-of-use code. If unknown, send 99 (other). |
| `submit_to` | string | 필수 / Required | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit submission destination code. If unknown, send 99 (other). |
| `delivery` | string | 필수 / Required | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. | Delivery method (06 printer · 10 screen · 04 fax · 12 electronic document wallet). The document is received in the response, so 06 is usually sent. |
| `amount_open_yn` | string | 선택 / Optional | 금액 공개 여부 Y/N(생략 시 N) | Whether to disclose the amount Y/N (N if omitted) |
| `income_source_open_yn` | string | 선택 / Optional | 소득발생처 공개 여부 Y/N(생략 시 Y) | Whether to disclose the income source, Y/N (Y if omitted) |
| `withholding_all_print_yn` | string | 선택 / Optional | 원천징수의무자 전체 표시 Y/N(생략 시 N) | Whether to show all withholding agents, Y/N (N if omitted) |
| `address_open_yn` | string | 선택 / Optional | 주소 공개 여부 Y/N(생략 시 N) | Whether to disclose the address, Y/N (N if omitted) |
| `resno_open_yn` | string | 선택 / Optional | 주민등록번호 공개 여부 Y/N(생략 시 N) | Whether to disclose the resident registration number, Y/N (N if omitted) |
| `quantity` | string | 선택 / Optional | 발급희망수량 1~5(생략 시 1) | Desired number of copies 1~5 (1 if omitted) |
| `email` | string | 선택 / Optional | 이메일(미입력 시 회원정보) | Email (member information if not entered) |
| `fax_no` | string | 선택 / Optional | 팩스번호(팩스 발송 시 필수) | Fax number (required when sending by fax) |
| `format` | string | 선택 / Optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) | Response format (pdf=PDF only, json=PDF parsed into JSON, both=both, default both) |
| `cert_type` | string | 필수 / Required | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. | Certificate type (optional; B0006 tax payment certificate, B0010 emigration). Defaults to B0006. For emigration, send submit_to as 06. |
| `start_month` | string | 선택 / Optional | 수납기간 시작월 2자리(01~12, 생략 시 01) | Payment period start month, 2 digits (01~12, 01 if omitted) |
| `end_month` | string | 선택 / Optional | 수납기간 종료월 2자리(01~12, 생략 시 12) | Payment period end month, 2 digits (01~12, 12 if omitted) |
| `itrf_cd` | string | 필수 / Required | 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) | 2-digit tax item code (10 comprehensive income tax · 41 value-added tax · 99 other) |
| `issuance` | string | 선택 / Optional | 발급유형(1 한글·2 영문, 생략 시 1) | Issuance type (1 Korean · 2 English, 1 if omitted) |
| `address` | string | 필수 / Required | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 | Taxpayer address (base address). Example: 1 Digital-ro, Guro-gu, Seoul |
| `zipcode` | string | 선택 / Optional | 우편번호 5자리. 생략 가능 | Postal code, 5 digits. Optional |
| `addressDetail` | string | 선택 / Optional | 상세주소. 예: 101동 1001호 | Detailed address. Example: Building 101, Unit 1001 |
| `purpose` | string | 선택 / Optional | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 | Purpose. One of payment receipt, overseas emigration, real estate trust registration, or other. Default: other |
| `rrnoDisplay` | string | 선택 / Optional | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 | Resident registration number display. Full or partial. Default: partial |
| `payer` | string | 선택 / Optional | 납세자명. 생략하면 신청인 성명 | Taxpayer name. If omitted, the applicant's name is used |
| `years` | string | 선택 / Optional | 납부내역 조회 연수(1~10). 기본 1 | Number of years of payment history to query (1 to 10). Default 1 |
| `pdf` | boolean | 선택 / Optional | true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) | If true, also issues the certificate PDF. Default false (lookup only) |
| `purposeCd` | string | 선택 / Optional | 발급 용도 코드. 기본 01(본인확인용) | Issuance purpose code. Default 01 (identity verification) |
| `submitTarget` | string | 선택 / Optional | 제출할 기관명. 기본 공란 | Name of the institution to submit to. Default: blank |
| `sido` | string | 필수 / Required | 주민등록 주소지의 시도(예: 서울특별시) | City/province of the registered residence address (e.g., 서울특별시) |
| `sigungu` | string | 필수 / Required | 주민등록 주소지의 시군구(예: 구로구) | City/county/district of the registered residence address (e.g., 구로구) |
| `includeAddressHistory` | string | 선택 / Optional | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N | If Y, includes past address change history. Default N |
| `includeHousehold` | string | 선택 / Optional | Y 이면 세대원 전체를 포함한다. 기본 Y | If Y, includes all household members. Default Y |
| `includePersonalHistory` | string | 선택 / Optional | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N | If Y, includes personal information change history. Default N |
| `incomeYears` | string | 선택 / Optional | 조회 연수(1~5). 기본 1 | Number of years to look up (1~5). Default 1 |
| `carNumber` | string | 필수 / Required | 자동차 등록번호. 예: 12가1234 | Vehicle registration number. Example: 12가1234 |
| `ownerName` | string | 필수 / Required | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. | Vehicle owner name. For corporate vehicles, use the corporation name (e.g., 주식회사 에이픽). Variations such as (주), 주식회사, and spacing are matched automatically. Do not enter the owner's resident (corporate) registration number. |
| `privacy` | string | 선택 / Optional | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) | Whether to disclose the owner's resident registration number. Disclosed, Hidden, Hidden (resident number), Hidden (usage base). Default: Hidden (resident number) |
| `scope` | string | 선택 / Optional | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 | Vehicle registration history display. Full history or Final history. Default: Full history |
| `admdstCd` | string | 선택 / Optional | 사용본거지 법정동코드. 생략 가능 | Legal-dong code of the usage base. Optional |
| `rrn` | string | 필수 / Required | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. | Resident registration number of the person receiving the certificate, 13 digits or the last 7 digits. Required for login. |
| `add_info` | string | 필수 / Required | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) | Additional information target. One of father, mother, spouse, child, or registered domicile (or 01 to 05) |
| `add_name` | string | 선택 / Optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. | Name of the additional information target. Required when add_info is not registered domicile. |
| `add_cntr` | string | 선택 / Optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. | Registered domicile address. Required when add_info is registered domicile. |
| `issue_reason` | string | 선택 / Optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) | Application reason. Personal identity or family relationship verification (11, default), submission to a domestic institution (12), year-end tax settlement (13), submission overseas (14), other such as identity verification (15) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_personal_rehabilitation_check",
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
    "cost": 650,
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

### 개인회생·파산 신청 패키지 결과 조회 / Personal rehabilitation and bankruptcy filing package lookup result

- **하는 일 / Purpose**: 개인회생·파산 신청 패키지 결과 조회 / Personal rehabilitation and bankruptcy filing package lookup result. REST `POST /rest/get_pkg_personal_rehabilitation_check`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_pkg_year_end_tax_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","sido":"sample-sido","sigungu":"sample-sigungu","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 연말정산·종소세 패키지 조회 요청 / Year-end tax settlement and income tax package lookup request

- **하는 일 / Purpose**: 연말정산·종소세 패키지 조회 요청 / Year-end tax settlement and income tax package lookup request. REST `POST /rest/req_pkg_year_end_tax_check`, 328P / 328 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `year`, `use_purpose`, `submit_to`, `delivery`, `sido`, `sigungu` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_year_end_tax_check \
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
| `incomeYears` | string | 선택 / Optional | 조회 연수(1~5). 기본 1 | Number of years to look up (1~5). Default 1 |
| `business_type` | string | 선택 / Optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal | Business type. corporate requires a joint certificate; personal works with simple authentication or a joint certificate. Defaults to personal. |
| `years` | string | 선택 / Optional | 조회 연수(1~5). 기본 1 | Number of years to look up (1~5). Default 1 |
| `year` | string | 필수 / Required | 귀속연도 4자리(최근 5년) | Attribution year, 4 digits (last 5 years) |
| `use_purpose` | string | 필수 / Required | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit purpose-of-use code. If unknown, send 99 (other). |
| `submit_to` | string | 필수 / Required | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit submission destination code. If unknown, send 99 (other). |
| `delivery` | string | 필수 / Required | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. | Delivery method (06 printer · 10 screen · 04 fax · 12 electronic document wallet). The document is received in the response, so 06 is usually sent. |
| `address_open_yn` | string | 선택 / Optional | 주소 공개 여부 Y/N(생략 시 N) | Whether to disclose the address, Y/N (N if omitted) |
| `resno_open_yn` | string | 선택 / Optional | 주민등록번호 공개 여부 Y/N(생략 시 N) | Whether to disclose the resident registration number, Y/N (N if omitted) |
| `quantity` | string | 선택 / Optional | 발급희망수량 1~5(생략 시 1) | Desired number of copies 1~5 (1 if omitted) |
| `email` | string | 선택 / Optional | 이메일(미입력 시 회원정보) | Email (member information if not entered) |
| `fax_no` | string | 선택 / Optional | 팩스번호(팩스 발송 시 필수) | Fax number (required when sending by fax) |
| `format` | string | 선택 / Optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) | Response format (pdf=PDF only, json=PDF parsed into JSON, both=both, default both) |
| `purposeCd` | string | 선택 / Optional | 발급 용도 코드. 기본 01(본인확인용) | Issuance purpose code. Default 01 (identity verification) |
| `submitTarget` | string | 선택 / Optional | 제출할 기관명. 기본 공란 | Name of the institution to submit to. Default: blank |
| `sido` | string | 필수 / Required | 주민등록 주소지의 시도(예: 서울특별시) | City/province of the registered residence address (e.g., 서울특별시) |
| `sigungu` | string | 필수 / Required | 주민등록 주소지의 시군구(예: 구로구) | City/county/district of the registered residence address (e.g., 구로구) |
| `includeAddressHistory` | string | 선택 / Optional | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N | If Y, includes past address change history. Default N |
| `includeHousehold` | string | 선택 / Optional | Y 이면 세대원 전체를 포함한다. 기본 Y | If Y, includes all household members. Default Y |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_year_end_tax_check",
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
    "cost": 328,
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

### 연말정산·종소세 패키지 결과 조회 / Year-end tax settlement and income tax package lookup result

- **하는 일 / Purpose**: 연말정산·종소세 패키지 결과 조회 / Year-end tax settlement and income tax package lookup result. REST `POST /rest/get_pkg_year_end_tax_check`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_pkg_business_closure_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","business_no":"sample-business_no","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","year":"sample-year","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","unifiedNo":"sample-unifiedNo","businessNo":"sample-businessNo","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 폐업 정리 패키지 조회 요청 / Business closure cleanup package lookup request

- **하는 일 / Purpose**: 폐업 정리 패키지 조회 요청 / Business closure cleanup package lookup request. REST `POST /rest/req_pkg_business_closure_check`, 314P / 314 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `use_purpose`, `submit_to`, `delivery`, `year`, `cert_type`, `itrf_cd`, `unifiedNo`, `businessNo` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_business_closure_check \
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
| `business_no` | string | 필수 / Required | 사업자등록번호 10자리 | Business registration number, 10 digits |
| `engl_yn` | string | 선택 / Optional | 영문 증명 여부 Y/N(기본 N) | Whether to issue an English certificate, Y/N (default N) |
| `use_purpose` | string | 필수 / Required | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit purpose-of-use code. If unknown, send 99 (other). |
| `submit_to` | string | 필수 / Required | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. | 2-digit submission destination code. If unknown, send 99 (other). |
| `delivery` | string | 필수 / Required | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. | Delivery method (06 printer · 10 screen · 04 fax · 12 electronic document wallet). The document is received in the response, so 06 is usually sent. |
| `quantity` | string | 선택 / Optional | 발급희망수량 1~5(생략 시 1) | Desired number of copies 1~5 (1 if omitted) |
| `email` | string | 선택 / Optional | 이메일(미입력 시 회원정보) | Email (member information if not entered) |
| `fax_no` | string | 선택 / Optional | 팩스번호(팩스 발송 시 필수) | Fax number (required when sending by fax) |
| `format` | string | 선택 / Optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) | Response format (pdf=PDF only, json=PDF parsed into JSON, both=both, default both) |
| `years` | string | 선택 / Optional | 조회 연수(1~10). 기본 1 | Number of years to query (1 to 10). Default 1 |
| `year` | string | 필수 / Required | 귀속연도 4자리(최근 5년) | Attribution year, 4 digits (last 5 years) |
| `period` | string | 선택 / Optional | 과세기간(1=1기, 2=2기, all=연간) | Tax period (1=first half, 2=second half, all=full year) |
| `cert_type` | string | 필수 / Required | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. | Certificate type (optional; B0006 tax payment certificate, B0010 emigration). Defaults to B0006. For emigration, send submit_to as 06. |
| `start_month` | string | 선택 / Optional | 수납기간 시작월 2자리(01~12, 생략 시 01) | Payment period start month, 2 digits (01~12, 01 if omitted) |
| `end_month` | string | 선택 / Optional | 수납기간 종료월 2자리(01~12, 생략 시 12) | Payment period end month, 2 digits (01~12, 12 if omitted) |
| `itrf_cd` | string | 필수 / Required | 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) | 2-digit tax item code (10 comprehensive income tax · 41 value-added tax · 99 other) |
| `issuance` | string | 선택 / Optional | 발급유형(1 한글·2 영문, 생략 시 1) | Issuance type (1 Korean · 2 English, 1 if omitted) |
| `unifiedNo` | string | 필수 / Required | 통합납부번호 | Integrated payment number |
| `businessNo` | string | 필수 / Required | 사업자등록번호 10자리 | Business registration number, 10 digits |
| `from` | string | 선택 / Optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 | Query start date, 8 digits (YYYYMMDD). Last 90 days if omitted |
| `to` | string | 선택 / Optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 | Query end date, 8 digits (YYYYMMDD). Today if omitted |
| `agreed` | boolean | 선택 / Optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true | Set to true to consent to checking business information when there is no binding |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_business_closure_check",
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
    "cost": 314,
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
    "product": "pkg_business_closure_check",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "폐업사실증명",
        "type": "CLOSURE_CERT",
        "status": "SUCCESS"
      },
      {
        "source": "국세 신고내역 조회",
        "type": "TAX_RETURN_HISTORY",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "closureCert": {
        "문서확인번호": "0000-0000-0000-0000"
      },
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
      "vatTaxBaseCert": {
        "문서확인번호": "0000-0000-0000-0000",
        "귀속연도": "2025"
      },
      "taxClearanceCert": {
        "문서확인번호": "0000-0000-0000-0000"
      },
      "socialInsuranceWorkplace": {
        "조회결과": "조회 결과가 없습니다."
      },
      "etaxSalesSummary": {
        "사업자등록번호": "1234567890",
        "구분": "매출",
        "조회기간": {
          "시작": "20260701",
          "끝": "20260930"
        },
        "거래처수": 15,
        "건수": 42,
        "합계": {
          "공급가액": 12800000,
          "세액": 1280000,
          "합계금액": 14080000
        },
        "거래처": [
          {
            "사업자등록번호": "9876543210",
            "상호": "주식회사 예시",
            "건수": 3,
            "공급가액": 3000000,
            "세액": 300000,
            "합계금액": 3300000,
            "수취구분": "사업자등록번호"
          }
        ]
      },
      "etaxPurchaseSummary": {
        "사업자등록번호": "1234567890",
        "구분": "매입",
        "조회기간": {
          "시작": "20260701",
          "끝": "20260930"
        },
        "거래처수": 9,
        "건수": 21,
        "합계": {
          "공급가액": 6400000,
          "세액": 640000,
          "합계금액": 7040000
        },
        "거래처": [
          {
            "사업자등록번호": "9876543210",
            "상호": "주식회사 예시",
            "건수": 2,
            "공급가액": 1600000,
            "세액": 160000,
            "합계금액": 1760000,
            "수취구분": "사업자등록번호"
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

### 폐업 정리 패키지 결과 조회 / Business closure cleanup package lookup result

- **하는 일 / Purpose**: 폐업 정리 패키지 결과 조회 / Business closure cleanup package lookup result. REST `POST /rest/get_pkg_business_closure_check`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


