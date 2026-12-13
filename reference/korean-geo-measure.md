# 거리·면적 측량과 행정구역 경계 분석 (Distance, area and district boundary analysis)

**좌표 간 거리·면적을 재고 GeoJSON을 분석하며 행정구역 경계와 면적을 구하는 API.**

**Measure distances and areas, analyze GeoJSON and get administrative boundary areas.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 좌표 거리·면적 측량 | `geo_measure` | Measure segment distances, bearings, total length, polygon area, perimeter, centroid and bounding box from a coordinate list. 좌표 목록의 구간 거리·방위·총길이와 폐합 면적·중심점·경계 상자를 계산합니다. 지도에서 그린 경로나 필지 좌표를 바로 측량할 때 씁니다. |
| GeoJSON 면적·포함 분석 | `geo_geojson_analyze` | Compute area, perimeter, centroid and bounding box of GeoJSON, check whether a point is inside, and return a simplified boundary. GeoJSON 의 면적·둘레·중심점·경계 상자를 계산하고, 지정점 포함 여부와 단순화 경계를 돌려줍니다. 면적은 m²·평·km² 로 함께 제공합니다. |
| 행정구역 경계·면적 분석 | `geo_district_boundary` | Look up an administrative district boundary and compute its area, perimeter, centroid and bounding box with an optional simplified GeoJSON. 시도·시군구·읍면동 경계를 받아 면적·둘레·중심점·경계 상자를 계산하고 단순화한 GeoJSON 을 돌려줍니다. 정점이 3000개를 넘으면 자동으 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 좌표 거리·면적 측량 / Coordinate distance and area measurement

- **하는 일 / Purpose**: 좌표 거리·면적 측량 / Coordinate distance and area measurement. REST `POST /rest/geo_measure`, 10P / 10 P.
- **필수 입력 / Required input**: `coordinates`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_geojson_analyze \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"geojson":"sample-geojson"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `coordinates` | string | 필수 / Required | 좌표 목록 (최대 200개). ["127.025,37.504", ...] 또는 [[경도,위도], ...] | List of coordinates (up to 200). ["127.025,37.504", ...] or [[longitude,latitude], ...] |
| `mode` | string | 선택 / Optional | path 길이(기본), polygon 면적·둘레·중심점 (path, polygon) | path length (default), polygon area, perimeter, and centroid (path, polygon) |
| `unit` | string | 선택 / Optional | 거리 단위 (기본 m) (m, km) | Distance unit (default m) (m, km) |
| `matrix` | boolean | 선택 / Optional | 지점 간 거리 행렬 포함 여부 | Whether to include the distance matrix between points |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "mode": "polygon",
    "unit": "m",
    "count": 3,
    "totalDistance": 1135.6,
    "totalDistanceM": 1135.6,
    "segments": [
      {
        "from": 0,
        "to": 1,
        "distance": 785.8,
        "distanceM": 785.8,
        "bearing": 161.7
      },
      {
        "from": 1,
        "to": 2,
        "distance": 349.8,
        "distanceM": 349.8,
        "bearing": 37.3
      }
    ],
    "perimeterM": 1790.9,
    "area": {
      "m2": 113452.09,
      "pyeong": 34319.26,
      "km2": 0.113452
    },
    "centroid": {
      "x": 127.0275667,
      "y": 37.5007667
    },
    "bbox": [
      127.0249,
      37.4977
    ]
  },
  "api": {
    "cost": 10,
    "success": true,
    "ms": 5
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.mode` | string | 적용한 계산 방식입니다. | Calculation method applied. |
| `data.unit` | string | 적용한 거리 단위입니다. | Distance unit applied. |
| `data.count` | integer | 받은 좌표 수입니다. | Number of coordinates received. |
| `data.totalDistance` | number | 경로 총길이(요청한 단위)입니다. | Total path length (in the requested unit). |
| `data.totalDistanceM` | number | 경로 총길이(m)입니다. | Total path length (m). |
| `data.segments[].from` | integer | 구간 시작 좌표의 위치(0부터)입니다. | Position (zero-based) of the segment's start coordinate. |
| `data.segments[].to` | integer | 구간 끝 좌표의 위치입니다. | Position of the segment's end coordinate. |
| `data.segments[].distance` | number | 구간 거리(요청한 단위)입니다. | Segment distance (in the requested unit). |
| `data.segments[].distanceM` | number | 구간 거리(m)입니다. | Segment distance (m). |
| `data.segments[].bearing` | number | 구간 방위(도, 북쪽 0·동쪽 90)입니다. | Segment bearing (degrees, north 0 · east 90). |
| `data.perimeterM` | number | 닫은 다각형 둘레(m)입니다. polygon일 때만 있습니다. | Perimeter (m) of the closed polygon. Present only for polygon. |
| `data.area.m2` | number | 면적(m²)입니다. polygon일 때만 있습니다. | Area (m²). Present only for polygon. |
| `data.area.pyeong` | number | 면적(평)입니다. | Area (pyeong). |
| `data.area.km2` | number | 면적(km²)입니다. | Area (km²). |
| `data.centroid.x` | number | 면적 중심의 경도입니다. polygon일 때만 있습니다. | Longitude of the area centroid. Present only for polygon. |
| `data.centroid.y` | number | 면적 중심의 위도입니다. | Latitude of the area centroid. |
| `data.bbox[]` | array | 경계 상자 [최소 경도, 최소 위도, 최대 경도, 최대 위도]입니다. 두 방식 모두 있습니다. | Bounding box [min longitude, min latitude, max longitude, max latitude]. Present for both methods. |
| `data.matrix[][]` | array | matrix=true일 때의 거리 행렬(요청한 단위)입니다. matrix[i][j]는 i번째와 j번째 좌표 사이 거리입니다. | Distance matrix (in the requested unit) when matrix=true. matrix[i][j] is the distance between the i-th and j-th coordinates. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### GeoJSON 면적·포함 분석 / GeoJSON area and containment analysis

- **하는 일 / Purpose**: GeoJSON 면적·포함 분석 / GeoJSON area and containment analysis. REST `POST /rest/geo_geojson_analyze`, 10P / 10 P.
- **필수 입력 / Required input**: `geojson`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geo_district_boundary \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `geojson` | string | 필수 / Required | GeoJSON 객체 (Polygon·MultiPolygon·Feature·FeatureCollection, 1MB 이하) | GeoJSON object (Polygon, MultiPolygon, Feature, FeatureCollection, up to 1MB) |
| `simplify` | number | 선택 / Optional | 단순화 허용 오차(m). 0 이면 단순화하지 않습니다. | Simplification tolerance (m). 0 means no simplification. |
| `point` | string | 선택 / Optional | 포함 여부를 확인할 점 "경도,위도" | Point to check containment for "longitude,latitude" |
| `x` | number | 선택 / Optional | 확인점 경도 | Longitude of the point to check |
| `y` | number | 선택 / Optional | 확인점 위도 | Latitude of the point to check |
| `includeGeometry` | boolean | 선택 / Optional | 단순화한 도형 포함 여부 (기본 true) | Whether to include the simplified shape (default true) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "geometryType": "Polygon",
    "featureCount": 1,
    "area": {
      "m2": 113452.09,
      "pyeong": 34319.26,
      "km2": 0.113452
    },
    "perimeterM": 1790.94,
    "centroid": {
      "x": 127.0275667,
      "y": 37.5007667
    },
    "bbox": [
      127.0249,
      37.4977
    ],
    "vertexCount": 4,
    "simplifiedVertexCount": 4,
    "simplifyToleranceM": 5,
    "contained": true,
    "checkPoint": {
      "x": 127.0276,
      "y": 37.5008,
      "crs": "EPSG:4326"
    },
    "geometry": {
      "type": "GeometryCollection",
      "geometries": [
        {
          "type": "Polygon",
          "coordinates": [
            [
              [
                127.0249,
                37.5044
              ],
              [
                127.0277,
                37.4977
              ]
            ]
          ]
        }
      ]
    },
    "autoSimplified": true
  },
  "api": {
    "cost": 10,
    "success": true,
    "ms": 4
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.geometryType` | string | 도형 종류입니다. 도형이 여러 개면 GeometryCollection입니다. | Geometry type. GeometryCollection if there are multiple geometries. |
| `data.featureCount` | integer | 계산한 도형 수입니다. | Number of geometries calculated. |
| `data.area.m2` | number | 면적(m²)입니다. | Area (m²). |
| `data.area.pyeong` | number | 면적(평)입니다. | Area (pyeong). |
| `data.area.km2` | number | 면적(km²)입니다. | Area (km²). |
| `data.perimeterM` | number | 둘레(m)입니다. | Perimeter (m). |
| `data.centroid` | object | 면적 중심 좌표(x 경도, y 위도)입니다. 면이 없으면 null입니다. | Area centroid coordinates (x longitude, y latitude). null if there is no polygon. |
| `data.bbox[]` | array | 경계 상자 [최소 경도, 최소 위도, 최대 경도, 최대 위도]입니다. 면이 없으면 null입니다. | Bounding box [min longitude, min latitude, max longitude, max latitude]. null if there is no polygon. |
| `data.vertexCount` | integer | 원본 정점 수입니다. | Number of original vertices. |
| `data.simplifiedVertexCount` | integer | 단순화 뒤 정점 수입니다. | Number of vertices after simplification. |
| `data.simplifyToleranceM` | number | 적용한 단순화 오차(m)입니다. 단순화하지 않았으면 null입니다. | Simplification tolerance (m) applied. null if not simplified. |
| `data.contained` | boolean | 확인할 점이 도형 안에 있으면 true입니다. 점을 보내지 않으면 필드가 없습니다. | true if the point to check is inside the geometry. The field is absent if no point was sent. |
| `data.checkPoint` | object | 포함 여부를 확인한 점입니다. 점을 보내지 않으면 필드가 없습니다. | The point checked for containment. The field is absent if no point was sent. |
| `data.geometry` | object | 단순화한 도형(GeometryCollection)입니다. includeGeometry=false면 없습니다. | Simplified geometry (GeometryCollection). Absent if includeGeometry=false. |
| `data.autoSimplified` | boolean | simplify로 단순화했으면 true입니다. includeGeometry=false면 없습니다. | true if simplified with simplify. Absent if includeGeometry=false. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 행정구역 경계·면적 분석 / District boundary and area analysis

- **하는 일 / Purpose**: 행정구역 경계·면적 분석 / District boundary and area analysis. REST `POST /rest/geo_district_boundary`, 20P / 20 P.
- **필수 입력 / Required input**: `query`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 행정구역 이름 또는 코드 (예: 강남구, 11680) | Administrative district name or code (e.g., 강남구, 11680) |
| `level` | string | 선택 / Optional | 행정구역 단계. 생략하면 이름으로 추정합니다. (L1, L2, L3, L4) | Administrative district level. If omitted, inferred from the name. (L1, L2, L3, L4) |
| `simplify` | number | 선택 / Optional | 단순화 허용 오차(m) | Simplification tolerance (m) |
| `includeGeometry` | boolean | 선택 / Optional | 단순화한 경계 포함 여부 (기본 true) | Whether to include the simplified boundary (default true) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "district": {
      "code": "11680",
      "name": "서울특별시 강남구",
      "level": "L2",
      "center": {
        "x": 127.0474864,
        "y": 37.51756978,
        "crs": "EPSG:4326"
      }
    },
    "area": {
      "m2": 39670000,
      "km2": 39.67,
      "pyeong": 12000175.5
    },
    "perimeterM": 41250.5,
    "centroid": {
      "x": 127.0482,
      "y": 37.5169
    },
    "bbox": [
      127.0085,
      37.4561
    ],
    "vertexCount": 1512,
    "simplifiedVertexCount": 420,
    "simplifyToleranceM": 20,
    "autoSimplified": false
  },
  "api": {
    "cost": 20,
    "success": true,
    "ms": 180
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.district.code` | string | 행정구역 코드입니다. 찾지 못하면 빈 문자열입니다. | Administrative district code. Empty string if not found. |
| `data.district.name` | string | 행정구역 이름입니다. 찾지 못하면 입력한 검색어입니다. | Administrative district name. The input search term if not found. |
| `data.district.level` | string | 찾은 단계(L1~L4)입니다. 찾지 못하면 빈 문자열입니다. | Level found (L1~L4). Empty string if not found. |
| `data.district.center` | object | 행정구역 대표 지점 좌표입니다. 찾지 못하면 null입니다. | Coordinates of the district's representative point. null if not found. |
| `data.area.m2` | number | 면적(m²)입니다. 찾지 못하면 null입니다. | Area (m²). null if not found. |
| `data.area.km2` | number | 면적(km², 소수 4자리)입니다. | Area (km², 4 decimal places). |
| `data.area.pyeong` | number | 면적(평, 소수 1자리)입니다. | Area (pyeong, 1 decimal place). |
| `data.perimeterM` | number | 경계 둘레(m)입니다. | Boundary perimeter (m). |
| `data.centroid.x` | number | 면적 중심 경도입니다. | Longitude of the area centroid. |
| `data.centroid.y` | number | 면적 중심 위도입니다. | Latitude of the area centroid. |
| `data.bbox[]` | array | 경계 상자 [최소 경도, 최소 위도, 최대 경도, 최대 위도]입니다. | Bounding box [min longitude, min latitude, max longitude, max latitude]. |
| `data.vertexCount` | integer | 원본 정점 수입니다. | Number of original vertices. |
| `data.simplifiedVertexCount` | integer | 단순화 뒤 정점 수입니다. | Number of vertices after simplification. |
| `data.simplifyToleranceM` | number | 적용한 단순화 오차(m)입니다. 단순화하지 않았으면 null입니다. | Simplification tolerance (m) applied. null if not simplified. |
| `data.autoSimplified` | boolean | 정점이 많아 자동으로 단순화했으면 true입니다. | true if automatically simplified because of many vertices. |
| `data.geometry` | object | 경계 GeoJSON(GeometryCollection)입니다. includeGeometry=false면 없습니다. | Boundary GeoJSON (GeometryCollection). Absent if includeGeometry=false. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |


