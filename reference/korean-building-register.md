# 건축물대장 조회 (Korean building register lookup)

**건축물대장을 조회하는 API(요청→결과 방식과 즉시 조회 지원).**

**Look up Korean building registers with an issue-and-wait flow or direct lookup.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 건축물대장 조회 요청 | `req_building_register` | 건축물대장 등본 발급을 접수합니다. 건물 소유자·면적·용도·사용승인일과 위반건축물 표기 여부를 등본 원문으로 확인할 때 씁니다. 이용자 본인인증 없이 발급 대상 주소로만 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 주소와 대장 구분을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고, 문서가 준비되는 1~2분 뒤 get_build |
| 건축물대장 결과 조회 | `get_building_register` | req_building_register의 transactionId 로 건축물대장 등본 발급 결과를 조회합니다. COLLECTING 이면 문서를 준비 중이니 잠시 뒤 같은 ID 로 다시 조회하세요(5초→10초→20초→30초 간격). 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable 과 status |
| 건축물대장 즉시 조회 | `bldrgst` | Look up a Korean building register by parcel number or lot address. PNU 또는 시군구·법정동·번지로 표제부·총괄표제부·기본개요·층별개요·전유부·전유공용면적·주택가격·오수정화시설·부속지번·지역지구구역을 조회합니다. PNU(19자리) 또는 sigunguCd·bjdongCd 중 하나가 필요합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 건축물대장 조회 요청 / Building register lookup request

- **하는 일 / Purpose**: 건축물대장 조회 요청 / Building register lookup request. REST `POST /rest/req_building_register`, 80P / 80 P.
- **필수 입력 / Required input**: `address`, `ledgerSe`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_building_register \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"transactionId":"sample-transactionId"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 필수 / Required | 시도·시군구를 뺀 도로명과 본번 | Road name and main number, excluding city/province and district |
| `ledgerSe` | string | 필수 / Required | 일반 또는 집합 | General or collective |
| `kind` | string | 선택 / Optional | 일반일 때: 총괄, 일반, 다가구 | For general: summary, general, multi-household |
| `part` | string | 선택 / Optional | 집합일 때: 총괄, 표제부, 전유부, 임대형기숙사 | For collective: summary, title section, exclusive section, rental dormitory |
| `addrSe` | string | 선택 / Optional | 01 도로명, 02 지번 | 01 road name, 02 lot number |
| `ground` | string | 선택 / Optional | 지상 0, 지하 1, 공중 2 | Above ground 0, underground 1, aerial 2 |
| `bubun` | string | 선택 / Optional | 부번 | Sub-number |
| `dngNm` | string | 선택 / Optional | 동 이름 | Building (dong) name |
| `hoNm` | string | 선택 / Optional | 호 이름 | Unit (ho) name |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "schemaVersion": "1.0",
    "transactionId": "9f2c4a7b1d8e35c60a4f7b2d1e9c803a",
    "product": "building_register",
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
    "product": "building_register",
    "status": "SUCCESS",
    "resultAvailable": true,
    "charged": true,
    "sources": [
      {
        "source": "건축물대장 등본 발급",
        "type": "BUILDING_REGISTER",
        "status": "SUCCESS"
      }
    ],
    "checkedAt": "2026-09-20T04:47:33+09:00",
    "resultExpiresAt": "2026-09-20T04:57:33.000+09:00",
    "result": {
      "buildingRegisterDoc": {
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
        "문서파일명": "건축물대장(등본).pdf"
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

### 건축물대장 결과 조회 / Building register lookup result

- **하는 일 / Purpose**: 건축물대장 결과 조회 / Building register lookup result. REST `POST /rest/get_building_register`, 1회 무료, 2회부터 30P / first free, then 30 P.
- **필수 입력 / Required input**: `transactionId`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/bldrgst \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"pnu":"sample-pnu"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `transactionId` | string | 필수 / Required | 접수 응답의 transactionId 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 건축물대장 즉시 조회 / Instant building register lookup

- **하는 일 / Purpose**: 건축물대장 즉시 조회 / Instant building register lookup. REST `POST /rest/bldrgst`, 30P / 30 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `pnu` | string | 조건부 / Conditional | 필지고유번호 19자리입니다(시군구 5 + 법정동 5 + 대지·산 1 + 본번 4 + 부번 4). 보내면 `sigunguCd`·`bjdongCd`·`platGbCd`·`bun`·`ji`는 무시합니다. 하이픈·공백 없이 숫자 19자리 문자열로 보냅니다. 11번째 자리는 `1`(대지) 또는 `2`(산)여야 하며, 형식이 다르면 실패합니다. JSON 본문으로 보낼 때도 숫자가 아니라 문자열로 보내야 앞자리 0과 자릿수가 보존됩니다. 예: `1168010100100120000` | 19-digit parcel unique number (city/county/district 5 + legal dong 5 + lot/mountain 1 + main number 4 + sub-number 4). If sent, `sigunguCd`, `bjdongCd`, `platGbCd`, `bun`, and `ji` are ignored. Send as a 19-digit string without hyphens or spaces. The 11th digit must be `1` (lot) or `2` (mountain); otherwise it fails. Even in a JSON body, send it as a string rather than a number to preserve leading zeros and length. Example: `1168010100100120000` |
| `sigunguCd` | string | 조건부 / Conditional | 시군구코드 5자리입니다. `pnu`가 없을 때 필요합니다. 법정동코드 10자리의 앞 5자리입니다. 예: `11680` | 5-digit city/county/district code. Required when `pnu` is absent. It is the first 5 digits of the 10-digit legal dong code. Example: `11680` |
| `bjdongCd` | string | 조건부 / Conditional | 법정동코드 5자리입니다. `pnu`가 없을 때 필요합니다. 법정동코드 10자리의 뒤 5자리입니다. 예: `10100` | 5-digit legal dong code. Required when `pnu` is absent. It is the last 5 digits of the 10-digit legal dong code. Example: `10100` |
| `platGbCd` | string | 선택 / Optional | 대지·산 구분입니다. `0` 대지(기본), `1` 산. `대지`·`대`·`산`·`임야` 표기도 받으며 그 밖의 값은 실패합니다. PNU의 11번째 자리(`1` 대지·`2` 산)와 값이 다르니 주의하세요. | Lot/mountain type. `0` lot (default), `1` mountain. The labels `대지`, `대`, `산`, `임야` are also accepted; other values fail. Note that this differs from the 11th digit of the PNU (`1` lot, `2` mountain). |
| `bun` | string | 선택 / Optional | 본번입니다. 1~4자리 숫자를 받아 앞을 0으로 채워 4자리로 맞춥니다(`12` → `0012`). 생략하면 `0000`입니다. 숫자가 아닌 글자가 섞이거나 5자리 이상이면 실패합니다. | Main number. Accepts 1~4 digits and left-pads with zeros to 4 digits (`12` → `0012`). Defaults to `0000` if omitted. Fails if non-numeric characters are mixed in or if it has 5 or more digits. |
| `ji` | string | 선택 / Optional | 부번입니다. 본번과 같은 규칙으로 4자리로 맞추며 생략하면 `0000`입니다. | Sub-number. Padded to 4 digits by the same rule as the main number; defaults to `0000` if omitted. |
| `type` | string | 선택 / Optional | 조회할 대장 종류입니다. 기본 `title`입니다. 아래 type 허용값 표의 영문 값이나 한글 이름(예: `전유부`)을 씁니다. | Type of register to look up. Default `title`. Use the English value from the type allowed-values table below, or the Korean name (e.g., `전유부`). |
| `startDate` | string | 선택 / Optional | 대장 생성일 범위의 시작입니다. `title`·`recap`에서만 씁니다. `2024`·`2024-06`·`202406`·`20240101`·`2024-01-01` 형식을 받으며, 연·월만 보내면 그 기간의 첫날로 맞춥니다. | Start of the register creation date range. Used only with `title` and `recap`. Accepts the formats `2024`, `2024-06`, `202406`, `20240101`, `2024-01-01`; if only year/month is sent, it is set to the first day of that period. |
| `endDate` | string | 선택 / Optional | 대장 생성일 범위의 끝입니다. `title`·`recap`에서만 씁니다. 연·월만 보내면 그 기간의 마지막 날로 맞춥니다(`2024` → `20241231`). | End of the register creation date range. Used only with `title` and `recap`. If only year/month is sent, it is set to the last day of that period (`2024` → `20241231`). |
| `dongNm` | string | 선택 / Optional | 동 이름입니다. `floor`·`expos`·`area`·`price`에서 씁니다. 대장 표기와 같게 보냅니다(예: `101동`). 40자까지 읽습니다. | Building (dong) name. Used with `floor`, `expos`, `area`, and `price`. Send it the same as written in the register (e.g., `101동`). Up to 40 characters are read. |
| `hoNm` | string | 선택 / Optional | 호 이름입니다. `floor`·`expos`·`area`·`price`에서 씁니다. 예: `1203호`. 40자까지 읽습니다. | Unit (ho) name. Used with `floor`, `expos`, `area`, and `price`. Example: `1203호`. Up to 40 characters are read. |
| `flrNo` | integer | 선택 / Optional | 층 번호입니다. `area`에서만 씁니다. -99~999 사이 정수이며 지하는 음수로 보냅니다(지하 1층 → `-1`). | Floor number. Used only with `area`. An integer between -99 and 999; send underground floors as negative numbers (basement 1 → `-1`). |
| `pageNo` | integer | 선택 / Optional | 쪽 번호입니다. 1부터 시작하며 기본 1입니다. 0 이하이거나 숫자가 아니면 1로 봅니다. | Page number. Starts at 1; default 1. Values of 0 or less, or non-numeric values, are treated as 1. |
| `numOfRows` | integer | 선택 / Optional | 한 쪽에 받을 건수입니다. 기본 20, 최대 100입니다. 100보다 크게 보내면 100으로 맞춥니다. | Number of items per page. Default 20, maximum 100. Values above 100 are capped to 100. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "type": "area",
    "params": {
      "sigunguCd": "11680",
      "bjdongCd": "10100",
      "platGbCd": "0",
      "bun": "0012",
      "ji": "0000",
      "hoNm": "1203호",
      "numOfRows": 20,
      "pageNo": 1
    },
    "items": [
      {
        "platPlc": "서울특별시 강남구 역삼동 12번지",
        "newPlatPlc": "서울특별시 강남구 예시로 123 (역삼동)",
        "bldNm": "예시타워",
        "dongNm": " ",
        "hoNm": "1203호",
        "flrNo": 12,
        "flrNoNm": "12층",
        "exposPubuseGbCdNm": "전유",
        "mainPurpsCdNm": "공동주택",
        "strctCdNm": "철근콘크리트구조",
        "area": 84.97,
        "crtnDay": "20220813"
      }
    ],
    "count": 1,
    "totalCount": 3,
    "pageNo": 1,
    "numOfRows": 20
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 640
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.type` | string | 조회한 대장 종류의 영문 값입니다. 한글 이름으로 보냈어도 영문 값으로 옵니다. | English value of the register type queried. Returned as the English value even if sent as a Korean name. |
| `data.params` | object | 실제로 적용된 조회 조건입니다. sigunguCd·bjdongCd·platGbCd·bun·ji·numOfRows·pageNo와, 보낸 경우 startDate·endDate(YYYYMMDD)·dongNm·hoNm·flrNo를 담습니다. PNU가 어... | Query conditions actually applied. Contains sigunguCd, bjdongCd, platGbCd, bun, ji, numOfRows, pageNo and, if sent, startDate, endDate (YYYYMMDD), dongNm, hoNm, flrNo. If PNU is ... |
| `data.count` | integer | 이번 응답 items에 담긴 건수입니다. | Number of entries in items of this response. |
| `data.totalCount` | integer | 조건에 맞는 전체 건수입니다. Math.ceil(totalCount / numOfRows)가 마지막 쪽 번호입니다. | Total number of entries matching the conditions. Math.ceil(totalCount / numOfRows) is the last page number. |
| `data.pageNo` | integer | 이번 쪽 번호입니다. | Current page number. |
| `data.numOfRows` | integer | 한 쪽에 적용된 건수입니다. | Number of entries applied per page. |
| `data.items` | array | 대장 항목 목록입니다. totalCount가 0이면 빈 배열입니다. | List of register entries. Empty array if totalCount is 0. |
| `data.items[].platPlc` | string | 지번 주소입니다. | Lot number address. |
| `data.items[].newPlatPlc` | string | 도로명 주소입니다. 도로명이 없는 필지는 빈 값일 수 있습니다. | Road name address. May be empty for lots without a road name. |
| `data.items[].bldNm` | string | 건물 이름입니다. 이름이 없는 건물은 빈 값이거나 공백입니다. | Building name. Empty or blank for buildings without a name. |
| `data.items[].dongNm` | string | 동 이름입니다. 동 구분이 없으면 공백(" ")일 수 있으니 앞뒤 공백을 지우고 비교하세요. | Dong (building block) name. May be a blank (" ") if there is no dong distinction, so trim leading and trailing spaces before comparing. |
| `data.items[].hoNm` | string | 호 이름입니다. 전유부·전유공용면적·주택가격에서 옵니다. | Unit (ho) name. Comes from exclusive-area, exclusive/common area, and housing price entries. |
| `data.items[].flrNo` | integer | 층 번호입니다. 지상·지하는 함께 오는 flrNoNm(층 표기, 예: 지1층·12층)으로 구분해 화면에 보여 주세요. | Floor number. Distinguish above-ground and basement using flrNoNm (floor label, e.g. 지1층, 12층), which comes with it, when displaying. |
| `data.items[].exposPubuseGbCdNm` | string | 전유·공용 구분입니다. 전유공용면적에서 전유 또는 공용으로 옵니다. | Exclusive/common classification. Comes as 전유 or 공용 in exclusive/common area. |
| `data.items[].mainPurpsCdNm` | string | 주용도 이름입니다. 예: 공동주택, 제2종근린생활시설 | Main use name. Example: 공동주택, 제2종근린생활시설 |
| `data.items[].strctCdNm` | string | 구조 이름입니다. 예: 철근콘크리트구조 | Structure name. Example: 철근콘크리트구조 |
| `data.items[].platArea` | number | 대지면적(㎡)입니다. 표제부에서 옵니다. | Site area (㎡). Comes from the title section. |
| `data.items[].archArea` | number | 건축면적(㎡)입니다. 표제부에서 옵니다. | Building area (㎡). Comes from the title section. |
| `data.items[].totArea` | number | 연면적(㎡)입니다. 표제부·총괄표제부에서 옵니다. | Total floor area (㎡). Comes from the title section and general title section. |
| `data.items[].useAprDay` | string | 사용승인일(YYYYMMDD)입니다. 기록이 없으면 빈 값입니다. | Use approval date (YYYYMMDD). Empty if there is no record. |
| `data.items[].crtnDay` | string | 대장 생성일(YYYYMMDD)입니다. startDate·endDate는 이 값을 기준으로 거릅니다. | Register creation date (YYYYMMDD). startDate and endDate filter by this value. |
| `data.items[].area` | number | 면적(㎡)입니다. 전유공용면적·층별개요에서 씁니다. 공용면적은 행마다 따로 오므로 호 전체 면적은 같은 호의 행을 더해 구합니다. | Area (㎡). Used in exclusive/common area and floor overview. Common area comes as separate rows, so sum the rows of the same unit to get the unit's total area. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |


