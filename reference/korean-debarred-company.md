# 부정당제재 업체 조회 (Korean debarred company check)

**거래·계약 전에 부정당제재(입찰 참가 제한) 업체인지 확인하는 API.**

**Check whether a Korean company is on the debarment (bid restriction) list before contracting.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 부정당제재 업체 조회 | `debarred_company` | Check whether a Korean business registration number currently has active debarment sanctions in public procurement, with sanction details. 사업자등록번호로 조회 시점에 유효한 부정당제재 여부를 확인합니다. 만료·해제 이력은 제공하지 않으며, 제재가 없으면 no_active_sancti |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 부정당제재 업체 조회 / Debarred company lookup

- **하는 일 / Purpose**: 부정당제재 업체 조회 / Debarred company lookup. REST `POST /rest/debarred_company`, 10P / 10 P.
- **필수 입력 / Required input**: `bizno`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `bizno` | string | 필수 / Required | 확인할 사업자등록번호 10자리입니다. 하이픈을 붙여도 됩니다. 예: `123-45-67890` | 10-digit business registration number to verify. Hyphens are allowed. Example: `123-45-67890` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "business_no": "1234567890",
    "checked_at": "2026-11-17T12:00:00.000Z",
    "status": "no_active_sanctions",
    "count": 0,
    "sanctions": [],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 402,
    "pl_id": 1252137
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.business_no` | string | 조회한 사업자등록번호입니다. | Queried business registration number. |
| `data.checked_at` | string | 조회 시각(ISO 8601)입니다. | Lookup time (ISO 8601). |
| `data.status` | string | active_sanctions_found(유효 제재 있음) 또는 no_active_sanctions(없음)입니다. | active_sanctions_found (valid sanctions exist) or no_active_sanctions (none). |
| `data.count` | integer | 제재 건수입니다. | Number of sanctions. |
| `data.sanctions[]` | array | 유효 제재 목록입니다. | List of valid sanctions. |
| `data.sanctions[].number` | string | 제재 번호입니다. 없으면 null입니다. | Sanction number. null if none. |
| `data.sanctions[].name` | string | 제재명입니다. 없으면 null입니다. | Sanction name. null if none. |
| `data.sanctions[].agency` | string | 제재 기관입니다. 없으면 null입니다. | Sanctioning authority. null if none. |
| `data.sanctions[].start_date` | string | 제재 시작일입니다. 없으면 null입니다. | Sanction start date. null if none. |
| `data.sanctions[].end_date` | string | 제재 종료일입니다. 없으면 null입니다. | Sanction end date. null if none. |
| `data.sanctions[].basis` | string | 제재 근거입니다. 없으면 null입니다. | Sanction basis. null if none. |
| `data.success` | integer | 1이면 정상 조회입니다. | 1 means a normal lookup. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0 입니다. | Points charged. 0 on failure. |


