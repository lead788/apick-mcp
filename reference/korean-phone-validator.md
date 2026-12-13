# 전화번호 유효성·스팸 확인 (Korean phone number validation and spam check)

**전화번호 유효성과 스팸 신고 여부를 확인하는 API.**

**Validate Korean phone numbers and check spam reports.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 전화번호 유효성 확인 | `check_phone_valid` | Validate and format a phone number and check the carrier and line type. 전화번호 형식 검사와 통신사·회선유형 확인을 함께 제공합니다. |
| 스팸 번호 확인 | `check_spam_number` | Check whether a phone number has been reported for spam, advertising, or criminal use in Korea. 스팸/광고/범죄에 사용된 전화번호인지 조회합니다. 수신 전화 필터링, 이상 거래 탐지 등에 사용합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 전화번호 유효성 확인 / Phone number validity check

- **하는 일 / Purpose**: 전화번호 유효성 확인 / Phone number validity check. REST `POST /rest/check_phone_valid`, 40P / 40 P.
- **필수 입력 / Required input**: `number`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/check_spam_number \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"number":"sample-number"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `number` | string | 필수 / Required | 검사할 전화번호 하나입니다. 국내 번호는 숫자만(예: 01012345678) 보내면 대한민국 번호로 검사합니다. 해외 번호는 +국가번호로 시작하게 보냅니다(예: +14155550123). | A single phone number to check. For domestic numbers, send digits only (e.g., 01012345678) and it is checked as a Korean number. For international numbers, start with +country code (e.g., +14155550123). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "국제번호": "+821012345678",
    "지역번호": "010-****-****",
    "유효성": true,
    "국가": "South Korea",
    "지역": "South Korea",
    "국가코드": "KR",
    "모바일여부": true,
    "회선유형": "mobile",
    "hlr": {
      "활성회선여부": true,
      "개통상태": "개통",
      "상태코드": "ok",
      "HLR유효": true,
      "번호유효": true,
      "모바일여부": true,
      "번호이동여부": null,
      "로밍여부": null,
      "현재통신사": "KT",
      "원통신사": null,
      "이동통신사": null,
      "회선유형": "mobile",
      "위치": "South Korea",
      "국가": "South Korea",
      "국가코드": "KR",
      "국제번호": "+821012345678",
      "지역번호": "010-****-****",
      "도달가능성": "active",
      "MCC": "450",
      "MNC": "08"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 950,
    "pl_id": 409
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 검사 결과 묶음입니다. 실패하면 아래 필드 대신 error 문구가 들어 있습니다. | Check result group. On failure, an error message is returned instead of the fields below. |
| `data.국제번호` | string | 국제 표기 번호입니다. 예: +821012345678. 번호로 인식하지 못하면 null입니다. | International format number. Example: +821012345678. null if it is not recognized as a number. |
| `data.지역번호` | string | 그 나라의 국내 표기 번호입니다. 예: 010-****-****. 화면 표시용으로 쓰기 좋습니다. | National format number of that country. Example: 010-****-****. Good for display on screen. |
| `data.유효성` | boolean | 국가별 번호 체계상 형식이 맞는지 여부입니다. 형식만 보는 값이므로, 지금 개통된 번호인지는 hlr.활성회선여부로 확인하세요. | Whether the format is valid under the country's numbering plan. This only checks the format; to check whether the number is currently active, use hlr.활성회선여부. |
| `data.국가` | string | 번호가 속한 국가 이름(영문)입니다. 예: South Korea | Name of the country the number belongs to (English). Example: South Korea |
| `data.지역` | string | 번호가 속한 지역 이름입니다. 현재는 국가 이름과 같은 값입니다. | Name of the region the number belongs to. Currently the same value as the country name. |
| `data.국가코드` | string | 국가를 구분하는 영문 2자리 코드입니다. 예: KR, US | 2-letter English country code. Example: KR, US |
| `data.모바일여부` | boolean | 번호 형식상 휴대전화 번호인지 여부입니다. | Whether the number is a mobile number by format. |
| `data.회선유형` | string | 번호 형식상 회선 유형입니다. mobile(휴대전화) 또는 fixed-line(그 외)입니다. | Line type by number format. mobile (mobile phone) or fixed-line (other). |
| `data.hlr` | object | 회선 조회 결과입니다. 번호가 지금 개통돼 있는지와 현재 통신사를 담습니다. | Line lookup result. Contains whether the number is currently active and the current carrier. |
| `data.hlr.활성회선여부` | boolean | 지금 개통돼 통화·문자를 받을 수 있는 회선이면 true, 아니면 false입니다. 상태를 확인이 어려운 경우(상태코드가 unavailable·failed)는 null입니다. | true if the line is currently active and can receive calls and text messages, otherwise false. null if the status is hard to confirm (status code is unavailable or failed). |
| `data.hlr.개통상태` | string | 상태코드의 한글 이름입니다. 개통 / 부재 / 결번/미개통 / 번호 형식 오류 / 유선 / VOIP / 미제공 / 조회실패 중 하나입니다. | Korean name of the status code. One of 개통 / 부재 / 결번/미개통 / 번호 형식 오류 / 유선 / VOIP / 미제공 / 조회실패. |
| `data.hlr.상태코드` | string | 회선 상태 코드입니다.ok: 개통(사용 중)absent: 부재(개통됐지만 지금 연결되지 않음)unknown: 결번 또는 미개통invalid: 번호 형식 오류fixed-line: 유선 번호voip: 인터넷 전화 번호unavailable: 이 번호의... | Line status code.ok: Active (in use)absent: Absent (activated but not reachable right now)unknown: Disconnected or not activatedinvalid: Invalid number formatfixed-line: Landline numbervoip: Internet phone numberunavailable: This number's... |
| `data.hlr.HLR유효` | boolean | 회선 상태를 확인했는지 여부입니다. 상태코드가 unavailable·failed이면 false입니다. | Whether the line status was confirmed. false if the status code is unavailable or failed. |
| `data.hlr.번호유효` | boolean | 회선 조회 기준으로 유효한 번호인지 여부입니다. | Whether the number is valid based on the line lookup. |
| `data.hlr.모바일여부` | boolean | 회선 조회 기준 휴대전화 여부입니다. 회선 유형을 모르면 null입니다. | Whether it is a mobile phone based on the line lookup. null if the line type is unknown. |
| `data.hlr.현재통신사` | string | 지금 이 번호를 쓰고 있는 통신사 이름입니다. 번호이동을 했다면 옮긴 뒤의 통신사입니다. 예: KT. 확인하지 못하면 null입니다. | Name of the carrier currently using this number. If the number was ported, the carrier after porting. Example: KT. null if it could not be confirmed. |
| `data.hlr.회선유형` | string | 회선 조회 기준 유형입니다. mobile / fixed-line / voip / null | Type based on the line lookup. mobile / fixed-line / voip / null |
| `data.hlr.도달가능성` | string | 회선 도달 상태 원값입니다. active / reachable / unreachable / inactive / null. 판단은 상태코드로 하는 것이 간단합니다. | Raw line reachability value. active / reachable / unreachable / inactive / null. It is simpler to decide using the status code. |
| `data.hlr.번호이동여부` | boolean | 번호이동 여부입니다. 값이 없으면 null입니다. | Whether the number was ported. null if there is no value. |
| `data.hlr.로밍여부` | boolean | 로밍 중인지 여부입니다. 값이 없으면 null입니다. | Whether the line is roaming. null if there is no value. |
| `data.hlr.원통신사` | string | 번호를 처음 개통한 통신사입니다. 값이 없으면 null입니다. | Carrier that first activated the number. null if there is no value. |
| `data.hlr.이동통신사` | string | 이동통신사 이름입니다. 값이 없으면 null이며, 통신사는 현재통신사를 쓰세요. | Mobile carrier name. null if there is no value; use the current carrier field for the carrier. |
| `data.hlr.위치` | string | 회선이 속한 국가 이름(영문)입니다. | Name of the country the line belongs to (English). |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 424 | - | HLR 조회에 실패했습니다. |
| 424 | - | HLR 서비스는 대량 이용 시 사전 문의가 필요합니다. 문의를 남겨주세요. |

### 스팸 번호 확인 / Spam number check

- **하는 일 / Purpose**: 스팸 번호 확인 / Spam number check. REST `POST /rest/check_spam_number`, 20P / 20 P.
- **필수 입력 / Required input**: `number`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `number` | string | 필수 / Required | 조회할 국내 전화번호입니다. 하이픈 없이 숫자만 보냅니다. 예: 01012345678, 0212345678 | Domestic phone number to look up. Send digits only, without hyphens. Example: 01012345678, 0212345678 |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "number": "010-****-****",
    "spam": "보이스피싱",
    "spam_count": "1000+",
    "registed_date": "2024-06-18",
    "cyber_crime": "최근 3개월 내 3건 이상 접수된 민원이 없습니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 281,
    "pl_id": 409
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data` | object | 조회 결과 묶음입니다. 실패하면 error 문구가 함께 들어 있습니다. | Lookup result group. On failure an error message is included. |
| `data.number` | string | 조회한 번호입니다. 신고 이력이 있을 때만 들어 있습니다. | Queried number. Included only when there is a report history. |
| `data.spam` | string | 신고된 유형입니다. 신고 이력이 없으면 빈 문자열입니다. 주요 값: SMS 피싱, 보이스피싱, 불법대출 권유, 투자 권유, 사행성/도박 권유, 판매 권유, 가입 권유, 보험 권유, 여론조사, 스팸, 기타 | Reported type. Empty string if there is no report history. Main values: SMS 피싱, 보이스피싱, 불법대출 권유, 투자 권유, 사행성/도박 권유, 판매 권유, 가입 권유, 보험 권유, 여론조사, 스팸, 기타 |
| `data.spam_count` | string | 신고 건수입니다. 10건 이하는 숫자 그대로("0"~"10"), 그보다 많으면 구간 하한에 +를 붙입니다: "10+"(11~20건), "20+", "30+", "50+", "100+", "200+", "300+", "500+", "1000+". ... | Number of reports. Up to 10 is a plain number ("0"–"10"); beyond that, + is added to the lower bound of the range: "10+" (11–20), "20+", "30+", "50+", "100+", "200+", "300+", "500+", "1000+". ... |
| `data.registed_date` | string | 가장 최근 신고일(YYYY-MM-DD)입니다. 신고 이력이 없으면 null입니다. | Most recent report date (YYYY-MM-DD). null if there is no report history. |
| `data.cyber_crime` | string | 사이버 사기 피해 신고 이력 안내 문구입니다. 예: "최근 3개월 내 3건 이상 접수된 민원이 없습니다." 확인하지 못했으면 <미확인>입니다. | Guidance message on cyber fraud damage report history. Example: "최근 3개월 내 3건 이상 접수된 민원이 없습니다." <미확인> if it could not be confirmed. |
| `data.error` | string | 실패 사유 문구입니다. 정상 응답에는 없으며, 값이 있으면 아래 오류 응답 표에서 원인과 조치를 확인하세요. | Failure reason message. Absent from normal responses; if present, check the error response table below for the cause and action. |
| `data.success` | integer | 처리 상태입니다. 1이면 조회가 끝난 정상 응답(요금 차감), 0이면 실패 응답(차감 없음)입니다. | Processing status. 1 is a normal response with the lookup completed (charged); 0 is a failure response (not charged). |
| `api` | object | 호출 공통 정보입니다. 처리 여부·차감 포인트·처리 시간·차감 기록 번호가 들어 있습니다. | Common call information. Contains whether it was processed, points charged, processing time, and the charge record number. |
| `api.success` | boolean | 요청을 정상적으로 받아 처리했는지 여부입니다. 신고 여부는 data.spam·data.spam_count로 확인하세요. | Whether the request was received and processed normally. Check data.spam and data.spam_count for whether it was reported. |
| `api.cost` | integer | 이번 호출에서 차감된 포인트입니다. data.error가 있는 실패 응답은 0입니다. | Points charged for this call. 0 for failure responses that contain data.error. |
| `api.ms` | integer | 요청을 받아 응답을 만들기까지 걸린 시간(밀리초)입니다. 네트워크 왕복 시간은 뺍니다. | Time (milliseconds) taken from receiving the request to building the response. Network round-trip time is excluded. |
| `api.pl_id` | integer | 포인트 차감 기록 번호입니다. 차감이 있었던 호출에만 값이 있으며 과금 문의 때 사용합니다. | Point charge record number. Present only for calls that were charged; use it for billing inquiries. |

**오류 응답(요금 차감 없음) / Error responses (not charged)**

| HTTP | `error.code` | 메시지 Message |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 424 | - | 검색에 실패했습니다. |


