# 신분증 이미지 판독·마스킹 (Korean ID document reading and masking)

**신분증 이미지를 판독하고 주민번호를 가리는 API.**

**Read Korean ID document images and mask the resident number.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주민등록증 판독·마스킹 | `identity_document_id_card` | Extract key fields from a Korean resident registration card image and mask the last 6 digits of the RRN. 주민등록증 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 mask |
| 운전면허증 판독·마스킹 | `identity_document_driver_license` | Extract key fields from a Korean driver license image and mask the last 6 digits of the RRN. 운전면허증(주민등록번호 표기형) 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 mask |
| 외국인등록증 판독·마스킹 | `identity_document_residence_card` | Extract key fields from a Korean residence card, permanent resident card, or overseas Korean resident card image and mask the last 6 digits of the registration or domestic residence report number. 외국인등록증·영주증·외국국적동포 국내거소신 |
| 여권 판독·마스킹 | `identity_document_passport` | Extract key fields from a passport image and mask the passport number and MRZ area. 여권 인적사항면 이미지에서 지정 정보를 추출하고 여권번호 및 MRZ 영역을 마스킹한 이미지를 함께 반환합니다. MRZ 2줄이 포함되도록 촬영한 PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 maske |
| 주민등록번호 마스킹 | `hide_rrn` | Mask resident registration numbers found in an image and return the masked image. 이미지에서 주민등록번호를 인식해 지정한 방식으로 가린 이미지를 반환합니다. 이미지 파일과 type(1: 주민등록번호 전체 가림, 2: 뒷자리 전체 가림, 3: 뒷자리 첫 숫자 제외 가림, 4: 주민등록번호와 주소 가림)을 모두 입력해야 합니다. 정 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주민등록증 판독·마스킹 / ID card reading and masking

- **하는 일 / Purpose**: 주민등록증 판독·마스킹 / ID card reading and masking. REST `POST /rest/identity_document_id_card`, 30P / 30 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identity_document_driver_license \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 주민등록증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. PDF·HEIC는 PNG·JPEG로 바꿔 보내세요. | A single image of the front of the resident registration card. Only PNG or JPEG, up to 50MB. Convert PDF/HEIC to PNG/JPEG before sending. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "document_type": "id_card",
      "fields": {
        "name": "홍길동",
        "rrn_front": "900101",
        "rrn_back_first": "1",
        "issue_date": "20200115"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 332
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 470,
    "pl_id": 1595643
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 처리 결과 묶음입니다. 성공하면 result가, 실패하면 error·error_code가 들어 있습니다. | Processing result group. On success it contains result; on failure it contains error and error_code. |
| `data.result` | object | 읽은 항목과 가린 이미지입니다. 실패 응답에는 없습니다. | Extracted items and the masked image. Absent from failure responses. |
| `data.result.document_type` | string | 문서 종류입니다. 이 API는 항상 id_card입니다. | Document type. Always id_card for this API. |
| `data.result.fields` | object | 이미지에서 읽은 항목입니다. 성공 응답에서는 아래 네 항목이 모두 채워져 있습니다. | Items read from the image. In a success response, all four items below are filled. |
| `data.result.masked_image` | string | 주민등록번호 뒷자리 6자리를 가린 PNG 이미지의 Base64 문자열입니다. 디코딩해 .png 파일로 저장하세요. | Base64 string of a PNG image with the last 6 digits of the resident registration number masked. Decode it and save as a .png file. |
| `data.result.image_mime` | string | masked_image의 형식입니다. 항상 image/png입니다. | Format of masked_image. Always image/png. |
| `data.result.elapsed_ms` | integer | 항목 인식과 가림 처리에 걸린 시간(밀리초)입니다. 네트워크 전송 시간은 뺍니다. | Time (milliseconds) taken for item recognition and masking. Network transfer time is excluded. |
| `data.error` | string | 실패 사유 문구입니다. 성공 응답에는 없습니다. | Failure reason message. Absent from success responses. |
| `data.error_code` | string | 실패 원인 코드입니다. 아래 오류 표의 코드로 분기하세요. 성공 응답에는 없습니다. | Failure cause code. Branch on the codes in the error table below. Absent from success responses. |
| `data.success` | integer | 처리 상태입니다. 1이면 성공(요금 차감), 0이면 실패(차감 없음)입니다. | Processing status. 1 is success (charged); 0 is failure (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 인식 성공 여부는 data.success로 확인하세요. | Whether the request was received and processed normally. Check data.success to see whether recognition succeeded. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

### 운전면허증 판독·마스킹 / Driver's license reading and masking

- **하는 일 / Purpose**: 운전면허증 판독·마스킹 / Driver's license reading and masking. REST `POST /rest/identity_document_driver_license`, 30P / 30 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identity_document_residence_card \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 주민등록번호(또는 외국인등록번호)가 인쇄된 운전면허증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. | A single image of the front of a driver's license on which the resident registration number (or foreign registration number) is printed. Only PNG or JPEG, up to 50MB. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "document_type": "driver_license",
      "fields": {
        "name": "홍길동",
        "rrn_front": "900101",
        "rrn_back_first": "1",
        "license_number": "11-22-333333-44",
        "issue_date": "20210520",
        "serial_number": "A1B2C3"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 346
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 490,
    "pl_id": 1595644
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 처리 결과 묶음입니다. 성공하면 result가, 실패하면 error·error_code가 들어 있습니다. | Processing result group. On success it contains result; on failure it contains error and error_code. |
| `data.result` | object | 읽은 항목과 가린 이미지입니다. 실패 응답에는 없습니다. | Extracted items and the masked image. Absent from failure responses. |
| `data.result.document_type` | string | 문서 종류입니다. 이 API는 항상 driver_license입니다. | Document type. Always driver_license for this API. |
| `data.result.fields` | object | 이미지에서 읽은 항목입니다. name·rrn_front·rrn_back_first·license_number는 성공 응답에서 항상 채워져 있고, issue_date·serial_number는 null일 수 있습니다. | Items read from the image. name, rrn_front, rrn_back_first, and license_number are always filled in success responses; issue_date and serial_number may be null. |
| `data.result.masked_image` | string | 번호 뒷자리 6자리를 가린 PNG 이미지의 Base64 문자열입니다. 디코딩해 .png 파일로 저장하세요. | Base64 string of a PNG image with the last 6 digits of the number masked. Decode it and save as a .png file. |
| `data.result.image_mime` | string | masked_image의 형식입니다. 항상 image/png입니다. | Format of masked_image. Always image/png. |
| `data.result.elapsed_ms` | integer | 항목 인식과 가림 처리에 걸린 시간(밀리초)입니다. 네트워크 전송 시간은 뺍니다. | Time (milliseconds) taken for item recognition and masking. Network transfer time is excluded. |
| `data.error` | string | 실패 사유 문구입니다. 성공 응답에는 없습니다. | Failure reason message. Absent from success responses. |
| `data.error_code` | string | 실패 원인 코드입니다. 아래 오류 표의 코드로 분기하세요. 성공 응답에는 없습니다. | Failure cause code. Branch on the codes in the error table below. Absent from success responses. |
| `data.success` | integer | 처리 상태입니다. 1이면 성공(요금 차감), 0이면 실패(차감 없음)입니다. | Processing status. 1 is success (charged); 0 is failure (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 인식 성공 여부는 data.success로 확인하세요. | Whether the request was received and processed normally. Check data.success to see whether recognition succeeded. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

### 외국인등록증 판독·마스킹 / Alien registration card reading and masking

- **하는 일 / Purpose**: 외국인등록증 판독·마스킹 / Alien registration card reading and masking. REST `POST /rest/identity_document_residence_card`, 30P / 30 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/identity_document_passport \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 외국인등록증·영주증·외국국적동포 국내거소신고증 중 한 장의 앞면 이미지입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. | Front image of one of: alien registration card, permanent resident card, or domestic residence report card for overseas Koreans. Only PNG or JPEG, up to 50MB. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "document_type": "residence_card",
      "fields": {
        "registration_number_front": "900101",
        "registration_number_back_first": "5",
        "name": "JOHN SMITH",
        "country_region": "UNITED STATES",
        "residence_status": "거주(F-2)"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 644
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 780,
    "pl_id": 1595641
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 처리 결과 묶음입니다. 성공하면 result가, 실패하면 error·error_code가 들어 있습니다. | Processing result group. On success it contains result; on failure it contains error and error_code. |
| `data.result` | object | 읽은 항목과 가린 이미지입니다. 실패 응답에는 없습니다. | Extracted items and the masked image. Absent from failure responses. |
| `data.result.document_type` | string | 문서 종류입니다. 세 신분증 모두 residence_card입니다. | Document type. residence_card for all three ID documents. |
| `data.result.fields` | object | 이미지에서 읽은 항목입니다. 성공 응답에서는 아래 다섯 항목이 모두 채워져 있습니다. | Items read from the image. In a success response, all five items below are filled. |
| `data.result.masked_image` | string | 번호 뒷자리 6자리를 가린 PNG 이미지의 Base64 문자열입니다. 디코딩해 .png 파일로 저장하세요. | Base64 string of a PNG image with the last 6 digits of the number masked. Decode it and save as a .png file. |
| `data.result.image_mime` | string | masked_image의 형식입니다. 항상 image/png입니다. | Format of masked_image. Always image/png. |
| `data.result.elapsed_ms` | integer | 항목 인식과 가림 처리에 걸린 시간(밀리초)입니다. 네트워크 전송 시간은 뺍니다. | Time (milliseconds) taken for item recognition and masking. Network transfer time is excluded. |
| `data.error` | string | 실패 사유 문구입니다. 성공 응답에는 없습니다. | Failure reason message. Absent from success responses. |
| `data.error_code` | string | 실패 원인 코드입니다. 아래 오류 표의 코드로 분기하세요. 성공 응답에는 없습니다. | Failure cause code. Branch on the codes in the error table below. Absent from success responses. |
| `data.success` | integer | 처리 상태입니다. 1이면 성공(요금 차감), 0이면 실패(차감 없음)입니다. | Processing status. 1 is success (charged); 0 is failure (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 인식 성공 여부는 data.success로 확인하세요. | Whether the request was received and processed normally. Check data.success to see whether recognition succeeded. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

### 여권 판독·마스킹 / Passport reading and masking

- **하는 일 / Purpose**: 여권 판독·마스킹 / Passport reading and masking. REST `POST /rest/identity_document_passport`, 30P / 30 P.
- **필수 입력 / Required input**: `image`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/hide_rrn \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg \
  -F type=sample-type
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 여권 인적사항면 이미지 하나입니다. 맨 아래 두 줄 코드(MRZ)가 잘리지 않게 촬영해야 합니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. | A single image of the passport data page. Shoot it so the two-line code (MRZ) at the bottom is not cut off. Only PNG or JPEG, up to 50MB. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "document_type": "passport",
      "fields": {
        "country_code": "KOR",
        "surname": "HONG",
        "given_names": "GILDONG",
        "korean_name": "홍길동",
        "date_of_birth": "19900101",
        "sex": "M",
        "nationality": "REPUBLIC OF KOREA"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 458
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 610,
    "pl_id": 1595642
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 처리 결과 묶음입니다. 성공하면 result가, 실패하면 error·error_code가 들어 있습니다. | Processing result group. On success it contains result; on failure it contains error and error_code. |
| `data.result` | object | 읽은 항목과 가린 이미지입니다. 실패 응답에는 없습니다. | Extracted items and the masked image. Absent from failure responses. |
| `data.result.document_type` | string | 문서 종류입니다. 이 API는 항상 passport입니다. | Document type. Always passport for this API. |
| `data.result.fields` | object | 이미지에서 읽은 항목입니다. 성공 응답에서는 아래 일곱 항목이 모두 채워져 있습니다. | Items read from the image. In a success response, all seven items below are filled. |
| `data.result.masked_image` | string | 여권번호와 맨 아래 두 줄 코드를 가린 PNG 이미지의 Base64 문자열입니다. 디코딩해 .png 파일로 저장하세요. | Base64 string of a PNG image with the passport number and the two bottom lines of code masked. Decode it and save as a .png file. |
| `data.result.image_mime` | string | masked_image의 형식입니다. 항상 image/png입니다. | Format of masked_image. Always image/png. |
| `data.result.elapsed_ms` | integer | 항목 인식과 가림 처리에 걸린 시간(밀리초)입니다. 네트워크 전송 시간은 뺍니다. | Time (milliseconds) taken for item recognition and masking. Network transfer time is excluded. |
| `data.error` | string | 실패 사유 문구입니다. 성공 응답에는 없습니다. | Failure reason message. Absent from success responses. |
| `data.error_code` | string | 실패 원인 코드입니다. 아래 오류 표의 코드로 분기하세요. 성공 응답에는 없습니다. | Failure cause code. Branch on the codes in the error table below. Absent from success responses. |
| `data.success` | integer | 처리 상태입니다. 1이면 성공(요금 차감), 0이면 실패(차감 없음)입니다. | Processing status. 1 is success (charged); 0 is failure (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 인식 성공 여부는 data.success로 확인하세요. | Whether the request was received and processed normally. Check data.success to see whether recognition succeeded. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

### 주민등록번호 마스킹 / Resident number masking

- **하는 일 / Purpose**: 주민등록번호 마스킹 / Resident number masking. REST `POST /rest/hide_rrn`, 20P / 20 P.
- **필수 입력 / Required input**: `image`, `type`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `image` | file | 필수 / Required | 주민등록번호가 들어 있는 이미지 파일 하나입니다. JPG·PNG 등 이미지만 받으며 PDF는 받지 않습니다. 50MB 이하입니다. | A single image file containing a resident registration number. Only images such as JPG/PNG are accepted; PDF is not. Up to 50MB. |
| `type` | string | 필수 / Required | 가림 방식입니다.1: 주민등록번호 13자리 전체를 가림2: 뒷자리 7자리를 가림3: 뒷자리 첫 숫자(성별 자리)만 남기고 나머지 6자리를 가림4: 주민등록번호는 3과 같이(뒷자리 첫 숫자만 남김) 가리고, 번호 뒤의 주소도 함께 가림1~4 외의 값은 입력 오류입니다. | Masking mode. 1: mask all 13 digits of the resident registration number; 2: mask the last 7 digits; 3: keep only the first digit of the last part (gender digit) and mask the remaining 6; 4: mask the resident registration number as in 3 (keeping only the first digit of the last part) and also mask the address following the number. Values other than 1~4 are an input error. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `Content-Disposition` | string | 내려받을 파일 이름입니다. 항상 attachment; filename=output.png입니다. | File name to download. Always attachment; filename=output.png. |
| `cost` | integer | 이번 호출에서 차감된 포인트입니다. 성공 응답에만 붙습니다. | Points charged for this call. Attached only to success responses. |
| `success` | integer | 성공 응답이면 1입니다. | 1 for a success response. |
| `ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. | Time (milliseconds) taken from receiving the request to building the response. |
| `(본문)` | file | 가림 처리된 PNG 이미지 바이너리입니다. 그대로 파일로 저장하면 됩니다. 실패하면 본문 대신 data.error가 담긴 JSON이 옵니다. | Masked PNG image binary. Save it directly as a file. On failure, JSON containing data.error is returned instead of the body. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |


