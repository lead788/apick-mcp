# 도로명주소 검색 (Korean road-name address search)

**키워드로 도로명주소를 검색하는 API.**

**Search Korean road-name addresses by keyword.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 도로명주소 조회 | `search_juso` | Search Korean road-name addresses by keyword. 지번 또는 도로명 키워드로 도로명 주소를 검색합니다. 페이지당 10건씩 반환되며 total_count 필드로 전체 검색결과 개수를 확인할 수 있습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 도로명주소 조회 / Road name address lookup

- **하는 일 / Purpose**: 도로명주소 조회 / Road name address lookup. REST `POST /rest/search_juso`, 10P / 10 P.
- **필수 입력 / Required input**: `juso`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `juso` | string | 필수 / Required | 검색어입니다. 도로명(`디지털로`), 도로명+건물번호(`디지털로 226`), 지번(`가리봉동 135-6`), 건물명(`크림슨빌딩`) 모두 받습니다. 시·구 이름을 앞에 붙이면 결과가 좁혀집니다. | Search query. Accepts a road name (`디지털로`), road name + building number (`디지털로 226`), lot number (`가리봉동 135-6`), or building name (`크림슨빌딩`). Prefixing a city/district name narrows the results. |
| `page` | string | 선택 / Optional | 결과 페이지 번호입니다. 1 이상의 정수이며 생략하면 1입니다. 페이지당 10건입니다. | Result page number. An integer of 1 or greater; 1 if omitted. 10 items per page. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": [
      {
        "roadAddr": "서울특별시 구로구 디지털로 226 (가리봉동)",
        "roadAddrPart1": "서울특별시 구로구 디지털로 226",
        "roadAddrPart2": " (가리봉동)",
        "jibunAddr": "서울특별시 구로구 가리봉동 135-6 디지털로 크림슨빌딩",
        "engAddr": "226 Digital-ro, Guro-gu, Seoul",
        "zipNo": "08395",
        "siNm": "서울특별시",
        "sggNm": "구로구",
        "emdNm": "가리봉동",
        "emdNo": "02",
        "liNm": "",
        "rn": "디지털로",
        "rnMgtSn": "115303000026",
        "buldMnnm": "226",
        "buldSlno": "0",
        "udrtYn": "0",
        "lnbrMnnm": "135",
        "lnbrSlno": "6",
        "mtYn": "0",
        "admCd": "1153010300",
        "bdMgtSn": "1153010300101350006015722",
        "bdNm": "디지털로 크림슨빌딩",
        "detBdNmList": "제1동",
        "bdKdcd": "0"
      },
      {
        "roadAddr": "서울특별시 금천구 디지털로 121 (가산동)",
        "roadAddrPart1": "서울특별시 금천구 디지털로 121",
        "roadAddrPart2": " (가산동)",
        "jibunAddr": "서울특별시 금천구 가산동 550-9 에이스가산타워",
        "engAddr": "121 Digital-ro, Geumcheon-gu, Seoul",
        "zipNo": "08505",
        "siNm": "서울특별시",
        "sggNm": "금천구",
        "emdNm": "가산동",
        "emdNo": "01",
        "liNm": "",
        "rn": "디지털로",
        "rnMgtSn": "115453000026",
        "buldMnnm": "121",
        "buldSlno": "0",
        "udrtYn": "0",
        "lnbrMnnm": "550",
        "lnbrSlno": "9",
        "mtYn": "0",
        "admCd": "1154510100",
        "bdMgtSn": "1154510100105500009015661",
        "bdNm": "에이스가산타워",
        "detBdNmList": "에이스 가산타워",
        "bdKdcd": "0"
      }
    ],
    "total_count": 2339,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 104,
    "pl_id": 343
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.total_count` | integer | 전체 검색 결과 건수입니다. 마지막 페이지는 ceil(total_count / 10)입니다. | Total number of search results. The last page is ceil(total_count / 10). |
| `data.result[]` | array | 이번 페이지의 주소 목록(최대 10건)입니다. | Address list for this page (up to 10). |
| `data.result[].roadAddr` | string | 전체 도로명주소입니다(참고항목 포함). | Full road-name address (including the reference item). |
| `data.result[].roadAddrPart1` | string | 도로명주소(참고항목 제외)입니다. 상세주소를 붙여 저장할 때 씁니다. | Road-name address (excluding the reference item). Use it when saving with a detailed address appended. |
| `data.result[].roadAddrPart2` | string | 도로명주소 참고항목입니다. 예: (가리봉동). | Road-name address reference item. Example: (가리봉동). |
| `data.result[].jibunAddr` | string | 지번주소입니다. | Lot-number address. |
| `data.result[].engAddr` | string | 영문 도로명주소입니다. | English road-name address. |
| `data.result[].zipNo` | string | 우편번호(5자리)입니다. | Postal code (5 digits). |
| `data.result[].siNm` | string | 시도명입니다. | Province/city (si/do) name. |
| `data.result[].sggNm` | string | 시군구명입니다. | City/county/district (si/gun/gu) name. |
| `data.result[].emdNm` | string | 읍면동명입니다. | Eup/myeon/dong name. |
| `data.result[].emdNo` | string | 읍면동 일련번호입니다. | Eup/myeon/dong serial number. |
| `data.result[].liNm` | string | 법정리명입니다. 없으면 빈 문자열입니다. | Legal-ri name. Empty string if none. |
| `data.result[].rn` | string | 도로명입니다. | Road name. |
| `data.result[].rnMgtSn` | string | 도로명코드입니다. | Road name code. |
| `data.result[].buldMnnm` | string | 건물본번입니다. | Building main number. |
| `data.result[].buldSlno` | string | 건물부번입니다. 부번이 없으면 0입니다. | Building sub number. 0 if there is no sub number. |
| `data.result[].udrtYn` | string | 지하 여부입니다. 0: 지상, 1: 지하. | Basement flag. 0: above ground, 1: basement. |
| `data.result[].lnbrMnnm` | string | 지번 본번(번지)입니다. | Lot main number (beonji). |
| `data.result[].lnbrSlno` | string | 지번 부번(호)입니다. 부번이 없으면 0입니다. | Lot sub number (ho). 0 if there is no sub number. |
| `data.result[].mtYn` | string | 산 여부입니다. 0: 대지, 1: 산. | Mountain flag. 0: lot, 1: mountain. |
| `data.result[].admCd` | string | 행정구역코드(10자리)입니다. | Administrative district code (10 digits). |
| `data.result[].bdMgtSn` | string | 건물관리번호(25자리)입니다. 건물을 하나로 식별하는 값이라 주소 중복 판정에 씁니다. | Building management number (25 digits). It uniquely identifies a building, so use it to detect duplicate addresses. |
| `data.result[].bdNm` | string | 건물명입니다. 없으면 빈 문자열입니다. | Building name. Empty string if none. |


