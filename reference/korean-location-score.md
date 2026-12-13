# 입지 점수·주변 생활시설 분석 (Location score and neighborhood amenity analysis)

**주소 주변의 생활시설을 분석하고 입지 종합 점수를 매기는 API.**

**Analyze amenities around an address and compute an overall location score.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 입지 종합 점수 | `geo_site_score` | Score an address or coordinate for site selection by combining daily-infrastructure accessibility, category diversity and address confidence into a 0-100 score with components and grade. 후보지 여러 곳을 같은 기준으로 비교할 때 씁니다. |
| 주변 생활시설 분석 | `geo_neighborhood` | Analyze daily-life facilities around an address or coordinate by category, with nearest lists and average distance within a radius. 기준 주소·좌표 반경 안의 편의점·지하철역·학교·병원·약국 등을 분류별로 찾아 가까운 순서와 평균 거리로 요약합니다. 상권·입지 분석에 씁니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 입지 종합 점수 / Comprehensive location score

- **하는 일 / Purpose**: 입지 종합 점수 / Comprehensive location score. REST `POST /rest/geo_site_score`, 50P / 50 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_neighborhood \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address","x":1}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 선택 / Optional | 기준 주소. 좌표와 둘 중 하나는 필요합니다. | Reference address. Either this or coordinates is required. |
| `x` | number | 선택 / Optional | 기준점 경도 | Reference point longitude |
| `y` | number | 선택 / Optional | 기준점 위도 | Reference point latitude |
| `point` | string | 선택 / Optional | 기준점 "경도,위도" | Reference point "longitude,latitude" |
| `radius` | number | 선택 / Optional | 반경(m). 기본 800 | Radius (m). Default 800 |
| `categories` | string | 선택 / Optional | 분류 이름 목록 (최대 6개). 생략하면 편의점·지하철역·학교·병원·약국 | List of category names (up to 6). If omitted: convenience store, subway station, school, hospital, pharmacy |
| `limit` | integer | 선택 / Optional | 분류별로 함께 돌려줄 가까운 시설 수 (기본 3, 0이면 생략) | Number of nearest facilities to return per category (default 3, omitted if 0) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "input": {
      "address": "서울특별시 강남구 역삼동 808",
      "radius": 800,
      "categories": [
        "편의점",
        "지하철역"
      ]
    },
    "location": {
      "matched": true,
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
      "confidence": "exact",
      "warnings": []
    },
    "summary": {
      "score": 72,
      "grade": "B",
      "verdict": "양호",
      "facilities": 14,
      "categoriesCovered": 5,
      "categories": 5,
      "partial": false,
      "elapsedMs": 640
    },
    "components": {
      "accessibility": 68,
      "diversity": 100,
      "address": 100
    },
    "weights": {
      "accessibility": 60,
      "diversity": 25,
      "address": 15
    },
    "strongest": {
      "name": "편의점",
      "score": 84
    },
    "weakest": {
      "name": "병원",
      "score": 48
    },
    "categories": [
      {
        "name": "편의점",
        "count": 6,
        "nearestDistanceM": 33.9,
        "averageDistanceM": 210.4,
        "score": 84,
        "nearest": [
          {
            "name": "예시편의점 역삼점",
            "category": "가정,생활 > 편의점",
            "address": "서울특별시 강남구 테헤란로 152",
            "point": {
              "x": 127.0253,
              "y": 37.5046,
              "crs": "EPSG:4326"
            },
            "distanceM": 33.9
          }
        ]
      }
    ]
  },
  "api": {
    "cost": 50,
    "success": true,
    "ms": 650
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.input` | object | 요청에 쓴 주소·반경·분류입니다. | Address, radius, and categories used in the request. |
| `data.location` | object | 기준점의 주소·코드·좌표입니다. 항목 구성은 주소 표준화 API의 normalized·codes와 같습니다. 좌표로 요청하면 confidence가 coordinate입니다. | Address, codes, and coordinates of the reference point. The item structure is the same as normalized and codes in the address standardization API. If requested by coordinates, confidence is coordinate. |
| `data.summary.score` | integer | 종합 점수(0~100)입니다. | Overall score (0~100). |
| `data.summary.grade` | string | A~F 등급입니다. | Grade A~F. |
| `data.summary.verdict` | string | 우수·양호·보통·취약 중 하나입니다. | One of 우수, 양호, 보통, 취약. |
| `data.summary.facilities` | integer | 반경 안에서 찾은 시설 수의 합입니다. | Total number of facilities found within the radius. |
| `data.summary.categoriesCovered` | integer | 시설을 하나 이상 찾은 분류 수입니다. | Number of categories in which at least one facility was found. |
| `data.summary.partial` | boolean | 시간 초과로 일부 분류를 분석하지 못했으면 true입니다. | true if some categories could not be analyzed because of a timeout. |
| `data.components.accessibility` | integer | 분류별 점수의 평균입니다. | Average of the category scores. |
| `data.components.diversity` | integer | 시설이 있는 분류 비율(0~100)입니다. | Share (0~100) of categories that have facilities. |
| `data.components.address` | integer | 주소 확인도 점수입니다. 필지번호까지 확인되면 100, 주소만 확인되면 70, 좌표 입력은 80입니다. | Address confirmation score. 100 if confirmed down to the parcel ID, 70 if only the address was confirmed, 80 for coordinate input. |
| `data.weights` | object | 합산 비중(접근성 60·다양성 25·주소 15)입니다. | Weights used in the total (accessibility 60 · diversity 25 · address 15). |
| `data.strongest` | object | 점수가 가장 높은 분류와 그 점수입니다. | Highest-scoring category and its score. |
| `data.weakest` | object | 점수가 가장 낮은 분류와 그 점수입니다. | Lowest-scoring category and its score. |
| `data.categories[].name` | string | 분류 이름입니다. | Category name. |
| `data.categories[].count` | integer | 반경 안 시설 수입니다. | Number of facilities within the radius. |
| `data.categories[].nearestDistanceM` | number | 가장 가까운 시설까지의 거리(m)입니다. | Distance (m) to the nearest facility. |
| `data.categories[].averageDistanceM` | number | 평균 거리(m)입니다. | Average distance (m). |
| `data.categories[].score` | integer | 분류 접근 점수(0~100)입니다. | Category accessibility score (0~100). |
| `data.categories[].nearest[]` | array | 가까운 시설 목록입니다. limit이 0이면 빈 배열입니다. | List of nearby facilities. Empty array if limit is 0. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 주변 생활시설 분석 / Nearby amenities analysis

- **하는 일 / Purpose**: 주변 생활시설 분석 / Nearby amenities analysis. REST `POST /rest/geo_neighborhood`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 선택 / Optional | 기준 주소. 좌표와 둘 중 하나는 필요합니다. | Reference address. Either this or coordinates is required. |
| `x` | number | 선택 / Optional | 기준점 경도 | Reference point longitude |
| `y` | number | 선택 / Optional | 기준점 위도 | Reference point latitude |
| `point` | string | 선택 / Optional | 기준점 "경도,위도" | Reference point "longitude,latitude" |
| `radius` | number | 선택 / Optional | 반경(m). 기본 500 | Radius (m). Default 500 |
| `categories` | string | 선택 / Optional | 분류 이름 목록 (최대 6개). 생략하면 편의점·지하철역·학교·병원·약국 | List of category names (up to 6). If omitted: convenience store, subway station, school, hospital, pharmacy |
| `limit` | integer | 선택 / Optional | 분류별 가까운 시설 수 (기본 5, 최대 10) | Number of nearest facilities per category (default 5, max 10) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "center": {
      "x": 127.0250516,
      "y": 37.5043681,
      "crs": "EPSG:4326"
    },
    "label": "역삼동",
    "radius": 800,
    "summary": {
      "categories": 3,
      "total": 14,
      "partial": false
    },
    "categories": [
      {
        "name": "편의점",
        "count": 6,
        "nearest": [
          {
            "name": "예시편의점 역삼점",
            "category": "가정,생활 > 편의점",
            "address": "서울특별시 강남구 테헤란로 152",
            "point": {
              "x": 127.0253,
              "y": 37.5046,
              "crs": "EPSG:4326"
            },
            "distanceM": 33.9
          }
        ],
        "averageDistanceM": 210.4
      },
      {
        "name": "지하철역",
        "count": 2,
        "nearest": [
          {
            "name": "강남역",
            "category": "교통시설 > 지하철 > 지하철역",
            "address": "서울특별시 강남구 역삼동 858",
            "point": {
              "x": 127.0277694,
              "y": 37.4977446,
              "crs": "EPSG:4326"
            },
            "distanceM": 775.4
          }
        ],
        "averageDistanceM": 640.2
      }
    ]
  },
  "api": {
    "cost": 40,
    "success": true,
    "ms": 620
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.center.x` | number | 기준점 경도입니다. | Longitude of the reference point. |
| `data.center.y` | number | 기준점 위도입니다. | Latitude of the reference point. |
| `data.label` | string | 기준점의 동네(읍면동, 없으면 시군구) 이름입니다. 확인하지 못하면 빈 문자열입니다. | Neighborhood name (town/township/dong, or city/district if none) of the reference point. Empty string if it could not be confirmed. |
| `data.radius` | number | 적용한 반경(m)입니다. | Radius (m) applied. |
| `data.summary.categories` | integer | 분석한 분류 수입니다. | Number of categories analyzed. |
| `data.summary.total` | integer | 반경 안에서 찾은 시설 수의 합입니다. | Total number of facilities found within the radius. |
| `data.summary.partial` | boolean | 시간 초과로 일부 분류를 분석하지 못했으면 true입니다. 그 분류는 count 0입니다. | true if some categories could not be analyzed because of a timeout. Those categories have count 0. |
| `data.categories[].name` | string | 분류 이름입니다. | Category name. |
| `data.categories[].count` | integer | 반경 안 시설 수입니다. | Number of facilities within the radius. |
| `data.categories[].nearest[]` | array | 가까운 시설 목록(최대 limit개)입니다. | List of nearby facilities (up to limit). |
| `data.categories[].averageDistanceM` | number | 반경 안 시설의 평균 거리(m)입니다. 없으면 null입니다. | Average distance (m) of facilities within the radius. null if none. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |


