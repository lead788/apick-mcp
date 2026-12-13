# 법원경매 물건 조회 (Korean court auction search)

**법원 경매 목록 검색, 사건 조회, 물건 사진, 신규·변경 피드를 제공하는 API.**

**Search Korean court auctions: listings, case lookup, photos and change feed.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 경매 목록 검색 | `court_auction_search` | Search upcoming Korean court auction items by court, property kind, region, sale date and minimum bid price. 법원·용도·지역·매각기일·최저매각가격 조건으로 전국 입찰 예정 경매 물건 목록을 찾습니다. 조건은 모두 선택이며 한 번에 최대 100건(page_size), 매각기일 순입니다. 조건에 맞는 물건이 없 |
| 경매 사건 조회 | `court_auction` | Look up a Korean court auction case by case number and court. 법원 경매 사건번호와 법원(이름·코드)으로 사건 기본정보·매각기일·감정평가액·최저매각가격·진행상태를 조회합니다. 사건이 없으면 오류가 아니라 result 0·count 0 으로 응답하며, 정상 조회로 과금됩니다. |
| 경매 물건 사진 | (REST 전용 / REST only) | - |
| 경매 신규·변경 피드 | `court_auction_changes` | Get Korean court auction items that are new or changed since a given time, in change order. 지정한 시각(since) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 법원 경매 물건을 변경 기록 순서로 받습니다. 다음 호출은 응답의 next_cursor 를 보내면 중복·누락이 없습니다. 한 번에 최대 500건( |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 경매 목록 검색 / Auction listing search

- **하는 일 / Purpose**: 경매 목록 검색 / Auction listing search. REST `POST /rest/court_auction_search`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"case_no":"sample-case_no","court":"sample-court"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `court` | string | 선택 / Optional | 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`, `진주`). 생략하면 전국입니다. 예: `서울중앙지방법원` | Court name or court code (`B` + digits). The name may be a prefix only (`서울중앙`, `진주`). Nationwide if omitted. Example: `서울중앙지방법원` |
| `kind` | string | 선택 / Optional | 용도입니다. `토지`·`건물`·`차량` 가운데 하나를 보내면 그 대분류 전체를, 그 밖의 글자는 용도 이름에 그 글자가 들어 있는 물건을 찾습니다. 용도 이름 예: `아파트`, `오피스텔`, `다세대`, `연립주택`, `단독주택`, `상가`, `근린시설`, `전답`, `임야`, `대지`, `자동차`. | Usage. If one of `토지`, `건물`, `차량` is sent, that entire major category is returned; any other text finds items whose usage name contains that text. Usage name examples: `아파트`, `오피스텔`, `다세대`, `연립주택`, `단독주택`, `상가`, `근린시설`, `전답`, `임야`, `대지`, `자동차`. |
| `sido` | string | 선택 / Optional | 시도입니다. 정식 이름과 줄임 이름을 모두 받습니다(`서울특별시`·`서울`, `충청남도`·`충남`). 예: `경기도` | Province/metropolitan city. Both official and abbreviated names are accepted (`서울특별시`/`서울`, `충청남도`/`충남`). Example: `경기도` |
| `sigungu` | string | 선택 / Optional | 시군구입니다. 예: `강남구`, `평택시` | City/county/district. Example: `강남구`, `평택시` |
| `sale_date_from` | string | 선택 / Optional | 매각기일 시작일 `YYYY-MM-DD`(또는 8자리 숫자)입니다. 시작일과 종료일을 모두 생략하면 오늘 이후 물건만 찾습니다. | Sale date range start `YYYY-MM-DD` (or 8 digits). If both start and end are omitted, only items from today onward are searched. |
| `sale_date_to` | string | 선택 / Optional | 매각기일 종료일 `YYYY-MM-DD`입니다. 시작일보다 빠를 수 없습니다. | Sale date range end `YYYY-MM-DD`. Cannot be earlier than the start date. |
| `min_price_from` | integer | 선택 / Optional | 최저매각가격 하한(원)입니다. | Lower limit of the minimum sale price (KRW). |
| `min_price_to` | integer | 선택 / Optional | 최저매각가격 상한(원)입니다. 하한보다 작을 수 없습니다. | Upper limit of the minimum sale price (KRW). Cannot be smaller than the lower limit. |
| `status` | string | 선택 / Optional | `bidding`(입찰 예정, 기본), `all`(목록에서 사라진 물건 포함), `sold`(가장 최근 기일에 매각된 물건), `failed`(가장 최근 기일에 유찰된 물건)입니다. `sold`·`failed`는 매각기일 다음날부터 최대 7일 동안만 결과가 채워져, 그 기간의 물건만 나옵니다. 매각기일 범위를 생략해도 지난 기일을 포함합니다. | `bidding` (scheduled for bidding, default), `all` (including items removed from the list), `sold` (items sold at the most recent date), `failed` (items that failed to sell at the most recent date). Results for `sold` and `failed` are filled in only for up to 7 days starting the day after the sale date, so only items in that window appear. Even if the sale date range is omitted, past dates are included. |
| `page` | integer | 선택 / Optional | 쪽 번호입니다. 기본 1, 최대 500입니다. | Page number. Default 1, maximum 500. |
| `page_size` | integer | 선택 / Optional | 한 쪽 건수입니다. 기본 50, 최대 100입니다. | Items per page. Default 50, maximum 100. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "items": [
      {
        "caseNo": "2025타경12345",
        "court": "서울중앙지방법원",
        "courtCode": "B000210",
        "itemNo": 1,
        "address": "서울특별시 관악구 봉천동 1675-8",
        "roadAddress": "서울특별시 관악구 예시로 12 (봉천동, 예시아파트)",
        "detail": "[집합건물 철근콘크리트구조 84.97㎡]",
        "sido": "서울특별시",
        "sigungu": "관악구",
        "emd": "봉천동",
        "propertyKind": "아파트",
        "appraisedPrice": 450000000,
        "minimumPrice": 288000000,
        "failedCount": 2,
        "saleDate": "2026-12-22",
        "saleTime": "10:00",
        "status": "bidding",
        "saleResult": null,
        "salePrice": null,
        "saleResultDate": null,
        "changedAt": null
      }
    ],
    "total": 1,
    "page": 1,
    "page_size": 20,
    "has_more": false,
    "synced_at": "2026-12-01T22:10:00.000Z",
    "coverage": {
      "courts": 60,
      "total": 60,
      "ratio": 1
    }
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 120,
    "pl_id": 1000002
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.success` | integer | 조회가 정상으로 끝났으면 1입니다. 물건이 없어도(total 0) 1이며 과금됩니다. | 1 if the lookup completed normally. It is 1 and billed even when there are no properties (total 0). |
| `data.total` | integer | 조건에 맞는 물건 전체 수입니다. 없으면 0입니다. | Total number of properties matching the conditions. 0 if none. |
| `data.page` | integer | 이 응답의 쪽 번호입니다. | Page number of this response. |
| `data.page_size` | integer | 이 응답의 한 쪽 건수 상한입니다. | Maximum number of items per page in this response. |
| `data.has_more` | boolean | 다음 쪽에 물건이 더 있으면 true입니다. 전체 건수는 data.total로도 확인할 수 있습니다. | true if there are more properties on the next page. The total count is also available in data.total. |
| `data.synced_at` | string | 목록을 마지막으로 갱신한 시각입니다. | Time the list was last updated. |
| `data.coverage` | object | 마지막 전국 갱신에서 성공한 법원 수(courts)·전체 법원 수(total)·비율(ratio)입니다. 자료가 없으면 null입니다. | Number of courts that succeeded in the last nationwide update (courts), total number of courts (total), and ratio (ratio). null if there is no data. |
| `data.stale` | boolean | 갱신이 36시간 넘게 없거나 일부 법원만 갱신됐을 때만 true로 옵니다. | Returned as true only when there has been no update for more than 36 hours or only some courts were updated. |
| `data.items[]` | array | 물건 목록입니다. 아래 필드가 물건마다 있습니다. | Property list. The fields below are present for each property. |
| `data.items[].caseNo` | string | 사건번호입니다. | Case number. |
| `data.items[].court` | string | 담당 법원 이름입니다. 지원이면 지원 이름입니다. | Name of the court in charge. The branch court name if it is a branch. |
| `data.items[].courtCode` | string | 법원 코드입니다. 사건 조회의 court에 그대로 보낼 수 있습니다. | Court code. Can be sent as-is as court in a case lookup. |
| `data.items[].itemNo` | integer | 물건 번호입니다. | Property number. |
| `data.items[].address` | string | 소재지입니다(시도 시군구 읍면동 지번). | Location (시도 시군구 읍면동 지번). |
| `data.items[].roadAddress` | string | 도로명 소재지입니다. 없으면 null입니다. | Road-name location. null if none. |
| `data.items[].detail` | string | 건물 구조·면적 같은 물건 설명입니다. | Property description such as building structure and area. |
| `data.items[].sido · sigungu · emd` | string | 시도·시군구·읍면동입니다. | 시도, 시군구, and 읍면동. |
| `data.items[].propertyKind` | string | 용도 이름입니다. | Usage name. |
| `data.items[].appraisedPrice` | integer | 감정평가액(원)입니다. | Appraised value (KRW). |
| `data.items[].minimumPrice` | integer | 이번 매각기일의 최저매각가격(원)입니다. | Minimum sale price (KRW) for this sale date. |
| `data.items[].failedCount` | integer | 유찰 횟수입니다. | Number of failed auctions. |
| `data.items[].saleDate · saleTime` | string | 매각기일(YYYY-MM-DD)과 시각(HH:MM)입니다. | Sale date (YYYY-MM-DD) and time (HH:MM). |
| `data.items[].status` | string | bidding(입찰 예정), 매각·유찰(가장 최근 기일의 결과가 나온 물건), gone(목록에서 사라짐, status=all일 때만)입니다. 유찰 뒤 새 기일로 다시 나온 물건은 bidding이고 직전 결과는 saleResult에 남습니다. | bidding (bid scheduled), 매각/유찰 (the most recent session's result is out), gone (removed from the list, only when status=all). A property that reappears with a new session after a failed auction is bidding, and the previous result remains in saleResult. |
| `data.items[].saleResult` | string | 가장 최근에 확인된 기일 결과(매각 또는 유찰)입니다. 결과는 매각기일 다음날부터 최대 7일 동안만 제공되므로 확인된 적이 없으면 null입니다. | The most recently confirmed session result (매각 or 유찰). Results are provided only for up to 7 days starting the day after the sale date, so this is null if never confirmed. |

### 경매 사건 조회 / Auction case lookup

- **하는 일 / Purpose**: 경매 사건 조회 / Auction case lookup. REST `POST /rest/court_auction`, 60P / 60 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction_photos \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"court":"sample-court","case_no":"sample-case_no","item_no":1}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `case_no` | string | 선택 / Optional | 경매 사건번호입니다. 연도 4자리 + 사건부호(한글 1~3자) + 번호(1~7자리) 형식이며, 공백·하이픈은 지우고 읽습니다. `서울중앙지방법원 2025타경12345`처럼 법원 이름을 앞에 붙여 보내면 법원을 따로 보내지 않아도 됩니다. 예: `2025타경12345` | Auction case number. Format: 4-digit year + case code (1~3 Korean characters) + number (1~7 digits); spaces and hyphens are removed when reading. If you prefix the court name, as in `서울중앙지방법원 2025타경12345`, you do not need to send the court separately. Example: `2025타경12345` |
| `court` | string | 선택 / Optional | 법원 이름 또는 법원 코드(`B` + 숫자 6자리)입니다. 이름은 공백을 무시하고 비교하며, 앞부분만 넣어도 법원이 하나로 정해지면 조회됩니다. 지원 이름(예: `인천지방법원 부천지원`)도 받습니다. 예: `서울중앙지방법원` | Court name or court code (`B` + 6 digits). Names are compared ignoring spaces, and a prefix is enough if it resolves to a single court. Supported names (e.g., `인천지방법원 부천지원`) are also accepted. Example: `서울중앙지방법원` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "result": 1,
    "msg": "경매 사건정보를 조회했습니다.",
    "success": 1,
    "case": {
      "caseNo": "2025타경12345",
      "court": "서울중앙지방법원",
      "caseName": "부동산강제경매",
      "receivedAt": "2025-03-10",
      "claimAmount": 120000000,
      "judgeDept": "경매1계",
      "judgeDeptTel": "02-000-0000",
      "executorTel": "02-000-0001",
      "auctionStatus": "진행중",
      "completedAt": "",
      "suspended": false,
      "suspensionReason": ""
    },
    "items": [
      {
        "itemNo": 1,
        "address": "서울특별시 예시구 예시동 123-45 4층 402호",
        "propertyKind": "집합건물",
        "appraisedPrice": 350000000,
        "minimumPrice": 280000000,
        "failedCount": 1,
        "saleDate": "2026-11-20",
        "saleTime": "10:00",
        "depositRate": 10,
        "saleResult": {
          "result": "유찰",
          "soldAt": null,
          "soldPrice": null
        }
      }
    ],
    "saleSchedule": [
      {
        "saleDate": "2026-11-20",
        "saleTime": "10:00",
        "items": [
          {
            "itemNo": 1,
            "minimumPrice": 280000000
          }
        ]
      }
    ],
    "claimDeadline": "2025-06-02",
    "relatedCases": [
      {
        "caseNo": "2024가단1234",
        "court": "서울중앙지방법원",
        "kind": "본안"
      }
    ],
    "count": 1,
    "resCaseNumber": "2025타경12345",
    "resCaseName": "부동산강제경매",
    "resMerger": null,
    "resReceiptDate": "2025-03-10",
    "resNote": "",
    "resClaimAmt": "120000000",
    "resChangeType": "부동산",
    "resFinalResult": "",
    "commEndDate": null,
    "resDecisionDate": null,
    "resDistributionList": [
      {
        "date": "2025-06-02",
        "address": "서울특별시 예시구 예시동 123-45"
      }
    ],
    "resAppealList": [],
    "resInvolvedCaseList": [
      {
        "caseNumber": "2024가단1234",
        "court": "서울중앙지방법원",
        "relation": "본안"
      }
    ],
    "resInventoryList": [
      {
        "itemNo": 1,
        "address": "서울특별시 예시구 예시동 123-45",
        "type": "집합건물",
        "result": "진행중"
      }
    ],
    "resInvolvedPersonList": [],
    "resDateList": [
      {
        "date": "2026-11-20",
        "place": "제1호 법정",
        "kind": "매각기일",
        "result": ""
      }
    ],
    "resProductList": [
      {
        "itemNo": 1,
        "seq": null,
        "bidMethod": "",
        "itemType": "",
        "minPrice": "280000000",
        "address": "서울특별시 예시구 예시동 123-45 4층 402호"
      }
    ],
    "resDeliveryList": null,
    "resDocumentList": [
      {
        "date": "2025-03-12",
        "content": "채권자대리인 사용증명",
        "result": ""
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 2300,
    "pl_id": 1000001
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "result": 0,
    "msg": "해당 사건번호의 경매 사건이 없습니다.",
    "success": 1,
    "case": null,
    "items": [],
    "saleSchedule": [],
    "claimDeadline": "",
    "relatedCases": [],
    "count": 0,
    "resCaseNumber": "",
    "resCaseName": "",
    "resMerger": null,
    "resReceiptDate": null,
    "resNote": "",
    "resClaimAmt": "",
    "resChangeType": "",
    "resFinalResult": "",
    "commEndDate": null,
    "resDecisionDate": null,
    "resDistributionList": [],
    "resAppealList": [],
    "resInvolvedCaseList": [],
    "resInventoryList": [],
    "resInvolvedPersonList": [],
    "resDateList": [],
    "resProductList": [],
    "resDeliveryList": null,
    "resDocumentList": []
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 1900,
    "pl_id": 1000002
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result` | integer | 조회 결과입니다. 사건을 찾으면 1, 찾지 못하면 0입니다. | Lookup result. 1 if the case was found, 0 if not found. |
| `data.msg` | string | 결과 안내 문구입니다. 사건이 없으면 없다는 안내가 옵니다. | Result message. If the case does not exist, a message saying so is returned. |
| `data.success` | integer | 과금 여부입니다. 사건을 찾으면 1, 찾지 못하면 0입니다. | Whether the call was billed. 1 if the case was found, 0 if not found. |
| `data.case` | object | 사건 기본정보입니다. 사건을 찾지 못하면 null입니다. | Basic case information. null if the case was not found. |
| `data.case.caseNo` | string | 사건번호입니다. | Case number. |
| `data.case.court` | string | 사건을 담당하는 법원 이름입니다. 지원 사건은 지원 이름(예: 진주지원)이며, 요청의 court에 그대로 다시 쓸 수 있습니다. | Name of the court in charge of the case. For branch court cases, it is the branch name (e.g., 진주지원) and can be reused as-is as court in the request. |
| `data.case.caseName` | string | 사건명입니다. 예: 부동산강제경매, 부동산임의경매 | Case name. Example: 부동산강제경매, 부동산임의경매 |
| `data.case.receivedAt` | string | 접수일(YYYY-MM-DD)입니다. | Filing date (YYYY-MM-DD). |
| `data.case.claimAmount` | integer | 청구금액(원)입니다. 값이 없으면 null입니다. | Claim amount (KRW). null if there is no value. |
| `data.case.judgeDept` | string | 담당 재판부(경매계)입니다. 예: 경매1계 | Division in charge (auction division). Example: 경매1계 |
| `data.case.judgeDeptTel` | string | 담당 재판부 전화번호입니다. | Phone number of the division in charge. |
| `data.case.executorTel` | string | 집행관 사무실 전화번호입니다. | Phone number of the execution officer's office. |
| `data.case.auctionStatus` | string | 진행 상태입니다. 종결일이 있으면 종결, 없으면 진행중입니다. | Progress status. 종결 if there is a closing date, otherwise 진행중. |
| `data.case.completedAt` | string | 종결일(YYYY-MM-DD)입니다. 진행 중이면 빈 값입니다. | Closing date (YYYY-MM-DD). Empty if in progress. |
| `data.case.suspended` | boolean | 진행정지 여부입니다. | Whether the proceedings are suspended. |
| `data.case.suspensionReason` | string | 진행정지 사유입니다. 없으면 빈 값입니다. | Reason for suspension. Empty if none. |
| `data.items[]` | array | 매각물건 목록입니다. 물건이 없으면 빈 배열입니다. | List of properties for sale. Empty array if there are none. |
| `data.items[].itemNo` | integer | 물건 번호입니다. 한 물건에 토지·건물 등 목적물이 여럿이면 address에 소재지를 " / "로 이어 한 물건으로 담습니다. | Property number. If a single property has multiple subjects such as land and buildings, their locations are joined with " / " in address as one property. |
| `data.items[].address` | string | 소재지입니다. | Location. |
| `data.items[].propertyKind` | string | 물건 종류입니다. 예: 집합건물, 토지 | Property type. Example: 집합건물, 토지 |
| `data.items[].appraisedPrice` | integer | 감정평가액(원)입니다. 값이 없으면 null입니다. | Appraised value (KRW). null if there is no value. |
| `data.items[].minimumPrice` | integer | 가장 최근 회차의 최저매각가격(원)입니다. 아직 정해지지 않았으면 null입니다. | Minimum sale price (KRW) of the most recent round. null if not yet set. |
| `data.items[].failedCount` | integer | 유찰 횟수입니다. 감정평가액에서 현재 최저매각가격까지 깎인 횟수입니다(유찰 때마다 20% 또는 30% 감액). | Number of failed auctions. The number of times the price was reduced from the appraised value to the current minimum sale price (20% or 30% reduction at each failed auction). |
| `data.items[].saleDate` | string | 매각기일(YYYY-MM-DD)입니다. 정해지지 않았으면 빈 값입니다. | Sale date (YYYY-MM-DD). Empty if not yet set. |

### 경매 물건 사진 / Auction property photos

- **하는 일 / Purpose**: 경매 물건 사진 / Auction property photos. REST `POST /rest/court_auction_photos`, 20P / 20 P.
- **필수 입력 / Required input**: `court`, `case_no`, `item_no`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/court_auction_changes \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"since":"sample-since","next_cursor":"sample-next_cursor"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `court` | string | 필수 / Required | 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 목록 검색 응답의 `courtCode`를 그대로 보내면 가장 정확합니다. 예: `B000210` | Court name or court code (`B` + digits). Sending the `courtCode` from the list search response as is is most accurate. Example: `B000210` |
| `case_no` | string | 필수 / Required | 사건번호입니다. 예: `2025타경12345` | Case number. Example: `2025타경12345` |
| `item_no` | integer | 필수 / Required | 물건 번호입니다. 1 이상입니다. | Item number. 1 or greater. |
| `idempotency_key` | string | 선택 / Optional | 같은 요청을 다시 보내도 한 번만 처리되게 하는 64자 이하 고유값입니다. 같은 값으로 다른 요청을 보내면 409입니다. | Unique value of up to 64 characters that makes the request processed only once even if sent again. Sending a different request with the same value returns 409. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "job_id": "5f2c0d9e7a4b4c1d8e3f6a9b0c1d2e3f",
    "source": "(표기 문구)",
    "status": "ready",
    "success": 1,
    "photo_count": 2,
    "photos": [
      {
        "seq": 1,
        "mime": "image/jpeg",
        "bytes": 52431,
        "sha256": "eb21b62062f4d994...",
        "url": "/<MASKED>?seq=1"
      },
      {
        "seq": 2,
        "mime": "image/gif",
        "bytes": 150499,
        "sha256": "b3bc1e755b579978...",
        "url": "/<MASKED>?seq=2"
      }
    ],
    "charged_point": 20,
    "expires_at": "2027-03-02T05:00:00.000Z",
    "created": true
  },
  "api": {
    "success": true,
    "cost": 20
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.job_id` | string | 작업 번호입니다. 상태 조회와 내려받기에 씁니다. | Job number. Used for status lookup and download. |
| `data.status` | string | ready(사진 목록 포함) 또는 preparing(준비 중, HTTP 202)입니다. | ready (includes the photo list) or preparing (in preparation, HTTP 202). |
| `data.photo_count` | integer | 사진 장수입니다. 사진이 없는 물건은 0입니다. | Number of photos. 0 for properties without photos. |
| `data.photos[]` | array | 사진 목록입니다. 사진이 없으면 빈 배열입니다. | Photo list. Empty array if there are no photos. |
| `data.photos[].seq` | integer | 사진 순번(1부터)입니다. | Photo sequence number (starting from 1). |
| `data.photos[].mime` | string | 이미지 형식입니다. | Image format. |
| `data.photos[].bytes` | integer | 파일 크기(바이트)입니다. | File size (bytes). |
| `data.photos[].sha256` | string | 파일 내용의 SHA-256 입니다. 내려받은 파일이 온전한지 확인할 때 씁니다. | SHA-256 of the file contents. Use it to verify the downloaded file is intact. |
| `data.photos[].url` | string | 이미지를 내려받는 주소입니다(https://apick.app 뒤에 붙입니다). | URL to download the image (append it after https://apick.app). |
| `data.expires_at` | string | 사진을 내려받을 수 있는 마지막 시각입니다. | Last time the photo can be downloaded. |
| `data.poll` | string | 준비 중일 때 상태를 확인할 주소입니다. | URL to check the status while in preparation. |
| `data.source` | string | 사진을 이용할 때 함께 표시해야 하는 표기 문구입니다. 이용 화면·자료에 그대로 표시해 주세요. | Attribution text that must be displayed when using the photos. Display it as-is on screens and materials where they are used. |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이 응답에서 차감된 포인트입니다. 준비 중(202)이면 0이고 준비가 끝나는 때 확정됩니다. | Points deducted in this response. 0 if in preparation (202); finalized when preparation completes. |

### 경매 신규·변경 피드 / Auction new and changed feed

- **하는 일 / Purpose**: 경매 신규·변경 피드 / Auction new and changed feed. REST `POST /rest/court_auction_changes`, 60P / 60 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `since` | string | 선택 / Optional | 이 시각 이후의 변경을 받습니다. `YYYY-MM-DD` 또는 ISO 시각입니다. 시간대를 생략하면 한국 시간으로 봅니다. 예: `2026-12-01T00:00:00+09:00` | Receive changes made after this time. `YYYY-MM-DD` or an ISO timestamp. If the time zone is omitted, Korean time is assumed. Example: `2026-12-01T00:00:00+09:00` |
| `next_cursor` | string | 선택 / Optional | 이전 응답의 `data.next_cursor`입니다. 보내면 그 다음 변경부터 받으며 `since`는 무시합니다. | `data.next_cursor` from the previous response. If sent, changes after that point are received and `since` is ignored. |
| `limit` | integer | 선택 / Optional | 한 번에 받을 건수입니다. 기본 100, 최대 500입니다. | Number of items to receive at once. Default 100, maximum 500. |
| `court` | string | 선택 / Optional | 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`). 생략하면 전국입니다. | Court name or court code (`B` + digits). The name may be a prefix only (`서울중앙`). Nationwide if omitted. |
| `kind` | string | 선택 / Optional | 용도입니다. `토지`·`건물`·`차량` 가운데 하나를 보내면 그 대분류 전체를, 그 밖의 글자는 용도 이름에 그 글자가 들어 있는 물건을 찾습니다(`아파트`, `오피스텔`). | Usage. If one of `토지`, `건물`, `차량` is sent, that entire major category is returned; any other text finds items whose usage name contains that text (`아파트`, `오피스텔`). |
| `change_type` | string | 선택 / Optional | `new`·`changed`·`sold`·`failed`·`removed` 가운데 하나입니다. 생략하면 전체입니다. | One of `new`, `changed`, `sold`, `failed`, `removed`. All if omitted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "success": 1,
    "changes": [
      {
        "changeId": 1200,
        "changeType": "changed",
        "changedAt": "2026-12-02T01:10:00.000Z",
        "court": "서울중앙지방법원",
        "courtCode": "B000210",
        "caseNo": "2025타경12345",
        "itemNo": 1,
        "fields": [
          {
            "field": "minimumPrice",
            "before": 360000000,
            "after": 288000000
          },
          {
            "field": "saleDate",
            "before": "2026-11-24",
            "after": "2026-12-22"
          }
        ],
        "item": {
          "caseNo": "2025타경12345",
          "court": "서울중앙지방법원",
          "courtCode": "B000210",
          "itemNo": 1,
          "address": "서울특별시 관악구 봉천동 1675-8",
          "propertyKind": "아파트",
          "appraisedPrice": 450000000,
          "minimumPrice": 288000000,
          "failedCount": 2,
          "saleDate": "2026-12-22",
          "saleTime": "10:00",
          "status": "bidding",
          "saleResult": null,
          "salePrice": null,
          "saleResultDate": null,
          "changedAt": "2026-12-02T01:10:00.000Z"
        }
      }
    ],
    "next_cursor": "c1200",
    "has_more": false,
    "synced_at": "2026-12-01T22:10:00.000Z"
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 90,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.success` | integer | 조회가 정상으로 끝났으면 1입니다. 변경이 없어도(빈 목록) 1이며 과금됩니다. | 1 if the lookup completed normally. It is 1 and billed even when there are no changes (empty list). |
| `data.next_cursor` | string | 이어서 받을 때 보내는 값입니다. 변경이 없으면 보낸 next_cursor 그대로, 처음부터 변경이 없었으면 null입니다. | Value to send to continue receiving. If there are no changes, it is the same next_cursor you sent; null if there were no changes from the start. |
| `data.has_more` | boolean | 같은 조건으로 더 받을 변경이 있으면 true입니다. | true if there are more changes to receive under the same conditions. |
| `data.synced_at` | string | 물건 목록을 마지막으로 갱신한 시각입니다. | Time the property list was last updated. |
| `data.stale` | boolean | 갱신이 36시간 넘게 없을 때만 true로 옵니다. | Returned as true only when there has been no update for more than 36 hours. |
| `data.changes[]` | array | 변경 목록입니다(기록 순서). 아래 필드가 변경마다 있습니다. | List of changes (in recorded order). The fields below are present for each change. |
| `data.changes[].changeId` | integer | 변경 번호입니다. 받은 쪽을 구분하거나 중복을 거를 때 씁니다. | Change number. Use it to distinguish received pages or to filter duplicates. |
| `data.changes[].changeType` | string | new(새로 올라옴), changed(값 변경), sold(매각), failed(유찰), removed(입찰 예정 목록에서 빠짐)입니다. | new (newly listed), changed (value changed), sold (sold), failed (failed auction), removed (dropped from the bid-scheduled list). |
| `data.changes[].changedAt` | string | 변경을 기록한 시각입니다. | Time the change was recorded. |
| `data.changes[].court · courtCode` | string | 법원 이름과 코드입니다. | Court name and code. |
| `data.changes[].caseNo · itemNo` | string | 사건번호와 물건 번호입니다. | Case number and property number. |
| `data.changes[].fields[]` | array | 바뀐 값의 field(이름)·before(이전)·after(이후)입니다. minimumPrice·appraisedPrice·failedCount·saleDate·saleTime·propertyKind·address·detail, 결과는 saleR... | Changed values: field (name), before (previous), after (new). minimumPrice·appraisedPrice·failedCount·saleDate·saleTime·propertyKind·address·detail, and for results saleR... |
| `data.changes[].item` | object | 현재 물건 요약입니다. 법원 경매 목록 검색의 물건 항목과 같은 모양이며, 목록에서 지워진 물건은 null입니다. | Current property summary. Has the same shape as a property item in the court auction list search; null for properties removed from the list. |
| `api.success` | boolean | 요청이 처리됐는지 나타냅니다. | Indicates whether the request was processed. |
| `api.cost` | integer | 이번 요청에 차감된 포인트입니다. 오류면 0입니다. | Points deducted for this request. 0 on error. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |


