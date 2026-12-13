# 이미지로 검색하는 역검색 (Reverse image search)

**이미지를 보내 같은 이미지·유사 이미지가 올라온 곳을 찾는 API.**

**Find where the same or similar images appear by sending an image.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 이미지로 검색 | `google_lens_search` | Reverse image search: upload an image and get visually matching web pages and labels. 이미지 파일을 업로드해 해당 이미지와 관련된 웹 페이지(링크·이미지·텍스트)와 라벨을 조회합니다. 이미지 형식 파일만 허용됩니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 이미지로 검색 / Search by image

- **하는 일 / Purpose**: 이미지로 검색 / Search by image. REST `POST /rest/google_lens_search`, 60P / 60 P.
- **필수 입력 / Required input**: `image`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 검색할 이미지 파일입니다. JPEG·PNG·WebP·GIF·BMP를 받으며 최대 50MB입니다. 대상이 화면 가운데에 크게 나온 사진일수록 결과가 정확합니다. | Image file to search. Accepts JPEG, PNG, WebP, GIF, and BMP, up to 50MB. Results are more accurate when the subject is large and centered in the photo. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "search_result_page": "https://lens.google.com/uploadbyurl?url=https://cdn.example.com/quokka.jpg",
    "items": [
      {
        "link": "https://news.example.com/article/142725",
        "img": "https://news.example.com/images/quokka.jpg",
        "text": "웃으며 걸어오는 쿼카 이야기 - 예시뉴스"
      },
      {
        "link": "https://blog.example.org/post/2201",
        "img": "https://blog.example.org/files/quokka-smile.png",
        "text": "호주 로트네스트섬 쿼카 여행기"
      }
    ],
    "labels": [
      {
        "text": "Quokka",
        "score": 0.92
      },
      {
        "text": "Rottnest Island",
        "score": 0.61
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 4161,
    "pl_id": 1595644
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.items[]` | array | 같거나 비슷한 이미지가 실린 페이지 목록입니다. 알아본 대상과 관련이 높은 순서로 정렬됩니다. 없으면 빈 배열입니다. | List of pages containing the same or similar images, sorted by relevance to the recognized subject. Empty array if none. |
| `data.items[].link` | string | 이미지가 실린 페이지 주소입니다. | URL of the page containing the image. |
| `data.items[].img` | string | 그 페이지에서 찾은 이미지 주소입니다. | Image URL found on that page. |
| `data.items[].text` | string | 페이지 제목입니다. 없으면 빈 문자열입니다. | Page title. Empty string if none. |
| `data.labels[]` | array | 이미지에서 알아본 대상 목록입니다. 없으면 빈 배열입니다. | List of subjects recognized in the image. Empty array if none. |
| `data.labels[].text` | string | 대상 이름입니다. 영문으로 오는 경우가 많습니다. 예: Quokka, Eiffel Tower, 상품명. | Subject name. Often in English. e.g. Quokka, Eiffel Tower, product name. |
| `data.labels[].score` | number | 관련도 0~1입니다. 클수록 이미지와 관련이 높습니다. | Relevance 0-1. Higher means more related to the image. |
| `data.search_result_page` | string | 요청한 이미지로 연 구글 렌즈 검색 결과 페이지 주소입니다. 올린 이미지를 그대로 다시 여는 주소라 결과가 없어도 값이 있습니다. 이 주소는 발급일로부터 14일 동안 열 수 있고, 이후에는 이미지가 삭제되어 열리지 않습니다. 주소를 만들지 못하면... | URL of the Google Lens search results page opened with the requested image. It reopens the uploaded image as-is, so a value is present even when there are no results. This URL can be opened for 14 days from the issue date; after that the image is deleted and it no longer opens. If the URL cannot be created... |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |


