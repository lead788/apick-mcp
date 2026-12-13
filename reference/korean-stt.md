# 음성 텍스트 변환(STT) (Korean speech-to-text)

**오디오 파일을 텍스트로 변환하는 API.**

**Transcribe audio files to text.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 오디오 텍스트 변환 | `stt` | Convert a speech audio file to text (STT). 음성 파일을 텍스트로 변환합니다. MP3, WAV, WMV 파일을 지원하며, 변환된 텍스트를 JSON으로 반환합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 오디오 텍스트 변환 / Audio to text conversion

- **하는 일 / Purpose**: 오디오 텍스트 변환 / Audio to text conversion. REST `POST /rest/stt`, 50P / 50 P.
- **필수 입력 / Required input**: `audio`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `audio` | file | 필수 / Required | 텍스트로 바꿀 음성 파일 한 개입니다(mp3, wmv, wav). | A single audio file to convert to text (mp3, wmv, wav). |
| `language` | string | 선택 / Optional | 음성의 언어 코드입니다. 생략하면 `ko`입니다. 실제 언어와 다르게 지정하면 결과가 부정확해집니다. | Language code of the audio. Defaults to `ko` if omitted. Specifying a language different from the actual one makes the result inaccurate. |
| `artifact_filter` | string | 선택 / Optional | 무음·음악·잡음 구간에 실제로 말하지 않은 문구가 섞였을 때의 처리입니다. `flag`: 의심 구간에 `suspect: true` 표시, `remove`: 의심 구간을 결과에서 빼고 `text`를 다시 구성. 생략하면 처리하지 않습니다. | Handling of phrases that were not actually spoken but appear in silent, music, or noisy segments. `flag`: mark suspect segments with `suspect: true`; `remove`: drop suspect segments from the result and rebuild `text`. No handling if omitted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "text": " 절기상 대설인 오늘은 일교차를 유의하셔야겠습니다. 현재 서울 기온 1.3도로 어제 같은 시간보다 다소 공기가 차가워졌는데요. 날씨였습니다.",
    "segments": [
      {
        "id": 0,
        "start": 0,
        "end": 2.5,
        "text": " 절기상 대설인 오늘은 일교차를 유의하셔야겠습니다."
      },
      {
        "id": 1,
        "start": 3.74,
        "end": 7.24,
        "text": " 현재 서울 기온 1.3도로 어제 같은 시간보다 다소 공기가 차가워졌는데요."
      }
    ],
    "language": "ko",
    "duration": 71.088,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 150,
    "ms": 7929,
    "pl_id": 1595684
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 변환 결과 | Conversion result |
| `data.text` | string | 전체 텍스트입니다. 앞에 공백이 붙어 올 수 있으니 필요하면 trim 하세요. | Full text. It may have leading whitespace; trim if needed. |
| `data.segments` | array | 말한 구간별 결과입니다. 시간 순서입니다. | Results per spoken segment, in chronological order. |
| `data.segments[].id` | integer | 구간 번호(0부터)입니다. | Segment number (starting from 0). |
| `data.segments[].start` | number | 구간 시작 시각(초)입니다. | Segment start time (seconds). |
| `data.segments[].end` | number | 구간 끝 시각(초)입니다. | Segment end time (seconds). |
| `data.segments[].text` | string | 구간의 텍스트입니다. | Text of the segment. |
| `data.segments[].suspect` | boolean | 비음성 문구로 의심되는 구간이면 true입니다. artifact_filter=flag일 때만 담깁니다. | true if the segment is suspected to be non-speech text. Included only when artifact_filter=flag. |
| `data.language` | string | 변환에 사용한 언어 코드입니다. | Language code used for the conversion. |
| `data.duration` | number | 파일 재생시간(초)입니다. 요금 계산 기준입니다. | File duration (seconds). Basis for billing. |
| `data.artifact_filter` | object | 비음성 문구 처리 결과입니다. artifact_filter를 보냈을 때만 담깁니다. | Result of non-speech text handling. Included only when artifact_filter was sent. |
| `data.artifact_filter.mode` | string | 요청한 값 flag 또는 remove입니다. | The requested value, flag or remove. |
| `data.artifact_filter.applied` | boolean | 처리가 적용됐는지 여부입니다. false면 원래 결과 그대로입니다. | Whether the handling was applied. If false, the result is unchanged. |
| `data.artifact_filter.suspect_count` | integer | 표시한 구간 수입니다(flag). | Number of segments flagged (flag). |
| `data.artifact_filter.removed` | integer | 뺀 구간 수입니다(remove). 남은 구간의 id는 바뀌지 않으므로 번호가 건너뛸 수 있습니다. | Number of segments removed (remove). IDs of remaining segments do not change, so numbering may have gaps. |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | mp3, wmv, wav 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | artifact_filter 값이 올바르지 않습니다. flag 또는 remove 만 허용됩니다. |
| 424 | - | 재생시간이 2시간을 초과합니다. 2시간 이내의 오디오 파일만 허용됩니다. |
| 408 | - | 처리 시간 초과로 실패했습니다. |


