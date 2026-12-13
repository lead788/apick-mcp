# 자동차 리콜 조회 (Korean vehicle recall check)

**차량의 리콜 대상 여부를 확인하는 API.**

**Check whether a Korean vehicle is subject to a manufacturer recall.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 자동차 리콜 여부 조회 | `vehicle_recall` | Check whether a Korean vehicle is subject to recalls or free repair campaigns by plate number or VIN. 차량번호 또는 차대번호(VIN) 중 하나로 리콜·무상점검수리 대상 여부와 건수, 리콜별 내용·시정 기간을 조회합니다. 리콜 대상이 아니어도(recall_target=false) 정상 조회로 과금됩니다. car_n |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 자동차 리콜 여부 조회 / Vehicle recall status lookup

- **하는 일 / Purpose**: 자동차 리콜 여부 조회 / Vehicle recall status lookup. REST `POST /rest/vehicle_recall`, 60P / 60 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `car_no` | string | 조건부 / Conditional | 차량번호입니다. 숫자 2~3자리 + 한글 1자 + 숫자 4자리이며, 앞에 지역명(한글 최대 2자)을 붙일 수 있습니다. 공백은 지우고 조회합니다. `vin`과 함께 보내지 않습니다. 예: `12가3456`, `서울12가3456` | Vehicle number. 2~3 digits + 1 Korean character + 4 digits, optionally prefixed with a region name (up to 2 Korean characters). Spaces are removed before the lookup. Do not send together with `vin`. Example: `12가3456`, `서울12가3456` |
| `vin` | string | 조건부 / Conditional | 차대번호 17자입니다. 영문과 숫자로 되어 있으며 `I`·`O`·`Q`는 쓰지 않습니다. 소문자와 공백은 대문자로 바꾸고 지워서 조회합니다. `car_no`와 함께 보내지 않습니다. 예: `KMHD341CBNU123456` | 17-character vehicle identification number. Made of letters and digits; `I`, `O`, and `Q` are not used. Lowercase letters are converted to uppercase and spaces are removed before the lookup. Do not send together with `car_no`. Example: `KMHD341CBNU123456` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "car_no": "12가3456",
      "vin": "",
      "recall_target": true,
      "recall_count": 1,
      "free_repair_count": 1,
      "recalls": [
        {
          "id": "100001",
          "type": "01",
          "title": "[예시자동차] 연료펌프 관련 리콜",
          "agency": "예시자동차(주)",
          "notice_date": "2026-10-01",
          "kind": "recall",
          "maker": "예시자동차(주)",
          "vehicle": "예시 세단",
          "part": "연료장치",
          "defect": "연료펌프 내부 부품 불량으로 주행 중 시동이 꺼질 수 있음",
          "fix": "연료펌프 점검 후 교환",
          "period": "2026-10-01 ~ 2028-09-30"
        }
      ],
      "free_repairs": [
        {
          "id": "200001",
          "type": "01",
          "title": "[예시자동차] 계기판 소프트웨어 무상 업데이트",
          "agency": "예시자동차(주)",
          "notice_date": "2026-08-11",
          "kind": "repair"
        }
      ],
      "checked_at": "2026-10-19T13:00:00.000Z"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 2100,
    "pl_id": 1234567
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.car_no` | string | 조회한 차량번호(공백 제거)입니다. 차대번호로 조회했으면 빈 문자열입니다. | Vehicle number queried (whitespace removed). Empty string if queried by VIN. |
| `data.result.vin` | string | 조회한 차대번호(대문자)입니다. 차량번호로 조회했으면 빈 문자열입니다. | VIN queried (uppercase). Empty string if queried by vehicle number. |
| `data.result.recall_target` | boolean | 리콜 또는 무상점검·수리 내역이 하나라도 있으면 true입니다. | true if there is at least one recall or free inspection/repair record. |
| `data.result.recall_count` | integer | 리콜 건수입니다. recalls[] 길이와 같습니다. | Number of recalls. Equals the length of recalls[]. |
| `data.result.free_repair_count` | integer | 무상점검·수리 건수입니다. free_repairs[] 길이와 같습니다. | Number of free inspections/repairs. Equals the length of free_repairs[]. |
| `data.result.recalls[]` | array | 리콜 내역입니다. 없으면 빈 배열입니다. | Recall records. Empty array if none. |
| `data.result.free_repairs[]` | array | 무상점검·수리 내역입니다. id·type·title·agency·notice_date·kind만 담으며 상세 항목은 없습니다. 없으면 빈 배열입니다. | Free inspection/repair records. Contains only id, type, title, agency, notice_date, and kind; no detail fields. Empty array if none. |
| `data.result.checked_at` | string | 내역을 확인한 시각(ISO 8601, UTC)입니다. 요청 시각보다 앞설 수 있습니다. | Time the records were checked (ISO 8601, UTC). May be earlier than the request time. |
| `data.success` | integer | 과금 여부입니다. 정상 조회(대상 없음 포함)면 1, 입력 오류·조회 실패면 0입니다. | Whether the call was billed. 1 for a normal lookup (including no matches), 0 for an input error or lookup failure. |
| `api.cost` | integer | 차감된 포인트입니다. 정상 조회면 리콜 대상이 없어도 차감되며, 실패하면 0입니다. | Points deducted. Deducted for a normal lookup even if there are no recalls; 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 과금되지 않은 응답은 -1입니다. 문의할 때 함께 알려 주세요. | Payment record number. -1 for a response that was not billed. Include it when contacting support. |


