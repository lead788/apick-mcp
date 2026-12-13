# 앱 리뷰 조회 (App store review lookup)

**앱의 사용자 리뷰와 평점을 조회하는 API.**

**Look up user reviews and ratings of mobile apps.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 앱 리뷰 조회 | `app_reviews` | Get iOS app metadata and customer reviews by numeric app id. iOS 앱 정보(평점·가격·장르)와 고객 리뷰를 함께 돌려줍니다. country 기본 kr, page 로 리뷰 페이지를 넘깁니다(최대 10). |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 앱 리뷰 조회 / App review lookup

- **하는 일 / Purpose**: 앱 리뷰 조회 / App review lookup. REST `POST /rest/app_reviews`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `appId` | string | 선택 / Optional | iOS 앱 ID입니다. 숫자 1~12자리이며 앞의 `id`는 붙여도 됩니다(대소문자 무관). 앞뒤 공백은 지웁니다. 예: `362057947`, `id362057947` | iOS app ID. 1 to 12 digits; a leading `id` may be included (case-insensitive). Leading and trailing spaces are removed. Example: `362057947`, `id362057947` |
| `country` | string | 선택 / Optional | 국가 코드 영문 두 글자입니다(대소문자 무관). 생략하면 `kr`입니다. 예: `kr`, `us`, `jp` | Two-letter country code (case-insensitive). `kr` if omitted. Example: `kr`, `us`, `jp` |
| `page` | integer | 선택 / Optional | 리뷰 페이지입니다. 기본 1입니다. 숫자가 아니거나 1보다 작으면 1, 10보다 크면 10으로 처리합니다. 예: `2` | Review page. Default 1. If not a number or less than 1, treated as 1; above 10, treated as 10. Example: `2` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "appId": "362057947",
    "country": "kr",
    "page": 1,
    "app": {
      "appId": "362057947",
      "name": "앱 이름",
      "sellerName": "제공자",
      "bundleId": "com.example.app",
      "price": 0,
      "currency": "KRW",
      "averageUserRating": 4.5,
      "userRatingCount": 1200,
      "genres": [
        "유틸리티"
      ],
      "version": "3.2.0",
      "releasedAt": "2026-09-30T07:00:00Z",
      "artworkUrl": "https://example.com/icon.png",
      "url": "https://example.com/app/id362057947"
    },
    "reviews": [
      {
        "id": "1",
        "author": "사용자",
        "rating": 5,
        "version": "3.2.0",
        "title": "좋아요",
        "content": "잘 씁니다",
        "updated": "2026-01-01T00:00:00-07:00"
      }
    ],
    "reviewCount": 1,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 320,
    "pl_id": 1234567
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.appId` | string | 요청한 앱 ID(숫자만)입니다. | App ID requested (digits only). |
| `data.country` | string | 조회한 국가 코드(소문자)입니다. | Country code queried (lowercase). |
| `data.page` | integer | 실제로 조회한 리뷰 페이지입니다. 범위를 벗어난 값은 1 또는 10으로 바뀌어 옵니다. | Review page actually queried. Out-of-range values are changed to 1 or 10. |
| `data.app` | object | 앱 정보입니다. 해당 국가에서 앱 정보를 찾지 못하면 null일 수 있습니다. | App information. May be null if app information is not found in that country. |
| `data.app.appId` | string | 앱 ID입니다. | App ID. |
| `data.app.name` | string | 앱 이름입니다. | App name. |
| `data.app.sellerName` | string | 제공자 이름입니다. | Provider name. |
| `data.app.bundleId` | string | 앱 번들 ID입니다. | App bundle ID. |
| `data.app.price` | number | 판매 가격입니다. 무료는 0이고, 값이 없으면 null입니다. | Sale price. 0 for free; null if no value. |
| `data.app.currency` | string | 가격 통화입니다(예: KRW). | Price currency (e.g. KRW). |
| `data.app.averageUserRating` | number | 평균 평점입니다. 평가가 없으면 null입니다. | Average rating. null if there are no ratings. |
| `data.app.userRatingCount` | integer | 평가 수입니다. 평가가 없으면 null 또는 0입니다. | Rating count. null or 0 if there are no ratings. |
| `data.app.genres[]` | array | 장르 이름 목록입니다. | List of genre names. |
| `data.app.version` | string | 현재 버전입니다. | Current version. |
| `data.app.releasedAt` | string | 현재 버전 출시 시각(ISO 8601)입니다. | Current version release time (ISO 8601). |
| `data.app.artworkUrl` | string | 앱 아이콘 이미지 주소입니다. | App icon image URL. |
| `data.app.url` | string | 앱 상세 페이지 주소입니다. | App detail page URL. |
| `data.reviews[]` | array | 리뷰 목록(최신순)입니다. | List of reviews (newest first). |
| `data.reviews[].id` | string | 리뷰 ID입니다. 중복 저장을 막는 키로 씁니다. | Review ID. Use it as a key to prevent duplicate storage. |
| `data.reviews[].author` | string | 작성자 표시 이름입니다. | Author display name. |
| `data.reviews[].rating` | integer | 별점 1~5입니다. 읽지 못하면 null입니다. | Star rating 1-5. null if it could not be read. |
| `data.reviews[].version` | string | 리뷰를 쓴 시점의 앱 버전입니다. 없으면 빈 문자열입니다. | App version when the review was written. Empty string if none. |
| `data.reviews[].title` | string | 리뷰 제목입니다. | Review title. |
| `data.reviews[].content` | string | 리뷰 본문입니다. | Review text. |


