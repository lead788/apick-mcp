# 주소 좌표 변환 (Korean address geocoding)

**한국 주소를 좌표로 변환하는 지오코딩 API.**

**Convert Korean addresses to coordinates.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 주소 좌표 변환 | `location` | Look up the geographic location of a domain or IP address. 도메인 또는 IP의 위치(지리 정보)를 조회합니다. 도메인을 입력하면 해당 도메인의 IP를 찾아 위치를 반환합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 주소 좌표 변환 / Address to coordinates conversion

- **하는 일 / Purpose**: 주소 좌표 변환 / Address to coordinates conversion. REST `POST /rest/location`, 30P / 30 P.
- **필수 입력 / Required input**: `address`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 필수 / Required | 조회할 IPv4 주소 또는 도메인입니다. 예: `168.126.63.1`, `apick.app`. 도메인은 `https://`·경로 없이 호스트 이름만 보냅니다. IPv6는 받지 않습니다. | IPv4 address or domain to look up. Example: `168.126.63.1`, `apick.app`. For domains, send only the host name without `https://` or a path. IPv6 is not accepted. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "geo": {
      "ip": "168.126.63.1",
      "country": "KR",
      "code": "",
      "lat": 37.5665,
      "long": 126.978,
      "net": "Korea Telecom",
      "r1": "서울특별시",
      "r2": "Jung-gu",
      "r3": ""
    },
    "ip": "168.126.63.1",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 517,
    "pl_id": 1595641
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.ip` | string | 실제로 위치를 조회한 IPv4 주소입니다. 도메인을 보냈다면 그 도메인의 IP입니다. | IPv4 address whose location was actually looked up. If a domain was sent, the IP of that domain. |
| `data.geo.ip` | string | data.ip와 같은 값입니다. | Same value as data.ip. |
| `data.geo.country` | string | 국가 코드 2자리(ISO 3166-1)입니다. 예: KR, US, JP. | 2-letter country code (ISO 3166-1). Example: KR, US, JP. |
| `data.geo.r1` | string | 시도입니다. 국내 IP는 한글 이름(예: 서울특별시), 해외 IP는 영문 이름입니다. 알 수 없으면 빈 문자열입니다. | Province/state. For domestic IPs, the Korean name (e.g. 서울특별시); for overseas IPs, the English name. Empty string if unknown. |
| `data.geo.r2` | string | 시군구(도시)의 영문 이름입니다. 예: Jung-gu. 알 수 없으면 빈 문자열입니다. | English name of the city/county/district. Example: Jung-gu. Empty string if unknown. |
| `data.geo.r3` | string | 읍면동입니다. 항상 빈 문자열입니다. | Town/neighborhood. Always an empty string. |
| `data.geo.code` | string | 행정구역 코드입니다. 항상 빈 문자열입니다. | Administrative district code. Always an empty string. |
| `data.geo.lat` | number | 추정 위도입니다. 알 수 없으면 null입니다. | Estimated latitude. null if unknown. |
| `data.geo.long` | number | 추정 경도입니다. 알 수 없으면 null입니다. | Estimated longitude. null if unknown. |
| `data.geo.net` | string | 통신사(ISP) 또는 IP를 쓰는 조직 이름입니다. 알 수 없으면 빈 문자열입니다. | Name of the carrier (ISP) or organization using the IP. Empty string if unknown. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.pl_id` | integer | 결제 기록 번호입니다. | Payment record number. |


