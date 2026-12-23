# 법원경매 분석(주소 역조회·예상 낙찰가·권리 요약) (Korean court auction analysis)

**주소로 경매 물건을 찾고 예상 낙찰가·시세 비교·권리관계 요약·지역 통계·종합 보고서를 만드는 API.**

**Find auction items by address, estimate winning bids, compare market prices, summarize rights, get regional stats and a full report.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 경매 주소 역조회 | `court_auction_address` | Find Korean court auction items by address. 주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 주소만으로 사건·물건·매각기일·감정가·최저가를 확인합니다. 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다. |
| 경매 예상 낙찰가 | `court_auction_estimate` | Estimate the likely winning bid range from appraisal price, failed count and comparable court auction sales. 감정가·최저가·유찰 횟수가 같은 용도·지역의 과거 매각 표본으로 예상 낙찰가 범위와 낙찰 확률을 계산합니다. 표본이 10건 미만이면 값을 만들지 않고 무과금 오류로 응답합니다. |
| 경매 지역·용도 통계 | `court_auction_stats` | Aggregate Korean court auction sale rate, failed rate and bid ratio by region, property kind and period. 기간·지역·용도별 매각 건수·유찰 건수·낙찰률·낙찰가율·평균 유찰 횟수를 집계합니다. 매각·유찰 결과가 있는 물건만 표본으로 씁니다. |
| 경매 시세 비교 | `court_auction_market` | Compare a court auction appraisal and minimum price with recent real transaction medians in the same district and property type. 같은 시군구·유형의 최근 실거래 중위 금액과 감정가·최저가를 비교합니다. 경매 색인에 면적이 없어 총 거래금액 기준이며 면적 보정은 하지 않습니다. |
| 경매 권리관계 요약 | `court_auction_rights` | Summarize Korean court auction distribution claims, interested persons, related cases and risk signals. 배당요구·이해관계인·관련사건·기일을 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다. |
| 경매 종합 보고서 | `court_auction_report` | One court auction report combining estimated winning bid, regional stats, market comparison and rights summary. 한 물건의 예상 낙찰가·지역 통계·시세 비교·권리관계 요약을 한 번의 호출로 묶습니다. 느린 항목이 제한 시간을 넘기면 partial=true 와 source_status 로 실패 사유를 알려 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 경매 주소 역조회 / Court auction lookup by address

