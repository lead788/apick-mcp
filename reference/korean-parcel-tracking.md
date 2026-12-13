# 택배 배송조회 (Korean parcel tracking)

**택배사와 운송장번호로 배송 상태를 조회하는 API.**

**Track Korean parcels by carrier and tracking number.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 택배 배송조회 | `parcel_tracking` | Track a Korean parcel in real time by carrier code and tracking number. 택배사 코드와 운송장번호를 지정해 실시간 배송현황을 조회합니다. carrier 코드 예: cj(CJ대한통운), hanjin(한진택배), lotte(롯데택배), logen(로젠택배), epost-domestic(우체국택배) 등 — 전체 목록은 /rest/parcel_ |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 택배 배송조회 / Parcel tracking lookup

- **하는 일 / Purpose**: 택배 배송조회 / Parcel tracking lookup. REST `POST /rest/parcel_tracking`, 10P / 10 P.
- **필수 입력 / Required input**: `carrier`, `trackingNumber`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `carrier` | string | 필수 / Required | 택배사 코드입니다. 예: `cj`, `hanjin`, `lotte`, `logen`, `epost-domestic`. 전체 코드는 위 상태 표 또는 `/rest/parcel_tracking_carriers`의 `code`를 쓰세요. 대소문자는 구분하지 않습니다. | Courier code. Example: `cj`, `hanjin`, `lotte`, `logen`, `epost-domestic`. For the full list of codes, use the status table above or the `code` from `/rest/parcel_tracking_carriers`. Case-insensitive. |
| `trackingNumber` | string | 필수 / Required | 운송장번호입니다. 영문·숫자·하이픈만 40자 이하로 보냅니다. 하이픈은 자동으로 지우며, 중간에 공백이 있으면 형식 오류입니다. | Tracking number. Send letters, digits, and hyphens only, up to 40 characters. Hyphens are removed automatically; spaces in the middle cause a format error. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "carrier": {
      "code": "cj",
      "name": "CJ대한통운"
    },
    "trackingNumber": "123456789012",
    "status": "DELIVERED",
    "carrierStatus": "배달완료",
    "queriedAt": "2026-08-02T15:00:00.000Z",
    "lastEvent": {
      "time": "2026-08-02T14:00:00+09:00",
      "location": "서울",
      "status": "DELIVERED",
      "carrierStatus": "배달완료",
      "description": "배달완료"
    },
    "events": [
      {
        "time": "2026-08-01T09:00:00+09:00",
        "location": "서울",
        "status": "PICKED_UP",
        "carrierStatus": "집화완료",
        "description": "집화완료"
      },
      {
        "time": "2026-08-02T14:00:00+09:00",
        "location": "서울",
        "status": "DELIVERED",
        "carrierStatus": "배달완료",
        "description": "배달완료"
      }
    ],
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 10,
    "ms": 1820,
    "pl_id": 1595644
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `updatedAt` | string | 가장 최근 상태 반영 시각 | Time of the most recent status update |
| `summary` | object | 전체·정상·점검중 택배사 수 | Number of carriers: total, normal, under maintenance |
| `activeCarriers` | array | 현재 정상조회 가능한 택배사 목록 | List of carriers currently available for normal lookup |
| `maintenanceCarriers` | array | 점검중이거나 상태 확인 중인 택배사 목록 | List of carriers under maintenance or being checked |
| `carriers[].status` | string | ACTIVE, MAINTENANCE, CHECKING, UNAVAILABLE | ACTIVE, MAINTENANCE, CHECKING, UNAVAILABLE |
| `carriers[].available` | boolean | 현재 정상조회 가능 여부 | Whether normal lookup is currently available |
| `carriers[].checkedAt` | string | 해당 택배사의 최근 상태 반영 시각 | Time of the carrier's most recent status update |
| `data.carrier` | object | 조회한 택배사 {code, name}입니다. 자동조회에서는 판별된 택배사입니다. | Queried carrier {code, name}. For automatic lookup, the identified carrier. |
| `data.trackingNumber` | string | 하이픈을 빼고 대문자로 맞춘 운송장번호입니다. | Tracking number with hyphens removed and uppercased. |
| `data.status` | string | 표준 배송상태입니다. 아래 "배송상태(status) 값" 표를 보세요. | Standard delivery status. See the "Delivery status (status) values" table below. |
| `data.carrierStatus` | string | 택배사가 표시한 상태 문구 그대로입니다. 예: 배달완료. | Status text as displayed by the carrier. Example: 배달완료. |
| `data.queriedAt` | string | 조회 시각(ISO 8601)입니다. | Lookup time (ISO 8601). |
| `data.lastEvent` | object | 가장 최근 배송 이력입니다. 이력이 없으면 null입니다. 항목 구조는 events[]와 같습니다. | Most recent delivery event. null if there is no history. Item structure is the same as events[]. |
| `data.events[]` | array | 배송 이력입니다. 오래된 순에서 최신 순으로 정렬됩니다. | Delivery history, sorted from oldest to newest. |
| `data.events[].time` | string | 처리 시각(ISO 8601)입니다. | Processing time (ISO 8601). |
| `data.events[].location` | string | 처리 장소입니다. | Processing location. |
| `data.events[].status` | string | 그 시점의 표준 배송상태입니다. | Standard delivery status at that point. |
| `data.events[].carrierStatus` | string | 택배사 상태 문구입니다. | Carrier status text. |
| `data.events[].description` | string | 이력 설명입니다. | History description. |
| `data.requestedCarrier` | object | 요청한 택배사가 다른 택배사에 배송을 맡긴 경우에만 옵니다. 요청한 택배사 {code, name}입니다. | Returned only when the requested carrier handed delivery off to another carrier. The requested carrier {code, name}. |
| `data.actualCarrier` | object | 위 경우 실제로 배송하는 택배사입니다. | In that case, the carrier that actually delivers. |
| `data.success` | integer | 1이면 조회 성공(과금)입니다. | 1 means the lookup succeeded (charged). |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |


