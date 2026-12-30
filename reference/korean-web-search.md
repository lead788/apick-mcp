# 한국어 웹 검색 (Korean web search)

**네이버·다음·구글을 한 번에 검색하고 사이트 안 검색까지 하는 API.**

**Search Naver, Daum and Google at once, then search inside a site.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 여러 검색엔진 통합 검색 | `web_search` | 네이버·다음·구글에서 검색해 제목·링크·스니펫을 요청 안에서 바로 돌려줍니다. 검색, 네이버, 다음, 구글, 웹 검색 API. |
| 사이트 안 검색 | `web_site_search` | 사이트맵·링크에서 검색어가 들어간 URL을 찾아 상위 몇 건의 본문을 가져옵니다. 사이트 검색, 본문, 웹 데이터 API. |
| 출처를 단 딥 리서치 답변 | `web_research` | 질문 하나로 웹을 검색하고 상위 페이지를 읽은 뒤, 근거 번호를 단 종합 답변을 돌려줍니다. 딥 리서치, 요약, AI 에이전트, 웹 데이터 API. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 여러 검색엔진 통합 검색

- **하는 일 / Purpose**: 여러 검색엔진 통합 검색. REST `POST /rest/web_search`, 20P / 20 P.
- **필수 입력 / Required input**: `query`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_site_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url","search":"sample-search"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 검색어(한글 가능, 1~200자). | - |
| `sources` | array | 선택 / Optional | naver·daum·google 중 선택(기본 셋 다). | - |
| `limit` | integer | 선택 / Optional | 결과 수(1~30, 기본 10). | - |
| `site` | string | 선택 / Optional | 특정 사이트로 좁히는 도메인(예: gov.kr). | - |
| `with_content` | boolean | 선택 / Optional | true 면 상위 결과 페이지 본문 Markdown 을 함께 받습니다(읽은 페이지 1건당 10P 추가). | - |
| `scrape_limit` | integer | 선택 / Optional | 본문을 읽을 결과 수(1~10, 기본 5). | - |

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

### 사이트 안 검색

- **하는 일 / Purpose**: 사이트 안 검색. REST `POST /rest/web_site_search`, 80P / 80 P.
- **필수 입력 / Required input**: `url`, `search`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/web_research \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 사이트 첫 화면 주소. | - |
| `search` | string | 필수 / Required | 찾을 문자열. | - |
| `limit` | integer | 선택 / Optional | 본문을 가져올 페이지 수(1~10, 기본 3). | - |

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
    "cost": 80,
    "success": true,
    "ms": 1240
  }
}
```

### 출처를 단 딥 리서치 답변

- **하는 일 / Purpose**: 출처를 단 딥 리서치 답변. REST `POST /rest/web_research`, 100P / 100 P.
- **필수 입력 / Required input**: `query`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 조사할 질문(1~1000자). | - |
| `max_urls` | integer | 선택 / Optional | 근거로 읽을 페이지 수(1~10, 기본 5). | - |
| `max_depth` | integer | 선택 / Optional | 후속 검색 단계(1~3, 기본 1). | - |
| `analysis_prompt` | string | 선택 / Optional | 답변 형식 지시(예: 표로 비교해 줘). | - |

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
    "cost": 100,
    "success": true,
    "ms": 1240
  }
}
```


