# 한국 지원사업·채용·뉴스 피드 (Korean subsidy, hiring and news feeds)

**정부 지원사업, 국내 채용공고·채용 신호, 기업·부동산 뉴스를 한 키로 모으는 API.**

**Collect Korean government subsidies, job postings and hiring signals, company and real-estate news with one key.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 정부 지원사업 | `subsidy_program` | 키워드로 정부·지자체 지원사업 공고를 찾아 제목·기관·기간·링크를 돌려줍니다. 지원사업, 정부, 컨설팅. |
| 국내 채용공고 | `job_postings` | 국내 채용공고를 검색해 기업·직무·지역·마감일을 돌려줍니다. 채용, 리드, 영업. |
| 기업 채용 신호 | `hiring_signal` | 기업별 채용공고 수와 직무 분포로 성장 신호를 계산합니다. 채용, 성장 신호, 리드. |
| 기업 뉴스 | `company_news` | 기업명으로 최근 뉴스를 모아 제목·날짜·언론사·링크를 돌려줍니다. 뉴스, 기업, 모니터링. |
| 부동산 뉴스 | `realestate_news` | 지역·정책 키워드로 최근 부동산 뉴스를 모읍니다. 부동산, 뉴스, 정책. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 정부 지원사업

- **하는 일 / Purpose**: 정부 지원사업. REST `POST /rest/subsidy_program`, 30P / 30 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/job_postings \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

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

### 국내 채용공고

- **하는 일 / Purpose**: 국내 채용공고. REST `POST /rest/job_postings`, 30P / 30 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/hiring_signal \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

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

### 기업 채용 신호

- **하는 일 / Purpose**: 기업 채용 신호. REST `POST /rest/hiring_signal`, 40P / 40 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/company_news \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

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
    "cost": 40,
    "success": true,
    "ms": 1240
  }
}
```

### 기업 뉴스

- **하는 일 / Purpose**: 기업 뉴스. REST `POST /rest/company_news`, 20P / 20 P.
- **필수 입력 / Required input**: `keyword`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/realestate_news \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword"}'
```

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
    "cost": 20,
    "success": true,
    "ms": 1240
  }
}
```

### 부동산 뉴스

- **하는 일 / Purpose**: 부동산 뉴스. REST `POST /rest/realestate_news`, 20P / 20 P.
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
    "cost": 20,
    "success": true,
    "ms": 1240
  }
}
```


