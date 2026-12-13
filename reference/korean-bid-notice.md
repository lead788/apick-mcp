# 입찰 공고·낙찰 분석 (Korean public bid notice and award analysis)

**공공 입찰 기회와 낙찰 경쟁 상황을 분석하는 API.**

**Analyze Korean public bidding opportunities and award competition.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 입찰 기회 분석 | `bid_notice` | Analyze Korean public-sector bid notices: budget bands, agencies, industries, closing urgency and largest opportunities. 공공기관 입찰공고를 모아 예산구간·발주기관·업종 분포, 마감 임박 공고, 규모 상위 공고를 분석합니다. 응답은 summary·distribution·deadlines·larges |
| 낙찰 경쟁 분석 | `bid_award` | Analyze Korean public-sector award results: success-rate distribution and averages, winner concentration, low-rate notices. 공공기관 낙찰 결과를 모아 평균·중위 낙찰률, 낙찰률 분포, 업체별 낙찰 점유와 집중도(HHI), 저가 낙찰 공고를 분석합니다. 응답은 summary·distribution |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 입찰 기회 분석 / Bid opportunity analysis

- **하는 일 / Purpose**: 입찰 기회 분석 / Bid opportunity analysis. REST `POST /rest/bid_notice`, 50P / 50 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/bid_award \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"startDate":"sample-startDate"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `bizType` | string | 선택 / Optional | 업무구분입니다. 기본 `용역`입니다. 아래 bizType 허용값 표의 값을 씁니다. 그 밖의 값은 조회 전에 실패합니다. | Business type. Default `용역`. Use the values in the bizType allowed-values table below. Other values fail before the lookup. |
| `startDate` | string | 조건부 / Conditional | 조회 시작 일시입니다. `YYYYMMDD` 또는 `YYYYMMDDHHMM`이며 하이픈·콜론은 지우고 읽습니다. 날짜만 보내면 그날 00:00부터입니다. `bidNtceNo`가 없으면 `endDate`와 함께 필수입니다. 예: `20261001` | Lookup start date-time. `YYYYMMDD` or `YYYYMMDDHHMM`; hyphens and colons are removed when reading. If only a date is sent, it starts at 00:00 of that day. Required together with `endDate` if `bidNtceNo` is absent. Example: `20261001` |
| `endDate` | string | 조건부 / Conditional | 조회 종료 일시입니다. 형식은 `startDate`와 같고, 날짜만 보내면 그날 23:59까지입니다. 시작일보다 빠를 수 없고 시작일과의 차이는 31일 이하여야 합니다. 예: `20261007` | Lookup end date-time. Same format as `startDate`; if only a date is sent, it runs until 23:59 of that day. Cannot be earlier than the start, and the difference from the start must be 31 days or less. Example: `20261007` |
| `bidNtceNo` | string | 조건부 / Conditional | 입찰공고번호입니다. 숫자를 하나 이상 포함한 영문·숫자 1~20자이며 공백·하이픈 같은 구분자와 공고차수는 붙이지 않습니다. 보내면 이 공고만 조회하고, 기간을 함께 보내면 기간 조건도 겹쳐 적용합니다. 예: `R26BK01400001` | Bid notice number. 1~20 letters/digits containing at least one digit; do not add separators such as spaces or hyphens, or the notice revision number. If sent, only this notice is looked up; if a period is also sent, the period condition is applied as well. Example: `R26BK01400001` |
| `indstrytyCd` | string | 선택 / Optional | 업종코드(숫자)입니다. 숫자 외 문자는 지우고 읽으며, 보내면 그 업종 공고만 조회합니다. | Industry code (digits). Non-digit characters are removed when reading; if sent, only notices of that industry are looked up. |
| `pageNo` | integer | 선택 / Optional | 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. | Page number. Default `1`; values less than 1 or non-numeric are treated as 1. |
| `numOfRows` | integer | 선택 / Optional | 한 페이지에서 분석할 공고 수입니다. 기본 `10`, 최대 `999`이며 999를 넘으면 999로 맞춥니다. | Number of notices to analyze per page. Default `10`, maximum `999`; values above 999 are capped to 999. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "total": 4,
      "agency_count": 3,
      "industry_count": 2,
      "budget_total": 1782000000,
      "budget_median": 240000000,
      "closing_within_3d": 1,
      "closed": 1,
      "first_close_at": "2026-10-20",
      "last_close_at": "2026-11-05"
    },
    "distribution": {
      "by_agency": [
        {
          "name": "공공기관 A",
          "count": 2,
          "share_pct": 50
        },
        {
          "name": "공공기관 B",
          "count": 1,
          "share_pct": 25
        }
      ],
      "by_industry": [
        {
          "name": "토목공사업",
          "count": 2,
          "share_pct": 50
        }
      ],
      "by_method": [
        {
          "name": "제한경쟁",
          "count": 2,
          "share_pct": 50
        }
      ],
      "by_budget_band": [
        {
          "band": "1억 미만",
          "count": 1,
          "share_pct": 33.3
        },
        {
          "band": "1~3억",
          "count": 1,
          "share_pct": 33.3
        }
      ],
      "by_urgency": [
        {
          "name": "마감임박",
          "count": 1,
          "share_pct": 25
        }
      ]
    },
    "deadlines": [
      {
        "bid_no": "R26BK01400001",
        "bid_name": "청사 유지보수 공사",
        "agency": "공공기관 A",
        "notice_at": "2026-10-16 09:00:00",
        "close_at": "2026-10-24 10:00:00",
        "days_left": 2,
        "urgency": "마감임박",
        "budget": 92000000,
        "budget_band": "1억 미만",
        "industry": "실내건축공사업",
        "method": "제한경쟁"
      }
    ],
    "largest": [
      {
        "bid_no": "R26BK01400002",
        "bid_name": "도로 포장 공사",
        "agency": "공공기관 A",
        "notice_at": "2026-10-17 09:00:00",
        "close_at": "2026-10-29 10:00:00",
        "days_left": 7,
        "urgency": "이번주",
        "budget": 1450000000,
        "budget_band": "10~50억",
        "industry": "토목공사업",
        "method": "일반경쟁"
      }
    ],
    "insights": [
      "마감 3일 이내 공고가 1건입니다.",
      "예산 중앙값은 2억원입니다."
    ]
  },
  "api": {
    "cost": 50,
    "success": true,
    "ms": 380
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.total` | integer | 분석한 공고 수입니다. 요청한 페이지의 공고 수와 같습니다. | Number of notices analyzed. Equals the number of notices on the requested page. |
| `data.summary.agency_count` | integer | 서로 다른 발주기관 수입니다. | Number of distinct ordering agencies. |
| `data.summary.industry_count` | integer | 서로 다른 업종 수입니다. | Number of distinct industry categories. |
| `data.summary.budget_total` | number | 예산(추정가격)을 알 수 있는 공고의 예산 합계(원)입니다. 예산을 아는 공고가 없으면 null입니다. | Sum of budgets (KRW) for notices with a known budget (estimated price). null if no notice has a known budget. |
| `data.summary.budget_median` | number | 예산 중앙값(원, 정수 반올림)입니다. 예산을 아는 공고가 없으면 null입니다. | Median budget (KRW, rounded to an integer). null if no notice has a known budget. |
| `data.summary.closing_within_3d` | integer | 마감까지 0~3일 남은 공고 수입니다. | Number of notices closing in 0 to 3 days. |
| `data.summary.closed` | integer | 마감일이 이미 지난 공고 수입니다. | Number of notices whose deadline has already passed. |
| `data.summary.first_close_at` | string | 가장 이른 마감일(YYYY-MM-DD)입니다. 마감일을 아는 공고가 없으면 null입니다. | Earliest deadline (YYYY-MM-DD). null if no notice has a known deadline. |
| `data.summary.last_close_at` | string | 가장 늦은 마감일(YYYY-MM-DD)입니다. 마감일을 아는 공고가 없으면 null입니다. | Latest deadline (YYYY-MM-DD). null if no notice has a known deadline. |
| `data.distribution.by_agency[]` | array | 발주기관별 공고 수 상위 10곳입니다. 항목은 name·count·share_pct(전체 공고 대비 %, 소수 첫째 자리)입니다. | Top 10 ordering agencies by notice count. Each item has name, count, and share_pct (% of all notices, one decimal place). |
| `data.distribution.by_industry[]` | array | 업종별 공고 수 상위 10개입니다. 항목 구성은 by_agency와 같습니다. | Top 10 industry categories by notice count. Items have the same structure as by_agency. |
| `data.distribution.by_method[]` | array | 계약방법별 공고 수 상위 5개입니다. 예: 일반경쟁, 제한경쟁 | Top 5 contract methods by notice count. Example: 일반경쟁, 제한경쟁 |
| `data.distribution.by_budget_band[]` | array | 예산 구간별 분포입니다. 항목은 band·count·share_pct이며 구간은 1억 미만·1~3억·3~10억·10~50억·50~100억·100~500억 순서로 0건이어도 모두 옵니다. 500억 원 이상 공고가 있을 때만 마지막 구간 500억 이... | Distribution by budget band. Each item has band, count, and share_pct. All bands are always returned in the order 1억 미만·1~3억·3~10억·10~50억·50~100억·100~500억, even with 0 notices. The last band 500억 이... is added only when a notice of 500억 KRW or more exists. |
| `data.distribution.by_urgency[]` | array | 마감 긴급도별 분포입니다. name은 아래 urgency 값 중 하나입니다. | Distribution by deadline urgency. name is one of the urgency values below. |
| `data.deadlines[]` | array | 아직 마감되지 않은 공고를 마감이 가까운 순서로 최대 10건 담습니다. | Up to 10 notices that have not yet closed, ordered by nearest deadline. |
| `data.deadlines[].bid_no` | string | 입찰공고번호입니다. 낙찰 결과를 추적할 때 bidNtceNo로 그대로 씁니다. | Bid notice number. Use it as-is as bidNtceNo when tracking award results. |
| `data.deadlines[].bid_name` | string | 공고명입니다. | Notice title. |
| `data.deadlines[].agency` | string | 수요기관(없으면 공고기관) 이름입니다. | Name of the demanding agency (or the notice agency if none). |
| `data.deadlines[].notice_at` | string | 공고 게시 일시 문자열입니다. 예: 2026-10-16 09:00:00 | Notice posting date-time string. Example: 2026-10-16 09:00:00 |
| `data.deadlines[].close_at` | string | 입찰 마감 일시 문자열입니다. 예: 2026-10-24 10:00:00 | Bid deadline date-time string. Example: 2026-10-24 10:00:00 |
| `data.deadlines[].days_left` | integer | 오늘(한국 시간)부터 마감일까지 남은 날 수입니다. 달력 날짜로 세어 마감 당일은 0, 다음 날 마감은 1이며 마감일을 알 수 없으면 null입니다. | Days remaining from today (Korea time) until the deadline. Counted in calendar days: 0 on the deadline day, 1 if it closes tomorrow; null if the deadline is unknown. |
| `data.deadlines[].urgency` | string | 마감 긴급도입니다. 마감(지남)·마감임박(0~3일)·이번주(4~7일)·여유(8일 이상)·미상(마감일 없음) | Deadline urgency: 마감(지남)·마감임박(0~3일)·이번주(4~7일)·여유(8일 이상)·미상(마감일 없음) |
| `data.deadlines[].budget` | number | 예산(추정가격, 원)입니다. 알 수 없으면 null입니다. | Budget (estimated price, KRW). null if unknown. |
| `data.deadlines[].budget_band` | string | 예산 구간 이름입니다. 예산을 알 수 없으면 미상입니다. | Budget band name. 미상 if the budget is unknown. |

### 낙찰 경쟁 분석 / Winning bid competition analysis

- **하는 일 / Purpose**: 낙찰 경쟁 분석 / Winning bid competition analysis. REST `POST /rest/bid_award`, 50P / 50 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `bizType` | string | 선택 / Optional | 업무구분입니다. 기본 `용역`입니다. 아래 bizType 허용값 표의 값을 씁니다. 그 밖의 값은 조회 전에 실패합니다. | Business type. Default `용역`. Use the values in the bizType allowed-values table below. Other values fail before the lookup. |
| `startDate` | string | 조건부 / Conditional | 조회 시작 일시입니다. `YYYYMMDD` 또는 `YYYYMMDDHHMM`이며 하이픈·콜론은 지우고 읽습니다. 날짜만 보내면 그날 00:00부터입니다. `bidNtceNo`가 없으면 `endDate`와 함께 필수입니다. 예: `20260901` | Lookup start date-time. `YYYYMMDD` or `YYYYMMDDHHMM`; hyphens and colons are removed when reading. If only a date is sent, it starts at 00:00 of that day. Required together with `endDate` if `bidNtceNo` is absent. Example: `20260901` |
| `endDate` | string | 조건부 / Conditional | 조회 종료 일시입니다. 형식은 `startDate`와 같고, 날짜만 보내면 그날 23:59까지입니다. 시작일보다 빠를 수 없고 시작일과의 차이는 31일 이하여야 합니다. 예: `20260930` | Lookup end date-time. Same format as `startDate`; if only a date is sent, it runs until 23:59 of that day. Cannot be earlier than the start, and the difference from the start must be 31 days or less. Example: `20260930` |
| `bidNtceNo` | string | 조건부 / Conditional | 입찰공고번호입니다. 숫자를 하나 이상 포함한 영문·숫자 1~20자이며 공백·하이픈 같은 구분자와 공고차수는 붙이지 않습니다. 보내면 이 공고의 결과만 조회하고, 기간을 함께 보내면 기간 조건도 겹쳐 적용합니다. 예: `R26BK01300001` | Bid notice number. 1~20 letters/digits containing at least one digit; do not add separators such as spaces or hyphens, or the notice revision number. If sent, only the results of this notice are looked up; if a period is also sent, the period condition is applied as well. Example: `R26BK01300001` |
| `indstrytyCd` | string | 선택 / Optional | 업종코드(숫자)입니다. 숫자 외 문자는 지우고 읽으며, 보내면 그 업종 결과만 조회합니다. | Industry code (digits). Non-digit characters are removed when reading; if sent, only results of that industry are looked up. |
| `pageNo` | integer | 선택 / Optional | 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. | Page number. Default `1`; values less than 1 or non-numeric are treated as 1. |
| `numOfRows` | integer | 선택 / Optional | 한 페이지에서 분석할 결과 수입니다. 기본 `10`, 최대 `999`이며 999를 넘으면 999로 맞춥니다. | Number of results to analyze per page. Default `10`, maximum `999`; values above 999 are capped to 999. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "total": 3,
      "winner_count": 2,
      "avg_success_rate": 84.12,
      "median_success_rate": 87.75,
      "success_rate_stdev": 6.6,
      "avg_participants": 16.7,
      "rate_sample": 3,
      "winner_concentration_hhi": 5556,
      "success_amount_total": 561900000
    },
    "distribution": {
      "by_winner": [
        {
          "name": "가나건설",
          "count": 2,
          "share_pct": 66.7
        },
        {
          "name": "다라토건",
          "count": 1,
          "share_pct": 33.3
        }
      ],
      "by_agency": [
        {
          "name": "공공기관 A",
          "count": 2,
          "share_pct": 66.7
        }
      ],
      "by_rate_band": [
        {
          "band": "70~80%",
          "count": 1,
          "share_pct": 33.3
        },
        {
          "band": "85~88%",
          "count": 1,
          "share_pct": 33.3
        }
      ]
    },
    "competitors": [
      {
        "name": "가나건설",
        "wins": 2,
        "share_pct": 66.7,
        "amount_total": 500700000
      },
      {
        "name": "다라토건",
        "wins": 1,
        "share_pct": 33.3,
        "amount_total": 61200000
      }
    ],
    "low_rate": [
      {
        "bid_no": "R26BK01300003",
        "bid_name": "배수로 공사",
        "agency": "공공기관 B",
        "winner": "다라토건",
        "success_amount": 61200000,
        "success_rate": 76.5,
        "participants": 8,
        "opened_at": "2026-10-08 11:00:00"
      }
    ],
    "insights": [
      "평균 낙찰률은 84.12%입니다.",
      "공고당 평균 참여업체는 16.7곳입니다."
    ]
  },
  "api": {
    "cost": 50,
    "success": true,
    "ms": 420
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.total` | integer | 분석한 낙찰 결과 수입니다. 요청한 페이지의 결과 수와 같습니다. | Number of award results analyzed. Equals the number of results on the requested page. |
| `data.summary.winner_count` | integer | 서로 다른 낙찰 업체 수입니다. | Number of distinct winning companies. |
| `data.summary.avg_success_rate` | number | 평균 낙찰률(%)입니다. 소수 둘째 자리까지 반올림하며 낙찰률을 아는 결과가 비어 있으면 null입니다. | Average award rate (%). Rounded to two decimal places; null if no results have a known award rate. |
| `data.summary.median_success_rate` | number | 낙찰률 중앙값(%)입니다. 소수 둘째 자리까지 반올림합니다. | Median award rate (%). Rounded to two decimal places. |
| `data.summary.success_rate_stdev` | number | 낙찰률 표본 표준편차(%p)입니다. 낙찰률을 아는 결과가 2건 미만이면 null입니다. | Sample standard deviation of the award rate (%p). null if fewer than 2 results have a known award rate. |
| `data.summary.avg_participants` | number | 결과 한 건당 평균 참여 업체 수입니다. 소수 첫째 자리까지 반올림합니다. | Average number of participating companies per result. Rounded to one decimal place. |
| `data.summary.rate_sample` | integer | 낙찰률 통계에 쓴 결과 수입니다. total보다 작으면 일부 결과에 낙찰률이 없습니다. | Number of results used for the award rate statistics. If smaller than total, some results have no award rate. |
| `data.summary.winner_concentration_hhi` | integer | 낙찰 집중도(HHI, 0~10000)입니다. 업체별 낙찰 건수 점유율(%)을 제곱해 더한 값으로, 클수록 소수 업체에 몰려 있습니다. 낙찰 업체가 없으면 null입니다. | Award concentration (HHI, 0 to 10000). The sum of squared per-company award share (%); higher means awards are concentrated in few companies. null if there are no winning companies. |
| `data.summary.success_amount_total` | number | 낙찰금액 합계(원)입니다. 낙찰금액을 아는 결과가 비어 있으면 null입니다. | Total award amount (KRW). null if no results have a known award amount. |
| `data.distribution.by_winner[]` | array | 낙찰 건수 상위 10개 업체입니다. 항목은 name·count·share_pct(전체 결과 대비 %, 소수 첫째 자리)입니다. | Top 10 companies by number of awards. Each item has name, count, and share_pct (% of all results, one decimal place). |
| `data.distribution.by_agency[]` | array | 발주기관별 결과 수 상위 10곳입니다. 항목 구성은 by_winner와 같습니다. | Top 10 ordering agencies by number of results. Items have the same structure as by_winner. |
| `data.distribution.by_rate_band[]` | array | 낙찰률 구간별 분포입니다. 항목은 band·count·share_pct(낙찰률을 아는 결과 대비 %)입니다. band는 70% 미만)·70~80%·80~85%·85~88%·88~90%·90~95%·95~100% 순서로 0건이어도 모두 오며, 10... | Distribution by award rate band. Each item has band, count, and share_pct (% of results with a known award rate). band is always returned in the order 70% 미만)·70~80%·80~85%·85~88%·88~90%·90~95%·95~100%, even with 0 results, and 10... |
| `data.competitors[]` | array | 낙찰 건수 상위 10개 업체의 요약입니다. | Summary of the top 10 companies by number of awards. |
| `data.competitors[].name` | string | 낙찰 업체 이름입니다. | Winning company name. |
| `data.competitors[].wins` | integer | 낙찰 건수입니다. | Number of awards. |
| `data.competitors[].share_pct` | number | 전체 결과 대비 낙찰 점유율(%)입니다. 소수 첫째 자리까지 반올림합니다. | Award share (%) of all results. Rounded to one decimal place. |
| `data.competitors[].amount_total` | number | 그 업체의 낙찰금액 합계(원)입니다. 알 수 없으면 null입니다. | Total award amount (KRW) of that company. null if unknown. |
| `data.low_rate[]` | array | 낙찰률이 80% 미만인 결과를 낙찰률이 낮은 순서로 최대 10건 담습니다. | Up to 10 results with an award rate below 80%, in ascending order of award rate. |
| `data.low_rate[].bid_no` | string | 입찰공고번호입니다. | Bid notice number. |
| `data.low_rate[].bid_name` | string | 공고명입니다. | Notice title. |
| `data.low_rate[].agency` | string | 수요기관(없으면 공고기관) 이름입니다. 없으면 빈 문자열입니다. | Name of the demanding agency (or the notice agency if none). Empty string if none. |
| `data.low_rate[].winner` | string | 낙찰 업체 이름입니다. | Winning company name. |
| `data.low_rate[].success_amount` | number | 낙찰금액(원)입니다. 알 수 없으면 null입니다. | Award amount (KRW). null if unknown. |
| `data.low_rate[].success_rate` | number | 낙찰률(%)입니다. 소수 둘째 자리까지 반올림합니다. | Award rate (%). Rounded to two decimal places. |


