# 건축물대장 초본 발급 (Korean building register extract issuance)

**본인 승인으로 건축물대장 초본을 발급받는 API.**

**Issue a Korean building register extract with the owner's own approval.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 건축물대장 초본 발급 접수 요청 | `req_building_register_cho` | 건축물대장 초본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_building_register_cho에 전달하세요. 같은 대상을 반복 접수하지 마세요. |
| 건축물대장 초본 발급 접수 결과 조회 | `get_building_register_cho` | req_building_register_cho의 transactionId로 건축물대장 초본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 건축물대장 초본 발급 접수 요청 / Building register abstract issue job request

- **하는 일 / Purpose**: 건축물대장 초본 발급 접수 요청 / Building register abstract issue job request. REST `POST /rest/req_building_register_cho`, 80P / 80 P.
- **필수 입력 / Required input**: `name`, `birthDate`, `phone`, `authProvider`, `address`, `ledgerSe` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_building_register_cho \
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
| `address` | string | 필수 / Required | 건물 소재지. 시도·시군구를 뺀 도로명과 건물번호(본번). 예: 세종대로 110 | Building location. Road name and building number (main) without the city/province and city/county/district. Example: 세종대로 110 |
| `addrSe` | string | 선택 / Optional | 주소 구분. 01 도로명, 02 지번. 기본 도로명 | Address type. 01 road name, 02 lot number. Default: road name |
| `ground` | string | 선택 / Optional | 건축물 구분. 지상(0)·지하(1)·공중(2). 기본 지상 | Building type. Above ground (0), underground (1), aerial (2). Default: above ground |
| `bubun` | string | 선택 / Optional | 부번. 없으면 0 | Sub number. 0 if none |
| `dngNo` | string | 선택 / Optional | 동 코드(동 목록 조회 결과). 예: 01 | Building (dong) code (result of the building list query). Example: 01 |
| `dngNm` | string | 선택 / Optional | 동명. 예: 101동 | Building name. Example: 101동 |
| `hoNm` | string | 선택 / Optional | 호명. 예: 1001호 | Unit name. Example: 1001호 |
| `ledgerSe` | string | 필수 / Required | 대장 구분. 일반(단독주택·다가구) 또는 집합(아파트·연립·다세대·오피스텔) | Register type. General (detached house, multi-family) or collective (apartment, row house, multi-unit, officetel) |
| `kind` | string | 선택 / Optional | 대장 종류(대장 구분이 일반일 때). 총괄·일반·다가구 | Register kind (when register type is general). Overall, general, multi-family |
| `part` | string | 선택 / Optional | 대장 종류(대장 구분이 집합일 때). 총괄·표제부·전유부·임대형기숙사 | Register kind (when register type is collective). Overall, title section, exclusive section, rental dormitory |
| `receive` | string | 선택 / Optional | 수령방법. 예: 0533/온라인발급(본인출력) | Delivery method. Example: 0533/온라인발급(본인출력) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "building_register_cho",
    "status": "AUTH_REQUESTED",
    "resultAvailable": false,
    "charged": true,
    "sources": [],
    "message": "발급을 준비하고 있습니다.",
    "approvals": 0,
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
    "product": "building_register_cho",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "건축물대장 초본 발급",
        "type": "BUILDING_REGISTER_CHO",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "buildingRegisterDocCho": {
        "문서확인번호": "ABCD-EFGH-IJKL",
        "발급일자": "20250314",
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
        "문서파일명": "건축물대장(초본).pdf"
      }
    },
    "message": "발급이 완료되었습니다.",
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
| `data.status` | string | 처리 상태 (AUTH_REQUESTED: 접수 완료) | Processing status (AUTH_REQUESTED: submission completed) |
| `data.message` | string | 상태 메시지 (예: "발급을 준비하고 있습니다.") | Status message (e.g. "발급을 준비하고 있습니다.") |
| `data.approvals` | integer | 이용자 승인 횟수. 이용자 인증이 없으므로 0 입니다. | Number of user approvals. 0, since there is no user authentication. |
| `data.resultAvailable` | boolean | 결과 데이터 포함 여부. 접수 응답은 항상 false 입니다. | Whether result data is included. Always false in the submission response. |
| `data.charged` | boolean | 이번 호출의 과금 발생 여부. 접수·선결제에 성공하면 true 입니다. | Whether a charge occurred for this call. true if submission and prepayment succeeded. |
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
| `data.progress` | object | 진행률(COLLECTING 일 때). total(전체 항목), completed(완료 항목) | Progress (when COLLECTING). total (all items), completed (completed items) |

### 건축물대장 초본 발급 접수 결과 조회 / Building register abstract issue job result

- **하는 일 / Purpose**: 건축물대장 초본 발급 접수 결과 조회 / Building register abstract issue job result. REST `POST /rest/get_building_register_cho`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


