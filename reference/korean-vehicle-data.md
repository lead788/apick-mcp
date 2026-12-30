# 차량 제원·부품 정보 (Korean vehicle catalog, emission and parts data)

**차량 목록, 차종별 정보, 배출가스 인증, 부품 품번을 조회하는 API.**

**Korean vehicle catalog, model info, emission certification and parts number lookup.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 차량목록 조회 | `vehicle_catalog` | List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes when known. 차량을 제조사·차명·연식·등급 목록으로 조회합니다. 타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기를 함께 돌려줍니다. 모든 조건을 비우면 전체 차량 목록을, maker만 넣으면 그 브랜드의 모든 차량 |
| 차종별 차량정보 조회 | `vehicle_model_info` | Look up specifications of a Korean-market vehicle model (passenger cars and motorcycles/scooters) by brand, model name, model year and trim. 브랜드·차명·연식·등급으로 해당 차종(승용차와 오토바이·스쿠터 같은 이륜차)의 제원(배기량·연비·치수·타이어·소모품 규격 등), 사양, 등급 |
| 배출가스 인증정보 조회 | `vehicle_emission` | Look up Korean vehicle emission certification details by emission certification number. 배출가스인증번호로 인증일·차명·제조사·제작국가·연료·배출가스차종·배기량·엔진출력·변속기·공차중량·총중량과 인증 이력을 조회합니다. 입력은 차량번호가 아니라 배출가스인증번호이며, 배출가스 등급은 제공하지 않습니다. |
| 차량 부품정보 조회 | `vehicle_parts` | Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year. 제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류·세부분류와 엔진(engine)·바디(bodyType)·트림(trim) 조건으로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소 |
| 차량 부품 품번 조회 | `vehicle_part` | Look up a vehicle part and the vehicles it fits by OEM part number. OEM 품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건), 구조화된 적용성(연식 범위·엔진·바디·트림)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 차량목록 조회 / Vehicle list lookup

- **하는 일 / Purpose**: 차량목록 조회 / Vehicle list lookup. REST `POST /rest/vehicle_catalog`, 15P / 15 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/vehicle_model_info \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"maker":"sample-maker","model":"sample-model"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `maker` | string | 선택 / Optional | 브랜드입니다. 예: `테슬라`, `현대`, `BMW`. 영문 표기(`Tesla`, `Hyundai`)와 `(주)` 같은 꼬리 표기도 받습니다. | Brand. Example: `테슬라`, `현대`, `BMW`. English names (`Tesla`, `Hyundai`) and suffixes such as `(주)` are also accepted. |
| `model` | string | 선택 / Optional | 차명입니다. 예: `모델 Y`, `K5`. 영문 차명(`Model Y`)도 표준 차명으로 바꿔 찾습니다. | Model name. Example: `모델 Y`, `K5`. English model names (`Model Y`) are also converted to the standard model name for lookup. |
| `modelYear` | string | 선택 / Optional | 연식입니다. `2026`, `26`, `26년식` 형식을 받습니다. | Model year. Accepts the formats `2026`, `26`, `26년식`. |
| `trim` | string | 선택 / Optional | 등급입니다. 예: `프리미엄 rwd`, `Premium RWD`. 한글·영문 표기를 같은 등급으로 비교합니다. | Trim. Example: `프리미엄 rwd`, `Premium RWD`. Korean and English spellings are compared as the same trim. |
| `specId` | integer | 선택 / Optional | 제원관리번호(목록의 `제원관리번호`)입니다. 넣으면 그 한 건만 돌려주며 다른 조건은 무시합니다. | Specification management number (`제원관리번호` in the list). If provided, only that one record is returned and other conditions are ignored. |
| `tireOnly` | boolean | 선택 / Optional | `true`면 타이어 규격이 있는 차량만 돌려줍니다. | If `true`, returns only vehicles that have a tire size. |
| `limit` | integer | 선택 / Optional | 한 번에 돌려줄 최대 건수입니다. 기본 1,000, 최대 10,000입니다. | Maximum number of items to return at once. Default 1,000, maximum 10,000. |
| `offset` | integer | 선택 / Optional | 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣어 이어 조회합니다. | Number of items to skip. Default 0. Pass the `다음오프셋` from the response as is to continue the lookup. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_예시 / Example_

```json
{
  "data": {
    "차량목록": [
      {
        "제원관리번호": 13571,
        "제조사": "테슬라",
        "차명": "모델 Y",
        "연식": 2026,
        "등급": "l",
        "항목수": 10,
        "타이어있음": true,
        "전륜타이어": "255/45R19",
        "후륜타이어": "255/45R19"
      },
      {
        "제원관리번호": 13575,
        "제조사": "테슬라",
        "차명": "모델 Y",
        "연식": 2025,
        "등급": "프리미엄 rwd",
        "항목수": 9,
        "타이어있음": false
      }
    ],
    "총건수": 2,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 35,
    "pl_id": -1
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "차량": {
      "제원관리번호": 13571,
      "제조사": "테슬라",
      "차명": "모델 Y",
      "연식": 2026,
      "등급": "l",
      "항목수": 10,
      "타이어있음": true,
      "전륜타이어": "255/45R19",
      "후륜타이어": "255/45R19"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 12,
    "pl_id": -1
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.차량목록[]` | array | 조건에 맞는 차량 키의 평면 목록입니다. 제조사 → 차명 → 연식(최신순) → 등급 순으로 정렬합니다. | Flat list of vehicle keys matching the conditions. Sorted by manufacturer → model name → model year (newest first) → trim. |
| `data.차량목록[].제원관리번호` | integer | 제원 한 건을 가리키는 번호입니다. specId로 다시 조회할 때 씁니다. | Number identifying a single spec record. Use it to look up again by specId. |
| `data.차량목록[].제조사` | string | 표준 브랜드명입니다. | Standard brand name. |
| `data.차량목록[].차명` | string | 표준 차명입니다. | Standard model name. |
| `data.차량목록[].연식` | integer | 연식입니다. 연식 미상은 null입니다. | Model year. null if the model year is unknown. |
| `data.차량목록[].등급` | string | 등급입니다. 등급이 없는 기준 행은 null입니다. | Trim. null for base rows without a trim. |
| `data.차량목록[].항목수` | integer | 그 키에 저장된 제원 항목 수입니다. | Number of spec items stored for that key. |
| `data.차량목록[].타이어있음` | boolean | 타이어 규격이 있으면 true입니다. | true if tire specifications exist. |
| `data.차량목록[].전륜타이어` | string | 전륜 타이어 규격입니다. 없으면 항목이 없습니다. | Front tire specification. The field is omitted if none. |
| `data.차량목록[].후륜타이어` | string | 후륜 타이어 규격입니다. 없으면 항목이 없습니다. | Rear tire specification. The field is omitted if none. |
| `data.차량목록[].휠크기` | string | 휠 크기 표기입니다. 없으면 항목이 없습니다. | Wheel size notation. The field is omitted if none. |
| `data.총건수` | integer | 조건에 맞는 전체 건수입니다. | Total number of matches. |
| `data.다음오프셋` | integer | 다음 페이지가 있으면 다음 요청에 넣을 offset입니다. 마지막 페이지면 항목이 없습니다. | If there is a next page, the offset to use in the next request. The field is omitted on the last page. |
| `data.차량` | object | specId로 조회했을 때만 옵니다. data.차량목록[]의 한 행과 같은 필드(제원관리번호·제조사·차명·연식·등급·항목수·타이어있음 등)입니다. 이때 차량목록·총건수는 오지 않습니다. | Returned only when looking up by specId. Has the same fields as a row of data.차량목록[] (제원관리번호, 제조사, 차명, 연식, 등급, 항목수, 타이어있음, etc.). 차량목록 and 총건수 are not returned in this case. |
| `data.안내` | string | 결과가 0건일 때 다시 조회하는 방법을, specId에 해당하는 차량이 없을 때 그 사실을 알려 줍니다. | Explains how to query again when there are 0 results, or states that no vehicle matches the specId. |
| `data.success` | integer | 정상 조회는 1입니다. specId에 해당하는 차량이 없으면 0입니다. | 1 for a normal lookup. 0 if no vehicle matches the specId. |
| `api.cost` | integer | 차감된 포인트입니다. 차량목록 조회는 무료라 항상 0입니다. | Points deducted. Always 0 because vehicle list lookups are free. |
| `api.pl_id` | integer | 결제 기록 번호입니다. 무료 상품이라 결제 기록이 없어 -1입니다. | Payment record number. -1 because this is a free product with no payment record. |

### 차종별 차량정보 조회 / Vehicle information by model lookup

- **하는 일 / Purpose**: 차종별 차량정보 조회 / Vehicle information by model lookup. REST `POST /rest/vehicle_model_info`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/vehicle_emission \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"cert_no":"sample-cert_no"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `maker` | string | 선택 / Optional | 브랜드입니다. 예: `현대`, `기아`, `제네시스`, `BMW`, `렉서스`. 영문 표기(`Hyundai`, `Mercedes-Benz`)와 `현대자동차`·`(주)` 같은 꼬리 표기도 받습니다. `model` 없이 보내면 그 브랜드의 차종 목록을 돌려줍니다. | Brand. Example: `현대`, `기아`, `제네시스`, `BMW`, `렉서스`. English names (`Hyundai`, `Mercedes-Benz`) and suffixes such as `현대자동차` or `(주)` are also accepted. If sent without `model`, the list of models for that brand is returned. |
| `model` | string | 선택 / Optional | 차명 또는 차명·연식·등급·승차인원을 한 줄에 적은 검색어입니다. 예: `더 뉴 K5`, `520i`, `파나메라 gts 4인승 19년식`. 아래 검색어 규칙대로 나눠 읽습니다. 비우면 목록을 돌려줍니다. | Search query: a model name, or model name, year, trim, and seating capacity written on one line. Example: `더 뉴 K5`, `520i`, `파나메라 gts 4인승 19년식`. It is split and read according to the query rules below. If empty, the list is returned. |
| `modelYear` | string | 선택 / Optional | 연식입니다. `2024`, `24`, `24년식`, `2024년형` 형식만 받습니다. 두 자리는 90~99를 1990년대, 나머지를 2000년대로 봅니다. `model`에 함께 적어도 되지만 두 연식이 다르면 입력 오류입니다. | Model year. Only the formats `2024`, `24`, `24년식`, `2024년형` are accepted. Two-digit values 90~99 are read as the 1990s, the rest as the 2000s. It may also be written in `model`, but if the two years differ it is an input error. |
| `trim` | string | 선택 / Optional | 등급·트림입니다. 예: `프레스티지`, `GTS`. `4인승`처럼 승차인원을 함께 적어도 됩니다. | Trim. Example: `프레스티지`, `GTS`. Seating capacity such as `4인승` may also be included. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_예시 / Example_

```json
{
  "data": {
    "차종": {
      "제조사": "기아",
      "그룹": null,
      "차명": "K5"
    },
    "제원": {
      "제조사": "기아",
      "차명": "K5",
      "연식": 2023,
      "등급": "프레스티지",
      "배기량": 1999,
      "연료": "가솔린",
      "차체형상": "세단",
      "변속기": "자동 6단",
      "변속기단수": 6,
      "엔진형식": "직렬 4기통",
      "구동방식": "전륜",
      "최고출력": "152ps",
      "최대토크": "19.6kgf·m",
      "승차정원": 5,
      "전장": 4905,
      "전폭": 1860,
      "전고": 1445,
      "축거": 2850,
      "공차중량": 1470,
      "총중량상한": 2140,
      "복합연비": 13,
      "도심연비": 11.6,
      "고속도로연비": 15,
      "에너지효율등급": "3등급",
      "이산화탄소배출량": 128,
      "연간유류비": 1240000,
      "휠크기": "18인치",
      "전륜타이어": "235/45R18",
      "후륜타이어": "235/45R18",
      "전륜서스펜션": "맥퍼슨 스트럿",
      "후륜서스펜션": "멀티링크",
      "전륜브레이크": "V디스크",
      "후륜브레이크": "디스크",
      "연료탱크용량": 60,
      "보증기간": 3,
      "보증거리": 60000,
      "정비주기": "12개월/15,000km",
      "판매가격": 29800000,
      "사양": {
        "기본": [
          "스마트키",
          "버튼 시동"
        ],
        "선택": [
          "파노라마 선루프",
          "앞좌석 통풍 시트"
        ]
      },
      "차량": {
        "식별코드": "3F9A1C27B04E",
        "브랜드": {
          "제조사": "기아",
          "영문명": "KIA",
          "그룹": null,
          "구분": "국산"
        },
        "차명": "K5",
        "연식": 2023,
        "등급": "프레스티지",
        "차급": "준대형세단",
        "치수": {
          "전장": 4905,
          "전폭": 1860,
          "전고": 1445,
          "축거": 2850,
          "공차중량": 1470,
          "총중량상한": 2140
        },
        "타이어": {
          "전륜": {
            "규격": "235/45R18",
            "폭": 235,
            "편평비": 45,
            "인치": 18
          },
          "후륜": {
            "규격": "235/45R18",
            "폭": 235,
            "편평비": 45,
            "인치": 18
          },
          "목록": [
            {
              "위치": "전륜",
              "규격": "235/45R18",
              "폭": 235,
              "편평비": 45,
              "인치": 18
            },
            {
              "위치": "후륜",
              "규격": "235/45R18",
              "폭": 235,
              "편평비": 45,
              "인치": 18
            }
          ]
        },
        "미제공": [
          "배터리.규격",
          "와이퍼.운전석"
        ]
      },
      "등급후보": [
        {
          "연식": 2023,
          "등급": "프레스티지"
        },
        {
          "연식": 2023,
          "등급": "노블레스"
        }
      ],
      "제원기준일": "2026-10-16T04:00:00.000Z"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 42,
    "pl_id": 8417706
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "안내": "입력한 차명·등급과 일치하는 차종이 없습니다. 추천의 대안에서 차명·등급을 골라 다시 조회하세요.",
    "추천": {
      "입력": {
        "제조사": "기아",
        "차명": "K5 2.0 터보",
        "연식": 2023,
        "등급": "2.0 터보"
      },
      "자동선택": false,
      "대안": [
        {
          "제조사": "기아",
          "차명": "K5",
          "유사도": 0.7,
          "제원있음": true,
          "연식": [
            2023
          ],
          "등급": [
            "프레스티지"
          ]
        },
        {
          "제조사": "기아",
          "차명": "K5",
          "유사도": 0.7,
          "제원있음": true,
          "연식": [
            2023
          ],
          "등급": [
            "노블레스"
          ]
        }
      ]
    },
    "success": 0
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 35,
    "pl_id": 8417706
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.차종` | object | 찾은 차종 {제조사, 그룹, 차명}입니다. 그룹은 모회사가 따로 있는 브랜드만 채워집니다(예: 렉서스 → 도요타). | The vehicle model found {제조사, 그룹, 차명}. 그룹 is filled only for brands with a separate parent company (e.g., 렉서스 → 도요타). |
| `data.제원` | object | 제조사·차명·연식·등급과 값이 있는 제원 항목입니다. 값이 없는 항목은 싣지 않으므로 항목이 빠질 수 있다고 보고 처리하세요. 항목 이름은 아래 제원 항목 목록에 있습니다. | Manufacturer, model name, model year, trim, and the spec items that have values. Items without a value are not included, so handle possibly missing items. Item names are listed in the spec item list below. |
| `data.제원.사양` | object | 등급의 기본·선택 사양 목록 {기본: [...], 선택: [...]}입니다. 없으면 항목이 없습니다. | List of standard and optional features for the trim {기본: [...], 선택: [...]}. The field is omitted if none. |
| `data.제원.차량` | object | 같은 제원을 묶음으로 정리한 상세 정보입니다. 값이 없어도 키는 항상 있고 값은 null입니다. 주요 키: 식별코드(12자리, 같은 제조사·차명·연식·등급이면 같은 값), 브랜드{제조사, 영문명, 그룹, 구분}, 차급(예: 중형세단), 치수, 연... | Detailed information organized by grouping the same specs. Keys are always present and the value is null if there is no value. Main keys: 식별코드 (12 characters, same for the same manufacturer, model, year, and trim), 브랜드{제조사, 영문명, 그룹, 구분}, 차급 (e.g., 중형세단), 치수, 연... |
| `data.제원.등급후보` | array | 등급을 하나로 정하지 못했거나 입력한 등급과 정확히 맞지 않을 때의 후보 [{연식, 등급}]입니다(최대 20개). 여기서 등급을 골라 trim으로 다시 조회하세요. | Candidates [{연식, 등급}] (up to 20) when a single trim could not be determined or does not exactly match the trim you entered. Pick a trim here and query again with trim. |
| `data.제원.제원기준일` | string | 제원을 마지막으로 갱신한 시각(ISO 8601)입니다. 갱신 기록이 없으면 항목이 없습니다. | Time the specs were last updated (ISO 8601). The field is omitted if there is no update record. |
| `data.제원.타이어기준` | string | 타이어 값을 다른 기준으로 표시할 때만 붙습니다. 2026년 기준·동일 연식 공통: 입력한 등급에 타이어 값이 없어 같은 차명의 다른 연식·등급 값을 보완한 경우입니다. 등급에 따라 다름: 등급이 없거나 정확하지 않아 한 규격을 정할 수 없을 때... | Added only when tire values are shown on a different basis. 2026년 기준·동일 연식 공통: the entered trim has no tire value, so values from another model year or trim of the same model were used to fill in. 등급에 따라 다름: when the trim is missing or inexact and a single specification cannot be determined... |
| `data.제원.타이어옵션` | array | 타이어기준이 등급에 따라 다름일 때만 붙는 규격 후보 목록입니다(예: ["205/60R17", "215/55R17"]). 등급후보에서 등급을 골라 trim으로 다시 조회하면 정확한 단일 규격을 받습니다. | List of specification candidates, attached only when 타이어기준 is 등급에 따라 다름 (e.g., ["205/60R17", "215/55R17"]). Pick a trim from 등급후보 and query again with trim to get the exact single specification. |
| `data.제원.추천타이어` | object | 가장 그럴듯한 타이어 규격 {전륜, 후륜, 기준}입니다. 등급이 확정되면 그 등급의 순정 규격(기준: 등급 확정)이고, 등급이 없거나 정확하지 않으면 같은 연식(·엔진)에서 고를 수 있는 규격 중 상위 사양(가장 큰 휠)을 기준으로 한 추정값입니... | The most likely tire specification {전륜, 후륜, 기준}. If the trim is confirmed, it is that trim's stock specification (기준: 등급 확정); if the trim is missing or inexact, it is an estimate based on the top option (largest wheel) among the specifications available for the same model year (and engine)... |
| `data.제원.등급별타이어` | array | 같은 연식(·엔진)의 등급별 순정 규격 [{등급, 전륜, 후륜}]입니다. 규격이 둘 이상으로 갈릴 때만 옵니다. 사용자가 고른 등급의 줄이 그 차의 순정 규격입니다. | Stock specifications per trim for the same model year (and engine) [{등급, 전륜, 후륜}]. Returned only when the specification splits into two or more. The row for the trim the user chose is the vehicle's stock specification. |
| `data.제원.타이어안내` | string | 추천 규격은 순정 기준 안내값이며 옵션·튜닝·휠 교체에 따라 실제 장착 규격과 다를 수 있다는 문구입니다. 사용자에게 함께 보여 주세요. | A notice that the recommended specification is a stock-based reference value and may differ from the actually installed specification depending on options, tuning, or wheel replacement. Show it to the user together with the result. |
| `data.추천` | object | 입력한 차명이나 연식과 다른 차종·연식으로 찾았을 때, 또는 후보만 안내할 때 붙습니다. {입력, 자동선택, 대안}입니다. | Attached when the result was found for a different model or model year than the one entered, or when only candidates are given. {입력, 자동선택, 대안}. |
| `data.추천.입력` | object | 입력을 읽은 결과 {제조사, 차명, 연식, 등급}입니다. 검색어가 의도대로 나뉘었는지 확인할 때 씁니다. | How your input was parsed {제조사, 차명, 연식, 등급}. Use it to check whether the search term was split as intended. |
| `data.추천.자동선택` | boolean | true면 가장 비슷한 차종의 제원을 함께 돌려준 응답, false면 제원 없이 대안만 알려준 응답입니다. 둘 다 정상 조회로 과금됩니다. | true if the specs of the closest matching model were returned; false if only alternatives were given without specs. Both are billed as normal lookups. |
| `data.추천.대안` | array | 비슷한 순서의 후보 [{제조사, 차명, 유사도, 제원있음, 연식, 등급}]입니다(최대 8개). 유사도는 0~1, 연식·등급은 배열입니다. 고른 값을 model·modelYear·trim으로 다시 보냅니다. | Candidates in order of similarity [{제조사, 차명, 유사도, 제원있음, 연식, 등급}] (up to 8). 유사도 is 0 to 1; 연식 and 등급 are arrays. Send the chosen values back as model, modelYear, and trim. |
| `data.안내` | string | 사용자가 알아야 할 설명입니다. 아래 안내 규칙의 문장이 여러 개면 띄어쓰기로 이어 한 문자열로 옵니다. 있으면 제원과 함께 사용자에게 보여 주세요. | An explanation the user should know. If the sentences of the guidance rules below are multiple, they are joined with spaces into one string. If present, show it to the user along with the specs. |
| `data.success` | integer | 1이면 제원을 돌려준 응답, 0이면 제원 없이 후보만 안내한 응답입니다. 실패는 data.error로 오며 api.cost가 0입니다. | 1 if specs were returned, 0 if only candidates were given without specs. Failures come as data.error with api.cost 0. |
| `api.cost` | integer | 차감된 포인트입니다. 입력·시스템 오류는 0입니다. | Points deducted. 0 for input and system errors. |
| `api.pl_id` | integer | 결제 기록 번호입니다. 무료 목록 조회·실패는 -1입니다. | Payment record number. -1 for free list lookups and failures. |
| `data.제조사목록` | array | maker도 비우면 브랜드 목록 [{제조사, 그룹, 차종수}]입니다. | If maker is also empty, the brand list [{제조사, 그룹, 차종수}]. |
| `data.제조사` | string | maker를 넣었을 때 표준 표기로 바꾼 브랜드 이름입니다. | Brand name converted to the standard notation when maker is given. |
| `data.차종목록` | array | 그 브랜드의 차종 [{차명, 제원연식, 연식별등급}]입니다. 제원연식은 최근 연식부터이며, 빈 배열이면 아직 제원이 없는 차종입니다. | Models of that brand [{차명, 제원연식, 연식별등급}]. 제원연식 starts from the most recent model year; an empty array means a model that has no specs yet. |
| `data.차종목록[].연식별등급` | object | 연식(문자열)을 키로 그 연식에 고를 수 있는 등급 이름 배열입니다. 예: {"2026": ["가솔린 2.5", "하이브리드 1.6 터보"]}. 등급이 따로 없는 연식은 키가 없으며, 그때는 trim 없이 조회합니다. 고른 값을 그대로 trim에... | An object keyed by model year (string), whose value is an array of trim names available for that year. Example: {"2026": ["가솔린 2.5", "하이브리드 1.6 터보"]}. Model years without separate trims have no key; in that case, look up without trim. Use the chosen value as-is in trim... |

### 배출가스 인증정보 조회 / Emission certification information lookup

- **하는 일 / Purpose**: 배출가스 인증정보 조회 / Emission certification information lookup. REST `POST /rest/vehicle_emission`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/vehicle_parts \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"sample-model","maker":"sample-maker"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `cert_no` | string | 선택 / Optional | 배출가스인증번호입니다. 영문·숫자·하이픈(`-`)으로 된 6~30자이며 첫 글자는 영문 또는 숫자입니다. 소문자로 보내도 대문자로 바꿔 조회하고, 앞뒤 공백은 지웁니다. 하이픈은 표지판에 적힌 그대로 넣습니다. 예: `KMY-SY-13-24` | Emission certification number. 6~30 characters of letters, digits, and hyphens (`-`), starting with a letter or digit. Lowercase is converted to uppercase for the lookup, and leading/trailing spaces are removed. Enter hyphens exactly as written on the plate. Example: `KMY-SY-13-24` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": 1,
    "msg": "배출가스 인증정보를 조회했습니다.",
    "success": 1,
    "info": {
      "certNo": "KMY-SY-13-24",
      "certifiedAt": "2019-05-29",
      "certKind": "FO",
      "certKindName": "정식인증(기본)",
      "standard": "2016년 기준5",
      "vehicleClass": "승용(소형)",
      "vehicleName": "코란도 가솔린 1.5 AT 4WD 저공해3종",
      "manufacturer": "쌍용자동차(주)",
      "origin": "한국",
      "fuel": "휘발유",
      "displacementCc": 1497,
      "power": "170",
      "engineType": "175 950",
      "transmission": "자동6단",
      "curbWeightKg": 1535,
      "grossWeightKg": 1860
    },
    "history": [
      {
        "certifiedAt": "2019-08-29",
        "standard": "2016년 기준5",
        "certKind": "FR",
        "certKindName": "정식인증"
      },
      {
        "certifiedAt": "2019-05-29",
        "standard": "2016년 기준5",
        "certKind": "FO",
        "certKindName": "정식인증(기본)"
      }
    ],
    "count": 40
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 412,
    "pl_id": 1234567
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result` | integer | 조회 결과입니다. 성공하면 항상 1(인증정보 있음)입니다. | Lookup result. Always 1 on success (certification info found). |
| `data.msg` | string | 결과 안내 문구입니다. 예: 배출가스 인증정보를 조회했습니다. | Result message. Example: 배출가스 인증정보를 조회했습니다. |
| `data.success` | integer | 과금 여부입니다. 1 정상 조회(과금), 0 실패(무과금)입니다. | Whether the call was billed. 1 normal lookup (billed), 0 failure (not billed). |
| `data.info` | object | 대표 인증 한 건입니다. 정식인증(기본)의 대표 차량을 우선 고르고, 없으면 개별인증, 그다음 가장 최근 인증을 고릅니다. | One representative certification. Prefers the representative vehicle of a formal certification (default); if none, an individual certification, then the most recent certification. |
| `data.info.certNo` | string | 배출가스인증번호(대문자)입니다. | Emission certification number (uppercase). |
| `data.info.certifiedAt` | string | 인증일자(YYYY-MM-DD)입니다. | Certification date (YYYY-MM-DD). |
| `data.info.certKind` | string | 인증 구분 코드입니다. 아래 certKind 값 표를 보세요. | Certification type code. See the certKind value table below. |
| `data.info.certKindName` | string | 인증 구분 이름입니다. 정식인증(기본)·정식인증·개별인증 중 하나이며, 구분을 알 수 없으면 빈 문자열입니다. | Certification type name. One of 정식인증(기본)·정식인증·개별인증; empty string if the type is unknown. |
| `data.info.standard` | string | 적용된 배출허용기준 표기입니다. 예: 2016년 기준5 | Applied emission standard notation. Example: 2016년 기준5 |
| `data.info.vehicleClass` | string | 배출가스 기준상의 차종입니다. 예: 승용(소형), 화물(중형) | Vehicle category under the emission standard. Example: 승용(소형), 화물(중형) |
| `data.info.vehicleName` | string | 인증받은 차명(세부 모델명 포함)입니다. | Certified model name (including detailed model name). |
| `data.info.manufacturer` | string | 제작사 이름입니다. | Manufacturer name. |
| `data.info.origin` | string | 제작국가입니다. 예: 한국, 독일 | Country of manufacture. Example: 한국, 독일 |
| `data.info.fuel` | string | 사용 연료입니다. 예: 휘발유, 경유, LPG | Fuel used. Example: 휘발유, 경유, LPG |
| `data.info.displacementCc` | number | 배기량(cc)입니다. 값이 없으면 null입니다(전기차 등). | Displacement (cc). null if there is no value (e.g., electric vehicles). |
| `data.info.power` | string | 엔진 출력 표기입니다. 단위 없이 숫자 문자열로 옵니다. | Engine output notation. Returned as a numeric string without units. |
| `data.info.engineType` | string | 엔진 형식 표기입니다. | Engine type notation. |
| `data.info.transmission` | string | 변속기 표기입니다. 예: 자동6단 | Transmission notation. Example: 자동6단 |
| `data.info.curbWeightKg` | number | 공차중량(kg)입니다. 값이 없으면 null입니다. | Curb weight (kg). null if there is no value. |
| `data.info.grossWeightKg` | number | 총중량(kg)입니다. 값이 없으면 null입니다. | Gross weight (kg). null if there is no value. |
| `data.history[]` | array | 같은 인증번호의 인증 이력입니다. 인증일자·기준·구분이 같은 행은 한 번만 넣고, 최근 인증일자부터 정렬합니다. | Certification history for the same certification number. Rows with the same certification date, standard, and type are included only once, sorted from the most recent certification date. |
| `data.history[].certifiedAt` | string | 인증일자(YYYY-MM-DD)입니다. | Certification date (YYYY-MM-DD). |
| `data.history[].standard` | string | 그 인증에 적용된 배출허용기준입니다. | Emission standard applied to that certification. |
| `data.history[].certKind` | string | 인증 구분 코드입니다. | Certification type code. |

### 차량 부품정보 조회 / Vehicle part information lookup

- **하는 일 / Purpose**: 차량 부품정보 조회 / Vehicle part information lookup. REST `POST /rest/vehicle_parts`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/vehicle_part \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"partNo":"sample-partNo"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `model` | string | 선택 / Optional | 차명입니다. 예: `코나`, `그랜저`, `K5`. | Model name. Example: `코나`, `그랜저`, `K5`. |
| `maker` | string | 선택 / Optional | 제조사입니다. 예: `현대`, `기아`, `제네시스`. | Manufacturer. Example: `현대`, `기아`, `제네시스`. |
| `modelYear` | integer | 선택 / Optional | 연식입니다. 예: `2022`. 연식을 모르는 부품은 연식 조건과 함께 찾을 때도 포함됩니다. | Model year. Example: `2022`. Parts with unknown model year are also included when searching with a year condition. |
| `partKind` | string | 선택 / Optional | 부품 분류입니다. `wheel`·`headlamp`·`taillamp`·`brake`·`filter`·`engine`·`suspension`·`body`·`other` 중 하나이며 한글 이름도 받습니다. | Part category. One of `wheel`, `headlamp`, `taillamp`, `brake`, `filter`, `engine`, `suspension`, `body`, `other`; Korean names are also accepted. |
| `subKind` | string | 선택 / Optional | 세부분류입니다. 예: `brake_pad`, `oil_filter`, `wiper`, `belt` 또는 한글 이름(`브레이크 패드`). | - |
| `engine` | string | 선택 / Optional | 엔진 조건입니다. 예: `GDI`, `디젤`, `하이브리드`, `2.0L`. 적용성 정보에 해당 엔진이 있는 부품만 돌려줍니다. | - |
| `bodyType` | string | 선택 / Optional | 바디 조건입니다. 예: `SUV`, `세단`, `4door`. | - |
| `trim` | string | 선택 / Optional | 트림 조건입니다. 예: `Modern`. 적용성 정보의 트림·옵션 문구에 포함되는지 비교합니다. | - |
| `limit` | integer | 선택 / Optional | 한 번에 돌려줄 최대 건수입니다. 기본 50, 최대 500입니다. | Maximum number of items to return at once. Default 50, maximum 500. |
| `offset` | integer | 선택 / Optional | 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣습니다. | Number of items to skip. Default 0. Pass the `다음오프셋` from the response as is. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "차량": {
      "제조사": "현대",
      "차명": "코나",
      "연식": 2022
    },
    "부품목록": [
      {
        "분류": "브레이크",
        "부품명": "코나 브레이크 패드",
        "품번": "58101J3000",
        "제조사": "현대",
        "참고가": {
          "최소": 28900,
          "최대": 32300,
          "통화": "KRW",
          "판매처수": 2,
          "기준일": "2026-11-27"
        },
        "판매처": [
          {
            "이름": "국내 부품몰",
            "가격": 28900,
            "링크": "https://example.com/2"
          }
        ],
        "적용차량": [
          {
            "제조사": "현대",
            "차명": "코나",
            "연식": 2022
          }
        ]
      }
    ],
    "총건수": 1,
    "안내": "참고가는 기준 시점 가격이며 실시간 판매가와 다를 수 있습니다. 구매 전 판매처에서 가격·재고를 확인하세요.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 85,
    "pl_id": 123456
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.차량` | object | 조회한 차량 조건입니다(제조사·차명·연식). | Vehicle conditions queried (manufacturer, model name, model year). |
| `data.부품목록[]` | array | 적용 부품 목록입니다. 품번 순으로 정렬합니다. | List of applicable parts. Sorted by part number. |
| `data.부품목록[].분류` | string | 부품 분류의 한글 이름입니다. | Korean name of the part category. |
| `data.부품목록[].부품명` | string | 부품 이름입니다. | Part name. |
| `data.부품목록[].품번` | string | OEM 품번입니다. 부품 품번 조회에 그대로 넣을 수 있습니다. | OEM part number. Can be passed as-is to the part number lookup. |
| `data.부품목록[].제조사` | string | 부품 제조사 또는 적용 차량 제조사입니다. 없으면 null입니다. | Part manufacturer or the manufacturer of the applicable vehicle. null if none. |
| `data.부품목록[].참고가` | object | 가격 정보가 있는 부품만 옵니다. 최소·최대·통화·판매처수·기준일입니다. | Returned only for parts that have price information. Minimum, maximum, currency, number of sellers, and reference date. |
| `data.부품목록[].판매처[]` | array | 가격과 링크가 있는 판매처입니다. 최대 5건이며 이름·가격·링크입니다. | Sellers that have a price and link. Up to 5; each has name, price, and link. |
| `data.부품목록[].적용차량[]` | array | 그 부품이 맞는 차량입니다. 최대 20건이며 제조사·차명·연식입니다. | Vehicles that the part fits. Up to 20; each has manufacturer, model name, and model year. |
| `data.부품목록[].적용차량수` | integer | 적용차량이 20건을 넘을 때 전체 건수입니다. | Total count when there are more than 20 applicable vehicles. |
| `data.총건수` | integer | 조건에 맞는 전체 부품 수입니다. | Total number of parts matching the conditions. |
| `data.다음오프셋` | integer | 다음 페이지가 있으면 다음 요청에 넣을 offset입니다. 마지막 페이지면 없습니다. | If there is a next page, the offset to use in the next request. Absent on the last page. |
| `data.안내` | string | 참고가 기준 안내, 결과 0건일 때 다시 조회하는 방법입니다. | Guidance that prices are reference prices, and how to query again when there are 0 results. |
| `data.success` | integer | 정상 조회는 1, 결과 0건은 0입니다. 결과 0건도 정상 검색으로 과금됩니다. | - |
| `api.cost` | integer | 차감된 포인트입니다. 입력 오류만 0입니다. | - |

### 차량 부품 품번 조회 / Vehicle part number lookup

- **하는 일 / Purpose**: 차량 부품 품번 조회 / Vehicle part number lookup. REST `POST /rest/vehicle_part`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `partNo` | string | 선택 / Optional | OEM 품번입니다. 예: `58101J3000`, `52910-H5000`. 공백·하이픈은 자동 정리하며 4자 이상이어야 합니다. | OEM part number. Example: `58101J3000`, `52910-H5000`. Spaces and hyphens are cleaned up automatically; must be at least 4 characters. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "부품": {
      "분류": "브레이크",
      "부품명": "코나 브레이크 패드",
      "품번": "58101J3000",
      "제조사": "현대",
      "참고가": {
        "최소": 28900,
        "최대": 32300,
        "통화": "KRW",
        "판매처수": 2,
        "기준일": "2026-11-27"
      },
      "판매처": [
        {
          "이름": "국내 부품몰",
          "가격": 28900,
          "링크": "https://example.com/2"
        }
      ]
    },
    "적용차량": [
      {
        "제조사": "현대",
        "차명": "코나",
        "연식": 2022
      },
      {
        "제조사": "현대",
        "차명": "코나",
        "연식": 2020
      }
    ],
    "총건수": 2,
    "안내": "참고가는 기준 시점 가격이며 실시간 판매가와 다를 수 있습니다. 구매 전 판매처에서 가격·재고를 확인하세요.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 40,
    "pl_id": 123457
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.부품` | object | 품번에 해당하는 부품정보입니다. 찾지 못하면 null입니다. | Part information for the part number. null if not found. |
| `data.부품.분류` | string | 부품 분류의 한글 이름입니다. | Korean name of the part category. |
| `data.부품.부품명` | string | 부품 이름입니다. | Part name. |
| `data.부품.품번` | string | 정리된 OEM 품번입니다. | Normalized OEM part number. |
| `data.부품.제조사` | string | 부품 제조사 또는 적용 차량 제조사입니다. 없으면 null입니다. | Part manufacturer or the manufacturer of the applicable vehicle. null if none. |
| `data.부품.참고가` | object | 가격 정보가 있는 부품만 옵니다. 최소·최대·통화·판매처수·기준일입니다. | Returned only for parts that have price information. Minimum, maximum, currency, number of sellers, and reference date. |
| `data.부품.판매처[]` | array | 가격과 링크가 있는 판매처입니다. 최대 5건이며 이름·가격·링크입니다. | Sellers that have a price and link. Up to 5; each has name, price, and link. |
| `data.적용차량[]` | array | 그 부품이 맞는 차량입니다. 최대 200건이며 제조사·차명·연식입니다. | Vehicles that the part fits. Up to 200; each has manufacturer, model name, and model year. |
| `data.적용적합성[]` | array | 구조화된 적용성입니다. 최대 200건이며 차명·연식 범위·엔진[]·바디[]·트림·옵션입니다. 적용성 정보가 있는 부품만 표시합니다. | - |
| `data.총건수` | integer | 적용 차량 수입니다. 부품을 찾지 못하면 0입니다. | Number of applicable vehicles. 0 if the part is not found. |
| `data.품번후보[]` | array | 정확히 같은 품번이 없을 때 비슷한 품번입니다. 품번·분류·부품명·제조사입니다. | Similar part numbers when there is no exact match. Part number, category, part name, and manufacturer. |
| `data.안내` | string | 참고가 기준 안내, 미발견 시 다시 조회하는 방법입니다. | Guidance that prices are reference prices, and how to query again if not found. |
| `data.success` | integer | 정상 조회는 1, 찾지 못하면 0입니다. 찾지 못해도 정상 검색으로 과금됩니다. | - |
| `api.cost` | integer | 차감된 포인트입니다. 입력 오류만 0입니다. | - |


