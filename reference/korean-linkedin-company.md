# 링크드인 회사·채용공고 조회 (LinkedIn company and job posting lookup)

**링크드인 회사 정보와 채용공고를 조회하는 API(링크드인과 제휴 관계 아님).**

**Look up LinkedIn company pages and job postings. Not affiliated with LinkedIn.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 링크드인 회사 조회 | `linkedin_company` | LinkedIn company page by URL: name, about, industries, company size, headquarters, followers, employees and updates. 링크드인 회사 주소로 회사명·소개·업종·규모·본사·팔로워·임직원 수·특기·최근 소식을 조회합니다. |
| 링크드인 채용공고 조회 | `linkedin_job` | LinkedIn job posting by URL: title, company, location, employment type, seniority, industries, description, posted date and applicants. 링크드인 채용공고 주소로 직무·회사·근무지·고용형태·경력수준·산업·공고 본문·게시일·지원자 수를 조회합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 링크드인 회사 조회 / LinkedIn company lookup

- **하는 일 / Purpose**: 링크드인 회사 조회 / LinkedIn company lookup. REST `POST /rest/linkedin_company`, 30P / 30 P.
- **필수 입력 / Required input**: `url`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/linkedin_job \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"sample-url"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 링크드인 회사 주소 (예: https://www.linkedin.com/company/{아이디}) | LinkedIn company URL (e.g., https://www.linkedin.com/company/{id}) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "company_id": "microsoft",
    "name": "Microsoft",
    "about": "회사 페이지에 적힌 소개글이 그대로 옵니다.",
    "description": "",
    "slogan": "",
    "website": "https://news.microsoft.com/",
    "industries": "Software Development",
    "company_size": "10,001+ employees",
    "organization_type": "Public Company",
    "founded": 1975,
    "followers": 25000000,
    "employees_on_linkedin": 230000,
    "headquarters": "Redmond, Washington",
    "locations": [
      "Redmond, Washington, US"
    ],
    "specialties": "Business Software, Developer Tools, Cloud Computing",
    "logo": "https://media.licdn.com/sample/logo.png",
    "image": "",
    "url": "https://www.linkedin.com/company/microsoft",
    "funding": null,
    "updates": [
      {
        "title": "Microsoft",
        "link": "https://www.linkedin.com/posts/sample",
        "date": "1w",
        "text": "새 소식 본문 일부"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 6200,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.company_id` | string | 회사 아이디입니다. | Company ID. |
| `data.name` | string | 회사명입니다. | Company name. |
| `data.about` | string | 회사 소개입니다. 최대 5,000자입니다. | Company description. Up to 5,000 characters. |
| `data.description` | string | 짧은 설명입니다. 최대 3,000자이며 없으면 빈 문자열입니다. | Short description. Up to 3,000 characters; empty string if none. |
| `data.slogan` | string | 회사 슬로건입니다. 없으면 빈 문자열입니다. | Company slogan. Empty string if none. |
| `data.website` | string | 홈페이지 주소 표기입니다. 없으면 빈 문자열입니다. | Website address as displayed. Empty string if none. |
| `data.industries` | string | 업종입니다. | Business sector. |
| `data.company_size` | string | 규모 구간 표기입니다. 예: 10,001+ employees | Size range label. e.g. 10,001+ employees |
| `data.organization_type` | string | 조직 형태입니다. 예: Public Company | Organization type. e.g. Public Company |
| `data.founded` | integer | 설립 연도입니다. 공개되지 않으면 null입니다. | Year founded. null if not public. |
| `data.followers` | integer | 팔로워 수입니다. 공개되지 않으면 null입니다. | Number of followers. null if not public. |
| `data.employees_on_linkedin` | integer | 링크드인에 등록된 임직원 수입니다. 공개되지 않으면 null입니다. | Number of employees registered on LinkedIn. null if not public. |
| `data.headquarters` | string | 본사 위치입니다. | Headquarters location. |
| `data.locations[]` | array | 지사·사무소 위치 문자열 목록입니다. 최대 10개입니다. | List of branch and office location strings. Up to 10. |
| `data.specialties` | string | 전문 분야를 한 문자열로 이은 값입니다. | Specialties joined into a single string. |
| `data.logo` | string | 로고 이미지 주소입니다. 없으면 빈 문자열입니다. | Logo image URL. Empty string if none. |
| `data.image` | string | 대표(배경) 이미지 주소입니다. 없으면 빈 문자열입니다. | Cover (background) image URL. Empty string if none. |
| `data.url` | string | 회사 페이지 주소입니다. | Company page URL. |
| `data.funding` | object | 투자 유치 정보입니다. 없으면 null입니다. 하위 항목 구성은 회사마다 다를 수 있으니 키가 있는지 확인한 뒤 읽으세요. | Funding information. null if none. The sub-item structure may differ by company, so check that a key exists before reading it. |
| `data.updates[]` | array | 최근 소식입니다. 최대 10개입니다. | Recent updates. Up to 10. |
| `data.updates[].title` | string | 소식 제목입니다. | Update title. |
| `data.updates[].link` | string | 소식 주소입니다. 없으면 빈 문자열입니다. | Update URL. Empty string if none. |
| `data.updates[].date` | string | 게시 시기 표기입니다. 형식이 정해져 있지 않습니다. | Posting time label. The format is not fixed. |
| `data.updates[].text` | string | 본문 일부입니다. 최대 1,000자입니다. | Part of the body text. Up to 1,000 characters. |

### 링크드인 채용공고 조회 / LinkedIn job posting lookup

- **하는 일 / Purpose**: 링크드인 채용공고 조회 / LinkedIn job posting lookup. REST `POST /rest/linkedin_job`, 30P / 30 P.
- **필수 입력 / Required input**: `url`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `url` | string | 필수 / Required | 링크드인 채용공고 주소 (예: https://www.linkedin.com/jobs/view/{번호}) | LinkedIn job posting URL (e.g., https://www.linkedin.com/jobs/view/{number}) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "job_posting_id": "4445916652",
    "title": "AI Engineer",
    "company_name": "Example Corp",
    "company_id": "105355907",
    "company_url": "https://kr.linkedin.com/company/example-corp",
    "company_logo": "https://media.licdn.com/sample/logo.png",
    "location": "Seoul, South Korea",
    "employment_type": "Full-time",
    "seniority_level": "Not Applicable",
    "industries": "Financial Services",
    "summary": "AI 엔지니어(경력)를 모집합니다.",
    "description_html": "<p>AI 엔지니어(경력)를 모집합니다.</p>",
    "posted_time": "2 months ago",
    "posted_date": "2026-08-13T08:00:00.965Z",
    "applicants": null,
    "apply_link": "",
    "is_easy_apply": false,
    "base_salary": null,
    "salary_standards": "",
    "url": "https://www.linkedin.com/jobs/view/4445916652",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 4260,
    "pl_id": 1595635
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.job_posting_id` | string | 공고 번호입니다. | Job posting number. |
| `data.title` | string | 직무명입니다. | Job title. |
| `data.company_name` | string | 회사명입니다. | Company name. |
| `data.company_id` | string | 회사 식별 번호입니다. 없으면 빈 문자열입니다. | Company identification number. Empty string if none. |
| `data.company_url` | string | 회사 페이지 주소입니다. 링크드인 회사 조회의 url에 그대로 넣을 수 있습니다. | Company page URL. It can be put as-is into url of the LinkedIn company lookup. |
| `data.company_logo` | string | 회사 로고 주소입니다. 없으면 빈 문자열입니다. | Company logo URL. Empty string if none. |
| `data.location` | string | 근무지입니다. | Work location. |
| `data.employment_type` | string | 고용 형태입니다. 예: Full-time | Employment type. e.g. Full-time |
| `data.seniority_level` | string | 경력 수준입니다. 예: Mid-Senior level | Experience level. e.g. Mid-Senior level |
| `data.industries` | string | 산업입니다. | Industry. |
| `data.summary` | string | 공고 본문 텍스트입니다. 최대 5,000자입니다. | Plain-text job posting body. Up to 5,000 characters. |
| `data.description_html` | string | 서식이 있는 공고 본문(HTML)입니다. 최대 30,000자입니다. 화면에 넣기 전에 반드시 정화(sanitize)하세요. | Formatted job posting body (HTML). Up to 30,000 characters. Be sure to sanitize it before putting it on screen. |
| `data.posted_time` | string | 게시 시점 표기입니다. 예: 2 months ago | Posting time label. e.g. 2 months ago |
| `data.posted_date` | string | 게시 시각(ISO 8601)입니다. 없으면 빈 문자열입니다. 정렬·필터에는 이 값을 쓰세요. | Posting time (ISO 8601). Empty string if none. Use this value for sorting and filtering. |
| `data.applicants` | integer | 지원자 수입니다. 공개되지 않으면 null입니다. | Number of applicants. null if not public. |
| `data.apply_link` | string | 외부 지원 페이지 주소입니다. 없으면 빈 문자열입니다. | External application page URL. Empty string if none. |
| `data.is_easy_apply` | boolean | 링크드인 안에서 바로 지원하는 공고면 true입니다. | true if it is a posting you can apply to directly within LinkedIn. |
| `data.base_salary` | object | 급여 정보입니다. 없으면 null입니다. 하위 항목 구성은 공고마다 다를 수 있으니 키가 있는지 확인한 뒤 읽으세요. | Salary information. null if none. The sub-item structure may differ by posting, so check that a key exists before reading it. |
| `data.salary_standards` | string | 급여 기준 표기입니다. 없으면 빈 문자열입니다. | Salary basis label. Empty string if none. |
| `data.url` | string | 공고 주소입니다. | Job posting URL. |
| `data.success` | integer | 성공이면 1입니다. | 1 on success. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 성공한 응답에만 옵니다. | Payment record number. Only present in successful responses. |


