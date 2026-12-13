# 인스타그램 프로필·게시물 조회 (Instagram profile and post data)

**인스타그램 공개 프로필과 게시물·릴스 정보를 조회하는 API(비공식).**

**Unofficial API for public Instagram profile and post/reel data.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 인스타그램 프로필 조회 | `instagram_profile` | Instagram public profile: followers, following, posts count, bio, verification and the 12 latest posts. 인스타그램 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 12개를 조회합니다. 처리에 보통 3~5초가 걸립니다. |
| 인스타그램 게시물·릴스 조회 | `instagram_post` | Instagram post or reel by URL: likes, comments count, views, caption, hashtags and media URLs. 인스타그램 게시물·릴스 주소로 좋아요·댓글 수·조회수·캡션·해시태그·미디어 주소를 조회합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 인스타그램 프로필 조회 / Instagram profile lookup

- **하는 일 / Purpose**: 인스타그램 프로필 조회 / Instagram profile lookup. REST `POST /rest/instagram_profile`, 30P / 30 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/instagram_post \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `username` | string | 조건부 / Conditional | 인스타그램 사용자명 (username 또는 url 중 하나 필수). 영문·숫자·마침표·밑줄 30자 이하, 앞의 @는 붙여도 됩니다. 예: natgeo | Instagram username (either username or url is required). Letters, digits, periods, and underscores, up to 30 characters; a leading @ may be included. Example: natgeo |
| `url` | string | 조건부 / Conditional | 인스타그램 프로필 주소 (예: https://www.instagram.com/natgeo/) | Instagram profile URL (e.g., https://www.instagram.com/natgeo/) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "username": "natgeo",
    "full_name": "National Geographic",
    "biography": "Inspiring the explorer in everyone 🌎",
    "followers": 268438644,
    "following": 194,
    "posts_count": 32000,
    "is_verified": true,
    "is_private": false,
    "external_urls": [
      "http://visitstore.bio/natgeo"
    ],
    "highlights_count": 20,
    "profile_image_url": "https://scontent.cdninstagram.com/...",
    "profile_url": "https://www.instagram.com/natgeo",
    "recent_posts": [
      {
        "url": "https://www.instagram.com/p/DeHufcWDCjf",
        "content_type": "Image",
        "caption": "Women in this Sardinian mountain village have high odds of living to 100...",
        "posted_at": "2026-10-05T17:17:36.000Z",
        "image_url": "https://scontent.cdninstagram.com/...",
        "hashtags": []
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 30,
    "pl_id": 1595635,
    "ms": 52410
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 데이터. 실패하면 error 에 안내 문구가 담깁니다. | Query data. On failure, a message is placed in error. |
| `data.username` | string | 사용자명 | Username |
| `data.full_name` | string | 표시 이름 | Display name |
| `data.biography` | string | 소개 | Bio |
| `data.followers` | integer | 팔로워 수 | Follower count |
| `data.following` | integer | 팔로잉 수 | Following count |
| `data.posts_count` | integer | 게시물 수 | Post count |
| `data.is_verified` | boolean | 인증 계정 여부 | Whether the account is verified |
| `data.is_private` | boolean | 비공개 계정 여부 | Whether the account is private |
| `data.external_urls` | array | 프로필 외부 링크 | External profile link |
| `data.highlights_count` | integer | 하이라이트 수 | Highlight count |
| `data.profile_image_url` | string | 프로필 사진 주소 | Profile picture URL |
| `data.profile_url` | string | 프로필 주소 | Profile URL |
| `data.recent_posts` | array | 최근 게시물 (최대 12개) | Recent posts (up to 12) |
| `data.recent_posts[].url` | string | 게시물 주소 | Post URL |
| `data.recent_posts[].content_type` | string | Image · Video · Carousel | Image · Video · Carousel |
| `data.recent_posts[].caption` | string | 캡션 (최대 500자) | Caption (up to 500 characters) |
| `data.recent_posts[].posted_at` | string | 게시 시각 (ISO 8601) | Posting time (ISO 8601) |
| `data.recent_posts[].image_url` | string | 대표 이미지 주소 | Main image URL |
| `data.recent_posts[].hashtags` | array | 해시태그 | Hashtags |
| `api` | object | API 호출 공통 데이터 | Common API call data |
| `api.success` | boolean | API 서버 정상 응답 여부 | Whether the API server responded normally |
| `api.cost` | integer | 차감된 포인트. 실패한 응답은 0 | Points deducted. 0 for failed responses |
| `api.ms` | integer | API 응답 시간(밀리초) | API response time (milliseconds) |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 오류 |
| 404 | - | 계정 없음 |
| 408 | - | 시간 초과 |
| 424 | - | 조회 실패 |

### 인스타그램 게시물·릴스 조회 / Instagram post and Reels lookup

- **하는 일 / Purpose**: 인스타그램 게시물·릴스 조회 / Instagram post and Reels lookup. REST `POST /rest/instagram_post`, 20P / 20 P.
- **필수 입력 / Required input**: `url`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 게시물·릴스 주소 (예: https://www.instagram.com/p/코드/, https://www.instagram.com/reel/코드/) | Post/Reels URL (e.g., https://www.instagram.com/p/code/, https://www.instagram.com/reel/code/) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "url": "https://www.instagram.com/p/DeHufcWDCjf",
    "shortcode": "DeHufcWDCjf",
    "username": "natgeo",
    "caption": "Women in this Sardinian mountain village have high odds of living to 100...",
    "content_type": "Image",
    "posted_at": "2026-10-05T17:17:36.000Z",
    "likes": 35618,
    "comments": 246,
    "views": null,
    "duration_sec": null,
    "hashtags": [],
    "is_paid_partnership": false,
    "coauthors": [
      "natgeoscience"
    ],
    "thumbnail_url": "https://scontent.cdninstagram.com/...",
    "image_urls": [
      "https://scontent.cdninstagram.com/..."
    ],
    "video_url": "",
    "author": {
      "followers": 268000000,
      "is_verified": true,
      "profile_url": "https://www.instagram.com/natgeo"
    }
  },
  "api": {
    "success": true,
    "cost": 20,
    "pl_id": 1595635,
    "ms": 18160
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 데이터. 실패하면 error 에 안내 문구가 담깁니다. | Query data. On failure, a message is placed in error. |
| `data.url` | string | 게시물 주소 | Post URL |
| `data.shortcode` | string | 게시물 코드 | Post code |
| `data.username` | string | 작성자 사용자명 | Author username |
| `data.caption` | string | 캡션 (최대 5,000자). 줄바꿈·해시태그가 포함될 수 있습니다. | Caption (up to 5,000 characters). May include line breaks and hashtags. |
| `data.content_type` | string | Image · Video · Carousel · Reel | Image · Video · Carousel · Reel |
| `data.posted_at` | string | 게시 시각 (ISO 8601) | Posting time (ISO 8601) |
| `data.likes` | integer | 좋아요 수. 숨김이면 null | Like count. null if hidden |
| `data.comments` | integer | 댓글 수 | Comment count |
| `data.views` | integer | 조회수 (영상). 없으면 null | View count (video). null if absent |
| `data.duration_sec` | number | 영상 길이(초). 없으면 null | Video length (seconds). null if absent |
| `data.hashtags` | array | 해시태그 | Hashtags |
| `data.is_paid_partnership` | boolean | 유료 광고 표시 여부 | Whether it is marked as a paid promotion |
| `data.coauthors` | array | 공동 작성자 사용자명 | Co-author usernames |
| `data.thumbnail_url` | string | 썸네일 주소 | Thumbnail URL |
| `data.image_urls` | array | 이미지 주소 목록 (최대 20개) | List of image URLs (up to 20) |
| `data.video_url` | string | 영상 주소. 없으면 빈 문자열 | Video URL. Empty string if absent |
| `data.author` | object | 작성자 정보 | Author information |
| `data.author.followers` | integer | 작성자 팔로워 수 | Author follower count |
| `data.author.is_verified` | boolean | 작성자 인증 여부 | Whether the author is verified |
| `data.author.profile_url` | string | 작성자 프로필 주소 | Author profile URL |
| `api` | object | API 호출 공통 데이터 | Common API call data |
| `api.success` | boolean | API 서버 정상 응답 여부 | Whether the API server responded normally |
| `api.cost` | integer | 차감된 포인트. 실패한 응답은 0 | Points deducted. 0 for failed responses |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 오류 |
| 404 | - | 게시물 없음 |
| 408 | - | 시간 초과 |
| 424 | - | 비공개·조회 실패 |


