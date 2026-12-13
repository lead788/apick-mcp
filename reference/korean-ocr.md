# 범용 문서 OCR (Korean document OCR)

**이미지 속 한글·영문 글자를 인식하는 OCR API.**

**Extract Korean and English text from images with OCR.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 이미지 글자 인식 | `ocr` | Extract text from an image file (OCR). 이미지 파일에서 텍스트를 추출해 전체 텍스트(full_text)를 반환합니다. 문서 사진, 스캔 이미지, 캡처 화면 등 범용 이미지에 사용합니다. doc_type 을 주면 명함·신분증·등기부등본·영수증·세금계산서·통장·자동차등록증 등 문서 종류를 자동으로 골라 항목별로 뽑아 주고, 주민등록번호·계좌번호·카드번호는 기본으로 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 이미지 글자 인식 / Image text recognition

- **하는 일 / Purpose**: 이미지 글자 인식 / Image text recognition. REST `POST /rest/ocr`, 12P / 12 P.
- **필수 입력 / Required input**: `image`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 글자를 읽을 이미지 파일입니다. JPG·PNG를 권장하며 최대 50MB입니다. 글자가 기울지 않고 선명할수록 정확합니다. | Image file to read text from. JPG/PNG recommended, up to 50MB. The less tilted and the clearer the text, the more accurate. |
| `doc_type` | string | 선택 / Optional | 뽑을 문서 종류입니다. `auto` 는 사진에서 종류를 자동으로 판별합니다. 보내지 않으면 `text` 로 처리해 전문만 돌려줍니다. 아래 '문서 종류' 표의 값을 씁니다. | Type of document to extract. `auto` detects the type from the photo automatically. If omitted, it is processed as `text` and returns only the full text. Use the values in the 'Document types' table below. |
| `include_sensitive` | integer | 선택 / Optional | `1` 이면 주민등록번호·계좌번호 원문을 `fields` 에 담고 가린 값을 `masked_fields` 에 함께 돌려줍니다. 기본값 `0` 은 가림만 돌려줍니다. 카드번호는 `1` 이어도 항상 가립니다. `include_raw_sensitive`·`unmask`·`mask_sensitive=0` 도 같은 뜻입니다. | If `1`, the original resident registration number and account number are included in `fields`, and the masked values are returned together in `masked_fields`. The default `0` returns only masked values. Card numbers are always masked even when `1`. `include_raw_sensitive`, `unmask`, and `mask_sensitive=0` mean the same. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "text_coordinate": [
        {
          "description": "주민등록증\n홍길동(洪吉洞)\n******-*******\n서울특별시 중구 세종대로 110\n2020.08.16.\n서울특별시 중구청장",
          "vertices": [
            {
              "x": 56,
              "y": 48
            },
            {
              "x": 612,
              "y": 48
            }
          ]
        },
        {
          "description": "주민등록증",
          "vertices": [
            {
              "x": 109,
              "y": 48
            },
            {
              "x": 371,
              "y": 48
            }
          ]
        }
      ],
      "full_text": "주민등록증\n홍길동(洪吉洞)\n******-*******\n서울특별시 중구 세종대로 110\n2020.08.16.\n서울특별시 중구청장"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 12,
    "ms": 1450,
    "pl_id": 1234567
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.full_text` | string | 이미지 전체 텍스트입니다. 줄바꿈은 \n으로 들어갑니다. | Full text of the image. Line breaks are included as \n. |
| `data.result.text_coordinate[]` | array | 인식한 텍스트와 위치입니다. 첫 항목은 텍스트 전체 영역이고, 두 번째 항목부터 단어 단위입니다. | Recognized text and positions. The first item is the whole text area; from the second item on, they are word-level. |
| `data.success` | integer | 1이면 추출 성공(과금)입니다. | 1 means extraction succeeded (charged). |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |


