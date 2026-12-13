# 환율 조회 (Korean exchange rate lookup)

**월평균·연평균·일별 환율을 조회하는 API.**

**Look up daily, monthly-average and yearly-average exchange rates.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 환율 조회 | `exchange_rate` | Monthly and yearly average exchange rates, plus daily base rates, against the Korean won (KRW) for about 50 major currencies. 원화 기준 주요 통화의 월평균·연평균 환율(month)과 일별 매매기준율(date)을 조회합니다. month 를 생략하면 지난달, date 를 생략하면 오늘이며 둘은 함 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 환율 조회 / Exchange rate lookup

- **하는 일 / Purpose**: 환율 조회 / Exchange rate lookup. REST `POST /rest/exchange_rate`, 10P / 10 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `month` | string | 선택 / Optional | 조회할 월입니다. `YYYYMM`(예: `202609`) 또는 `YYYY-MM`로 보냅니다. 생략하면 지난달이고, 이번 달과 이후 달은 받지 않습니다. `date`와 함께 보낼 수 없습니다. | Month to look up. Send as `YYYYMM` (e.g., `202609`) or `YYYY-MM`. Defaults to last month if omitted; the current month and later are not accepted. Cannot be sent together with `date`. |
| `date` | string | 선택 / Optional | 일별 매매기준율을 조회할 날짜입니다. `YYYYMMDD`(예: `20261114`) 또는 `YYYY-MM-DD`로 보냅니다. 생략하면 오늘이고, 미래 날짜는 받지 않습니다. `month`와 함께 보낼 수 없습니다. | Date for which to look up the daily base exchange rate. Send as `YYYYMMDD` (e.g., `20261114`) or `YYYY-MM-DD`. Defaults to today if omitted; future dates are not accepted. Cannot be sent together with `month`. |
| `currency` | string | 선택 / Optional | 받을 통화 코드를 쉼표로 구분해 보냅니다(영문 3자리, 최대 60개). 예: `USD,JPY,EUR`. 생략하면 제공되는 통화 전체(현재 22종)를 돌려줍니다. 요청 통화가 제공되지 않으면 `missing_currencies`에 표시됩니다. | Currency codes to receive, comma-separated (3 letters, up to 60). Example: `USD,JPY,EUR`. If omitted, all supported currencies (currently 22) are returned. Requested currencies that are not provided are listed in `missing_currencies`. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "month": "2026-09",
    "base_currency": "KRW",
    "count": 3,
    "rates": [
      {
        "currency": "USD",
        "unit": 1,
        "monthly_average": 1359,
        "yearly_average": 1463.25
      },
      {
        "currency": "JPY",
        "unit": 100,
        "monthly_average": 869.52,
        "yearly_average": 922.42
      }
    ],
    "missing_currencies": [],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 312,
    "pl_id": 1252133
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "date": "2026-11-14",
    "as_of_date": "2026-11-13",
    "base_currency": "KRW",
    "count": 2,
    "rates": [
      {
        "currency": "USD",
        "unit": 1,
        "base_rate": 1332.4
      },
      {
        "currency": "JPY",
        "unit": 100,
        "base_rate": 833.45
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 298,
    "pl_id": 1252134
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.month` | string | 조회된 달 YYYY-MM입니다. | Month queried, YYYY-MM. |
| `data.base_currency` | string | 기준통화입니다. 항상 KRW입니다. | Base currency. Always KRW. |
| `data.count` | integer | rates에 담긴 통화 수입니다. | Number of currencies in rates. |
| `data.rates[].currency` | string | 통화 코드입니다. 예: USD, JPY. | Currency code. Example: USD, JPY. |
| `data.rates[].unit` | integer | 값이 나타내는 외화 단위입니다. JPY·IDR·VND는 100, 나머지는 1입니다. | Foreign currency unit the value represents. 100 for JPY, IDR, and VND; 1 for the others. |
| `data.rates[].monthly_average` | number | 그 달의 월평균 환율(외화 unit단위당 원화)입니다. | Monthly average exchange rate for that month (KRW per unit of foreign currency). |
| `data.rates[].yearly_average` | number | 그 해의 연평균 환율입니다. 올해는 1월부터 조회 월까지의 평균이고, 지난 해는 연간 평균입니다. 값이 없으면 null입니다. | Annual average exchange rate for that year. For the current year, it is the average from January through the queried month; for past years, the full-year average. null if there is no value. |
| `data.missing_currencies[]` | array | currency를 보내고 지원 목록에 없는 코드가 있을 때만 옵니다. 해당 코드는 결과에서 제외되고 정상 조회 단가가 적용됩니다. | Returned only when currency is sent and contains a code that is not in the supported list. Those codes are excluded from the result, and the normal lookup price applies. |
| `data.success` | integer | 1이면 정상 조회입니다. | 1 means a normal lookup. |
| `api.cost` | integer | 차감된 포인트입니다. 여러 통화 코드를 묶어 보내도 요청 1회 단가(10P)이며, 통화 개수가 늘어도 단가가 늘어나지 않습니다. 실패하면 0 입니다. | Points deducted. Even if you send multiple currency codes together, it is the per-request price (10P) and does not increase with the number of currencies. 0 on failure. |
| `data.date` | string | 요청한 날짜 YYYY-MM-DD입니다. | Date requested, YYYY-MM-DD. |
| `data.as_of_date` | string | 실제 고시일 YYYY-MM-DD입니다. 요청일이 주말·공휴일이면 직전 영업일입니다. | Actual announcement date, YYYY-MM-DD. If the requested date is a weekend or holiday, it is the previous business day. |
| `data.base_currency` | string | 기준통화입니다. 항상 KRW입니다. | Base currency. Always KRW. |
| `data.count` | integer | rates에 담긴 통화 수입니다. | Number of currencies in rates. |
| `data.rates[].currency` | string | 통화 코드입니다. 예: USD, JPY. | Currency code. Example: USD, JPY. |
| `data.rates[].unit` | integer | 값이 나타내는 외화 단위입니다. JPY·IDR·VND는 100, 나머지는 1입니다. | Foreign currency unit the value represents. 100 for JPY, IDR, and VND; 1 for the others. |
| `data.rates[].base_rate` | number | 그 날짜의 매매기준율(외화 unit단위당 원화)입니다. | Basic exchange rate (KRW per unit of foreign currency) for that date. |
| `data.missing_currencies[]` | array | currency를 보냈을 때만 옵니다. 보낸 코드 가운데 그 날짜에 고시되지 않은 통화입니다. | Returned only when currency is sent. Among the codes sent, the currencies that were not announced on that date. |


