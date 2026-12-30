# 한국어 웹페이지 읽기 (Korean web page reader)

**한국어 사이트(EUC-KR·CP949)와 자바스크립트 페이지를 Markdown·텍스트·링크·메타·PDF 글로 바꾸는 API.**

**Read Korean web pages (EUC-KR/CP949 and JavaScript-rendered) as Markdown, text, links, metadata or PDF text.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 페이지를 Markdown 으로 읽기 | `web_reader` | URL 하나의 화면에 보이는 내용을 Markdown으로 바꿔 돌려줍니다. r.jina.ai 처럼 주소 앞에 붙여 쓰는 방식과 같은 결과를 JSON으로 제공합니다. Reader, Markdown, LLM, Jina 대체. |
| 본문·링크·메타 한 번에 | `web_scrape` | 한 URL의 화면에 보이는 내용 전체를 Markdown·텍스트·링크·메타데이터·표·폼·섹션으로 돌려줍니다. 자바스크립트로 그리는 화면은 브라우저로 2단계 렌더링합니다. 웹페이지, Markdown, 본문 추출, AI 학습, 웹 데이터 API. |
| 제목·OG·canonical·JSON-LD | `web_metadata` | 제목·설명·OG·Twitter·canonical·hreflang·RSS/Atom 피드·JSON-LD 요약·언어·응답 상태를 한 번에 돌려줍니다. 메타데이터, OG, JSON-LD, SEO. |
| 페이지 링크 추출 | `web_links` | 한 페이지의 링크를 절대 주소·표시 글자·rel·내부/외부·다음 페이지 여부와 함께 돌려줍니다. 같은 사이트만 고를 수 있습니다. 링크 추출, 내부 링크, 사이트 분석. |
| PDF 글자 추출 | `web_parse_pdf` | PDF URL의 글자를 페이지별로 뽑아 텍스트·Markdown과 표 후보를 돌려줍니다. 이미지 스캔 PDF는 OCR 없이 처리하지 않습니다. PDF, 텍스트 추출, 문서. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 페이지를 Markdown 으로 읽기

- **하는 일 / Purpose**: 페이지를 Markdown 으로 읽기. REST `POST /rest/web_reader`, 20P / 20 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_scrape \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url","formats":"sample-formats"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 가져올 페이지 주소(http/https). | - |
| `format` | string | 선택 / Optional | markdown(기본)·text·html. | - |
| `max_chars` | integer | 선택 / Optional | 본문 최대 글자 수(기본 40,000). | - |
| `javascript` | boolean | 선택 / Optional | true 면 브라우저로 렌더링합니다. | - |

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

### 본문·링크·메타 한 번에

- **하는 일 / Purpose**: 본문·링크·메타 한 번에. REST `POST /rest/web_scrape`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_metadata \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 선택 / Optional | 가져올 페이지 주소(http/https). html 을 보내면 생략할 수 있습니다. | - |
| `formats` | array | 선택 / Optional | markdown·text·html·links·metadata·json_ld·tables 중 선택(기본 markdown). | - |
| `javascript` | boolean | 선택 / Optional | true 면 브라우저로 렌더링합니다. | - |
| `max_age_ms` | integer | 선택 / Optional | 캐시 허용 시간(ms). 0 이면 항상 새로 가져옵니다. | - |
| `html` | string | 선택 / Optional | 주소 대신 변환할 HTML 원문(5MB 이하). 수집 없이 Markdown 으로 바꿉니다. | - |
| `remove_selector` | string | 선택 / Optional | 뺄 CSS 선택자(쉼표로 여러 개). | - |
| `block_ads` | boolean | 선택 / Optional | false 면 광고 자리 제거를 끕니다(기본 true). | - |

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

### 제목·OG·canonical·JSON-LD

- **하는 일 / Purpose**: 제목·OG·canonical·JSON-LD. REST `POST /rest/web_metadata`, 10P / 10 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_links \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 가져올 페이지 주소(http/https). | - |
| `max_age_ms` | integer | 선택 / Optional | 캐시 허용 시간(ms). 0 이면 항상 새로 가져옵니다. | - |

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
    "cost": 10,
    "success": true,
    "ms": 1240
  }
}
```

### 페이지 링크 추출

- **하는 일 / Purpose**: 페이지 링크 추출. REST `POST /rest/web_links`, 10P / 10 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_parse_pdf \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 가져올 페이지 주소(http/https). | - |
| `max_links` | integer | 선택 / Optional | 링크 수 상한(1~2000, 기본 500). | - |
| `same_origin` | boolean | 선택 / Optional | true 면 같은 사이트 링크만 돌려줍니다(기본 true). | - |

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
    "cost": 10,
    "success": true,
    "ms": 1240
  }
}
```

### PDF 글자 추출

- **하는 일 / Purpose**: PDF 글자 추출. REST `POST /rest/web_parse_pdf`, 30P / 30 P.
- **필수 입력 / Required input**: `url`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | PDF 주소(http/https). | - |
| `max_age_ms` | integer | 선택 / Optional | 캐시 허용 시간(ms). 0 이면 항상 새로 가져옵니다. | - |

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


