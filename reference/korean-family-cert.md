# 가족관계·기본·혼인관계 증명서 (Korean family relation certificates)

**기본증명서, 가족관계증명서, 혼인관계증명서를 본인 승인으로 받아오는 API.**

**Fetch Korean basic, family relation and marriage relation certificates.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 가족관계증명서 조회 요청 | `req_family_cert_family` | 가족관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_family에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 가족관계증명서 결과 조회 | `get_family_cert_family` | req_family_cert_family의 transactionId로 승인 상태와 가족관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. result |
| 기본증명서 조회 요청 | `req_family_cert_basic` | 기본증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_basic에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 기본증명서 결과 조회 | `get_family_cert_basic` | req_family_cert_basic의 transactionId로 승인 상태와 기본증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAva |
| 혼인관계증명서 조회 요청 | `req_family_cert_marriage` | 혼인관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_marriage에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| 혼인관계증명서 결과 조회 | `get_family_cert_marriage` | req_family_cert_marriage의 transactionId로 승인 상태와 혼인관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resu |
| 가족관계 증명서 통합 조회 요청 | `req_family_cert_bundle` | 가족관계 증명서 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하 |
| 가족관계 증명서 통합 결과 조회 | `get_family_cert_bundle` | req_family_cert_bundle의 transactionId로 승인 상태와 가족관계 증명서 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. res |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 가족관계증명서 조회 요청 / Family relation certificate lookup request

- **하는 일 / Purpose**: 가족관계증명서 조회 요청 / Family relation certificate lookup request. REST `POST /rest/req_family_cert_family`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthday`, `phone`, `provider`, `rrn`, `add_info` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_family_cert_family \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 발급 대상자 이름 | Name of the person the certificate is issued for |
| `birthday` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `provider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 / Required | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. | Resident registration number of the person receiving the certificate, 13 digits or the last 7 digits. Required for login. |
| `add_info` | string | 필수 / Required | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) | Additional information target. One of father, mother, spouse, child, or registered domicile (or 01 to 05) |
| `add_name` | string | 선택 / Optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. | Name of the additional information target. Required when add_info is not registered domicile. |
| `add_cntr` | string | 선택 / Optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. | Registered domicile address. Required when add_info is registered domicile. |
| `issue_reason` | string | 선택 / Optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) | Application reason. Personal identity or family relationship verification (11, default), submission to a domestic institution (12), year-end tax settlement (13), submission overseas (14), other such as identity verification (15) |
| `format` | string | 선택 / Optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) | Result format. pdf (includes the original PDF, default), j on (issuance information only) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "family_cert_family",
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
    "product": "family_cert_family",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "가족관계증명서 발급",
        "type": "EFAMILY_02",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "familyCertFamily": {
        "증명서": "가족관계증명서",
        "발급기관": "(기관명)",
        "발급일시": "2026-12-07 20:53:00",
        "발급": {
          "문서파일명": "가족관계증명서_20261207.pdf",
          "문서크기": 152340,
          "문서해시": "9f2c...",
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

### 가족관계증명서 결과 조회 / Family relation certificate lookup result

- **하는 일 / Purpose**: 가족관계증명서 결과 조회 / Family relation certificate lookup result. REST `POST /rest/get_family_cert_family`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_family_cert_basic \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthday":"sample-birthday","phone":"sample-phone","provider":"sample-provider","rrn":"sample-rrn","add_info":"sample-add_info","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 기본증명서 조회 요청 / Basic certificate lookup request

- **하는 일 / Purpose**: 기본증명서 조회 요청 / Basic certificate lookup request. REST `POST /rest/req_family_cert_basic`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthday`, `phone`, `provider`, `rrn`, `add_info` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_family_cert_basic \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 발급 대상자 이름 | Name of the person the certificate is issued for |
| `birthday` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `provider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 / Required | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. | Resident registration number of the person receiving the certificate, 13 digits or the last 7 digits. Required for login. |
| `add_info` | string | 필수 / Required | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) | Additional information target. One of father, mother, spouse, child, or registered domicile (or 01 to 05) |
| `add_name` | string | 선택 / Optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. | Name of the additional information target. Required when add_info is not registered domicile. |
| `add_cntr` | string | 선택 / Optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. | Registered domicile address. Required when add_info is registered domicile. |
| `issue_reason` | string | 선택 / Optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) | Application reason. Personal identity or family relationship verification (11, default), submission to a domestic institution (12), year-end tax settlement (13), submission overseas (14), other such as identity verification (15) |
| `format` | string | 선택 / Optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) | Result format. pdf (includes the original PDF, default), j on (issuance information only) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "family_cert_basic",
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
    "product": "family_cert_basic",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "기본증명서 발급",
        "type": "EFAMILY_01",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "familyCertBasic": {
        "증명서": "가족관계증명서",
        "발급기관": "(기관명)",
        "발급일시": "2026-12-07 20:53:00",
        "발급": {
          "문서파일명": "가족관계증명서_20261207.pdf",
          "문서크기": 152340,
          "문서해시": "9f2c...",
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

### 기본증명서 결과 조회 / Basic certificate lookup result

- **하는 일 / Purpose**: 기본증명서 결과 조회 / Basic certificate lookup result. REST `POST /rest/get_family_cert_basic`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_family_cert_marriage \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthday":"sample-birthday","phone":"sample-phone","provider":"sample-provider","rrn":"sample-rrn","add_info":"sample-add_info","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 혼인관계증명서 조회 요청 / Marriage relation certificate lookup request

- **하는 일 / Purpose**: 혼인관계증명서 조회 요청 / Marriage relation certificate lookup request. REST `POST /rest/req_family_cert_marriage`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthday`, `phone`, `provider`, `rrn`, `add_info` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_family_cert_marriage \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 발급 대상자 이름 | Name of the person the certificate is issued for |
| `birthday` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `provider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 / Required | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. | Resident registration number of the person receiving the certificate, 13 digits or the last 7 digits. Required for login. |
| `add_info` | string | 필수 / Required | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) | Additional information target. One of father, mother, spouse, child, or registered domicile (or 01 to 05) |
| `add_name` | string | 선택 / Optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. | Name of the additional information target. Required when add_info is not registered domicile. |
| `add_cntr` | string | 선택 / Optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. | Registered domicile address. Required when add_info is registered domicile. |
| `issue_reason` | string | 선택 / Optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) | Application reason. Personal identity or family relationship verification (11, default), submission to a domestic institution (12), year-end tax settlement (13), submission overseas (14), other such as identity verification (15) |
| `format` | string | 선택 / Optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) | Result format. pdf (includes the original PDF, default), j on (issuance information only) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "family_cert_marriage",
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
    "product": "family_cert_marriage",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "혼인관계증명서 발급",
        "type": "EFAMILY_03",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "familyCertMarriage": {
        "증명서": "가족관계증명서",
        "발급기관": "(기관명)",
        "발급일시": "2026-12-07 20:53:00",
        "발급": {
          "문서파일명": "가족관계증명서_20261207.pdf",
          "문서크기": 152340,
          "문서해시": "9f2c...",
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

### 혼인관계증명서 결과 조회 / Marriage relation certificate lookup result

- **하는 일 / Purpose**: 혼인관계증명서 결과 조회 / Marriage relation certificate lookup result. REST `POST /rest/get_family_cert_marriage`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/req_family_cert_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthday":"sample-birthday","phone":"sample-phone","provider":"sample-provider","rrn":"sample-rrn","add_info":"sample-add_info","telco":"sample-telco"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 가족관계 증명서 통합 조회 요청 / Family relation certificates combined lookup request

- **하는 일 / Purpose**: 가족관계 증명서 통합 조회 요청 / Family relation certificates combined lookup request. REST `POST /rest/req_family_cert_bundle`, 146P / 146 P.
- **필수 입력 / Required input**: `name`, `birthday`, `phone`, `provider`, `rrn`, `add_info` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_family_cert_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 발급 대상자 이름 | Name of the person the certificate is issued for |
| `birthday` | string | 필수 / Required | 생년월일 YYYYMMDD | Date of birth, YYYYMMDD |
| `phone` | string | 필수 / Required | 본인 명의 휴대폰 번호(숫자만) | Mobile phone number in the user's own name (digits only) |
| `provider` | string | 필수 / Required | 간편인증 방식 | Simple authentication method |
| `telco` | string | 조건부 / Conditional | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) | Carrier (required when authProvider is pass: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 / Required | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. | Resident registration number of the person receiving the certificate, 13 digits or the last 7 digits. Required for login. |
| `add_info` | string | 필수 / Required | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) | Additional information target. One of father, mother, spouse, child, or registered domicile (or 01 to 05) |
| `add_name` | string | 선택 / Optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. | Name of the additional information target. Required when add_info is not registered domicile. |
| `add_cntr` | string | 선택 / Optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. | Registered domicile address. Required when add_info is registered domicile. |
| `issue_reason` | string | 선택 / Optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) | Application reason. Personal identity or family relationship verification (11, default), submission to a domestic institution (12), year-end tax settlement (13), submission overseas (14), other such as identity verification (15) |
| `format` | string | 선택 / Optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) | Result format. pdf (includes the original PDF, default), j on (issuance information only) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "family_cert_bundle",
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
    "cost": 146,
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
    "product": "family_cert_bundle",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "기본증명서 발급",
        "type": "EFAMILY_01",
        "status": "SUCCESS"
      },
      {
        "source": "가족관계증명서 발급",
        "type": "EFAMILY_02",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "familyCertBasic": {
        "증명서": "가족관계증명서",
        "발급기관": "(기관명)",
        "발급일시": "2026-12-07 20:53:00",
        "발급": {
          "문서파일명": "가족관계증명서_20261207.pdf",
          "문서크기": 152340,
          "문서해시": "9f2c...",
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
      },
      "familyCertFamily": {
        "증명서": "가족관계증명서",
        "발급기관": "(기관명)",
        "발급일시": "2026-12-07 20:53:00",
        "발급": {
          "문서파일명": "가족관계증명서_20261207.pdf",
          "문서크기": 152340,
          "문서해시": "9f2c...",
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
      },
      "familyCertMarriage": {
        "증명서": "가족관계증명서",
        "발급기관": "(기관명)",
        "발급일시": "2026-12-07 20:53:00",
        "발급": {
          "문서파일명": "가족관계증명서_20261207.pdf",
          "문서크기": 152340,
          "문서해시": "9f2c...",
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

### 가족관계 증명서 통합 결과 조회 / Family relation certificates combined lookup result

- **하는 일 / Purpose**: 가족관계 증명서 통합 결과 조회 / Family relation certificates combined lookup result. REST `POST /rest/get_family_cert_bundle`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


