# 동영상 MP3 추출·썸네일·워드클라우드 (Video audio extraction, thumbnails and word clouds)

**동영상에서 MP3와 미리보기 이미지를 뽑고 글에서 워드클라우드를 만드는 API.**

**Extract MP3 audio and preview images from video and build word clouds from text.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 동영상 MP3 추출 | `video_to_mp3` | Extract the audio track of a video file as an MP3 file. 동영상 파일에서 오디오를 추출해 MP3 파일로 반환합니다. |
| 동영상 미리보기 이미지 추출 | `extract_video_thumbnail` | Extract preview thumbnail images from a video at regular intervals and return them as a ZIP file. 동영상에서 일정 구간마다 미리보기 이미지를 추출해 ZIP 파일로 반환합니다. |
| 워드클라우드 생성 | `word_cloud` | Generate a word cloud image (JPEG) from input text, sizing each word by frequency. 입력 텍스트를 구성하는 단어의 중요도(빈도수)에 따라 서로 다른 크기의 단어로 이루어진 워드클라우드 이미지(JPEG)를 생성해 반환합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 동영상 MP3 추출 / Video MP3 extraction

- **하는 일 / Purpose**: 동영상 MP3 추출 / Video MP3 extraction. REST `POST /rest/video_to_mp3`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/extract_video_thumbnail \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"width":"sample-width","count":"sample-count"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `video_url` | string | 선택 / Optional | video_url | video_url |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 추출에 성공한 것입니다. | 1 means the extraction succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 동영상 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### 동영상 미리보기 이미지 추출 / Video preview image extraction

- **하는 일 / Purpose**: 동영상 미리보기 이미지 추출 / Video preview image extraction. REST `POST /rest/extract_video_thumbnail`, 10P / 10 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/word_cloud \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"sample-text"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `width` | string | 선택 / Optional | 이미지 가로 길이 (범위: 100 ~ 2000, 기본값 480). 세로 길이는 가로 비율에 따라 자동 계산 | Image width (range: 100 to 2000, default 480). Height is calculated automatically from the width ratio |
| `count` | string | 선택 / Optional | 추출할 이미지 개수 (범위: 0 ~ 200, 기본값 100) | Number of images to extract (range: 0 to 200, default 100) |
| `video_url` | string | 선택 / Optional | video_url | video_url |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 추출에 성공한 것입니다. | 1 means the extraction succeeded. |
| `video_duration` | number | 영상 재생시간(초)입니다. 요금 계산 기준이며, 장면 간격은 대략 이 값 ÷ count초입니다. | Video duration (seconds). It is the billing basis, and the interval between scenes is roughly this value ÷ count seconds. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 동영상 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### 워드클라우드 생성 / Word cloud generation

- **하는 일 / Purpose**: 워드클라우드 생성 / Word cloud generation. REST `POST /rest/word_cloud`, 10P / 10 P.
- **필수 입력 / Required input**: `text`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `text` | string | 필수 / Required | 워드클라우드를 생성할 텍스트 | Text to generate the word cloud from |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 생성에 성공한 것입니다. | 1 means the creation succeeded. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |


