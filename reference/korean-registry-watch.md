# 부동산·법인 등기 변동 감시 알림 (Korean real estate and corporate registry change monitoring)

**부동산 고유번호나 법인 번호를 등록해 두면 등기 변동을 자동으로 확인하고 알려 주는 API.**

**Register a property or company and get notified when its registry record changes.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 감시 대상 등록(부동산 또는 법인) | (REST 전용 / REST only) | - |
| 감시 대상 1건 상태·변동 확인 | (REST 전용 / REST only) | - |
| 변동이 감지된 대상 내역 조회 | (REST 전용 / REST only) | - |
| 내 감시 대상 전체 목록 | (REST 전용 / REST only) | - |
| 알림 끄기(감시 알림 설정 변경) | (REST 전용 / REST only) | - |
| 감시 종료(종료한 대상은 다시 시작 불가) | (REST 전용 / REST only) | - |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 감시 대상 등록(부동산 또는 법인) / Register watch target (property or corporation)

- **하는 일 / Purpose**: 감시 대상 등록(부동산 또는 법인) / Register watch target (property or corporation). REST `POST /rest/registry_watch`, 등록 50P + 60P × 감시 일수(등록 시 전액) / 등록 50P + 60P × 감시 일수(등록 시 전액).
- **필수 입력 / Required input**: `target_type`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_watch/status \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"target_id":"sample-target_id"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `target_type` | string | 필수 / Required | realestate(부동산) 또는 corporation(법인) | realestate (real estate) or corporation (corporation) |
| `duration_days` | number | 선택 / Optional | 감시 일수(기본 30, 최소 2) | Monitoring days (default 30, minimum 2) |
| `lot_no` | string | 선택 / Optional | 등기사항증명서에 적힌 부동산 고유번호 14자리(부동산일 때 필수). 필지번호는 쓸 수 없음 | 14-digit property number printed on the registry certificate (required for real estate). Parcel numbers are not accepted |
| `owner_name` | string | 선택 / Optional | 소유자 성명(부동산일 때 필수) | Owner name (required for real estate) |
| `login_id` | string | 선택 / Optional | 본인의 등기소 회원 아이디(부동산일 때 필수) | Your own registry office member ID (required for real estate) |
| `login_pw` | string | 선택 / Optional | 등기소 회원 비밀번호(부동산일 때 필수). 감시하는 동안만 암호화해 보관 | Registry office member password (required for real estate). Stored encrypted only while the watch is active |
| `corp_biz_no` | string | 선택 / Optional | 법인 사업자등록번호 10자리(법인일 때 둘 중 하나 필수) | Corporate business registration number, 10 digits (one of the two required for corporations) |
| `corp_reg_no` | string | 선택 / Optional | 법인등록번호 13자리(법인일 때 둘 중 하나 필수) | Corporate registration number, 13 digits (one of the two required for corporations) |
| `notify_channel` | string | 선택 / Optional | 알림 채널(등록 후 변경 불가, 끄기만 가능) | Notification channel (cannot be changed after registration; can only be turned off) |
| `idempotency_key` | string | 선택 / Optional | 같은 요청의 중복 등록을 막는 키 | Key that prevents duplicate registration of the same request |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
{ "data": { "target_id": "…", "status": "monitoring", "duration_days": 30, "created": true, "total_price": 1850, "charged": 1850 }, "api": { "success": true } }
```

### 감시 대상 1건 상태·변동 확인 / Check status and changes of one watch target

- **하는 일 / Purpose**: 감시 대상 1건 상태·변동 확인 / Check status and changes of one watch target. REST `POST /rest/registry_watch/status`, 무료 / 무료.
- **필수 입력 / Required input**: `target_id`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_watch/changed \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"target_id":"sample-target_id"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `target_id` | string | 필수 / Required | 등록 응답의 target_id 입니다. | target_id from the registration response. |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
{ "data": { "target_id": "…", "status": "monitoring", "changed": false }, "api": { "success": true } }
```

### 변동이 감지된 대상 내역 조회 / Lookup of targets with detected changes

- **하는 일 / Purpose**: 변동이 감지된 대상 내역 조회 / Lookup of targets with detected changes. REST `POST /rest/registry_watch/changed`, 무료 / 무료.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_watch/list \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `target_id` | string | 선택 / Optional | 특정 대상만 볼 때 지정 | Specify to view only a particular target |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
{ "data": { "targets": [] }, "api": { "success": true } }
```

### 내 감시 대상 전체 목록 / List of all my watch targets

- **하는 일 / Purpose**: 내 감시 대상 전체 목록 / List of all my watch targets. REST `POST /rest/registry_watch/list`, 무료 / 무료.
- **필수 입력 / Required input**: -.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_watch/notify \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"target_id":"sample-target_id","notify_channel":"sample-notify_channel"}'
```

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
{ "data": { "targets": [ { "target_id": "…", "target_type": "realestate", "status": "monitoring" } ] }, "api": { "success": true } }
```

### 알림 끄기(감시 알림 설정 변경) / Turn off alerts (change watch alert settings)

- **하는 일 / Purpose**: 알림 끄기(감시 알림 설정 변경) / Turn off alerts (change watch alert settings). REST `POST /rest/registry_watch/notify`, 무료 / 무료.
- **필수 입력 / Required input**: `target_id`, `notify_channel`.

**REST 호출 예 / REST example**

```bash
curl -X POST https://apick.app/rest/registry_watch/terminate \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"target_id":"sample-target_id"}'
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `target_id` | string | 필수 / Required | 등록 응답의 target_id 입니다. | target_id from the registration response. |
| `notify_channel` | string | 필수 / Required | 알림 채널(끄기는 N) | Notification channel (N to turn off) |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
{ "data": { "target_id": "…", "notify_channel": "N" }, "api": { "success": true } }
```

### 감시 종료(종료한 대상은 다시 시작 불가) / End watching (ended targets cannot restart)

- **하는 일 / Purpose**: 감시 종료(종료한 대상은 다시 시작 불가) / End watching (ended targets cannot restart). REST `POST /rest/registry_watch/terminate`, 무료 / 무료.
- **필수 입력 / Required input**: `target_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `target_id` | string | 필수 / Required | 등록 응답의 target_id 입니다. | target_id from the registration response. |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
{ "data": { "target_id": "…", "status": "terminated" }, "api": { "success": true } }
```


