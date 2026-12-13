# 여권 텍스트 추출(OCR) (Korean passport OCR)

**여권 이미지에서 이름·번호·생년월일 같은 글자를 추출하는 API.**

**Extract text fields from a passport image.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 여권 텍스트 추출 | `ocr_identi3` | Extract key fields from a passport image via OCR. 여권 사진에서 이름, 여권번호, 발급일자, 만료일자, 생년월일 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 여권 텍스트 추출 / Passport text extraction

- **하는 일 / Purpose**: 여권 텍스트 추출 / Passport text extraction. REST `POST /rest/ocr_identi3`, 12P / 12 P.
- **필수 입력 / Required input**: -.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image_url` | string | 선택 / Optional | image_url | image_url |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "name": "HONG GILDONG",
      "pass_num": "M12345678",
      "made_date": "20230101",
      "exp_date": "20330101",
      "birth_date": "19900101",
      "pass_code": "M123456781KOR9001011M3301011V1234567<<<<<<<10"
    },
    "raw_text": "PASSPORT\nREPUBLIC OF KOREA\nHONG GILDONG\n…",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 12,
    "ms": 717,
    "pl_id": 330
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.name` | string | 이름(영문)입니다. 찾지 못하면 null입니다. | Name (English). null if not found. |
| `data.result.pass_num` | string | 여권번호입니다. 예: M12345678. | Passport number. e.g. M12345678. |
| `data.result.made_date` | string | 발급일 YYYYMMDD입니다. | Issue date, YYYYMMDD. |
| `data.result.exp_date` | string | 기간만료일 YYYYMMDD입니다. | Expiry date, YYYYMMDD. |
| `data.result.birth_date` | string | 생년월일 YYYYMMDD입니다. | Date of birth, YYYYMMDD. |
| `data.result.pass_code` | string | 여권 하단 기계판독영역(두 줄 중 둘째 줄) 문자열입니다. 여권번호·국적·생년월일·만료일이 담겨 있어 다른 항목을 검증할 때 씁니다. | String of the machine-readable zone at the bottom of the passport (second of two lines). It contains the passport number, nationality, date of birth, and expiry date, and is used to verify other fields. |
| `data.raw_text` | string | 이미지에서 읽은 전체 텍스트입니다. 항목이 null일 때 직접 확인하는 용도로 씁니다. | Full text read from the image. Use it to check directly when an item is null. |
| `data.success` | integer | 1이면 판독 성공(과금)입니다. | 1 means reading succeeded (charged). |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `data.raw_text` | string | 이미지에서 판독한 전체 텍스트. 이미지 품질과 문서 내용에 따라 빈 문자열일 수 있습니다. | Full text read from the image. May be an empty string depending on image quality and document content. |


