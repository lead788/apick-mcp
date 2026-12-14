# 결제카드·사업자 서류 판독(OCR) (Payment card and business document OCR)

**결제카드와 사업자 서류 이미지를 판독하는 API.**

**OCR for payment cards and Korean business documents.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 결제카드 판독 | `payment_card_ocr` | Read a credit or debit card photo and return the masked card number (first 6 and last 4 digits only), expiry and cardholder name. The full card number is never returned or stored. 신용·체크카드 사진에서 카드번호(첫 6자리·끝 4자리만 표시)·유효기간· |
| 사업자 서류 판독 | `business_doc_ocr` | Read a Korean business registration certificate, e-commerce (mail-order) business registration certificate, corporate registry certificate or seal certificate image and return each field (registration number, business na |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 결제카드 판독 / Payment card reading

- **하는 일 / Purpose**: 결제카드 판독 / Payment card reading. REST `POST /rest/payment_card_ocr`, 15P / 15 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/business_doc_ocr \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 카드 앞면 사진입니다. | Photo of the front of the card. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "card_number": "123456******7890",
    "card_number_last4": "7890",
    "card_number_first6": "123456",
    "expiry": "08/29",
    "expiry_month": 8,
    "expiry_year": 2029,
    "cardholder": "HONG GILDONG",
    "checks": {
      "카드번호_형식": true,
      "카드번호_Luhn": true
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 1820,
    "pl_id": 108611
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 판독 결과 | OCR result |
| `data.card_number` | string | 가운데를 *로 가린 카드번호입니다(예: 123456******7890). | Card number with the middle masked by * (e.g. 123456******7890). |
| `data.card_number_first6` | string | 카드번호 첫 6자리입니다. | First 6 digits of the card number. |
| `data.card_number_last4` | string | 카드번호 끝 4자리입니다. | Last 4 digits of the card number. |
| `data.expiry` | string | 유효기간 MM/YY입니다. 읽지 못하면 빈 문자열입니다. | Expiry date MM/YY. Empty string if it could not be read. |
| `data.expiry_month` | integer | 유효기간 월입니다. 읽지 못하면 0입니다. | Expiry month. 0 if it could not be read. |
| `data.expiry_year` | integer | 유효기간 연도(4자리)입니다. 읽지 못하면 0입니다. | Expiry year (4 digits). 0 if it could not be read. |
| `data.cardholder` | string | 카드에 영문으로 적힌 소유자명입니다. 없으면 빈 문자열입니다. | Cardholder name printed in English on the card. Empty string if none. |
| `data.checks` | object | 자동 확인 결과입니다. | Automatic verification result. |
| `data.checks.카드번호_형식` | boolean | 카드번호가 13~19자리인지 여부입니다. | Whether the card number has 13 to 19 digits. |
| `data.checks.카드번호_Luhn` | boolean | 카드번호 검증 숫자가 맞는지 여부입니다. | Whether the card number check digit is valid. |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |
| `api.cost` | integer | 이번 요청에서 차감된 포인트입니다. | Points deducted for this request. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 판독할 이미지(image)가 없습니다. |
| 400 | - | 이미지 형식의 파일만 보낼 수 있습니다. |
| 422 | - | 이미지에서 글자를 읽지 못했습니다. … |
| 422 | - | 카드번호를 찾지 못했습니다. … |
| 424 | - | 카드를 판독하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### 사업자 서류 판독 / Business document reading

- **하는 일 / Purpose**: 사업자 서류 판독 / Business document reading. REST `POST /rest/business_doc_ocr`, 20P / 20 P.
- **필수 입력 / Required input**: `image`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서·납세증명서 가운데 한 장의 사진입니다. 등기부는 법인 정보가 적힌 첫 면을 보냅니다. | Photo of one of: business registration certificate, mail-order business report certificate, corporate registry copy, seal certificate, or tax payment certificate. For registries, send the first page with the corporation information. |
| `doc_type` | string | 선택 / Optional | 문서 종류입니다. `auto`(기본, 자동 판별)·`business_registration`(사업자등록증)·`ecommerce_registration`(통신판매업 신고증)·`corporate_registry`(법인 등기사항증명서)·`seal_certificate`(인감증명서)·`tax_payment_cert`(납세증명서) 중 하나입니다. | Document type. One of `auto` (default, detected automatically), `business_registration` (business registration certificate), `ecommerce_registration` (mail-order business report certificate), `corporate_registry` (corporate registry copy), `seal_certificate` (seal certificate), `tax_payment_cert` (tax payment certificate). |
| `check_status` | string | 선택 / Optional | `1`이면 사업자등록번호로 현재 사업자 상태와 과세유형을 함께 확인합니다. 추가 요금이 없습니다. 등기부·인감증명서·납세증명서에는 적용 대상 밖입니다. | If `1`, the current business status and tax type are also checked using the business registration number. No extra charge. Not applicable to registries, seal certificates, and tax payment certificates. |
| `include_text` | string | 선택 / Optional | `1`이면 서류에서 읽은 전체 글자를 `data.text`로 함께 돌려줍니다. | If `1`, the full text read from the document is also returned as `data.text`. |
| `include_sensitive` | string | 선택 / Optional | `1`이면 인감증명서·납세증명서의 `fields.주민등록번호`에 원문을 담고 가린 값을 `data.masked_fields`에 함께 돌려줍니다. `include_text` 원문은 그대로 가립니다. | If `1`, the original value is placed in `fields.주민등록번호` for seal certificates and tax payment certificates, and the masked value is returned together in `data.masked_fields`. The `include_text` original text is still masked. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "doc_type": "사업자등록증",
    "fields": {
      "사업자등록번호": "123-45-67891",
      "과세유형": "일반과세자",
      "상호": "에이픽상회",
      "대표자": "홍길동",
      "생년월일": "1985-03-12",
      "개업연월일": "2021-06-01",
      "법인등록번호": "",
      "사업장소재지": "서울특별시 강남구 테헤란로 100, 5층",
      "본점소재지": "",
      "업태": "도매 및 소매업",
      "종목": "전자상거래 소매업",
      "발급사유": "신규",
      "공동사업자": "",
      "전자세금계산서전자우편": "user@example.com",
      "발급일자": "2021-06-03",
      "발급기관": "강남세무서장"
    },
    "checks": {
      "사업자등록번호_형식": true,
      "사업자등록번호_검증숫자": true,
      "문서종류_일치": true
    },
    "missing": [],
    "business_kind": "개인",
    "status": {
      "조회결과": "확인",
      "사업자상태": "계속사업자",
      "과세유형": "부가가치세 일반과세자",
      "폐업일": ""
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 2310,
    "pl_id": 108611
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 판독 결과 | OCR result |
| `data.doc_type` | string | 판독한 문서 종류 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서·납세증명서 중 하나입니다. | Recognized document type: one of 사업자등록증, 통신판매업 신고증, 법인 등기사항증명서, 인감증명서, 납세증명서. |
| `data.business_kind` | string | 사업자등록증일 때 개인 또는 법인입니다. | Individual or corporation, when the document is a business registration certificate. |
| `data.seal_kind` | string | 인감증명서일 때 개인 또는 법인입니다. | Individual or corporation, when the document is a seal impression certificate. |
| `data.tax_kind` | string | 납세증명서일 때 개인 또는 법인입니다. | Individual or corporation, when the document is a tax payment certificate. |
| `data.fields` | object | 항목별 값입니다. 읽지 못한 항목은 빈 문자열입니다. 날짜는 YYYY-MM-DD로 맞춥니다. | Value per field. Fields that could not be read are empty strings. Dates are normalized to YYYY-MM-DD. |
| `data.checks` | object | 자동 확인 결과입니다. 사업자등록증·신고증은 사업자등록번호, 등기부·법인 인감·법인 납세증명서는 법인등록번호, 개인 인감·개인 납세증명서는 주민등록번호를 기준으로 확인합니다. | Automatic verification result. Business registration certificates and reports are checked by business registration number; registry copies, corporate seal certificates, and corporate tax certificates by corporate registration number; individual seal certificates and individual tax certificates by resident registration number. |
| `data.checks.사업자등록번호_형식` | boolean | 등록번호를 000-00-00000 형식으로 읽었는지 여부입니다. | Whether the registration number was read in the 000-00-00000 format. |
| `data.checks.사업자등록번호_검증숫자` | boolean | 등록번호 마지막 검증 숫자가 맞는지 여부입니다. | Whether the final check digit of the registration number is valid. |
| `data.checks.법인등록번호_형식·법인등록번호_검증숫자` | boolean | 등기부·법인 인감에서 법인등록번호를 000000-0000000 형식으로 읽었는지, 마지막 검증 숫자가 맞는지 여부입니다. | For registry copies and corporate seal certificates: whether the corporate registration number was read in the 000000-0000000 format and its final check digit is valid. |
| `data.checks.주민등록번호_형식` | boolean | 개인 인감에서 주민등록번호 앞 7자리를 읽었는지 여부입니다. | For individual seal certificates: whether the first 7 digits of the resident registration number were read. |
| `data.checks.문서종류_일치` | boolean | doc_type으로 지정한 서류와 읽은 서류가 같은지 여부입니다. 자동 판별이면 항상 true입니다. | Whether the document specified by doc_type matches the document read. Always true with automatic detection. |
| `data.missing` | array | 읽지 못한 필수 항목 이름입니다. 빈 배열이면 필수 항목을 모두 읽었습니다. | Names of required fields that could not be read. An empty array means all required fields were read. |
| `data.status` | object | check_status=1일 때만 담깁니다. | Included only when check_status=1. |
| `data.status.조회결과` | string | 확인·미등록·조회 실패·조회 안 함(사업자등록번호 확인 필요)·조회 안 함(사업자등록번호가 없는 서류)·조회 안 함(납세증명서는 사업자 상태를 조회하지 않습니다) 중 하나입니다. | One of: confirmed, unregistered, lookup failed, not looked up (business registration number needs verification), not looked up (document has no business registration number), not looked up (tax certificates do not look up business status). |
| `data.status.사업자상태` | string | 계속사업자·휴업자·폐업자입니다. | Ongoing business, temporarily closed, or closed. |
| `data.status.과세유형` | string | 현재 과세유형입니다. | Current tax type. |
| `data.status.폐업일` | string | 폐업한 사업자의 폐업일입니다. 영업 중이면 빈 문자열입니다. | Closure date of a closed business. Empty string if still operating. |
| `data.text` | string | include_text=1일 때 서류에서 읽은 전체 글자입니다. 주민등록번호 뒤 6자리는 가립니다. | Full text read from the document when include_text=1. The last 6 digits of the resident registration number are masked. |
| `data.masked_fields` | object | include_sensitive=1일 때만 있습니다. fields.주민등록번호 원문의 가린 값입니다. | Present only when include_sensitive=1. Masked value of the original fields.주민등록번호. |
| `data.sensitive_included` | boolean | include_sensitive=1로 원문을 포함했으면 true입니다. 전송·보관에 주의하세요. | true if the original was included with include_sensitive=1. Take care when transmitting or storing it. |
| `data.success` | integer | 처리 결과입니다. 1: 성공(과금), 0: 실패, 3: 시간 초과(과금 없음). | Processing result. 1: success (billed), 0: failure, 3: timeout (not billed). |
| `api` | object | 호출 공통 정보 | Common call information |
| `api.success` | boolean | 요청을 정상 처리했는지 여부입니다. | Whether the request was processed normally. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 판독할 이미지(image)가 없습니다. |
| 400 | - | 이미지 형식의 파일만 보낼 수 있습니다. |
| 400 | - | 문서 종류(doc_type)는 auto·business_registration·ecommerce_registration·corporate_registry·seal_certificate·tax_payment_cert 중 하나입니다. |
| 422 | - | 이미지에서 글자를 읽지 못했습니다. … |
| 422 | - | 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서·납세증명서를 찾지 못했습니다. … |
| 424 | - | 서류를 판독하지 못했습니다. 잠시 후 다시 시도해 주세요. |


