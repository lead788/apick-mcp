# 실명 확인(이름·주민번호 일치) (Korean real-name verification by name and resident number)

**이름과 주민등록번호가 일치하는지 확인하는 실명 확인 API.**

**Check that a name matches a Korean resident registration number.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 이름·주민번호 일치 확인 | `name_rrn_auth` | Verify that a Korean name and resident registration number (RRN) match a real registered person. 성명과 주민등록번호의 일치 여부(실명 존재 여부)를 확인합니다. name, rrn1(앞 6자리), rrn2(뒤 7자리)를 모두 입력해야 합니다. 외국인은 kind=frgnr 로 보내고 rrn1·rrn2 에 외국인등록번호 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 이름·주민번호 일치 확인 / Name and resident number match check

- **하는 일 / Purpose**: 이름·주민번호 일치 확인 / Name and resident number match check. REST `POST /rest/name_rrn_auth`, 60P / 60 P.
- **필수 입력 / Required input**: `name`, `rrn1`, `rrn2`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `name` | string | 필수 / Required | 확인할 사람의 한글 성명입니다. 주민등록상 이름과 같아야 하며 공백 없이 보냅니다. 예: 홍길동 | Korean name of the person to verify. Must match the name on the resident registration; send without spaces. Example: 홍길동 |
| `rrn1` | string | 필수 / Required | 주민등록번호 앞 6자리입니다. 정확히 6자여야 합니다. 예: 900101 | First 6 digits of the resident registration number. Must be exactly 6 characters. Example: 900101 |
| `rrn2` | string | 필수 / Required | 주민등록번호 뒤 7자리입니다. 정확히 7자여야 하며 하이픈을 붙이지 않습니다. 외국인은 외국인등록번호 뒤 7자리를 넣습니다. 문서 예시는 뒷자리를 가린 값입니다. | Last 7 digits of the resident registration number. Must be exactly 7 characters with no hyphen. For foreigners, enter the last 7 digits of the foreign registration number. The documentation example uses a masked value. |
| `kind` | string | 선택 / Optional | 확인 대상 구분입니다. 생략하면 번호 뒷자리 첫 글자(5~8)로 자동 판별하며, 5~8은 외국인등록번호(`frgnr`), 그 밖은 내국인 주민등록번호(`ntv`)입니다. 허용 값: `ntv`, `frgnr`. | Type of the subject to verify. If omitted, it is detected automatically from the first digit (5~8) of the last part of the number: 5~8 is a foreign registration number (`frgnr`), anything else is a domestic resident registration number (`ntv`). Allowed values: `ntv`, `frgnr`. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": 1,
    "msg": "실명과 주민등록번호가 일치합니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 741,
    "pl_id": 1252133
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 실명 확인 결과 묶음입니다. 입력 오류면 result 대신 error 문구가 들어 있습니다. | Real-name verification result group. For input errors, an error message is returned instead of result. |
| `data.result` | integer | 실명 확인 결과입니다. 1일 때만 실명 확인 통과로 처리하세요.1: 이름과 주민등록번호(외국인은 외국인등록번호)가 일치0: 일치하지 않음-1: 확인하지 못함(잠시 후 다시 요청, 요금 차감 없음) | Real-name verification result. Treat it as passed only when it is 1.1: Name and resident registration number (alien registration number for foreigners) match0: Do not match-1: Could not verify (request again shortly, no charge) |
| `data.msg` | string | 결과 안내 문구입니다. kind와 result에 따라 다음 중 하나입니다.내국인 1: "실명과 주민등록번호가 일치합니다."내국인 0: "실명과 주민등록번호가 일치하지 않습니다."외국인 1: "실명과 외국인등록번호가 일치합니다."외국인 0: "실명... | Result message. One of the following depending on kind and result.Citizen 1: "실명과 주민등록번호가 일치합니다."Citizen 0: "실명과 주민등록번호가 일치하지 않습니다."Foreigner 1: "실명과 외국인등록번호가 일치합니다."Foreigner 0: "실명... |
| `data.error` | string | 입력 오류 문구입니다. 정상 응답에는 없으며, 어느 항목이 틀렸는지 대괄호 안에 적혀 있습니다. 예: "[rrn2] 입력 항목을 확인해 주세요." | Input error message. Absent from normal responses; the incorrect item is written in brackets. Example: "[rrn2] 입력 항목을 확인해 주세요." |
| `data.success` | integer | 처리 상태입니다. 1이면 결과가 확정된 정상 응답(요금 차감), 0이면 확인 실패나 입력 오류(차감 없음)입니다. | Processing status. 1 is a normal response with a confirmed result (charged); 0 is a verification failure or input error (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. true여도 실명 일치 여부는 data.result로 따로 확인해야 합니다. | Whether the request was received and processed normally. Even if true, check data.result separately for whether the real name matches. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. result가 -1이거나 입력 오류인 응답은 0입니다. | Points charged for this call. 0 for responses where result is -1 or there was an input error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | [name] 입력 항목을 확인해 주세요. |
| 400 | - | [rrn1] 입력 항목을 확인해 주세요. |
| 400 | - | [rrn2] 입력 항목을 확인해 주세요. |
| 400 | - | [kind] 입력 항목을 확인해 주세요. |
| 200 | - | (없음) `data.result` -1 |


