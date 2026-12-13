# 암호화폐 시세·김치프리미엄 (Korean crypto market prices and kimchi premium)

**암호화폐 통합 시세와 김치프리미엄을 조회하는 API.**

**Aggregated crypto prices and the kimchi premium for Korean markets.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 암호화폐 통합 시세·김치프리미엄 | `crypto_market` | Compare Korean-won crypto prices with global USDT prices and return the Korea premium (kimchi premium) per coin. 국내외 주요 거래소의 실시간 시세를 모아 원화 환산 기준가와 한국 시장 프리미엄을 함께 계산합니다. 일부 거래소가 응답하지 않으면 partial=true 로 나머지 시세만 돌려줍니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 암호화폐 통합 시세·김치프리미엄 / Crypto combined prices and kimchi premium

- **하는 일 / Purpose**: 암호화폐 통합 시세·김치프리미엄 / Crypto combined prices and kimchi premium. REST `POST /rest/crypto_market`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `symbols` | string | 선택 / Optional | 조회할 코인 심볼을 쉼표로 구분합니다. 영문·숫자 2~10자이며 최대 20개입니다. 생략하면 BTC,ETH,XRP,SOL,DOGE를 조회합니다. 예: BTC,ETH,XRP | Coin symbols to look up, comma-separated. 2~10 letters/digits each, up to 20. If omitted, BTC,ETH,XRP,SOL,DOGE are looked up. Example: BTC,ETH,XRP |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "as_of": "2026-11-01T07:21:04.512Z",
    "fx": {
      "usdt_krw": 1385.2
    },
    "assets": [
      {
        "symbol": "BTC",
        "domestic": [
          {
            "market": "upbit",
            "currency": "KRW",
            "price_krw": 132450000,
            "change_percent_24h": 1.24,
            "volume_24h_krw": 81234567890,
            "high_krw": 133100000,
            "low_krw": 130200000
          }
        ],
        "global": [
          {
            "market": "binance",
            "pair": "BTCUSDT",
            "price_usdt": 95120.4,
            "change_percent_24h": 1.08,
            "volume_24h_usdt": 2851234567,
            "high_usdt": 95800.2,
            "low_usdt": 93810.5
          }
        ],
        "reference_price_krw": 131761829.28,
        "premium_percent": 0.52,
        "premium_source": {
          "domestic_market": "upbit",
          "global_market": "binance"
        }
      }
    ],
    "summary": {
      "requested": 3,
      "domestic_markets": 2,
      "premium_computed": 3
    },
    "partial": false,
    "warnings": [],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 812,
    "pl_id": 50231
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 시세 결과 묶음입니다. 실패하면 아래 필드 대신 error 문구가 들어 있습니다. | Bundle of price results. On failure, an error message is returned instead of the fields below. |
| `data.as_of` | string | 시세를 모은 시각입니다. 초 단위까지 포함한 국제표준시 표기입니다. | Time the prices were collected. Coordinated Universal Time notation including seconds. |
| `data.fx` | object | 환산 기준입니다. usdt_krw는 국내에서 거래되는 USDT의 원화 시세이며, 확인하지 못하면 null입니다. | Conversion basis. usdt_krw is the KRW price of USDT traded domestically; null if it could not be determined. |
| `data.assets` | array | 요청한 심볼 순서대로 담긴 결과입니다. 심볼마다 국내 시세(domestic)·국외 시세(global)·프리미엄을 담습니다. | Results in the order of the requested symbols. For each symbol, contains the domestic price (domestic), overseas price (global), and premium. |
| `data.assets[].symbol` | string | 코인 심볼입니다. 예: BTC | Coin symbol. Example: BTC |
| `data.assets[].domestic` | array | 국내 거래소의 원화 시세 목록입니다. market(거래소), price_krw, change_percent_24h, volume_24h_krw, high_krw, low_krw를 담습니다. | List of KRW prices on domestic exchanges. Contains market (exchange), price_krw, change_percent_24h, volume_24h_krw, high_krw, and low_krw. |
| `data.assets[].global` | array | 국외 거래소의 USDT 시세 목록입니다. market, pair, price_usdt, change_percent_24h, volume_24h_usdt, high_usdt, low_usdt를 담습니다. | List of USDT prices on overseas exchanges. Contains market, pair, price_usdt, change_percent_24h, volume_24h_usdt, high_usdt, and low_usdt. |
| `data.assets[].reference_price_krw` | number | 국외 USDT 시세를 원화로 환산한 기준가입니다. 비교에 쓰는 값이며 실제 체결 가격이 아닙니다. | Reference price obtained by converting the overseas USDT price to KRW. It is a value for comparison, not an actual execution price. |
| `data.assets[].premium_percent` | number | 국내 원화 시세가 환산 기준가보다 몇 % 높은지입니다. 계산할 수 없으면 null입니다. | How many percent higher the domestic KRW price is than the converted reference price. null if it cannot be calculated. |
| `data.assets[].premium_source` | object | 프리미엄 계산에 쓴 시세 조합입니다. domestic_market과 global_market이 들어 있습니다. | Combination of prices used for the premium calculation. Contains domestic_market and global_market. |
| `data.summary` | object | 요청 심볼 수(requested), 응답한 국내 거래소 수(domestic_markets), 프리미엄을 계산한 심볼 수(premium_computed)입니다. | Number of requested symbols (requested), number of domestic exchanges that responded (domestic_markets), and number of symbols for which the premium was calculated (premium_computed). |
| `data.partial` | boolean | 일부 심볼이나 거래소의 시세가 빠졌으면 true입니다. | true if prices for some symbols or exchanges are missing. |
| `data.warnings` | array | 빠진 값에 대한 안내 문구입니다. 모두 정상이면 빈 배열입니다. | Messages about missing values. Empty array if everything is normal. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없으며, 값이 있으면 아래 오류 응답 표에서 원인과 조치를 확인하세요. | Failure reason message. Absent from normal responses; if present, check the error response table below for the cause and action. |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. 여러 심볼을 쉼표로 묶어 보내도 요청 1회 단가(30P)이며, 심볼 개수가 늘어도 단가가 늘어나지 않습니다. data.error가 있는 실패 응답은 0입니다. | Points deducted in this call. Even if you send multiple symbols separated by commas, it is the per-request price (30P) and does not increase with the number of symbols. 0 for failure responses that have data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. | Time (milliseconds) taken from receiving the request to building the response. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있습니다. | Point deduction record number. Has a value only for calls where points were deducted. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 코인 심볼이 올바르지 않습니다. 쉼표로 구분해 2~10자 영문·숫자로 보내 주세요. |
| 400 | - | 심볼은 한 번에 20개까지 조회할 수 있습니다. |
| 424 | - | 시세를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요. |


