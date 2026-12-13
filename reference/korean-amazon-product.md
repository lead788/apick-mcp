# 아마존 상품 정보 조회 (Amazon product data)

**아마존 상품의 제목·가격·평점 등 정보를 조회하는 API(비공식).**

**Unofficial API for Amazon product details such as title, price and rating.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 아마존 상품 정보 조회 | `amazon_product` | Amazon product by URL or ASIN: title, price, rating, reviews count, availability, seller, features, images. 아마존 상품 주소 또는 ASIN 으로 상품명·가격·평점·리뷰 수·재고·판매자·특징·이미지를 조회합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 아마존 상품 정보 조회 / Amazon product information lookup

- **하는 일 / Purpose**: 아마존 상품 정보 조회 / Amazon product information lookup. REST `POST /rest/amazon_product`, 30P / 30 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 조건부 / Conditional | 아마존 상품 주소 (/dp/ASIN 형식, url 또는 asin 중 하나 필수) | Amazon product URL (/dp/ASIN form; either url or asin is required) |
| `asin` | string | 조건부 / Conditional | ASIN 10자리 영문 대문자·숫자 (미국 아마존 기준). 예: B0BDHWDR12 | 10-character ASIN of uppercase letters and digits (US Amazon). Example: B0BDHWDR12 |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "asin": "B0BDHWDR12",
    "url": "https://www.amazon.com/dp/B0BDHWDR12",
    "title": "Apple AirPods Pro (2nd Gen) Wireless Earbuds",
    "brand": "Apple",
    "price": 263.86,
    "original_price": 263.86,
    "currency": "USD",
    "rating": 4.7,
    "reviews_count": 57950,
    "availability": "In Stock",
    "is_available": true,
    "bought_past_month": 400,
    "seller_name": "6ave",
    "categories": [
      "Electronics"
    ],
    "features": [
      "RICHER AUDIO EXPERIENCE ..."
    ],
    "customers_say": "Customers love the sound quality ...",
    "image_url": "https://m.media-amazon.com/images/I/61f1YfTkTDL._AC_SL1500_.jpg",
    "image_urls": [],
    "date_first_available": "September 9, 2022",
    "model_number": "MQD83AM/A"
  },
  "api": {
    "success": true,
    "cost": 30,
    "pl_id": 1595635,
    "ms": 21240
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 데이터. 실패하면 error 에 안내 문구가 담깁니다. | Query data. On failure, a message is placed in error. |
| `data.asin` | string | ASIN | ASIN |
| `data.url` | string | 상품 주소 | Product URL |
| `data.title` | string | 상품명 | Product name |
| `data.brand` | string | 브랜드 | Brand |
| `data.price` | number | 판매가 | Sale price |
| `data.original_price` | number | 정가 | List price |
| `data.currency` | string | 통화 | Currency |
| `data.rating` | number | 평점 | Rating |
| `data.reviews_count` | integer | 리뷰 수 | Review count |
| `data.availability` | string | 재고 표기 | Stock text |
| `data.is_available` | boolean | 구매 가능 여부 | Whether it can be purchased |
| `data.bought_past_month` | integer | 지난달 구매 수 표기값. 없으면 null | Last-month purchase count as displayed. null if absent |
| `data.seller_name` | string | 판매자 | Seller |
| `data.categories` | array | 카테고리 | Category |
| `data.features` | array | 상품 특징 | Product features |
| `data.customers_say` | string | 고객 리뷰 요약 | Customer review summary |
| `data.image_url` | string | 대표 이미지 | Main image |
| `data.image_urls` | array | 이미지 목록 | Image list |
| `data.date_first_available` | string | 최초 판매일 표기 | First available date as displayed |
| `data.model_number` | string | 모델 번호 | Model number |
| `api` | object | API 호출 공통 데이터 | Common API call data |
| `api.success` | boolean | API 서버 정상 응답 여부 | Whether the API server responded normally |
| `api.cost` | integer | 차감된 포인트. 실패한 응답은 0 | Points deducted. 0 for failed responses |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 오류 |
| 404 | - | 상품 없음 |
| 408 | - | 시간 초과 |
| 424 | - | 조회 실패 |


