# AI 이미지 생성 (AI image generation)

**글 설명으로 이미지를 만드는 API.**

**Generate images from text prompts.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| AI 이미지 생성 | `image_generate` | 텍스트만 사용하거나 참고 이미지와 텍스트를 함께 사용해 이미지 한 장을 생성합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며, 같은 요청을 다시 보내도 매번 새로 생성하고 과금합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### AI 이미지 생성 / AI image generation

- **하는 일 / Purpose**: AI 이미지 생성 / AI image generation. REST `POST /rest/image-generation/generate`, 40P / 40 P.
- **필수 입력 / Required input**: `prompt`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `prompt` | string | 필수 / Required | 생성 프롬프트, 최대 28,000자 | Generation prompt, up to 28,000 characters |
| `size` | string | 선택 / Optional | 표준 이미지 크기, 기본 1024x1024 (1024x1024, 1536x1024, 1024x1536, 1152x864, 864x1152) | Standard image size, default 1024x1024 (1024x1024, 1536x1024, 1024x1536, 1152x864, 864x1152) |
| `output_format` | string | 선택 / Optional | 출력 포맷 (png, jpeg, webp) | Output format (png, jpeg, webp) |
| `background` | string | 선택 / Optional | 배경 방식 (auto, opaque, transparent) | Background mode (auto, opaque, transparent) |
| `quality` | string | 선택 / Optional | 이미지 품질. basic(기본) 40P, advanced(고급) 350P, premium(최고급) 1,400P(장당). 기본 basic (basic, advanced, premium) | Image quality. basic (default) 40P, advanced 350P, premium 1,400P (per image). Default basic (basic, advanced, premium) |
| `reference_image_url` | string | 선택 / Optional | 새 이미지의 제품·인물·색감·구도 참고용 이미지 URL | Image URL to reference for the product, person, color, and composition of the new image |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "request_id": "3f2a9c0d8e7b4a61b5c4d3e2f1a09b8c",
    "image_count": 1,
    "images": [
      {
        "index": 0,
        "b64_json": "iVBORw0KGgo...",
        "mime_type": "image/png",
        "width": 1024,
        "height": 1024
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 40,
    "pl_id": 1234
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "job_id": "7c1e0a9b8d6f4e3a2b1c0d9e8f7a6b5c",
    "status": "waiting",
    "requested_count": 20,
    "cost_per_image": 40,
    "prepaid_point": 800,
    "idempotent_replay": false
  },
  "api": {
    "success": true,
    "cost": 800
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.request_id` | string | 요청 ID. 문의할 때 함께 알려 주세요. | Request ID. Include it when contacting support. |
| `data.image_count` | integer | 받은 이미지 수 | Number of images received |
| `data.images[].index` | integer | 0부터 시작하는 번호 | Zero-based index |
| `data.images[].b64_json` | string | 이미지 파일의 Base64 문자열 | Base64 string of the image file |
| `data.images[].mime_type` | string | image/png·image/jpeg·image/webp | image/png·image/jpeg·image/webp |
| `data.images[].width` | integer | 이미지 너비(픽셀) | Image width (pixels) |
| `data.images[].height` | integer | 이미지 높이(픽셀) | Image height (pixels) |
| `data.error_code` | string | 실패했을 때의 오류 코드. 사유는 data.error | Error code on failure. The reason is in data.error |
| `data.status` | string | waiting(대기)·processing(처리 중)·completed(전부 성공)·completed_partial(일부 성공)·failed(전부 실패) | waiting (queued)·processing (in progress)·completed (all succeeded)·completed_partial (partially succeeded)·failed (all failed) |
| `data.completed_count` | integer | 완료한 장수 | Number of images completed |
| `data.failed_count` | integer | 실패한 장수 | Number of images that failed |
| `data.prepaid_point` | number | 접수 때 먼저 차감한 포인트 | Points charged up front at submission |
| `data.refunded_point` | number | 실패한 장에 대해 돌려준 포인트 | Points refunded for the failed images |
| `data.charged_point` | number | 현재 차감 포인트. 처리 중에는 아직 확정되지 않은 예약분이 포함되므로, 끝난 상태에서 최종 요금으로 확인합니다. | Points currently charged. While processing, this includes a hold that is not yet finalized, so check the final fee after the job ends. |
| `data.result_available` | boolean | 내려받을 수 있는 결과가 있으면 true | true if there are results available to download |
| `data.expires_at` | string | 결과 보관 만료 시각. 완료 후 24시간 동안 반복해서 내려받을 수 있습니다. | Result retention expiry time. Results can be downloaded repeatedly for 24 hours after completion. |
| `data.error_code` | string | 작업이 실패했을 때의 오류 코드 | Error code when the job failed |


