# 사업자 통합 검색 (Korean business search)

**업종·지역·키워드로 사업자를 찾는 통합 검색 API.**

**Search Korean businesses by industry, region and keyword.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 사업자 통합 검색 | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 사업자 통합 검색 / Combined business search

- **하는 일 / Purpose**: 사업자 통합 검색 / Combined business search. REST `POST /rest/biz_search`, 20P / 20 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `keyword` | string | 선택 / Optional | 회사명·대표자명·주소·업종을 한 번에 검색하는 통합 키워드입니다. 예: `강남구 커피`. | Combined keyword that searches company name, representative name, address, and business type at once. Example: `강남구 커피`. |
| `company_name` | string | 선택 / Optional | 회사명(상호)으로 검색합니다. 일부만 입력해도 됩니다. 예: `에이픽`. | Search by company name (business name). A partial name is fine. Example: `에이픽`. |
| `ceo_name` | string | 선택 / Optional | 대표자명으로 검색합니다. | Search by representative name. |
| `biz_no` | string | 선택 / Optional | 사업자등록번호 10자리로 검색합니다. 하이픈을 넣어도 숫자만 남겨 처리합니다. 예: `123-45-67890`. | Search by 10-digit business registration number. Hyphens are accepted; only digits are kept. Example: `123-45-67890`. |
| `corp_no` | string | 선택 / Optional | 법인등록번호 13자리로 검색합니다. 하이픈을 넣어도 숫자만 남겨 처리합니다. 예: `110111-1234567`. | Search by 13-digit corporate registration number. Hyphens are accepted; only digits are kept. Example: `110111-1234567`. |
| `email` | string | 선택 / Optional | 이메일로 검색합니다. 이메일을 보유한 사업자만 찾습니다. | Search by email. Only businesses with an email on record are found. |
| `phone` | string | 선택 / Optional | 전화번호로 검색합니다. 예: `02-1234-5678`. 전화번호를 보유한 사업자만 찾습니다. | Search by phone number. Example: `02-1234-5678`. Only businesses with a phone number on record are found. |
| `address` | string | 선택 / Optional | 주소로 검색합니다. 예: `서울특별시 강남구 테헤란로`. | Search by address. Example: `서울특별시 강남구 테헤란로`. |
| `industry` | string | 선택 / Optional | 업종으로 검색합니다. 예: `커피숍`. | Search by business type. Example: `커피숍`. |
| `sido` | string | 선택 / Optional | 시·도로 거릅니다. 예: `서울특별시`. | Filter by city/province. Example: `서울특별시`. |
| `sigungu` | string | 선택 / Optional | 시·군·구로 거릅니다. 예: `강남구`. | Filter by city/county/district. Example: `강남구`. |
| `biz_type` | string | 선택 / Optional | 법인/개인사업자 구분입니다. `corp` 법인, `individual` 개인사업자. 구분 정보가 없는 사업자는 어느 쪽에도 잡히지 않습니다. | Corporation/sole proprietor type. `corp` corporation, `individual` sole proprietor. Businesses without type information match neither. |
| `status` | string | 선택 / Optional | 사업자상태입니다. `active` 영업, `closed` 폐업, `suspended` 휴업, `unknown` 상태 정보 없음. | Business status. `active` operating, `closed` closed, `suspended` suspended, `unknown` no status information. |
| `exclude_status` | string | 선택 / Optional | 결과에서 뺄 사업자상태입니다. 쉼표로 여러 개를 보냅니다. `closed,suspended`이면 휴·폐업을 빼고, 영업 중이거나 상태를 확인하지 못한 사업자를 남깁니다. 영업 중만 보려면 `status=active`를 씁니다. | Business statuses to exclude from results. Send multiple values separated by commas. `closed,suspended` excludes suspended and closed businesses and keeps operating ones and those whose status could not be confirmed. To see only operating businesses, use `status=active`. |
| `founded_from` | string | 선택 / Optional | 개업일 범위의 시작입니다. `2015`(2015-01-01부터)·`2015-03`·`2015-03-01` 형식으로 보냅니다. | Start of the opening-date range. Send in the form `2015` (from 2015-01-01), `2015-03`, or `2015-03-01`. |
| `founded_to` | string | 선택 / Optional | 개업일 범위의 끝입니다. `2020`(2020-12-31까지)·`2020-06`·`2020-06-30` 형식으로 보냅니다. | End of the opening-date range. Send in the form `2020` (through 2020-12-31), `2020-06`, or `2020-06-30`. |
| `employees` | string | 선택 / Optional | 종업원 수 구간입니다. `1-4`·`5-9`·`10-49`·`50-299`·`300+` 중 하나입니다. | Employee count range. One of `1-4`, `5-9`, `10-49`, `50-299`, `300+`. |
| `contact` | string | 선택 / Optional | 보유 연락처 종류입니다. `any` 연락처 1개 이상, `tel` 유선(팩스 포함), `mobile` 휴대폰, `email` 이메일, `fax` 팩스. | Type of contact on record. `any` at least one contact, `tel` landline (including fax), `mobile` mobile phone, `email` email, `fax` fax. |
| `has_homepage` | string | 선택 / Optional | `1`이면 홈페이지가 있는 사업자만, `0`이면 홈페이지가 없는 사업자만 찾습니다. | If `1`, only businesses with a website; if `0`, only businesses without one. |
| `has_email` | string | 선택 / Optional | `1`이면 이메일을 보유한 사업자만, `0`이면 보유하지 않은 사업자만 찾습니다. `contact=email`과 같습니다. | If `1`, only businesses with an email on record; if `0`, only those without. Same as `contact=email`. |
| `has_phone` | string | 선택 / Optional | `1`이면 전화번호(유선·휴대폰·팩스)를 보유한 사업자만, `0`이면 보유하지 않은 사업자만 찾습니다. | If `1`, only businesses with a phone number (landline, mobile, fax) on record; if `0`, only those without. |
| `page` | string | 선택 / Optional | 페이지 번호(기본 1, 최대 1000)입니다. 한 페이지 10건입니다. | Page number (default 1, max 1000). 10 results per page. |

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
        "id": "a1b2c3d4e5",
        "name": "에이픽커피 강남점",
        "name_raw": "에이픽커피 강남점",
        "biz_no": "1234567890",
        "ceo_name": "홍길동",
        "addr": "서울특별시 강남구",
        "industry_name": "커피전문점",
        "status": "active",
        "status_label": "영업",
        "founded_at": "2019-03"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 20,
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
| `data.items[].id` | string | 검색 결과 식별자입니다. | Search result identifier. |
| `data.items[].name` | string | 회사명(상호)입니다. | Company name (trade name). |
| `data.items[].name_raw` | string | 원본에 기록된 회사명 표기입니다. | Company name as recorded in the source. |
| `data.items[].biz_no` | string | 사업자등록번호 10자리입니다. 상세 정보를 보려면 이 값으로 사업자 정보 조회를 호출하세요. | 10-digit business registration number. Use this value to call the business information lookup for details. |
| `data.items[].ceo_name` | string | 대표자명입니다. | Representative name. |
| `data.items[].addr` | string | 사업장 주소(시·도 + 시·군·구까지만)입니다. | Business address (only up to the city/province and city/county/district level). |
| `data.items[].industry_name` | string | 업종명입니다. | Industry name. |
| `data.items[].status` | string | 사업자상태 코드입니다. active 영업, closed 폐업, suspended 휴업. | Business status code. active (operating), closed (closed), suspended (temporarily closed). |
| `data.items[].status_label` | string | 사업자상태를 우리말로 표시한 값입니다(영업·폐업·휴업·확인 필요). | Business status in Korean (영업, 폐업, 휴업, 확인 필요). |
| `data.items[].founded_at` | string | 개업 연·월입니다(예: 2019-03). 업력을 볼 때 씁니다. | Opening year and month (e.g. 2019-03). Use it to gauge business age. |


