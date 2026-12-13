# 외국인등록증 텍스트 추출(OCR) (Korean alien registration card OCR)

**외국인등록증 이미지에서 글자를 추출하는 API.**

**Extract text fields from an alien registration card image.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 외국인등록증 텍스트 추출 | `ocr_identi5` | Extract key fields from a Korean alien registration card (residence card) image via OCR. 외국인등록증 사진에서 이름, 외국인등록번호, 발급일자 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 외국인등록증 텍스트 추출 / Alien registration card text extraction

- **하는 일 / Purpose**: 외국인등록증 텍스트 추출 / Alien registration card text extraction. REST `POST /rest/ocr_identi5`, 12P / 12 P.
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
      "rrn1": "900101",
      "rrn2": "5234567",
      "rrn": "9001015234567",
      "made_date": "2018-09-21"
    },
    "raw_text": "외국인등록증\nRESIDENCE CARD\n900101-5234567\nHONG GILDONG\n…",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 12,
    "ms": 447,
    "pl_id": 337
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.name` | string | 이름(영문)입니다. 찾지 못하면 null입니다. | Name (English). null if not found. |
| `data.result.rrn1` | string | 외국인등록번호 앞 6자리입니다. | First 6 digits of the alien registration number. |
| `data.result.rrn2` | string | 외국인등록번호 뒤 7자리입니다. | Last 7 digits of the alien registration number. |
| `data.result.rrn` | string | 외국인등록번호 13자리(하이픈 없음)입니다. | 13-digit alien registration number (no hyphens). |
| `data.result.made_date` | string | 발급일자 YYYY-MM-DD입니다. | Issue date, YYYY-MM-DD. |
| `data.raw_text` | string | 이미지에서 읽은 전체 텍스트입니다. 항목이 null일 때 직접 확인하는 용도로 씁니다. | Full text read from the image. Use it to check directly when an item is null. |
| `data.success` | integer | 1이면 판독 성공(과금)입니다. | 1 means reading succeeded (charged). |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `data.raw_text` | string | 이미지에서 판독한 전체 텍스트. 이미지 품질과 문서 내용에 따라 빈 문자열일 수 있습니다. | Full text read from the image. May be an empty string depending on image quality and document content. |


