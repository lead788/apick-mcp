# 벤처기업 확인 (Korean venture company verification)

**사업자번호로 벤처기업 인증 여부를 확인하는 API.**

**Check whether a Korean company holds venture company certification.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 벤처기업 확인 | `venture_biz_info` | Look up venture company information of a Korean business, including financial statements and investment data. 벤처기업을 대상으로 사업자 정보, 대차대조표, 손익계산서, 투자정보, 벤처기업확인정보를 조회합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 벤처기업 확인 / Venture company check

- **하는 일 / Purpose**: 벤처기업 확인 / Venture company check. REST `POST /rest/venture_biz_info`, 40P / 40 P.
- **필수 입력 / Required input**: `biz_no`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `biz_no` | string | 필수 / Required | 사업자등록번호 숫자 10자리입니다. 하이픈 없이 보냅니다. `123-45-67890`처럼 하이픈을 넣으면 길이가 10자가 아니어서 입력 오류가 됩니다. 앞자리 0도 그대로 문자열로 보냅니다. 예: `1234567890`. | 10-digit business registration number. Send without hyphens. Including hyphens, as in `123-45-67890`, makes the length other than 10 and results in an input error. Send leading zeros as is, as a string. Example: `1234567890`. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ic_id": 2809981,
    "type": 6,
    "result": {
      "name": "㈜예시",
      "owner": "홍길동",
      "corp_num": "110111-*******",
      "type": "컴퓨터 프로그래밍 서비스업",
      "main_product": "영상 분석 소프트웨어",
      "hq_biz_num": "123-45-67890",
      "hq_phone": "02-1234-****",
      "hq_address": "서울특별시 중구",
      "investments": [],
      "venture_info": [
        {
          "type": "연구개발유형",
          "date": "2024-09-02",
          "exp_date": "2024-07-29 ~ 2027-07-28",
          "venture_num": "20240902000001",
          "create_date": "2019-07-29",
          "change_type": ""
        }
      ],
      "income_statement": {
        "2024": {
          "Ⅰ. 매출액": "1,700,000,000",
          "Ⅱ. 매출원가": "80,000,000",
          "Ⅲ. 매출총이익(Ⅰ - Ⅱ)": "1,620,000,000",
          "Ⅳ. 판매비와 관리비": "770,000,000",
          "Ⅴ. 영업손익(Ⅲ - Ⅳ)": "850,000,000",
          "Ⅷ. 당기순손익(Ⅴ+Ⅵ-Ⅶ)": "720,000,000"
        }
      },
      "balance_sheet": {
        "2024": {
          "Ⅰ. 유동자산": "1,300,000,000",
          "Ⅱ. 비유동자산": "690,000,000"
        }
      }
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 8200,
    "pl_id": 1234567
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.ic_id` | integer | 요청 번호입니다. 문의할 때 함께 알려 주세요. | Request number. Provide it when making inquiries. |
| `data.type` | integer | 요청 종류입니다. 항상 6입니다. | Request type. Always 6. |
| `data.result` | object | 조회 결과입니다. 확인 이력이 있으면 아래 필드를 가진 객체입니다. 등록된 확인 이력이 없으면 객체가 아닌 값이 오고 data.msg에 안내 문구가 담기므로, 객체인지 먼저 확인하세요. | Lookup result. If there is a verification history, it is an object with the fields below. If there is no registered verification history, a non-object value is returned and a guidance message is in data.msg, so check whether it is an object first. |
| `data.msg` | string | 결과가 객체가 아닐 때만 오는 안내 문구입니다. 정상 조회에서는 없습니다. | Guidance message returned only when the result is not an object. Absent from normal lookups. |
| `data.result.name` | string | 업체명입니다. | Company name. |
| `data.result.owner` | string | 대표자 이름입니다. | Representative's name. |
| `data.result.corp_num` | string | 법인등록번호입니다. 뒷자리는 가려져 옵니다. | Corporate registration number. The last digits are masked. |
| `data.result.type` | string | 업종입니다. | Business sector. |
| `data.result.main_product` | string | 주생산품입니다. | Main products. |
| `data.result.hq_biz_num` | string | 본사 사업자등록번호(하이픈 포함)입니다. | Head office business registration number (with hyphens). |
| `data.result.hq_phone` | string | 본사 전화번호입니다. 일부가 가려져 옵니다. | Head office phone number. Partially masked. |
| `data.result.hq_address` | string | 본사 주소(시·군·구까지)입니다. | Head office address (down to city/county/district). |
| `data.result.investments[]` | array | 투자 이력입니다. 없으면 빈 배열입니다. | Investment history. Empty array if none. |
| `data.result.venture_info[]` | array | 벤처기업 확인 이력입니다. 확인을 받을 때마다 한 항목씩 쌓입니다. | Venture business verification history. One item is added each time verification is obtained. |
| `data.result.income_statement` | object | 연도별 손익계산서입니다. 키는 연도(예: "2021"), 값은 {계정과목명: 금액} 객체입니다. 금액은 원 단위 쉼표 포함 문자열이며 음수는 -로 시작합니다. | Income statement by year. Keys are years (e.g. "2021"); values are {account name: amount} objects. Amounts are strings in KRW with commas; negative values start with -. |
| `data.result.balance_sheet` | object | 연도별 대차대조표입니다. 구조는 income_statement와 같습니다. | Balance sheet by year. Same structure as income_statement. |
| `data.success` | integer | 1이면 정상 조회(과금)입니다. | 1 means a normal lookup (charged). |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 data.ic_id와 함께 알려 주세요. | Payment record number. Provide it together with data.ic_id when making inquiries. |


