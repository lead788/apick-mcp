# 주소 표준화·검색·품질 진단 (Korean address standardization and quality tools)

**주소를 표준 형태로 바꾸고 검색·자동완성·동일성 판정·품질 진단까지 하는 API.**

**Standardize, search, autocomplete, compare and quality-check Korean addresses.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주소 표준화·코드 변환 | `geo_standardize` | Normalize a Korean address into standard jibun/road text, administrative codes, coordinates and postal code in one response. 지번·도로명 주소를 표준 표기, 법정동·행정동·지역 코드, 좌표, 우편번호로 한 번에 분해합니다. 주소 대신 19자리 필지번호를 주면 좌표 조회 없이 코드만 만듭니다. |
| 주소 검색·정규화 | `geo_address_search` | Search Korean road-name and jibun addresses and return standardized text, parcel number, region code and coordinates. 도로명·지번 주소를 검색해 표준 주소, 필지번호, 지역코드, 좌표로 정리합니다. 도로명과 지번 결과를 합쳐 중복을 제거합니다. |
| 주소 자동완성 | `geo_address_autocomplete` | Return ranked Korean address candidates for a partial input, merging road-name and jibun results. 입력 중인 주소의 도로명·지번 후보를 합쳐 일치도 순으로 제안합니다. 주소 입력 화면의 자동완성에 씁니다. |
| 주소 품질 진단 | `geo_address_quality` | Score a list of Korean addresses for validity and completeness, grade them, and suggest alternatives for addresses that fail. 주소 목록의 유효성·완성도를 점수와 등급으로 진단하고, 찾지 못한 주소에는 대안 후보를 최대 3건 제시합니다. 고객 주소 데이터 정제에 씁니다. |
| 주소 동일성 판정 | `geo_compare_address` | Decide whether two Korean addresses refer to the same parcel or building, with distance and text similarity. 두 주소를 각각 좌표로 바꿔 같은 필지·같은 건물인지, 거리와 유사도는 얼마인지 판정합니다. 고객·거래처 주소 중복 정리에 씁니다. |
| 행정구역 코드 조회 | `geo_admin_code` | Extract administrative names and codes (sido, sigungu, eupmyeondong, admin dong, lawd code) from an address or coordinates. 주소나 좌표에서 시도·시군구·읍면동·행정동 이름과 법정동코드·지역코드를 뽑습니다. lawdCd 는 실거래가 조회에 쓰는 지역코드입니다. |
| 주소록 중복·권역 정비 | `geo_address_cleanup` | Group an address list into real sites and report duplicate rate, district distribution and unmatched addresses with alternatives. 여러 표기의 주소록을 지점 단위로 정리할 때 씁니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주소 표준화·코드 변환 / Address standardization and code conversion

- **하는 일 / Purpose**: 주소 표준화·코드 변환 / Address standardization and code conversion. REST `POST /rest/geo_standardize`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_address_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 선택 / Optional | 지번 또는 도로명 주소. pnu 와 둘 중 하나는 필요합니다. | Lot number or road name address. Either this or pnu is required. |
| `pnu` | string | 선택 / Optional | 필지번호 19자리. 주면 좌표 조회 없이 코드와 지번만 만듭니다. | Parcel number, 19 digits. If provided, the code and lot number are built without a coordinate query. |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |
| `includeZipcode` | boolean | 선택 / Optional | 우편번호 포함 여부 (기본 true) | Whether to include the postal code (default true) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "matched": true,
    "input": {
      "address": "서울특별시 강남구 역삼동 808",
      "addrType": "parcel"
    },
    "normalized": {
      "full": "서울특별시 강남구 역삼동 808",
      "jibunAddress": "서울특별시 강남구 역삼동 808",
      "roadAddress": "",
      "sido": "서울특별시",
      "sigungu": "강남구",
      "eupmyeondong": "역삼동",
      "ri": "",
      "adminDong": "역삼1동",
      "jibun": "808",
      "detail": ""
    },
    "codes": {
      "pnu": "1168010100108080000",
      "bjdongCode": "1168010100",
      "lawdCd": "11680",
      "adminDongCode": "1168064000",
      "sidoCode": "11",
      "sigunguCode": "11680"
    },
    "point": {
      "x": 127.0250516,
      "y": 37.5043681,
      "crs": "EPSG:4326"
    },
    "zipcode": "06123",
    "confidence": "exact",
    "warnings": []
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 140
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.matched` | boolean | 주소를 찾았으면 true입니다. 정상 조회인데 찾지 못하면 false이고 나머지 항목은 빈 값입니다. 실패하면 이 필드 대신 data.error가 옵니다. | true if the address was found. If a normal lookup finds nothing it is false and the remaining fields are empty. On failure, data.error is returned instead of this field. |
| `data.input.address` | string | 공백을 정리한 입력 주소입니다. pnu로 요청했으면 없습니다. | Input address with whitespace cleaned up. Absent if requested by pnu. |
| `data.input.addrType` | string | 적용한 주소 유형(auto·parcel·road)입니다. | Address type applied (auto·parcel·road). |
| `data.input.pnu` | string | pnu로 요청했을 때만 있는 입력 필지번호입니다. | Input parcel number, present only when requested by pnu. |
| `data.normalized.full` | string | 정제된 표준 주소입니다. pnu로 요청했으면 빈 문자열입니다. | Cleaned standard address. Empty string if requested by pnu. |
| `data.normalized.jibunAddress` | string | 지번 형식으로 다시 만든 주소입니다. | Address rebuilt in lot-number format. |
| `data.normalized.roadAddress` | string | 도로명 주소입니다. 지번으로 찾았으면 빈 문자열입니다. | Road name address. Empty string if found by lot number. |
| `data.normalized.sido` | string | 시도 이름입니다. | Province/city name. |
| `data.normalized.sigungu` | string | 시군구 이름입니다. | City/district name. |
| `data.normalized.eupmyeondong` | string | 읍면동 이름입니다. | Town/township/neighborhood (eup·myeon·dong) name. |
| `data.normalized.ri` | string | 리 이름입니다. 없으면 빈 문자열입니다. | Ri (village) name. Empty string if none. |
| `data.normalized.adminDong` | string | 행정동 이름입니다. | Administrative dong name. |
| `data.normalized.jibun` | string | 지번입니다. 예: 808, 12-3 | Lot number. e.g. 808, 12-3 |
| `data.normalized.detail` | string | 건물명 등 상세 표기입니다. 없으면 빈 문자열입니다. | Detailed notation such as a building name. Empty string if none. |
| `data.codes.pnu` | string | 필지번호 19자리입니다. 확인하지 못하면 빈 문자열입니다. | 19-digit parcel ID. Empty string if it could not be confirmed. |
| `data.codes.bjdongCode` | string | 법정동코드 10자리입니다. | 10-digit legal-dong code. |
| `data.codes.lawdCd` | string | 시군구 단위 지역코드 5자리(법정동코드 앞 5자리)입니다. | 5-digit district-level region code (first 5 digits of the legal-dong code). |
| `data.codes.adminDongCode` | string | 행정동코드 10자리입니다. pnu로 요청했으면 빈 문자열입니다. | 10-digit administrative dong code. Empty string if requested by pnu. |
| `data.codes.sidoCode` | string | 시도 코드 2자리입니다. | 2-digit province/city code. |
| `data.codes.sigunguCode` | string | 시군구 코드 5자리입니다. | 5-digit city/district code. |
| `data.codes.jibun` | string | pnu로 요청했을 때만 있는 지번입니다. 예: 808 | Lot number, present only when requested by pnu. e.g. 808 |
| `data.codes.san` | string | pnu로 요청했을 때만 있는 산 구분(필지번호 11번째 자리)입니다. 1은 일반, 2는 산입니다. | Mountain flag (11th digit of the parcel ID), present only when requested by pnu. 1 is regular land, 2 is mountain. |
| `data.point` | object | 좌표입니다. pnu로 요청했으면 null입니다. | Coordinates. null if requested by pnu. |
| `data.point.x` | number | 경도입니다. | Longitude. |

### 주소 검색·정규화 / Address search and normalization

- **하는 일 / Purpose**: 주소 검색·정규화 / Address search and normalization. REST `POST /rest/geo_address_search`, 20P / 20 P.
- **필수 입력 / Required input**: `query`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_address_autocomplete \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 검색어 (예: 테헤란로 152) | Search query (e.g., 테헤란로 152) |
| `category` | string | 선택 / Optional | 검색 범위 (기본 auto) (auto, road, parcel) | Search scope (default auto) (auto, road, parcel) |
| `page` | integer | 선택 / Optional | 페이지 번호 (기본 1) | Page number (default 1) |
| `size` | integer | 선택 / Optional | 페이지당 결과 수 (기본 10, 최대 20) | Results per page (default 10, max 20) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "query": "강남대로 396",
    "category": "road",
    "page": {
      "current": 1,
      "size": 5,
      "total": 1
    },
    "count": 1,
    "items": [
      {
        "index": 0,
        "pnu": "1168010100108580000",
        "roadAddress": "서울특별시 강남구 강남대로 396",
        "parcelAddress": "서울특별시 강남구 역삼동 858",
        "jibun": "858",
        "buildingName": "강남역",
        "zipcode": "06232",
        "category": "road",
        "point": {
          "x": 127.0283226,
          "y": 37.4981701,
          "crs": "EPSG:4326"
        },
        "codes": {
          "pnu": "1168010100108580000",
          "bjdongCode": "1168010100",
          "lawdCd": "11680"
        }
      }
    ]
  },
  "api": {
    "cost": 20,
    "success": true,
    "ms": 70
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.query` | string | 공백을 정리한 검색어입니다. | Search term with whitespace cleaned up. |
| `data.category` | string | 적용한 검색 범위입니다. | Search scope applied. |
| `data.page.current` | integer | 현재 페이지입니다. | Current page. |
| `data.page.size` | integer | 페이지당 결과 수입니다. | Number of results per page. |
| `data.page.total` | integer | 전체 결과 수입니다. 알 수 없으면 null입니다. | Total number of results. null if unknown. |
| `data.count` | integer | 이번 응답의 결과 수입니다. | Number of results in this response. |
| `data.items[].index` | integer | 이번 응답 안에서의 순서(0부터)입니다. | Order within this response (zero-based). |
| `data.items[].pnu` | string | 필지번호 19자리입니다. 없으면 빈 문자열입니다. | 19-digit parcel ID. Empty string if none. |
| `data.items[].roadAddress` | string | 도로명 주소입니다. | Road name address. |
| `data.items[].parcelAddress` | string | 지번 주소입니다. | Lot number address. |
| `data.items[].jibun` | string | 지번 주소의 마지막 번지입니다. 예: 858 | Last lot number of the lot-number address. e.g. 858 |
| `data.items[].buildingName` | string | 건물명입니다. 없으면 빈 문자열입니다. | Building name. Empty string if none. |
| `data.items[].zipcode` | string | 우편번호입니다. | Postal code. |
| `data.items[].category` | string | 이 결과의 주소 유형(road·parcel)입니다. | Address type of this result (road·parcel). |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 주소 자동완성 / Address autocomplete suggestions

- **하는 일 / Purpose**: 주소 자동완성 / Address autocomplete suggestions. REST `POST /rest/geo_address_autocomplete`, 10P / 10 P.
- **필수 입력 / Required input**: `query`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_address_quality \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"addresses":"sample-addresses"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 입력 중인 주소 (예: 테헤란로) | Address being typed (e.g., 테헤란로) |
| `category` | string | 선택 / Optional | 검색 범위 (기본 auto) (auto, road, parcel) | Search scope (default auto) (auto, road, parcel) |
| `size` | integer | 선택 / Optional | 후보 수 (기본 5, 최대 10) | Number of candidates (default 5, max 10) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "query": "강남대로",
    "count": 1,
    "items": [
      {
        "index": 0,
        "pnu": "1168010100108580000",
        "roadAddress": "서울특별시 강남구 강남대로 396",
        "parcelAddress": "서울특별시 강남구 역삼동 858",
        "buildingName": "강남역",
        "zipcode": "06232",
        "point": {
          "x": 127.0283226,
          "y": 37.4981701,
          "crs": "EPSG:4326"
        },
        "rank": 2
      }
    ],
    "suggestions": [
      "서울특별시 강남구 강남대로 396"
    ]
  },
  "api": {
    "cost": 10,
    "success": true,
    "ms": 55
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.query` | string | 공백을 정리한 입력값입니다. | Input value with whitespace cleaned up. |
| `data.count` | integer | 제안 수입니다. | Number of suggestions. |
| `data.items[].index` | integer | 정렬된 순서(0부터)입니다. suggestions의 순서와 같습니다. | Sorted order (zero-based). Same as the order in suggestions. |
| `data.items[].pnu` | string | 필지번호 19자리입니다. 없으면 빈 문자열입니다. | 19-digit parcel ID. Empty string if none. |
| `data.items[].roadAddress` | string | 도로명 주소 후보입니다. | Road name address candidate. |
| `data.items[].parcelAddress` | string | 지번 주소 후보입니다. | Lot-number address candidate. |
| `data.items[].buildingName` | string | 건물명입니다. 없으면 빈 문자열입니다. | Building name. Empty string if none. |
| `data.items[].zipcode` | string | 우편번호입니다. | Postal code. |
| `data.items[].rank` | integer | 입력과 얼마나 일치하는지 나타내는 값(0~3)입니다. 클수록 잘 맞습니다. | Value (0~3) indicating how well it matches the input. Higher is a better match. |
| `data.suggestions[]` | array | 화면에 그대로 보여줄 주소 문자열 목록입니다. 도로명 주소가 있으면 도로명, 없으면 지번 주소입니다. | List of address strings to display as-is. Uses the road name address if available, otherwise the lot-number address. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 주소 품질 진단 / Address quality diagnosis

- **하는 일 / Purpose**: 주소 품질 진단 / Address quality diagnosis. REST `POST /rest/geo_address_quality`, 30P / 30 P.
- **필수 입력 / Required input**: `addresses`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_compare_address \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"addressA":"sample-addressA","addressB":"sample-addressB"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addresses` | string | 필수 / Required | 진단할 주소 목록 (최대 20건) | List of addresses to diagnose (up to 20) |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "total": 2,
      "valid": 1,
      "invalid": 1,
      "averageScore": 50,
      "partial": false,
      "elapsedMs": 210
    },
    "items": [
      {
        "input": "서울특별시 강남구 역삼동 808",
        "valid": true,
        "score": 100,
        "grade": "A",
        "issues": [],
        "normalized": {
          "full": "서울특별시 강남구 역삼동 808",
          "jibunAddress": "서울특별시 강남구 역삼동 808",
          "roadAddress": "",
          "sido": "서울특별시",
          "sigungu": "강남구",
          "eupmyeondong": "역삼동",
          "ri": "",
          "adminDong": "역삼1동",
          "jibun": "808",
          "detail": ""
        },
        "codes": {
          "pnu": "1168010100108080000",
          "bjdongCode": "1168010100",
          "lawdCd": "11680",
          "adminDongCode": "1168064000",
          "sidoCode": "11",
          "sigunguCode": "11680"
        },
        "point": {
          "x": 127.0250516,
          "y": 37.5043681,
          "crs": "EPSG:4326"
        },
        "suggestions": []
      },
      {
        "input": "서울 강남구 없는동 999",
        "valid": false,
        "score": 0,
        "grade": "F",
        "issues": [
          "주소를 찾지 못했습니다."
        ],
        "suggestions": []
      }
    ]
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 220
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.total` | integer | 진단한 주소 수입니다. | Number of addresses diagnosed. |
| `data.summary.valid` | integer | 찾은 주소 수입니다. | Number of addresses found. |
| `data.summary.invalid` | integer | 찾지 못하거나 시간이 초과된 주소 수입니다. | Number of addresses not found or timed out. |
| `data.summary.averageScore` | number | 모든 주소(찾지 못한 주소는 0점)의 평균 점수(소수 1자리)입니다. | Average score (1 decimal place) across all addresses (addresses not found score 0). |
| `data.summary.partial` | boolean | 시간 초과로 일부를 진단하지 못했으면 true입니다. | true if some addresses could not be diagnosed because of a timeout. |
| `data.summary.elapsedMs` | integer | 처리에 걸린 시간(밀리초)입니다. | Processing time (milliseconds). |
| `data.items[].input` | string | 공백을 정리한 입력 주소입니다. 입력 순서와 같습니다. | Input address with whitespace cleaned up. Same order as the input. |
| `data.items[].valid` | boolean | 주소를 찾았으면 true입니다. | true if the address was found. |
| `data.items[].score` | integer | 0~100 점수입니다. | Score from 0 to 100. |
| `data.items[].grade` | string | A·B·C·D·F 등급입니다. | Grade A·B·C·D·F. |
| `data.items[].issues[]` | array | 보완할 점입니다. 감점이 없으면 빈 배열입니다. | Points to improve. Empty array if there are no deductions. |
| `data.items[].normalized` | object | 찾은 주소의 정제 결과입니다. 항목 구성은 주소 표준화 API의 normalized와 같습니다. 찾은 주소에만 있습니다. | Cleaned result of the found address. The item structure is the same as normalized in the address standardization API. Present only for found addresses. |
| `data.items[].codes` | object | 찾은 주소의 코드입니다. 항목 구성은 주소 표준화 API의 codes와 같습니다. 찾은 주소에만 있습니다. | Codes of the found address. The item structure is the same as codes in the address standardization API. Present only for found addresses. |
| `data.items[].point` | object | 찾은 주소의 좌표입니다. 찾은 주소에만 있습니다. | Coordinates of the found address. Present only for found addresses. |
| `data.items[].suggestions[]` | array | 찾지 못한 주소의 대안 후보(최대 3건)입니다. 후보가 없으면 빈 배열입니다. | Alternative candidates (up to 3) for an address that was not found. Empty array if there are no candidates. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 주소 동일성 판정 / Address sameness determination

- **하는 일 / Purpose**: 주소 동일성 판정 / Address sameness determination. REST `POST /rest/geo_compare_address`, 10P / 10 P.
- **필수 입력 / Required input**: `addressA`, `addressB`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_admin_code \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address","x":1}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addressA` | string | 필수 / Required | 첫 번째 주소 | First address |
| `addressB` | string | 필수 / Required | 두 번째 주소 | Second address |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "verdict": "same_parcel",
    "sameParcel": true,
    "sameBuilding": false,
    "distanceM": 0,
    "similarity": 1,
    "a": {
      "input": "서울특별시 강남구 역삼동 808",
      "normalized": {
        "full": "서울특별시 강남구 역삼동 808",
        "jibunAddress": "서울특별시 강남구 역삼동 808",
        "roadAddress": "",
        "sido": "서울특별시",
        "sigungu": "강남구",
        "eupmyeondong": "역삼동",
        "ri": "",
        "adminDong": "역삼1동",
        "jibun": "808",
        "detail": ""
      },
      "codes": {
        "pnu": "1168010100108080000",
        "bjdongCode": "1168010100",
        "lawdCd": "11680",
        "adminDongCode": "1168064000",
        "sidoCode": "11",
        "sigunguCode": "11680"
      },
      "point": {
        "x": 127.0250516,
        "y": 37.5043681,
        "crs": "EPSG:4326"
      }
    },
    "b": {
      "input": "서울특별시 강남구 테헤란로 152",
      "normalized": {
        "full": "서울특별시 강남구 역삼동 808",
        "jibunAddress": "서울특별시 강남구 역삼동 808",
        "roadAddress": "",
        "sido": "서울특별시",
        "sigungu": "강남구",
        "eupmyeondong": "역삼동",
        "ri": "",
        "adminDong": "역삼1동",
        "jibun": "808",
        "detail": ""
      },
      "codes": {
        "pnu": "1168010100108080000",
        "bjdongCode": "1168010100",
        "lawdCd": "11680",
        "adminDongCode": "1168064000",
        "sidoCode": "11",
        "sigunguCode": "11680"
      },
      "point": {
        "x": 127.0250516,
        "y": 37.5043681,
        "crs": "EPSG:4326"
      }
    },
    "reasons": [
      "필지번호가 같습니다.",
      "두 지점 거리는 0m 입니다."
    ]
  },
  "api": {
    "cost": 10,
    "success": true,
    "ms": 160
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.verdict` | string | 판정 결과입니다. 아래 verdict 값 표를 보세요. | Verdict result. See the verdict value table below. |
| `data.sameParcel` | boolean | 두 주소의 필지번호가 같으면 true입니다. 한쪽이라도 필지번호를 확인하지 못하면 false입니다. | true if the two addresses have the same parcel ID. false if the parcel ID could not be confirmed for either one. |
| `data.sameBuilding` | boolean | 같은 필지이면서 건물명 등 상세 표기가 같으면 true입니다. | true if they are the same parcel and the detailed notation such as the building name is also the same. |
| `data.distanceM` | number | 두 지점의 거리(m, 소수 1자리)입니다. | Distance between the two points (m, 1 decimal place). |
| `data.similarity` | number | 두 주소 표준 표기의 유사도(0~1, 소수 3자리)입니다. | Similarity (0~1, 3 decimal places) of the standard notations of the two addresses. |
| `data.a.input` | string | 첫 주소의 입력값입니다. | Input value of the first address. |
| `data.a.normalized` | object | 첫 주소의 정제 결과입니다. 항목 구성은 주소 표준화 API의 normalized와 같습니다. | Cleaned result of the first address. The item structure is the same as normalized in the address standardization API. |
| `data.a.codes` | object | 첫 주소의 코드입니다. 항목 구성은 주소 표준화 API의 codes와 같습니다. | Codes of the first address. The item structure is the same as codes in the address standardization API. |
| `data.a.point` | object | 첫 주소의 좌표입니다. | Coordinates of the first address. |
| `data.b` | object | 두 번째 주소의 결과입니다. 구성은 data.a와 같습니다. | Result of the second address. Same structure as data.a. |
| `data.reasons[]` | array | 판정 근거 문장입니다. 화면에 그대로 보여 줄 수 있습니다. | Sentence explaining the basis of the verdict. It can be shown on screen as-is. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 행정구역 코드 조회 / Administrative district code lookup

- **하는 일 / Purpose**: 행정구역 코드 조회 / Administrative district code lookup. REST `POST /rest/geo_admin_code`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_address_cleanup \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"addresses":"sample-addresses"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 선택 / Optional | 주소. 좌표와 둘 중 하나는 필요합니다. | Address. Either this or coordinates is required. |
| `x` | number | 선택 / Optional | 경도 | Longitude |
| `y` | number | 선택 / Optional | 위도 | Latitude |
| `point` | string | 선택 / Optional | 좌표 문자열 "경도,위도" | Coordinate string "longitude,latitude" |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |
| `includeZipcode` | boolean | 선택 / Optional | 우편번호 포함 여부 (기본 true) | Whether to include the postal code (default true) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "point": {
      "x": 127.0250516,
      "y": 37.5043681,
      "crs": "EPSG:4326"
    },
    "zipcode": "06123",
    "hierarchy": {
      "sido": "서울특별시",
      "sigungu": "강남구",
      "eupmyeondong": "역삼동",
      "ri": "",
      "adminDong": "역삼1동"
    },
    "codes": {
      "pnu": "1168010100108080000",
      "bjdongCode": "1168010100",
      "lawdCd": "11680",
      "adminDongCode": "1168064000",
      "sidoCode": "11",
      "sigunguCode": "11680"
    }
  },
  "api": {
    "cost": 20,
    "success": true,
    "ms": 80
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.point` | object | 주소의 좌표 또는 입력한 좌표입니다. | Coordinates of the address, or the coordinates you entered. |
| `data.zipcode` | string | 우편번호입니다. 확인하지 못했거나 includeZipcode=false면 빈 문자열입니다. | Postal code. Empty string if it could not be confirmed or includeZipcode=false. |
| `data.hierarchy.sido` | string | 시도 이름입니다. | Province/city name. |
| `data.hierarchy.sigungu` | string | 시군구 이름입니다. | City/district name. |
| `data.hierarchy.eupmyeondong` | string | 읍면동(법정동) 이름입니다. | Town/township/neighborhood (legal-dong) name. |
| `data.hierarchy.ri` | string | 리 이름입니다. 없으면 빈 문자열입니다. | Ri (village) name. Empty string if none. |
| `data.hierarchy.adminDong` | string | 행정동 이름입니다. | Administrative dong name. |
| `data.codes.sidoCode` | string | 시도 코드 2자리입니다. | 2-digit province/city code. |
| `data.codes.sigunguCode` | string | 시군구 코드 5자리입니다. | 5-digit city/district code. |
| `data.codes.bjdongCode` | string | 법정동코드 10자리입니다. | 10-digit legal-dong code. |
| `data.codes.lawdCd` | string | 시군구 단위 지역코드 5자리입니다. | 5-digit district-level region code. |
| `data.codes.adminDongCode` | string | 행정동코드 10자리입니다. | 10-digit administrative dong code. |
| `data.codes.pnu` | string | 필지번호 19자리입니다. 좌표로 조회했거나 주소를 찾지 못하면 빈 문자열입니다. | 19-digit parcel ID. Empty string if looked up by coordinates or the address was not found. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 주소록 중복·권역 정비 / Address book duplicate and zone cleanup

- **하는 일 / Purpose**: 주소록 중복·권역 정비 / Address book duplicate and zone cleanup. REST `POST /rest/geo_address_cleanup`, 40P / 40 P.
- **필수 입력 / Required input**: `addresses`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addresses` | string | 필수 / Required | 정리할 주소 목록 (최대 50건). 줄바꿈 문자열 또는 JSON 배열 | List of addresses to clean up (up to 50). Newline-separated string or JSON array |
| `addrType` | string | 선택 / Optional | 주소 유형. 기본 auto (auto, parcel, road) | Address type. Default auto (auto, parcel, road) |
| `includeSuggestions` | boolean | 선택 / Optional | 찾지 못한 주소의 대안 후보 포함 여부 (기본 true, 최대 10건 조회) | Whether to include alternative candidates for addresses not found (default true, up to 10 looked up) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "requested": 3,
      "unique": 3,
      "matched": 2,
      "unmatched": 1,
      "sites": 1,
      "duplicateGroups": 1,
      "mergedInputs": 1,
      "duplicateRatePct": 50,
      "districts": 1,
      "partial": false,
      "elapsedMs": 320
    },
    "districts": [
      {
        "sigungu": "서울특별시 강남구",
        "eupmyeondong": "역삼동",
        "adminDong": "역삼1동",
        "sites": 1,
        "members": 2
      }
    ],
    "sites": [
      {
        "siteId": 1,
        "address": "서울특별시 강남구 역삼동 808",
        "roadAddress": "",
        "jibunAddress": "서울특별시 강남구 역삼동 808",
        "sigungu": "서울특별시 강남구",
        "eupmyeondong": "역삼동",
        "adminDong": "역삼1동",
        "codes": {
          "pnu": "1168010100108080000",
          "bjdongCode": "1168010100",
          "lawdCd": "11680",
          "adminDongCode": "1168064000",
          "sidoCode": "11",
          "sigunguCode": "11680"
        },
        "point": {
          "x": 127.0250516,
          "y": 37.5043681,
          "crs": "EPSG:4326"
        },
        "memberCount": 2,
        "variants": [
          "서울특별시 강남구 역삼동 808",
          "서울 강남구 역삼동 808"
        ],
        "indexes": [
          0,
          1
        ]
      }
    ],
    "unmatched": [
      {
        "input": "서울 강남구 없는동 999",
        "error": "주소를 찾지 못했습니다.",
        "suggestions": []
      }
    ]
  },
  "api": {
    "cost": 40,
    "success": true,
    "ms": 330
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.requested` | integer | 입력한 주소 수입니다. | Number of addresses entered. |
| `data.summary.unique` | integer | 같은 문자열을 합친 뒤 확인한 주소 수입니다. | Number of addresses checked after merging identical strings. |
| `data.summary.matched` | integer | 찾은 고유 주소 수입니다. | Number of unique addresses found. |
| `data.summary.unmatched` | integer | 찾지 못한 고유 주소 수입니다. | Number of unique addresses not found. |
| `data.summary.sites` | integer | 같은 지점끼리 묶은 실제 지점 수입니다. | Number of actual points after grouping identical points. |
| `data.summary.duplicateGroups` | integer | 입력이 2건 이상인 지점 수입니다. | Number of points with 2 or more inputs. |
| `data.summary.mergedInputs` | integer | 같은 지점으로 합쳐진 입력 수입니다. | Number of inputs merged into the same point. |
| `data.summary.duplicateRatePct` | number | 찾은 입력 중 합쳐진 비율(%)입니다. | Share (%) of found inputs that were merged. |
| `data.summary.districts` | integer | 시군구·읍면동 묶음 수입니다. | Number of city/district and town/neighborhood groups. |
| `data.summary.partial` | boolean | 시간 초과로 일부를 확인하지 못했으면 true입니다. | true if some could not be checked because of a timeout. |
| `data.districts[].sigungu` | string | 시군구입니다. | City/district. |
| `data.districts[].eupmyeondong` | string | 읍면동입니다. | Town/township/neighborhood. |
| `data.districts[].sites` | integer | 이 권역의 지점 수입니다. | Number of points in this area. |
| `data.districts[].members` | integer | 이 권역의 입력 수입니다. | Number of inputs in this area. |
| `data.sites[].siteId` | integer | 1부터 붙인 지점 번호입니다. 입력이 많은 지점부터 정렬됩니다. | Point number starting from 1. Sorted starting with the point with the most inputs. |
| `data.sites[].address` | string | 대표 주소입니다. 도로명 주소가 있는 입력을 우선합니다. | Representative address. Inputs that have a road name address take priority. |
| `data.sites[].roadAddress` | string | 대표 도로명 주소입니다. 없으면 빈 문자열입니다. | Representative road name address. Empty string if none. |
| `data.sites[].jibunAddress` | string | 대표 지번 주소입니다. | Representative lot-number address. |
| `data.sites[].codes` | object | 대표 주소의 코드입니다. 항목 구성은 주소 표준화 API의 codes와 같습니다. | Codes of the representative address. The item structure is the same as codes in the address standardization API. |
| `data.sites[].point` | object | 대표 주소의 좌표입니다. | Coordinates of the representative address. |
| `data.sites[].memberCount` | integer | 이 지점으로 묶인 입력 수입니다. | Number of inputs grouped into this point. |
| `data.sites[].variants[]` | array | 이 지점을 가리킨 서로 다른 표기입니다. | Distinct notations that pointed to this point. |
| `data.sites[].indexes[]` | array | 입력 목록에서의 위치(0부터)입니다. | Position in the input list (zero-based). |
| `data.unmatched[].input` | string | 찾지 못한 입력입니다. | Input that was not found. |


