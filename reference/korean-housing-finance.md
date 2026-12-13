# 주택금융 대출·보증 내역 조회 (Korean housing finance records)

**주택담보대출, 주택연금 보증잔액, 보증료 미환급금, 대출 진행 단계를 본인 승인으로 받아오는 API.**

**Fetch Korean mortgage, housing pension balance and loan stage records.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주택금융 통합 조회 요청 | (REST 전용 / REST only) | - |
| 주택금융 통합 결과 조회 | (REST 전용 / REST only) | - |
| 주택금융 대출진행단계 조회 요청 | (REST 전용 / REST only) | - |
| 주택금융 대출진행단계 결과 조회 | (REST 전용 / REST only) | - |
| 주택연금 보증잔액 조회 요청 | (REST 전용 / REST only) | - |
| 주택연금 보증잔액 결과 조회 | (REST 전용 / REST only) | - |
| 주택자금대출 보증료 미환급금 조회 요청 | (REST 전용 / REST only) | - |
| 주택자금대출 보증료 미환급금 결과 조회 | (REST 전용 / REST only) | - |
| 모기지론 신청결과 조회 요청 | (REST 전용 / REST only) | - |
| 모기지론 신청결과 결과 조회 | (REST 전용 / REST only) | - |
| 주택담보대출 조회 요청 | (REST 전용 / REST only) | - |
| 주택담보대출 결과 조회 | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주택금융 통합 조회 요청 / Housing finance combined lookup request

- **하는 일 / Purpose**: 주택금융 통합 조회 요청 / Housing finance combined lookup request. REST `POST /rest/req_housing_bundle`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_housing_bundle \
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

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "housing_bundle",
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
    "cost": 20,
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
    "product": "housing_bundle",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "주택담보대출 조회",
        "type": "MORTGAGE_LOAN",
        "status": "SUCCESS"
      },
      {
        "source": "주택자금대출 보증료 미환급금 조회",
        "type": "HOUSING_REFUND_BALANCE",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "mortgageLoan": {
        "신고금액": "120000000"
      },
      "housingRefundBalance": {
        "미환급 보증료": "0"
      },
      "housingPensionBalance": {
        "가입자명": "홍길동",
        "가입자생년월일": "19850312",
        "배우자명": "김영희",
        "배우자생년월일": "19871021",
        "보증번호": "2025-0001234",
        "지급방식": "종신지급",
        "월지급금액": "1280000",
        "지급유형": "종신형",
        "담보방식": "채권최고액 설정",
        "종신한도금액": "120000000",
        "고정지급금액": "1280000",
        "변동지급연수": "12",
        "월지급기간": "종신",
        "보증일자": "20250314",
        "관할지사": "서울강남지사",
        "취급지점": "서울중앙지점",
        "조회기관전화": "02-0000-0000",
        "보증잔액": "120000000",
        "보증금액": "120000000",
        "대출이자금액": "1280000",
        "개인종신금액": "120000000",
        "해지금액": "0",
        "조회기준일자": "20250314",
        "공고일자": "20250314",
        "가입증서번호": "2025-0001234"
      },
      "housingLoanStage": {
        "조회결과": "진행 중인 대출 없음"
      },
      "mortgageApplication": {
        "조회결과": "신청 내역 없음"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 210,
    "ms": 318,
    "pl_id": 4903
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 인증 요청 결과 | Authentication request result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 인증 요청 완료) | Processing status (AUTH_REQUESTED: authentication request completed) |
| `data.message` | string | 상태 메시지 (고정값: "인증 대기중입니다.") | Status message (fixed value: "인증 대기중입니다.") |
| `data.approvals` | integer | 사용자가 휴대폰에서 승인해야 하는 횟수. 같은 인증으로 처리되는 조회는 묶음이어도 1회입니다. | Number of times the user must approve on their phone. Lookups handled by the same authentication count as 1 even when bundled. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 인증 요청 응답은 항상 false 입니다. | Whether result data is included. Always false in the authentication request response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 실제 발송에 성공하면 true 입니다. | Whether a charge occurred for this call. true if delivery actually succeeded. |
| `data.expiresAt` | string | 인증 유효 기한(ISO 8601). 이 시각까지 승인하지 못하면 인증 실패 처리됩니다. | Authentication expiry (ISO 8601). If not approved by this time, authentication fails. |
| `data.success` | integer | 과금 여부0: 실패 또는 재사용(무과금)1: 발송 성공(과금) | Charge status0: Failure or reuse (not charged)1: Delivery succeeded (charged) |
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
| `data.resultAvailable` | boolean | 실제 결과 포함 여부. 과금 여부도 이 값으로 결정됩니다. | Whether the actual result is included. Whether a charge occurs is also determined by this value. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 최초 결과 반환에서만 true 입니다. | Whether a charge occurred for this call. true only on the first return of the result. |
| `data.sources` | array | 항상 포함됩니다. 값이 없으면 빈 배열 [] 입니다. 항목이 여러 개인 상품에서 어느 것이 성공·실패했는지 알려줍니다. 각 항목은 source(자료 이름), type(데이터 종류), status(SUCCESS/FAILED). 결과 준비가 끝나기 ... | Always included. An empty array [] if there are no values. For products with multiple items, it tells you which succeeded or failed. Each item has source (data name), type (data kind), and status (SUCCESS/FAILED). Until the result is ready ... |

### 주택금융 통합 결과 조회 / Housing finance combined lookup result

- **하는 일 / Purpose**: 주택금융 통합 결과 조회 / Housing finance combined lookup result. REST `POST /rest/get_housing_bundle`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_housing_loan_stage \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 주택금융 대출진행단계 조회 요청 / Housing finance loan progress stage lookup request

- **하는 일 / Purpose**: 주택금융 대출진행단계 조회 요청 / Housing finance loan progress stage lookup request. REST `POST /rest/req_housing_loan_stage`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_housing_loan_stage \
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

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "housing_loan_stage",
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
    "cost": 20,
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
    "product": "housing_loan_stage",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "주택금융 대출진행단계 조회",
        "type": "HOUSING_LOAN_STAGE",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "housingLoanStage": {
        "조회결과": "진행 중인 대출 없음"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 318,
    "pl_id": 4903
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 인증 요청 결과 | Authentication request result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 인증 요청 완료) | Processing status (AUTH_REQUESTED: authentication request completed) |
| `data.message` | string | 상태 메시지 (고정값: "인증 대기중입니다.") | Status message (fixed value: "인증 대기중입니다.") |
| `data.approvals` | integer | 사용자가 휴대폰에서 승인해야 하는 횟수. 같은 인증으로 처리되는 조회는 묶음이어도 1회입니다. | Number of times the user must approve on their phone. Lookups handled by the same authentication count as 1 even when bundled. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 인증 요청 응답은 항상 false 입니다. | Whether result data is included. Always false in the authentication request response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 실제 발송에 성공하면 true 입니다. | Whether a charge occurred for this call. true if delivery actually succeeded. |
| `data.expiresAt` | string | 인증 유효 기한(ISO 8601). 이 시각까지 승인하지 못하면 인증 실패 처리됩니다. | Authentication expiry (ISO 8601). If not approved by this time, authentication fails. |
| `data.success` | integer | 과금 여부0: 실패 또는 재사용(무과금)1: 발송 성공(과금) | Charge status0: Failure or reuse (not charged)1: Delivery succeeded (charged) |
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
| `data.resultAvailable` | boolean | 실제 결과 포함 여부. 과금 여부도 이 값으로 결정됩니다. | Whether the actual result is included. Whether a charge occurs is also determined by this value. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 최초 결과 반환에서만 true 입니다. | Whether a charge occurred for this call. true only on the first return of the result. |
| `data.sources` | array | 항상 포함됩니다. 값이 없으면 빈 배열 [] 입니다. 항목이 여러 개인 상품에서 어느 것이 성공·실패했는지 알려줍니다. 각 항목은 source(자료 이름), type(데이터 종류), status(SUCCESS/FAILED). 결과 준비가 끝나기 ... | Always included. An empty array [] if there are no values. For products with multiple items, it tells you which succeeded or failed. Each item has source (data name), type (data kind), and status (SUCCESS/FAILED). Until the result is ready ... |

### 주택금융 대출진행단계 결과 조회 / Housing finance loan progress stage lookup result

- **하는 일 / Purpose**: 주택금융 대출진행단계 결과 조회 / Housing finance loan progress stage lookup result. REST `POST /rest/get_housing_loan_stage`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_housing_pension_balance \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 주택연금 보증잔액 조회 요청 / Reverse mortgage guarantee balance lookup request

- **하는 일 / Purpose**: 주택연금 보증잔액 조회 요청 / Reverse mortgage guarantee balance lookup request. REST `POST /rest/req_housing_pension_balance`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_housing_pension_balance \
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

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "housing_pension_balance",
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
    "cost": 20,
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
    "product": "housing_pension_balance",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "주택연금 이용현황(보증잔액) 조회",
        "type": "HOUSING_PENSION_BALANCE",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "housingPensionBalance": {
        "가입자명": "홍길동",
        "가입자생년월일": "19850312",
        "배우자명": "김영희",
        "배우자생년월일": "19871021",
        "보증번호": "2025-0001234",
        "지급방식": "종신지급",
        "월지급금액": "1280000",
        "지급유형": "종신형",
        "담보방식": "채권최고액 설정",
        "종신한도금액": "120000000",
        "고정지급금액": "1280000",
        "변동지급연수": "12",
        "월지급기간": "종신",
        "보증일자": "20250314",
        "관할지사": "서울강남지사",
        "취급지점": "서울중앙지점",
        "조회기관전화": "02-0000-0000",
        "보증잔액": "120000000",
        "보증금액": "120000000",
        "대출이자금액": "1280000",
        "개인종신금액": "120000000",
        "해지금액": "0",
        "조회기준일자": "20250314",
        "공고일자": "20250314",
        "가입증서번호": "2025-0001234"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 318,
    "pl_id": 4903
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 인증 요청 결과 | Authentication request result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 인증 요청 완료) | Processing status (AUTH_REQUESTED: authentication request completed) |
| `data.message` | string | 상태 메시지 (고정값: "인증 대기중입니다.") | Status message (fixed value: "인증 대기중입니다.") |
| `data.approvals` | integer | 사용자가 휴대폰에서 승인해야 하는 횟수. 같은 인증으로 처리되는 조회는 묶음이어도 1회입니다. | Number of times the user must approve on their phone. Lookups handled by the same authentication count as 1 even when bundled. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 인증 요청 응답은 항상 false 입니다. | Whether result data is included. Always false in the authentication request response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 실제 발송에 성공하면 true 입니다. | Whether a charge occurred for this call. true if delivery actually succeeded. |
| `data.expiresAt` | string | 인증 유효 기한(ISO 8601). 이 시각까지 승인하지 못하면 인증 실패 처리됩니다. | Authentication expiry (ISO 8601). If not approved by this time, authentication fails. |
| `data.success` | integer | 과금 여부0: 실패 또는 재사용(무과금)1: 발송 성공(과금) | Charge status0: Failure or reuse (not charged)1: Delivery succeeded (charged) |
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
| `data.resultAvailable` | boolean | 실제 결과 포함 여부. 과금 여부도 이 값으로 결정됩니다. | Whether the actual result is included. Whether a charge occurs is also determined by this value. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 최초 결과 반환에서만 true 입니다. | Whether a charge occurred for this call. true only on the first return of the result. |
| `data.sources` | array | 항상 포함됩니다. 값이 없으면 빈 배열 [] 입니다. 항목이 여러 개인 상품에서 어느 것이 성공·실패했는지 알려줍니다. 각 항목은 source(자료 이름), type(데이터 종류), status(SUCCESS/FAILED). 결과 준비가 끝나기 ... | Always included. An empty array [] if there are no values. For products with multiple items, it tells you which succeeded or failed. Each item has source (data name), type (data kind), and status (SUCCESS/FAILED). Until the result is ready ... |

### 주택연금 보증잔액 결과 조회 / Reverse mortgage guarantee balance lookup result

- **하는 일 / Purpose**: 주택연금 보증잔액 결과 조회 / Reverse mortgage guarantee balance lookup result. REST `POST /rest/get_housing_pension_balance`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_housing_refund_balance \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 주택자금대출 보증료 미환급금 조회 요청 / Housing loan guarantee fee unrefunded amount lookup request

- **하는 일 / Purpose**: 주택자금대출 보증료 미환급금 조회 요청 / Housing loan guarantee fee unrefunded amount lookup request. REST `POST /rest/req_housing_refund_balance`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_housing_refund_balance \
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

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "housing_refund_balance",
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
    "cost": 20,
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
    "product": "housing_refund_balance",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "주택자금대출 보증료 미환급금 조회",
        "type": "HOUSING_REFUND_BALANCE",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "housingRefundBalance": {
        "미환급 보증료": "0"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 318,
    "pl_id": 4903
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 인증 요청 결과 | Authentication request result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 인증 요청 완료) | Processing status (AUTH_REQUESTED: authentication request completed) |
| `data.message` | string | 상태 메시지 (고정값: "인증 대기중입니다.") | Status message (fixed value: "인증 대기중입니다.") |
| `data.approvals` | integer | 사용자가 휴대폰에서 승인해야 하는 횟수. 같은 인증으로 처리되는 조회는 묶음이어도 1회입니다. | Number of times the user must approve on their phone. Lookups handled by the same authentication count as 1 even when bundled. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 인증 요청 응답은 항상 false 입니다. | Whether result data is included. Always false in the authentication request response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 실제 발송에 성공하면 true 입니다. | Whether a charge occurred for this call. true if delivery actually succeeded. |
| `data.expiresAt` | string | 인증 유효 기한(ISO 8601). 이 시각까지 승인하지 못하면 인증 실패 처리됩니다. | Authentication expiry (ISO 8601). If not approved by this time, authentication fails. |
| `data.success` | integer | 과금 여부0: 실패 또는 재사용(무과금)1: 발송 성공(과금) | Charge status0: Failure or reuse (not charged)1: Delivery succeeded (charged) |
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
| `data.resultAvailable` | boolean | 실제 결과 포함 여부. 과금 여부도 이 값으로 결정됩니다. | Whether the actual result is included. Whether a charge occurs is also determined by this value. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 최초 결과 반환에서만 true 입니다. | Whether a charge occurred for this call. true only on the first return of the result. |
| `data.sources` | array | 항상 포함됩니다. 값이 없으면 빈 배열 [] 입니다. 항목이 여러 개인 상품에서 어느 것이 성공·실패했는지 알려줍니다. 각 항목은 source(자료 이름), type(데이터 종류), status(SUCCESS/FAILED). 결과 준비가 끝나기 ... | Always included. An empty array [] if there are no values. For products with multiple items, it tells you which succeeded or failed. Each item has source (data name), type (data kind), and status (SUCCESS/FAILED). Until the result is ready ... |

### 주택자금대출 보증료 미환급금 결과 조회 / Housing loan guarantee fee unrefunded amount lookup result

- **하는 일 / Purpose**: 주택자금대출 보증료 미환급금 결과 조회 / Housing loan guarantee fee unrefunded amount lookup result. REST `POST /rest/get_housing_refund_balance`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_mortgage_application \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 모기지론 신청결과 조회 요청 / Mortgage loan application lookup request

- **하는 일 / Purpose**: 모기지론 신청결과 조회 요청 / Mortgage loan application lookup request. REST `POST /rest/req_mortgage_application`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_mortgage_application \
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

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "mortgage_application",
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
    "cost": 20,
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
    "product": "mortgage_application",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "모기지론 신청 결과 조회",
        "type": "MORTGAGE_APPLICATION",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "mortgageApplication": {
        "조회결과": "신청 내역 없음"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 318,
    "pl_id": 4903
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 인증 요청 결과 | Authentication request result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 인증 요청 완료) | Processing status (AUTH_REQUESTED: authentication request completed) |
| `data.message` | string | 상태 메시지 (고정값: "인증 대기중입니다.") | Status message (fixed value: "인증 대기중입니다.") |
| `data.approvals` | integer | 사용자가 휴대폰에서 승인해야 하는 횟수. 같은 인증으로 처리되는 조회는 묶음이어도 1회입니다. | Number of times the user must approve on their phone. Lookups handled by the same authentication count as 1 even when bundled. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 인증 요청 응답은 항상 false 입니다. | Whether result data is included. Always false in the authentication request response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 실제 발송에 성공하면 true 입니다. | Whether a charge occurred for this call. true if delivery actually succeeded. |
| `data.expiresAt` | string | 인증 유효 기한(ISO 8601). 이 시각까지 승인하지 못하면 인증 실패 처리됩니다. | Authentication expiry (ISO 8601). If not approved by this time, authentication fails. |
| `data.success` | integer | 과금 여부0: 실패 또는 재사용(무과금)1: 발송 성공(과금) | Charge status0: Failure or reuse (not charged)1: Delivery succeeded (charged) |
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
| `data.resultAvailable` | boolean | 실제 결과 포함 여부. 과금 여부도 이 값으로 결정됩니다. | Whether the actual result is included. Whether a charge occurs is also determined by this value. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 최초 결과 반환에서만 true 입니다. | Whether a charge occurred for this call. true only on the first return of the result. |
| `data.sources` | array | 항상 포함됩니다. 값이 없으면 빈 배열 [] 입니다. 항목이 여러 개인 상품에서 어느 것이 성공·실패했는지 알려줍니다. 각 항목은 source(자료 이름), type(데이터 종류), status(SUCCESS/FAILED). 결과 준비가 끝나기 ... | Always included. An empty array [] if there are no values. For products with multiple items, it tells you which succeeded or failed. Each item has source (data name), type (data kind), and status (SUCCESS/FAILED). Until the result is ready ... |

### 모기지론 신청결과 결과 조회 / Mortgage loan application lookup result

- **하는 일 / Purpose**: 모기지론 신청결과 결과 조회 / Mortgage loan application lookup result. REST `POST /rest/get_mortgage_application`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_mortgage_loan \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 주택담보대출 조회 요청 / Home mortgage loan lookup request

- **하는 일 / Purpose**: 주택담보대출 조회 요청 / Home mortgage loan lookup request. REST `POST /rest/req_mortgage_loan`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_mortgage_loan \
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

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "mortgage_loan",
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
    "cost": 20,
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
    "product": "mortgage_loan",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "주택담보대출 조회",
        "type": "MORTGAGE_LOAN",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "mortgageLoan": {
        "신고금액": "120000000"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 318,
    "pl_id": 4903
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 인증 요청 결과 | Authentication request result |
| `data.schemaVersion` | string | 결과 스키마 버전 (고정값: "1.0") | Result schema version (fixed value: "1.0") |
| `data.transactionId` | string | 결과 조회에 사용하는 트랜잭션 ID | Transaction ID used for result lookup |
| `data.product` | string | 조회 항목 코드. 결과조회에도 같은 값이 오므로 어느 항목의 결과인지 대조할 수 있습니다. | Lookup item code. The same value is returned in result lookup, so you can match which item the result belongs to. |
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 인증 요청 완료) | Processing status (AUTH_REQUESTED: authentication request completed) |
| `data.message` | string | 상태 메시지 (고정값: "인증 대기중입니다.") | Status message (fixed value: "인증 대기중입니다.") |
| `data.approvals` | integer | 사용자가 휴대폰에서 승인해야 하는 횟수. 같은 인증으로 처리되는 조회는 묶음이어도 1회입니다. | Number of times the user must approve on their phone. Lookups handled by the same authentication count as 1 even when bundled. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 인증 요청 응답은 항상 false 입니다. | Whether result data is included. Always false in the authentication request response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 실제 발송에 성공하면 true 입니다. | Whether a charge occurred for this call. true if delivery actually succeeded. |
| `data.expiresAt` | string | 인증 유효 기한(ISO 8601). 이 시각까지 승인하지 못하면 인증 실패 처리됩니다. | Authentication expiry (ISO 8601). If not approved by this time, authentication fails. |
| `data.success` | integer | 과금 여부0: 실패 또는 재사용(무과금)1: 발송 성공(과금) | Charge status0: Failure or reuse (not charged)1: Delivery succeeded (charged) |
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
| `data.resultAvailable` | boolean | 실제 결과 포함 여부. 과금 여부도 이 값으로 결정됩니다. | Whether the actual result is included. Whether a charge occurs is also determined by this value. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 최초 결과 반환에서만 true 입니다. | Whether a charge occurred for this call. true only on the first return of the result. |
| `data.sources` | array | 항상 포함됩니다. 값이 없으면 빈 배열 [] 입니다. 항목이 여러 개인 상품에서 어느 것이 성공·실패했는지 알려줍니다. 각 항목은 source(자료 이름), type(데이터 종류), status(SUCCESS/FAILED). 결과 준비가 끝나기 ... | Always included. An empty array [] if there are no values. For products with multiple items, it tells you which succeeded or failed. Each item has source (data name), type (data kind), and status (SUCCESS/FAILED). Until the result is ready ... |

### 주택담보대출 결과 조회 / Home mortgage loan lookup result

- **하는 일 / Purpose**: 주택담보대출 결과 조회 / Home mortgage loan lookup result. REST `POST /rest/get_mortgage_loan`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


