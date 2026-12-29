# 부동산 등기부등본 검색·열람·발급 (Korean real estate registry search and issuance)

**부동산 등기부등본을 검색하고 열람·발급(PDF)하는 API.**

**Search Korean real estate registry records and request viewing or issuance as PDF.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 부동산 등기 검색 | `registry_realestate_search` | Find real estate registry targets in Korea by road/lot address or 14-digit property number. 주소 또는 부동산고유번호로 등기부등본 열람·발급 대상을 찾습니다. 특정 대상을 발급하려면 결과 targets의 pin(부동산고유번호)을 registry_realestate_jobs_create에 전달하세요. 결과가 없어도 검색이 |
| 부동산 등기 열람·발급 접수 | `registry_realestate_jobs_create` | View and issue a real estate registry certificate in one call. 검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합 |
| 부동산 등기 결과 조회 | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 부동산 등기 검색 / Real estate registry search

- **하는 일 / Purpose**: 부동산 등기 검색 / Real estate registry search. REST `POST /rest/registry_realestate_search`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_realestate_jobs \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 선택 / Optional | 도로명주소, 지번주소 또는 부동산고유번호 14자리입니다. 앞뒤 공백을 뺀 길이가 2~120자여야 합니다. 공백·하이픈을 뺀 값이 숫자 14자리이면 부동산고유번호로 찾습니다. 예: `서울특별시 예시구 예시로 123` | Road-name address, lot-number address, or 14-digit real estate unique number. After trimming whitespace, the length must be 2~120 characters. If the value with spaces and hyphens removed is 14 digits, it is searched as a real estate unique number. Example: `서울특별시 예시구 예시로 123` |
| `queries` | string[] | 선택 / Optional | 지번·주소·고유번호를 1~50건 담은 배열입니다. 각 항목은 `query`와 같은 규칙(2~120자)을 따르고, 50건을 넘는 항목은 무시합니다. 보내기 전에 중복을 꼭 제거하세요. 같은 주소를 두 번 넣으면 두 번 검색하고 같은 결과를 순서대로 돌려주며, 과금도 검색어 건수만큼(P × 건수) 정상 청구됩니다(중복 제거·환불 없음). `query`와 함께 보내면 `queries`를 씁니다. 응답은 `data.queries[]`에 검색어별 결과가 순서대로 옵니다. 지번은 시·도 명칭을 넣어 보내고, 결과가 비면 시·도를 빼거나 동과 번지를 띄운 형태로 다시 보내세요. 예: `["광주광역시 광산구 송대동 13-1","서울특별시 중구 세종대로 110"]` | Array of 1~50 lot numbers, addresses, or unique numbers. Each item follows the same rules as `query` (2~120 characters); items beyond 50 are ignored. Be sure to remove duplicates before sending. The same address entered twice is searched twice and returns the same result in order, and billing is charged normally per search term (P × count), with no deduplication or refund. If sent together with `query`, `queries` is used. The response returns per-term results in order in `data.queries[]`. For lot-number addresses, include the province/city name; if the result is empty, retry without the province/city or with the dong and lot number separated. Example: `["광주광역시 광산구 송대동 13-1","서울특별시 중구 세종대로 110"]` |
| `page` | integer | 선택 / Optional | 결과 쪽 번호입니다(1~50, 쪽당 10건). 생략하면 1쪽입니다. 응답의 `data.has_next`가 true이면 `page`를 1 올려 다음 쪽을 받습니다. 쪽마다 검색 1건(40P)으로 과금되며, 전체 쪽수를 넘기거나 1~50 정수가 아니면 400(`REGISTRY_BAD_REQUEST`)이고 0P입니다. 문자 동(`제비동`·`B동`)을 쓰는 건물은 `한라원앤원타워 1504` 처럼 건물명과 호수로 검색하세요. | Result page number (1~50, 10 results per page). Defaults to page 1. When `data.has_next` is true, increase `page` by one to get the next page. Each page is billed as one search (40P); a page past the last one or a value that is not an integer from 1 to 50 returns 400 (`REGISTRY_BAD_REQUEST`) at 0P. For buildings that use lettered blocks (`제비동`, `B동`), search by building name and unit, e.g. `한라원앤원타워 1504`. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "total": 1,
    "targets": [
      {
        "index": 1,
        "pin": "11000000000001",
        "kind": "건물",
        "address": "서울특별시 예시구 예시동 12",
        "road_address": "서울특별시 예시구 예시로 123",
        "lot_address": "서울특별시 예시구 예시동 12",
        "status": "열람가능"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 21400,
    "pl_id": 1000001
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.total` | integer | 검색어에 맞는 전체 대상 수입니다. 돌려준 targets(최대 10건)보다 클 수 있습니다. | Total number of targets matching the search term. It may be larger than the returned targets (up to 10). |
| `data.targets[]` | array | 대상 목록입니다. 결과가 비어 있으면 빈 배열이고 data.message에 안내 문구가 옵니다. | List of targets. If there are no results, it is an empty array and a guidance message is in data.message. |
| `data.page` | integer | 돌려준 쪽 번호입니다. | Returned page number. |
| `data.page_size` | integer | 쪽당 건수입니다(10). | Results per page (10). |
| `data.total` | integer | 전체 결과 건수입니다. | Total number of results. |
| `data.total_pages` | integer | 전체 쪽수입니다. | Total number of pages. |
| `data.has_next` | boolean | 다음 쪽이 있으면 true입니다. | True when a next page exists. |
| `data.targets[].index` | integer | 이 응답 안의 행 번호(1부터)입니다. 접수의 index는 입력 주소와 맞는 대상만 센 순번이라 이 값과 다를 수 있으니, 고른 대상은 pin으로 접수하세요. | Row number within this response (from 1). The submission's index is a sequence counting only targets matching the entered address, so it may differ from this value; submit the chosen target with pin. |
| `data.targets[].pin` | string | 부동산고유번호 14자리(숫자만)입니다. 접수 요청의 pin에 넣으면 대상을 정확히 지정합니다. | 14-digit real estate unique number (digits only). Put it in pin of the submission request to specify the target exactly. |
| `data.targets[].kind` | string | 부동산 구분입니다. 예: 건물, 토지, 집합건물 | Real estate type. Example: 건물, 토지, 집합건물 |
| `data.targets[].address` | string | 대표 주소입니다. | Representative address. |
| `data.targets[].road_address` | string | 도로명주소입니다. 없으면 빈 값입니다. | Road name address. Empty if none. |
| `data.targets[].lot_address` | string | 지번주소입니다. 없으면 빈 값입니다. | Lot number address. Empty if none. |
| `data.targets[].status` | string | 등기기록 상태 표기입니다. 폐쇄 등 열람 대상 밖 상태로 표시된 대상은 접수할 필요가 없습니다. 접수해도 REGISTRY_NOT_ISSUABLE로 실패하고 예약 포인트를 돌려드립니다. | Registry record status. Targets marked with a status outside the viewable scope, such as closed, do not need to be submitted. If submitted anyway, it fails with REGISTRY_NOT_ISSUABLE and the reserved points are returned. |
| `data.queries[]` | array | 배열(queries)로 조회했을 때만 옵니다. 검색어마다 query, targets, total을 담고, 검색 자체가 실패한 행은 error에 오류 코드가 옵니다. | Returned only when queried with an array (queries). Each search term contains query, targets, and total; for rows where the search itself failed, an error code is in error. |
| `data.queries[].targets[]` | array | 그 검색어의 대상 목록입니다. 단건 응답의 data.targets[]와 같은 모양입니다. | List of targets for that search term. Same shape as data.targets[] in the single-query response. |
| `data.message` | string | 결과가 없을 때만 옵니다. 예: 등기 검색 조건을 바꿔 다시 검색해 주세요. | Returned only when there are no results. Example: Change the registry search conditions and search again. |
| `api.delayed` | boolean | 등기소 응답이 지연되어 단건 검색이 10초를 넘겨 끝났을 때만 true로 옵니다. 평소에는 없습니다. | Returned as true only when the registry's response was delayed and a single search took more than 10 seconds. Normally absent. |
| `api.notice` | string | api.delayed가 true일 때만 옵니다. 에이픽 시스템의 문제가 아니라 등기소 자체의 서버 지연으로 처리 시간이 더 걸렸다는 안내 문구입니다. 화면에 그대로 보여 주셔도 됩니다. | Returned only when api.delayed is true. A notice that processing took longer because of a delay on the registry's own server, not a problem with the Apick system. You may show it on screen as is. |
| `api.cost` | integer | 차감된 포인트입니다. 단건은 40P, 배열(queries) 조회는 검색어 건수 × 40P 입니다. 결과가 없어도 검색이 정상으로 끝났으면 차감되고, 실패하면 0입니다. | Points charged. 40P for a single query; for an array (queries) query, the number of search terms × 40P. Charged even with no results as long as the search completed normally; 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### 부동산 등기 열람·발급 접수 / Real estate registry view and issue job request

- **하는 일 / Purpose**: 부동산 등기 열람·발급 접수 / Real estate registry view and issue job request. REST `POST /rest/registry_realestate_jobs`, 1300P / 1300 P.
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
| `query` | string | 조건부 / Conditional | 검색 때 쓴 주소 또는 부동산고유번호입니다(2~120자). `pin`이 없으면 필수입니다. 주소로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급합니다(아래 '주소로 접수할 때 대상 정하기'). | Address or real estate unique number used in the search (2~120 characters). Required if `pin` is absent. When submitting by address, the top registry among those that exactly match the input address is issued (see 'Choosing the target when submitting by address' below). |
| `pin` | string | 조건부 / Conditional | 부동산고유번호 14자리입니다. 검색 결과의 `pin`을 넣으면 그 대상을 정확히 지정합니다. 특정 건물·호실을 받으려면 `pin` 접수를 권장합니다. | 14-digit real estate unique number. Passing the `pin` from the search results specifies the target exactly. Submitting by `pin` is recommended to get a specific building or unit. |
| `index` | integer | 선택 / Optional | 주소(`query`)로 접수할 때 입력 주소와 맞는 등기부 중 몇 번째를 발급할지 정합니다(1~20). 기본 1(맨 위). | When submitting by address (`query`), selects which of the registries matching the input address to issue (1~20). Default 1 (top). |
| `usage` | string | 선택 / Optional | `view`(열람) 또는 `issue`(발급). 기본 `view`. | `view` (view) or `issue` (issue). Default `view`. |
| `record_scope` | string | 선택 / Optional | `all`(전부) / `part`(일부). 기본 `all`. | `all` (everything) / `part` (partial). Default `all`. |
| `include_cancelled` | boolean | 선택 / Optional | 말소사항 포함 여부입니다. 기본 `true`. | Whether to include cancelled entries. Default `true`. |
| `extras.joint_collateral` | boolean | 선택 / Optional | 공동담보목록 포함 여부입니다. 기본 `true`. `false`면 목록이 온라인 발급 한도를 넘을 때만 빼고 발급합니다. 폼으로 보낼 때 이름은 `extras[joint_collateral]`입니다. | Whether to include the joint collateral list. Default `true`. With `false`, the list is dropped only when it exceeds the online issuance limit. The form field name is `extras[joint_collateral]`. |
| `publish_resident_no` | boolean | 선택 / Optional | 주민등록번호 비공개 발급만 됩니다. `false`만 가능하며 `true`는 400 오류(차감 없음)입니다. | Only `false` is accepted. `true` is rejected with HTTP 400 and no charge. |
| `idempotency_key` | string | 선택 / Optional | 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 네트워크 오류로 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. | Key (8~128 characters) that prevents the same request from being issued and billed twice. Resending with the same value after a network error returns the PDF of the existing job without extra charge. Even if omitted, resending the same request returns the existing job as is; to get a new issuance, send a new key. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### 부동산 등기 결과 조회 / Real estate registry lookup result

- **하는 일 / Purpose**: 부동산 등기 결과 조회 / Real estate registry lookup result. REST `POST /rest/registry_jobs/{job_id}/download`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |
| `format` | string | 선택 / Optional | pdf(기본) 또는 json 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.


