# 증명서·세금계산서·등기 발급 진위 확인 (Certificate and tax invoice authenticity check)

**세금 증명서 원본, 전자세금계산서 발급 사실, 등기·증명서 발급확인번호를 확인하는 API.**

**Verify the authenticity of tax certificates, tax invoice issuance and registry certificate numbers.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 세금 증명서 원본 확인 | `tax_cert_verify` | Verify a Korean tax certificate by the issuance number printed on it. 증명서에 인쇄된 발급번호(14자리)와 등록번호(주민 앞 6자리·사업자 10자리)로 납세증명서·소득금액증명·사업자등록증명 등 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 증명서 원문은 돌려주지 않 |
| 전자세금계산서 발급사실 확인 | `tax_invoice_third_party_check` | Verify the issuance of a Korean electronic tax invoice or e-statement (제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다. |
| 등기·증명서 발급확인 | `registry_doc_verify` | Verify an issued Korean registration certificate by the verification number printed on it. 증명서에 인쇄된 발급확인번호(12자리)로 발급 사실과 증명서 종류·발급일·등기소를 확인합니다. kind: realestate 부동산(기본), corporate 법인, movable 동산·채권담보. 증명서 원문은 돌려주지 않습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 세금 증명서 원본 확인 / Tax certificate original check

- **하는 일 / Purpose**: 세금 증명서 원본 확인 / Tax certificate original check. REST `POST /rest/tax_cert_verify`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/tax_invoice_third_party_check \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"splr_no":"sample-splr_no","dmnr_no":"sample-dmnr_no"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `cert_no` | string | 선택 / Optional | 증명서의 발급번호 14자리입니다. 공백·하이픈은 지우고 읽습니다. 연계문서는 첫 자리가 `T`입니다. | Certificate issuance number, 14 digits. Spaces and hyphens are removed when read. For linked documents, the first character is `T`. |
| `txpr_no` | string | 선택 / Optional | 등록번호입니다. 개인은 주민등록번호 앞 6자리, 사업자는 사업자등록번호 10자리입니다. | Registration number. For individuals, the first 6 digits of the resident registration number; for businesses, the 10-digit business registration number. |
| `txpr_clsf` | string | 선택 / Optional | 납세자 구분입니다. `01` 개인, `02` 사업자. 보내지 않으면 등록번호 길이로 자동 판정합니다. | Taxpayer type. `01` individual, `02` business. If not sent, determined automatically from the registration number length. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "verified": true,
    "reason": "",
    "cert_no": "20260101123456",
    "issue_date": "2026-01-05",
    "issue_time": "10:23:41",
    "tax_period": {
      "from": "202501",
      "to": "202512"
    },
    "issue_count": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 2100,
    "pl_id": 1000001
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "verified": false,
    "reason": "NOT_FOUND",
    "cert_no": "20260101999999"
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 1800,
    "pl_id": 1000002
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.verified` | boolean | 발급 사실 확인 결과입니다. true면 발급 이력이 확인된 번호, false면 발급 이력이 없는 번호입니다. | Issuance verification result. true means the number has a confirmed issuance record; false means it has none. |
| `data.reason` | string | false일 때 사유 코드(NOT_FOUND)입니다. 확인되면 빈 값입니다. | Reason code (NOT_FOUND) when false. Empty when confirmed. |
| `data.cert_no` | string | 조회한 발급번호입니다. | Issuance number queried. |
| `data.issue_date` | string | 발급일(YYYY-MM-DD)입니다. | Issue date (YYYY-MM-DD). |
| `data.issue_time` | string | 발급 시각(HH:MM:SS)입니다. | Issue time (HH:MM:SS). |
| `data.tax_period` | object | 과세기간(from·to, 연월)입니다. 증명서 종류에 따라 없을 수 있습니다. | Tax period (from, to; year and month). May be absent depending on the certificate type. |
| `data.issue_count` | integer | 발급 매수입니다. 값이 없으면 null입니다. | Number of copies issued. null if no value. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |

### 전자세금계산서 발급사실 확인 / Electronic tax invoice issuance check

- **하는 일 / Purpose**: 전자세금계산서 발급사실 확인 / Electronic tax invoice issuance check. REST `POST /rest/tax_invoice_third_party_check`, 40P / 40 P.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_doc_verify \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"issue_no":"sample-issue_no","kind":"sample-kind"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `splr_no` | string | 선택 / Optional | 공급자 사업자등록번호 10자리입니다. | Supplier business registration number, 10 digits. |
| `dmnr_no` | string | 선택 / Optional | 공급받는자 등록번호입니다. 사업자 10자리 또는 주민등록번호 13자리입니다. | Recipient registration number. 10-digit business number or 13-digit resident registration number. |
| `etan` | string | 선택 / Optional | 승인번호입니다. 24자리 이상이며 공백·하이픈은 지우고 읽습니다. | Approval number. 24 digits or more; spaces and hyphens are removed when read. |
| `wrt_dt` | string | 선택 / Optional | 작성일자(`YYYYMMDD`)입니다. | Issue date (`YYYYMMDD`). |
| `sum_amt` | string | 선택 / Optional | 공급가액(원)입니다. 숫자만 받습니다. | Supply amount (KRW). Digits only. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_접수 직후 / Right after the request_

```json
{
  "data": {
    "verified": true,
    "reason": "",
    "approval_no": "202611014100000000000000",
    "write_date": "20261101",
    "supplier_no": "1208800767",
    "recipient_no": "2208162517",
    "issue_date": "2026-11-01",
    "issue_time": "14:22:31",
    "doc_type": "전자세금계산서",
    "supplier_name": "주식회사 예시",
    "recipient_name": "예시 유통",
    "supply_amount": 100000,
    "tax_amount": 10000
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 2100,
    "pl_id": 1000001
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "verified": false,
    "reason": "NOT_FOUND",
    "approval_no": "202611014100000000009999",
    "write_date": "20261101",
    "supplier_no": "1208800767",
    "recipient_no": "2208162517"
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 1800,
    "pl_id": 1000002
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.verified` | boolean | 발급 사실 확인 결과입니다. true면 발급 이력이 확인된 계산서, false면 발급 이력이 없는 계산서입니다. | Issuance verification result. true means the invoice has a confirmed issuance record; false means it has none. |
| `data.reason` | string | false일 때 사유 코드(NOT_FOUND)입니다. 확인되면 빈 값입니다. | Reason code (NOT_FOUND) when false. Empty when confirmed. |
| `data.approval_no` | string | 조회한 승인번호입니다. | Approval number queried. |
| `data.write_date` | string | 작성일자(YYYYMMDD)입니다. | Written date (YYYYMMDD). |
| `data.supplier_no` | string | 공급자 사업자등록번호입니다. | Supplier's business registration number. |
| `data.recipient_no` | string | 공급받는자 등록번호입니다. | Recipient's registration number. |
| `data.issue_date` | string | 발급일(YYYY-MM-DD)입니다. 확인된 경우에만 옵니다. | Issue date (YYYY-MM-DD). Provided only when confirmed. |
| `data.issue_time` | string | 발급 시각(HH:MM:SS)입니다. 값이 없으면 null입니다. | Issue time (HH:MM:SS). null if no value. |
| `data.doc_type` | string | 문서 종류(전자세금계산서·전자계산서)입니다. | Document type (전자세금계산서·전자계산서). |
| `data.supplier_name` | string | 공급자 상호입니다. 값이 없으면 null입니다. | Supplier's trade name. null if no value. |
| `data.recipient_name` | string | 공급받는자 상호입니다. 값이 없으면 null입니다. | Recipient's trade name. null if no value. |
| `data.supply_amount` | integer | 공급가액(원)입니다. 값이 없으면 null입니다. | Supply amount (KRW). null if no value. |
| `data.tax_amount` | integer | 세액(원)입니다. 값이 없으면 null입니다. | Tax amount (KRW). null if no value. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 과금 기록 번호입니다. 문의할 때 함께 알려 주세요. | Billing record number. Include it when contacting support. |

### 등기·증명서 발급확인 / Registry and certificate issuance check

- **하는 일 / Purpose**: 등기·증명서 발급확인 / Registry and certificate issuance check. REST `POST /rest/registry_doc_verify`, 60P / 60 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `issue_no` | string | 선택 / Optional | 발급확인번호 12자리입니다. 2024-1234-5678처럼 하이픈·공백을 넣어도 되고 붙여서 보내도 됩니다. 영문은 대문자로 맞춰 처리합니다. | Issuance confirmation number, 12 digits. Hyphens or spaces such as 2024-1234-5678 are allowed, or send it without them. Letters are converted to uppercase. |
| `kind` | string | 선택 / Optional | 문서 종류입니다. 기본 `realestate`입니다. 아래 표의 값을 씁니다. 한글 이름(`부동산`·`법인`·`동산채권담보`)도 받습니다. | Document type. Default `realestate`. Use a value from the table below. Korean names (`부동산`, `법인`, `동산채권담보`) are also accepted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "verified": true,
    "status": "confirmed",
    "message": "발급 사실을 확인했습니다.",
    "kind": "realestate",
    "document": "등기사항전부증명서(현재 유효사항)",
    "issued_date": "2024-10-02",
    "registry_office": "서울중앙지방법원 등기국"
  },
  "api": {
    "cost": 60,
    "success": true,
    "ms": 410
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.verified` | boolean | 발급 사실이 확인됐는지 여부입니다. status가 confirmed일 때만 true입니다. | Whether issuance was confirmed. true only when status is confirmed. |
| `data.status` | string | 확인 결과 코드입니다. 아래 표를 참고하세요. | Verification result code. See the table below. |
| `data.message` | string | 결과를 사용자에게 보여 줄 때 그대로 쓸 수 있는 문장입니다. | Sentence you can show to the user as-is. |
| `data.kind` | string | 확인한 문서 종류의 영문 값입니다. 한글 이름으로 보냈어도 영문 값으로 옵니다. | English value of the document type checked. Returned as the English value even if sent as a Korean name. |
| `data.document` | string | 증명서 종류입니다. 예: 등기사항전부증명서(현재 유효사항). 확인되지 않으면 null입니다. | Certificate type. e.g. 등기사항전부증명서(현재 유효사항). null if not confirmed. |
| `data.issued_date` | string | 발급일입니다. 보통 YYYY-MM-DD 형식이며 확인되지 않으면 null입니다. | Issue date. Usually in YYYY-MM-DD format; null if not confirmed. |
| `data.registry_office` | string | 발급한 등기소입니다. 확인되지 않으면 null입니다. | Issuing registry office. null if not confirmed. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |


