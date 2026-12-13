# AI 영상 생성(텍스트·이미지 투 비디오) (AI video generation from text and images)

**글과 이미지로 AI 영상을 만드는 API(Seedance·Veo·Kling).**

**Generate AI videos from text prompts and images with Seedance, Veo and Kling models.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| Seedance 영상 생성 접수 | `seedance_jobs_create` | Submit an asynchronous Seedance video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Seedance 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, se |
| Seedance 영상 작업 상태 조회 | (REST 전용 / REST only) | - |
| Veo 영상 생성 접수 | `veo_jobs_create` | Submit an asynchronous Veo video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Veo 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, veo_jobs_sta |
| Veo 영상 작업 상태 조회 | (REST 전용 / REST only) | - |
| Kling 영상 생성 접수 | `kling_jobs_create` | Submit an asynchronous Kling video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Kling 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, kling_jo |
| Kling 영상 작업 상태 조회 | (REST 전용 / REST only) | - |
| 완성된 MP4 영상 내려받기(모델 이름과 job_id 지정) | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### Seedance 영상 생성 접수 / Seedance video generation job request

- **하는 일 / Purpose**: Seedance 영상 생성 접수 / Seedance video generation job request. REST `POST /rest/seedance/jobs`, 생성 전 견적 확인, 실제 사용량 기준 / 생성 전 견적 확인, 실제 사용량 기준.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl "https://apick.app/rest/seedance/jobs/JOB_ID" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `prompt` | string | 조건부 / Conditional | 영상 설명, 최대 2,000자. `reference` 모드에서 참조 파일을 1개 이상 첨부하면 생략할 수 있습니다. | Video description, up to 2,000 characters. Can be omitted in `reference` mode if at least one reference file is attached. |
| `version` | string | 선택 / Optional | 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. | Model version. Default version if omitted. See the per-version table above. |
| `mode` | string | 선택 / Optional | `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 소재). | `text` (default), `image` (specify the first frame), `reference` (reference material). |
| `tier` | string | 선택 / Optional | `standard`·`pro`·`fast`·`mini`. 버전·모드별 허용 등급은 위 표 참고. | `standard`, `pro`, `fast`, `mini`. See the table above for the tiers allowed per version and mode. |
| `duration` | integer | 선택 / Optional | 영상 길이(초). 기본 버전은 4~30, 기본 5. | Video length (seconds). Default version: 4 to 30, default 5. |
| `aspect_ratio` | string | 선택 / Optional | `16:9`(기본)·`4:3`·`1:1`·`3:4`·`9:16`·`21:9`·`adaptive`. `image` 모드에서는 지정해도 입력 이미지 비율(`adaptive`)로 만듭니다. | `16:9` (default), `4:3`, `1:1`, `3:4`, `9:16`, `21:9`, `adaptive`. In `image` mode, the input image's ratio (`adaptive`) is used even if you specify one. |
| `resolution` | string | 선택 / Optional | `480p`·`720p`(기본)·`1080p`. 해상도가 높을수록 초당 포인트가 큽니다. | `480p`, `720p` (default), `1080p`. Higher resolution costs more points per second. |
| `audio` | boolean | 선택 / Optional | 오디오 생성 여부. 기본 `true`. 생성된 오디오가 정책 검수에서 거부되면 작업이 실패하고 환불됩니다. | Whether to generate audio. Default `true`. If the generated audio is rejected in policy review, the job fails and is refunded. |
| `negative_prompt` | string | 선택 / Optional | 제외할 요소, 최대 1,000자. 지원 버전에서만 씁니다. | Elements to exclude, up to 1,000 characters. Use only on versions that support it. |
| `seed` | integer | 선택 / Optional | 0~2147483647. 지원 버전에서만 씁니다. | 0 to 2147483647. Use only on versions that support it. |
| `cfg_scale` | number | 선택 / Optional | 프롬프트 반영 강도 0~1. 지원 버전에서만 씁니다. | Prompt adherence strength, 0 to 1. Use only on versions that support it. |
| `idempotency_key` | string | 선택 / Optional | 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. | Unique key that prevents the same job from being submitted and charged twice on resend. 8 to 128 characters of letters, digits, `_`, and `-`. |
| `image` | file | 조건부 / Conditional | `image` 모드 필수. 첫 프레임 이미지 1장. | Required in `image` mode. One first-frame image. |
| `last_image` | file | 선택 / Optional | `image` 모드에서 마지막 프레임 이미지 1장. | One last-frame image in `image` mode. |
| `reference_image` | file | 조건부 / Conditional | `reference` 모드에서 주체·스타일을 참조할 이미지. 기본 버전 0~30장. | Images to reference for subject and style in `reference` mode. Default version: 0 to 30 images. |
| `reference_video` | file | 조건부 / Conditional | `reference` 모드에서 동작을 참조할 영상. 기본 버전 0~10개. MP4·MOV·WebM. | Videos to reference for motion in `reference` mode. Default version: 0 to 10. MP4, MOV, WebM. |
| `reference_audio` | file | 조건부 / Conditional | `reference` 모드에서 음악·목소리·효과음을 참조할 오디오. 기본 버전 0~10개. MP3·WAV. | Audio to reference for music, voice, and sound effects in `reference` mode. Default version: 0 to 10. MP3, WAV. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "job_id": "7f7e43f578cd459db04696416435c789",
    "status": "waiting",
    "model": "MODEL_ID",
    "mode": "text",
    "version": "2.5",
    "tier": "standard",
    "duration": 5,
    "aspect_ratio": "16:9",
    "resolution": "720p",
    "audio": true,
    "point_per_second": 1250,
    "charged_point": 6250,
    "price_source": "live"
  },
  "api": {
    "success": true,
    "cost": 6250
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "job_id": "7f7e43f578cd459db04696416435c789",
    "model": "MODEL_ID",
    "version": "2.5",
    "mode": "text",
    "tier": "standard",
    "status": "completed",
    "duration": 5,
    "aspect_ratio": "16:9",
    "resolution": "720p",
    "audio": true,
    "point_per_second": 1250,
    "charged_point": 6250,
    "result_available": true,
    "result_expires_at": "2026-10-28T12:00:00.000Z",
    "result_url": "https://apick.<MASKED>",
    "created_at": "2026-10-21T11:55:00.000Z",
    "completed_at": "2026-10-21T12:00:00.000Z"
  },
  "api": {
    "success": true,
    "cost": 0
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.job_id` | string | 작업 ID. 진행 조회·다운로드 경로에 넣습니다. | Job ID. Use it in the status and download paths. |
| `data.status` | string | waiting(대기)·processing(제작 중)·completed(완료)·failed(실패, 환불됨) | waiting (queued) · processing (in production) · completed (done) · failed (failed, refunded) |
| `data.version` | string | 실제로 쓴 버전 | Version actually used |
| `data.point_per_second` | number | 적용된 초당 포인트 | Points per second applied |
| `data.charged_point` | number | 접수 때 예약 차감한 전체 포인트(duration × 초당 포인트) | Total points reserved at submission (duration × points per second) |
| `data.result_available` | boolean | true면 지금 내려받을 수 있습니다. | If true, it can be downloaded now. |
| `data.result_url` | string | 완료 후 다운로드 주소. 인증 헤더를 붙여 요청합니다. | Download URL after completion. Send the request with the authentication header. |
| `data.result_expires_at` | string | 다운로드 만료 시각(완료 후 7일) | Download expiry time (7 days after completion) |
| `data.error.code` | string | 실패 시 오류 코드. 사유는 data.error.message | Error code on failure. The reason is in data.error.message |
| `data.idempotent_replay` | boolean | 같은 idempotency_key로 이미 접수된 작업을 돌려준 경우 true(이때 api.cost는 0) | true if the job already submitted with the same idempotency_key was returned (api.cost is 0 in this case) |

### Seedance 영상 작업 상태 조회 / Seedance video job status lookup

- **하는 일 / Purpose**: Seedance 영상 작업 상태 조회 / Seedance video job status lookup. REST `GET /rest/seedance/jobs/{job_id}`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/veo/jobs \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F prompt=sample-prompt \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### Veo 영상 생성 접수 / Veo video generation job request

- **하는 일 / Purpose**: Veo 영상 생성 접수 / Veo video generation job request. REST `POST /rest/veo/jobs`, 생성 전 견적 확인, 실제 사용량 기준 / 생성 전 견적 확인, 실제 사용량 기준.
- **필수 입력 / Required input**: `prompt` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl "https://apick.app/rest/veo/jobs/JOB_ID" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `prompt` | string | 필수 / Required | 영상 설명, 최대 2,000자. | Video description, up to 2,000 characters. |
| `version` | string | 선택 / Optional | 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. | Model version. Default version if omitted. See the per-version table above. |
| `mode` | string | 선택 / Optional | `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 이미지로 주체 지정). | `text` (default), `image` (specify the first frame), `reference` (specify the subject with reference images). |
| `tier` | string | 선택 / Optional | `standard`(기본)·`fast`·`lite`. `lite`는 `text`·`image` 모드만, `reference` 모드는 `standard`만 지원합니다. | `standard` (default), `fast`, `lite`. `lite` supports only `text` and `image` modes; `reference` mode supports only `standard`. |
| `duration` | integer | 선택 / Optional | `4`·`6`·`8`(기본) 중 하나. `reference` 모드와 `1080p`·`4k` 해상도는 `8`만 허용합니다. | One of `4`, `6`, `8` (default). `reference` mode and `1080p`/`4k` resolutions allow only `8`. |
| `aspect_ratio` | string | 선택 / Optional | `16:9`(기본)·`9:16`. `reference` 모드에서는 지정해도 그대로입니다. | `16:9` (default), `9:16`. In `reference` mode it stays as is even if specified. |
| `resolution` | string | 선택 / Optional | `720p`(기본)·`1080p`·`4k`. `1080p`·`4k`는 `duration=8`이 필요합니다. | `720p` (default), `1080p`, `4k`. `1080p` and `4k` require `duration=8`. |
| `audio` | boolean | 선택 / Optional | 오디오 생성 여부. 허용 값은 버전별 표의 '오디오'를 따릅니다. | Whether to generate audio. Allowed values follow the 'Audio' column of the per-version table. |
| `negative_prompt` | string | 선택 / Optional | 제외할 요소, 최대 1,000자. | Elements to exclude, up to 1,000 characters. |
| `seed` | integer | 선택 / Optional | 같은 입력으로 비슷한 결과를 다시 만들 때 쓰는 값, 0~2147483647. | Value used to recreate a similar result from the same input, 0 to 2147483647. |
| `idempotency_key` | string | 선택 / Optional | 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. | Unique key that prevents the same job from being submitted and charged twice on resend. 8 to 128 characters of letters, digits, `_`, and `-`. |
| `image` | file | 조건부 / Conditional | `image` 모드 필수. 첫 프레임 이미지 1장. | Required in `image` mode. One first-frame image. |
| `last_image` | file | 선택 / Optional | `image` 모드에서 마지막 프레임 이미지 1장. | One last-frame image in `image` mode. |
| `reference_image` | file | 조건부 / Conditional | `reference` 모드 필수. 주체를 참조할 이미지 1~3장. | Required in `reference` mode. 1 to 3 images to reference for the subject. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "job_id": "a1b2c3d4e5f647a8b9c0d1e2f3a4b5c6",
    "status": "waiting",
    "model": "MODEL_ID",
    "mode": "text",
    "version": "3.1",
    "tier": "standard",
    "duration": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "audio": true,
    "point_per_second": 900,
    "charged_point": 7200,
    "price_source": "live"
  },
  "api": {
    "success": true,
    "cost": 7200
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "job_id": "a1b2c3d4e5f647a8b9c0d1e2f3a4b5c6",
    "model": "MODEL_ID",
    "version": "3.1",
    "mode": "text",
    "tier": "standard",
    "status": "completed",
    "duration": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "audio": true,
    "point_per_second": 900,
    "charged_point": 7200,
    "result_available": true,
    "result_expires_at": "2026-10-28T12:00:00.000Z",
    "result_url": "https://apick.<MASKED>",
    "created_at": "2026-10-21T11:56:00.000Z",
    "completed_at": "2026-10-21T12:00:00.000Z"
  },
  "api": {
    "success": true,
    "cost": 0
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.job_id` | string | 작업 ID. 진행 조회·다운로드 경로에 넣습니다. | Job ID. Use it in the status and download paths. |
| `data.status` | string | waiting(대기)·processing(제작 중)·completed(완료)·failed(실패, 환불됨) | waiting (queued) · processing (in production) · completed (done) · failed (failed, refunded) |
| `data.version` | string | 실제로 쓴 버전 | Version actually used |
| `data.point_per_second` | number | 적용된 초당 포인트 | Points per second applied |
| `data.charged_point` | number | 접수 때 예약 차감한 전체 포인트(duration × 초당 포인트) | Total points reserved at submission (duration × points per second) |
| `data.result_available` | boolean | true면 지금 내려받을 수 있습니다. | If true, it can be downloaded now. |
| `data.result_url` | string | 완료 후 다운로드 주소. 인증 헤더를 붙여 요청합니다. | Download URL after completion. Send the request with the authentication header. |
| `data.result_expires_at` | string | 다운로드 만료 시각(완료 후 7일) | Download expiry time (7 days after completion) |
| `data.error.code` | string | 실패 시 오류 코드. 사유는 data.error.message | Error code on failure. The reason is in data.error.message |
| `data.idempotent_replay` | boolean | 같은 idempotency_key로 이미 접수된 작업을 돌려준 경우 true(이때 api.cost는 0) | true if the job already submitted with the same idempotency_key was returned (api.cost is 0 in this case) |

### Veo 영상 작업 상태 조회 / Veo video job status lookup

- **하는 일 / Purpose**: Veo 영상 작업 상태 조회 / Veo video job status lookup. REST `GET /rest/veo/jobs/{job_id}`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/kling/jobs \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F prompt=sample-prompt \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### Kling 영상 생성 접수 / Kling video generation job request

- **하는 일 / Purpose**: Kling 영상 생성 접수 / Kling video generation job request. REST `POST /rest/kling/jobs`, 생성 전 견적 확인, 실제 사용량 기준 / 생성 전 견적 확인, 실제 사용량 기준.
- **필수 입력 / Required input**: `prompt` (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl "https://apick.app/rest/kling/jobs/JOB_ID" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `prompt` | string | 필수 / Required | 영상 설명, 최대 2,000자. | Video description, up to 2,000 characters. |
| `version` | string | 선택 / Optional | 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. | Model version. Default version if omitted. See the per-version table above. |
| `mode` | string | 선택 / Optional | `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 이미지·영상으로 주체 지정). | `text` (default), `image` (specify the first frame), `reference` (specify the subject with reference images or videos). |
| `tier` | string | 선택 / Optional | 기본 버전은 `std`(기본)·`pro`. 다른 버전은 `turbo`·`4k`·`master`·`standard` 등 위 표의 등급을 씁니다. | For the default version: `std` (default), `pro`. Other versions use the tiers in the table above, such as `turbo`, `4k`, `master`, `standard`. |
| `duration` | integer | 선택 / Optional | 영상 길이(초). 기본 버전은 3~15, 기본 5. 다른 버전은 위 표의 5초·10초 또는 3~15초 범위를 따릅니다. | Video length (seconds). Default version: 3 to 15, default 5. Other versions follow the 5s/10s or 3 to 15s range in the table above. |
| `aspect_ratio` | string | 선택 / Optional | `16:9`(기본)·`9:16`·`1:1`. | `16:9` (default), `9:16`, `1:1`. |
| `resolution` | string | 선택 / Optional | `image` 모드 전용. `std`는 `720P`(기본)·`1080P-SR`·`1440P-SR`, `pro`는 `1080P`(기본)·`1440P-SR`. 다른 모드에서 보내면 `APICK_VIDEO_OPTION_NOT_SUPPORTED`입니다. | `image` mode only. `std`: `720P` (default), `1080P-SR`, `1440P-SR`; `pro`: `1080P` (default), `1440P-SR`. Sending it in other modes returns `APICK_VIDEO_OPTION_NOT_SUPPORTED`. |
| `audio` | boolean | 선택 / Optional | 오디오 생성 여부. 허용 값은 버전별 표의 '오디오'를 따릅니다. | Whether to generate audio. Allowed values follow the 'Audio' column of the per-version table. |
| `negative_prompt` | string | 선택 / Optional | 제외할 요소, 최대 1,000자. | Elements to exclude, up to 1,000 characters. |
| `cfg_scale` | number | 선택 / Optional | 프롬프트 반영 강도 0~1, 기본 0.5. 높을수록 프롬프트를 더 엄격히 따릅니다. | Prompt adherence strength, 0 to 1, default 0.5. Higher values follow the prompt more strictly. |
| `idempotency_key` | string | 선택 / Optional | 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. | Unique key that prevents the same job from being submitted and charged twice on resend. 8 to 128 characters of letters, digits, `_`, and `-`. |
| `image` | file | 조건부 / Conditional | `image` 모드 필수. 첫 프레임 이미지 1장. | Required in `image` mode. One first-frame image. |
| `last_image` | file | 선택 / Optional | `image` 모드에서 마지막 프레임 이미지 1장. | One last-frame image in `image` mode. |
| `reference_image` | file | 조건부 / Conditional | `reference` 모드 필수. 주체를 참조할 이미지 1~6장. | Required in `reference` mode. 1 to 6 images to reference for the subject. |
| `reference_video` | file | 선택 / Optional | `reference` 모드에서 동작을 참조할 영상 0~4개. MP4·MOV·WebM, 50MB 이하. | 0 to 4 videos to reference for motion in `reference` mode. MP4, MOV, WebM, up to 50MB. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "job_id": "9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f",
    "status": "waiting",
    "model": "MODEL_ID",
    "mode": "image",
    "version": "3.0",
    "tier": "std",
    "duration": 5,
    "aspect_ratio": "16:9",
    "resolution": "720P",
    "audio": true,
    "point_per_second": 410,
    "charged_point": 2050,
    "price_source": "live"
  },
  "api": {
    "success": true,
    "cost": 2050
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "job_id": "9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f",
    "model": "MODEL_ID",
    "version": "3.0",
    "mode": "image",
    "tier": "std",
    "status": "completed",
    "duration": 5,
    "aspect_ratio": "16:9",
    "resolution": "720P",
    "audio": true,
    "point_per_second": 410,
    "charged_point": 2050,
    "result_available": true,
    "result_expires_at": "2026-10-28T12:00:00.000Z",
    "result_url": "https://apick.<MASKED>",
    "created_at": "2026-10-21T11:57:00.000Z",
    "completed_at": "2026-10-21T12:00:00.000Z"
  },
  "api": {
    "success": true,
    "cost": 0
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.job_id` | string | 작업 ID. 진행 조회·다운로드 경로에 넣습니다. | Job ID. Use it in the status and download paths. |
| `data.status` | string | waiting(대기)·processing(제작 중)·completed(완료)·failed(실패, 환불됨) | waiting (queued) · processing (in production) · completed (done) · failed (failed, refunded) |
| `data.version` | string | 실제로 쓴 버전 | Version actually used |
| `data.point_per_second` | number | 적용된 초당 포인트 | Points per second applied |
| `data.charged_point` | number | 접수 때 예약 차감한 전체 포인트(duration × 초당 포인트) | Total points reserved at submission (duration × points per second) |
| `data.result_available` | boolean | true면 지금 내려받을 수 있습니다. | If true, it can be downloaded now. |
| `data.result_url` | string | 완료 후 다운로드 주소. 인증 헤더를 붙여 요청합니다. | Download URL after completion. Send the request with the authentication header. |
| `data.result_expires_at` | string | 다운로드 만료 시각(완료 후 7일) | Download expiry time (7 days after completion) |
| `data.error.code` | string | 실패 시 오류 코드. 사유는 data.error.message | Error code on failure. The reason is in data.error.message |
| `data.idempotent_replay` | boolean | 같은 idempotency_key로 이미 접수된 작업을 돌려준 경우 true(이때 api.cost는 0) | true if the job already submitted with the same idempotency_key was returned (api.cost is 0 in this case) |

### Kling 영상 작업 상태 조회 / Kling video job status lookup

- **하는 일 / Purpose**: Kling 영상 작업 상태 조회 / Kling video job status lookup. REST `GET /rest/kling/jobs/{job_id}`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

**REST 호출 예 / REST example**

```bash
curl "https://apick.app/rest/MODEL/jobs/JOB_ID/result" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 완성된 MP4 영상 내려받기(모델 이름과 job_id 지정) / Download completed MP4 video (model and job_id)

- **하는 일 / Purpose**: 완성된 MP4 영상 내려받기(모델 이름과 job_id 지정) / Download completed MP4 video (model and job_id). REST `GET /rest/{model}/jobs/{job_id}/result`, 추가 요금 없음 / 추가 요금 없음.
- **필수 입력 / Required input**: `model`, `job_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `model` | string | 필수 / Required | 모델 이름: seedance, veo, kling 중 하나 | Model name: one of seedance, veo, kling |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "job_id": "a1b2c3d4e5f647a8b9c0d1e2f3a4b5c6",
    "status": "waiting",
    "model": "MODEL_ID",
    "mode": "text",
    "version": "3.1",
    "tier": "standard",
    "duration": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "audio": true,
    "point_per_second": 900,
    "charged_point": 7200,
    "price_source": "live"
  },
  "api": {
    "success": true,
    "cost": 7200
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "job_id": "a1b2c3d4e5f647a8b9c0d1e2f3a4b5c6",
    "model": "MODEL_ID",
    "version": "3.1",
    "mode": "text",
    "tier": "standard",
    "status": "completed",
    "duration": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "audio": true,
    "point_per_second": 900,
    "charged_point": 7200,
    "result_available": true,
    "result_expires_at": "2026-10-28T12:00:00.000Z",
    "result_url": "https://apick.<MASKED>",
    "created_at": "2026-10-21T11:56:00.000Z",
    "completed_at": "2026-10-21T12:00:00.000Z"
  },
  "api": {
    "success": true,
    "cost": 0
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.job_id` | string | 작업 ID. 진행 조회·다운로드 경로에 넣습니다. | Job ID. Use it in the status and download paths. |
| `data.status` | string | waiting(대기)·processing(제작 중)·completed(완료)·failed(실패, 환불됨) | waiting (queued) · processing (in production) · completed (done) · failed (failed, refunded) |
| `data.version` | string | 실제로 쓴 버전 | Version actually used |
| `data.point_per_second` | number | 적용된 초당 포인트 | Points per second applied |
| `data.charged_point` | number | 접수 때 예약 차감한 전체 포인트(duration × 초당 포인트) | Total points reserved at submission (duration × points per second) |
| `data.result_available` | boolean | true면 지금 내려받을 수 있습니다. | If true, it can be downloaded now. |
| `data.result_url` | string | 완료 후 다운로드 주소. 인증 헤더를 붙여 요청합니다. | Download URL after completion. Send the request with the authentication header. |
| `data.result_expires_at` | string | 다운로드 만료 시각(완료 후 7일) | Download expiry time (7 days after completion) |
| `data.error.code` | string | 실패 시 오류 코드. 사유는 data.error.message | Error code on failure. The reason is in data.error.message |
| `data.idempotent_replay` | boolean | 같은 idempotency_key로 이미 접수된 작업을 돌려준 경우 true(이때 api.cost는 0) | true if the job already submitted with the same idempotency_key was returned (api.cost is 0 in this case) |


