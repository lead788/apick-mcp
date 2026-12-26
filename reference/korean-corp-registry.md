# 법인등기부등본 검색·열람·발급 (Korean corporate registry search and issuance)

**법인등기부등본을 검색하고 열람·발급(PDF)하는 API.**

**Search Korean corporate registry records and request viewing or issuance as PDF.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 법인등기 검색 | `registry_corporate_search` | Find corporate registry targets in Korea by 13-digit corporate registration number, 10-digit business number, or company name. 법인등록번호·사업자등록번호 또는 상호(corp_name)와 관할 등기소로 법인 등기 대상을 찾습니다. 상호로 찾으면 same_name_total(같은 상호 등기 수)· |
| 법인등기 열람·발급 접수 | `registry_corporate_jobs_create` | View and issue a corporate registry certificate in one call. 법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 본점·지점 등 등기부가 여러 개이고 폐지된 지점(기타폐쇄)이 검색될 수 있으므로, 발급 전에 법인 등기 검색(POST /rest/registry_corporate_search)으로 office_type(본점/지점)·status· |
| 법인등기 결과 조회 | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 법인등기 검색 / Corporate registry search

- **하는 일 / Purpose**: 법인등기 검색 / Corporate registry search. REST `POST /rest/registry_corporate_search`, 40P / 40 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_corporate_jobs \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"corp_reg_no":"sample-corp_reg_no"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `corp_reg_no` | string | 조건부 / Conditional | 법인등록번호 13자리입니다. 하이픈(`110111-0000001`)을 넣어도 숫자만 남겨 처리합니다. 숫자가 13자리가 아니면 실패합니다. 예: `1100000000001` | 13-digit corporate registration number. Hyphens (`110111-0000001`) are accepted; only digits are kept. Fails if it is not 13 digits. Example: `1100000000001` |
| `biz_no` | string | 조건부 / Conditional | 사업자등록번호 10자리입니다. `corp_reg_no`를 모를 때 씁니다. 하이픈은 지우고 읽으며 숫자가 10자리가 아니면 실패합니다. 예: `1230000000` | 10-digit business registration number. Use it when `corp_reg_no` is unknown. Hyphens are removed; fails if it is not 10 digits. Example: `1230000000` |
| `corp_name` | string | 조건부 / Conditional | 찾을 상호(1~50글자)입니다. 한글과 숫자로 보내고, 영문 상호는 등기된 한글 표기로 바꿔 보냅니다(예: LG전자 → 엘지전자). 띄어쓰기와 앞뒤의 `주식회사`·`(주)`·`유한회사` 같은 법인 종류는 빼고 찾습니다. 3글자 이하는 상호가 같은 등기만, 4글자 이상은 그 상호로 시작하는 등기까지 찾습니다. 예: `예시상사` | Company name to look up (1–50 characters). Send it in Korean letters and digits; convert an English name to its registered Korean spelling (e.g. LG전자 → 엘지전자). Spaces and a leading or trailing company type such as `주식회사`, `(주)` or `유한회사` are ignored. Names of 3 characters or fewer match exactly; longer names also match registrations that start with the name. Example: `예시상사` |
| `registry_office` | string | 선택 / Optional | 관할 등기소입니다. `corp_name`과 함께 보냅니다. 등기소 전체 이름(예: `서울중앙지방법원 등기국`)이나 한 곳만 가리키는 이름(예: `분당등기소`)을 넣습니다. 여러 곳과 맞는 이름이면 400과 함께 고를 수 있는 등기소 이름을 알려 줍니다. 생략하면 전국에서 찾습니다. | Registry office in charge, sent together with `corp_name`. Use the full office name (e.g. `서울중앙지방법원 등기국`) or a name that points to a single office (e.g. `분당등기소`). If it matches several offices, a 400 response lists the names to choose from. Omit it to search nationwide. |
| `page` | integer | 선택 / Optional | 쪽 번호(1~50)입니다. 번호 검색은 생략하면 대상 전체를 한 번에 돌려줍니다. 상호 검색은 항상 쪽당 10건이며 생략하면 1쪽입니다. 넣으면 쪽당 10건씩 나눠 돌려주며, `data.has_next`가 `true`이면 다음 쪽이 있습니다. 쪽마다 검색 한 건으로 과금됩니다. 단건(`corp_reg_no`·`biz_no`·`corp_name`) 검색에만 적용됩니다. 1~50 정수가 아니거나 전체 쪽수를 넘으면 400(`REGISTRY_BAD_REQUEST`, 요금 차감 없음)입니다. | Page number (1–50). For a number lookup, omit it to get every target at once. A company name lookup always returns 10 results per page and defaults to page 1. When `data.has_next` is `true`, there is another page. Each page is charged as one search. Applies to single lookups only (`corp_reg_no`, `biz_no`, `corp_name`). A value that is not an integer from 1 to 50, or is past the last page, returns 400 (`REGISTRY_BAD_REQUEST`, no charge). |
| `items` | object[] | 조건부 / Conditional | 법인 여러 곳을 한 번에 조회하는 배열입니다(최대 50건). 각 항목은 `{"corp_reg_no":"…"}` 또는 `{"biz_no":"…"}` 모양입니다(상호 검색은 한 건씩 보냅니다). `items`를 보내면 단건 번호는 쓰지 않습니다. 응답은 `data.items[]`에 항목별 결과가 순서대로 옵니다. 과금은 검색을 수행한 항목 수만큼(P × 수행 건수) 차감됩니다. | Array for looking up several corporations at once (up to 50). Each item is `{"corp_reg_no":"…"}` or `{"biz_no":"…"}` (send company name lookups one at a time). If `items` is sent, the single-number parameters are not used. Results come back in order in `data.items[]`. You are charged for each item that was actually searched (P × searched items). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_예시 / Example_

```json
{
  "data": {
    "corp_reg_no": "1100000000001",
    "corp_name": "",
    "targets": [
      {
        "index": 1,
        "corp_reg_no": "1100000000001",
        "name": "예시 주식회사",
        "registry_office": "서울중앙지방법원 등기국",
        "corp_type": "주식회사",
        "status": "열람가능",
        "office_type": "본점",
        "erased": false,
        "address": "서울특별시 예시구 예시로 123"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 31800,
    "pl_id": 1000002
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "corp_reg_no": "",
    "corp_name": "예시상사",
    "targets": [
      {
        "index": 1,
        "corp_reg_no": "1100000000001",
        "name": "예시상사",
        "registry_office": "서울중앙지방법원 등기국",
        "corp_type": "주식회사",
        "status": "살아있는 등기",
        "office_type": "본점",
        "erased": false,
        "address": ""
      }
    ],
    "registry_office": "서울중앙지방법원 등기국",
    "same_name_total": 1,
    "same_name_active": 1,
    "page": 1,
    "page_size": 10,
    "total": 1,
    "total_pages": 1,
    "has_next": false
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 3400,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.corp_reg_no` | string | 검색에 쓴 법인등록번호(숫자 13자리)입니다. biz_no로 요청했으면 확인된 법인등록번호이니 저장해 두고 다음부터 직접 쓰세요. 상호로 요청하면 빈 값입니다. | Corporate registration number (13 digits) used for the search. If you sent biz_no, this is the number found for it; save it and use it directly next time. Empty for a company name lookup. |
| `data.corp_name` | string | 법인 이름입니다. biz_no로 요청했을 때만 채워지고, corp_reg_no로 요청하면 빈 값입니다. 상호는 targets[].name을 쓰세요. corp_name으로 요청했으면 법인 종류와 띄어쓰기를 뺀, 검색에 쓴 상호입니다. | Company name. Filled only when you sent biz_no; empty when you sent corp_reg_no, so use targets[].name instead. When you sent corp_name, this is the name used for the search, without the company type and spaces. |
| `data.registry_office` | string | 상호 검색에만 옵니다. 검색한 관할 등기소의 전체 이름이고, 전국에서 찾았으면 빈 값입니다. | Company name lookup only. Full name of the registry office searched; empty for a nationwide search. |
| `data.same_name_total` | integer | 상호 검색에만 옵니다. 상호가 같은 등기 기록 수입니다. 법인 종류(주식회사 등)와 띄어쓰기만 다른 상호는 같은 상호로 세고, 폐쇄·청산된 등기와 예전 상호도 포함합니다. | Company name lookup only. Number of registry records with the same name. Names that differ only in company type or spacing count as the same, and closed or liquidated registrations and former names are included. |
| `data.same_name_active` | integer | 상호 검색에만 옵니다. same_name_total 중 status가 살아있는 등기이고 erased가 false인 기록 수입니다. | Company name lookup only. How many of same_name_total have status 살아있는 등기 (active) and erased false. |
| `data.total` | integer | 검색에 맞는 전체 대상 수입니다. | Total number of matching targets. |
| `data.page` | integer | 이 응답의 쪽 번호(1부터)입니다. page를 보내지 않았으면 1입니다. | Page number of this response (from 1). 1 if page was not sent. |
| `data.page_size` | integer | 쪽당 건수입니다(10). | Results per page (10). |
| `data.total_pages` | integer | 전체 쪽수입니다. 상호 검색은 50쪽(500건)까지 받을 수 있습니다. 더 많으면 상호를 자세히 적거나 관할 등기소를 지정하세요. | Total number of pages. A company name lookup returns up to 50 pages (500 results). If there are more, use a longer name or specify the registry office. |
| `data.has_next` | boolean | 다음 쪽이 있으면 true입니다(상호 검색이나 page를 보냈을 때 의미가 있습니다). | true if there is another page (relevant for company name lookups or when page was sent). |
| `data.targets[]` | array | 등기 대상 목록입니다. 상호 검색은 상호가 같은 살아 있는 등기를 먼저 보여 줍니다. 결과가 비어 있으면 빈 배열이고 data.message에 안내 문구가 옵니다. | List of registry targets. A company name lookup lists active registrations with the same name first. If there are no results, it is an empty array and data.message explains why. |
| `data.targets[].index` | integer | 행 번호(1부터)입니다. 상호 검색의 행 번호는 접수에 쓰지 말고 targets[].corp_reg_no로 접수하세요. | Row number (from 1). Do not use the row number of a company name lookup to submit a job; submit with targets[].corp_reg_no. |
| `data.targets[].corp_reg_no` | string | 그 대상의 법인등록번호(숫자 13자리)입니다. 개인 상호 등기처럼 법인등록번호가 없는 기록은 빈 값입니다. | Corporate registration number (13 digits) of the target. Empty for records without one, such as sole proprietor trade names. |
| `data.targets[].name` | string | 등기상 상호입니다. | Company name as recorded in the registry. |
| `data.targets[].registry_office` | string | 관할 등기소입니다. | Competent registry office. |
| `data.targets[].corp_type` | string | 법인 종류입니다. 예: 주식회사, 유한회사 | Corporation type. Example: 주식회사, 유한회사 |
| `data.targets[].status` | string | 등기기록 상태 표기입니다. 해산·폐쇄 등 열람 대상 밖 상태로 표시된 대상은 접수할 필요가 없습니다. | Registry record status. Targets marked with a status outside the viewable scope, such as dissolved or closed, do not need to be submitted. |
| `data.targets[].office_type` | string | 등기부 구분입니다. 본점 또는 지점(구분이 없으면 빈 값). 발급받을 행을 고를 때 이 구분을 확인하세요. | Register type: 본점 (head office) or 지점 (branch); empty if not specified. Check it when choosing which row to issue. |
| `data.targets[].erased` | boolean | 말소 기록 여부입니다. true면 폐지·말소된 등기부이니 접수하지 마세요. 상호 검색에서는 그 법인이 예전에 쓰던 상호라는 뜻입니다. | Whether the record is erased. If true, the register is closed or erased, so do not submit it. In a company name lookup it means the name was formerly used by that company. |
| `data.targets[].address` | string | 등기부 주소입니다. 상호 검색에서는 빈 값이며, 주소는 targets[].corp_reg_no로 다시 검색해 확인합니다. | Registered address. Empty in a company name lookup; search again with targets[].corp_reg_no to get it. |
| `data.items[]` | array | items 배열로 조회했을 때만 옵니다. 항목마다 corp_reg_no, corp_name, targets를 담습니다. 검색하지 못한 항목은 error에 오류 코드가 오고 과금되지 않습니다. error 없이 targets가 빈 항목은 검색했으나 ... | Returned only for items array lookups. Each entry has corp_reg_no, corp_name and targets. An item that could not be searched has an error code in error and is not charged. An item with empty targets and no error was searched without a match and is charged. |
| `data.message` | string | 결과가 없을 때만 옵니다. 예: 검색한 상호로 등기된 기록이 없습니다. | Returned only when there are no results. Example: 검색한 상호로 등기된 기록이 없습니다. (No registration was found for that name.) |
| `api.cost` | integer | 차감된 포인트입니다. 단건은 40P, 배열(items) 조회는 검색을 수행한 항목 수 × 40P 입니다. 결과가 없어도 검색이 정상으로 끝났으면 차감되고, 검색하지 못한 항목은 빠집니다. 모두 검색하지 못했으면 0입니다. | Points charged. 40P for a single query; for an items array query, the number of items actually searched × 40P. Charged even with no results as long as the search completed normally; items that could not be searched are excluded. 0 if none could be searched. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 법인등기 열람·발급 접수 / Corporate registry view and issue job request

- **하는 일 / Purpose**: 법인등기 열람·발급 접수 / Corporate registry view and issue job request. REST `POST /rest/registry_corporate_jobs`, 1300P / 1300 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_jobs/JOB_ID/download \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `corp_reg_no` | string | 조건부 / Conditional | 법인등록번호 13자리입니다. 하이픈은 넣어도 지워집니다. | 13-digit corporate registration number. Hyphens are removed if included. |
| `biz_no` | string | 조건부 / Conditional | 사업자등록번호 10자리입니다. `corp_reg_no`가 없을 때 씁니다. | 10-digit business registration number. Use it when `corp_reg_no` is absent. |
| `index` | integer | 선택 / Optional | 법인 검색 결과 행 번호(1~20)입니다. 생략하면 본점을 자동 선택합니다(말소 기록 우선 제외). 특정 등기부를 받으려면 먼저 법인 등기 검색으로 `office_type`·`status`·`erased`를 확인하고 그 행의 `index`를 보내세요. 범위를 벗어나면 결제 전에 실패합니다. | Row number (1–20) in the corporate search result. If omitted, the head office is chosen automatically (erased records are skipped first). To get a specific register, check `office_type`, `status` and `erased` with the corporate registry search first, then send the `index` of that row. An out-of-range value fails before payment. |
| `usage` | string | 선택 / Optional | `view`(열람) / `issue`(발급). 기본 `view`. | `view` (view) / `issue` (issue). Default `view`. |
| `include_cancelled` | boolean | 선택 / Optional | 말소사항 포함 여부입니다. 기본 `true`. `false`면 현재 유효한 사항만 발급합니다. | Whether to include cancelled entries. Default `true`. `false` issues only the entries currently in effect. |
| `include_branches` | boolean | 선택 / Optional | 지점/분사무소 포함 여부입니다. 기본 `true`. `false`면 빼고 발급합니다. | Whether to include branch offices. Default `true`. `false` leaves them out. |
| `include_managers` | boolean | 선택 / Optional | 지배인/대리인 포함 여부입니다. 기본 `true`. `false`면 빼고 발급합니다. `include_branches`와 함께 `false`로 보낼 수 있습니다. | Whether to include managers and agents. Default `true`. `false` leaves them out. Can be combined with `include_branches: false`. |
| `overload_fallback` | boolean | 선택 / Optional | 지점/분사무소·지배인/대리인 중 하나만 선택할 수 있는 법인에서, 가능한 항목만 남겨 자동으로 발급할지 여부입니다. 기본은 자동으로 빼지 않고 `REGISTRY_OVERLOADED`로 실패 처리하며, `true`를 보낸 경우에만 자동으로 진행합니다. | For corporations that allow only branches or managers: whether to issue automatically with only the allowed items. By default nothing is dropped and the job fails with `REGISTRY_OVERLOADED`; only `true` proceeds automatically. |
| `idempotency_key` | string | 선택 / Optional | 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. `biz_no`로 접수할 때는 재전송을 자동으로 알아보지 못하므로 같은 키를 유지하는 것이 안전합니다. | Key (8~128 characters) that prevents the same request from being issued and billed twice. Resending with the same value returns the PDF of the existing job without extra charge. Even if omitted, resending the same request returns the existing job as is; to get a new issuance, send a new key. When submitting with `biz_no`, resends are not detected automatically, so it is safer to keep the same key. |
| `no_cache` | boolean | 선택 / Optional | 같은 날 동일 조건 캐싱을 끄고 실제로 다시 발급받을지 여부입니다. 기본값은 `false`(캐싱 켜짐)입니다. 같은 날 캐시된 PDF가 아닌 새 발급본으로 다시 확인하려면 `true`를 반드시 보내세요. 정가로 청구됩니다. | Turns off same-day caching and issues a new document. Default is `false` (caching on). Send `true` when you need a newly issued copy instead of the PDF cached that day. Charged at the regular price. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `단가` | string | 열람 1,300P, 발급 1,700P입니다. PDF 전송이 포함된 금액입니다. | Viewing is 1,300P and issuance is 1,700P. The amount includes PDF delivery. |
| `당일 캐시 할인` | string | 같은 날(KST) 같은 조건으로 이미 발급된 PDF가 있으면(다른 회원 발급분 포함) 발급 기관 재요청 없이 반값(열람 650P, 발급 850P)으로 청구됩니다. no_cache: true로 끄면 새로 발급하며 정가입니다. 기본값은 켜짐입니다. | If a PDF was already issued on the same day (KST) under the same conditions (including by other members), it is delivered at half price (view 650P, issue 850P). Send no_cache: true to issue a new copy at the regular price. On by default. |
| `과금 시점` | string | 접수(대기열 등록) 직후 즉시 차감입니다. | Charged immediately upon submission (queue registration). |
| `결과 조회` | string | 최초 1회는 무료(0P), 2회부터 건당 30P입니다. 처리 중(waiting)이면 과금하지 않고 예상 대기 시간(초)을 알려줍니다. 결과 조회는 status가 completed 또는 failed가 될 때까지 같은 job_id로 3~5초 간격으로... | The first call is free (0P); from the second call, 30P each. While processing (waiting), no charge is made and the estimated wait time (seconds) is provided. Poll the result with the same job_id every 3–5 seconds until status becomes completed or failed... |
| `환급` | string | 발급이 실패(failed)한 경우, 같은 job_id로 결과 조회를 호출하면 그때 접수 때 차감한 금액을 환급합니다. 결과 조회를 하지 않으면 환급 없이, 접수 후 24시간이 지난 조회는 환급 없음. 단, 워커가 작업을 시작하기 전에 300초 넘... | If issuance fails (failed), calling result lookup with the same job_id refunds the amount charged at submission. No refund if you do not call result lookup; lookups made more than 24 hours after submission are not refunded. However, if more than 300 seconds pass before the worker starts the job... |
| `PDF 보관` | string | 발급된 PDF는 서버에 1년(365일) 보관합니다. 내려받을 수 있는 기간은 발급 후 24시간이며, 지나면 REGISTRY_PDF_WINDOW_CLOSED(410)입니다. 보관 기간이 끝나 파일이 지워진 경우는 REGISTRY_PDF_EXPIRE... | The issued PDF is stored on the server for 1 year (365 days). It can be downloaded for 24 hours after issuance; after that, REGISTRY_PDF_WINDOW_CLOSED (410) is returned. If the file has been deleted after the storage period ended, REGISTRY_PDF_EXPIRE... |
| `등기소 지연 안내` | string | 등기소 서버가 느려 요청이 30초를 넘겨 끝나면, PDF 응답에는 헤더 X-Apick-Delay-Notice: 1과 X-Apick-Notice(안내 문구, URL 인코딩)가, JSON 응답(pdf: "preparing" 등)에는 api.delay... | If the registry server is slow and the request finishes after more than 30 seconds, the PDF response includes the headers X-Apick-Delay-Notice: 1 and X-Apick-Notice (notice text, URL-encoded), and the JSON response (pdf: "preparing", etc.) includes api.delay... |
| `동시·연속 요청` | string | 처리 중인 요청이 많거나 짧은 시간에 너무 자주 호출하면 429(REGISTRY_TOO_MANY_ACTIVE·REGISTRY_RATE_LIMITED)로 응답합니다. 잠시 뒤 다시 호출하세요. | If there are too many requests in progress or you call too frequently in a short time, the API responds with 429 (REGISTRY_TOO_MANY_ACTIVE, REGISTRY_RATE_LIMITED). Call again shortly. |
| `대상 없음` | string | 검색 결과가 없거나 개인사업자면 접수 단계에서 실패하며 요금 차감 없음(REGISTRY_CORP_NO_NOT_FOUND 등). | If there are no search results or the business is a sole proprietorship, it fails at the submission stage with no charge (REGISTRY_CORP_NO_NOT_FOUND, etc.). |
| `오류 코드` | string | 부동산 등기 열람·발급의 오류 코드와 같습니다. | Same as the error codes for real estate registry viewing/issuance. |

### 법인등기 결과 조회 / Corporate registry lookup result

- **하는 일 / Purpose**: 법인등기 결과 조회 / Corporate registry lookup result. REST `POST /rest/registry_jobs/{job_id}/download`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |
| `format` | string | 선택 / Optional | pdf(기본) 또는 json 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


