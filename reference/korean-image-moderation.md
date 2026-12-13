# 이미지 유해성 탐지와 유사도 비교 (Image moderation and similarity)

**이미지의 선정적 콘텐츠 여부를 탐지하고 두 이미지의 유사도를 비교하는 API.**

**Detect NSFW content in images and compare similarity between two images.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 선정적 이미지 탐지 | `nsfw_detection` | Detect whether an image contains NSFW (violent or sexually explicit) content and return an nsfw_score. 이미지가 NSFW(폭력적·선정적) 콘텐츠인지 탐지해 nsfw_score 를 반환합니다. detail=1 입력 시 세부 판정 결과를 함께 반환합니다. |
| 이미지 유사도 비교 | `image_similarity` | Compare a base image with another image and return a similarity score. 기준 이미지와 비교 대상 이미지의 유사도를 분석해 점수를 반환합니다. 원본 검증, 중복 이미지 탐지 등에 사용합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 선정적 이미지 탐지 / Explicit image detection

- **하는 일 / Purpose**: 선정적 이미지 탐지 / Explicit image detection. REST `POST /rest/nsfw_detection`, 10P / 10 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/image_similarity \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg \
  -F compare_image1=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 검사할 이미지 파일 한 장입니다. | A single image file to check. |
| `detail` | string | 선택 / Optional | `1`이면 세부 판정 값을 `data.detail`에 함께 담습니다. 생략하거나 `0`이면 `nsfw_score`만 돌려줍니다. | If `1`, detailed judgment values are also included in `data.detail`. If omitted or `0`, only `nsfw_score` is returned. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "nsfw_score": 0.128645,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 60,
    "pl_id": 25759686
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 판정 결과 | Decision result |
| `data.nsfw_score` | number | NSFW 이미지일 가능성 0~1. 1에 가까울수록 선정적·폭력적일 가능성이 높습니다. | Probability 0-1 that the image is NSFW. The closer to 1, the more likely it is explicit or violent. |
| `data.detail` | object | detail=1로 요청했을 때만 포함되는 세부 판정 값입니다. nsfw_score도 함께 들어 있습니다. 판정에는 nsfw_score를 기준으로 쓰세요. | Detailed decision values, included only when requested with detail=1. nsfw_score is also included. Use nsfw_score as the basis for decisions. |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### 이미지 유사도 비교 / Image similarity comparison

- **하는 일 / Purpose**: 이미지 유사도 비교 / Image similarity comparison. REST `POST /rest/image_similarity`, 10P / 10 P.
- **필수 입력 / Required input**: `image`, `compare_image1`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 기준 이미지 한 장입니다. | Reference image, one file. |
| `compare_image1` | file | 필수 / Required | 첫 번째 비교 이미지입니다. | First image to compare. |
| `compare_image2` | file | 선택 / Optional | 두 번째 비교 이미지입니다. 더 비교하려면 `compare_image3`, `compare_image4` … 처럼 번호를 이어서 보냅니다(최대 1,000장). | Second image to compare. To compare more, continue the numbering as `compare_image3`, `compare_image4`, ... (up to 1,000 images). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "output": {
      "compare_image1": 0.8199545438545536,
      "compare_image2": 0.5330405783587735,
      "compare_image3": 0.9999999852726211
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 16,
    "ms": 1023,
    "pl_id": 1237778
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 비교 결과 | Comparison result |
| `data.output` | object | 비교 이미지 필드 이름(compare_image1, compare_image2 …)을 키로, 기준 이미지와의 유사도 0~1을 값으로 담은 객체입니다. 1에 가까울수록 비슷하며, 보낸 비교 이미지 수만큼 키가 있습니다. | Object keyed by comparison image field name (compare_image1, compare_image2, ...), with the similarity 0-1 to the reference image as the value. Closer to 1 means more similar. It has as many keys as comparison images sent. |
| `data.output.compare_image{n}` | number | n번째 비교 이미지의 유사도 0~1입니다. 1에 가까울수록 비슷합니다. | Similarity 0-1 of the nth comparison image. Closer to 1 means more similar. |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 비교대상 이미지는 최대 1000개 까지 입력 가능합니다. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |


