# 법인등기부등본 검색·열람·발급 (Korean corporate registry search and issuance)

**법인등기부등본을 검색하고 열람·발급(PDF)하는 API.**

**Search Korean corporate registry records and request viewing or issuance as PDF.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 법인등기 검색 | `registry_corporate_search` | Find corporate registry targets in Korea by 13-digit corporate registration number or 10-digit business number. 법인등록번호 또는 사업자등록번호로 법인 등기 대상을 찾습니다. 개인사업자·미등록이면 결과가 없으며, 검색이 정상으로 끝났으면 결과가 없어도 40P가 차감됩니다. |
| 법인등기 열람·발급 접수 | `registry_corporate_jobs_create` | View and issue a corporate registry certificate in one call. 법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/do |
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
| `page` | integer | 선택 / Optional | 결과 쪽 번호입니다(1~50, 쪽당 10건). 생략하면 한 번에 전체를 돌려줍니다. 쪽 번호를 주면 10건씩 나눠 받고, 응답의 `data.has_next`가 true이면 `page`를 1 올려 다음 쪽을 받습니다. 쪽마다 검색 1건(40P)으로 과금되며, 전체 쪽수를 넘기거나 1~50 정수가 아니면 400(`REGISTRY_BAD_REQUEST`)이고 0P입니다. | Result page number (1~50, 10 results per page). Omit it to get everything at once. With a page number the results come 10 at a time; when `data.has_next` is true, increase `page` by one for the next page. Each page is billed as one search (40P); a page past the last one or a value that is not an integer from 1 to 50 returns 400 (`REGISTRY_BAD_REQUEST`) at 0P. |
| `items` | object[] | 조건부 / Conditional | 법인 여러 곳을 한 번에 조회하는 배열입니다(최대 50건). 각 항목은 `{"corp_reg_no":"…"}` 또는 `{"biz_no":"…"}` 모양입니다. `items`를 보내면 단건 번호는 쓰지 않습니다. 응답은 `data.items[]`에 항목별 결과가 순서대로 옵니다. 과금은 항목 건수만큼(P × 건수) 차감됩니다. | Array for looking up multiple corporations at once (up to 50). Each item has the form `{"corp_reg_no":"…"}` or `{"biz_no":"…"}`. If `items` is sent, the single-number parameters are not used. The response returns per-item results in order in `data.items[]`. Billing is per item (P × count). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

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

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.corp_reg_no` | string | 검색에 쓴 법인등록번호(숫자 13자리)입니다. biz_no로 요청했으면 확인된 법인등록번호이니 저장해 두고 다음부터 직접 쓰세요. | Corporate registration number (13 digits) used for the search. If you requested with biz_no, this is the confirmed corporate registration number; store it and use it directly from then on. |
| `data.corp_name` | string | 법인 이름입니다. biz_no로 요청했을 때만 채워지고, corp_reg_no로 요청하면 빈 값입니다. 상호는 targets[].name을 쓰세요. | Corporation name. Filled only when requested with biz_no; empty when requested with corp_reg_no. Use targets[].name for the company name. |
| `data.targets[]` | array | 등기 대상 목록입니다. 결과가 비어 있으면 빈 배열이고 data.message에 안내 문구가 옵니다. | List of registry targets. If there are no results, it is an empty array and a guidance message is in data.message. |
| `data.page` | integer | `page`를 보냈을 때 돌려준 쪽 번호입니다. | Returned page number when `page` was sent. |
| `data.total` | integer | 전체 결과 건수입니다. | Total number of results. |
| `data.total_pages` | integer | 전체 쪽수입니다. | Total number of pages. |
| `data.has_next` | boolean | 다음 쪽이 있으면 true입니다. | True when a next page exists. |
| `data.targets[].index` | integer | 행 번호(1부터)입니다. | Row number (from 1). |
| `data.targets[].corp_reg_no` | string | 그 대상의 법인등록번호(숫자 13자리)입니다. | Corporate registration number (13 digits) of the target. |
| `data.targets[].name` | string | 등기상 상호입니다. | Company name as recorded in the registry. |
| `data.targets[].registry_office` | string | 관할 등기소입니다. | Competent registry office. |
| `data.targets[].corp_type` | string | 법인 종류입니다. 예: 주식회사, 유한회사 | Corporation type. Example: 주식회사, 유한회사 |
| `data.targets[].status` | string | 등기기록 상태 표기입니다. 해산·폐쇄 등 열람 대상 밖 상태로 표시된 대상은 접수할 필요가 없습니다. | Registry record status. Targets marked with a status outside the viewable scope, such as dissolved or closed, do not need to be submitted. |
| `data.targets[].address` | string | 본점 주소입니다. | Head office address. |
| `data.items[]` | array | items 배열로 조회했을 때만 옵니다. 항목마다 corp_reg_no, corp_name, targets를 담고, 조회가 실패한 항목은 error에 오류 코드가 옵니다. | Returned only when queried with an items array. Each item contains corp_reg_no, corp_name, and targets; for items whose lookup failed, an error code is in error. |
| `data.message` | string | 결과가 없을 때만 옵니다. 예: 법인 등기 검색 조건을 바꿔 다시 검색해 주세요. | Returned only when there are no results. Example: Change the corporate registry search conditions and search again. |
| `api.cost` | integer | 차감된 포인트입니다. 단건은 40P, 배열(items) 조회는 항목 건수 × 40P 입니다. 결과가 없어도 검색이 정상으로 끝났으면 차감되고, 실패하면 0입니다. | Points charged. 40P for a single query; for an items array query, the number of items × 40P. Charged even with no results as long as the search completed normally; 0 on failure. |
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
| `index` | integer | 선택 / Optional | 법인 검색 결과 행 번호(1~20)입니다. 기본 1. | Row number (1~20) in the corporation search results. Default 1. |
| `usage` | string | 선택 / Optional | `view`(열람) / `issue`(발급). 기본 `view`. | `view` (view) / `issue` (issue). Default `view`. |
| `include_cancelled` | boolean | 선택 / Optional | 말소사항 포함 여부입니다. 기본 `true`. | Whether to include cancelled entries. Default `true`. |
| `include_branches` | boolean | 선택 / Optional | 지점/분사무소 포함 여부입니다. 기본 `true`. 과다등기면 `false`로 빼고 다시 접수합니다. | Whether to include branch offices. Default `true`. Set `false` and submit again if the registry is oversized. |
| `include_managers` | boolean | 선택 / Optional | 지배인/대리인 포함 여부입니다. 기본 `true`. 과다등기면 `false`로 빼고 다시 접수합니다. | Whether to include managers and agents. Default `true`. Set `false` and submit again if the registry is oversized. |
| `overload_fallback` | boolean | 선택 / Optional | 지점/분사무소와 지배인/대리인 중 하나만 선택할 수 있는 법인의 처리입니다. 기본은 실패 처리이며, `true`면 가능한 항목만 남겨 발급합니다. | For corporations that allow only branches or managers. Fails by default; `true` issues with only the allowed items. |
| `idempotency_key` | string | 선택 / Optional | 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. `biz_no`로 접수할 때는 재전송을 자동으로 알아보지 못하므로 같은 키를 유지하는 것이 안전합니다. | Key (8~128 characters) that prevents the same request from being issued and billed twice. Resending with the same value returns the PDF of the existing job without extra charge. Even if omitted, resending the same request returns the existing job as is; to get a new issuance, send a new key. When submitting with `biz_no`, resends are not detected automatically, so it is safer to keep the same key. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `단가` | string | 열람 1,300P, 발급 1,700P입니다. PDF 전송이 포함된 금액입니다. | Viewing is 1,300P and issuance is 1,700P. The amount includes PDF delivery. |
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


