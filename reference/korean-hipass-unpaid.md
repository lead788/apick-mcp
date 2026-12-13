# 하이패스 미납 조회 (Korean Hi-Pass unpaid toll check)

**하이패스 통행료 미납 여부를 확인하는 API.**

**Check whether a Korean Hi-Pass toll account has unpaid balances.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 하이패스 미납 여부 조회 | `hipass_unpaid` | Check whether a Korean vehicle has unpaid expressway (Hi-pass) tolls by plate number. 차량번호로 고속도로 통행료 미납 대상 여부와 미납 건수를 조회합니다. 미납이 없어도(unpaid_target=false) 정상 조회로 과금됩니다. 미납 금액·통행 내역은 제공하지 않습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 하이패스 미납 여부 조회 / Hi-Pass unpaid status lookup

- **하는 일 / Purpose**: 하이패스 미납 여부 조회 / Hi-Pass unpaid status lookup. REST `POST /rest/hipass_unpaid`, 60P / 60 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `car_no` | string | 선택 / Optional | 차량번호입니다. 숫자 2~3자리 + 한글 1자 + 숫자 4자리이며, 앞에 지역명(한글 최대 2자)을 붙일 수 있습니다. 공백은 지우고 조회합니다. 영문·하이픈·특수문자가 있으면 조회 전에 실패합니다. 예: `12가3456`, `123가4567`, `서울12가3456` | Vehicle number. 2~3 digits + 1 Korean character + 4 digits, optionally prefixed with a region name (up to 2 Korean characters). Spaces are removed before the lookup. Letters, hyphens, or special characters cause a failure before the lookup. Example: `12가3456`, `123가4567`, `서울12가3456` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "result": {
      "car_no": "12가3456",
      "unpaid_target": true,
      "unpaid_count": 2,
      "checked_at": "2026-10-20T00:30:00.000Z"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 900,
    "pl_id": 1234567
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "result": {
      "car_no": "12가3456",
      "unpaid_target": false,
      "unpaid_count": 0,
      "checked_at": "2026-10-20T00:31:00.000Z"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 850,
    "pl_id": 1234568
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.car_no` | string | 조회한 차량번호입니다. 공백을 뺀 형태로 돌려줍니다. | Vehicle number queried. Returned with spaces removed. |
| `data.result.unpaid_target` | boolean | 미납통행료가 있으면 true입니다. | true if there are unpaid tolls. |
| `data.result.unpaid_count` | integer | 미납 건수입니다. 미납이 없으면 0입니다. | Number of unpaid items. 0 if there are none. |
| `data.result.checked_at` | string | 조회 시각(ISO 8601, UTC)입니다. | Query time (ISO 8601, UTC). |
| `data.success` | integer | 과금 여부입니다. 정상 조회(미납 없음 포함)면 1, 입력 오류·조회 실패면 0입니다. | Billing status. 1 for a normal lookup (including no unpaid tolls), 0 for input errors or lookup failures. |
| `api.cost` | integer | 차감된 포인트입니다. 정상 조회면 미납이 없어도 차감되며, 실패하면 0입니다. | Points deducted. Deducted for a normal lookup even when nothing is unpaid; 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 실패로 과금되지 않은 응답은 -1입니다. 문의할 때 함께 알려 주세요. | Payment record number. -1 for responses not billed due to failure. Include it when contacting support. |


