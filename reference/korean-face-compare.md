# 얼굴 인식·유사도·모자이크 (Face detection, similarity and blur)

**이미지 속 얼굴을 인식하고 두 얼굴의 유사도를 비교하며 모자이크 처리하는 API.**

**Detect faces, compare two faces and blur faces in images.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 얼굴 유사도 비교 | `face_similarity` | Compare the main face in a reference image with the face in another image and return a 0-1 similarity score, a match decision and a level (high/medium/low). Use it to check an ID card photo against a selfie. 기준 사진과 비교 사진 |
| 이미지 얼굴 인식 | `face_detection` | Detect faces in an image and return their coordinates. 이미지 파일에서 얼굴을 인식해 해당 좌표를 반환합니다. use_feature=1 입력 시 얼굴 특징 정보를 함께 반환합니다. |
| 얼굴 모자이크 처리 | `face_blur` | Detect faces in an image and blur (mosaic) them. 이미지 파일에서 얼굴을 인식해 해당 영역을 모자이크 처리한 이미지(JPEG)를 반환합니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 얼굴 유사도 비교 / Face similarity comparison

- **하는 일 / Purpose**: 얼굴 유사도 비교 / Face similarity comparison. REST `POST /rest/face_similarity`, 10P / 10 P.
- **필수 입력 / Required input**: `image`, `compare_image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/face_detection \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 기준 사진입니다. 신분증 사진이나 등록된 회원 사진을 보냅니다. | Reference photo. Send an ID photo or a registered member photo. |
| `compare_image` | file | 필수 / Required | 비교 사진입니다. 지금 찍은 셀피를 보냅니다. 여러 장을 비교하려면 아래 번호 붙은 이름을 함께 쓰거나 대신 씁니다. | Comparison photo. Send the selfie just taken. To compare several, use the numbered names below together or instead. |
| `compare_image1` | file | 선택 / Optional | 여러 장 비교의 첫 번째 사진입니다. | First photo of a multi-photo comparison. |
| `compare_image2` | file | 선택 / Optional | 여러 장 비교의 두 번째 사진입니다. 같은 방식으로 `compare_image10`까지, 비교 사진은 모두 합쳐 최대 10장입니다. | Second photo of a multi-photo comparison. Continue the same way up to `compare_image10`; at most 10 comparison photos in total. |
| `threshold` | number | 선택 / Optional | 같은 사람으로 판정할 기준 점수 `0.2`~`0.8`, 기본값 `0.4`. 높을수록 엄격합니다. | Threshold score for judging the same person, `0.2`~`0.8`, default `0.4`. Higher is stricter. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "similarity": 0.6213,
    "is_match": true,
    "level": "높음",
    "threshold": 0.4,
    "best_index": 1,
    "base_face": {
      "face_count": 1,
      "face_crop": [
        [
          288.4,
          61.2
        ],
        [
          370.9,
          168.7
        ]
      ],
      "det_score": 0.7762
    },
    "results": [
      {
        "index": 1,
        "face_found": true,
        "similarity": 0.6213,
        "is_match": true,
        "level": "높음",
        "face": {
          "face_count": 1,
          "face_crop": [
            [
              402.1,
              188.6
            ],
            [
              611.5,
              455
            ]
          ],
          "det_score": 0.8921
        }
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 812,
    "pl_id": 108610
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 비교 결과 | Comparison result |
| `data.similarity` | number | 가장 비슷한 비교 사진의 점수 0~1입니다. 1에 가까울수록 같은 사람일 가능성이 높습니다. | Score 0-1 of the most similar comparison photo. The closer to 1, the more likely it is the same person. |
| `data.is_match` | boolean | 점수가 threshold 이상이면 true입니다. | true if the score is at or above threshold. |
| `data.level` | string | 점수 구간 높음·보통·낮음입니다. | Score band: high, medium, or low. |
| `data.threshold` | number | 이번 판정에 쓴 기준 점수입니다. | Reference score used for this decision. |
| `data.best_index` | integer | 가장 비슷한 비교 사진 번호(1부터)입니다. 비교 사진이 1장이면 1입니다. | Number (from 1) of the most similar comparison photo. 1 if there is only one comparison photo. |
| `data.base_face` | object | 기준 사진에서 고른 대표 얼굴입니다. | Representative face selected from the reference photo. |
| `data.base_face.face_count` | integer | 사진에서 찾은 얼굴 수입니다. | Number of faces found in the photo. |
| `data.base_face.face_crop` | array | 대표 얼굴 사각형의 [[왼쪽 위 x, y], [오른쪽 아래 x, y]] 픽셀 좌표입니다. | Pixel coordinates [[top-left x, y], [bottom-right x, y]] of the representative face rectangle. |
| `data.base_face.det_score` | number | 얼굴일 가능성 0~1입니다. | Probability 0-1 that it is a face. |
| `data.results` | array | 비교 사진마다의 결과입니다. 보낸 순서대로 담깁니다. | Result for each comparison photo, in the order sent. |
| `data.results[].index` | integer | 비교 사진 번호(1부터)입니다. | Comparison photo number (from 1). |
| `data.results[].face_found` | boolean | 이 사진에서 얼굴을 찾았는지 여부입니다. false이면 점수·판정이 비어 있습니다. | Whether a face was found in this photo. If false, the score and decision are empty. |
| `data.results[].similarity` | number | 기준 얼굴과의 점수입니다. 얼굴이 없으면 null입니다. | Score against the reference face. null if there is no face. |
| `data.results[].is_match` | boolean | 이 사진의 같은 사람 판정입니다. | Same-person decision for this photo. |
| `data.results[].level` | string | 이 사진의 점수 구간입니다. 얼굴이 없으면 null입니다. | Score band for this photo. null if there is no face. |
| `data.results[].face` | object | 이 사진의 대표 얼굴(face_count·face_crop·det_score)입니다. | Representative face of this photo (face_count, face_crop, det_score). |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 기준 이미지(image)가 없습니다. |
| 400 | - | 비교 이미지(compare_image)가 없습니다. |
| 400 | - | 비교 이미지는 한 번에 10장까지 보낼 수 있습니다. |
| 400 | - | 이미지 형식의 파일만 보낼 수 있습니다. |
| 400 | - | 판정 기준(threshold)은 0.2 ~ 0.8 사이 숫자여야 합니다. |
| 422 | - | 기준 이미지에서 얼굴을 찾지 못했습니다. … |
| 422 | - | 비교 이미지에서 얼굴을 찾지 못했습니다. … |
| 424 | - | 얼굴을 비교하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 이미지 얼굴 인식 / Image face detection

- **하는 일 / Purpose**: 이미지 얼굴 인식 / Image face detection. REST `POST /rest/face_detection`, 10P / 10 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/face_blur \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 얼굴을 찾을 이미지 한 장입니다. | A single image in which to find faces. |
| `threshold` | number | 선택 / Optional | 얼굴 인식 기준 점수 `0`~`0.9`, 기본값 `0.5`. 범위를 벗어나면 `필수 입력값을 넣어 주세요.`로 중단됩니다. | Face detection threshold score `0`~`0.9`, default `0.5`. Out-of-range values abort with `필수 입력값을 넣어 주세요.`. |
| `use_feature` | string | 선택 / Optional | `1`이면 얼굴마다 특징 정보를 함께 담습니다. 생략하거나 `0`이면 위치·좌표·점수만 돌려줍니다. | If `1`, feature information is included for each face. If omitted or `0`, only position, coordinates, and score are returned. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": [
      {
        "landmark": [
          [
            429.3706970214844,
            280.9442138671875
          ],
          [
            458.5393371582031,
            280.26409912109375
          ]
        ],
        "height": 472,
        "width": 742,
        "det_score": 0.8643505573272705,
        "face_crop": [
          [
            424.3706970214844,
            275.26409912109375
          ],
          [
            463.5393371582031,
            316.8315124511719
          ]
        ]
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 475,
    "pl_id": 108609
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 인식 결과 | Recognition result |
| `data.result` | array | 찾은 얼굴 목록입니다. 얼굴이 없으면 빈 배열입니다. | List of faces found. Empty array if there are none. |
| `data.result[].face_crop` | array | 얼굴 사각형의 [[왼쪽 위 x, y], [오른쪽 아래 x, y]] 좌표입니다. 사진을 얼굴 기준으로 자를 때 씁니다. | Coordinates [[top-left x, y], [bottom-right x, y]] of the face rectangle. Use it to crop the photo around the face. |
| `data.result[].landmark` | array | 얼굴 기준점 5개의 [x, y] 좌표입니다. 순서는 왼쪽 눈, 오른쪽 눈, 코, 왼쪽 입꼬리, 오른쪽 입꼬리입니다. | [x, y] coordinates of 5 facial landmarks, in order: left eye, right eye, nose, left mouth corner, right mouth corner. |
| `data.result[].det_score` | number | 얼굴일 가능성 0~1. 1에 가까울수록 확실한 얼굴입니다. | Probability 0-1 that it is a face. The closer to 1, the more certain the face. |
| `data.result[].width` | integer | 원본 이미지의 너비(픽셀)입니다. | Width of the original image (pixels). |
| `data.result[].height` | integer | 원본 이미지의 높이(픽셀)입니다. | Height of the original image (pixels). |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |

### 얼굴 모자이크 처리 / Face mosaic processing

- **하는 일 / Purpose**: 얼굴 모자이크 처리 / Face mosaic processing. REST `POST /rest/face_blur`, 20P / 20 P.
- **필수 입력 / Required input**: `image`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 얼굴을 가릴 이미지 파일 한 장입니다. | A single image file in which to blur faces. |
| `threshold` | number | 선택 / Optional | 얼굴 인식 민감도 `0`~`0.9`, 기본값 `0.5`. 작을수록 더 많은 얼굴을 가립니다. 범위를 벗어나면 `필수 입력값을 넣어 주세요.`로 중단됩니다. | Face detection sensitivity `0`~`0.9`, default `0.5`. The lower the value, the more faces are blurred. Out-of-range values abort with `필수 입력값을 넣어 주세요.`. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `success` | integer | 1이면 처리에 성공한 것입니다. | 1 means processing succeeded. |
| `face_count` | integer | 모자이크한 얼굴 수입니다. 0이면 가린 얼굴이 없으므로 원본과 거의 같은 이미지입니다. | Number of faces mosaicked. 0 means no face was covered, so the image is nearly identical to the original. |
| `cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. |


