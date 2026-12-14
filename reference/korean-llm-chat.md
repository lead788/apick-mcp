# LLM 채팅 API(모델 목록·대화) (Korean LLM chat API)

**여러 LLM 모델 목록을 조회하고 대화를 호출하는 API.**

**List available LLM models and call chat completions.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| LLM 채팅 호출 | `llm_chat` | Send a chat request to a selected LLM model and receive the assistant reply. 선택한 LLM 모델에 대화를 보내고 assistant 응답을 받습니다. 서버는 대화 히스토리를 보관하지 않는 stateless 방식 — 매 호출마다 전체 히스토리를 messages 로 전송하고, 응답의 compacted_messages 를 다음 턴의 mes |
| LLM 모델 목록·가격·컨텍스트 조회 | `llm_models` | List available text-generation LLM models with per-token pricing and max context. 텍스트 생성 모델 카탈로그를 반환합니다. 각 모델의 1M 토큰당 input/output 단가(포인트), 계열·크기·멀티모달 여부·태그·추천 용도(use_cases)·max_context 를 한 응답에 포함합니다. llm_chat Tool의 mode |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### LLM 채팅 호출 / LLM chat call

- **하는 일 / Purpose**: LLM 채팅 호출 / LLM chat call. REST `POST /rest/llm/chat`, 5P / 5 P.
- **필수 입력 / Required input**: `model`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/llm/models \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"family":"sample-family","tag":"sample-tag"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `model` | string | 필수 / Required | 모델 id (llm_models Tool로 조회 가능, 예: openai/gpt-oss-120b) | Model id (can be looked up with the llm_models Tool, e.g., openai/gpt-oss-120b) |
| `messages` | string | 선택 / Optional | OpenAI 형식 [{role, content}] 배열. role 은 'system'/'user'/'assistant'. content 와 둘 중 하나는 필수, 동시 지정 시 messages 우선. 멀티턴 대화는 응답의 compacted_messages 를 다음 턴에 그대로 전송 | OpenAI-format array of [{role, content}]. role is 'system'/'user'/'assistant'. Either this or content is required; if both are given, messages takes precedence. For multi-turn conversations, send the response's compacted_messages as-is on the next turn |
| `content` | string | 선택 / Optional | 단발 입력 — 사용자 메시지 한 건만 보내는 간편 형태. messages 와 둘 중 하나는 필수 | Single-shot input - a simple form that sends just one user message. Either this or messages is required |
| `system` | string | 선택 / Optional | system 프롬프트 (역할·페르소나·정책·배경지식). 미지정 시 기본 한국어 어시스턴트 프롬프트가 적용됩니다 | System prompt (role, persona, policy, background knowledge). If not specified, the default Korean assistant prompt is applied |
| `compact` | string | 선택 / Optional | 히스토리 압축 옵션 { strategy: 'none'(기본) / 'sliding_window' / 'relevance', window_pairs: 유지할 user/assistant 페어 수 (기본 10, 최소 1) }. relevance 는 최근 대화와 함께 최신 질문에 필요한 이전 대화를 골라 남긴다. 긴 대화의 input 토큰 누적 방지 | History compaction options { strategy: 'none' (default) / 'sliding_window' / 'relevance', window_pairs: number of user/assistant pairs to keep (default 10, minimum 1) }. relevance keeps the recent conversation along with earlier turns needed for the latest question. Prevents input token buildup in long conversations |
| `temperature` | number | 선택 / Optional | 출력 다양성 0.0~2.0. 낮을수록 재현성, 높을수록 창의성 (미지정 시 모델 기본값) | Output diversity 0.0 to 2.0. Lower is more reproducible, higher is more creative (model default if not specified) |
| `max_tokens` | integer | 선택 / Optional | 응답 최대 토큰. 미지정 시 모델 컨텍스트 기반 안전 상한으로 자동 설정, 명시한 값은 클램프 없이 그대로 적용 | Maximum response tokens. If not specified, automatically set to a safe limit based on the model context; an explicit value is applied as-is without clamping |
| `speed` | string | 선택 / Optional | 응답 속도/추론 깊이 — 'fast'(얕게, 빠름) / 'medium' / 'slow'(깊게, 느림). 한글 '빠름'/'중간'/'느림' 허용. 추론 특화 모델에서 효과가 큽니다 | Response speed / reasoning depth - 'fast' (shallow, quick) / 'medium' / 'slow' (deep, slow). Korean '빠름'/'중간'/'느림' are accepted. Most effective on reasoning-specialized models |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "model": "meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo",
    "message": {
      "role": "assistant",
      "content": "반갑습니다. 질문에 답하고 글을 정리해 드리는 AI 도우미입니다."
    },
    "usage": {
      "prompt_tokens": 62,
      "completion_tokens": 20,
      "total_tokens": 82
    },
    "compacted_messages": [
      {
        "role": "system",
        "content": "당신은 한국어 AI 어시스턴트입니다. 모든 답변은 한국어로 작성합니다. 사용자가 명시적으로 다른 언어를 요청한 경우에만 해당 언어로 응답합니다. 답변은 명확하고 간결하게, 필요한 경우 Markdown 서식(목록·코드 블록·굵은 글씨)을 활용합니다."
      },
      {
        "role": "user",
        "content": "한 문장으로 자기소개 해 줘."
      }
    ],
    "ic_id": null,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 5,
    "ms": 482,
    "pl_id": 12345
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.model` | string | 답변한 모델 ID | ID of the model that answered |
| `data.message.role` | string | 항상 assistant | Always assistant |
| `data.message.content` | string | 답변 본문 | Answer body |
| `data.usage.prompt_tokens` | integer | 입력 토큰 수(입력 단가 적용) | Number of input tokens (input rate applies) |
| `data.usage.completion_tokens` | integer | 출력 토큰 수(출력 단가 적용) | Number of output tokens (output rate applies) |
| `data.usage.total_tokens` | integer | 입력 + 출력 토큰 수 | Input + output token count |
| `data.usage.reasoning_tokens` | integer | 생각에 쓴 토큰 수. completion_tokens에 이미 들어 있습니다. 생각하는 모델에서만 나옵니다. | Number of tokens used for thinking. Already included in completion_tokens. Returned only for reasoning models. |
| `data.message.reasoning_content` | string | include_reasoning=true일 때 생각 과정 | Reasoning process when include_reasoning=true |
| `data.compacted_messages` | array | 다음 요청의 messages로 그대로 보낼 대화 기록. compact를 적용한 기록 끝에 이번 답변이 붙어 있습니다. session_id를 보낸 요청에는 없습니다. | Conversation history to send as-is in messages of the next request. The current answer is appended to the end of the history with compact applied. Not present in requests that sent session_id. |
| `data.session.session_id` | string | 세션 대화일 때 그 세션 ID | Session ID for a session conversation |
| `data.session.saved` | boolean | 이번 질문·답변을 세션에 저장했으면 true. false면 답변은 정상이지만 세션에는 남지 않았으니 다음 요청에 이번 내용을 함께 보내세요. | true if this question and answer were saved to the session. If false, the answer is valid but was not saved to the session, so send this exchange along with your next request. |
| `data.session.message_count` | integer | 세션에 저장된 메시지 수(system 제외) | Number of messages saved in the session (excluding system) |
| `data.session.expires_at` | string | 세션이 지워지는 시각(ISO 8601). 대화할 때마다 7일 뒤로 늘어납니다. | Time the session is deleted (ISO 8601). Extended to 7 days later with each conversation. |
| `data.result` | integer | 1 성공, 0 실패 | 1 success, 0 failure |
| `data.msg` | string | 실패 사유. 성공하면 빈 문자열 | Failure reason. Empty string on success |
| `data.hint` | string | 잘못된 model·speed·compact 값으로 실패했을 때 고치는 방법 | How to fix it when the request failed because of an invalid model, speed, or compact value |
| `data.retryable` | boolean | 502 실패에서 true면 잠시 후 같은 요청을 다시 보내도 됩니다. | If true on a 502 failure, you may resend the same request after a short while. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트. 실패하면 0 | Points charged for this request. 0 on failure |
| `api.ms` | integer | 처리 시간(밀리초) | Processing time (milliseconds) |
| `api.pl_id` | integer | 포인트 사용 내역 번호 | Point usage record number |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | model required |
| 400 | - | unsupported model (text-generation 카탈로그 외) |
| 400 | - | content/message/messages required |
| 400 | - | unsupported speed |
| 400 | - | unknown compact.strategy |
| 400 | - | 세션 대화의 messages[] 에는 role:system 을 넣지 않습니다. |
| 404 | - | 세션을 찾을 수 없습니다. … |
| 409 | - | 이 세션은 다른 요청을 처리하는 중입니다. … |
| 400 | - | thinking_effort 는 'low' / 'high' / 'max' 만 허용 |
| 402 | - | 잔액 부족 (최소 1포인트 필요) |
| 402 | - | 잔액 부족 (진행 중인 요청의 예상 청구를 뺀 사용 가능 …) |
| 402 | - | payment failed after call |
| 500 | - | 서비스 설정 확인이 어렵습니다. |
| 503 | - | 현재 이용 요금 확인이 어렵습니다. … |
| 502 | - | 외부 처리 서비스 응답 오류 |

### LLM 모델 목록·가격·컨텍스트 조회 / LLM model list, price and context lookup

- **하는 일 / Purpose**: LLM 모델 목록·가격·컨텍스트 조회 / LLM model list, price and context lookup. REST `POST /rest/llm/models`, 0P / 0 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `family` | string | 선택 / Optional | 모델 계열 필터 (deepseek, qwen, glm, google, nvidia, llama, mistral, gpt-oss, moonshot, seed, mimo, phi) | Model family filter (deepseek, qwen, glm, google, nvidia, llama, mistral, gpt-oss, moonshot, seed, mimo, phi) |
| `tag` | string | 선택 / Optional | 특수 태그 필터 — 'reasoning'(추론 특화) / 'coder'(코딩 특화) | Special tag filter - 'reasoning' (reasoning-specialized) / 'coder' (coding-specialized) |
| `use_case` | string | 선택 / Optional | 추천 용도 필터 — 'general' / 'reasoning' / 'coding' / 'multimodal' / 'economy' | Recommended use filter - 'general' / 'reasoning' / 'coding' / 'multimodal' / 'economy' |
| `multimodal` | boolean | 선택 / Optional | 멀티모달(이미지 이해) 지원 여부 필터 (true/false) | Filter by multimodal (image understanding) support (true/false) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "count": 1,
    "currency": "POINT",
    "price_unit": "1,000,000 토큰당 포인트 (input/output 별도 단가, 1포인트 = 1원, 부가세별도)",
    "billing_rule": "실제 입력·캐시·출력 토큰 사용량에 모델별 단가(price)를 곱하고 요청 합계에서 한 번 올림합니다. 사용량 미확정은 정산 보류합니다.",
    "token_mapping": {
      "prompt_tokens": "input",
      "completion_tokens": "output"
    },
    "examples": [],
    "models": [
      {
        "id": "meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo",
        "family": "llama",
        "size": "8B",
        "multimodal": false,
        "tag": null,
        "use_cases": [
          "economy"
        ],
        "price": {
          "input_point_per_1m": 92.3,
          "output_point_per_1m": 184.6,
          "cached_input_point_per_1m": 92.3,
          "checked_at": "2026-10-20T00:00:00.000Z",
          "available": true
        },
        "max_context": 131072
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
    "ms": 14,
    "pl_id": null
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.count` | integer | 조건에 맞는 모델 수 | Number of models matching the conditions |
| `data.currency` | string | 항상 POINT. 1포인트 = 1원(부가세 별도) | Always POINT. 1 point = 1 KRW (VAT excluded) |
| `data.price_unit` | string | 단가 단위 설명 | Description of the rate unit |
| `data.billing_rule` | string | 정산 규칙 요약 | Summary of the billing rules |
| `data.token_mapping` | object | 대화 응답의 usage.prompt_tokens는 입력, usage.completion_tokens는 출력 단가로 계산한다는 뜻입니다. | Means that usage.prompt_tokens in the chat response is billed at the input rate and usage.completion_tokens at the output rate. |
| `data.models[].id` | string | 대화 API의 model에 그대로 넣는 값 | Value to put as-is into model of the chat API |
| `data.models[].family` | string | 모델 계열 | Model family |
| `data.models[].size` | string | 크기 표시. 예: 8B, 35B-MoE, flagship | Size label. e.g. 8B, 35B-MoE, flagship |
| `data.models[].multimodal` | boolean | 이미지 입력 지원 여부 | Whether image input is supported |
| `data.models[].tag` | string | reasoning, coder 또는 null | reasoning, coder, or null |
| `data.models[].use_cases` | array | 추천 용도 목록 | List of recommended uses |
| `data.models[].max_context` | integer | 모델이 한 번에 받을 수 있는 최대 토큰 수(대화 기록 전체 포함). 확인할 수 없으면 null입니다. | Maximum number of tokens the model can receive at once (including the entire conversation history). null if it cannot be determined. |
| `api.cost` | integer | 항상 0 | Always 0 |


