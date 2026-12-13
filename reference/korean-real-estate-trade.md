# 부동산 실거래가·전월세 시세 (Korean real estate trade and rent prices)

**부동산 매매 실거래가와 전월세 시장을 분석하는 API.**

**Korean real-estate transaction prices and rent market analysis.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 매매 시장 분석 | `rtms_trade` | Analyze Korean apartment sale transactions into per-complex and per-area price statistics, direct-deal and cancellation shares, and price outliers. 지역·월별 매매 실거래를 단지·면적대·가격대·층별로 집계해 ㎡당 중위가, 거래량, 직거래·해제 비중, 시세 이탈 거래를 분석합니다 |
| 전월세 시장 분석 | `rtms_rent` | Analyze Korean rent transactions into jeonse share, deposit and monthly-rent bands, annual-rent-to-deposit ratio, renewal share, and jeonse ratio against same-complex sale prices. 지역·월별 전월세 실거래를 집계해 전세 비중, 보증금·월세 분포, 보증금 |
| 부동산 실거래가 조회 | `land_rt_price` | Look up real estate transaction price records in Korea by region, property type, and year. 시/도·시/군/구, 부동산 유형, 년도를 지정해 부동산 실거래 이력을 조회합니다. addr1 값이 잘못되면 응답의 options 필드로 선택 가능한 지역 목록을 안내합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 매매 시장 분석 / Trade market analysis

- **하는 일 / Purpose**: 매매 시장 분석 / Trade market analysis. REST `POST /rest/rtms_trade`, 50P / 50 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/rtms_rent \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"lawdCd":"sample-lawdCd","dealYmd":"sample-dealYmd"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `lawdCd` | string | 선택 / Optional | 지역코드 5자리(법정동코드 앞 5자리)입니다. 숫자 외 문자는 지우고 읽으며, 숫자가 5자리가 아니면 조회 전에 실패합니다. 예: `11110` | 5-digit region code (first 5 digits of the legal dong code). Non-digit characters are removed when reading; if it is not 5 digits, it fails before the lookup. Example: `11110` |
| `dealYmd` | string | 선택 / Optional | 계약년월 `YYYYMM`입니다. `2026-07`처럼 보내도 숫자만 남겨 읽습니다. `200601`부터 이번 달까지 받습니다. 예: `202607` | Contract year-month `YYYYMM`. Even if sent as `2026-07`, only digits are kept. Accepts from `200601` through the current month. Example: `202607` |
| `propertyType` | string | 선택 / Optional | 부동산 유형입니다. 기본 `apt`(아파트)입니다. 아래 propertyType 허용값 표의 값을 씁니다(영문은 대소문자 구분 없음). | Property type. Default `apt` (apartment). Use the values in the propertyType allowed-values table below (English values are case-insensitive). |
| `pageNo` | integer | 선택 / Optional | 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. | Page number. Default `1`; values less than 1 or non-numeric are treated as 1. |
| `numOfRows` | integer | 선택 / Optional | 한 페이지에서 분석할 거래 수입니다. 기본 `10`, 최대 `1000`이며 1000을 넘으면 1000으로 맞춥니다. | Number of transactions to analyze per page. Default `10`, maximum `1000`; values above 1000 are capped to 1000. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "total": 4,
      "complex_count": 2,
      "median_amount": 962500000,
      "median_price_per_sqm": 13160249,
      "avg_price_per_sqm": 12052644,
      "direct_deal_share_pct": 25,
      "canceled_count": 1,
      "median_area": 85,
      "median_build_year": 2015
    },
    "distribution": {
      "by_complex": [
        {
          "name": "가나아파트",
          "count": 3,
          "share_pct": 75
        },
        {
          "name": "다라아파트",
          "count": 1,
          "share_pct": 25
        }
      ],
      "by_area_band": [
        {
          "band": "40~60㎡",
          "count": 1,
          "share_pct": 25
        },
        {
          "band": "60~85㎡",
          "count": 3,
          "share_pct": 75
        }
      ],
      "by_amount_band": [
        {
          "band": "5~7억",
          "count": 1,
          "share_pct": 25
        },
        {
          "band": "10~15억",
          "count": 2,
          "share_pct": 50
        }
      ],
      "by_floor": [
        {
          "band": "4~10층",
          "count": 2,
          "share_pct": 50
        }
      ]
    },
    "complexes": [
      {
        "name": "가나아파트",
        "count": 3,
        "median_amount": 1180000000,
        "median_price_per_sqm": 13887254,
        "median_area": 85
      },
      {
        "name": "다라아파트",
        "count": 1,
        "median_amount": 745000000,
        "median_price_per_sqm": 12433244,
        "median_area": 59.9
      }
    ],
    "anomalies": [
      {
        "reasons": [
          "직거래",
          "단지 중위가 대비 -45%"
        ],
        "complex": "가나아파트",
        "umd": "가나동",
        "area": 84.97,
        "floor": 3,
        "build_year": 2015,
        "amount": 650000000,
        "price_per_sqm": 7649759,
        "deal_type": "직거래",
        "canceled": false,
        "deal_at": "2026-7-19"
      }
    ],
    "insights": [
      "㎡당 중위가 1316만원입니다.",
      "직거래 비중이 25%입니다."
    ]
  },
  "api": {
    "cost": 50,
    "success": true,
    "ms": 460
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.total` | integer | 분석한 거래 수입니다. 해제된 거래도 포함합니다. | Number of transactions analyzed. Includes cancelled transactions. |
| `data.summary.complex_count` | integer | 서로 다른 단지(단독·다가구는 법정동) 수입니다. | Number of distinct complexes (legal-dong for detached and multi-unit houses). |
| `data.summary.median_amount` | number | 거래금액 중앙값(원)입니다. 거래가 없으면 null입니다. | Median transaction amount (KRW). null if there are no transactions. |
| `data.summary.median_price_per_sqm` | number | 전용면적 ㎡당 가격의 중앙값(원)입니다. ㎡당 가격 = 거래금액 ÷ 전용면적. 면적을 아는 거래가 없으면 null입니다. | Median price per ㎡ of exclusive area (KRW). Price per ㎡ = transaction amount ÷ exclusive area. null if no transaction has a known area. |
| `data.summary.avg_price_per_sqm` | number | ㎡당 가격의 평균(원)입니다. 고가·저가 거래에 끌리므로 중앙값과 함께 보세요. | Average price per ㎡ (KRW). It is pulled by high- and low-priced transactions, so read it together with the median. |
| `data.summary.direct_deal_share_pct` | number | 직거래 비중(%) = 직거래 건수 ÷ 전체 거래 × 100, 소수 첫째 자리까지 반올림합니다. 거래가 없으면 null입니다. | Direct-transaction share (%) = number of direct transactions ÷ total transactions × 100, rounded to one decimal place. null if there are no transactions. |
| `data.summary.canceled_count` | integer | 계약 해제로 신고된 거래 수입니다. | Number of transactions reported as cancelled contracts. |
| `data.summary.median_area` | number | 전용면적 중앙값(㎡, 소수 첫째 자리)입니다. | Median exclusive area (㎡, one decimal place). |
| `data.summary.median_build_year` | integer | 건축년도 중앙값입니다. 건축년도가 없으면 null입니다. | Median construction year. null if there is no construction year. |
| `data.distribution.by_complex[]` | array | 거래 수 상위 10개 단지입니다. 항목은 name·count·share_pct(전체 거래 대비 %, 소수 첫째 자리)입니다. | Top 10 complexes by number of transactions. Each item has name, count, and share_pct (% of all transactions, one decimal place). |
| `data.distribution.by_area_band[]` | array | 전용면적 구간별 분포입니다. 항목은 band·count·share_pct이며 40㎡ 미만·40~60㎡·60~85㎡·85~115㎡·115~150㎡는 0건이어도 모두 오고, 150㎡ 이상 거래가 있을 때만 150㎡ 이상이 붙습니다. 각 구간은 앞 값... | Distribution by exclusive-area band. Each item has band, count, and share_pct. 40㎡ 미만·40~60㎡·60~85㎡·85~115㎡·115~150㎡ are always returned even with 0 transactions, and 150㎡ 이상 is added only when there is a transaction of 150㎡ or more. Each band is inclusive of the first value and exclusive of the latter... |
| `data.distribution.by_amount_band[]` | array | 거래금액 구간별 분포입니다. 3억 미만·3~5억·5~7억·7~10억·10~15억·15~20억은 늘 오고, 20억 원 이상 거래가 있을 때만 20억 이상이 붙습니다. | Distribution by transaction amount band. 3억 미만·3~5억·5~7억·7~10억·10~15억·15~20억 are always returned, and 20억 이상 is added only when there is a transaction of 20억 KRW or more. |
| `data.distribution.by_floor[]` | array | 층 구간별 분포입니다. 구간은 지하·1~3층·4~10층·11~20층·21층 이상이고 항목은 band·count·share_pct입니다. 층 정보가 없는 유형은 모든 구간이 0건입니다. | Distribution by floor band. The bands are 지하·1~3층·4~10층·11~20층·21층 이상, and each item has band, count, and share_pct. For types without floor information, all bands are 0. |
| `data.complexes[]` | array | 거래 수가 많은 순서로 최대 20개 단지의 시세 요약입니다. | Market summary of up to 20 complexes, in descending order of transaction count. |
| `data.complexes[].name` | string | 단지명(단독·다가구는 법정동 이름)입니다. | Complex name (legal-dong name for detached and multi-unit houses). |
| `data.complexes[].count` | integer | 그 단지의 거래 수입니다. | Number of transactions for that complex. |
| `data.complexes[].median_amount` | number | 그 단지의 거래금액 중앙값(원)입니다. | Median transaction amount (KRW) for that complex. |
| `data.complexes[].median_price_per_sqm` | number | 그 단지의 ㎡당 가격 중앙값(원)입니다. | Median price per ㎡ (KRW) for that complex. |
| `data.complexes[].median_area` | number | 그 단지의 전용면적 중앙값(㎡)입니다. | Median exclusive area (㎡) for that complex. |
| `data.anomalies[]` | array | 확인이 필요한 거래를 최대 20건 담습니다. 해제 거래, 직거래, 같은 단지 ㎡당 중앙값에서 40% 이상 벗어난 거래가 대상입니다. | Up to 20 transactions that need review. Targets are cancelled transactions, direct transactions, and transactions that deviate 40% or more from the complex's median price per ㎡. |
| `data.anomalies[].reasons[]` | array | 판정 사유입니다. 해제·직거래·단지 중위가 대비 -45%처럼 옵니다(음수는 단지 시세보다 낮음). | Reason for the flag. Comes in forms such as 해제, 직거래, or 단지 중위가 대비 -45% (negative means lower than the complex's market price). |
| `data.anomalies[].complex` | string | 단지명(단독·다가구는 법정동 이름)입니다. | Complex name (legal-dong name for detached and multi-unit houses). |
| `data.anomalies[].umd` | string | 법정동(읍·면·동) 이름입니다. | Legal-dong (eup/myeon/dong) name. |
| `data.anomalies[].area` | number | 전용면적(㎡)입니다. 없으면 null입니다. | Exclusive area (㎡). null if none. |

### 전월세 시장 분석 / Jeonse and monthly rent market analysis

- **하는 일 / Purpose**: 전월세 시장 분석 / Jeonse and monthly rent market analysis. REST `POST /rest/rtms_rent`, 50P / 50 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/land_rt_price \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"addr1":"sample-addr1","addr2":"sample-addr2","type":"sample-type","year":"sample-year"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `lawdCd` | string | 선택 / Optional | 지역코드 5자리(법정동코드 앞 5자리)입니다. 숫자 외 문자는 지우고 읽으며, 숫자가 5자리가 아니면 조회 전에 실패합니다. 예: `11110` | 5-digit region code (first 5 digits of the legal dong code). Non-digit characters are removed when reading; if it is not 5 digits, it fails before the lookup. Example: `11110` |
| `dealYmd` | string | 선택 / Optional | 계약년월 `YYYYMM`입니다. `2026-07`처럼 보내도 숫자만 남겨 읽습니다. `200601`부터 이번 달까지 받습니다. 예: `202607` | Contract year-month `YYYYMM`. Even if sent as `2026-07`, only digits are kept. Accepts from `200601` through the current month. Example: `202607` |
| `propertyType` | string | 선택 / Optional | 부동산 유형입니다. 기본 `apt`(아파트)입니다. 아래 propertyType 허용값 표의 값을 씁니다(영문은 대소문자 구분 없음). | Property type. Default `apt` (apartment). Use the values in the propertyType allowed-values table below (English values are case-insensitive). |
| `includeTrade` | boolean | 선택 / Optional | 같은 단지의 매매가와 비교한 전세가율(`data.jeonse_ratio`)을 붙일지 정합니다. 기본 `true`입니다. `false`(또는 `0`)를 보내면 비교 없이 임대 분석만 돌려주며 요금은 같습니다. | Whether to attach the jeonse ratio (`data.jeonse_ratio`) compared with the sale price of the same complex. Default `true`. If `false` (or `0`) is sent, only the rental analysis is returned without comparison; the fee is the same. |
| `pageNo` | integer | 선택 / Optional | 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. | Page number. Default `1`; values less than 1 or non-numeric are treated as 1. |
| `numOfRows` | integer | 선택 / Optional | 한 페이지에서 분석할 계약 수입니다. 기본 `10`, 최대 `1000`이며 1000을 넘으면 1000으로 맞춥니다. | Number of contracts to analyze per page. Default `10`, maximum `1000`; values above 1000 are capped to 1000. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "total": 4,
      "complex_count": 2,
      "jeonse_count": 3,
      "jeonse_share_pct": 75,
      "median_deposit": 590000000,
      "median_monthly_rent": 0,
      "median_deposit_per_sqm": 6943627,
      "avg_annual_rent_to_deposit_pct": 2.85,
      "renewal_share_pct": 25,
      "median_jeonse_ratio_pct": 50.2
    },
    "distribution": {
      "by_complex": [
        {
          "name": "가나아파트",
          "count": 3,
          "share_pct": 75
        },
        {
          "name": "다라아파트",
          "count": 1,
          "share_pct": 25
        }
      ],
      "by_deposit_band": [
        {
          "band": "1~2억",
          "count": 1,
          "share_pct": 25
        },
        {
          "band": "5~7억",
          "count": 3,
          "share_pct": 75
        }
      ],
      "by_monthly_band": [
        {
          "band": "30만원 미만",
          "count": 3,
          "share_pct": 75
        },
        {
          "band": "80~120만원",
          "count": 1,
          "share_pct": 25
        }
      ],
      "by_contract_type": [
        {
          "name": "신규",
          "count": 2,
          "share_pct": 50
        },
        {
          "name": "갱신",
          "count": 1,
          "share_pct": 25
        }
      ]
    },
    "complexes": [
      {
        "name": "가나아파트",
        "count": 3,
        "median_amount": 600000000,
        "median_price_per_sqm": 7061316,
        "median_area": 85
      },
      {
        "name": "다라아파트",
        "count": 1,
        "median_amount": 100000000,
        "median_price_per_sqm": 1668892,
        "median_area": 59.9
      }
    ],
    "jeonse_ratio": {
      "matched_complex_count": 1,
      "median_jeonse_ratio_pct": 50.2,
      "complexes": [
        {
          "name": "가나아파트",
          "jeonse_median_deposit": 600000000,
          "sale_median_amount": 1195000000,
          "jeonse_ratio_pct": 50.2
        }
      ]
    },
    "insights": [
      "전세 거래 비중이 75%입니다.",
      "보증금 대비 연월세 비율 평균은 2.85%입니다."
    ]
  },
  "api": {
    "cost": 50,
    "success": true,
    "ms": 910
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.total` | integer | 분석한 전월세 계약 수입니다. | Number of lease contracts (jeonse and monthly rent) analyzed. |
| `data.summary.complex_count` | integer | 서로 다른 단지(단독·다가구는 법정동) 수입니다. | Number of distinct complexes (legal-dong for detached and multi-unit houses). |
| `data.summary.jeonse_count` | integer | 전세 계약 수입니다. 월세가 0이고 보증금이 있는 계약을 전세로 셉니다. | Number of jeonse contracts. Contracts with monthly rent of 0 and a deposit are counted as jeonse. |
| `data.summary.jeonse_share_pct` | number | 전세 비중(%) = 전세 계약 ÷ 전체 계약 × 100, 소수 첫째 자리까지 반올림합니다. 계약이 없으면 null입니다. | Jeonse share (%) = jeonse contracts ÷ total contracts × 100, rounded to one decimal place. null if there are no contracts. |
| `data.summary.median_deposit` | number | 보증금 중앙값(원)입니다. 전세와 월세 계약을 모두 포함합니다. | Median deposit (KRW). Includes both jeonse and monthly-rent contracts. |
| `data.summary.median_monthly_rent` | number | 월세 중앙값(원)입니다. 전세 계약은 월세 0으로 포함되므로 전세 비중이 절반을 넘으면 0이 됩니다. | Median monthly rent (KRW). Jeonse contracts are included with monthly rent 0, so it becomes 0 if the jeonse share exceeds half. |
| `data.summary.median_deposit_per_sqm` | number | 전용면적 ㎡당 보증금의 중앙값(원)입니다. 면적을 아는 계약이 없으면 null입니다. | Median deposit per ㎡ of exclusive area (KRW). null if no contract has a known area. |
| `data.summary.avg_annual_rent_to_deposit_pct` | number | 보증금 대비 연 월세 비율의 평균(%)입니다. 월세가 있는 계약마다 월세 × 12 ÷ 보증금 × 100을 구해 평균합니다. 전세 계약(월세 0)은 평균에서 뺍니다. 월세 계약이 없으면 null입니다. 법정 전환율이 아닌 비교용 지표이고, 소수 둘... | Average annual-rent-to-deposit ratio (%). For each contract with monthly rent, compute monthly rent × 12 ÷ deposit × 100 and average. Jeonse contracts (monthly rent 0) are excluded from the average. null if there are no monthly-rent contracts. It is a comparison indicator, not the legal conversion rate, and rounded to two decimal... |
| `data.summary.renewal_share_pct` | number | 갱신 계약 비중(%)입니다. 소수 첫째 자리까지 반올림하며 계약이 없으면 null입니다. | Share of renewal contracts (%). Rounded to one decimal place; null if there are no contracts. |
| `data.summary.median_jeonse_ratio_pct` | number | 단지별 전세가율의 중앙값(%)입니다. 전세가율을 계산한 단지가 있을 때만 이 필드가 옵니다. | Median of the per-complex jeonse-to-sale price ratio (%). This field is present only when at least one complex had the ratio calculated. |
| `data.distribution.by_complex[]` | array | 계약 수 상위 10개 단지입니다. 항목은 name·count·share_pct(전체 계약 대비 %, 소수 첫째 자리)입니다. | Top 10 complexes by number of contracts. Each item has name, count, and share_pct (% of all contracts, one decimal place). |
| `data.distribution.by_deposit_band[]` | array | 보증금 구간별 분포입니다. 항목은 band·count·share_pct이며 1억 미만·1~2억·2~3억·3~5억·5~7억은 0건이어도 모두 오고, 7억 원 이상 계약이 있을 때만 7억 이상이 붙습니다. 각 구간은 앞 값 이상, 뒤 값 미만입니다. | Distribution by deposit band. Each item has band, count, and share_pct. 1억 미만·1~2억·2~3억·3~5억·5~7억 are always returned even with 0 contracts, and 7억 이상 is added only when there is a contract of 7억 KRW or more. Each band is inclusive of the first value and exclusive of the latter. |
| `data.distribution.by_monthly_band[]` | array | 월세 구간별 분포입니다. 30만원 미만·30~50만원·50~80만원·80~120만원·120~200만원은 늘 오고, 200만 원 이상이 있을 때만 200만원 이상이 붙습니다. 전세 계약(월세 0)은 30만원 미만에 들어갑니다. | Distribution by monthly-rent band. 30만원 미만·30~50만원·50~80만원·80~120만원·120~200만원 are always returned, and 200만원 이상 is added only when one exists. Jeonse contracts (monthly rent 0) fall into 30만원 미만. |
| `data.distribution.by_contract_type[]` | array | 계약 구분별 분포 상위 5개입니다. name은 신규·갱신이며 구분이 없는 계약은 미상입니다. | Top 5 by contract type. name is 신규 or 갱신; contracts without a type are 미상. |
| `data.complexes[]` | array | 계약 수가 많은 순서로 최대 20개 단지의 보증금 시세 요약입니다. | Deposit market summary of up to 20 complexes, in descending order of contract count. |
| `data.complexes[].name` | string | 단지명(단독·다가구는 법정동 이름)입니다. | Complex name (legal-dong name for detached and multi-unit houses). |
| `data.complexes[].count` | integer | 그 단지의 전월세 계약 수입니다. | Number of lease contracts for that complex. |
| `data.complexes[].median_amount` | number | 그 단지의 보증금 중앙값(원)입니다. | Median deposit (KRW) for that complex. |
| `data.complexes[].median_price_per_sqm` | number | 그 단지의 ㎡당 보증금 중앙값(원)입니다. | Median deposit per ㎡ (KRW) for that complex. |
| `data.complexes[].median_area` | number | 그 단지의 전용면적 중앙값(㎡)입니다. | Median exclusive area (㎡) for that complex. |
| `data.jeonse_ratio` | object | 같은 단지의 매매가와 비교한 전세가율입니다. 매매 비교를 하지 못한 응답에는 이 필드가 없습니다. | Jeonse-to-sale price ratio compared with the sale price of the same complex. This field is absent from responses where the sale comparison could not be made. |
| `data.jeonse_ratio.matched_complex_count` | integer | 전세가율을 계산한 단지 수입니다. 전세 계약 3건 이상과 매매 거래 3건 이상이 함께 있는 단지만 셉니다. | Number of complexes for which the jeonse-to-sale price ratio was calculated. Counts only complexes that have both 3 or more jeonse contracts and 3 or more sale transactions. |
| `data.jeonse_ratio.median_jeonse_ratio_pct` | number | 단지별 전세가율의 중앙값(%)입니다. 계산한 단지가 없으면 null입니다. | Median of the per-complex jeonse-to-sale price ratio (%). null if no complex was calculated. |
| `data.jeonse_ratio.complexes[]` | array | 전세가율이 높은 순서로 최대 10개 단지입니다. | Up to 10 complexes in descending order of jeonse-to-sale price ratio. |

### 부동산 실거래가 조회 / Real estate transaction price lookup

- **하는 일 / Purpose**: 부동산 실거래가 조회 / Real estate transaction price lookup. REST `POST /rest/land_rt_price`, 50P / 50 P.
- **필수 입력 / Required input**: `addr1`, `addr2`, `type`, `year`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addr1` | string | 필수 / Required | 시·도 정식 명칭입니다. `서울특별시`, `부산광역시`, `대구광역시`, `인천광역시`, `광주광역시`, `대전광역시`, `울산광역시`, `세종특별자치시`, `경기도`, `충청북도`, `충청남도`, `전라남도`, `경상북도`, `경상남도`, `제주특별자치도`, `강원특별자치도`, `전북특별자치도` 중 하나입니다. 줄임말(`서울`)은 받지 않습니다. | Official name of the province/metropolitan city. One of `서울특별시`, `부산광역시`, `대구광역시`, `인천광역시`, `광주광역시`, `대전광역시`, `울산광역시`, `세종특별자치시`, `경기도`, `충청북도`, `충청남도`, `전라남도`, `경상북도`, `경상남도`, `제주특별자치도`, `강원특별자치도`, `전북특별자치도`. Abbreviations (`서울`) are not accepted. |
| `addr2` | string | 필수 / Required | 시·군·구 이름입니다. 예: `금천구`. 동 이름(`가산동`)은 받지 않습니다. 정확한 이름을 모르면 아무 값이나 보내 `data.options`로 목록을 받으세요. | City/county/district name. Example: `금천구`. Dong names (`가산동`) are not accepted. If you do not know the exact name, send any value and get the list in `data.options`. |
| `type` | string | 필수 / Required | 부동산 유형 코드 한 글자(대문자)입니다. `A`: 아파트, `B`: 연립/다세대, `C`: 단독/다가구, `D`: 오피스텔, `E`: 분양/입주권, `F`: 상업/업무용, `G`: 토지, `H`: 공장/창고 등. | Single-letter (uppercase) property type code. `A`: apartment, `B`: row house/multi-unit housing, `C`: detached/multi-household house, `D`: officetel, `E`: presale/occupancy right, `F`: commercial/office, `G`: land, `H`: factory/warehouse, etc. |
| `year` | string | 필수 / Required | 계약 연도 4자리입니다. 1950부터 올해까지 받습니다. 예: `2025`. | 4-digit contract year. Accepts 1950 through this year. Example: `2025`. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "result": 1,
    "data": [
      {
        "NO": "1",
        "시군구": "서울특별시 금천구 시흥동",
        "번지": "111",
        "본번": "0111",
        "부번": "0000",
        "단지명": "OO",
        "전용면적(㎡)": "59.6800",
        "계약년월": "202501",
        "계약일": "01",
        "거래금액(만원)": "99,999",
        "동": "-",
        "층": "2",
        "매수자": "개인",
        "매도자": "개인",
        "건축년도": "2000",
        "도로명": "OO대로OO길 OO",
        "해제사유발생일": "-",
        "거래유형": "직거래",
        "중개사소재지": "-",
        "등기일자": "25.01.07"
      },
      {
        "NO": "2",
        "시군구": "서울특별시 금천구 가산동",
        "번지": "222-22",
        "본번": "0222",
        "부번": "0022",
        "단지명": "OO5차",
        "전용면적(㎡)": "62.5300",
        "계약년월": "202501",
        "계약일": "01",
        "거래금액(만원)": "99,900",
        "동": "-",
        "층": "3",
        "매수자": "개인",
        "매도자": "개인",
        "건축년도": "2001",
        "도로명": "OO로OO길 OO",
        "해제사유발생일": "-",
        "거래유형": "중개거래",
        "중개사소재지": "서울 금천구",
        "등기일자": "-"
      }
    ],
    "count": 2,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 50,
    "ms": 390,
    "pl_id": 4135
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "msg": "[addr2] 입력 항목을 확인해 주세요.",
    "result": 0,
    "options": [
      "강남구",
      "강동구"
    ],
    "success": 0
  },
  "api": {
    "success": true,
    "cost": 0,
    "ms": 240,
    "pl_id": -1
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result` | integer | 1: 거래 목록 조회 성공, 0: 지역 이름이 목록에 없음(data.options 확인). | 1: transaction list retrieved successfully, 0: the region name is not in the list (check data.options). |
| `data.count` | integer | 조회된 거래 건수입니다. | Number of transactions retrieved. |
| `data.data[]` | array | 거래 목록입니다. 항목 이름은 한글이며 유형(type)에 따라 일부 항목이 다를 수 있으므로 있는 항목만 읽으세요. 값이 없으면 -입니다. | Transaction list. Item names are in Korean and some items may differ by type, so read only the items that are present. - if there is no value. |
| `data.data[].시군구` | string | 시·군·구와 법정동입니다. | City/county/district and legal-dong. |
| `data.data[].번지` | string | 번지입니다. 본번·부번은 4자리로 맞춘 값입니다. | Lot number. The main and sub numbers are zero-padded to 4 digits. |
| `data.data[].단지명` | string | 단지·건물 이름입니다. | Complex or building name. |
| `data.data[].전용면적(㎡)` | string | 전용면적(㎡)입니다. | Exclusive area (㎡). |
| `data.data[].계약년월` | string | 계약 연월 YYYYMM입니다. 계약일과 합쳐 계약일자를 만듭니다. | Contract year-month YYYYMM. Combined with the contract day to form the contract date. |
| `data.data[].거래금액(만원)` | string | 거래금액(만 원)입니다. 쉼표가 들어 있으므로 숫자로 바꿀 때 쉼표를 지우세요. | Transaction amount (10,000 KRW units). Contains commas, so remove the commas when converting to a number. |
| `data.data[].층` | string | 층입니다. | Floor. |
| `data.data[].매수자` | string | 매수자 구분입니다. 예: 개인, 법인. | Buyer type. Example: 개인, 법인. |
| `data.data[].매도자` | string | 매도자 구분입니다. | Seller type. |
| `data.data[].건축년도` | string | 건축 연도입니다. | Construction year. |
| `data.data[].도로명` | string | 도로명주소입니다. | Road-name address. |
| `data.data[].해제사유발생일` | string | 계약이 해제된 경우 그 날짜입니다. 값이 있으면 실제로 성사되지 않은 거래이므로 시세 계산에서 빼세요. | Date the contract was cancelled, if it was. If present, the transaction did not actually close, so exclude it from price calculations. |
| `data.data[].거래유형` | string | 중개거래 또는 직거래입니다. | Brokered or direct transaction. |
| `data.data[].중개사소재지` | string | 중개거래일 때 중개사무소의 시·군·구입니다. | City/county/district of the brokerage office for brokered transactions. |
| `data.data[].등기일자` | string | 소유권 이전 등기일(YY.MM.DD)입니다. 아직 등기 전이면 -입니다. | Ownership transfer registration date (YY.MM.DD). - if not yet registered. |
| `data.msg` | string | result=0일 때 어느 입력이 틀렸는지 알려 주는 문구입니다. | Message telling you which input was wrong when result=0. |
| `data.options` | array | result=0일 때 입력 가능한 지역 이름 목록입니다. | List of valid region names when result=0. |
| `api.cost` | integer | 차감된 포인트입니다. | Points deducted. |


