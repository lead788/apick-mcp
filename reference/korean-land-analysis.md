# 토지 종합 분석·입지 분석 (Korean land analysis and site analysis)

**지번이나 주소로 토지 정보와 필지 입지를 종합 분석하는 API.**

**Analyze Korean land parcels and site conditions from a lot number or address.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 토지 종합 분석 | `land_info` | Analyze a Korean parcel: characteristics, land-use plan, official land price history with change rates and CAGR, regulation conflicts. 필지의 지목·면적·용도지역·공시지가 이력·토지이동이력을 모아 공시지가 변동률·연평균 변동률·추세·규제 저촉을 분석합니다. pnu(19자리) 또는 addr |
| 주소·필지 입지 분석 | `geocode` | Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative codes, official land price per square meter and coordinate. 주소를 필지로 확정하고 PNU를 행정구역·지번 구조로 분해해 법정동·지역코드·공시지가 단가·좌표·주소 정규화 여부를 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 토지 종합 분석 / Comprehensive land analysis

- **하는 일 / Purpose**: 토지 종합 분석 / Comprehensive land analysis. REST `POST /rest/land_info`, 50P / 50 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/geocode \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address","pnu":"sample-pnu"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `pnu` | string | 선택 / Optional | 필지고유번호 (19자리) | Parcel unique number (19 digits) |
| `address` | string | 선택 / Optional | 지번 또는 도로명 주소 (pnu 가 없을 때 사용) | Lot number or road name address (used when pnu is not provided) |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (parcel, road, auto) | Address type (default auto) (parcel, road, auto) |
| `year` | string | 선택 / Optional | 토지특성·공시지가 기준연도 (기본 전년도) | Base year for land characteristics and officially assessed land price (default: previous year) |
| `priceYears` | integer | 선택 / Optional | 공시지가 이력 연수 (1~5, 기본 3) | Years of officially assessed land price history (1 to 5, default 3) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "PNU": "1168010100100120000",
    "소재지": "서울특별시 강남구 역삼동 12",
    "지번": "12",
    "법정동코드": "1168010100",
    "지역코드": "11680",
    "좌표": {
      "x": 127.036,
      "y": 37.5
    },
    "기준연도": "2024",
    "필지": {
      "PNU": "1168010100100120000",
      "법정동코드": "1168010100",
      "법정동": "서울특별시 강남구 역삼동",
      "지번": "12",
      "지목": "대",
      "면적": 330.5,
      "필지구분": "토지대장"
    },
    "토지특성": {
      "지목": "대",
      "면적": 330.5,
      "용도지역_1": "일반상업지역",
      "용도지역_2": "",
      "토지이용상황": "상업용",
      "지형고저": "평지",
      "지형형상": "가로장방",
      "도로접면": "광대로한면",
      "기준일자": "2024-07-31"
    },
    "공시지가": [
      {
        "기준연도": "2024",
        "기준일자": "2024-05-31",
        "단위면적당가격": 52000000
      },
      {
        "기준연도": "2023",
        "기준일자": "2023-05-31",
        "단위면적당가격": 50100000
      }
    ],
    "토지이용계획": [
      {
        "용도지역지구구역": "일반상업지역",
        "저촉여부": "포함",
        "근거법령": "일반상업지역",
        "기준일자": "2024-08-01"
      }
    ],
    "토지이동이력": [
      {
        "이동일자": "1988-04-12",
        "이동사유": "분할",
        "기준일자": "2024-08-01"
      }
    ]
  },
  "api": {
    "cost": 50,
    "success": true,
    "ms": 5200
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.PNU` | string | 확정된 필지고유번호 19자리입니다. | Confirmed 19-digit parcel ID. |
| `data.소재지` | string | 주소로 조회했을 때 확정된 주소입니다. pnu로 조회하면 빈 문자열입니다. | Confirmed address when queried by address. Empty string when queried by pnu. |
| `data.지번` | string | 주소로 조회했을 때의 지번 표기입니다. pnu로 조회하면 빈 문자열입니다. | Lot-number notation when queried by address. Empty string when queried by pnu. |
| `data.법정동코드` | string | 법정동코드 10자리입니다. | 10-digit legal-dong code. |
| `data.지역코드` | string | 시군구 단위 지역코드 5자리입니다. 실거래가 조회 등에 그대로 씁니다. pnu로 조회하면 빈 문자열일 수 있습니다. | 5-digit district-level region code. Use it as-is for actual transaction price lookups and similar. May be an empty string when queried by pnu. |
| `data.좌표` | object | 경위도 좌표(x 경도, y 위도)입니다. pnu로 조회하면 null입니다. | Latitude/longitude coordinates (x longitude, y latitude). null when queried by pnu. |
| `data.기준연도` | string | 실제로 적용된 기준연도입니다. | Base year actually applied. |
| `data.필지` | object | 필지 기본정보입니다. 가져오지 못하면 null입니다. | Basic parcel info. null if it could not be retrieved. |
| `data.필지.지목` | string | 지목 이름입니다. 예: 대, 전, 임야 | Land category name. e.g. 대, 전, 임야 |
| `data.필지.면적` | number | 토지 면적(㎡)입니다. 값이 없으면 null입니다. | Land area (㎡). null if there is no value. |
| `data.필지.필지구분` | string | 대장 구분 표기입니다. 예: 토지대장, 임야대장 | Register type label. e.g. 토지대장, 임야대장 |
| `data.필지.법정동` | string | 법정동 이름입니다. | Legal-dong name. |
| `data.필지.지번` | string | 본번-부번 표기입니다. | Main lot number-sub lot number notation. |
| `data.토지특성` | object | 기준연도의 토지특성입니다. 가져오지 못하거나 그해 자료가 없으면 null입니다. | Land characteristics for the base year. null if unavailable or there is no data for that year. |
| `data.토지특성.용도지역_1` | string | 첫 번째 용도지역입니다. 예: 제2종일반주거지역 | First zoning district. e.g. 제2종일반주거지역 |
| `data.토지특성.용도지역_2` | string | 두 번째 용도지역입니다. 없으면 빈 문자열입니다. | Second zoning district. Empty string if none. |
| `data.토지특성.토지이용상황` | string | 실제 이용 상황입니다. 예: 상업용, 단독 | Actual land use. e.g. 상업용, 단독 |
| `data.토지특성.지형고저` | string | 지형의 높낮이입니다. 예: 평지 | Terrain elevation. e.g. 평지 |
| `data.토지특성.지형형상` | string | 필지 모양입니다. 예: 가로장방 | Parcel shape. e.g. 가로장방 |
| `data.토지특성.도로접면` | string | 도로에 닿은 형태입니다. 예: 광대로한면 | Road frontage type. e.g. 광대로한면 |
| `data.공시지가[]` | array | 연도별 개별공시지가입니다. 최근 연도부터 정렬하며, 자료가 없는 연도는 빠집니다. | Individual officially announced land price by year, sorted from the most recent year; years without data are omitted. |
| `data.공시지가[].기준연도` | string | 공시 기준연도입니다. | Announcement base year. |
| `data.공시지가[].단위면적당가격` | number | ㎡당 개별공시지가(원)입니다. 토지 전체 가격은 필지.면적을 곱해 구합니다. | Individual officially announced land price per ㎡ (KRW). Multiply by the parcel area to get the total land price. |
| `data.토지이용계획[]` | array | 필지에 걸린 용도지역·지구·구역 목록입니다. 없으면 빈 배열입니다. | List of zoning districts, zones, and areas applied to the parcel. Empty array if none. |

### 주소·필지 입지 분석 / Address and parcel location analysis

- **하는 일 / Purpose**: 주소·필지 입지 분석 / Address and parcel location analysis. REST `POST /rest/geocode`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 선택 / Optional | 지번 또는 도로명 주소 (예: 서울특별시 강남구 역삼동 808) | Lot number or road name address (e.g., 서울특별시 강남구 역삼동 808) |
| `pnu` | string | 선택 / Optional | PNU(19자리). 주면 좌표 조회 없이 바로 조회합니다. | PNU (19 digits). If provided, the lookup runs directly without a coordinate query. |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "pnu": "1168010100108080000",
    "jibun": "808 대",
    "address": "서울특별시 강남구 역삼동 808",
    "refinedAddress": "서울특별시 강남구 역삼동 808",
    "point": {
      "x": 127.0249287,
      "y": 37.5044445
    },
    "bjdongCode": "1168010100",
    "lawdCd": "11680",
    "jiga": 73680000,
    "gosiDate": "2021-11"
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 480
  }
}
```


