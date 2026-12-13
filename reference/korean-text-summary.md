# 텍스트 요약·다듬기 (Korean text summarization and polishing)

**긴 글을 요약하고 문장을 다듬는 API.**

**Summarize long Korean text and polish sentences.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 텍스트 요약 | `text_summary` | Summarize a long text (up to 100,000 characters) into a concise Korean summary. 입력 텍스트(최대 10만 자)의 핵심 내용을 간결하고 정확하게 요약합니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다. |
| 텍스트 다듬기 | `text_polish` | Polish a text (up to 100,000 characters) by fixing grammar, spelling, and awkward phrasing. 입력 텍스트(최대 10만 자)의 문법 오류, 맞춤법·오타, 어색한 표현, 문장 순서를 의미를 유지한 채 자연스럽게 다듬습니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 텍스트 요약 / Text summary generation

- **하는 일 / Purpose**: 텍스트 요약 / Text summary generation. REST `POST /rest/llm/text_summary`, 100P / 100 P.
- **필수 입력 / Required input**: `text`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/llm/text_polish \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"sample-text"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `text` | string | 필수 / Required | 요약할 원문. 1~100,000자(공백·줄바꿈 포함). | Original text to summarize. 1~100,000 characters (including spaces and line breaks). |
| `content` | string | 선택 / Optional | `text`와 같은 뜻의 다른 이름. `text`를 보내면 쓰지 않습니다. | Another name with the same meaning as `text`. Not used if `text` is sent. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "text": "국내 소비자 물가 상승률이 2개월 연속 2%대를 유지했으며, 신선식품 수급 불안은 남아 있지만 유가 하락으로 전반적 물가는 안정세라는 정부 평가가 나왔다.",
    "input_length": 96,
    "output_length": 83,
    "ic_id": null,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 100,
    "ms": 1832,
    "pl_id": 901234
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.text` | string | 요약문 | Summary |
| `data.input_length` | integer | 보낸 원문의 글자 수 | Character count of the submitted original text |
| `data.output_length` | integer | 요약문의 글자 수 | Character count of the summary |
| `data.result` | integer | 1 성공, 0 실패 | 1 success, 0 failure |
| `data.msg` | string | 실패 사유. 성공하면 빈 문자열 | Failure reason. Empty string on success |
| `api.cost` | integer | 차감된 포인트(최소 100). 실패하면 0 | Points deducted (minimum 100). 0 on failure |
| `api.pl_id` | integer | 포인트 사용 내역 번호 | Point usage record number |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | text required |
| 400 | - | 텍스트는 최대 100000자까지 입력 가능합니다. |
| 402 | - | 잔액 부족 (최소 100포인트 필요) |
| 500 | - | 서비스 설정 확인이 어렵습니다. |
| 502 | - | 외부 처리 서비스 응답 오류 |

### 텍스트 다듬기 / Polish and refine text

- **하는 일 / Purpose**: 텍스트 다듬기 / Polish and refine text. REST `POST /rest/llm/text_polish`, 100P / 100 P.
- **필수 입력 / Required input**: `text`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `text` | string | 필수 / Required | 다듬을 원문. 1~100,000자(공백·줄바꿈 포함). | Original text to polish. 1~100,000 characters (including spaces and line breaks). |
| `content` | string | 선택 / Optional | `text`와 같은 뜻의 다른 이름. `text`를 보내면 쓰지 않습니다. | Another name with the same meaning as `text`. Not used if `text` is sent. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "text": "어제 회의에서 결정된 내용은 다음과 같습니다. 첫째, 마감일을 일주일 연기하기로 했고, 둘째, 각자 담당할 기능을 정하기로 했습니다.",
    "input_length": 74,
    "output_length": 75,
    "ic_id": null,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 100,
    "ms": 2451,
    "pl_id": 901235
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.text` | string | 다듬은 글 | Polished text |
| `data.input_length` | integer | 보낸 원문의 글자 수 | Character count of the submitted original text |
| `data.output_length` | integer | 다듬은 글의 글자 수 | Character count of the polished text |
| `data.result` | integer | 1 성공, 0 실패 | 1 success, 0 failure |
| `data.msg` | string | 실패 사유. 성공하면 빈 문자열 | Failure reason. Empty string on success |
| `api.cost` | integer | 차감된 포인트(최소 100). 실패하면 0 | Points deducted (minimum 100). 0 on failure |
| `api.pl_id` | integer | 포인트 사용 내역 번호 | Point usage record number |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | text required |
| 400 | - | 텍스트는 최대 100000자까지 입력 가능합니다. |
| 402 | - | 잔액 부족 (최소 100포인트 필요) |
| 500 | - | 서비스 설정 확인이 어렵습니다. |
| 502 | - | 외부 처리 서비스 응답 오류 |


