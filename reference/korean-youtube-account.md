# 유튜브 계정 정보 조회 (YouTube account lookup)

**유튜브 채널 아이디·핸들·URL로 계정 정보를 조회하는 API(비공식).**

**Unofficial YouTube channel account lookup by channel ID, handle or URL.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 유튜브 계정 정보 조회 | `crawl_youtube` | Look up a YouTube channel profile and its latest uploaded videos. 유튜브 계정(채널) 정보와 최근 게시한 동영상 정보를 조회해 반환합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 유튜브 계정 정보 조회 / YouTube account lookup

- **하는 일 / Purpose**: 유튜브 계정 정보 조회 / YouTube account lookup. REST `POST /rest/crawl_youtube`, 40P / 40 P.
- **필수 입력 / Required input**: `user_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `user_id` | string | 필수 / Required | 조회할 유튜브 채널 아이디(예: CNN)·핸들(@CNN)·채널 ID(UC…) 또는 채널 URL | YouTube channel ID (e.g. CNN), handle (@CNN), channel ID (UC…) or channel URL |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "type": 12,
    "result": 1,
    "user": {
      "id": "CNN",
      "channel_id": "UCupvZG-5ko_eiXAupbDfxWw",
      "name": "CNN",
      "handle": "@CNN",
      "link": "https://www.youtube.com/@CNN",
      "subscribe": "1840만명",
      "subscriber_count": 18400000,
      "description": "CNN is the world leader in news and information and seeks to inform, engage and empower the world.",
      "is_verified": true,
      "thumbnail": "https://yt3.googleusercontent.com/...",
      "posts": [
        {
          "video_id": "obAFI1Anj90",
          "thumbnail_link": "https://www.youtube.com/watch?v=obAFI1Anj90",
          "contents": "Watch CNN's live coverage",
          "view_count": "4031",
          "duration": 512,
          "thumbnail": "https://i.ytimg.com/vi/obAFI1Anj90/hqdefault.jpg"
        }
      ]
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 3120,
    "pl_id": 9697516
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 데이터 | Lookup data |
| `data.type` | integer | 요청 타입(12, 고정) | Request type (12, fixed) |
| `data.result` | integer | 조회 결과1: 성공 | Lookup result (1: success) |
| `data.user` | object | 사용자(채널) 정보 | User (channel) information |
| `data.user.id` | string | 요청한 사용자(채널) 아이디 | Requested user (channel) ID |
| `data.user.channel_id` | string | 채널 ID(UC로 시작) | Channel ID (starts with UC) |
| `data.user.name` | string | 채널 이름 | Channel name |
| `data.user.handle` | string | 채널 핸들(@이름). 없으면 null | Channel handle (@name). null if none |
| `data.user.link` | string | 채널 URL | Channel URL |
| `data.user.subscribe` | string | 구독자 수(읽기 쉬운 표기, 예: 1660만명). 비공개면 null | Subscriber count in a readable form (e.g. 16.6 million). null if hidden |
| `data.user.subscriber_count` | integer | 구독자 수(숫자). 비공개면 null | Subscriber count (number). null if hidden |
| `data.user.description` | string | 채널 설명 | Channel description |
| `data.user.is_verified` | boolean | 인증 배지 여부 | Whether the channel has a verified badge |
| `data.user.thumbnail` | string | 채널 프로필 이미지 URL | Channel profile image URL |
| `data.user.posts` | array | 최근 업로드 영상 목록(최대 60개, 최신순) | Recently uploaded videos (up to 60, newest first) |
| `data.success` | integer | 과금 여부0: 실패1: 성공 | Billing flag (0: failure, 1: success) |
| `api` | object | API 호출 공통 데이터 | Common API call data |
| `api.success` | boolean | API 서버 정상 응답 여부 | Whether the API server responded normally |
| `api.cost` | integer | API 호출 요금 | API call charge |
| `api.ms` | integer | API 응답 시간 | API response time |
| `api.pl_id` | integer | API 결제 로그 ID | API payment log ID |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 오류 |
| 404 | - | 채널 없음 |
| 408 | - | 시간 초과 |
| 424 | - | 조회 실패 |


