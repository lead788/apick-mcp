# 기업 재무정보 조회 (Korean corporate financials lookup)

**법인등록번호로 기업 재무정보를 조회하는 API.**

**Look up Korean corporate financial statements by corporate registration number.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 기업 재무정보 조회 | `corp_finance` | Get a company financial package by corporate registration number and year. 요약재무제표·재무상태표·손익계산서를 한 번에 조회하고 부채비율·영업이익률·ROA·ROE·전년 대비 성장률을 계산해 돌려줍니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 기업 재무정보 조회 / Company financial information lookup

- **하는 일 / Purpose**: 기업 재무정보 조회 / Company financial information lookup. REST `POST /rest/corp_finance`, 50P / 50 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `crno` | string | 선택 / Optional | 법인등록번호 13자리입니다. 하이픈(`110111-1234567`)을 넣어도 숫자만 남겨 처리합니다. 숫자가 13자리가 아니면 조회 전에 실패합니다. 예: `1100000000001` | 13-digit corporate registration number. Hyphens (`110111-1234567`) are accepted; only digits are kept. If it is not 13 digits, it fails before the lookup. Example: `1100000000001` |
| `bizYear` | string | 선택 / Optional | 사업연도 4자리(`YYYY`)입니다. 1900년부터 내년까지 받습니다. 생략하면 가장 최근 연도를 자동으로 고릅니다. 예: `2024` | 4-digit fiscal year (`YYYY`). Accepts 1900 through next year. If omitted, the most recent year is chosen automatically. Example: `2024` |
| `type` | string | 선택 / Optional | 받을 재무제표입니다. 기본 `all`입니다. 아래 type 허용값 표의 값을 씁니다. | Financial statements to receive. Default `all`. Use the values in the type allowed-values table below. |
| `scope` | string | 선택 / Optional | 연결·별도 구분입니다. 기본 `all`입니다. 아래 scope 허용값 표의 값을 씁니다. | Consolidated/separate distinction. Default `all`. Use the values in the scope allowed-values table below. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "company": {
      "crno": "1100000000001",
      "bizYear": "2024",
      "currency": "KRW"
    },
    "summary": [
      {
        "scope": "consolidated",
        "scopeName": "연결요약재무제표",
        "baseDate": "2024-12-31",
        "bizYear": "2024",
        "currency": "KRW",
        "revenue": 300000000000,
        "operatingProfit": 25000000000,
        "profitBeforeTax": 21000000000,
        "netIncome": 16000000000,
        "totalAssets": 420000000000,
        "totalLiabilities": 150000000000,
        "totalEquity": 270000000000,
        "capitalStock": 5000000000
      }
    ],
    "balance": [
      {
        "scope": "consolidated",
        "accountId": "ACCT_TOTAL_ASSETS",
        "accountName": "자산총계",
        "current": 420000000000,
        "previous": 390000000000,
        "previous2": 360000000000,
        "quarter": 0,
        "quarterEnd": 0,
        "currency": "KRW"
      }
    ],
    "income": [
      {
        "scope": "consolidated",
        "accountId": "ACCT_OPERATING_PROFIT",
        "accountName": "영업이익",
        "current": 25000000000,
        "previous": 22000000000,
        "previous2": 19000000000,
        "quarter": 0,
        "quarterEnd": 0,
        "currency": "KRW"
      }
    ],
    "metrics": {
      "scope": "consolidated",
      "currency": "KRW",
      "debtRatio": 55.56,
      "operatingMargin": 8.33,
      "netMargin": 5.33,
      "roa": 3.81,
      "roe": 5.93,
      "revenueGrowth": 7.14,
      "operatingProfitGrowth": 13.64,
      "netIncomeGrowth": 9.59
    },
    "count": 3
  },
  "api": {
    "cost": 50,
    "success": true,
    "ms": 880
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.company.crno` | string | 조회한 법인등록번호 13자리(숫자만)입니다. | Queried corporate registration number, 13 digits (digits only). |
| `data.company.bizYear` | string | 실제로 조회된 사업연도(YYYY)입니다. bizYear를 생략했다면 자동 선택된 연도입니다. | Business year (YYYY) actually queried. If bizYear was omitted, the year selected automatically. |
| `data.company.currency` | string | 금액 통화 코드입니다. 대부분 KRW(원)이며, 다른 값이면 금액을 그 통화로 해석하세요. | Currency code of amounts. Mostly KRW (won); if it is a different value, interpret amounts in that currency. |
| `data.summary[]` | array | 요약재무제표입니다. 연결·별도마다 한 행씩 옵니다. 금액 필드는 모두 원 단위 숫자이며 값이 없으면 null입니다. | Summary financial statements. One row each for consolidated and separate. All amount fields are numbers in KRW; null if there is no value. |
| `data.summary[].scope` | string | consolidated(연결)·separate(별도)·other(구분 불명) 중 하나입니다. | One of consolidated, separate, other (unclear classification). |
| `data.summary[].scopeName` | string | 구분 이름입니다. 예: 연결요약재무제표, 별도요약재무제표 | Classification name. Example: 연결요약재무제표, 별도요약재무제표 |
| `data.summary[].baseDate` | string | 결산 기준일(YYYY-MM-DD)입니다. 12월 결산이 아니면 연말이 아닐 수 있습니다. | Closing date (YYYY-MM-DD). If the fiscal year does not end in December, it may not be year-end. |
| `data.summary[].bizYear` | string | 그 행의 사업연도(YYYY)입니다. | Business year (YYYY) of that row. |
| `data.summary[].currency` | string | 그 행의 금액 통화 코드입니다. | Currency code of the amounts in that row. |
| `data.summary[].revenue` | number | 매출액(원)입니다. | Revenue (KRW). |
| `data.summary[].operatingProfit` | number | 영업이익(원)입니다. 손실이면 음수입니다. | Operating profit (KRW). Negative if a loss. |
| `data.summary[].profitBeforeTax` | number | 법인세비용차감전순이익(원)입니다. | Profit before income tax (KRW). |
| `data.summary[].netIncome` | number | 당기순이익(원)입니다. 손실이면 음수입니다. | Net income for the period (KRW). Negative if a loss. |
| `data.summary[].totalAssets` | number | 자산총계(원)입니다. | Total assets (KRW). |
| `data.summary[].totalLiabilities` | number | 부채총계(원)입니다. | Total liabilities (KRW). |
| `data.summary[].totalEquity` | number | 자본총계(원)입니다. 자본잠식이면 음수일 수 있습니다. | Total equity (KRW). May be negative if capital is impaired. |
| `data.summary[].capitalStock` | number | 자본금(원)입니다. | Capital stock (KRW). |
| `data.balance[]` | array | 재무상태표 계정과목 목록입니다. 계정마다 한 행이며 연결·별도가 섞여 오면 scope로 나눕니다. | List of balance sheet accounts. One row per account; if consolidated and separate are mixed, distinguish them by scope. |
| `data.balance[].accountId` | string | 계정과목 식별자입니다. 회사·연도가 달라도 같은 계정이면 같은 값이므로 비교·집계 키로 씁니다. | Account identifier. The same account has the same value across companies and years, so use it as a comparison/aggregation key. |
| `data.balance[].accountName` | string | 계정과목 이름입니다. 예: 자산총계, 유동부채 | Account name. Example: 자산총계, 유동부채 |
| `data.balance[].current` | number | 당기(조회한 사업연도) 금액(원)입니다. | Current period (queried business year) amount (KRW). |
| `data.balance[].previous` | number | 전기(직전 연도) 금액(원)입니다. | Previous period (prior year) amount (KRW). |
| `data.balance[].previous2` | number | 전전기(2년 전) 금액(원)입니다. | Period before previous (2 years ago) amount (KRW). |
| `data.balance[].quarter` | number | 분기 금액(원)입니다. 연간 재무제표에서는 보통 0입니다. | Quarterly amount (KRW). Usually 0 in annual financial statements. |


