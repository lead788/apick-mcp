# 좌표 변환·장소 검색 (Korean geocoding, reverse geocoding and place search)

**주소를 좌표로 대량 변환하고 좌표를 주소로 되돌리며 장소를 거리순으로 찾는 API.**

**Batch-geocode addresses, reverse-geocode coordinates and search places sorted by distance.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 대량 주소 좌표 변환 | `geo_batch_geocode` | Geocode a list of Korean addresses at once, deduplicating repeats and summarizing successes and failures. 주소 목록을 중복 제거해 최대 50건까지 한 번에 좌표·필지번호·행정코드로 바꾸고 성공·실패를 요약합니다. 엑셀·DB에 쌓인 주소를 한 번에 정리할 때 씁니다. |
| 좌표→주소·행정구역 변환 | `geo_reverse` | Convert coordinates into jibun and road addresses, postal code and administrative codes. 경위도 좌표를 지번·도로명 주소, 우편번호, 법정동·행정동 코드로 바꿉니다. 지도에서 고른 지점의 주소와 행정구역을 바로 확인할 때 씁니다. |
| 장소 검색·거리 정렬 | `geo_place_search` | Search places by name and enrich each result with category hierarchy, addresses, distance and bearing from an origin. 장소명으로 검색해 분류·주소·좌표를 정리하고, 기준점이 있으면 각 결과의 거리와 방위를 계산해 가까운 순으로 정렬합니다. radius 로 반경 밖 결과를 제외합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 대량 주소 좌표 변환 / Bulk address to coordinates conversion

- **하는 일 / Purpose**: 대량 주소 좌표 변환 / Bulk address to coordinates conversion. REST `POST /rest/geo_batch_geocode`, 40P / 40 P.
- **필수 입력 / Required input**: `addresses`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_reverse \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"x":1,"y":1}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addresses` | string | 필수 / Required | 주소 목록. 최대 50건 | Address list. Up to 50 |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |
| `dedupe` | boolean | 선택 / Optional | 중복 주소를 한 번만 조회 (기본 true) | Look up duplicate addresses only once (default true) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "requested": 2,
      "unique": 2,
      "matched": 2,
      "failed": 0,
      "partial": false,
      "elapsedMs": 180
    },
    "items": [
      {
        "input": "서울특별시 강남구 역삼동 808",
        "indexes": [
          0
        ],
        "matched": true,
        "addrType": "parcel",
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
      {
        "input": "서울특별시 강남구 역삼동 858",
        "indexes": [
          1
        ],
        "matched": true,
        "addrType": "parcel",
        "normalized": {
          "full": "서울특별시 강남구 역삼동 858",
          "jibunAddress": "서울특별시 강남구 역삼동 858",
          "roadAddress": "",
          "sido": "서울특별시",
          "sigungu": "강남구",
          "eupmyeondong": "역삼동",
          "ri": "",
          "adminDong": "역삼1동",
          "jibun": "858",
          "detail": ""
        },
        "codes": {
          "pnu": "1168010100108580000",
          "bjdongCode": "1168010100",
          "lawdCd": "11680",
          "adminDongCode": "1168064000",
          "sidoCode": "11",
          "sigunguCode": "11680"
        },
        "point": {
          "x": 127.0283226,
          "y": 37.4981701,
          "crs": "EPSG:4326"
        }
      }
    ]
  },
  "api": {
    "cost": 40,
    "success": true,
    "ms": 190
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.requested` | integer | 요청한 주소 수(중복 포함)입니다. | Number of addresses requested (including duplicates). |
| `data.summary.unique` | integer | 중복 제거 뒤 실제 조회한 주소 수입니다. | Number of addresses actually looked up after removing duplicates. |
| `data.summary.matched` | integer | 좌표를 찾은 주소 수입니다. | Number of addresses with coordinates found. |
| `data.summary.failed` | integer | 찾지 못하거나 시간이 초과된 주소 수입니다. | Number of addresses not found or timed out. |
| `data.summary.partial` | boolean | 시간 초과로 일부를 처리하지 못했으면 true입니다. | true if some could not be processed because of a timeout. |
| `data.summary.elapsedMs` | integer | 처리에 걸린 시간(밀리초)입니다. | Processing time (milliseconds). |
| `data.items[]` | array | 조회한 주소마다 한 항목입니다. 중복 제거 뒤의 순서입니다. | One item per address looked up. In the order after removing duplicates. |
| `data.items[].input` | string | 공백을 정리한 입력 주소입니다. | Input address with whitespace cleaned up. |
| `data.items[].indexes[]` | array | 입력 목록에서 이 주소가 있던 위치(0부터)입니다. 같은 주소가 여러 번 있으면 위치가 여러 개 담깁니다. | Position(s) of this address in the input list (zero-based). If the same address appears multiple times, multiple positions are included. |
| `data.items[].matched` | boolean | 좌표를 찾았는지 여부입니다. | Whether coordinates were found. |
| `data.items[].addrType` | string | 찾은 주소 유형(parcel·road)입니다. 찾은 항목에만 있습니다. | Address type found (parcel·road). Present only for found items. |
| `data.items[].normalized` | object | 정제된 주소입니다. 항목 구성은 주소 표준화 API의 normalized와 같습니다. | Cleaned address. The item structure is the same as normalized in the address standardization API. |
| `data.items[].codes` | object | 필지번호·법정동코드·지역코드·행정동코드·시도·시군구 코드입니다. 항목 구성은 주소 표준화 API의 codes와 같습니다. | Parcel ID, legal-dong code, region code, administrative dong code, and province/city and city/district codes. The item structure is the same as codes in the address standardization API. |
| `data.items[].error` | string | 찾지 못한 항목의 안내입니다. 주소를 찾지 못했습니다. 또는 시간 초과 문구입니다. | Message for an item that was not found. Either the address was not found or a timeout message. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 좌표→주소·행정구역 변환 / Coordinates to address and district conversion

- **하는 일 / Purpose**: 좌표→주소·행정구역 변환 / Coordinates to address and district conversion. REST `POST /rest/geo_reverse`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_place_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `x` | number | 선택 / Optional | 경도 (-180~180). point 를 쓰지 않을 때 필요합니다. | Longitude (-180 to 180). Required when point is not used. |
| `y` | number | 선택 / Optional | 위도 (-90~90). point 를 쓰지 않을 때 필요합니다. | Latitude (-90 to 90). Required when point is not used. |
| `point` | string | 선택 / Optional | 좌표 문자열 "경도,위도" (예: 127.025,37.504) | Coordinate string "longitude,latitude" (e.g., 127.025,37.504) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "point": {
      "x": 127.0249287,
      "y": 37.5044445,
      "crs": "EPSG:4326"
    },
    "parcel": {
      "address": "서울특별시 강남구 역삼동 808",
      "zipcode": "06123"
    },
    "road": {
      "address": "서울특별시 강남구 테헤란로 152",
      "zipcode": "06123"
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
      "pnu": "",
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
    "ms": 60
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.point.x` | number | 입력한 경도(소수 7자리 반올림)입니다. | Longitude entered (rounded to 7 decimal places). |
| `data.point.y` | number | 입력한 위도(소수 7자리 반올림)입니다. | Latitude entered (rounded to 7 decimal places). |
| `data.parcel` | object | 지번 주소입니다. 없으면 null입니다. | Lot-number address. null if none. |
| `data.parcel.address` | string | 지번 주소입니다. | Lot number address. |
| `data.parcel.zipcode` | string | 지번 주소의 우편번호입니다. | Postal code of the lot-number address. |
| `data.road` | object | 도로명 주소입니다. 없으면 null입니다. | Road name address. null if none. |
| `data.road.address` | string | 도로명 주소입니다. | Road name address. |
| `data.road.zipcode` | string | 도로명 주소의 우편번호입니다. | Postal code of the road name address. |
| `data.zipcode` | string | 대표 우편번호입니다. 지번 쪽 값을 먼저 씁니다. 없으면 빈 문자열입니다. | Representative postal code. The lot-number value is used first. Empty string if none. |
| `data.hierarchy.sido` | string | 시도 이름입니다. | Province/city name. |
| `data.hierarchy.sigungu` | string | 시군구 이름입니다. | City/district name. |
| `data.hierarchy.eupmyeondong` | string | 읍면동 이름입니다. | Town/township/neighborhood (eup·myeon·dong) name. |
| `data.hierarchy.ri` | string | 리 이름입니다. 없으면 빈 문자열입니다. | Ri (village) name. Empty string if none. |
| `data.hierarchy.adminDong` | string | 행정동 이름입니다. | Administrative dong name. |
| `data.codes.pnu` | string | 필지번호입니다. 확인하지 못하면 빈 문자열입니다. | Parcel ID. Empty string if it could not be confirmed. |
| `data.codes.bjdongCode` | string | 법정동코드 10자리입니다. | 10-digit legal-dong code. |
| `data.codes.lawdCd` | string | 시군구 단위 지역코드 5자리입니다. | 5-digit district-level region code. |
| `data.codes.adminDongCode` | string | 행정동코드 10자리입니다. | 10-digit administrative dong code. |
| `data.codes.sidoCode` | string | 시도 코드 2자리입니다. | 2-digit province/city code. |
| `data.codes.sigunguCode` | string | 시군구 코드 5자리입니다. | 5-digit city/district code. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 장소 검색·거리 정렬 / Place search with distance sorting

- **하는 일 / Purpose**: 장소 검색·거리 정렬 / Place search with distance sorting. REST `POST /rest/geo_place_search`, 20P / 20 P.
- **필수 입력 / Required input**: `query`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 장소 검색어 | Place search query |
| `origin` | string | 선택 / Optional | 기준점 "경도,위도" (예: 127.025,37.504) | Reference point "longitude,latitude" (e.g., 127.025,37.504) |
| `x` | number | 선택 / Optional | 기준점 경도. origin 대신 사용합니다. | Reference point longitude. Used instead of origin. |
| `y` | number | 선택 / Optional | 기준점 위도. origin 대신 사용합니다. | Reference point latitude. Used instead of origin. |
| `radius` | number | 선택 / Optional | 반경(m), 1~5000. 주면 반경 밖 결과를 제외합니다. | Radius (m), 1 to 5000. If provided, results outside the radius are excluded. |
| `sort` | string | 선택 / Optional | 정렬 (기본 distance, 기준점이 있을 때만 적용) (distance, relevance) | Sort (default distance, applies only when a reference point is given) (distance, relevance) |
| `page` | integer | 선택 / Optional | 페이지 번호 (기본 1) | Page number (default 1) |
| `size` | integer | 선택 / Optional | 페이지당 결과 수 (기본 10, 최대 20) | Results per page (default 10, max 20) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "query": "강남역",
    "origin": {
      "x": 127.0249287,
      "y": 37.5044445,
      "crs": "EPSG:4326"
    },
    "radius": 1000,
    "page": {
      "current": 1,
      "size": 5,
      "total": 196
    },
    "count": 1,
    "items": [
      {
        "index": 0,
        "id": "PLACE_0001",
        "name": "강남역",
        "category": {
          "full": "교통시설 > 지하철 > 지하철역",
          "large": "교통시설",
          "middle": "지하철",
          "small": "지하철역"
        },
        "address": {
          "road": "",
          "parcel": "서울특별시 강남구 역삼동 858"
        },
        "point": {
          "x": 127.0277694,
          "y": 37.4977446,
          "crs": "EPSG:4326"
        },
        "distanceM": 786.9,
        "bearing": 161.4
      }
    ]
  },
  "api": {
    "cost": 20,
    "success": true,
    "ms": 45
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.query` | string | 공백을 정리한 검색어입니다. | Search term with whitespace cleaned up. |
| `data.origin` | object | 적용한 기준점입니다. 없으면 null입니다. | Reference point applied. null if none. |
| `data.radius` | number | 받은 거리 제한(m)입니다. 보내지 않았으면 null입니다. | Distance limit (m) received. null if not sent. |
| `data.page.current` | integer | 현재 페이지입니다. | Current page. |
| `data.page.size` | integer | 페이지당 결과 수입니다. | Number of results per page. |
| `data.page.total` | integer | 전체 검색 결과 수입니다. 알 수 없으면 null입니다. | Total number of search results. null if unknown. |
| `data.count` | integer | 반환한 결과 수입니다. 반경으로 걸러졌으면 size보다 적습니다. | Number of results returned. If filtered by radius, it is less than size. |
| `data.items[].index` | integer | 검색 관련도 순서의 위치(0부터)입니다. 거리순으로 정렬해도 원래 값을 유지합니다. | Position (zero-based) in search relevance order. The original value is kept even when sorted by distance. |
| `data.items[].id` | string | 장소 식별자입니다. | Place identifier. |
| `data.items[].name` | string | 장소 이름입니다. | Place name. |
| `data.items[].distanceM` | number | 기준점과의 거리(m, 소수 1자리)입니다. 기준점이 있을 때만 있습니다. | Distance from the reference point (m, 1 decimal place). Present only when there is a reference point. |
| `data.items[].bearing` | number | 기준점에서 본 방위(도, 북쪽 0·동쪽 90)입니다. 기준점이 있을 때만 있습니다. | Bearing from the reference point (degrees, north 0 · east 90). Present only when there is a reference point. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |


