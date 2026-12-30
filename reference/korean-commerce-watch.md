# 가격 변동 감지·검색 순위 확인 (Price change watch and search rank check)

**상품 페이지 가격을 이전 값과 비교하고 키워드의 검색 상위 노출을 확인하는 API.**

**Compare a product page price with the previous value and check the top search results for a keyword.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 가격 변동 감지 | `price_watch` | 상품 페이지에서 가격을 뽑아 이전 값과 비교합니다. 셀렉터를 주면 그 값을, 없으면 JSON-LD·본문 패턴을 씁니다. 가격 추적, 경쟁사, 셀러. |
| 검색 순위 확인 | `naver_rank` | 네이버 검색 결과 상위 노출(제목·링크·요약)을 돌려줍니다. 네이버, 순위, SEO. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 가격 변동 감지 / Price change detection

- **하는 일 / Purpose**: 가격 변동 감지 / Price change detection. REST `POST /rest/price_watch`, 20P / 20 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/naver_rank \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 상품 페이지 주소. | Product page URL. |
| `selector` | string | 선택 / Optional | 가격 요소 선택자. 없으면 JSON-LD·본문 패턴을 씁니다. | CSS selector of the price element. If omitted, JSON-LD and page text patterns are used. |
| `previous_price` | number | 선택 / Optional | 이전 가격(숫자). | Previous price (number). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": true,
    "title": "페이지 제목",
    "markdown": "# 본문 ...",
    "metadata": {
      "description": "설명",
      "lang": "ko",
      "og": {
        "title": "제목"
      }
    },
    "sections": [
      {
        "heading": "제목",
        "level": 1,
        "text": "본문 ..."
      }
    ],
    "tables": [
      {
        "caption": "",
        "rows": [
          [
            "항목",
            "값"
          ]
        ]
      }
    ],
    "forms": [
      {
        "action": "/search",
        "method": "get",
        "fields": [
          {
            "name": "q",
            "type": "search"
          }
        ]
      }
    ]
  },
  "api": {
    "cost": 20,
    "success": true,
    "ms": 1240
  }
}
```

### 검색 순위 확인 / Search rank check

- **하는 일 / Purpose**: 검색 순위 확인 / Search rank check. REST `POST /rest/naver_rank`, 30P / 30 P.
- **필수 입력 / Required input**: `keyword`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 필수 / Required | 검색어(한글 가능, 1~100자). | Search keyword (Korean allowed, 1 to 100 characters). |
| `limit` | integer | 선택 / Optional | 결과 수(1~50, 기본 20). | Number of results (1 to 50, default 20). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": true,
    "title": "페이지 제목",
    "markdown": "# 본문 ...",
    "metadata": {
      "description": "설명",
      "lang": "ko",
      "og": {
        "title": "제목"
      }
    },
    "sections": [
      {
        "heading": "제목",
        "level": 1,
        "text": "본문 ..."
      }
    ],
    "tables": [
      {
        "caption": "",
        "rows": [
          [
            "항목",
            "값"
          ]
        ]
      }
    ],
    "forms": [
      {
        "action": "/search",
        "method": "get",
        "fields": [
          {
            "name": "q",
            "type": "search"
          }
        ]
      }
    ]
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 1240
  }
}
```


