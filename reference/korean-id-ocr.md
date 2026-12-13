# 신분증 OCR (Korean ID card OCR)

**주민등록증·운전면허증 이미지에서 항목을 추출하는 OCR API.**

**Extract fields from Korean resident ID card and driver license images.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주민등록증 항목 추출 | `ocr_identi1` | Extract key fields from a Korean resident registration card (jumin card) image via OCR. 주민등록증 사진에서 이름, 주민등록번호, 주소, 발급일자 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| 운전면허증 항목 추출 | `ocr_identi2` | Extract key fields from a Korean driver license image via OCR. 운전면허증 사진에서 이름, 면허번호, 생년월일 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주민등록증 항목 추출 / ID card field extraction

- **하는 일 / Purpose**: 주민등록증 항목 추출 / ID card field extraction. REST `POST /rest/ocr_identi1`, 12P / 12 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/ocr_identi2 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 주민등록증 앞면 이미지 파일입니다. JPG·PNG, 최대 50MB입니다. | Image file of the front of the resident registration card. JPG/PNG, up to 50MB. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "name": "홍길동",
      "rrn1": "900101",
      "rrn2": "1234567",
      "date": "20230101",
      "address": "서울특별시 중구 세종대로 110"
    },
    "raw_text": "주민등록증\n홍길동(洪吉洞)\n******-*******\n서울특별시 중구 세종대로 110\n2023.1.1.\n서울특별시 중구청장",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 12,
    "ms": 568,
    "pl_id": 328
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.name` | string | 이름입니다. 찾지 못하면 null입니다. | Name. null if not found. |
| `data.result.rrn1` | string | 주민등록번호 앞 6자리입니다. | First 6 digits of the resident registration number. |
| `data.result.rrn2` | string | 주민등록번호 뒤 7자리입니다. | Last 7 digits of the resident registration number. |
| `data.result.date` | string | 발급일자 YYYYMMDD입니다. | Issue date YYYYMMDD. |
| `data.result.address` | string | 신분증에 찍힌 주소입니다. 예: 서울특별시 중구 세종대로 110. 주소가 나오지 않으면(앞면만 촬영) null입니다. | Address printed on the ID. Example: 서울특별시 중구 세종대로 110. null if no address appears (only the front was photographed). |
| `data.raw_text` | string | 이미지에서 읽은 전체 텍스트입니다. 항목이 null일 때 직접 확인하는 용도로 씁니다. | Full text read from the image. Use it to check directly when an item is null. |
| `data.success` | integer | 1이면 판독 성공(과금)입니다. | 1 means reading succeeded (charged). |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `data.raw_text` | string | 이미지에서 판독한 전체 텍스트. 이미지 품질과 문서 내용에 따라 빈 문자열일 수 있습니다. | Full text read from the image. May be an empty string depending on image quality and document content. |

### 운전면허증 항목 추출 / Driver's license field extraction

- **하는 일 / Purpose**: 운전면허증 항목 추출 / Driver's license field extraction. REST `POST /rest/ocr_identi2`, 12P / 12 P.
- **필수 입력 / Required input**: `image`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 운전면허증 이미지 파일입니다. JPG·PNG, 최대 50MB입니다. | Image file of the driver's license. JPG/PNG, up to 50MB. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "name": "홍길동",
      "birth_y": "1990",
      "birth_m": "01",
      "birth_d": "01",
      "rrn1": "900101",
      "rrn2": "1234567",
      "licen_no0": "11",
      "licen_no1": "23",
      "licen_no2": "123456",
      "licen_no3": "01",
      "ghost_num": "A1B2C3",
      "address": "제주특별자치도 제주시 애월읍 소길남길 132-1"
    },
    "raw_text": "자동차운전면허증\n11-23-123456-01\n홍길동\n******-*******\n…",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 12,
    "ms": 729,
    "pl_id": 329
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.name` | string | 이름입니다. 찾지 못하면 null입니다. | Name. null if not found. |
| `data.result.birth_y` | string | 생년월일의 연도(4자리)입니다. | Year of birth (4 digits). |
| `data.result.birth_m` | string | 생년월일의 월(2자리)입니다. | Month of birth (2 digits). |
| `data.result.birth_d` | string | 생년월일의 일(2자리)입니다. | Day of birth (2 digits). |
| `data.result.rrn1` | string | 주민등록번호 앞 6자리입니다. | First 6 digits of the resident registration number. |
| `data.result.rrn2` | string | 주민등록번호 뒤 7자리입니다. | Last 7 digits of the resident registration number. |
| `data.result.licen_no0` | string | 면허번호 첫째 묶음(지역 번호 2자리)입니다. 예: 11-23-123456-01이면 11. | First group of the license number (2-digit region number). Example: 11 for 11-23-123456-01. |
| `data.result.licen_no1` | string | 면허번호 둘째 묶음(2자리)입니다. | Second group of the license number (2 digits). |
| `data.result.licen_no2` | string | 면허번호 셋째 묶음(6자리)입니다. | Third group of the license number (6 digits). |
| `data.result.licen_no3` | string | 면허번호 넷째 묶음(2자리)입니다. | Fourth group of the license number (2 digits). |
| `data.result.ghost_num` | string | 면허증 사진 아래의 암호일련번호(영문·숫자 6자리 내외)입니다. 운전면허 진위확인에 함께 씁니다. | Encrypted serial number below the license photo (about 6 letters/digits). Used together for driver's license verification. |
| `data.result.address` | string | 운전면허증에 찍힌 주소입니다. 예: 제주특별자치도 제주시 애월읍 소길남길 132-1. 주소가 나오지 않으면 null입니다. | Address printed on the driver's license. Example: 제주특별자치도 제주시 애월읍 소길남길 132-1. null if no address appears. |
| `data.raw_text` | string | 이미지에서 읽은 전체 텍스트입니다. 항목이 null일 때 직접 확인하는 용도로 씁니다. | Full text read from the image. Use it to check directly when an item is null. |
| `data.success` | integer | 1이면 판독 성공(과금)입니다. | 1 means reading succeeded (charged). |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `data.raw_text` | string | 이미지에서 판독한 전체 텍스트. 이미지 품질과 문서 내용에 따라 빈 문자열일 수 있습니다. | Full text read from the image. May be an empty string depending on image quality and document content. |