- **하는 일 / Purpose**: 경매 주소 역조회 / Court auction lookup by address. REST `POST /rest/court_auction_address`, 30P / 30 P.
- **필수 입력 / Required input**: `address`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction_estimate \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"court":"sample-court","case_no":"sample-case_no"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 필수 / Required | 지번 또는 도로명 주소 (예: 서울특별시 강서구 등촌동 123-4) | Lot-number or road-name address (e.g. a Seoul address) |
| `status` | string | 선택 / Optional | live 입찰 예정(기본), all 목록에서 사라진 물건 포함 (live/all) | live = upcoming bids (default), all = include items no longer listed (live/all) |
| `limit` | integer | 선택 / Optional | 후보 건수 (기본 20, 최대 50) | Number of candidates (default 20, max 50) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "query": "서울특별시 강서구 등촌동 123-4",
    "match_type": "partial",
    "match_reason": "lot_partial",
    "total": 1,
    "matches": [
      {
        "match_score": 80,
        "match_reason": "lot_partial",
        "caseNo": "2025타경12345",
        "court": "서울남부지방법원",
        "courtCode": "B000230",
        "itemNo": 1,
        "address": "서울특별시 강서구 등촌동 123-4",
        "propertyKind": "아파트",
        "appraisedPrice": 450000000,
        "minimumPrice": 288000000,
        "failedCount": 2,
        "saleDate": "2026-12-22",
        "status": "bidding"
      }
    ],
    "guidance": "비슷한 물건입니다. match_score와 소재지·사건번호를 확인해 주세요.",
    "synced_at": "2026-12-12T01:10:00.000Z"
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 180,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.match_type` | string | exact 정확 일치, partial 일부 일치, none 후보 없음 | exact = exact match, partial = partial match, none = no candidates |
| `data.match_reason` | string | 최고 후보의 일치 근거입니다. lot_exact, lot_partial, road_exact, road_match, lotno, tokens 중 하나 | Why the top candidate matched: one of lot_exact, lot_partial, road_exact, road_match, lotno, tokens |
| `data.guidance` | string | 부분 일치·후보 없음일 때 다음에 확인할 내용 | What to check next when the match is partial or there is no candidate |
| `data.total` | integer | 일치 점수가 있는 후보 전체 수 | Total number of candidates that have a match score |
| `data.matches[]` | array | match_score·match_reason과 물건 요약. 물건 필드는 법원 경매 목록 검색과 같습니다 | match_score, match_reason and an item summary. Item fields are the same as in court auction search |
| `data.synced_at` | string | 색인을 마지막으로 갱신한 시각 | When the index was last refreshed |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이번 요청에 차감된 포인트입니다. 오류면 0입니다. | Points deducted for this request. 0 on error. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |

### 경매 예상 낙찰가 / Court auction estimated winning bid

- **하는 일 / Purpose**: 경매 예상 낙찰가 / Court auction estimated winning bid. REST `POST /rest/court_auction_estimate`, 80P / 80 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction_stats \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"sido":"sample-sido","sigungu":"sample-sigungu"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `court` | string | 선택 / Optional | 법원 이름(앞부분 가능) 또는 법원 코드 | Court name (a prefix is enough) or court code |
| `case_no` | string | 선택 / Optional | 사건번호 (예: 2024타경12345) | Case number (e.g. 2024타경12345) |
| `item_no` | integer | 선택 / Optional | 물건 번호. 생략하면 첫 물건 | Item number. The first item if omitted |
| `address` | string | 선택 / Optional | 주소로 찾을 때. court·case_no 대신 사용 | When searching by address. Use instead of court and case_no |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "item": {
      "caseNo": "2025타경12345",
      "court": "서울남부지방법원",
      "itemNo": 1,
      "propertyKind": "아파트",
      "appraisedPrice": 450000000,
      "minimumPrice": 288000000,
      "failedCount": 2,
      "saleDate": "2026-12-22"
    },
    "estimate": {
      "low": 300096000,
      "mid": 311904000,
      "high": 330912000,
      "currency": "KRW",
      "method": "minimum",
      "basis": "최저매각가격 × 같은 조건 매각의 최저가 대비 낙찰가율 사분위",
      "minimum_price": 288000000
    },
    "confidence": "medium",
    "basis": {
      "segment": "용도·시군구·유찰구간",
      "lookback_days": 365,
      "sample_count": 46,
      "sold_count": 46,
      "failed_count": 31,
      "win_probability_pct": 59.7,
      "bid_ratio": {
        "sample_count": 46,
        "avg_pct": 69.8,
        "median_pct": 68.4,
        "p25_pct": 63.6,
        "p75_pct": 75.8
      },
      "minimum_ratio": {
        "sample_count": 46,
        "avg_pct": 109.6,
        "median_pct": 108.3,
        "p25_pct": 104.2,
        "p75_pct": 114.9
      }
    },
    "comparables": [
      {
        "sale_date": "2026-11-18",
        "sale_price": 318000000,
        "appraised_price": 450000000,
        "bid_ratio_pct": 70.7,
        "minimum_ratio_pct": 110.4,
        "failed_count": 2,
        "property_kind": "아파트",
        "sigungu": "강서구"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 80,
    "ms": 180,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.item` | object | 감정가·최저가·유찰 횟수·매각기일 등 물건 요약 | Item summary: appraised value, minimum bid, failed-bid count, sale date, etc. |
| `data.estimate` | object | low·mid·high 예상 낙찰가(원). 최저매각가격 아래로 내려가지 않게 보정 | low, mid and high estimated winning bids (KRW), adjusted so they never fall below the minimum sale price |
| `data.estimate.method` | string | minimum(최저가 × 최저가 대비 낙찰가율) / appraised(감정가 × 감정가 대비 낙찰가율) | minimum (minimum price x bid ratio to minimum price) / appraised (appraised value x bid ratio to appraised value) |
| `data.basis` | object | 표본 수·낙찰률·낙찰가율 사분위(bid_ratio 감정가 대비, minimum_ratio 최저가 대비)·신뢰도 | Sample count, sale rate, bid ratio quartiles (bid_ratio against the appraised value, minimum_ratio against the minimum price) and confidence |
| `data.comparables[]` | array | 최근 매각 표본 5건(주소 제외) | Five recent sale samples (addresses excluded) |
| `data.confidence` | string | high(100건 이상), medium(30건 이상), low | high (100+ samples), medium (30+ samples), low |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이번 요청에 차감된 포인트입니다. 오류면 0입니다. | Points deducted for this request. 0 on error. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |

### 경매 지역·용도 통계 / Court auction statistics by region and use

- **하는 일 / Purpose**: 경매 지역·용도 통계 / Court auction statistics by region and use. REST `POST /rest/court_auction_stats`, 50P / 50 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction_market \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"court":"sample-court","case_no":"sample-case_no"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `sido` | string | 선택 / Optional | 시도 (예: 서울특별시, 서울, 경기도) | Province or metropolitan city (e.g. Seoul, Gyeonggi-do) |
| `sigungu` | string | 선택 / Optional | 시군구 (예: 강남구, 평택시) | City, county or district (e.g. Gangnam-gu, Pyeongtaek-si) |
| `kind` | string | 선택 / Optional | 용도: 아파트·오피스텔·다세대·전답·임야·상가 등 | Property use: apartment, officetel, multi-household, farmland, forest, shop, etc. |
| `period` | integer | 선택 / Optional | 최근 며칠 (기본 30, 7~365) | Recent days (default 30, 7 to 365) |
| `limit` | integer | 선택 / Optional | 용도별 그룹 수 (기본 10, 최대 20) | Number of use groups (default 10, max 20) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "filter": {
      "sido": "서울특별시",
      "sigungu": null,
      "kind": "아파트",
      "period_days": 90
    },
    "summary": {
      "sample_count": 412,
      "sold_count": 246,
      "failed_count": 166,
      "sale_rate_pct": 59.7,
      "avg_failed_count": 2.1,
      "bid_ratio": {
        "sample_count": 246,
        "avg_pct": 74,
        "median_pct": 73.2,
        "p25_pct": 66.8,
        "p75_pct": 81.4
      }
    },
    "by_kind": [
      {
        "kind": "아파트",
        "sample_count": 412,
        "sold_count": 246,
        "failed_count": 166,
        "sale_rate_pct": 59.7,
        "avg_failed_count": 2.1,
        "bid_ratio": {
          "sample_count": 246,
          "avg_pct": 74,
          "median_pct": 73.2,
          "p25_pct": 66.8,
          "p75_pct": 81.4
        }
      }
    ],
    "coverage": {
      "rows_read": 412,
      "max_rows": 20000,
      "note": null
    },
    "synced_at": "2026-12-12T01:10:00.000Z"
  },
  "api": {
    "success": true,
    "cost": 50,
    "ms": 180,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary` | object | 표본 수·매각·유찰·낙찰률·평균 유찰 횟수·낙찰가율 사분위 | Sample size, sold, failed, winning rate, average failed-bid count and winning-price ratio quartiles |
| `data.by_kind[]` | array | 용도별 집계(표본 3건 이상) | Aggregates by use (3 or more samples) |
| `data.coverage` | object | 읽은 행 수와 2만 건 상한 안내 | Number of rows read and a note about the 20,000-row limit |
| `data.stale` | boolean | 색인이 36시간 넘게 갱신되지 않았거나 일부만 갱신됐을 때 true | true when the index has not been refreshed for over 36 hours or only partly refreshed |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이번 요청에 차감된 포인트입니다. 오류면 0입니다. | Points deducted for this request. 0 on error. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |

### 경매 시세 비교 / Court auction vs. market price comparison

- **하는 일 / Purpose**: 경매 시세 비교 / Court auction vs. market price comparison. REST `POST /rest/court_auction_market`, 120P / 120 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction_rights \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"court":"sample-court","case_no":"sample-case_no"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `court` | string | 선택 / Optional | 법원 이름 또는 법원 코드 | Court name or court code |
| `case_no` | string | 선택 / Optional | 사건번호 | Case number |
| `item_no` | integer | 선택 / Optional | 물건 번호 | Item number |
| `address` | string | 선택 / Optional | 주소로 찾을 때 | When searching by address |
| `lawd_cd` | string | 선택 / Optional | 법정동코드 앞 5자리. 생략하면 주소로 찾습니다 | First 5 digits of the legal-district code. If omitted, the address is used |
| `property_type` | string | 선택 / Optional | 실거래 유형 (기본 용도에서 추정) (apt/rh/sh/offi) | Transaction type (inferred from use by default) (apt/rh/sh/offi) |
| `deal_ymd` | string | 선택 / Optional | 계약년월 YYYYMM. 생략하면 지난달 | Contract month YYYYMM. Last month if omitted |
| `months` | integer | 선택 / Optional | 조회 개월 수 (기본 1, 최대 3) | Number of months (default 1, max 3) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "item": {
      "caseNo": "2025타경12345",
      "court": "서울남부지방법원",
      "itemNo": 1,
      "propertyKind": "아파트",
      "appraisedPrice": 450000000,
      "minimumPrice": 288000000
    },
    "market": {
      "available": true,
      "lawd_cd": "11500",
      "lawd_source": "input",
      "deal_ymd": "202611",
      "months": 1,
      "property_type": "apt",
      "comparison_basis": "시군구·유형 총 거래금액 중위값(면적 보정 없음)",
      "area_adjusted": false,
      "sample_count": 1240,
      "median_amount": 520000000,
      "median_price_per_sqm": 8120000,
      "median_area": 59.8,
      "appraisal_vs_market_pct": 86.5,
      "minimum_vs_market_pct": 55.4,
      "monthly": [
        {
          "deal_ymd": "202611",
          "sample_count": 1240,
          "median_amount": 520000000,
          "median_price_per_sqm": 8120000,
          "median_area": 59.8
        }
      ],
      "signal": "near_market",
      "note": null
    }
  },
  "api": {
    "success": true,
    "cost": 120,
    "ms": 180,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.market.available` | boolean | 실거래 비교가 가능한지 | Whether a real-transaction comparison is possible |
| `data.market.median_amount` | integer | 같은 시군구·유형 총 거래금액 중위값(원). months>1이면 월별 중위값의 표본 가중 평균 | Median total transaction amount (KRW) for the same district and type. For months>1, the sample-weighted average of monthly medians |
| `data.market.appraisal_vs_market_pct` | number | 감정가 ÷ 중위 거래금액 × 100 | Appraised value ÷ median transaction amount × 100 |
| `data.market.signal` | string | below_market·near_market·above_market | below_market, near_market, above_market |
| `data.market.monthly` | array | 계약월별 표본 수·중위 금액·㎡당 중위가·중위 면적 | Per contract month: sample size, median amount, median price per ㎡ and median area |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이번 요청에 차감된 포인트입니다. 오류면 0입니다. | Points deducted for this request. 0 on error. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |

### 경매 권리관계 요약 / Court auction rights summary

- **하는 일 / Purpose**: 경매 권리관계 요약 / Court auction rights summary. REST `POST /rest/court_auction_rights`, 150P / 150 P.
- **필수 입력 / Required input**: `court`, `case_no`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction_report \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"court":"sample-court","case_no":"sample-case_no"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `court` | string | 필수 / Required | 법원 이름(앞부분 가능) 또는 법원 코드 | Court name (a prefix is enough) or court code |
| `case_no` | string | 필수 / Required | 사건번호 (예: 2024타경12345) | Case number (e.g. 2024타경12345) |
| `item_no` | integer | 선택 / Optional | 물건 번호. 생략하면 첫 물건 | Item number. The first item if omitted |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "case": {
      "court": "서울남부지방법원",
      "case_no": "2025타경12345",
      "status": "진행",
      "claim_amount": 180000000,
      "claim_deadline": "2026-11-30"
    },
    "item": {
      "item_no": 1,
      "property_kind": "아파트",
      "address": "서울특별시 강서구",
      "appraised_price": 450000000,
      "minimum_price": 288000000,
      "failed_count": 2,
      "sale_date": "2026-12-22",
      "days_to_sale": 10
    },
    "rights": {
      "scope": "case_summary_only",
      "distribution_count": 3,
      "related_case_count": 1,
      "date_count": 2,
      "involved_person_count": 8,
      "co_owner_count": 1,
      "creditor_count": 4,
      "roles": [
        {
          "role": "채권자",
          "count": 4
        },
        {
          "role": "공유자",
          "count": 1
        }
      ]
    },
    "risk_flags": [
      {
        "code": "co_owner",
        "label": "공유자·지분 이해관계인이 있습니다.",
        "severity": "high"
      },
      {
        "code": "sale_soon",
        "label": "매각기일이 14일 이내입니다.",
        "severity": "high"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 150,
    "ms": 180,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.case` | object | 사건 기본정보·청구금액·배당요구 종기 | Case basics, claim amount and the deadline for requesting distribution |
| `data.item` | object | 선택 물건의 감정가·최저가·유찰 횟수·매각기일 | Appraised value, minimum bid, failed-bid count and sale date of the selected item |
| `data.rights` | object | 배당요구·이해관계인·관련사건 건수와 역할별 요약 | Counts of distribution requests, interested parties and related cases, with a summary by role |
| `data.risk_flags[]` | array | 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일 등 위험 신호 | Risk signals such as co-owners and shares, distribution requests, 3+ failed bids and imminent sale dates |
| `data.limitations[]` | array | 개인정보·원문 확인 관련 안내 | Notes on personal information and checking the original documents |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이번 요청에 차감된 포인트입니다. 오류면 0입니다. | Points deducted for this request. 0 on error. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |

### 경매 종합 보고서 / Court auction full report

- **하는 일 / Purpose**: 경매 종합 보고서 / Court auction full report. REST `POST /rest/court_auction_report`, 300P / 300 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `court` | string | 선택 / Optional | 법원 이름 또는 법원 코드 | Court name or court code |
| `case_no` | string | 선택 / Optional | 사건번호 | Case number |
| `item_no` | integer | 선택 / Optional | 물건 번호 | Item number |
| `address` | string | 선택 / Optional | 주소로 찾을 때 | When searching by address |
| `lawd_cd` | string | 선택 / Optional | 법정동코드 앞 5자리 | First 5 digits of the legal-district code |
| `include` | array | 선택 / Optional | 포함할 항목: estimate, stats, market, rights (기본 전부) | Sections to include: estimate, stats, market, rights (all by default) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "item": {
      "caseNo": "2025타경12345",
      "court": "서울남부지방법원",
      "itemNo": 1,
      "propertyKind": "아파트",
      "appraisedPrice": 450000000,
      "minimumPrice": 288000000
    },
    "report": {
      "generated_at": "2026-12-12T03:00:00.000Z",
      "sections": {
        "estimate": {
          "estimate": {
            "low": 286000000,
            "mid": 312000000,
            "high": 341000000
          }
        },
        "stats": {
          "summary": {
            "sample_count": 412,
            "sale_rate_pct": 59.7
          }
        }
      },
      "source_status": {
        "estimate": {
          "ok": true
        },
        "stats": {
          "ok": true
        },
        "market": {
          "ok": true
        },
        "rights": {
          "ok": false,
          "error": "TIMEOUT"
        }
      },
      "partial": true,
      "included": [
        "estimate",
        "stats"
      ]
    }
  },
  "api": {
    "success": true,
    "cost": 300,
    "ms": 180,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.report.sections` | object | 항목별 결과(estimate·stats·market·rights) | Result per section (estimate, stats, market, rights) |
| `data.report.source_status` | object | 항목별 성공·실패와 사유 | Success or failure per section, with reasons |
| `data.report.partial` | boolean | 일부 항목이 실패했으면 true | true if some sections failed |
| `data.report.included` | array | 이번 보고서에 포함한 항목 | Sections included in this report |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이번 요청에 차감된 포인트입니다. 오류면 0입니다. | Points deducted for this request. 0 on error. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |


