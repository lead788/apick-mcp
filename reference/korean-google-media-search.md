# 구글 이미지·뉴스·쇼핑·지도 검색과 순위 확인 (Google image, news, shopping and maps search with rank check)

**키워드로 이미지·뉴스·쇼핑·지도 장소를 검색하고 검색 순위를 확인하는 API.**

**Search images, news, shopping and map places by keyword and check Google search rankings.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 이미지 검색 | `google_image_search` | Google image search by keyword: return image results (image URL, source link, title). 특정 키워드의 구글 이미지 검색 결과(이미지 URL·게시 페이지 링크·제목)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다. |
| 뉴스 검색 | `google_news_search` | Google News search: return news results (title, publisher, published time, link) for a keyword. 키워드의 구글 뉴스 검색 결과(제목·언론사·게시 시각·링크)를 조회합니다. |
| 쇼핑 검색 | `google_shopping_search` | Google Shopping search: return product results (title, price, shop, rating, link) for a keyword. 키워드의 구글 쇼핑 검색 결과(상품명·가격·판매처·평점·링크)를 조회합니다. |
| 지도 장소 검색 | `google_maps_search` | Google Maps place search: return up to 20 places (name, address, phone, rating, reviews, hours, coordinates) for a keyword. 키워드의 구글 지도 장소(상호·주소·전화·평점·리뷰 수·영업시간·좌표)를 최대 20곳 조회합니다. 지도 페이지 렌더링 때문에 보통 15~25초, 최대 25초 안에 응답합니다 |
| 검색 순위 확인 | `google_rank_check` | Google rank check: find where a domain ranks (1-100) in Google results for a keyword. 키워드로 구글을 검색했을 때 지정한 도메인이 1~100위 중 몇 위에 노출되는지 확인합니다. 순위를 정하는 데 필요한 구간을 모두 확인하지 못하면 결과 없이 실패로 끝나며 과금되지 않습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 이미지 검색 / Image search results

