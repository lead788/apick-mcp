# 자동차세 계산 (Korean vehicle tax calculator)

**배기량과 차령으로 자동차세를 계산하는 API.**

**Calculate Korean annual vehicle tax from engine displacement and vehicle age.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 자동차세 계산 | `vehicle_tax_calc` | Calculate the annual Korean automobile tax from vehicle type, displacement, age and business use. 승용·승합·화물·특수·3륜 이하의 연간 자동차세와 지방교육세를 계산합니다. 전기·수소 승용은 배기량 없이 정액(비영업 10만원), 영업용은 차령 경감·지방교육세가 없습니다. 연납 공제·감면은 계산하지 않습니다. |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 자동차세 계산 / Vehicle tax calculation

- **하는 일 / Purpose**: 자동차세 계산 / Vehicle tax calculation. REST `POST /rest/vehicle_tax_calc`, 20P / 20 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `vehicle_type` | string | 선택 / Optional | 차종입니다. `승용`(기본)·`승합`·`화물`·`특수`·`3륜이하` 중 하나입니다. 예: `승용` | Vehicle type. One of `승용` (default), `승합`, `화물`, `특수`, `3륜이하`. Example: `승용` |
| `cc` | integer | 조건부 / Conditional | 승용 배기량(cc)입니다. 50~10000 사이 정수이며 `vehicle_type`이 승용일 때 필요합니다. 전기·수소차는 생략하고 `fuel`을 보냅니다. 쉼표와 공백은 지우고 읽습니다(예: `1,998`). 소수점·음수·단위 글자(`cc`)가 있으면 실패합니다. | Passenger car engine displacement (cc). An integer between 50 and 10000; required when `vehicle_type` is passenger car. For electric/hydrogen vehicles, omit it and send `fuel`. Commas and spaces are removed when reading (e.g., `1,998`). Decimals, negatives, or unit text (`cc`) cause a failure. |
| `fuel` | string | 선택 / Optional | 연료입니다. `전기`·`수소`이면 배기량 없이 정액으로 계산합니다. 예: `전기` | Fuel. For `전기` or `수소`, the amount is calculated as a flat rate without displacement. Example: `전기` |
| `car_age_years` | integer | 선택 / Optional | 차령(년)입니다. 0~40 사이 정수이며 생략하면 0으로 계산합니다. 비영업용 승용만 경감합니다. 예: `5` | Vehicle age (years). An integer between 0 and 40; calculated as 0 if omitted. Only non-commercial passenger cars receive a reduction. Example: `5` |
| `business_use` | boolean | 선택 / Optional | 영업용이면 `true`입니다. 생략하면 비영업용입니다. 영업용 승용은 cc당 18·19·24원이고 차령 경감·지방교육세가 없습니다. | `true` for commercial use. Non-commercial if omitted. Commercial passenger cars are 18, 19, and 24 won per cc, with no vehicle-age reduction or local education tax. |
| `bus_type` | string | 조건부 / Conditional | 승합 구분입니다. `고속버스`·`대형전세버스`·`소형전세버스`·`대형일반버스`·`소형일반버스` 중 하나이며 `vehicle_type`이 승합일 때 필요합니다. | Bus category. One of `고속버스`, `대형전세버스`, `소형전세버스`, `대형일반버스`, `소형일반버스`; required when `vehicle_type` is bus. |
| `load_kg` | integer | 조건부 / Conditional | 화물 적재정량(kg)입니다. `vehicle_type`이 화물일 때 필요합니다. 10,000kg 초과분은 10,000kg마다 영업용 1만원·비영업용 3만원을 더합니다. 예: `5000` | Cargo load capacity (kg). Required when `vehicle_type` is truck. For the portion over 10,000kg, add 10,000 won (commercial) or 30,000 won (non-commercial) per 10,000kg. Example: `5000` |
| `special_size` | string | 조건부 / Conditional | 특수차 구분입니다. `small`·`large` 또는 `소형`·`대형`이며 `vehicle_type`이 특수일 때 필요합니다. | Special vehicle category. `small`, `large` or `소형`, `대형`; required when `vehicle_type` is special. |
| `year` | integer | 선택 / Optional | 과세연도입니다. 2011년부터 올해까지의 정수이며 생략하면 올해입니다. 예: `2026` | Tax year. An integer from 2011 through this year; defaults to this year if omitted. Example: `2026` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": {
      "year": 2026,
      "vehicle_type": "승용",
      "business_use": false,
      "cc": 1998,
      "cc_rate": 200,
      "car_age_years": 5,
      "discount_rate": 15,
      "vehicle_tax": 339660,
      "local_education_tax": 101898,
      "total": 441558
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 12,
    "pl_id": 1234567
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result.year` | integer | 과세연도입니다. year를 생략했으면 올해입니다. | Tax year. The current year if year was omitted. |
| `data.result.vehicle_type` | string | 계산에 쓴 차종(승용·승합·화물·특수·3륜이하)입니다. | Vehicle type used in the calculation (승용·승합·화물·특수·3륜이하). |
| `data.result.business_use` | boolean | 영업용으로 계산했는지 여부입니다. | Whether the calculation was for commercial use. |
| `data.result.cc` | integer | 입력한 승용 배기량입니다. 전기·수소 승용과 승용 외 차종은 null입니다. | Passenger-car displacement you entered. null for electric/hydrogen passenger cars and non-passenger types. |
| `data.result.cc_rate` | integer | 적용한 1cc당 세액(원)입니다. 승용이 아니거나 전기·수소 승용이면 null입니다. | Tax rate per cc applied (KRW). null if not a passenger car or if an electric/hydrogen passenger car. |
| `data.result.car_age_years` | integer | 계산에 쓴 차령(년)입니다. | Vehicle age (years) used in the calculation. |
| `data.result.discount_rate` | integer | 차령 경감률(%)입니다. 비영업용 승용이 아니면 0입니다. | Vehicle age reduction rate (%). 0 unless it is a non-commercial passenger car. |
| `data.result.vehicle_tax` | integer | 경감을 반영한 자동차세(원)입니다. | Vehicle tax (KRW) after reduction. |
| `data.result.local_education_tax` | integer | 지방교육세(원)입니다. | Local education tax (KRW). |
| `data.result.total` | integer | 자동차세와 지방교육세의 합계(원)입니다. | Sum of vehicle tax and local education tax (KRW). |
| `data.success` | integer | 과금 여부입니다. 성공하면 1, 실패하면 0입니다. | Whether the call was billed. 1 on success, 0 on failure. |
| `api.cost` | integer | 차감된 포인트입니다. 실패하면 0입니다. | Points charged. 0 on failure. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |
| `api.pl_id` | integer | 결제 기록 번호입니다. 문의할 때 함께 알려 주세요. | Payment record number. Provide it when making inquiries. |


