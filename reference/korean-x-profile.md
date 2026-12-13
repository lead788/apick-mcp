# X(트위터) 프로필·게시물 조회 (X (Twitter) profile and post data)

**X(구 트위터) 공개 프로필과 게시물 정보를 조회하는 API(비공식).**

**Unofficial API for public X (formerly Twitter) profile and post data.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| X 프로필 조회 | `x_profile` | X (Twitter) public profile: followers, following, posts count, bio, verification and recent posts with engagement. X 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 반응 지표를 조회합니다. |
| X 게시물 조회 | `x_post` | X (Twitter) post by URL: text, time, likes, reposts, replies, views, hashtags and media URLs. X 게시물 주소로 본문·작성 시각·좋아요·리포스트·답글·조회수·해시태그·미디어 주소를 조회합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### X 프로필 조회 / X profile lookup

- **하는 일 / Purpose**: X 프로필 조회 / X profile lookup. REST `POST /rest/x_profile`, 30P / 30 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/x_post \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `username` | string | 조건부 / Conditional | X 사용자명 (@ 없이도 가능, username 또는 url 중 하나 필수) | X username (the @ may be omitted; either username or url is required) |
| `url` | string | 조건부 / Conditional | X 프로필 주소 (예: https://x.com/NASA). twitter.com 주소도 받습니다. | X profile URL (e.g., https://x.com/NASA). twitter.com URLs are also accepted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "username": "NASA",
    "name": "NASA",
    "biography": "Making the seemingly impossible, possible.",
    "followers": 92374816,
    "following": 115,
    "posts_count": 74382,
    "is_verified": true,
    "is_business_account": false,
    "is_government_account": false,
    "location": "Pale Blue Dot",
    "website": "http://www.nasa.gov/",
    "joined_at": "2007-12-19T20:20:32.000Z",
    "profile_image_url": "https://pbs.twimg.com/profile_images/...",
    "banner_image_url": "https://pbs.twimg.com/profile_banners/...",
    "profile_url": "https://x.com/NASA",
    "recent_posts": [
      {
        "post_id": "2107371838498054539",
        "url": "https://x.com/NASA/status/2107371838498054539",
        "text": "A strong start to #IAC2026 ...",
        "posted_at": "2026-10-06T07:26:14.000Z",
        "likes": 152,
        "reposts": 27,
        "replies": 5,
        "views": 41542,
        "hashtags": [
          "IAC2026"
        ]
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 30,
    "pl_id": 1595635,
    "ms": 12180
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 데이터. 실패하면 error 에 안내 문구가 담깁니다. | Query data. On failure, a message is placed in error. |
| `data.username` | string | 사용자명 | Username |
| `data.name` | string | 표시 이름 | Display name |
| `data.biography` | string | 소개 | Bio |
| `data.followers` | integer | 팔로워 수 | Follower count |
| `data.following` | integer | 팔로잉 수 | Following count |
| `data.posts_count` | integer | 게시물 수 | Post count |
| `data.is_verified` | boolean | 인증 여부 | Whether verified |
| `data.is_business_account` | boolean | 비즈니스 계정 여부 | Whether it is a business account |
| `data.is_government_account` | boolean | 정부 계정 여부 | Whether it is a government account |
| `data.location` | string | 프로필 위치 표기 | Profile location text |
| `data.website` | string | 프로필 링크 | Profile link |
| `data.joined_at` | string | 가입 시각 (ISO 8601) | Join time (ISO 8601) |
| `data.profile_image_url` | string | 프로필 사진 | Profile picture |
| `data.banner_image_url` | string | 배너 이미지 | Banner image |
| `data.profile_url` | string | 프로필 주소 | Profile URL |
| `data.recent_posts` | array | 최근 게시물 (최대 20개) | Recent posts (up to 20) |
| `data.recent_posts[].post_id` | string | 게시물 ID | Post ID |
| `data.recent_posts[].url` | string | 게시물 주소 | Post URL |
| `data.recent_posts[].text` | string | 본문 (최대 1,000자) | Text (up to 1,000 characters) |
| `data.recent_posts[].posted_at` | string | 작성 시각 | Posting time |
| `data.recent_posts[].likes` | integer | 좋아요 수 | Like count |
| `data.recent_posts[].reposts` | integer | 리포스트 수 | Repost count |
| `data.recent_posts[].replies` | integer | 답글 수 | Reply count |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 오류 |
| 404 | - | 계정 없음 |
| 408 | - | 시간 초과 |
| 424 | - | 조회 실패 |

### X 게시물 조회 / X post lookup

- **하는 일 / Purpose**: X 게시물 조회 / X post lookup. REST `POST /rest/x_post`, 20P / 20 P.
- **필수 입력 / Required input**: `url`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | X 게시물 주소 (예: https://x.com/NASA/status/1234567890). /status/번호 형식이어야 하며 twitter.com 주소도 받습니다. | X post URL (e.g., https://x.com/NASA/status/1234567890). Must be in the /status/number form; twitter.com URLs are also accepted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "post_id": "2107371838498054539",
    "url": "https://x.com/NASA/status/2107371838498054539",
    "username": "NASA",
    "name": "NASA",
    "text": "A strong start to #IAC2026 in Türkiye. 🚀",
    "posted_at": "2026-10-06T07:26:14.000Z",
    "likes": 152,
    "reposts": 27,
    "replies": 5,
    "quotes": 0,
    "views": 41542,
    "bookmarks": 0,
    "hashtags": [
      "IAC2026"
    ],
    "is_repost": true,
    "photo_urls": [
      "https://pbs.twimg.com/media/..."
    ],
    "video_urls": [],
    "author": {
      "followers": 92374816,
      "is_verified": true
    }
  },
  "api": {
    "success": true,
    "cost": 20,
    "pl_id": 1595635,
    "ms": 6380
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 데이터. 실패하면 error 에 안내 문구가 담깁니다. | Query data. On failure, a message is placed in error. |
| `data.post_id` | string | 게시물 ID | Post ID |
| `data.url` | string | 게시물 주소 | Post URL |
| `data.username` | string | 작성자 사용자명 | Author username |
| `data.name` | string | 작성자 표시 이름 | Author display name |
| `data.text` | string | 본문 | Text |
| `data.posted_at` | string | 작성 시각 (ISO 8601) | Posting time (ISO 8601) |
| `data.likes` | integer | 좋아요 수 | Like count |
| `data.reposts` | integer | 리포스트 수 | Repost count |
| `data.replies` | integer | 답글 수 | Reply count |
| `data.quotes` | integer | 인용 수 | Quote count |
| `data.views` | integer | 조회수 | View count |
| `data.bookmarks` | integer | 북마크 수 | Bookmark count |
| `data.hashtags` | array | 해시태그 | Hashtags |
| `data.is_repost` | boolean | 리포스트 여부 | Whether it is a repost |
| `data.photo_urls` | array | 사진 주소 | Photo URL |
| `data.video_urls` | array | 영상 주소 | Video URL |
| `data.author` | object | 작성자 정보 | Author information |
| `data.author.followers` | integer | 작성자 팔로워 수 | Author follower count |
| `data.author.is_verified` | boolean | 작성자 인증 여부 | Whether the author is verified |
| `api` | object | API 호출 공통 데이터 | Common API call data |
| `api.success` | boolean | API 서버 정상 응답 여부 | Whether the API server responded normally |
| `api.cost` | integer | 차감된 포인트. 실패한 응답은 0 | Points deducted. 0 for failed responses |
| `api.ms` | integer | API 응답 시간(밀리초) | API response time (milliseconds) |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 오류 |
| 404 | - | 게시물 없음 |
| 408 | - | 시간 초과 |
| 424 | - | 비공개·조회 실패 |


