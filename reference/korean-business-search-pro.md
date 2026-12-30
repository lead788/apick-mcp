# 사업자 통합 검색·시장 통계 (Korean business search and market statistics)

**조건으로 사업자를 찾고, 재무·벤처·입찰 참여 기업과 시장 통계까지 조회하는 API.**

**Search Korean businesses and read market statistics, financial, venture and procurement company lists.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 사업자 통합 검색 | `biz_search` | Search Korean businesses by name, CEO, address, industry, phone, email, status, founding date, size and contact type. 사업자명·대표자명·주소·업종·전화·이메일·사업자상태·개업일·종업원 규모·연락처 종류 조건으로 사업자를 검색합니다. 조건을 하나 이상 보내야 하며 여러 조건은 AND 로 묶입니다. 한 |
| 사업자 통계·시장 분석 | `biz_search_stats` | Aggregate Korean business statistics by region, industry, size, status and contact-channel coverage. 조건에 맞는 사업자의 시도별·업종별·규모별·휴폐업 상태별 분포와 연락처 보유율 통계를 집계합니다. 목록 대신 집계 결과를 돌려줍니다. |
| 기업 재무·상장사 검색 | `biz_search_finance` | Search Korean companies by revenue, operating income, capital and listing market. 매출액·영업이익·자본금 규모와 상장시장 조건으로 기업을 검색합니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상 |
| 벤처기업·투자유치 기업 검색 | `biz_search_venture` | Search certified Korean venture companies and companies with investment history. 벤처 인증 기업과 투자 유치 이력이 있는 성장 기업을 검색합니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상세 |
| 공공 입찰 참여 기업 검색 | `biz_search_procurement` | Search Korean companies with public procurement bidding and award history. 공공 입찰 참여 이력과 낙찰 실적이 있는 기업을 검색합니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상세 정보는 items |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 사업자 통합 검색 / Combined business search

- **하는 일 / Purpose**: 사업자 통합 검색 / Combined business search. REST `POST /rest/biz_search`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_stats \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword","company_name":"sample-company_name"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 선택 / Optional | 상호명·대표자명·주소·업종을 통합 검색하는 키워드입니다. 예: `에이픽`, `강남구 커피` | Keyword for combined search of business name, representative name, address, and business type. Example: `에이픽`, `강남구 커피` |
| `company_name` | string | 선택 / Optional | 회사명(상호) 일부 또는 전체로 검색합니다. | Search by part or all of the company name (business name). |
| `ceo_name` | string | 선택 / Optional | 대표자명으로 검색합니다. | Search by representative name. |
| `biz_no` | string | 선택 / Optional | 사업자등록번호 10자리(하이픈 포함 가능)로 검색합니다. 예: `123-45-67890` | Search by 10-digit business registration number (hyphens allowed). Example: `123-45-67890` |
| `corp_no` | string | 선택 / Optional | 법인등록번호 13자리(하이픈 포함 가능)로 검색합니다. | Search by 13-digit corporate registration number (hyphens allowed). |
| `sido` | string | 선택 / Optional | 시·도 단위 지역으로 검색합니다. 예: `서울특별시`, `경기도` | Search by city/province region. Example: `서울특별시`, `경기도` |
| `sigungu` | string | 선택 / Optional | 시·군·구 단위로 검색합니다. 예: `강남구`, `분당구` | Search by city/county/district. Example: `강남구`, `분당구` |
| `industry` | string | 선택 / Optional | 업종명 또는 18대 업종 분류명으로 검색합니다. 예: `소프트웨어`, `요식업` | Search by business type name or one of the 18 major business categories. Example: `소프트웨어`, `요식업` |
| `near` | string | 선택 / Optional | 위치 반경 검색을 위한 위도,경도 좌표입니다. 예: `37.5665,126.9780` | Latitude,longitude coordinates for radius search. Example: `37.5665,126.9780` |
| `radius` | number | 선택 / Optional | 검색 반경 km (기본 5, 최대 50)입니다. | Search radius in km (default 5, max 50). |
| `fresh` | string | 선택 / Optional | 신규 창업 기간 조건입니다 (`today`, `7d`, `30d`, `90d`, `1y`). | New business start period condition (`today`, `7d`, `30d`, `90d`, `1y`). |
| `employees` | string | 선택 / Optional | 근로자수 구간입니다 (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). | Employee count range (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). |
| `status` | string | 선택 / Optional | 사업자상태입니다 (`active` 영업, `closed` 폐업, `suspended` 휴업). | Business status (`active` operating, `closed` closed, `suspended` suspended). |
| `sort` | string | 선택 / Optional | 정렬 기준입니다 (`relevance` 관련도, `score` 품질순, `fresh` 최신설립순, `revenue` 매출액순, `employees` 근로자순, `near` 거리순). | Sort order (`relevance` relevance, `score` quality, `fresh` newest established, `revenue` revenue, `employees` employees, `near` distance). |
| `page` | integer | 선택 / Optional | 페이지 번호(기본 1, 최대 1000)입니다. | Page number (default 1, max 1000). |
| `size` | integer | 선택 / Optional | 한 페이지당 결과 개수(기본 10, 최대 100)입니다. | Results per page (default 10, max 100). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "page": 1,
    "per_page": 10,
    "total": 234,
    "total_pages": 24,
    "max_page": 1000,
    "items": [
      {
        "name": "에이픽커피 강남점",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "biz_no": "1234567890"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 214,
    "pl_id": 9734570
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.page` | integer | 현재 페이지 번호입니다. | Current page number. |
| `data.per_page` | integer | 한 페이지 항목 수(10)입니다. | Number of items per page (10). |
| `data.total` | integer | 조건에 맞는 전체 사업자 수입니다. | Total number of businesses matching the criteria. |
| `data.total_pages` | integer | 전체 페이지 수입니다. 열람 가능한 최대(max_page)를 넘지 않습니다. | Total number of pages. Does not exceed the maximum viewable (max_page). |
| `data.max_page` | integer | 열람 가능한 최대 페이지(1000)입니다. | Maximum viewable page (1000). |
| `data.message` | string | 결과가 0건일 때만 오는 안내 문구입니다. | Message returned only when there are 0 results. |
| `data.items[]` | array | 검색 결과 목록입니다. 관련도 순으로 정렬됩니다. | List of search results, sorted by relevance. |
| `data.items[].name` | string | 회사명(상호)입니다. | Company name (trade name). |
| `data.items[].biz_no` | string | 사업자등록번호 10자리입니다. 상세 정보를 보려면 이 값으로 사업자 정보 조회를 호출하세요. | 10-digit business registration number. Use this value to call the business information lookup for details. |
| `data.items[].ceo_name` | string | 대표자명입니다. | Representative name. |
| `data.items[].addr` | string | 사업장 주소(시·도 + 시·군·구까지만)입니다. | Business address (only up to the city/province and city/county/district level). |

### 사업자 통계·시장 분석 / Business statistics and market analysis

- **하는 일 / Purpose**: 사업자 통계·시장 분석 / Business statistics and market analysis. REST `POST /rest/biz_search_stats`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_finance \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword","company_name":"sample-company_name"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 선택 / Optional | 상호명·대표자명·주소·업종을 통합 검색하는 키워드입니다. 예: `에이픽`, `강남구 커피` | Keyword for combined search of business name, representative name, address, and business type. Example: `에이픽`, `강남구 커피` |
| `company_name` | string | 선택 / Optional | 회사명(상호) 일부 또는 전체로 검색합니다. | Search by part or all of the company name (business name). |
| `ceo_name` | string | 선택 / Optional | 대표자명으로 검색합니다. | Search by representative name. |
| `biz_no` | string | 선택 / Optional | 사업자등록번호 10자리(하이픈 포함 가능)로 검색합니다. 예: `123-45-67890` | Search by 10-digit business registration number (hyphens allowed). Example: `123-45-67890` |
| `corp_no` | string | 선택 / Optional | 법인등록번호 13자리(하이픈 포함 가능)로 검색합니다. | Search by 13-digit corporate registration number (hyphens allowed). |
| `sido` | string | 선택 / Optional | 시·도 단위 지역으로 검색합니다. 예: `서울특별시`, `경기도` | Search by city/province region. Example: `서울특별시`, `경기도` |
| `sigungu` | string | 선택 / Optional | 시·군·구 단위로 검색합니다. 예: `강남구`, `분당구` | Search by city/county/district. Example: `강남구`, `분당구` |
| `industry` | string | 선택 / Optional | 업종명 또는 18대 업종 분류명으로 검색합니다. 예: `소프트웨어`, `요식업` | Search by business type name or one of the 18 major business categories. Example: `소프트웨어`, `요식업` |
| `near` | string | 선택 / Optional | 위치 반경 검색을 위한 위도,경도 좌표입니다. 예: `37.5665,126.9780` | Latitude,longitude coordinates for radius search. Example: `37.5665,126.9780` |
| `radius` | number | 선택 / Optional | 검색 반경 km (기본 5, 최대 50)입니다. | Search radius in km (default 5, max 50). |
| `fresh` | string | 선택 / Optional | 신규 창업 기간 조건입니다 (`today`, `7d`, `30d`, `90d`, `1y`). | New business start period condition (`today`, `7d`, `30d`, `90d`, `1y`). |
| `employees` | string | 선택 / Optional | 근로자수 구간입니다 (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). | Employee count range (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). |
| `status` | string | 선택 / Optional | 사업자상태입니다 (`active` 영업, `closed` 폐업, `suspended` 휴업). | Business status (`active` operating, `closed` closed, `suspended` suspended). |
| `sort` | string | 선택 / Optional | 정렬 기준입니다 (`relevance` 관련도, `score` 품질순, `fresh` 최신설립순, `revenue` 매출액순, `employees` 근로자순, `near` 거리순). | Sort order (`relevance` relevance, `score` quality, `fresh` newest established, `revenue` revenue, `employees` employees, `near` distance). |
| `page` | integer | 선택 / Optional | 페이지 번호(기본 1, 최대 1000)입니다. | Page number (default 1, max 1000). |
| `size` | integer | 선택 / Optional | 한 페이지당 결과 개수(기본 10, 최대 100)입니다. | Results per page (default 10, max 100). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "page": 1,
    "per_page": 10,
    "total": 142,
    "total_pages": 15,
    "max_page": 1000,
    "items": [
      {
        "id": "doc-01",
        "name": "에이픽테크 주식회사",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "biz_no": "1234567890"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 154,
    "pl_id": 1092834
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.total` | integer | 전체 일치 사업자 수입니다. | Total number of matching businesses. |
| `data.regions[]` | array | 시도별 사업자 수 분포 목록입니다. | Distribution list of business counts by province/city. |
| `data.industries[]` | array | 업종별 사업자 수 분포 목록입니다. | Distribution list of business counts by industry. |
| `data.statuses[]` | array | 영업·폐업·휴업 상태별 분포 목록입니다. | Distribution list by status: operating, closed, suspended. |
| `data.scales[]` | array | 근로자수 규모별 분포 목록입니다. | Distribution list by employee-count size. |
| `data.contacts` | object | 이메일·휴대폰·유선전화·홈페이지 보유 통계입니다. | Statistics on holding email, mobile phone, landline, and website. |

### 기업 재무·상장사 검색 / Company financials and listed company search

- **하는 일 / Purpose**: 기업 재무·상장사 검색 / Company financials and listed company search. REST `POST /rest/biz_search_finance`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_venture \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword","company_name":"sample-company_name"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 선택 / Optional | 상호명·대표자명·주소·업종을 통합 검색하는 키워드입니다. 예: `에이픽`, `강남구 커피` | Keyword for combined search of business name, representative name, address, and business type. Example: `에이픽`, `강남구 커피` |
| `company_name` | string | 선택 / Optional | 회사명(상호) 일부 또는 전체로 검색합니다. | Search by part or all of the company name (business name). |
| `ceo_name` | string | 선택 / Optional | 대표자명으로 검색합니다. | Search by representative name. |
| `biz_no` | string | 선택 / Optional | 사업자등록번호 10자리(하이픈 포함 가능)로 검색합니다. 예: `123-45-67890` | Search by 10-digit business registration number (hyphens allowed). Example: `123-45-67890` |
| `corp_no` | string | 선택 / Optional | 법인등록번호 13자리(하이픈 포함 가능)로 검색합니다. | Search by 13-digit corporate registration number (hyphens allowed). |
| `sido` | string | 선택 / Optional | 시·도 단위 지역으로 검색합니다. 예: `서울특별시`, `경기도` | Search by city/province region. Example: `서울특별시`, `경기도` |
| `sigungu` | string | 선택 / Optional | 시·군·구 단위로 검색합니다. 예: `강남구`, `분당구` | Search by city/county/district. Example: `강남구`, `분당구` |
| `industry` | string | 선택 / Optional | 업종명 또는 18대 업종 분류명으로 검색합니다. 예: `소프트웨어`, `요식업` | Search by business type name or one of the 18 major business categories. Example: `소프트웨어`, `요식업` |
| `near` | string | 선택 / Optional | 위치 반경 검색을 위한 위도,경도 좌표입니다. 예: `37.5665,126.9780` | Latitude,longitude coordinates for radius search. Example: `37.5665,126.9780` |
| `radius` | number | 선택 / Optional | 검색 반경 km (기본 5, 최대 50)입니다. | Search radius in km (default 5, max 50). |
| `fresh` | string | 선택 / Optional | 신규 창업 기간 조건입니다 (`today`, `7d`, `30d`, `90d`, `1y`). | New business start period condition (`today`, `7d`, `30d`, `90d`, `1y`). |
| `employees` | string | 선택 / Optional | 근로자수 구간입니다 (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). | Employee count range (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). |
| `status` | string | 선택 / Optional | 사업자상태입니다 (`active` 영업, `closed` 폐업, `suspended` 휴업). | Business status (`active` operating, `closed` closed, `suspended` suspended). |
| `sort` | string | 선택 / Optional | 정렬 기준입니다 (`relevance` 관련도, `score` 품질순, `fresh` 최신설립순, `revenue` 매출액순, `employees` 근로자순, `near` 거리순). | Sort order (`relevance` relevance, `score` quality, `fresh` newest established, `revenue` revenue, `employees` employees, `near` distance). |
| `page` | integer | 선택 / Optional | 페이지 번호(기본 1, 최대 1000)입니다. | Page number (default 1, max 1000). |
| `size` | integer | 선택 / Optional | 한 페이지당 결과 개수(기본 10, 최대 100)입니다. | Results per page (default 10, max 100). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "page": 1,
    "per_page": 10,
    "total": 142,
    "total_pages": 15,
    "max_page": 1000,
    "items": [
      {
        "id": "doc-01",
        "name": "에이픽테크 주식회사",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "biz_no": "1234567890"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 154,
    "pl_id": 1092834
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.page` | integer | 현재 페이지 번호입니다. | Current page number. |
| `data.per_page` | integer | 한 페이지 결과 개수입니다. | Number of results on this page. |
| `data.total` | integer | 조건 일치 전체 사업자 수입니다. | Total number of businesses matching the conditions. |
| `data.items[].biz_no` | string | 사업자등록번호 10자리입니다. | 10-digit business registration number. |
| `data.items[].name` | string | 회사명(상호)입니다. | Company name (trade name). |
| `data.items[].ceo_name` | string | 대표자명입니다. | Representative name. |
| `data.items[].addr` | string | 사업장 소재지(시군구)입니다. | Business location (city/district). |

### 벤처기업·투자유치 기업 검색 / Venture and funded company search

- **하는 일 / Purpose**: 벤처기업·투자유치 기업 검색 / Venture and funded company search. REST `POST /rest/biz_search_venture`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_procurement \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keyword":"sample-keyword","company_name":"sample-company_name"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 선택 / Optional | 상호명·대표자명·주소·업종을 통합 검색하는 키워드입니다. 예: `에이픽`, `강남구 커피` | Keyword for combined search of business name, representative name, address, and business type. Example: `에이픽`, `강남구 커피` |
| `company_name` | string | 선택 / Optional | 회사명(상호) 일부 또는 전체로 검색합니다. | Search by part or all of the company name (business name). |
| `ceo_name` | string | 선택 / Optional | 대표자명으로 검색합니다. | Search by representative name. |
| `biz_no` | string | 선택 / Optional | 사업자등록번호 10자리(하이픈 포함 가능)로 검색합니다. 예: `123-45-67890` | Search by 10-digit business registration number (hyphens allowed). Example: `123-45-67890` |
| `corp_no` | string | 선택 / Optional | 법인등록번호 13자리(하이픈 포함 가능)로 검색합니다. | Search by 13-digit corporate registration number (hyphens allowed). |
| `sido` | string | 선택 / Optional | 시·도 단위 지역으로 검색합니다. 예: `서울특별시`, `경기도` | Search by city/province region. Example: `서울특별시`, `경기도` |
| `sigungu` | string | 선택 / Optional | 시·군·구 단위로 검색합니다. 예: `강남구`, `분당구` | Search by city/county/district. Example: `강남구`, `분당구` |
| `industry` | string | 선택 / Optional | 업종명 또는 18대 업종 분류명으로 검색합니다. 예: `소프트웨어`, `요식업` | Search by business type name or one of the 18 major business categories. Example: `소프트웨어`, `요식업` |
| `near` | string | 선택 / Optional | 위치 반경 검색을 위한 위도,경도 좌표입니다. 예: `37.5665,126.9780` | Latitude,longitude coordinates for radius search. Example: `37.5665,126.9780` |
| `radius` | number | 선택 / Optional | 검색 반경 km (기본 5, 최대 50)입니다. | Search radius in km (default 5, max 50). |
| `fresh` | string | 선택 / Optional | 신규 창업 기간 조건입니다 (`today`, `7d`, `30d`, `90d`, `1y`). | New business start period condition (`today`, `7d`, `30d`, `90d`, `1y`). |
| `employees` | string | 선택 / Optional | 근로자수 구간입니다 (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). | Employee count range (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). |
| `status` | string | 선택 / Optional | 사업자상태입니다 (`active` 영업, `closed` 폐업, `suspended` 휴업). | Business status (`active` operating, `closed` closed, `suspended` suspended). |
| `sort` | string | 선택 / Optional | 정렬 기준입니다 (`relevance` 관련도, `score` 품질순, `fresh` 최신설립순, `revenue` 매출액순, `employees` 근로자순, `near` 거리순). | Sort order (`relevance` relevance, `score` quality, `fresh` newest established, `revenue` revenue, `employees` employees, `near` distance). |
| `page` | integer | 선택 / Optional | 페이지 번호(기본 1, 최대 1000)입니다. | Page number (default 1, max 1000). |
| `size` | integer | 선택 / Optional | 한 페이지당 결과 개수(기본 10, 최대 100)입니다. | Results per page (default 10, max 100). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "page": 1,
    "per_page": 10,
    "total": 142,
    "total_pages": 15,
    "max_page": 1000,
    "items": [
      {
        "id": "doc-01",
        "name": "에이픽테크 주식회사",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "biz_no": "1234567890"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 154,
    "pl_id": 1092834
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.page` | integer | 현재 페이지 번호입니다. | Current page number. |
| `data.per_page` | integer | 한 페이지 결과 개수입니다. | Number of results on this page. |
| `data.total` | integer | 조건 일치 전체 사업자 수입니다. | Total number of businesses matching the conditions. |
| `data.items[].biz_no` | string | 사업자등록번호 10자리입니다. | 10-digit business registration number. |
| `data.items[].name` | string | 회사명(상호)입니다. | Company name (trade name). |
| `data.items[].ceo_name` | string | 대표자명입니다. | Representative name. |
| `data.items[].addr` | string | 사업장 소재지(시군구)입니다. | Business location (city/district). |

### 공공 입찰 참여 기업 검색 / Public bidding company search

- **하는 일 / Purpose**: 공공 입찰 참여 기업 검색 / Public bidding company search. REST `POST /rest/biz_search_procurement`, 30P / 30 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 선택 / Optional | 상호명·대표자명·주소·업종을 통합 검색하는 키워드입니다. 예: `에이픽`, `강남구 커피` | Keyword for combined search of business name, representative name, address, and business type. Example: `에이픽`, `강남구 커피` |
| `company_name` | string | 선택 / Optional | 회사명(상호) 일부 또는 전체로 검색합니다. | Search by part or all of the company name (business name). |
| `ceo_name` | string | 선택 / Optional | 대표자명으로 검색합니다. | Search by representative name. |
| `biz_no` | string | 선택 / Optional | 사업자등록번호 10자리(하이픈 포함 가능)로 검색합니다. 예: `123-45-67890` | Search by 10-digit business registration number (hyphens allowed). Example: `123-45-67890` |
| `corp_no` | string | 선택 / Optional | 법인등록번호 13자리(하이픈 포함 가능)로 검색합니다. | Search by 13-digit corporate registration number (hyphens allowed). |
| `sido` | string | 선택 / Optional | 시·도 단위 지역으로 검색합니다. 예: `서울특별시`, `경기도` | Search by city/province region. Example: `서울특별시`, `경기도` |
| `sigungu` | string | 선택 / Optional | 시·군·구 단위로 검색합니다. 예: `강남구`, `분당구` | Search by city/county/district. Example: `강남구`, `분당구` |
| `industry` | string | 선택 / Optional | 업종명 또는 18대 업종 분류명으로 검색합니다. 예: `소프트웨어`, `요식업` | Search by business type name or one of the 18 major business categories. Example: `소프트웨어`, `요식업` |
| `near` | string | 선택 / Optional | 위치 반경 검색을 위한 위도,경도 좌표입니다. 예: `37.5665,126.9780` | Latitude,longitude coordinates for radius search. Example: `37.5665,126.9780` |
| `radius` | number | 선택 / Optional | 검색 반경 km (기본 5, 최대 50)입니다. | Search radius in km (default 5, max 50). |
| `fresh` | string | 선택 / Optional | 신규 창업 기간 조건입니다 (`today`, `7d`, `30d`, `90d`, `1y`). | New business start period condition (`today`, `7d`, `30d`, `90d`, `1y`). |
| `employees` | string | 선택 / Optional | 근로자수 구간입니다 (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). | Employee count range (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). |
| `status` | string | 선택 / Optional | 사업자상태입니다 (`active` 영업, `closed` 폐업, `suspended` 휴업). | Business status (`active` operating, `closed` closed, `suspended` suspended). |
| `sort` | string | 선택 / Optional | 정렬 기준입니다 (`relevance` 관련도, `score` 품질순, `fresh` 최신설립순, `revenue` 매출액순, `employees` 근로자순, `near` 거리순). | Sort order (`relevance` relevance, `score` quality, `fresh` newest established, `revenue` revenue, `employees` employees, `near` distance). |
| `page` | integer | 선택 / Optional | 페이지 번호(기본 1, 최대 1000)입니다. | Page number (default 1, max 1000). |
| `size` | integer | 선택 / Optional | 한 페이지당 결과 개수(기본 10, 최대 100)입니다. | Results per page (default 10, max 100). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "page": 1,
    "per_page": 10,
    "total": 142,
    "total_pages": 15,
    "max_page": 1000,
    "items": [
      {
        "id": "doc-01",
        "name": "에이픽테크 주식회사",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "biz_no": "1234567890"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 154,
    "pl_id": 1092834
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.page` | integer | 현재 페이지 번호입니다. | Current page number. |
| `data.per_page` | integer | 한 페이지 결과 개수입니다. | Number of results on this page. |
| `data.total` | integer | 조건 일치 전체 사업자 수입니다. | Total number of businesses matching the conditions. |
| `data.items[].biz_no` | string | 사업자등록번호 10자리입니다. | 10-digit business registration number. |
| `data.items[].name` | string | 회사명(상호)입니다. | Company name (trade name). |
| `data.items[].ceo_name` | string | 대표자명입니다. | Representative name. |
| `data.items[].addr` | string | 사업장 소재지(시군구)입니다. | Business location (city/district). |


