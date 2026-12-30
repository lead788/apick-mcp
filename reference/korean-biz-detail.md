# 사업자 상세정보 조회 (Korean business detail lookup)

**사업자등록번호로 사업자 상태·상세 정보를 조회하는 API.**

**Look up Korean business registration status and details by business number.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 사업자 상세정보 조회 | `biz_detail` | Look up general status information of a Korean business by its 10-digit business registration number. 사업자등록번호로 해당 사업자의 일반 현황 정보(대표자, 주소, 직원수, 설립일, 업종, 업태, 종목, 연락처, 사업자상태, 과세유형 등)를 조회합니다. 법인은 financial_info=Y 로 기업재무정보(요약재 |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 사업자 상세정보 조회 / Business detail lookup

- **하는 일 / Purpose**: 사업자 상세정보 조회 / Business detail lookup. REST `POST /rest/biz_detail`, 60P / 60 P.
- **필수 입력 / Required input**: `biz_no`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `biz_no` | string | 필수 / Required | 사업자등록번호 숫자 10자리입니다. 하이픈 없이 보냅니다. 예: `1234567890`. | 10-digit business registration number. Send without hyphens. Example: `1234567890`. |
| `financial_info` | string | 선택 / Optional | `Y`이면 법인의 기업재무정보를 `data.기업재무정보`에 함께 담습니다. 생략하거나 `Y`가 아니면 이 필드가 없습니다. 법인 사업자만 제공되며 추가 요금은 없습니다. | If `Y`, the corporation's financial information is included in `data.기업재무정보`. If omitted or not `Y`, this field is absent. Provided for corporate businesses only, at no extra charge. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "회사명": "주식회사 예시",
    "사업자등록번호": "1234567890",
    "법인등록번호": "******-*******",
    "통신판매업번호": "2024-서울중구-0123",
    "사업자상태": "계속사업자",
    "과세유형": "부가가치세 일반과세자",
    "폐업일": "",
    "대표명": "홍길동",
    "설립일": "2017-06-07",
    "업종": "정보통신업",
    "업태": "시스템 소프트웨어 개발 및 공급업",
    "종목": "정보처리",
    "주요제품": "공동인증서, SSL인증서",
    "주요사업": "소프트웨어 개발 및 공급",
    "산업분류": "응용 소프트웨어 개발 및 공급업",
    "기업소개": "인증 전문 기업입니다.",
    "홈페이지": "https://example.com",
    "신용등급": "AA-",
    "영문기업명": "EXAMPLE CO., LTD.",
    "벤처기업유형": "벤처기업",
    "사업자구분": "법인사업자",
    "기업구분": "중견기업",
    "상장시장": "코스닥",
    "종목코드": "053300",
    "최대주주": "주식회사 예시홀딩스",
    "최대주주지분율": "47.06%",
    "평균연봉": "80,920,000원",
    "최근매출액": "138,465,829,337원",
    "매출기준연도": "2025",
    "자본금": "5,000,000,000원",
    "고용보험 피보험자수": "150",
    "고용보험 성립일": "2000-01-01",
    "조달업체 등록정보": "Y",
    "입찰참여건수": "12",
    "낙찰건수": "3",
    "낙찰률": "25%",
    "최근낙찰일": "2025-11-20",
    "통신판매업 신고일": "2024-01-15",
    "통신판매업 신고기관": "(기관명)",
    "통신판매업 판매방식": "인터넷",
    "전화번호": "02-1234-5678",
    "우편번호": "04524",
    "지번주소": "서울특별시 중구 태평로1가 31",
    "도로명주소": "서울특별시 중구 세종대로 110",
    "등기상호": "주식회사 예시",
    "등기주소": "서울특별시 중구 세종대로 110",
    "등기상태": "살아있는 등기",
    "등기소": "서울중앙지방법원 등기국",
    "위도": "",
    "경도": "",
    "직원수": "12",
    "상세정보확보": "Y",
    "사업자상태코드": "01",
    "과세유형코드": "01",
    "통판_법인등록번호": "******-*******",
    "통판_운영상태": "정상영업",
    "통판_법인명": "주식회사 예시",
    "통판_인허가번호": "2024-서울중구-0123",
    "통판_신고기관": "(기관명)",
    "통판_시도": "서울특별시",
    "통판_소재지주소": "서울특별시 중구 태평로1가 31",
    "통판_도로명주소": "서울특별시 중구 세종대로 110",
    "통판_대표자명": "홍길동",
    "통판_대표자이메일": "user@example.com",
    "통판_신고일자": "2024-01-15",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 206,
    "pl_id": 9734570
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.회사명` | string | 상호입니다. | Business name. |
| `data.사업자등록번호` | string | 사업자등록번호 10자리입니다. | 10-digit business registration number. |
| `data.법인등록번호` | string | 법인등록번호입니다. 개인사업자는 빈 문자열입니다. | Corporate registration number. Empty string for sole proprietorships. |
| `data.통신판매업번호` | string | 통신판매업 신고번호입니다. | Mail-order business report number. |
| `data.사업자상태` | string | 계속사업자, 휴업자, 폐업자 중 하나입니다. 등록되지 않은 번호면 등록되지 않았다는 안내 문구가 옵니다. | One of continuing business, suspended business, or closed business. For an unregistered number, a message saying it is not registered is returned. |
| `data.과세유형` | string | 예: 부가가치세 일반과세자, 부가가치세 간이과세자, 부가가치세 간이과세자(세금계산서 발급사업자), 부가가치세 과세특례자, 부가가치세 면세사업자, 고유번호가 부여된 단체, 수익사업을 영위하지 않는 비영리법인이거나 고유번호가 부여된 단체,국가기관 등. | Example: 부가가치세 일반과세자, 부가가치세 간이과세자, 부가가치세 간이과세자(세금계산서 발급사업자), 부가가치세 과세특례자, 부가가치세 면세사업자, 고유번호가 부여된 단체, 수익사업을 영위하지 않는 비영리법인이거나 고유번호가 부여된 단체,국가기관 등. |
| `data.폐업일` | string | 폐업일입니다. 폐업하지 않았으면 빈 문자열입니다. | Closure date. Empty string if the business has not closed. |
| `data.대표명` | string | 대표자 이름입니다. | Representative's name. |
| `data.설립일` | string | 설립일(개업일)입니다. | Establishment (business start) date. |
| `data.업종` | string | 업종입니다. | Business sector. |
| `data.업태` | string | 업태입니다. | Business type. |
| `data.종목` | string | 종목입니다. | Business item. |
| `data.사업자등록 업종코드` | string | 사업자등록 업종코드입니다. 키 이름에 공백이 있으므로 data["사업자등록 업종코드"]처럼 읽으세요. | Business registration industry code. The key name contains a space, so read it as data["사업자등록 업종코드"]. |
| `data.표준산업분류 업종코드` | string | 표준산업분류 업종코드입니다. | Standard industrial classification code. |
| `data.전화번호` | string | 대표 전화번호입니다. | Main phone number. |
| `data.팩스번호` | string | 팩스번호입니다. | Fax number. |
| `data.직원수` | string | 직원 수입니다. | Number of employees. |
| `data.우편번호` | string | 사업장 우편번호입니다. | Business site postal code. |
| `data.지번주소` | string | 사업장 지번주소입니다. | Business site lot number address. |
| `data.도로명주소` | string | 사업장 도로명주소입니다. | Business site road name address. |
| `data.등기상호` | string | 등기부에 기록된 상호입니다. 법인이면 사업자등록 상호와 다를 수 있습니다. 확인하지 못하면 빈 문자열입니다. | Company name recorded in the registry. For a corporation it may differ from the business registration name. Empty string if it could not be confirmed. |
| `data.등기주소` | string | 등기부에 기록된 본점 주소입니다. 사업장 주소(도로명주소)와 다를 수 있으므로 두 값을 구분해 쓰세요. | Head office address recorded in the registry. It may differ from the business site address (road name address), so use the two values separately. |
| `data.등기상태` | string | 등기기록 상태 표기입니다. 해산·폐쇄 등으로 표시되면 거래·계약 전에 확인이 필요합니다. | Registry record status. If marked as dissolved, closed, etc., verification is needed before transactions or contracts. |
| `data.등기소` | string | 관할 등기소입니다. | Competent registry office. |


