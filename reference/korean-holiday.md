# 공휴일·특일 조회 (Korean public holiday lookup)

**대한민국 공휴일과 특일 정보를 조회하는 API.**

**Look up Korean public holidays and special days.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 공휴일 조회 | `holiday_info` | Look up Korean public holidays for a given year and month. 해당 년월의 대한민국 공휴일 정보를 조회합니다. 영업일 계산, 일정 관리 등에 사용합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 공휴일 조회 / Public holiday lookup

- **하는 일 / Purpose**: 공휴일 조회 / Public holiday lookup. REST `POST /rest/holiday_info`, 10P / 10 P.
- **필수 입력 / Required input**: `year`, `month`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `year` | string | 필수 / Required | 조회할 연도입니다. 1900~2200 사이 4자리 숫자입니다. 예: `2026`. | Year to look up. A 4-digit number between 1900 and 2200. Example: `2026`. |
| `month` | string | 필수 / Required | 조회할 월입니다. 1~12 사이 숫자이며 `2`와 `02` 모두 받습니다. | Month to look up. A number between 1 and 12; both `2` and `02` are accepted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": [
      {
        "date": "20240209",
        "dateName": "설날",
        "isHoliday": "Y",
        "locdate": 20240209
      },
      {
        "date": "20240210",
        "dateName": "설날",
        "isHoliday": "Y",
        "locdate": 20240210
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 741,
    "pl_id": 1252133
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result[]` | array | 그 달의 공휴일 목록입니다. 날짜 순으로 옵니다. 공휴일이 없는 달은 빈 배열입니다. | List of holidays for that month, in date order. Empty array for months with no holidays. |
| `data.result[].date` | string | 공휴일 날짜 YYYYMMDD입니다. | Holiday date YYYYMMDD. |
| `data.result[].dateName` | string | 공휴일 이름입니다. 예: 설날, 대체공휴일(설날). | Holiday name. Example: 설날, 대체공휴일(설날). |
| `data.result[].isHoliday` | string | 공휴일이면 Y입니다. | Y if it is a holiday. |
| `data.result[].locdate` | integer | date와 같은 날짜를 숫자로 담은 값입니다. 날짜 비교에는 date를 쓰세요. | The same date as date, as a number. Use date for date comparisons. |
| `data.success` | integer | 1이면 정상 조회입니다. | 1 means a normal lookup. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0 입니다. | Points charged. 0 on failure. |


