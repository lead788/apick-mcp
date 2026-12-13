# 유튜브 영상·채널·댓글 조회 (YouTube video, channel and comment data)

**유튜브 영상·채널·검색·댓글·자막·썸네일 정보를 조회하는 API(비공식).**

**Unofficial YouTube video, channel, search, comment, subtitle and thumbnail data API.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 유튜브 검색 | `youtube_search` | Search YouTube by keyword and list videos, shorts, channels or playlists with title, channel, duration, views and thumbnail. Supports sort (relevance, date, views, rating) and filters (upload date, type, duration). 키워드로 |
| 유튜브 채널 조회 | `youtube_channel` | Look up a YouTube channel (name, handle, subscribers, description) and list items of its videos, shorts, live or playlists tab. 유튜브 채널의 이름·핸들·구독자 수·소개와 영상·쇼츠·라이브·재생목록 탭의 목록을 조회합니다. |
| 유튜브 영상 정보 조회 | `youtube_metadata` | Look up metadata of a public YouTube video: title, channel, duration, views, likes, upload date, description, tags, chapters and thumbnails. 유튜브 공개 영상의 제목·채널·길이·조회수·좋아요·업로드일·설명·태그·챕터·썸네일 목록을 조회합니다. |
| 유튜브 댓글 조회 | `youtube_comments` | List comments of a public YouTube video sorted by top or newest, with author, text, likes, pinned/hearted flags and optional replies. 유튜브 공개 영상의 댓글을 인기순 또는 최신순으로 조회합니다. |
| 유튜브 자막 다운로드 | `youtube_subtitle` | Download the subtitles of a public YouTube video in one language as VTT, SRT or plain text. 유튜브 공개 영상의 자막을 언어별로 VTT·SRT·텍스트 파일로 내려받습니다. 제공 언어는 youtube_subtitle_list로 확인합니다. |
| 유튜브 썸네일 다운로드 | `youtube_thumbnail` | Download the largest thumbnail of a public YouTube video as a JPG image. 유튜브 공개 영상의 가장 큰 썸네일 이미지를 JPG 파일로 내려받습니다. |
| 자막 목록 조회 | `youtube_subtitle_list` | List the manual and auto-generated subtitle languages available for a public YouTube video. 유튜브 공개 영상에서 제공하는 수동 자막과 자동 생성 자막의 언어 목록을 조회합니다. |
| 재생목록 조회 | `youtube_playlist` | Look up a public YouTube playlist: title, channel, video count and the list of videos in it. 유튜브 공개 재생목록의 제목·채널·영상 수와 수록 영상 목록을 조회합니다. |
| 해시태그 영상 조회 | `youtube_hashtag` | List videos on a YouTube hashtag page. 유튜브 해시태그 페이지에 올라온 영상 목록을 조회합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 유튜브 검색 / YouTube video search

- **하는 일 / Purpose**: 유튜브 검색 / YouTube video search. REST `POST /rest/youtube_search`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_channel \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"channel":"sample-channel","url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 선택 / Optional | 검색어입니다. 앞뒤 공백을 지운 뒤 1~200자여야 하며 줄바꿈 같은 제어 문자는 쓸 수 없습니다. 예: `파이썬 기초 강좌` | Search query. After trimming whitespace, it must be 1~200 characters and cannot contain control characters such as line breaks. Example: `파이썬 기초 강좌` |
| `count` | integer | 선택 / Optional | 받을 결과 수입니다. 1~50 사이 정수이며 기본 10입니다. 범위를 벗어나면 입력 오류입니다. | Number of results to receive. An integer between 1 and 50; default 10. Out-of-range values are an input error. |
| `sort` | string | 선택 / Optional | 정렬입니다. 기본 `relevance`입니다. 아래 sort 허용값 표의 값을 씁니다(대소문자 무관). | Sort order. Default `relevance`. Use the values in the sort allowed-values table below (case-insensitive). |
| `type` | string | 선택 / Optional | 결과 종류입니다. 기본 `any`입니다. 아래 type 허용값 표의 값을 씁니다. | Result type. Default `any`. Use the values in the type allowed-values table below. |
| `upload_date` | string | 선택 / Optional | 업로드 시기입니다. 기본 `any`입니다. 아래 upload_date 허용값 표의 값을 씁니다. | Upload time. Default `any`. Use the values in the upload_date allowed-values table below. |
| `duration` | string | 선택 / Optional | 영상 길이입니다. 기본 `any`입니다. 아래 duration 허용값 표의 값을 씁니다. | Video length. Default `any`. Use the values in the duration allowed-values table below. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "query": "파이썬 기초 강좌",
    "count": 2,
    "results": [
      {
        "type": "video",
        "id": "Xy12AbCdEfG",
        "url": "https://www.youtube.com/watch?v=Xy12AbCdEfG",
        "title": "파이썬 기초 강좌 1강",
        "description": null,
        "duration": 1532,
        "view_count": 1200000,
        "live_status": null,
        "published_at": null,
        "channel": {
          "id": "UCxxxxxxxxxxxxxxxxxxxxxx",
          "name": "예시 채널",
          "url": "https://www.youtube.com/channel/UCxxxxxxxxxxxxxxxxxxxxxx",
          "handle": "@example"
        },
        "thumbnail": "https://i.ytimg.com/vi/Xy12AbCdEfG/hqdefault.jpg"
      },
      {
        "type": "short",
        "id": "aBcDeFgHiJk",
        "url": "https://www.youtube.com/shorts/aBcDeFgHiJk",
        "title": "파이썬 1분 팁",
        "description": null,
        "duration": 45,
        "view_count": 35000,
        "live_status": null,
        "published_at": null,
        "channel": null,
        "thumbnail": "https://i.ytimg.com/vi/aBcDeFgHiJk/hqdefault.jpg"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 4100,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.query` | string | 앞뒤 공백을 지운 검색어입니다. | Search term with leading and trailing whitespace removed. |
| `data.count` | integer | 이번 응답에 담긴 결과 수입니다. 0이면 조건에 맞는 결과가 비어 있습니다. | Number of results in this response. 0 means no results match the criteria. |
| `data.results[]` | array | 검색 결과 목록입니다. 항목마다 type에 따라 채워지는 필드가 다릅니다. | List of search results. The fields populated for each item depend on type. |
| `data.results[].type` | string | video(영상)·short(쇼츠)·channel(채널)·playlist(재생목록) 중 하나입니다. | One of video, short, channel, playlist. |
| `data.results[].id` | string | 영상 ID(11자리)·채널 ID(UC…)·재생목록 ID입니다. | Video ID (11 characters), channel ID (UC...), or playlist ID. |
| `data.results[].url` | string | 항목 주소입니다. 쇼츠는 /shorts/ 주소입니다. | Item URL. Shorts use a /shorts/ URL. |
| `data.results[].title` | string | 제목입니다. 채널은 채널 이름입니다. 없으면 null입니다. | Title. For a channel, the channel name. null if absent. |
| `data.results[].description` | string | 설명 일부입니다. 영상·쇼츠·채널 항목에 오며 없으면 null입니다. | Part of the description. Provided for video, short, and channel items; null if absent. |
| `data.results[].duration` | integer | 영상 길이(초)입니다. 영상·쇼츠 항목만이며 모르면 null입니다. | Video length (seconds). Video and short items only; null if unknown. |
| `data.results[].view_count` | integer | 조회수입니다. 영상·쇼츠 항목만이며 모르면 null입니다. | View count. Video and short items only; null if unknown. |
| `data.results[].live_status` | string | 라이브 상태(is_live·was_live 등)입니다. 영상·쇼츠 항목만이며 일반 영상은 null입니다. | Live status (is_live, was_live, etc.). Video and short items only; null for regular videos. |
| `data.results[].published_at` | string | 게시 시각(ISO 8601)입니다. 영상·쇼츠 항목만이며 값이 없으면 null입니다. | Publish time (ISO 8601). Video and short items only; null if no value. |
| `data.results[].channel` | object | 올린 채널 {id, name, url, handle}입니다. 영상·쇼츠·재생목록 항목에 오며 없으면 null입니다. | Uploading channel {id, name, url, handle}. Provided for video, short, and playlist items; null if absent. |
| `data.results[].handle` | string | 채널 핸들(@이름)입니다. 채널 항목만이며 없으면 null입니다. | Channel handle (@name). Channel items only; null if absent. |
| `data.results[].follower_count` | integer | 구독자 수입니다. 채널 항목만이며 비공개면 null입니다. | Subscriber count. Channel items only; null if hidden. |
| `data.results[].is_verified` | boolean | 인증 채널 여부입니다. 채널 항목만입니다. | Whether the channel is verified. Channel items only. |
| `data.results[].video_count` | integer | 수록 영상 수입니다. 재생목록 항목만이며 모르면 null입니다. | Number of videos in the playlist. Playlist items only; null if unknown. |
| `data.results[].thumbnail` | string | 대표 썸네일 주소입니다. 없으면 null입니다. | Main thumbnail URL. null if absent. |
| `data.success` | integer | 성공이면 1입니다. | 1 on success. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 성공한 응답에만 옵니다. | Payment record number. Only present in successful responses. |

### 유튜브 채널 조회 / YouTube channel lookup

- **하는 일 / Purpose**: 유튜브 채널 조회 / YouTube channel lookup. REST `POST /rest/youtube_channel`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_metadata \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `channel` | string | 선택 / Optional | 채널 주소(`/@핸들`·`/channel/UC…`·`/c/이름`·`/user/이름`), 핸들(`@이름`), 채널 ID(`UC`로 시작하는 24자) 중 하나입니다. 핸들은 앞의 `@`가 있어야 합니다. 예: `@YouTube`, `UCBR8-60-B28hp2BmDPdntcQ` | One of: channel URL (`/@handle`, `/channel/UC…`, `/c/name`, `/user/name`), handle (`@name`), or channel ID (24 characters starting with `UC`). Handles must include the leading `@`. Example: `@YouTube`, `UCBR8-60-B28hp2BmDPdntcQ` |
| `url` | string | 선택 / Optional | `channel` 대신 같은 값을 이 이름으로 보내도 됩니다. 둘 다 보내면 `channel`을 씁니다. | The same value may be sent under this name instead of `channel`. If both are sent, `channel` is used. |
| `tab` | string | 선택 / Optional | 받을 목록입니다. 기본 `videos`입니다. 아래 tab 허용값 표의 값을 씁니다(대소문자 무관). | List to receive. Default `videos`. Use the values in the tab allowed-values table below (case-insensitive). |
| `count` | integer | 선택 / Optional | 받을 항목 수입니다. 1~100 사이 정수이며 기본 30입니다. 범위를 벗어나면 입력 오류입니다. | Number of items to receive. An integer between 1 and 100; default 30. Out-of-range values are an input error. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "channel": {
      "id": "UCBR8-60-B28hp2BmDPdntcQ",
      "name": "YouTube",
      "url": "https://www.youtube.com/channel/UCBR8-60-B28hp2BmDPdntcQ",
      "handle": "@YouTube",
      "description": "채널 소개글이 그대로 옵니다.",
      "follower_count": 40000000,
      "is_verified": true,
      "tags": [],
      "thumbnail": "https://yt3.googleusercontent.com/sample=s900-c-k-c0x00ffffff-no-rj"
    },
    "tab": "videos",
    "count": 1,
    "items": [
      {
        "type": "video",
        "id": "Xy12AbCdEfG",
        "url": "https://www.youtube.com/watch?v=Xy12AbCdEfG",
        "title": "예시 영상",
        "description": null,
        "duration": 95,
        "view_count": 1200000,
        "live_status": null,
        "published_at": null,
        "channel": {
          "id": "UCBR8-60-B28hp2BmDPdntcQ",
          "name": "YouTube",
          "url": "https://www.youtube.com/channel/UCBR8-60-B28hp2BmDPdntcQ",
          "handle": "@YouTube"
        },
        "thumbnail": "https://i.ytimg.com/vi/Xy12AbCdEfG/hqdefault.jpg"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 3500,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.channel.id` | string | 채널 ID(UC…)입니다. 바뀌지 않는 식별자이므로 채널을 저장할 때는 핸들보다 이 값을 키로 쓰세요. | Channel ID (UC...). It is an immutable identifier, so use this value rather than the handle as the key when storing channels. |
| `data.channel.name` | string | 채널 이름입니다. | Channel name. |
| `data.channel.url` | string | 채널 주소(/channel/UC…)입니다. | Channel URL (/channel/UC...). |
| `data.channel.handle` | string | 채널 핸들(@이름)입니다. 없으면 null입니다. | Channel handle (@name). null if absent. |
| `data.channel.description` | string | 채널 소개입니다. 없으면 빈 문자열입니다. | Channel description. Empty string if none. |
| `data.channel.follower_count` | integer | 구독자 수입니다. 구독자 수를 숨긴 채널은 null이면 0으로 바꿔 저장할 필요가 없습니다. | Subscriber count. null for channels that hide it; no need to convert it to 0 when storing. |
| `data.channel.is_verified` | boolean | 인증 채널 여부입니다. | Whether the channel is verified. |
| `data.channel.tags[]` | array | 채널 키워드 문자열 목록입니다. | List of channel keyword strings. |
| `data.channel.thumbnail` | string | 프로필 이미지 주소입니다. 없으면 null입니다. | Profile image URL. null if absent. |
| `data.tab` | string | 조회한 탭입니다. | Tab queried. |
| `data.count` | integer | 이번 응답에 담긴 항목 수입니다. 요청한 count보다 작으면 그 탭에 항목이 그만큼만 있는 것입니다. | Number of items in this response. If smaller than the requested count, the tab simply has that many items. |
| `data.items[]` | array | 탭 목록입니다. 항목 형식은 유튜브 검색 결과의 results[]와 같습니다. 영상·쇼츠 항목은 type·id·url·title·description·duration·view_count·live_status·published_at·channel·... | List of tab items. Item format is the same as results[] in YouTube search results. Video and short items contain type, id, url, title, description, duration, view_count, live_status, published_at, channel, ... |
| `data.success` | integer | 성공이면 1입니다. | 1 on success. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 성공한 응답에만 옵니다. | Payment record number. Only present in successful responses. |

### 유튜브 영상 정보 조회 / YouTube video information lookup

- **하는 일 / Purpose**: 유튜브 영상 정보 조회 / YouTube video information lookup. REST `POST /rest/youtube_metadata`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_comments \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url","count":1}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 선택 / Optional | 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. `www.`·`m.`·`music.` 주소도 받으며 2,048자까지입니다. 재생목록·채널 주소는 받지 않습니다. 예: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `dQw4w9WgXcQ` | Video URL (`watch?v=`, `youtu.be/`, `/shorts/`, `/live/`, `/embed/`) or 11-character video ID. `www.`, `m.`, and `music.` URLs are also accepted, up to 2,048 characters. Playlist and channel URLs are not accepted. Example: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `dQw4w9WgXcQ` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "video_id": "dQw4w9WgXcQ",
    "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "title": "Rick Astley - Never Gonna Give You Up (Official Video)",
    "description": "영상 설명 전문이 그대로 옵니다.",
    "channel": {
      "id": "UCuAXFkgsw1L7xaCfnd5JJOw",
      "name": "Rick Astley",
      "url": "https://www.youtube.com/channel/UCuAXFkgsw1L7xaCfnd5JJOw",
      "handle": "@RickAstleyYT",
      "follower_count": 4300000,
      "is_verified": true
    },
    "upload_date": "2009-10-25",
    "duration": 213,
    "view_count": 1700000000,
    "like_count": 18000000,
    "comment_count": 2400000,
    "categories": [
      "Music"
    ],
    "tags": [
      "rick astley",
      "never gonna give you up"
    ],
    "language": "en",
    "live_status": "not_live",
    "availability": "public",
    "age_limit": 0,
    "chapters": [],
    "thumbnail": "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    "thumbnails": [
      {
        "url": "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
        "width": 1280,
        "height": 720
      }
    ],
    "subtitle_languages": [
      "en",
      "ja"
    ],
    "automatic_caption_count": 158,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 3900,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.video_id` | string | 영상 ID(11자리)입니다. | Video ID (11 characters). |
| `data.url` | string | 표준 영상 주소(watch?v=)입니다. | Canonical video URL (watch?v=). |
| `data.title` | string | 제목입니다. | Title. |
| `data.description` | string | 영상 설명 전문입니다. 없으면 빈 문자열입니다. | Full video description. Empty string if none. |
| `data.channel.id` | string | 채널 ID(UC…)입니다. | Channel ID (UC...). |
| `data.channel.name` | string | 채널 이름입니다. | Channel name. |
| `data.channel.url` | string | 채널 주소입니다. | Channel URL. |
| `data.channel.handle` | string | 채널 핸들입니다. 없으면 null입니다. | Channel handle. null if absent. |
| `data.channel.follower_count` | integer | 구독자 수입니다. 숨긴 채널은 null입니다. | Subscriber count. null for channels that hide it. |
| `data.channel.is_verified` | boolean | 인증 채널 여부입니다. | Whether the channel is verified. |
| `data.upload_date` | string | 업로드일(YYYY-MM-DD)입니다. 모르면 null입니다. | Upload date (YYYY-MM-DD). null if unknown. |
| `data.duration` | integer | 영상 길이(초)입니다. 라이브 중이거나 모르면 null입니다. | Video length (seconds). null if live or unknown. |
| `data.view_count` | integer | 조회수입니다. 확인할 수 없으면 null입니다. | View count. null if unavailable. |
| `data.like_count` | integer | 좋아요 수입니다. 숨긴 영상은 null입니다. | Like count. null for videos that hide it. |
| `data.comment_count` | integer | 댓글 수입니다. 댓글이 꺼졌거나 확인할 수 없으면 null입니다. | Comment count. null if comments are disabled or unavailable. |
| `data.categories[]` | array | 카테고리 이름 목록입니다. 예: Music | List of category names. e.g. Music |
| `data.tags[]` | array | 업로더가 단 태그 목록입니다. | List of tags added by the uploader. |
| `data.language` | string | 영상 언어 코드입니다. 모르면 null입니다. | Video language code. null if unknown. |
| `data.live_status` | string | not_live·is_live·is_upcoming·was_live·post_live 중 하나입니다. 모르면 null입니다. | One of not_live, is_live, is_upcoming, was_live, post_live. null if unknown. |
| `data.availability` | string | 공개 범위입니다. public(공개)·unlisted(링크를 아는 사람만) 등이며 모르면 null입니다. | Visibility. public, unlisted (only people with the link), etc.; null if unknown. |
| `data.age_limit` | integer | 시청 연령 제한입니다. 0이면 제한이 없습니다. | Age restriction. 0 means no restriction. |
| `data.chapters[]` | array | 챕터 목록입니다. 항목마다 title·start_time(초)·end_time(초)이 옵니다. 챕터가 없으면 빈 배열입니다. | List of chapters. Each item has title, start_time (seconds), and end_time (seconds). Empty array if there are no chapters. |
| `data.thumbnail` | string | 가장 큰 썸네일 주소입니다. | URL of the largest thumbnail. |
| `data.thumbnails[]` | array | 썸네일 목록입니다. 큰 순서이며 항목마다 url·width·height가 옵니다. | List of thumbnails, largest first. Each item has url, width, and height. |

### 유튜브 댓글 조회 / YouTube comment lookup

- **하는 일 / Purpose**: 유튜브 댓글 조회 / YouTube comment lookup. REST `POST /rest/youtube_comments`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_subtitle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url","lang":"sample-lang"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 선택 / Optional | 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://www.youtube.com/watch?v=9bZkp7q19f0` | Video URL (`watch?v=`, `youtu.be/`, `/shorts/`, `/live/`, `/embed/`) or 11-character video ID. Example: `https://www.youtube.com/watch?v=9bZkp7q19f0` |
| `count` | integer | 선택 / Optional | 받을 댓글 수입니다. 답글을 포함한 개수이며 1~200 사이 정수, 기본 20입니다. 범위를 벗어나면 입력 오류입니다. | Number of comments to receive. Count includes replies; an integer between 1 and 200, default 20. Out-of-range values are an input error. |
| `sort` | string | 선택 / Optional | 정렬입니다. `top`(인기순, 기본값) 또는 `new`(최신순)입니다. | Sort order. `top` (popular, default) or `new` (newest). |
| `replies` | string | 선택 / Optional | 답글 포함 여부입니다. `true`·`false`(또는 `1`·`0`)이며 기본 `false`입니다. `true`이면 댓글마다 답글을 최대 5개까지 붙입니다. | Whether to include replies. `true`/`false` (or `1`/`0`); default `false`. If `true`, up to 5 replies are attached to each comment. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "video_id": "9bZkp7q19f0",
    "title": "PSY - GANGNAM STYLE(강남스타일) M/V",
    "sort": "top",
    "include_replies": false,
    "count": 1,
    "comments": [
      {
        "id": "UgxSampleCommentId0000",
        "parent_id": null,
        "text": "댓글 본문이 그대로 옵니다.",
        "author": "@example-viewer",
        "author_channel_id": "UCxxxxxxxxxxxxxxxxxxxxxx",
        "author_url": "https://www.youtube.com/channel/UCxxxxxxxxxxxxxxxxxxxxxx",
        "author_thumbnail": "https://yt3.ggpht.com/sample=s88-c-k-c0x00ffffff-no-rj",
        "author_is_uploader": false,
        "author_is_verified": false,
        "like_count": 1520,
        "is_pinned": false,
        "is_hearted": false,
        "published_at": "2026-09-20T00:00:00.000Z"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 7200,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.video_id` | string | 영상 ID(11자리)입니다. | Video ID (11 characters). |
| `data.title` | string | 영상 제목입니다. | Video title. |
| `data.sort` | string | 적용한 정렬(top·new)입니다. | Sort order applied (top, new). |
| `data.include_replies` | boolean | 답글을 포함했는지 여부입니다. | Whether replies are included. |
| `data.count` | integer | 이번 응답에 담긴 댓글 수(답글 포함)입니다. | Number of comments in this response (including replies). |
| `data.comments[]` | array | 댓글 목록입니다. | List of comments. |
| `data.comments[].id` | string | 댓글 ID입니다. 중복 확인 키로 씁니다. | Comment ID. Use it as a key for deduplication. |
| `data.comments[].parent_id` | string | 답글이면 부모 댓글 ID, 최상위 댓글이면 null입니다. | Parent comment ID if this is a reply; null for a top-level comment. |
| `data.comments[].text` | string | 댓글 본문입니다. | Comment text. |
| `data.comments[].author` | string | 작성자 표시 이름입니다. 없으면 null입니다. | Author display name. null if absent. |
| `data.comments[].author_channel_id` | string | 작성자 채널 ID(UC…)입니다. 없으면 null입니다. | Author channel ID (UC...). null if absent. |
| `data.comments[].author_url` | string | 작성자 채널 주소입니다. 없으면 null입니다. | Author channel URL. null if absent. |
| `data.comments[].author_thumbnail` | string | 작성자 프로필 이미지 주소입니다. 없으면 null입니다. | Author profile image URL. null if absent. |
| `data.comments[].author_is_uploader` | boolean | 영상 게시자 본인의 댓글이면 true입니다. | true if the comment is by the video's own uploader. |
| `data.comments[].author_is_verified` | boolean | 인증 채널 작성자면 true입니다. | true if the author's channel is verified. |
| `data.comments[].like_count` | integer | 좋아요 수입니다. 확인할 수 없으면 null입니다. | Like count. null if unavailable. |
| `data.comments[].is_pinned` | boolean | 고정 댓글이면 true입니다. | true if it is a pinned comment. |
| `data.comments[].is_hearted` | boolean | 게시자가 하트를 남긴 댓글이면 true입니다. | true if the uploader gave the comment a heart. |
| `data.comments[].published_at` | string | 작성 시각(ISO 8601)입니다. 날짜 단위 근삿값이며 없으면 null입니다. | Posting time (ISO 8601). Approximate to the day; null if absent. |
| `data.success` | integer | 성공이면 1입니다. | 1 on success. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 성공한 응답에만 옵니다. | Payment record number. Only present in successful responses. |

### 유튜브 자막 다운로드 / YouTube subtitle download

- **하는 일 / Purpose**: 유튜브 자막 다운로드 / YouTube subtitle download. REST `POST /rest/youtube_subtitle`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_thumbnail \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 선택 / Optional | 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://www.youtube.com/watch?v=dQw4w9WgXcQ` | Video URL (`watch?v=`, `youtu.be/`, `/shorts/`, `/live/`, `/embed/`) or 11-character video ID. Example: `https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| `lang` | string | 선택 / Optional | 자막 언어 코드입니다. 자막 목록 조회의 `lang` 값을 그대로 씁니다. 영문·숫자로 시작하고 영문·숫자·`-`·`_` 1~20자입니다. 예: `ko`, `en`, `en-US`, `en-orig` | Subtitle language code. Use the `lang` value from the subtitle list lookup as is. Starts with a letter or digit; 1~20 characters of letters, digits, `-`, and `_`. Example: `ko`, `en`, `en-US`, `en-orig` |
| `format` | string | 선택 / Optional | 파일 형식입니다. 기본 `vtt`입니다. 아래 format 허용값 표의 값을 씁니다(대소문자 무관). | File format. Default `vtt`. Use the values in the format allowed-values table below (case-insensitive). |
| `type` | string | 선택 / Optional | 자막 종류입니다. 기본 `any`입니다. 아래 type 허용값 표의 값을 씁니다(대소문자 무관). | Subtitle type. Default `any`. Use the values in the type allowed-values table below (case-insensitive). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "error": "요청한 언어의 자막을 찾을 수 없습니다. 자막 목록 조회로 제공 언어를 확인해 주세요.",
    "success": 0
  },
  "api": {
    "cost": 0,
    "success": true,
    "ms": 2600
  }
}
```

### 유튜브 썸네일 다운로드 / YouTube thumbnail download

- **하는 일 / Purpose**: 유튜브 썸네일 다운로드 / YouTube thumbnail download. REST `POST /rest/youtube_thumbnail`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_subtitle_list \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 선택 / Optional | 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `dQw4w9WgXcQ` | Video URL (`watch?v=`, `youtu.be/`, `/shorts/`, `/live/`, `/embed/`) or 11-character video ID. Example: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `dQw4w9WgXcQ` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "error": "영상을 찾을 수 없습니다. 삭제·비공개 영상이거나 잘못된 주소입니다.",
    "success": 0
  },
  "api": {
    "cost": 0,
    "success": true,
    "ms": 2100
  }
}
```

### 자막 목록 조회 / Subtitle list lookup

- **하는 일 / Purpose**: 자막 목록 조회 / Subtitle list lookup. REST `POST /rest/youtube_subtitle_list`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_playlist \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url","count":1}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 선택 / Optional | 영상 주소(`watch?v=`·`youtu.be/`·`/shorts/`·`/live/`·`/embed/`) 또는 11자리 영상 ID입니다. 예: `https://youtu.be/dQw4w9WgXcQ` | Video URL (`watch?v=`, `youtu.be/`, `/shorts/`, `/live/`, `/embed/`) or 11-character video ID. Example: `https://youtu.be/dQw4w9WgXcQ` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "video_id": "dQw4w9WgXcQ",
    "title": "Rick Astley - Never Gonna Give You Up (Official Video)",
    "original_language": "en",
    "subtitle_count": 2,
    "automatic_caption_count": 2,
    "subtitles": [
      {
        "lang": "en",
        "name": "English",
        "auto": false,
        "formats": [
          "vtt",
          "srv3"
        ]
      },
      {
        "lang": "ja",
        "name": "Japanese",
        "auto": false,
        "formats": [
          "vtt",
          "srv3"
        ]
      }
    ],
    "automatic_captions": [
      {
        "lang": "en-orig",
        "name": "English (Original)",
        "auto": true,
        "formats": [
          "vtt"
        ],
        "translated": false
      },
      {
        "lang": "ko",
        "name": "Korean",
        "auto": true,
        "formats": [
          "vtt"
        ],
        "translated": true
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 3700,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.video_id` | string | 영상 ID(11자리)입니다. | Video ID (11 characters). |
| `data.title` | string | 영상 제목입니다. | Video title. |
| `data.original_language` | string | 영상 원어 코드입니다. 확인할 수 없으면 null입니다. | Original language code of the video. null if unavailable. |
| `data.subtitle_count` | integer | 수동 자막 언어 수입니다. | Number of manual subtitle languages. |
| `data.automatic_caption_count` | integer | 자동 생성 자막 언어 수입니다. | Number of auto-generated subtitle languages. |
| `data.subtitles[]` | array | 업로더가 올린 수동 자막 목록입니다. 언어 코드순입니다. | List of manual subtitles uploaded by the uploader, ordered by language code. |
| `data.subtitles[].lang` | string | 언어 코드입니다. 자막 다운로드의 lang에 그대로 넣습니다. 예: en, ko, en-US | Language code. Pass it as-is to lang in the subtitle download. e.g. en, ko, en-US |
| `data.subtitles[].name` | string | 언어 이름입니다. 없으면 null입니다. | Language name. null if absent. |
| `data.subtitles[].auto` | boolean | 수동 자막은 항상 false입니다. | Always false for manual subtitles. |
| `data.subtitles[].formats[]` | array | 원본에서 제공하는 자막 형식 이름 목록입니다. 다운로드 형식은 자막 다운로드의 format으로 고릅니다. | List of subtitle format names provided by the source. Choose the download format with format in the subtitle download. |
| `data.automatic_captions[]` | array | 자동 생성 자막 목록입니다. 항목 형식은 subtitles[]와 같고 auto가 true이며 translated가 더 붙습니다. | List of auto-generated subtitles. Item format is the same as subtitles[], with auto set to true and translated added. |
| `data.automatic_captions[].translated` | boolean | 자동 번역 자막이면 true, 영상 원어의 음성 인식 자막이면 false입니다. -orig로 끝나는 lang(예: en-orig)과 같은 언어의 lang(예: en)이 원어 자막입니다. 원어를 확인이 어려운 영상은 모두 false로 옵니다. | true for auto-translated subtitles, false for speech-recognition subtitles in the video's original language. A lang ending in -orig (e.g. en-orig) and the same language's lang (e.g. en) are the original-language subtitles. For videos where the original language is hard to determine, all are returned as false. |
| `data.success` | integer | 성공이면 1입니다. | 1 on success. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 성공한 응답에만 옵니다. | Payment record number. Only present in successful responses. |

### 재생목록 조회 / Look up a playlist

- **하는 일 / Purpose**: 재생목록 조회 / Look up a playlist. REST `POST /rest/youtube_playlist`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/youtube_hashtag \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"hashtag":"sample-hashtag","count":1}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 선택 / Optional | 재생목록 주소(`playlist?list=…`), `list=`가 붙은 영상 재생 주소, 재생목록 ID 중 하나입니다. 재생목록 ID는 `PL`·`UU`·`LL`·`FL`·`OL`·`RD`·`OLAK5uy_`로 시작합니다. `list=`가 없는 영상 주소는 받지 않습니다. 예: `https://www.youtube.com/playlist?list=PLRqwX-V7Uu6ZiZxtDDRCi6uhfTH4FilpH` | One of: playlist URL (`playlist?list=…`), a video watch URL with `list=`, or a playlist ID. Playlist IDs start with `PL`, `UU`, `LL`, `FL`, `OL`, `RD`, or `OLAK5uy_`. Video URLs without `list=` are not accepted. Example: `https://www.youtube.com/playlist?list=PLRqwX-V7Uu6ZiZxtDDRCi6uhfTH4FilpH` |
| `count` | integer | 선택 / Optional | 받을 영상 수입니다. 1~200 사이 정수이며 기본 50입니다. 범위를 벗어나면 입력 오류입니다. | Number of videos to receive. An integer between 1 and 200; default 50. Out-of-range values are an input error. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "playlist_id": "PLRqwX-V7Uu6ZiZxtDDRCi6uhfTH4FilpH",
    "url": "https://www.youtube.com/playlist?list=PLRqwX-V7Uu6ZiZxtDDRCi6uhfTH4FilpH",
    "title": "예시 재생목록",
    "description": "",
    "channel": {
      "id": "UCxxxxxxxxxxxxxxxxxxxxxx",
      "name": "예시 채널",
      "url": "https://www.youtube.com/channel/UCxxxxxxxxxxxxxxxxxxxxxx",
      "handle": "@example"
    },
    "video_count": 32,
    "view_count": 150000,
    "modified_date": "2026-09-01",
    "count": 2,
    "videos": [
      {
        "type": "video",
        "id": "Xy12AbCdEfG",
        "url": "https://www.youtube.com/watch?v=Xy12AbCdEfG",
        "title": "1강 시작하기",
        "description": null,
        "duration": 612,
        "view_count": 52000,
        "live_status": null,
        "published_at": null,
        "channel": {
          "id": "UCxxxxxxxxxxxxxxxxxxxxxx",
          "name": "예시 채널",
          "url": "https://www.youtube.com/channel/UCxxxxxxxxxxxxxxxxxxxxxx",
          "handle": "@example"
        },
        "thumbnail": "https://i.ytimg.com/vi/Xy12AbCdEfG/hqdefault.jpg"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 3800,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.playlist_id` | string | 재생목록 ID입니다. | Playlist ID. |
| `data.url` | string | 재생목록 주소입니다. | Playlist URL. |
| `data.title` | string | 재생목록 제목입니다. 없으면 null입니다. | Playlist title. null if absent. |
| `data.description` | string | 재생목록 설명입니다. 없으면 빈 문자열입니다. | Playlist description. Empty string if none. |
| `data.channel` | object | 재생목록을 만든 채널 {id, name, url, handle}입니다. 값이 없으면 null이며, 이때는 영상 항목의 channel을 확인하세요. | Channel {id, name, url, handle} that created the playlist. null if no value; in that case check channel on the video items. |
| `data.channel.handle` | string | 채널 핸들(@이름)입니다. 없으면 null입니다. | Channel handle (@name). null if absent. |
| `data.video_count` | integer | 재생목록 전체 영상 수입니다. 모르면 null입니다. | Total number of videos in the playlist. null if unknown. |
| `data.view_count` | integer | 재생목록 조회수입니다. 모르면 null입니다. | Playlist view count. null if unknown. |
| `data.modified_date` | string | 마지막 수정일(YYYY-MM-DD)입니다. 모르면 null입니다. | Last updated date (YYYY-MM-DD). null if unknown. |
| `data.count` | integer | 이번 응답에 담긴 영상 수입니다. | Number of videos in this response. |
| `data.videos[]` | array | 수록 영상 목록입니다. 항목 형식은 유튜브 검색 결과의 video·short 항목과 같습니다(type·id·url·title·description·duration·view_count·live_status·published_at·channel·th... | List of videos in the playlist. Item format is the same as the video and short items in YouTube search results (type, id, url, title, description, duration, view_count, live_status, published_at, channel, th... |
| `data.success` | integer | 성공이면 1입니다. | 1 on success. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 성공한 응답에만 옵니다. | Payment record number. Only present in successful responses. |

### 해시태그 영상 조회 / Hashtag video lookup

- **하는 일 / Purpose**: 해시태그 영상 조회 / Hashtag video lookup. REST `POST /rest/youtube_hashtag`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `hashtag` | string | 선택 / Optional | 해시태그입니다. 앞의 `#`은 붙여도 되고 빼도 됩니다. `#`을 뺀 뒤 한글·영문·숫자·밑줄(`_`)만 1~100자여야 하며 공백과 기호는 쓸 수 없습니다. 예: `kpop`, `#여행브이로그` | Hashtag. The leading `#` may be included or omitted. After removing `#`, it must be 1~100 characters of Korean, English, digits, and underscore (`_`) only; spaces and symbols are not allowed. Example: `kpop`, `#여행브이로그` |
| `count` | integer | 선택 / Optional | 받을 영상 수입니다. 1~100 사이 정수이며 기본 30입니다. 범위를 벗어나면 입력 오류입니다. | Number of videos to receive. An integer between 1 and 100; default 30. Out-of-range values are an input error. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "hashtag": "kpop",
    "count": 1,
    "videos": [
      {
        "type": "short",
        "id": "aBcDeFgHiJk",
        "url": "https://www.youtube.com/shorts/aBcDeFgHiJk",
        "title": "예시 쇼츠",
        "description": null,
        "duration": 28,
        "view_count": 540000,
        "live_status": null,
        "published_at": null,
        "channel": {
          "id": "UCxxxxxxxxxxxxxxxxxxxxxx",
          "name": "예시 채널",
          "url": "https://www.youtube.com/channel/UCxxxxxxxxxxxxxxxxxxxxxx",
          "handle": "@example"
        },
        "thumbnail": "https://i.ytimg.com/vi/aBcDeFgHiJk/hqdefault.jpg"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 4200,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.hashtag` | string | #을 뺀 해시태그입니다. 저장·비교할 때 이 값을 쓰세요. | Hashtag without the #. Use this value for storing and comparing. |
| `data.count` | integer | 이번 응답에 담긴 영상 수입니다. 요청한 수보다 적으면 그 해시태그에 올라온 영상이 그만큼만 있는 것입니다. | Number of videos in this response. If fewer than requested, that hashtag simply has that many videos. |
| `data.videos[]` | array | 영상·쇼츠 목록입니다. 둘이 섞여 오므로 type(video·short)으로 구분합니다. | List of videos and shorts. Both are mixed, so distinguish them by type (video, short). |
| `data.videos[].type` | string | video(영상) 또는 short(쇼츠)입니다. | video or short. |
| `data.videos[].id` | string | 영상 ID(11자리)입니다. | Video ID (11 characters). |
| `data.videos[].url` | string | 영상 주소입니다. 쇼츠는 /shorts/ 주소입니다. | Video URL. Shorts use a /shorts/ URL. |
| `data.videos[].title` | string | 제목입니다. 없으면 null입니다. | Title. null if absent. |
| `data.videos[].description` | string | 설명 일부입니다. 없으면 null입니다. | Part of the description. null if absent. |
| `data.videos[].duration` | integer | 영상 길이(초)입니다. 모르면 null입니다. | Video length (seconds). null if unknown. |
| `data.videos[].view_count` | integer | 조회수입니다. 값이 없으면 null입니다. | View count. null if no value. |
| `data.videos[].live_status` | string | 라이브 상태입니다. 일반 영상은 null입니다. | Live status. null for regular videos. |
| `data.videos[].published_at` | string | 게시 시각(ISO 8601)입니다. 값이 없으면 null입니다. | Publish time (ISO 8601). null if no value. |
| `data.videos[].channel` | object | 올린 채널 {id, name, url, handle}입니다. 없으면 null입니다. | Uploading channel {id, name, url, handle}. null if absent. |
| `data.videos[].thumbnail` | string | 대표 썸네일 주소입니다. 없으면 null입니다. | Main thumbnail URL. null if absent. |
| `data.success` | integer | 성공이면 1입니다. | 1 on success. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 성공한 응답에만 옵니다. | Payment record number. Only present in successful responses. |


