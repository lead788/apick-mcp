# 통신판매업 신고 조회 (Korean e-commerce business registration lookup)

**쇼핑몰·온라인 판매자의 통신판매업 신고 여부를 확인하는 API.**

**Check whether a Korean online seller has a mail-order (e-commerce) business registration.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 통신판매업 신고 조회 | `ecommerce_registration` | Look up every e-commerce (mail-order) business registration filed by a Korean business: registration number, trade name, representative, operating status, filing date, filing office and address. Active registrations come |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 통신판매업 신고 조회 / Mail-order business registration lookup

- **하는 일 / Purpose**: 통신판매업 신고 조회 / Mail-order business registration lookup. REST `POST /rest/ecommerce_registration`, 10P / 10 P.
- **필수 입력 / Required input**: `biz_no`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `biz_no` | string | 필수 / Required | 사업자등록번호 10자리입니다. 하이픈은 빼도 되고 넣어도 됩니다(예: `1234567890`, `123-45-67890`). 검증 숫자가 맞지 않으면 조회하지 않습니다. | 10-digit business registration number. Hyphens may be omitted or included (e.g., `1234567890`, `123-45-67890`). If the check digit is invalid, no lookup is performed. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "biz_no": "9999999906",
    "count": 2,
    "active": true,
    "active_count": 1,
    "representative": {
      "신고번호": "2024-서울강남-01234",
      "상호": "주식회사 가나다상점",
      "대표자명": "홍길동",
      "운영상태": "정상영업",
      "신고일자": "2024-03-15",
      "신고기관": "서울특별시 강남구",
      "시도": "서울특별시",
      "소재지주소": "서울특별시 강남구 역삼동 123 번지",
      "도로명주소": "서울특별시 강남구 테헤란로",
      "법인등록번호": "******-*******",
      "대표자이메일": "user@example.com",
      "담당부서": "서울특별시 강남구 일자리경제과",
      "담당부서전화": "02-0000-0000"
    },
    "items": [
      {
        "신고번호": "2024-서울강남-01234",
        "상호": "주식회사 가나다상점",
        "운영상태": "정상영업",
        "신고일자": "2024-03-15",
        "…": "…"
      },
      {
        "신고번호": "2019-경기성남-05678",
        "상호": "주식회사 가나다상점",
        "운영상태": "폐업",
        "신고일자": "2019-07-01",
        "…": "…"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 812,
    "pl_id": 1252133
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.biz_no` | string | 조회한 사업자등록번호(숫자 10자리)입니다. | Queried business registration number (10 digits). |
| `data.count` | integer | 신고 이력 수입니다. 0이면 신고 이력이 없는 것이며 요금은 차감됩니다. | Number of report records. 0 means there is no report history, and the fee is still charged. |
| `data.active` | boolean | 운영상태가 정상영업인 신고가 한 건이라도 있으면 true입니다. | true if there is at least one report with an operating status of normal operation. |
| `data.active_count` | integer | 정상영업 중인 신고 수입니다. | Number of reports in normal operation. |
| `data.representative` | object | 대표 신고입니다. items의 첫 항목과 같고, 이력이 없으면 null입니다. | Representative report. Same as the first item of items; null if there is no history. |
| `data.items[]` | array | 신고 이력 목록입니다. 정상영업 신고가 앞에 오고, 같은 상태 안에서는 신고일자 최신순입니다. | List of report records. Normal-operation reports come first, and within the same status, the most recent report date comes first. |
| `data.items[].신고번호` | string | 통신판매업 신고번호입니다. 예: 2024-서울강남-01234. | Mail-order business report number. Example: 2024-서울강남-01234. |
| `data.items[].상호` | string | 신고한 상호(법인명)입니다. | Reported company name (corporation name). |
| `data.items[].대표자명` | string | 대표자 이름입니다. 공동대표는 쉼표로 이어져 옵니다. | Representative's name. Co-representatives are joined with commas. |
| `data.items[].운영상태` | string | 정상영업·휴업·폐업 등 신고의 현재 상태입니다. | Current status of the report, such as normal operation, suspended, or closed. |
| `data.items[].신고일자` | string | 신고한 날짜 YYYY-MM-DD입니다. | Report date YYYY-MM-DD. |
| `data.items[].신고기관` | string | 신고를 받은 시·군·구입니다. 예: 서울특별시 강남구. | City/county/district that received the report. Example: 서울특별시 강남구. |
| `data.items[].시도` | string | 사업장이 있는 시·도입니다. | Province/city where the business site is located. |
| `data.items[].소재지주소` | string | 사업장 지번 주소입니다. | Business site lot number address. |
| `data.items[].도로명주소` | string | 사업장 도로명 주소입니다. 건물 번호 없이 도로명까지만 올 수 있습니다. | Business site road name address. May include only the road name without a building number. |
| `data.items[].법인등록번호` | string | 법인이면 000000-0000000 형식의 법인등록번호이고, 개인사업자는 빈 문자열입니다. | For a corporation, the corporate registration number in 000000-0000000 format; empty string for sole proprietorships. |
| `data.items[].대표자이메일` | string | 신고서에 적힌 대표 연락 이메일입니다. 없으면 빈 문자열입니다. | Representative contact email written in the report. Empty string if none. |
| `data.items[].담당부서` | string | 신고를 관리하는 시·군·구 담당 부서입니다. | City/county/district department that manages the report. |
| `data.items[].담당부서전화` | string | 담당 부서 전화번호입니다. | Phone number of the responsible department. |
| `data.success` | integer | 1이면 정상 조회입니다. | 1 means a normal lookup. |
| `api.cost` | integer | 차감된 포인트입니다. 이력이 없거나 실패하면 0 입니다. | Points charged. 0 if there is no history or on failure. |


