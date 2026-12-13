# 업종별 사업자 검색(외식·의료·교육·제조 등) (Korean business search by industry)

**외식·카페·병원·뷰티·학원·공장·IT·건설·부동산 업종 사업자를 찾는 API.**

**Search Korean businesses by industry: food, cafe, medical, beauty, education, factory, IT, construction and real estate.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 외식·요식업 사업자 검색 | (REST 전용 / REST only) | - |
| 카페·디저트 사업자 검색 | (REST 전용 / REST only) | - |
| 병원·약국·의료기관 검색 | (REST 전용 / REST only) | - |
| 뷰티·미용·헬스 사업자 검색 | (REST 전용 / REST only) | - |
| 교육·학원·교습소 검색 | (REST 전용 / REST only) | - |
| 전국 등록공장·제조업 검색 | (REST 전용 / REST only) | - |
| IT·소프트웨어·스타트업 검색 | (REST 전용 / REST only) | - |
| 건설·건축·인테리어 사업자 검색 | (REST 전용 / REST only) | - |
| 부동산·공인중개사 검색 | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 외식·요식업 사업자 검색 / Restaurant business search

- **하는 일 / Purpose**: 외식·요식업 사업자 검색 / Restaurant business search. REST `POST /rest/biz_search_food`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_cafe \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### 카페·디저트 사업자 검색 / Cafe and dessert business search

- **하는 일 / Purpose**: 카페·디저트 사업자 검색 / Cafe and dessert business search. REST `POST /rest/biz_search_cafe`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_medical \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### 병원·약국·의료기관 검색 / Hospital, pharmacy and medical institution search

- **하는 일 / Purpose**: 병원·약국·의료기관 검색 / Hospital, pharmacy and medical institution search. REST `POST /rest/biz_search_medical`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_beauty \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### 뷰티·미용·헬스 사업자 검색 / Beauty and health business search

- **하는 일 / Purpose**: 뷰티·미용·헬스 사업자 검색 / Beauty and health business search. REST `POST /rest/biz_search_beauty`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_academy \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### 교육·학원·교습소 검색 / Education and academy search

- **하는 일 / Purpose**: 교육·학원·교습소 검색 / Education and academy search. REST `POST /rest/biz_search_academy`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_factory \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### 전국 등록공장·제조업 검색 / Nationwide registered factory and manufacturer search

- **하는 일 / Purpose**: 전국 등록공장·제조업 검색 / Nationwide registered factory and manufacturer search. REST `POST /rest/biz_search_factory`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_it \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### IT·소프트웨어·스타트업 검색 / IT, software and startup search

- **하는 일 / Purpose**: IT·소프트웨어·스타트업 검색 / IT, software and startup search. REST `POST /rest/biz_search_it`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_construction \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### 건설·건축·인테리어 사업자 검색 / Construction and interior business search

- **하는 일 / Purpose**: 건설·건축·인테리어 사업자 검색 / Construction and interior business search. REST `POST /rest/biz_search_construction`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/biz_search_realty \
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |

### 부동산·공인중개사 검색 / Real estate and agent search

- **하는 일 / Purpose**: 부동산·공인중개사 검색 / Real estate and agent search. REST `POST /rest/biz_search_realty`, 20P / 20 P.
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
        "name_raw": "에이픽테크 주식회사",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "소프트웨어 개발",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2023-01"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태(active, closed, suspended)입니다. | Business status (active, closed, suspended). |
| `data.items[].status_label` | string | 한글 사업자상태(영업, 폐업, 휴업)입니다. | Business status in Korean (영업, 폐업, 휴업). |
| `data.items[].founded_at` | string | 설립 또는 개업 연월입니다. | Year and month of establishment or opening. |


