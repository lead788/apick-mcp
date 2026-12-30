# LLM 대화 세션 관리 (LLM conversation session management)

**대화 맥락을 서버에 저장하며 이어가는 LLM 대화 세션을 관리하는 API.**

**Manage persistent LLM conversation sessions.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| LLM 대화 세션 만들기 | `llm_sessions` | Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can continue a conversation with only session_id and the new question. 대화 기록을 서버에 맡기는 세션을 만들고 목록·조회·초기화·삭제합니다. 세션을 만든 뒤 llm_chat |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### LLM 대화 세션 만들기 / Create LLM conversation session

- **하는 일 / Purpose**: LLM 대화 세션 만들기 / Create LLM conversation session. REST `POST /rest/llm/sessions/create`, 0P / 0 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `session_id` | string | 조건부 / Conditional | 세션 ID(`llms_`로 시작). `get`·`reset`·`delete`에서 필수입니다. | Session ID (starts with `llms_`). Required for `get`, `reset`, and `delete`. |
| `system` | string | 선택 / Optional | 대화 전체에 적용할 지시문(최대 100,000자). `create`에서 저장하고, `reset`에서 보내면 바꿉니다. 비워 두면 한국어로 답하도록 하는 기본 지시문을 씁니다. | Instruction applied to the whole conversation (up to 100,000 characters). Saved on `create`, and replaced if sent on `reset`. If left empty, the default instruction to answer in Korean is used. |
| `title` | string | 선택 / Optional | `create`에서 붙이는 세션 이름(최대 100자). 생략하면 첫 질문 앞부분으로 정해집니다. | Session name set on `create` (up to 100 characters). If omitted, it is set from the beginning of the first question. |
| `model` | string | 선택 / Optional | `create`에서 기록해 둘 모델 ID. 실제 대화의 모델은 대화 요청의 `model`이 정합니다. | Model ID to record on `create`. The model used in the actual conversation is determined by the `model` of the conversation request. |
| `limit` | integer | 선택 / Optional | `list`에서 받을 개수. 기본 20, 최대 100. | Number of items to receive on `list`. Default 20, max 100. |
| `offset` | integer | 선택 / Optional | `list`에서 건너뛸 개수. 기본 0. 최근에 쓴 세션부터 정렬됩니다. | Number of items to skip on `list`. Default 0. Sorted starting from the most recently used sessions. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "session_id": "llms_0f1e2d3c4b5a69788796a5b4",
    "title": "반품 상담",
    "model": "MODEL_ID",
    "message_count": 2,
    "created_at": "2026-10-27T01:00:00.000Z",
    "updated_at": "2026-10-27T01:02:10.000Z",
    "expires_at": "2026-11-03T01:02:10.000Z",
    "system": "당신은 쇼핑몰 반품 상담원입니다. 존댓말로 짧게 답합니다.",
    "messages": [
      {
        "role": "user",
        "content": "어제 받은 상품을 반품하고 싶어요."
      },
      {
        "role": "assistant",
        "content": "불편을 드려 죄송합니다. 주문번호를 알려 주시면 반품 접수를 도와드리겠습니다."
      }
    ],
    "ic_id": null,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 0,
    "ms": 12,
    "pl_id": null
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.session_id` | string | 세션 ID(create·get·reset·delete) | Session ID (create·get·reset·delete) |
| `data.title` | string | 세션 이름 | Session name |
| `data.model` | string | 마지막 대화에 쓴 모델 ID | ID of the model used in the last conversation |
| `data.message_count` | integer | 저장된 메시지 수(system 제외) | Number of saved messages (excluding system) |
| `data.created_at` | string | 만든 시각(ISO 8601) | Creation time (ISO 8601) |
| `data.updated_at` | string | 마지막으로 대화한 시각 | Time of the last conversation |
| `data.expires_at` | string | 자동으로 지워지는 시각 | Time the session is automatically deleted |
| `data.system` | string | 저장된 지시문(get·reset). 비어 있으면 기본 지시문을 씁니다. | Saved instructions (get·reset). If empty, the default instructions are used. |
| `data.messages` | array | 저장된 대화(get·reset). role·content 순서대로 들어 있습니다. | Saved conversation (get·reset). Contained in role·content order. |
| `data.sessions` | array | list의 세션 목록. 항목마다 위의 session_id~expires_at가 있고 대화 내용은 없습니다. | Session list for list. Each item has session_id through expires_at above, without the conversation content. |
| `data.total` | integer | list에서 보관 중인 전체 세션 수 | Total number of sessions retained, for list |
| `data.deleted` | boolean | delete 성공 시 true | true when delete succeeds |
| `api.cost` | integer | 항상 0 | Always 0 |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | SESSION_ID_REQUIRED |
| 400 | - | UNSUPPORTED_MODEL |
| 400 | - | SESSION_SYSTEM_TOO_LONG |
| 401 | - | - |
| 404 | - | SESSION_NOT_FOUND |
| 409 | - | SESSION_BUSY |
| 409 | - | SESSION_LIMIT |
| 503 | - | SESSION_UNAVAILABLE |


