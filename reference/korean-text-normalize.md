# 한글 표기 정규화(숫자·단위 읽기) (Korean text normalization for speech)

**숫자·단위·영문이 섞인 글을 읽는 소리 그대로의 한글 표기로 바꾸는 API.**

**Normalize Korean text with numbers, units and English into spoken-form Hangul.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 한글 표기 정규화 | `text_pronunciation` | Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5마리 → 다섯 마리, 400km → 사백 킬로미터). 숫자·단위·기호·영문이 섞인 한국어 문장을 음성 합성기가 정확히 읽을 수 있는 한글 문장으로 바꿉니다. TTS |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 한글 표기 정규화 / Korean text notation normalization

- **하는 일 / Purpose**: 한글 표기 정규화 / Korean text notation normalization. REST `POST /rest/llm/text_pronunciation`, 20P / 20 P.
- **필수 입력 / Required input**: `text`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `text` | string | 필수 / Required | 변환할 원문. 앞뒤 공백을 뺀 길이 1자부터 최대 2,000자. 더 긴 글은 문단 단위로 나눠 보내세요. | Source text to convert. 1 to 2,000 characters excluding leading and trailing spaces. Split longer text by paragraph before sending. |
| `mode` | string | 선택 / Optional | 생략하세요. 보낸다면 `normalize`만 허용하며, 다른 값은 400(`unsupported mode`)입니다. | Omit this. If sent, only `normalize` is allowed; any other value returns 400 (`unsupported mode`). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "text": "서울에서 부산까지는 다섯 시간이 넘게 걸리고 거리는 사백 킬로미터쯤 된다. 오 번 버스를 타고 가서 버튼을 다섯 번 누르세요.",
    "input_length": 63,
    "output_length": 70,
    "ic_id": null,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 2874,
    "pl_id": 901236
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.text` | string | 변환된 문장 | Converted sentence |
| `data.input_length` | integer | 과금 기준 글자 수(앞뒤 공백 제외) | Number of characters used for billing (excluding leading and trailing whitespace) |
| `data.output_length` | integer | 변환된 문장의 글자 수 | Number of characters in the converted sentence |
| `data.result` | integer | 1 성공, 0 실패 | 1 success, 0 failure |
| `data.msg` | string | 실패 사유. 성공하면 빈 문자열 | Failure reason. Empty string on success |
| `api.cost` | integer | 차감된 포인트. 실패하면 0 | Points charged. 0 on failure |
| `api.pl_id` | integer | 포인트 사용 내역 번호 | Point usage record number |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | text required |
| 400 | - | 텍스트는 최대 2000자까지 입력 가능합니다. |
| 400 | - | unsupported mode |
| 402 | - | 잔액 부족 (최소 N포인트 필요) |
| 500 | - | 서비스 설정 확인이 어렵습니다. |
| 502 | - | 외부 처리 서비스 응답 오류 |


