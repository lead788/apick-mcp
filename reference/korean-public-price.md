# 공시가격·기준시가 조회 (Korean official property price lookup)

**공시가격 추이와 상가·오피스텔 기준시가를 조회하는 API.**

**Korean official property price trends and commercial-property standard prices.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 공시가격 추이 분석 | `public_price` | Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU의 공시가격을 여러 연도로 모아 연도별 변동률·연평균 변동률(CAGR)·추세·최고/최저를 분석합니다. 응답은 summary·series·metrics·insights 이며 priceYears 로 조회 연수(1~5, 기본 3) |
| 상가·오피스텔 기준시가 | `std_price_commercial` | Look up the official standard price of a commercial building unit or officetel in Korea by address. 주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 공시가격 추이 분석 / Official price trend analysis

- **하는 일 / Purpose**: 공시가격 추이 분석 / Official price trend analysis. REST `POST /rest/public_price`, 30P / 30 P.
- **필수 입력 / Required input**: `pnu`, `stdrYear`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/std_price_commercial \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `pnu` | string | 필수 / Required | 필지고유번호 19자리 | 19-digit parcel unique number |
| `stdrYear` | string | 필수 / Required | 공시 기준연도(YYYY) | Official valuation base year (YYYY) |
| `priceType` | string | 선택 / Optional | 유형(apart 공동주택·indvdHouse 개별주택·indvdLand 개별공시지가, 기본 apart) | Type (apart apartment/collective housing, indvdHouse individual house, indvdLand individual official land price; default apart) |
| `dongNm` | string | 선택 / Optional | 공동주택 동(공동주택일 때 필수) | Building (dong) of the apartment/collective housing (required for apartment/collective housing) |
| `hoNm` | string | 선택 / Optional | 공동주택 호(공동주택일 때 필수) | Unit (ho) of the apartment/collective housing (required for apartment/collective housing) |
| `priceYears` | number | 선택 / Optional | 조회 연수(1~5, 기본 3) | Number of years to look up (1~5, default 3) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "pnu": "1168010600103160000",
      "price_type": "apart",
      "area_basis": "전용면적",
      "latest_year": 2025,
      "latest_price_total": 2063000000,
      "latest_price_per_sqm": 24434443,
      "latest_area_sqm": 84.43,
      "first_year": 2023,
      "years": 3,
      "total_change_pct": 30.08,
      "cagr_pct": 14.05,
      "trend": "상승"
    },
    "series": [
      {
        "year": 2023,
        "price_total": 1586000000,
        "area_sqm": 84.43,
        "price_per_sqm": 18784792,
        "change_pct": null
      },
      {
        "year": 2024,
        "price_total": 1826000000,
        "area_sqm": 84.43,
        "price_per_sqm": 21627384,
        "change_pct": 15.13
      }
    ],
    "metrics": {
      "min_price_per_sqm": 18784792,
      "max_price_per_sqm": 24434443,
      "range_pct": 30.08,
      "volatility_pct": 2.55,
      "up_years": 2,
      "down_years": 0
    },
    "insights": [
      "2025년 공시가격은 2,063,000,000원, ㎡당 24,434,443원입니다.",
      "2023년 대비 30.08% 변동했습니다."
    ]
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 640
  }
}
```

### 상가·오피스텔 기준시가 / Commercial and officetel standard price

- **하는 일 / Purpose**: 상가·오피스텔 기준시가 / Commercial and officetel standard price. REST `POST /rest/std_price_commercial`, 50P / 50 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 조건부 / Conditional | 지번 또는 도로명 주소입니다. 끝에 `101호`처럼 호실 번호를 붙여 보내면 그 호실만 조회합니다. `dong`·`ji`를 보내지 않으면 필수입니다. | Lot-number or road-name address. If a unit number such as `101호` is appended at the end, only that unit is looked up. Required if `dong` and `ji` are not sent. |
| `dong` | string | 조건부 / Conditional | 법정동코드 10자리입니다. `address` 대신 `ji`와 함께 직접 보냅니다. | 10-digit legal dong code. Send directly together with `ji` instead of `address`. |
| `ji` | string | 조건부 / Conditional | 번지입니다(예: `431`). `address` 대신 `dong`과 함께 직접 보냅니다. | Lot number (e.g., `431`). Send directly together with `dong` instead of `address`. |
| `ho` | string | 선택 / Optional | 지번의 호(부번지)입니다. 건물을 특정할 때 보냅니다. | Sub-lot number of the lot (ho). Send it to identify a specific building. |
| `unit_no` | string | 선택 / Optional | 호실 번호입니다(예: `101`). 보내면 해당 호실만 돌려줍니다. | Unit number (e.g., `101`). If sent, only that unit is returned. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "dong": "1123010600",
    "ji": "0431",
    "ho": "0005",
    "unit_no": "101",
    "address": "서울특별시 동대문구 장안동 431",
    "count": 1,
    "truncated": false,
    "items": [
      {
        "kind": "상가",
        "gosi_date": "2026-01-01",
        "address": "서울특별시 동대문구 장안동",
        "ji": "0431",
        "ho": "0005",
        "block_name": "예시건물",
        "build_name": "1(단일)",
        "floor_cd": "지상층",
        "floor_no": "1",
        "unit_no": "101",
        "price_per_m2": 2905000,
        "area": 28,
        "share_area": 7.66,
        "unit_std_price": 81340000
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 50,
    "ms": 2400,
    "pl_id": 1000001
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "dong": "1123010600",
    "ji": "0431",
    "ho": "",
    "unit_no": "",
    "address": "서울특별시 동대문구 장안동 431",
    "count": 0,
    "truncated": false,
    "items": []
  },
  "api": {
    "success": true,
    "cost": 50,
    "ms": 2100,
    "pl_id": 1000002
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.dong` | string | 법정동코드 10자리입니다. | 10-digit legal-dong code. |
| `data.ji` | string | 번지(4자리)입니다. | Lot number (4 digits). |
| `data.ho` | string | 조회에 쓴 지번의 호(부번지)입니다. 없으면 빈 값입니다. | Sub-lot (ho) of the lot number used in the lookup. Empty if none. |
| `data.unit_no` | string | 조회한 호실 번호입니다. 호실을 지정하지 않았으면 빈 값입니다. | Unit number queried. Empty if no unit was specified. |
| `data.address` | string | 주소로 조회했을 때 확정된 지번 주소입니다. 직접 입력 조회면 빈 값입니다. | Lot-number address confirmed when looking up by address. Empty for direct-input lookups. |
| `data.count` | integer | 돌려준 호실 수(items 길이)입니다. 고시된 건물이 없으면 0입니다. | Number of units returned (length of items). 0 if there is no notified building. |
| `data.truncated` | boolean | 결과가 최대 50건을 넘어 잘렸는지입니다. unit_no를 보내 건물·호실을 좁히세요. | Whether the result was truncated because it exceeded the maximum of 50. Send unit_no to narrow down the building and unit. |
| `data.items[]` | array | 호실별 기준시가 목록입니다. 없으면 빈 배열입니다. | List of standard values per unit. Empty array if none. |
| `data.items[].kind` | string | 종류입니다. 상가 또는 오피스텔입니다. | Type. 상가 or 오피스텔. |
| `data.items[].gosi_date` | string | 고시일자(YYYY-MM-DD)입니다. | Notice date (YYYY-MM-DD). |
| `data.items[].address` | string | 법정동 주소입니다. | Legal-dong address. |
| `data.items[].block_name` | string | 건물(블록) 이름입니다. | Building (block) name. |
| `data.items[].floor_cd` | string | 층 구분입니다. 예: 지상층, 지하층 | Floor category. Example: 지상층, 지하층 |
| `data.items[].floor_no` | string | 층 번호입니다. | Floor number. |
| `data.items[].unit_no` | string | 호실 번호입니다. | Unit number. |
| `data.items[].price_per_m2` | integer | ㎡당 고시가격(원)입니다. | Notified price per ㎡ (KRW). |
| `data.items[].area` | number | 전용면적(㎡)입니다. | Exclusive area (㎡). |
| `data.items[].share_area` | number | 공유면적(㎡)입니다. | Shared area (㎡). |
| `data.items[].unit_std_price` | integer | 호실 기준시가(원)입니다. 고시가격 × 전용면적입니다. | Standard value of the unit (KRW). Notified price × exclusive area. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |


