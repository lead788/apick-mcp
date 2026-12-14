# 운전면허·무사고·과태료 조회 (Korean driver license and traffic record check)

**운전면허 보유 상태, 7년 무사고, 기납 과태료·범칙금, 운전경력증명을 본인 승인으로 받아오는 API.**

**Fetch Korean driver license status, accident-free record, fines and driving career certificates.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 운전면허 조회 요청 | `req_driving_license` | 운전면허 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_driving_license에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 운전면허 결과 조회 | `get_driving_license` | req_driving_license의 transactionId로 승인 상태와 운전면허 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.drivingLi |
| 운전·차량 행정 통합 조회 요청 | (REST 전용 / REST only) | - |
| 운전·차량 행정 통합 결과 조회 | (REST 전용 / REST only) | - |
| 7년 무사고 조회 요청 | (REST 전용 / REST only) | - |
| 7년 무사고 결과 조회 | (REST 전용 / REST only) | - |
| 기납 과태료·범칙금 조회 요청 | (REST 전용 / REST only) | - |
| 기납 과태료·범칙금 결과 조회 | (REST 전용 / REST only) | - |
| 운전경력증명서 조회 요청 | (REST 전용 / REST only) | - |
| 운전경력증명서 결과 조회 | (REST 전용 / REST only) | - |
| 교통사고 처리 패키지 조회 요청 | (REST 전용 / REST only) | - |
| 교통사고 처리 패키지 결과 조회 | (REST 전용 / REST only) | - |
| 대여 자격 확인 패키지 조회 요청 | (REST 전용 / REST only) | - |
| 대여 자격 확인 패키지 결과 조회 | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 운전면허 조회 요청 / Driver's license lookup request

- **하는 일 / Purpose**: 운전면허 조회 요청 / Driver's license lookup request. REST `POST /rest/req_driving_license`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_driving_license \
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
    "product": "driving_license",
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
    "product": "driving_license",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "운전면허 조회",
        "type": "DRIVING_LICENSE",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "drivingLicense": {
        "이름": "홍길동",
        "주소": "서울특별시 강남구 테헤란로 123",
        "면허번호": "11-24-123456-01",
        "관할경찰서": "서울강남경찰서",
        "국적": "대한민국",
        "면허상태": "적성검사 만료",
        "취소일자": "",
        "적성검사일자": "20240904",
        "적성검사기관": "강남운전면허시험장",
        "적성검사유효기간": "20240905~20340904",
        "적성검사시작": "20250101",
        "적성검사종료": "20251231",
        "정지기간": "",
        "정지사유": "",
        "재교부일자": "",
        "재교부사유": "",
        "subList": [],
        "취득이력": [
          {
            "면허종류코드": "01",
            "발급일자": "20250314",
            "합격일자": "20250314",
            "발급지역": "서울",
            "발급일련번호": "2025-0001234",
            "학원명": "한빛자동차운전학원",
            "졸업일자": "20250314",
            "공고시험장": "강남시험장",
            "등록일자": "20250314",
            "면허조건": "A"
          }
        ],
        "조회결과": "대상 없음"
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

### 운전면허 결과 조회 / Driver's license lookup result

- **하는 일 / Purpose**: 운전면허 결과 조회 / Driver's license lookup result. REST `POST /rest/get_driving_license`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_license_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 운전·차량 행정 통합 조회 요청 / Driving and vehicle administration combined lookup request

- **하는 일 / Purpose**: 운전·차량 행정 통합 조회 요청 / Driving and vehicle administration combined lookup request. REST `POST /rest/req_license_bundle`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_license_bundle \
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
    "product": "license_bundle",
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
    "product": "license_bundle",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "운전면허 조회",
        "type": "DRIVING_LICENSE",
        "status": "SUCCESS"
      },
      {
        "source": "기납 과태료·범칙금 조회",
        "type": "POLICE_PENALTY",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "drivingLicense": {
        "이름": "홍길동",
        "주소": "서울특별시 강남구 테헤란로 123",
        "면허번호": "11-24-123456-01",
        "관할경찰서": "서울강남경찰서",
        "국적": "대한민국",
        "면허상태": "적성검사 만료",
        "취소일자": "",
        "적성검사일자": "20240904",
        "적성검사기관": "강남운전면허시험장",
        "적성검사유효기간": "20240905~20340904",
        "적성검사시작": "20250101",
        "적성검사종료": "20251231",
        "정지기간": "",
        "정지사유": "",
        "재교부일자": "",
        "재교부사유": "",
        "subList": [],
        "취득이력": [
          {
            "면허종류코드": "01",
            "발급일자": "20250314",
            "합격일자": "20250314",
            "발급지역": "서울",
            "발급일련번호": "2025-0001234",
            "학원명": "한빛자동차운전학원",
            "졸업일자": "20250314",
            "공고시험장": "강남시험장",
            "등록일자": "20250314",
            "면허조건": "A"
          }
        ],
        "조회결과": "대상 없음"
      },
      "policePenalty": {
        "건수": 3,
        "납부내역": [
          {
            "납부일자": "2025-03-14",
            "기관명": "서울특별시 강남구",
            "위반내용": "예시",
            "납부금액": "1280000",
            "전자납부번호": "2025-0001234"
          }
        ]
      },
      "parkingFineTarget": {
        "조회결과": "확인됨",
        "건수": 3,
        "납부대상": [
          {
            "고지번호": "2025-0001234",
            "차량번호": "12가3456",
            "위반일시": "2025-03-14 15:22:31",
            "위반장소": "서울특별시 강남구 테헤란로",
            "납부금액": "1280000",
            "납부기한": "2025-03-14"
          }
        ]
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 126,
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

### 운전·차량 행정 통합 결과 조회 / Driving and vehicle administration combined lookup result

- **하는 일 / Purpose**: 운전·차량 행정 통합 결과 조회 / Driving and vehicle administration combined lookup result. REST `POST /rest/get_license_bundle`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_accident_free_7y \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 7년 무사고 조회 요청 / Seven-year accident-free lookup request

- **하는 일 / Purpose**: 7년 무사고 조회 요청 / Seven-year accident-free lookup request. REST `POST /rest/req_accident_free_7y`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_accident_free_7y \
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
    "product": "accident_free_7y",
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
    "product": "accident_free_7y",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "7년 무사고 조회",
        "type": "ACCIDENT_FREE_7Y",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "accidentFree7y": {
        "조회결과": "조회 결과가 없습니다."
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

### 7년 무사고 결과 조회 / Seven-year accident-free lookup result

- **하는 일 / Purpose**: 7년 무사고 결과 조회 / Seven-year accident-free lookup result. REST `POST /rest/get_accident_free_7y`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_police_penalty \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 기납 과태료·범칙금 조회 요청 / Paid fines and penalties lookup request

- **하는 일 / Purpose**: 기납 과태료·범칙금 조회 요청 / Paid fines and penalties lookup request. REST `POST /rest/req_police_penalty`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_police_penalty \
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
    "product": "police_penalty",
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
    "product": "police_penalty",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "기납 과태료·범칙금 조회",
        "type": "POLICE_PENALTY",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "policePenalty": {
        "건수": 3,
        "납부내역": [
          {
            "납부일자": "2025-03-14",
            "기관명": "서울특별시 강남구",
            "위반내용": "예시",
            "납부금액": "1280000",
            "전자납부번호": "2025-0001234"
          }
        ]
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

### 기납 과태료·범칙금 결과 조회 / Paid fines and penalties lookup result

- **하는 일 / Purpose**: 기납 과태료·범칙금 결과 조회 / Paid fines and penalties lookup result. REST `POST /rest/get_police_penalty`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_driver_career_cert \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","licenseNo":"sample-licenseNo","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 운전경력증명서 조회 요청 / Driving record certificate lookup request

- **하는 일 / Purpose**: 운전경력증명서 조회 요청 / Driving record certificate lookup request. REST `POST /rest/req_driver_career_cert`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `licenseNo` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_driver_career_cert \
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
| `licenseNo` | string | 필수 / Required | 운전면허번호 12자리. 예: 111465276810 | Driver's license number, 12 digits. Example: 111465276810 |
| `reason` | string | 선택 / Optional | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' | Reason for issuance. Entered in the 'purpose' field of the application. 'Other' if omitted |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "driver_career_cert",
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
    "product": "driver_career_cert",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "운전경력증명서 발급",
        "type": "DRIVER_CAREER_CERT",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "driverCareerCert": {
        "문서확인번호": "ABCD-EFGH-IJKL",
        "발급일자": "20250314",
        "성명": "홍길동",
        "발급문서": "JVBERi0xLjQK...",
        "문서파일명": "운전경력증명서.pdf"
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 80,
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

### 운전경력증명서 결과 조회 / Driving record certificate lookup result

- **하는 일 / Purpose**: 운전경력증명서 결과 조회 / Driving record certificate lookup result. REST `POST /rest/get_driver_career_cert`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_pkg_traffic_accident_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","rrn":"sample-rrn","carNumber":"sample-carNumber","ownerName":"sample-ownerName","licenseNo":"sample-licenseNo","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 교통사고 처리 패키지 조회 요청 / Traffic accident handling package lookup request

- **하는 일 / Purpose**: 교통사고 처리 패키지 조회 요청 / Traffic accident handling package lookup request. REST `POST /rest/req_pkg_traffic_accident_check`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `carNumber`, `ownerName`, `licenseNo` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_traffic_accident_check \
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
| `carNumber` | string | 필수 / Required | 자동차 등록번호. 예: 12가1234 | Vehicle registration number. Example: 12가1234 |
| `ownerName` | string | 필수 / Required | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. | Vehicle owner name. For corporate vehicles, use the corporation name (e.g., 주식회사 에이픽). Variations such as (주), 주식회사, and spacing are matched automatically. Do not enter the owner's resident (corporate) registration number. |
| `format` | string | 선택 / Optional | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 | Response format. j on=parsed vehicle information from the registry (default), pdf=original PDF (ba e64), both=both |
| `privacy` | string | 선택 / Optional | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) | Whether to disclose the owner's resident registration number. Disclosed, Hidden, Hidden (resident number), Hidden (usage base). Default: Hidden (resident number) |
| `scope` | string | 선택 / Optional | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 | Vehicle registration history display. Full history or Final history. Default: Full history |
| `admdstCd` | string | 선택 / Optional | 사용본거지 법정동코드. 생략 가능 | Legal-dong code of the usage base. Optional |
| `licenseNo` | string | 필수 / Required | 운전면허번호 12자리. 예: 111465276810 | Driver's license number, 12 digits. Example: 111465276810 |
| `reason` | string | 선택 / Optional | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' | Reason for issuance. Entered in the 'purpose' field of the application. 'Other' if omitted |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_traffic_accident_check",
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
    "product": "pkg_traffic_accident_check",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "교통사고 사실확인원 대상 조회",
        "type": "EFINE_ACCIDENT_CONFIRM",
        "status": "SUCCESS"
      },
      {
        "source": "자동차등록원부 등본 발급",
        "type": "VEHICLE_REGISTER_DOC",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "accidentConfirm": {
        "총건수": 1,
        "내역": [
          {
            "발생일자": "2026-10-15",
            "접수번호": "2026-000001",
            "사건죄명": "교통사고처리특례법위반",
            "수사단서": "112신고",
            "접수방법": "현장접수",
            "구분": "가해"
          }
        ]
      },
      "vehicleRegisterDoc": {
        "문서확인번호": "ABCD-EFGH-IJKL",
        "발급일자": "20250314",
        "성명": "홍길동"
      },
      "driverCareerCert": {
        "문서확인번호": "ABCD-EFGH-IJKL",
        "발급일자": "20250314",
        "성명": "홍길동",
        "발급문서": "JVBERi0xLjQK...",
        "문서파일명": "운전경력증명서.pdf"
      },
      "licenseInfo": {
        "면허보유": true,
        "면허번호": "11-00-000000-00",
        "주소지관서": "서울강남",
        "소지종별": "1종보통",
        "면허상태": "정상",
        "취소내용": "",
        "취소일자": "",
        "면허조건": "",
        "적성검사일자": "2024-09-04",
        "적성검사지": "강남운전면허시험장",
        "적성검사기간": "2034-01-01 ~ 2034-12-31",
        "연기일자": "",
        "연기사유": "",
        "재발급일자": "",
        "재발급사유": "",
        "면허증제작일자": "2024-09-10",
        "종별내역": [
          {
            "종별": "1종보통",
            "발급일자": "2014-09-04",
            "합격일자": "2014-09-03",
            "발급지역": "서울",
            "발급일련번호": "000000",
            "학원명": "",
            "졸업일자": "",
            "발행시험장": "강남운전면허시험장",
            "등록일자": "2014-09-04",
            "면허조건": "",
            "취소구분": "",
            "취소일자": ""
          }
        ]
      },
      "licenseSuspension": {
        "정지여부": false,
        "면허번호": "",
        "정지내역": [],
        "추가항목": {}
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 224,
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

### 교통사고 처리 패키지 결과 조회 / Traffic accident handling package lookup result

- **하는 일 / Purpose**: 교통사고 처리 패키지 결과 조회 / Traffic accident handling package lookup result. REST `POST /rest/get_pkg_traffic_accident_check`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_pkg_rental_eligibility_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","rrn":"sample-rrn","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 대여 자격 확인 패키지 조회 요청 / Rental eligibility check package lookup request

- **하는 일 / Purpose**: 대여 자격 확인 패키지 조회 요청 / Rental eligibility check package lookup request. REST `POST /rest/req_pkg_rental_eligibility_check`, 20P / 20 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `rrn` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_pkg_rental_eligibility_check \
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

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "pkg_rental_eligibility_check",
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
    "product": "pkg_rental_eligibility_check",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "운전면허 보유·상태 조회",
        "type": "EFINE_LICENSE_INFO",
        "status": "SUCCESS"
      },
      {
        "source": "운전면허 정지기간 조회",
        "type": "EFINE_LICENSE_SUSPENSION",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "licenseInfo": {
        "면허보유": true,
        "면허번호": "11-00-000000-00",
        "주소지관서": "서울강남",
        "소지종별": "1종보통",
        "면허상태": "정상",
        "취소내용": "",
        "취소일자": "",
        "면허조건": "",
        "적성검사일자": "2024-09-04",
        "적성검사지": "강남운전면허시험장",
        "적성검사기간": "2034-01-01 ~ 2034-12-31",
        "연기일자": "",
        "연기사유": "",
        "재발급일자": "",
        "재발급사유": "",
        "면허증제작일자": "2024-09-10",
        "종별내역": [
          {
            "종별": "1종보통",
            "발급일자": "2014-09-04",
            "합격일자": "2014-09-03",
            "발급지역": "서울",
            "발급일련번호": "000000",
            "학원명": "",
            "졸업일자": "",
            "발행시험장": "강남운전면허시험장",
            "등록일자": "2014-09-04",
            "면허조건": "",
            "취소구분": "",
            "취소일자": ""
          }
        ]
      },
      "licenseSuspension": {
        "정지여부": false,
        "면허번호": "",
        "정지내역": [],
        "추가항목": {}
      },
      "licenseIncapacity": {
        "총건수": 0,
        "내역": [
          {
            "면허번호": "11-00-000000-00",
            "결격시작일": "2026-01-01",
            "결격종료일": "2027-01-01",
            "결격상태": "결격중"
          }
        ]
      },
      "penaltyPoints": {
        "처분벌점": 10,
        "1년누산점수": {
          "점수": 10,
          "누산시작일": "2026-01-01",
          "최종위반일": "2026-05-01",
          "누산종료일": "2026-12-31",
          "내역여부": false,
          "안내문구": "조회된 벌점내역이 없습니다"
        },
        "2년누산점수": {
          "점수": 10,
          "누산시작일": "2026-01-01",
          "최종위반일": "2026-05-01",
          "누산종료일": "2026-12-31",
          "내역여부": false,
          "안내문구": "조회된 벌점내역이 없습니다"
        },
        "3년누산점수": {
          "점수": 10,
          "누산시작일": "2026-01-01",
          "최종위반일": "2026-05-01",
          "누산종료일": "2026-12-31",
          "내역여부": false,
          "안내문구": "조회된 벌점내역이 없습니다"
        },
        "벌점내역여부": true
      }
    },
    "message": "인증이 완료되었습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 168,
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

### 대여 자격 확인 패키지 결과 조회 / Rental eligibility check package lookup result

- **하는 일 / Purpose**: 대여 자격 확인 패키지 결과 조회 / Rental eligibility check package lookup result. REST `POST /rest/get_pkg_rental_eligibility_check`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `transactionId`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


