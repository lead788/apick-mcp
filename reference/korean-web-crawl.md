# 한국어 사이트 전체 페이지 탐색 (Korean site map, full-site page reader and llms.txt)

**robots.txt·sitemap 을 따라 URL 지도를 만들고, 사이트 전체 페이지 본문을 모으거나 최대 50개 URL 을 한 번에 읽고 llms.txt 를 만드는 API.**

**Map a site from robots.txt/sitemap, read a whole site or up to 50 URLs in one call, and generate llms.txt.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 사이트 URL 지도 | `web_map` | robots.txt·sitemap을 따라 사이트의 URL 목록을 모읍니다. sitemap이 없으면 첫 화면 링크로 대체합니다. sitemap, URL 목록, 탐색 준비, 웹 데이터 API. |
| 사이트맵 URL 목록 | `web_sitemap` | robots.txt 의 Sitemap 지시와 sitemap index 를 따라 URL 만 빠르게 모읍니다. sitemap, 색인, URL. |
| 사이트 전체 페이지 본문 모으기 | `web_crawl` | 한 사이트를 깊이·페이지 수 조건으로 따라가며 본문을 요청 안에서 모읍니다. 전체 탐색, 넓이 우선, 대량 페이지, 웹 데이터 API. |
| 여러 URL 본문 한 번에 읽기 | `web_batch_scrape` | 최대 50개 URL의 본문을 요청 안에서 한 번에 모읍니다. 배치, 대량 페이지, 웹 데이터 API. |
| 사이트 llms.txt 만들기 | `web_llmstxt` | 사이트의 주요 페이지를 읽어 AI 에이전트용 llms.txt(목록)와 llms-full.txt(본문 전체)를 만들어 줍니다. llms.txt, AI 검색 최적화, 사이트 요약, 웹 데이터 API. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 사이트 URL 지도

- **하는 일 / Purpose**: 사이트 URL 지도. REST `POST /rest/web_map`, 30P / 30 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_sitemap \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 사이트 첫 화면 주소. | - |
| `limit` | integer | 선택 / Optional | 돌려받을 URL 수(1~5000, 기본 500). | - |
| `search` | string | 선택 / Optional | URL 에 포함될 문자열 필터. | - |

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

### 사이트맵 URL 목록

- **하는 일 / Purpose**: 사이트맵 URL 목록. REST `POST /rest/web_sitemap`, 20P / 20 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_crawl \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 사이트 첫 화면 주소. | - |
| `limit` | integer | 선택 / Optional | 돌려받을 URL 수(1~5000, 기본 500). | - |
| `search` | string | 선택 / Optional | URL 에 포함될 문자열 필터. | - |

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

### 사이트 전체 페이지 본문 모으기

- **하는 일 / Purpose**: 사이트 전체 페이지 본문 모으기. REST `POST /rest/web_crawl`, 5P / 5 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_batch_scrape \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"urls":"sample-urls"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 탐색을 시작할 페이지 주소. | - |
| `limit` | integer | 선택 / Optional | 모을 페이지 수(1~200, 기본 25). | - |
| `max_depth` | integer | 선택 / Optional | 따라갈 깊이(0~3, 기본 1). | - |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": true,
    "pages": [
      {
        "url": "https://example.com/a",
        "title": "페이지 제목",
        "status_code": 200,
        "markdown": "# 본문 ..."
      }
    ],
    "failed": [],
    "billed_pages": 1
  },
  "api": {
    "cost": 5,
    "success": true,
    "ms": 4200
  }
}
```

### 여러 URL 본문 한 번에 읽기

- **하는 일 / Purpose**: 여러 URL 본문 한 번에 읽기. REST `POST /rest/web_batch_scrape`, 10P / 10 P.
- **필수 입력 / Required input**: `urls`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_llmstxt \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `urls` | array | 필수 / Required | 가져올 페이지 주소 배열(최대 50개). | - |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": true,
    "pages": [
      {
        "url": "https://example.com/a",
        "title": "페이지 제목",
        "status_code": 200,
        "markdown": "# 본문 ..."
      }
    ],
    "failed": [],
    "billed_pages": 1
  },
  "api": {
    "cost": 10,
    "success": true,
    "ms": 4200
  }
}
```

### 사이트 llms.txt 만들기

- **하는 일 / Purpose**: 사이트 llms.txt 만들기. REST `POST /rest/web_llmstxt`, 5P / 5 P.
- **필수 입력 / Required input**: `url`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 사이트 첫 화면 주소. | - |
| `max_urls` | integer | 선택 / Optional | 읽을 페이지 수(1~50, 기본 10). | - |
| `show_full_text` | boolean | 선택 / Optional | true 면 llms-full.txt(본문 전체)도 만듭니다. | - |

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
    "cost": 5,
    "success": true,
    "ms": 1240
  }
}
```