- **하는 일 / Purpose**: 이미지 검색 / Image search results. REST `POST /rest/google_image_search`, 50P / 50 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/google_news_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 필수 / Required | 검색어입니다. 500자를 넘는 부분은 잘라서 검색합니다. 예: `제주도 바다` | Search query. Anything over 500 characters is truncated before searching. Example: `제주도 바다` |
| `page` | integer | 선택 / Optional | 결과 페이지 번호 1~5입니다. 생략하거나 숫자가 아니면 1입니다. 1페이지는 1~20번째, 5페이지는 81~100번째 결과입니다. 6 이상이면 범위 오류입니다. | Result page number, 1 to 5. If omitted or not a number, 1. Page 1 is results 1-20, page 5 is results 81-100. 6 or more is a range error. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "search_result_page": "/workspace/tools/google-search",
    "items": [
      {
        "link": "https://example.com/travel/jeju-beach",
        "img_link": "https://example.com/images/jeju-beach.jpg",
        "text1": "제주도 바다 여행 코스 추천",
        "text2": ""
      },
      {
        "link": "https://example.org/photo/12345",
        "img_link": "https://example.org/photo/12345/original.png",
        "text1": "제주 협재 해변 사진",
        "text2": ""
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 50,
    "ms": 3559,
    "pl_id": 1595647
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.items[]` | array | 이미지 검색 결과 목록입니다. 페이지당 최대 20건입니다. | List of image search results. Up to 20 per page. |
| `data.items[].img_link` | string | 이미지 원본 주소입니다. 원본 사이트 사정으로 열리지 않을 수 있으니 표시 전에 확인하세요. | Original image URL. It may not open because of the source site, so verify before displaying. |
| `data.items[].link` | string | 이미지가 실린 페이지 주소입니다. | URL of the page containing the image. |
| `data.items[].text1` | string | 이미지가 실린 페이지의 제목입니다. | Title of the page containing the image. |
| `data.items[].text2` | string | 이미지 검색에서는 항상 빈 문자열입니다(웹 검색과 같은 형식을 맞추기 위한 필드). | Always an empty string for image search (a field kept to match the web search format). |
| `data.search_result_page` | string | 에이픽 웹 화면의 검색 페이지 경로입니다. 항상 같은 값이며 연동에는 쓰지 않아도 됩니다. | Search page path on the Apick web screen. Always the same value; you do not need to use it for integration. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. 실패하면 0입니다. | 1 means a normally processed, charged response. 0 on failure. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 뉴스 검색 / News article search

- **하는 일 / Purpose**: 뉴스 검색 / News article search. REST `POST /rest/google_news_search`, 30P / 30 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/google_shopping_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 필수 / Required | 검색어 1~200자입니다. 앞뒤 공백은 지웁니다. 예: `반도체 수출` | Search query, 1 to 200 characters. Leading and trailing spaces are removed. Example: `반도체 수출` |
| `page` | integer | 선택 / Optional | 결과 페이지 번호 1~10입니다. 생략하거나 숫자가 아니면 1, 10보다 크면 10으로 조회합니다. 페이지마다 약 10건씩 이어집니다. | Result page number, 1 to 10. If omitted or not a number, 1; above 10 is treated as 10. Each page holds about 10 results in sequence. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "keyword": "반도체 수출",
    "page": 1,
    "count": 2,
    "items": [
      {
        "rank": 1,
        "title": "10월 반도체 수출 역대 최대",
        "link": "https://news.example.com/article/1001",
        "source": "예시일보",
        "published": "3시간 전",
        "description": "반도체 수출이 전년 같은 달보다 크게 늘었다.",
        "image_url": "https://news.example.com/images/1001.jpg"
      },
      {
        "rank": 2,
        "title": "반도체 업황 회복세 이어져",
        "link": "https://news.example.org/economy/2002",
        "source": "예시경제",
        "published": "1일 전",
        "description": "",
        "image_url": ""
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 6120,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.keyword` | string | 검색에 쓴 검색어입니다(앞뒤 공백 제거). | Search term used (leading and trailing whitespace removed). |
| `data.page` | integer | 실제로 조회한 페이지 번호입니다. | Page number actually queried. |
| `data.count` | integer | items의 개수입니다. | Number of items. |
| `data.items[]` | array | 기사 목록입니다. 결과가 비어 있으면 빈 배열입니다. | List of articles. Empty array if there are no results. |
| `data.items[].rank` | integer | 이 페이지 안에서의 순서(1부터)입니다. | Order within this page (from 1). |
| `data.items[].title` | string | 기사 제목입니다(최대 300자). | Article title (up to 300 characters). |
| `data.items[].link` | string | 기사 주소입니다. | Article URL. |
| `data.items[].source` | string | 언론사 이름입니다. | Publisher name. |
| `data.items[].published` | string | 게시 시각 표기입니다. 1일 전, 3시간 전, 2026. 10. 5.처럼 화면 표기 그대로이므로 날짜로 쓰려면 직접 변환하세요. | Publish time as displayed. It is the on-screen text such as 1일 전, 3시간 전, or 2026. 10. 5., so convert it yourself if you need a date. |
| `data.items[].description` | string | 기사 요약입니다. 없으면 빈 문자열입니다. | Article summary. Empty string if none. |
| `data.items[].image_url` | string | 대표 이미지 주소입니다. 없으면 빈 문자열입니다. | Main image URL. Empty string if none. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |

### 쇼핑 검색 / Shopping product search

- **하는 일 / Purpose**: 쇼핑 검색 / Shopping product search. REST `POST /rest/google_shopping_search`, 25P / 25 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/google_maps_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 필수 / Required | 검색어 1~200자입니다. 상품명·모델명을 구체적으로 넣을수록 결과가 정확합니다. 예: `무선 이어폰`, `노이즈캔슬링 블루투스 이어폰` | Search query, 1 to 200 characters. The more specific the product or model name, the more accurate the results. Example: `무선 이어폰`, `노이즈캔슬링 블루투스 이어폰` |
| `page` | integer | 선택 / Optional | 결과 페이지 번호 1~10입니다. 생략하거나 숫자가 아니면 1, 10보다 크면 10으로 조회합니다. 페이지마다 약 20건씩 이어집니다. | Result page number, 1 to 10. If omitted or not a number, 1; above 10 is treated as 10. Each page holds about 20 results in sequence. |
| `domain` | string | 선택 / Optional | 특정 쇼핑몰 상품만 받으려면 판매처 도메인을 넣습니다. 예: `coupang.com`, `gmarket.co.kr`, `ohou.se`, `musinsa.com`, `kurly.com`. 생략하면 전체 쇼핑몰 결과를 받습니다. 검색 결과에 그 쇼핑몰 상품이 없으면 빈 `items`로 답하며 요금이 차감됩니다. | - |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "keyword": "무선 이어폰",
    "page": 1,
    "count": 2,
    "items": [
      {
        "rank": 1,
        "title": "예시 노이즈캔슬링 무선 이어폰 2세대",
        "price": "₩129,000",
        "old_price": "₩159,000",
        "shop": "예시마켓",
        "rating": 4.6,
        "reviews": 1280,
        "link": "https://shop.example.com/products/1001",
        "image_url": "https://shop.example.com/images/1001.jpg"
      },
      {
        "rank": 2,
        "title": "예시 오픈형 블루투스 이어폰",
        "price": "₩39,900",
        "old_price": "",
        "shop": "예시스토어",
        "rating": null,
        "reviews": null,
        "link": "https://store.example.org/item/2002",
        "image_url": ""
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 25,
    "ms": 7420,
    "pl_id": 1595636
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.keyword` | string | 검색에 쓴 검색어입니다(앞뒤 공백 제거). | Search term used (leading and trailing whitespace removed). |
| `data.last_verified_at` | string | 일시적으로 새 상품을 조회할 수 없어 같은 검색어·페이지의 최근 1시간 이내 상품을 제공할 때만 표시합니다. 가격·순위는 표시된 확인 시각 기준이며 정상 조회 요금이 적용됩니다. | Shown only when new products could not be retrieved temporarily and products from the last hour for the same search term and page are provided. Prices and rankings are as of the displayed check time, and the normal lookup rate applies. |
| `data.page` | integer | 실제로 조회한 페이지 번호입니다. | Page number actually queried. |
| `data.domain` | string | domain 필터로 조회했을 때만 표시합니다. 실제로 거른 도메인입니다. | - |
| `data.count` | integer | items의 개수입니다. | Number of items. |
| `data.items[]` | array | 상품 목록입니다(최대 40건). 결과가 0건이면 빈 배열입니다. | - |
| `data.items[].rank` | integer | 이 페이지 안에서의 순서(1부터)입니다. | Order within this page (from 1). |
| `data.items[].title` | string | 상품명입니다(최대 300자). | Product name (up to 300 characters). |
| `data.items[].price` | string | 표시 가격 문자열입니다. 예: ₩129,000. 숫자로 쓰려면 통화 기호와 쉼표를 지우고 변환하세요. | Displayed price string. e.g. ₩129,000. To use it as a number, strip the currency symbol and commas before converting. |
| `data.items[].old_price` | string | 할인 전 가격입니다. 할인이 없으면 빈 문자열입니다. | Price before discount. Empty string if there is no discount. |
| `data.items[].shop` | string | 판매처 이름입니다. | Seller name. |
| `data.items[].rating` | number | 평점입니다. 없으면 null입니다. | Rating. null if absent. |
| `data.items[].reviews` | integer | 리뷰 수입니다. 없으면 null입니다. | Review count. null if absent. |
| `data.items[].link` | string | 상품 상세 주소입니다. | Product detail URL. |
| `data.items[].image_url` | string | 상품 이미지 주소입니다. 없으면 빈 문자열입니다. | Product image URL. Empty string if none. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |

### 지도 장소 검색 / Map place search

- **하는 일 / Purpose**: 지도 장소 검색 / Map place search. REST `POST /rest/google_maps_search`, 40P / 40 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/google_rank_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword","domain":"sample-domain"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 필수 / Required | 장소 검색어 1~200자입니다. 지역명 + 업종·상호 형태를 권장합니다. 예: `강남역 카페` | Place search query, 1 to 200 characters. Region name + business type or name is recommended. Example: `강남역 카페` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "keyword": "강남역 카페",
    "count": 1,
    "items": [
      {
        "rank": 1,
        "name": "예시커피 강남역점",
        "address": "대한민국 서울특별시 강남구 테헤란로 152",
        "phone": "+82212345678",
        "categories": [
          "카페",
          "커피숍/커피 전문점"
        ],
        "rating": 4.6,
        "reviews": 1693,
        "price_range": "₩10,000~20,000",
        "open_status": "영업 중 · 오후 10:00에 영업 종료",
        "open_hours": {
          "월요일": "오전 8:00~오후 10:00",
          "화요일": "오전 8:00~오후 10:00"
        },
        "website": "https://cafe.example.com/",
        "latitude": 37.4996,
        "longitude": 127.0312,
        "place_id": "ChIJexample1234567890",
        "map_link": "https://www.google.com/maps/place/data=!3m1!4b1",
        "thumbnail": "https://cafe.example.com/images/main.jpg"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 41250,
    "pl_id": 1595637
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.keyword` | string | 검색에 쓴 검색어입니다(앞뒤 공백 제거). | Search term used (leading and trailing whitespace removed). |
| `data.count` | integer | items의 개수입니다(최대 20). | Number of items (up to 20). |
| `data.items[]` | array | 장소 목록입니다. 결과가 비어 있으면 빈 배열입니다. | List of places. Empty array if there are no results. |
| `data.items[].rank` | integer | 검색 결과 안에서의 순서(1부터)입니다. | Order within the search results (from 1). |
| `data.items[].name` | string | 상호입니다. | Business name. |
| `data.items[].address` | string | 주소입니다. 없으면 빈 문자열입니다. | Address. Empty string if none. |
| `data.items[].phone` | string | 전화번호입니다. 국가번호 형식(+82…)일 수 있습니다. 없으면 빈 문자열입니다. | Phone number. May be in country-code format (+82...). Empty string if none. |
| `data.items[].categories[]` | array | 업종 이름 목록입니다(최대 5개). | List of business category names (up to 5). |
| `data.items[].rating` | number | 평점입니다. 없으면 null입니다. | Rating. null if absent. |
| `data.items[].reviews` | integer | 리뷰 수입니다. 없으면 null입니다. | Review count. null if absent. |
| `data.items[].price_range` | string | 가격대 표기입니다. 없으면 빈 문자열입니다. | Price range text. Empty string if none. |
| `data.items[].open_status` | string | 조회 시점의 영업 상태 표기입니다. 예: 영업 중 · 오후 10:00에 영업 종료. 없으면 빈 문자열입니다. | Business status text at query time. e.g. 영업 중 · 오후 10:00에 영업 종료. Empty string if none. |
| `data.items[].open_hours` | object | 요일 이름을 키로 한 영업시간입니다. 예: {"월요일": "오전 8:00~오후 10:00"}. 정보가 없으면 빈 객체입니다. | Opening hours keyed by day-of-week name. e.g. {"월요일": "오전 8:00~오후 10:00"}. Empty object if there is no information. |
| `data.items[].website` | string | 웹사이트 주소입니다. 없으면 빈 문자열입니다. | Website URL. Empty string if none. |
| `data.items[].latitude` | number | 위도입니다. 없으면 null입니다. | Latitude. null if absent. |
| `data.items[].longitude` | number | 경도입니다. 없으면 null입니다. | Longitude. null if absent. |
| `data.items[].place_id` | string | 구글 지도 장소 식별자입니다. 같은 장소를 다시 찾거나 중복을 거를 때 씁니다. | Google Maps place identifier. Use it to look up the same place again or to filter duplicates. |
| `data.items[].map_link` | string | 구글 지도에서 이 장소를 여는 주소입니다. | URL that opens this place in Google Maps. |
| `data.items[].thumbnail` | string | 대표 사진 주소입니다. 없으면 빈 문자열입니다. | Main photo URL. Empty string if none. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |

### 검색 순위 확인 / Search rank check

- **하는 일 / Purpose**: 검색 순위 확인 / Search rank check. REST `POST /rest/google_rank_check`, 120P / 120 P.
- **필수 입력 / Required input**: `keyword`, `domain`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 필수 / Required | 순위를 확인할 검색어 1~200자입니다. 예: `주소 검색 API` | Search query to check the rank for, 1 to 200 characters. Example: `주소 검색 API` |
| `domain` | string | 필수 / Required | 순위를 확인할 도메인입니다. `apick.app`처럼 도메인만 보내도 되고 `https://www.apick.app/dev_guide`처럼 주소를 보내도 도메인만 뽑아 씁니다. 앞의 `www.`는 지우며, `blog.apick.app` 같은 하위 도메인 결과도 함께 찾습니다. | Domain to check the rank for. You can send just the domain like `apick.app`, or a URL like `https://www.apick.app/dev_guide`; only the domain is extracted. A leading `www.` is removed, and results from subdomains such as `blog.apick.app` are also matched. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_예시 / Example_

```json
{
  "data": {
    "keyword": "주소 검색 API",
    "domain": "apick.app",
    "found": true,
    "rank": 3,
    "matches": [
      {
        "rank": 3,
        "title": "주소 검색 API - 에이픽",
        "link": "https://apick.app/dev_guide/geo_address_search"
      },
      {
        "rank": 17,
        "title": "주소 자동완성 API - 에이픽",
        "link": "https://apick.app/dev_guide/geo_address_autocomplete"
      }
    ],
    "checked_results": 20,
    "checked_pages": 2,
    "complete": true,
    "unchecked_ranks": [],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 120,
    "ms": 8420,
    "pl_id": 1595638
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "keyword": "주소 검색 API",
    "domain": "example.com",
    "found": false,
    "rank": null,
    "matches": [],
    "checked_results": 100,
    "checked_pages": 10,
    "complete": true,
    "unchecked_ranks": [],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 120,
    "ms": 21300,
    "pl_id": 1595639
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.keyword` | string | 검색에 쓴 검색어입니다. | Search term used. |
| `data.domain` | string | 실제로 비교한 도메인입니다(소문자, www. 제거). | Domain actually compared (lowercase, www. removed). |
| `data.found` | boolean | 1~100위 안에 노출되면 true입니다. | true if it appears within ranks 1-100. |
| `data.rank` | integer | 가장 높은 순위(1~100)입니다. 노출되지 않으면 null입니다. | Highest rank (1-100). null if it does not appear. |
| `data.matches[]` | array | 도메인이 노출된 검색 결과 목록입니다(최대 10건, 높은 순위부터). | List of search results where the domain appears (up to 10, highest rank first). |
| `data.matches[].rank` | integer | 그 결과의 순위입니다. | Rank of that result. |
| `data.matches[].title` | string | 검색 결과 제목입니다. | Search result title. |
| `data.matches[].link` | string | 검색 결과 주소입니다. 어떤 페이지가 노출됐는지 확인할 때 씁니다. | Search result URL. Use it to see which page appeared. |
| `data.checked_results` | integer | 순위를 정하면서 확인한 검색 결과 수입니다. | Number of search results checked to determine the rank. |
| `data.checked_pages` | integer | 확인한 10위 단위 구간 수(최대 10)입니다. | Number of 10-rank bands checked (up to 10). |
| `data.complete` | boolean | 순위 확정에 필요한 구간을 모두 확인했는지 여부입니다. 성공 응답에서는 항상 true입니다. | Whether all bands needed to determine the rank were checked. Always true in successful responses. |
| `data.unchecked_ranks[]` | array | 확인하지 못한 순위 구간입니다. 성공 응답에서는 항상 빈 배열입니다. | Rank bands that could not be checked. Always an empty array in successful responses. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |


