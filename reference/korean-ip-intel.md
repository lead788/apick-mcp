# IP 평판·위험도 조회 (IP reputation and risk lookup)

**IP 주소의 평판과 위험 신호를 통합 조회하는 API.**

**Unified IP address reputation and risk signal lookup.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| IP 평판 통합 조회 | `ip_intel` | Summarize IP reputation: country, ISP, ASN, and Tor/VPN/proxy/hosting signals. IP 하나로 국가·ISP·ASN 과 Tor·VPN·프록시·호스팅 사용 여부를 판정합니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### IP 평판 통합 조회 / Combined IP reputation lookup

- **하는 일 / Purpose**: IP 평판 통합 조회 / Combined IP reputation lookup. REST `POST /rest/ip_intel`, 50P / 50 P.
- **필수 입력 / Required input**: `ip`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `ip` | string | 필수 / Required | 조회할 IP 주소입니다. IPv4·IPv6 모두 받습니다. 예: `8.8.8.8`, `2001:4860:4860::8888`. `address`라는 이름으로 보내도 됩니다. | IP address to look up. Both IPv4 and IPv6 are accepted. Example: `8.8.8.8`, `2001:4860:4860::8888`. It may also be sent under the name `address`. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "ip": "8.8.4.4",
    "type": "ipv4",
    "country": {
      "code": "US",
      "name": "United States"
    },
    "region": "",
    "city": "",
    "postal": "",
    "location": {
      "lat": 37.751,
      "lng": -97.822,
      "accuracy_radius_km": 1000,
      "timezone": "America/Chicago"
    },
    "asn": {
      "number": 15169,
      "org": "Google LLC",
      "type": "unknown"
    },
    "isp": "Google",
    "privacy": {
      "is_tor": false,
      "is_vpn": false,
      "is_proxy": false,
      "is_hosting": false,
      "is_relay": false
    },
    "confidence": 80,
    "basis": [
      "traits_clean"
    ],
    "sources": {
      "geo": "maxmind",
      "maxmind": "insights",
      "privacy": "maxmind_insights",
      "tor_list": "fresh",
      "tor_list_fetched_at": "2026-12-03T09:00:00.000Z"
    },
    "checked_at": "2026-12-03T10:00:00.000Z",
    "cached": false,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 50,
    "ms": 96
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.ip` | string | 조회한 IP입니다. | IP queried. |
| `data.type` | string | ipv4 또는 ipv6입니다. | ipv4 or ipv6. |
| `data.country` | object | 국가입니다. code(ISO 2자리)와 name을 줍니다. 자료에 없는 IP면 비어 있을 수 있습니다. | Country. Gives code (ISO 2-letter) and name. May be empty for IPs not in the data. |
| `data.location` | object | lat·lng·accuracy_radius_km·timezone입니다. 반경이 클수록 위치를 좁히기 어렵습니다. | lat, lng, accuracy_radius_km, and timezone. The larger the radius, the harder it is to narrow down the location. |
| `data.asn` | object | number·org·type입니다. type은 isp·mobile·hosting·vpn·unknown 중 하나입니다. | number, org, and type. type is one of isp, mobile, hosting, vpn, and unknown. |
| `data.isp` | string | 인터넷 사업자 이름입니다. | Internet service provider name. |
| `data.privacy` | object | is_tor·is_vpn·is_proxy·is_hosting·is_relay 불리언입니다. | Booleans is_tor, is_vpn, is_proxy, is_hosting, and is_relay. |
| `data.confidence` | integer | 판정 근거의 강도(0~100)입니다. 위험도가 아니라 "얼마나 확실한가"입니다. | Strength of the evidence behind the verdict (0 to 100). It is not a risk level but "how certain it is". |
| `data.basis` | array | 근거 목록입니다. tor_exit_list·traits_vpn·traits_proxy·hosting_network·traits_clean 등입니다. | List of evidence. Such as tor_exit_list, traits_vpn, traits_proxy, hosting_network, and traits_clean. |
| `data.sources` | object | 판정에 쓴 자료의 상태를 알려 줍니다. tor_list는 fresh·stale·missing 중 하나이고, tor_list_fetched_at은 Tor 출구 목록을 마지막으로 받은 시각(ISO 8601)입니다. 목록이 없으면 null입니다. | Reports the status of the data used for the verdict. tor_list is one of fresh, stale, and missing, and tor_list_fetched_at is the time the Tor exit list was last fetched (ISO 8601). null if there is no list. |
| `data.checked_at` | string | 조회 시각(ISO 8601)입니다. | Lookup time (ISO 8601). |
| `data.cached` | boolean | 3일 캐시에서 돌려줬으면 true입니다. | true if the response was served from the 3-day cache. |
| `data.success` | integer | 1이면 정상 처리되어 과금된 응답입니다. | 1 means a normally processed, charged response. |
| `data.error` | string | 실패 사유입니다. 이 필드가 있으면 요금 차감 없음. | Failure reason. If this field is present, no charge. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |


