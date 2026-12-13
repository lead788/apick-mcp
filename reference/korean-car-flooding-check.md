# 차량 침수·폐차 이력 조회 (Korean vehicle flood and scrapping history check)

**차량의 침수차 여부와 폐차·사고 처리 여부를 확인하는 API.**

**Check whether a Korean vehicle has flood damage or scrapping records.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 침수차 여부 조회 | `get_car_flooding` | Check whether a Korean vehicle has a flood damage record, by VIN or license plate number. 차대번호(VIN) 또는 차량번호로 자동차의 침수 이력 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다. |
| 폐차·사고 처리 여부 조회 | `get_car_scrap` | Check whether a Korean vehicle has a scrap/total-loss accident record, by VIN or license plate number. 차대번호(VIN) 또는 차량번호로 폐차사고처리 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 침수차 여부 조회 / Flooded vehicle status lookup

- **하는 일 / Purpose**: 침수차 여부 조회 / Flooded vehicle status lookup. REST `POST /rest/get_car_flooding`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/get_car_scrap \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"type":"sample-type","value":"sample-value"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `type` | string | 선택 / Optional | 조회 종류입니다. `1`: 차대번호, `2`: 차량번호. 다른 값이면 조회 전에 실패합니다. | Lookup type. `1`: vehicle identification number, `2`: vehicle number. Any other value fails before the lookup. |
| `value` | string | 선택 / Optional | `type=1`이면 차대번호 17자리(예: `KMHD341CBNU123456`), `type=2`이면 차량번호(예: `12가3456`)입니다. 값을 고치지 않고 그대로 조회하므로 앞뒤 공백·하이픈 없이 보냅니다. 차대번호는 공백을 포함해 정확히 17자여야 합니다. | If `type=1`, the 17-digit vehicle identification number (e.g., `KMHD341CBNU123456`); if `type=2`, the vehicle number (e.g., `12가3456`). The value is looked up as is without correction, so send it without leading/trailing spaces or hyphens. The vehicle identification number must be exactly 17 characters including any spaces. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": 0,
    "msg": "침수사고내역이 비어 있습니다",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 156,
    "pl_id": 8417706
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result` | integer | 조회 결과입니다. 0: 침수 이력 없음, 1: 침수 이력 있음. | Lookup result. 0: no flood history, 1: flood history found. |
| `data.msg` | string | 조회 결과 안내 문구입니다. 화면에 그대로 보여 줄 수 있습니다. | Result message. Can be shown to users as-is. |
| `data.success` | integer | 1이면 정상 조회되어 과금된 응답, 0이면 실패(과금 없음)입니다. | 1 means a normal lookup that was billed; 0 means failure (not billed). |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. 실패 응답에는 없습니다. | Payment record number. Include it when contacting support. Absent from failure responses. |

### 폐차·사고 처리 여부 조회 / Vehicle scrap and accident status lookup

- **하는 일 / Purpose**: 폐차·사고 처리 여부 조회 / Vehicle scrap and accident status lookup. REST `POST /rest/get_car_scrap`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `type` | string | 선택 / Optional | 조회 종류입니다. `1`: 차대번호, `2`: 차량번호. 다른 값이면 조회 전에 실패합니다. | Lookup type. `1`: vehicle identification number, `2`: vehicle number. Any other value fails before the lookup. |
| `value` | string | 선택 / Optional | `type=1`이면 차대번호 17자리(예: `KMHD341CBNU123456`), `type=2`이면 차량번호(예: `12가3456`)입니다. 값을 고치지 않고 그대로 조회하므로 앞뒤 공백·하이픈 없이 보냅니다. 차대번호는 공백을 포함해 정확히 17자여야 합니다. | If `type=1`, the 17-digit vehicle identification number (e.g., `KMHD341CBNU123456`); if `type=2`, the vehicle number (e.g., `12가3456`). The value is looked up as is without correction, so send it without leading/trailing spaces or hyphens. The vehicle identification number must be exactly 17 characters including any spaces. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": 0,
    "msg": "해당 차량은 폐차사고처리 내역이 비어 있습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 156,
    "pl_id": 8417706
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result` | integer | 조회 결과입니다. 0: 폐차사고처리 이력 없음, 1: 폐차사고처리 이력 있음. | Lookup result. 0: no scrapping-accident record, 1: scrapping-accident record found. |
| `data.msg` | string | 조회 결과 안내 문구입니다. 화면에 그대로 보여 줄 수 있습니다. | Result message. Can be shown to users as-is. |
| `data.success` | integer | 1이면 정상 조회되어 과금된 응답, 0이면 실패(과금 없음)입니다. | 1 means a normal lookup that was billed; 0 means failure (not billed). |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. 실패 응답에는 없습니다. | Payment record number. Include it when contacting support. Absent from failure responses. |


