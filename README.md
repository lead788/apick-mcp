# APICK MCP — 1051 Korean Data, AI, Image & Video Tools

<!-- hero-image:start -->
[![apick-mcp — 에이픽 API](https://raw.githubusercontent.com/lead788/apick-mcp/main/assets/hero.png)](https://apick.app/?utm_source=github&utm_medium=readme&utm_campaign=apick-mcp)
<!-- hero-image:end -->

자동차등록원부 등본은 REST 결과(`/rest/get_vehicle_register_doc`)에서 원본 PDF와 `문서내용`을 제공합니다. 결과에는 차량 제원(배기량·연료·치수·타이어·휠 등)이 `제원`으로 항상 함께 담기며 추가 요금이 없습니다. 전용 MCP 도구는 없습니다. The result always includes the vehicle specifications as `제원` at no extra charge. For the vehicle register PDF and structured text, use the REST API or the `apick-api` SDK.

>

**Korean business registry, ID verification, OCR, parcel tracking, file conversion, web intelligence and LLM — as MCP tools for any AI agent.**

**대한민국 사업자조회 · 신분증 진위확인 · OCR · 택배 배송조회 · 파일변환 · 웹조회 · LLM을 MCP Tool로.**

[![npm](https://img.shields.io/npm/v/apick-mcp?color=%230a7cff&label=npm%20apick-mcp)](https://www.npmjs.com/package/apick-mcp)
[![npm downloads](https://img.shields.io/npm/dm/apick-mcp?color=%230a7cff)](https://www.npmjs.com/package/apick-mcp)
[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-app.apick-black)](https://registry.modelcontextprotocol.io/v0/servers?search=app.apick)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![HOL Guard](https://img.shields.io/endpoint?url=https%3A%2F%2Fhol.org%2Fapi%2Fregistry%2Fbadges%2Fplugin%3Fslug%3Dapp.apick%252Fall%26metric%3Drelease)](https://hol.org/registry/plugins/app.apick%2Fall?utm_source=hol_marketplace&utm_medium=plugins_badge&utm_campaign=plugins&utm_content=app.apick%2Fall&ref=plugin-author-c4979a97)

### **[apick.app](https://apick.app)** — Official site 공식 사이트
**[Integration guide 연동 가이드](https://apick.app/dev_guide/mcp)** · **[Full tool catalog 전체 Tool 목록](TOOLS.md)** · **[API list API 목록](https://apick.app/api_list)**

</div>

---

## What is this? / 이게 뭔가요?

**EN** — APICK is a Korean data and AI API platform. This MCP server exposes **1051 tools** for Korean business data, identity verification, OCR, parcel tracking, image and video generation, file conversion, web intelligence, and LLM calls.

**KO** — 에이픽(APICK)은 대한민국 데이터·AI API 플랫폼입니다. 이 MCP 서버는 **Tool 1051개**로 사업자 조회, 신분증 진위확인, 택배 배송조회, OCR, 이미지·영상 생성, 파일 변환, 웹 검색과 LLM 호출을 **인증키 하나로** 제공합니다.

**The server is hosted by APICK. Nothing to install, build, or keep running.**
**서버는 에이픽이 운영합니다. 설치할 것도, 띄워둘 것도 없습니다.**

```
https://apick.app/mcp/all
```

---

## Developer kits / 개발 업무별 필수 도구

**EN** — Building an ERP, intranet, CRM, HR system or online shop? Connect one focused kit instead of the whole catalog. Each kit ships an MCP server with built-in agent instructions, an `AGENTS.md`, an Agent Skill and Node/Python integration code that runs against free test endpoints.

**KO** — ERP·사내 인트라넷·CRM·HR·쇼핑몰을 만들 때는 전체 대신 묶음 하나만 연결하세요. MCP 서버에 에이전트 지시문이 함께 실리고, `AGENTS.md`·스킬·Node·Python 연동 코드가 한 세트입니다. 예제는 무료 테스트 경로로 먼저 실행됩니다.

| 만들 것 | MCP 서버 | 도구 수 | 지시문·스킬·연동 코드 |
| --- | --- | --- | --- |
| **ERP** — ERP·ERP개발·거래처관리 | `https://apick.app/mcp/erp-toolkit` | 27 | [solutions/erp-toolkit](https://github.com/lead788/apick-mcp-servers/tree/main/solutions/erp-toolkit) |
| **Intranet** — 인트라넷·그룹웨어·전자결재 | `https://apick.app/mcp/intranet-toolkit` | 33 | [solutions/intranet-toolkit](https://github.com/lead788/apick-mcp-servers/tree/main/solutions/intranet-toolkit) |
| **CRM** — CRM·영업관리·리드 | `https://apick.app/mcp/crm-toolkit` | 18 | [solutions/crm-toolkit](https://github.com/lead788/apick-mcp-servers/tree/main/solutions/crm-toolkit) |
| **HR** — HR·인사관리·입사서류 | `https://apick.app/mcp/hr-toolkit` | 16 | [solutions/hr-toolkit](https://github.com/lead788/apick-mcp-servers/tree/main/solutions/hr-toolkit) |
| **Commerce** — 쇼핑몰·커머스·주문관리 | `https://apick.app/mcp/commerce-toolkit` | 13 | [solutions/commerce-toolkit](https://github.com/lead788/apick-mcp-servers/tree/main/solutions/commerce-toolkit) |

```bash
claude mcp add --transport http apick-erp https://apick.app/mcp/erp-toolkit --header "Authorization: Bearer YOUR_KEY"
```

---

## Quick start / 빠른 시작

### 1. Get an API key / 인증키 발급

Sign up at **[apick.app](https://apick.app)** and copy your license key from the dashboard. New accounts get **1,000 free points**.
**[apick.app](https://apick.app)** 에서 가입하고 대시보드에서 인증키를 복사하세요. 신규 가입 시 **1,000포인트 무료**.

Paid tools run only on points you top up on apick.app. Check your balance with the free `info` tool and top up at https://apick.app/charge before calling a paid tool. Register a card for automatic top-up and APICK charges it when your balance drops below your threshold; you can cancel any time on the same page.
유료 Tool은 apick.app에서 충전한 포인트로만 실행됩니다. 무료 `info` Tool으로 잔여 포인트를 확인하고, 유료 Tool을 부르기 전에 https://apick.app/charge 에서 충전하세요. 카드 자동결제를 등록하면 잔여가 기준 포인트 아래로 내려갈 때 자동 충전되며, 같은 페이지에서 언제든 해제할 수 있습니다.

> `tools/list` works **without** a key — a client can connect and discover all 1051 tools before you sign up. Only `tools/call` validates the key and allowed IP.
> `tools/list`는 **인증 없이** 동작합니다. 가입 전에도 클라이언트가 연결해 1051개 Tool을 확인할 수 있고, 키와 허용 IP는 `tools/call`부터 검증합니다.

Leave the allowed-IP list blank for unrestricted access. To restrict access, register the public IPv4 address seen by APICK as an exact address or CIDR such as `/32`. Changes apply immediately with no separate synchronization.
마이페이지의 허용 IP가 공란이면 제한 없이 사용할 수 있습니다. 제한하려면 APICK에 도착하는 공인 IPv4를 단일 주소 또는 CIDR(`/32` 등)로 등록하세요. 저장 즉시 반영되며 별도 동기화는 필요하지 않습니다.

### 2. Connect / 연결

<table>
<tr><th>Client</th><th>How / 방법</th></tr>
<tr><td><b>Claude Code</b></td><td>

```bash
claude mcp add --transport http apick https://apick.app/mcp/all --header "Authorization: Bearer YOUR_KEY"
```
Restart Claude Code so the tools load. 툴이 로드되도록 재시작하세요.
</td></tr>
<tr><td><b>Claude Desktop</b><br><code>claude_desktop_config.json</code></td><td>

```json
{
  "mcpServers": {
    "apick": {
      "type": "http",
      "url": "https://apick.app/mcp/all",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```
</td></tr>
<tr><td><b>Cursor</b><br><code>~/.cursor/mcp.json</code></td><td>

```json
{
  "mcpServers": {
    "apick": {
      "url": "https://apick.app/mcp/all",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```
</td></tr>
<tr><td><b>Windsurf</b><br><code>~/.codeium/windsurf/mcp_config.json</code></td><td>

```json
{
  "mcpServers": {
    "apick": {
      "serverUrl": "https://apick.app/mcp/all",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```
</td></tr>
<tr><td><b>VS Code</b><br><code>.vscode/mcp.json</code></td><td>

```json
{
  "servers": {
    "apick": {
      "type": "http",
      "url": "https://apick.app/mcp/all",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```
</td></tr>
<tr><td><b>Cline</b> / any client without<br>remote MCP support<br>원격 MCP 미지원 클라이언트</td><td>

```json
{
  "mcpServers": {
    "apick": {
      "command": "npx",
      "args": ["-y", "apick-mcp", "--server", "all"],
      "env": { "APICK_API_KEY": "YOUR_KEY" }
    }
  }
}
```
Zero-dependency stdio bridge, Node 18+. 의존성 0개 stdio 브릿지.
</td></tr>
</table>

**Tool wait time / 도구 대기 시간** — Most tools finish within two minutes, but some (speech-to-text, long chats, image generation, registry document issuance) take several minutes. If your client's MCP tool timeout is short, the call is cut off before the result arrives. Set it to at least 120 seconds, or 660 seconds (11 minutes) if you use those tools. In Claude Code, add `"timeout": 660000` (milliseconds) to the server entry or set `MCP_TOOL_TIMEOUT=660000`. For other clients, see their MCP settings. Do not resend the same request while waiting; raise the timeout and retry once.

대부분의 Tool은 2분 안에 끝나지만 음성 받아쓰기·긴 대화·그림 생성·등기 발급처럼 몇 분이 걸리는 Tool도 있습니다. 클라이언트의 MCP 도구 대기 시간이 짧으면 결과가 오기 전에 호출이 끊기므로 최소 120초, 이런 Tool을 쓴다면 660초(11분) 이상으로 두세요. Claude Code는 서버 설정 항목에 `"timeout": 660000`(밀리초)을 넣거나 `MCP_TOOL_TIMEOUT=660000`으로 늘립니다. 다른 도구는 각 도구의 MCP 설정 안내를 확인하세요. 기다리는 동안 같은 요청을 거듭 보내지 말고, 대기 시간을 늘린 뒤 한 번만 다시 보내세요.

### 3. Ask / 물어보기

```
사업자번호 439-87-00761 정상 사업자인지 확인하고 회사 정보 정리해줘
Check whether Korean business number 439-87-00761 is active and summarize the company
```

The agent picks `biz_detail`, calls it, and reads back the result.
AI가 알맞은 Tool(`biz_detail`)을 골라 호출하고 결과를 정리해 줍니다.

---

## Servers / 서버 목록

Connect to `all` for everything, or to one server to keep the tool list short and the agent's choices focused.
전부 쓰려면 `all`, 특정 분야만 쓰려면 해당 서버에 연결하면 Tool 목록이 짧아져 AI가 더 정확히 고릅니다.

| Server 서버 | Endpoint | Tools | Coverage 범위 |
| --- | --- | --- | --- |
| **All 통합** | `https://apick.app/mcp/all` | **1051** | 아래 전부 + `find_tools` |
| [Business 사업자·커머스](TOOLS.md#business) | `https://apick.app/mcp/business` | 826 | 은행 계좌목록·거래내역·통장사본 조회(국민·기업·하나·농협·신한·우리, 본인 동의), 법인카드 카드목록·이용내역·한도 조회(카드사 9곳·은행 발행 법인카드, 본인 동의), 묶음 조회 8종(거래처·입찰·차량·주소·실거래가·증빙·공시), 사업자·법인 조회, 업종·지역·반경·규모·재무 조건 사업자 검색(27종)·영업 리드·상권 분석 패키지, 법원 경매 사진·문서, 택배 배송조회, 부동산 실거래·입찰 분석, 건축물대장 등본·초본·토지대장 발급, 등기부 AI 권리분석·변동 모니터링, 차량 이력·리콜·하이패스 미납·자동차세, 간편인증 데이터 조회·가족관계·주민등록·세무 증빙서류 발급·전자세금계산서, 이메일 위험 일괄 검사, 유효성 검사 |
| [Identity 신분증](TOOLS.md#identity) | `https://apick.app/mcp/identity` | 16 | 주민등록증·운전면허증·여권·외국인등록증 진위확인, 실명확인, 개인정보 마스킹 |
| [Convert 파일변환](TOOLS.md#convert) | `https://apick.app/mcp/convert` | 63 | 한글·워드·엑셀·PPT·PDF·이미지 파일 변환, 문서 Markdown 변환, 서식 문서 작성·묶음·AI 채우기, STT, 비동기 TTS, 워터마크 |
| [Web Data 웹 데이터](https://apick.app/mcp/web-data) | `https://apick.app/mcp/web-data` | 28 | 페이지 Markdown·링크·메타·PDF, 사이트맵·URL 지도, 구조화 추출·변경 감지·가격 추적, 검색·크롤·배치 동기 수집(Jina Reader·Firecrawl 호환) |
| [Web 웹·검색](TOOLS.md#web) | `https://apick.app/mcp/web` | 72 | 도메인·IP·WHOIS, 웹페이지 조회, URL→Markdown 변환, 페이지 캡처·텍스트 좌표, 구글 검색(웹·이미지·뉴스·쇼핑·지도·장소 상세·순위), 쿠팡 상품 |
| [Vision 이미지·영상](TOOLS.md#vision) | `https://apick.app/mcp/vision` | 8 | 얼굴 검출, 얼굴 유사도 비교, 이미지 유사도, 유해이미지 판별, 영상 추출 |
| [OCR 문자인식](TOOLS.md#ocr) | `https://apick.app/mcp/ocr` | 8 | 이미지 텍스트 추출, 신분증 항목 추출, 사업자등록증·신고증·법인 등기부·인감증명서 판독 |
| [AI · LLM](TOOLS.md#ai) | `https://apick.app/mcp/ai` | 35 | LLM 챗·대화 세션 관리, 한글 표기 정규화(TTS 전처리), 텍스트 요약·교정, 이미지 생성·편집·대량 작업, 비동기 영상 생성 |
| [Finance 금융](TOOLS.md#finance) | `https://apick.app/mcp/finance` | 22 | 계좌 예금주 조회, 1원 인증, 환율·금리, 금융지표 16종(서민금융·펀드·공시·주식발행·지배구조·기타공시·퇴직연금·변액보험·금융통계·파생상품통계·관세환율·전세자금대출금리·u-보금자리론·지역별 판매실적·기업 재무제표) |

### Every tool / 전체 Tool

**[→ TOOLS.md](TOOLS.md)** — the current 1051-tool inventory and detailed examples for common tools.
**[→ TOOLS.md](TOOLS.md)** — 현재 1051개 목록과 주요 도구의 파라미터·타입·호출 예시를 정리했습니다.

<details>
<summary><b>Tool names at a glance / Tool 이름 한눈에 보기</b></summary>

**Business** `biz_detail` `venture_biz_info` `ecommerce_registration` `land_rt_price` `req_pccc` `get_pccc` `get_car_flooding` `get_car_scrap` `vehicle_model_info` `vehicle_catalog` `vehicle_parts` `vehicle_part` `vehicle_vin` `vehicle_maintenance_kit` `vehicle_part_fit` `vehicle_emission` `vehicle_recall` `hipass_unpaid` `vehicle_tax_calc` `parcel_tracking` `parcel_tracking_auto` `check_email_valid` `email_risk_batch` `check_phone_valid` `check_spam_number` `holiday_info` `search_juso` `info` `bid_notice` `bid_award` `debarred_company` `dart_disclosure` `dart_company` `dart_financials` `dart_financial_trend` `dart_ownership` `dart_company_report` `corp_finance` `rtms_trade` `rtms_rent` `public_price` `land_info` `bldrgst` `court_auction` `scourt_case` `court_auction_search` `court_auction_changes` `court_auction_address` `court_auction_estimate` `court_auction_stats` `court_auction_market` `court_auction_rights` `court_auction_report` `court_auction_ai` `court_auction_bid_calc` `court_auction_batch` `court_auction_brief` `court_auction_recommend` `court_auction_compare` `court_auction_investment` `court_auction_market_report` `registry_doc_verify` `geocode` `tax_cert_verify` `tax_invoice_third_party_check` `std_price_commercial` `building_std_value` `property_trade_cases` `house_market_value` `geo_standardize` `geo_batch_geocode` `geo_reverse` `geo_address_search` `geo_place_search` `geo_admin_code` `geo_compare_address` `geo_measure` `geo_geojson_analyze` `geo_address_quality` `geo_address_autocomplete` `geo_district_boundary` `geo_neighborhood` `geo_site_score` `geo_address_cleanup` `lease_safety_check` `counterparty_compliance_report` `req_cash_receipt_deduction` `get_cash_receipt_deduction` `req_tax_return_history` `get_tax_return_history` `req_employment` `get_employment` `req_personal_income` `get_personal_income` `req_nps_join_history` `get_nps_join_history` `req_nps_deduction_cert` `get_nps_deduction_cert` `req_nps_career_history` `get_nps_career_history` `req_nps_join_cert` `get_nps_join_cert` `req_nps_career_cert` `get_nps_career_cert` `req_nps_lump_sum_cert` `get_nps_lump_sum_cert` `req_nps_rehabilitation_cert` `get_nps_rehabilitation_cert` `req_nps_pension_tax_cert` `get_nps_pension_tax_cert` `req_nps_pension_payment_cert` `get_nps_pension_payment_cert` `req_nps_member_cert` `get_nps_member_cert` `req_nps_paid_cert` `get_nps_paid_cert` `req_nps_contribution_unpaid_cert` `get_nps_contribution_unpaid_cert` `req_driving_license` `get_driving_license` `req_health_checkup` `get_health_checkup` `req_income_cert_bundle` `get_income_cert_bundle` `req_business_cert_bundle` `get_business_cert_bundle` `req_nps_bundle` `get_nps_bundle` `req_hometax_bundle` `get_hometax_bundle` `req_hometax_biz_bundle` `get_hometax_biz_bundle` `req_efine_bundle` `get_efine_bundle` `req_building_register` `get_building_register` `req_kbcard_biz_statement` `get_kbcard_biz_statement` `req_kbcard_biz_next_payment` `get_kbcard_biz_next_payment` `req_kbcard_biz_overdue` `get_kbcard_biz_overdue` `req_kbcard_biz_monthly_usage` `get_kbcard_biz_monthly_usage` `req_kbcard_biz_slip_history` `get_kbcard_biz_slip_history` `req_hanacard_biz_statement` `get_hanacard_biz_statement` `req_hanacard_biz_next_payment` `get_hanacard_biz_next_payment` `req_hanacard_biz_overdue` `get_hanacard_biz_overdue` `req_hanacard_biz_monthly_usage` `get_hanacard_biz_monthly_usage` `req_hanacard_biz_slip_history` `get_hanacard_biz_slip_history` `req_shinhancard_biz_statement` `get_shinhancard_biz_statement` `req_shinhancard_biz_next_payment` `get_shinhancard_biz_next_payment` `req_shinhancard_biz_overdue` `get_shinhancard_biz_overdue` `req_shinhancard_biz_monthly_usage` `get_shinhancard_biz_monthly_usage` `req_shinhancard_biz_slip_history` `get_shinhancard_biz_slip_history` `req_lottecard_biz_statement` `get_lottecard_biz_statement` `req_lottecard_biz_next_payment` `get_lottecard_biz_next_payment` `req_lottecard_biz_overdue` `get_lottecard_biz_overdue` `req_lottecard_biz_monthly_usage` `get_lottecard_biz_monthly_usage` `req_lottecard_biz_slip_history` `get_lottecard_biz_slip_history` `req_wooricard_biz_statement` `get_wooricard_biz_statement` `req_wooricard_biz_next_payment` `get_wooricard_biz_next_payment` `req_wooricard_biz_overdue` `get_wooricard_biz_overdue` `req_wooricard_biz_monthly_usage` `get_wooricard_biz_monthly_usage` `req_wooricard_biz_slip_history` `get_wooricard_biz_slip_history` `req_nhcard_biz_statement` `get_nhcard_biz_statement` `req_nhcard_biz_next_payment` `get_nhcard_biz_next_payment` `req_nhcard_biz_overdue` `get_nhcard_biz_overdue` `req_nhcard_biz_monthly_usage` `get_nhcard_biz_monthly_usage` `req_nhcard_biz_slip_history` `get_nhcard_biz_slip_history` `req_hanacard_biz_transaction_detail` `get_hanacard_biz_transaction_detail` `req_shinhancard_biz_transaction_detail` `get_shinhancard_biz_transaction_detail` `req_lottecard_biz_transaction_detail` `get_lottecard_biz_transaction_detail` `req_wooricard_biz_transaction_detail` `get_wooricard_biz_transaction_detail` `req_nhcard_biz_transaction_detail` `get_nhcard_biz_transaction_detail` `req_bccard_biz_transaction_detail` `get_bccard_biz_transaction_detail` `req_efine_penalty_points` `get_efine_penalty_points` `req_efine_muin_list` `get_efine_muin_list` `req_family_cert_basic` `get_family_cert_basic` `req_family_cert_family` `get_family_cert_family` `req_family_cert_marriage` `get_family_cert_marriage` `req_family_cert_basic_detail` `get_family_cert_basic_detail` `req_family_cert_family_detail` `get_family_cert_family_detail` `req_family_cert_marriage_detail` `get_family_cert_marriage_detail` `req_family_cert_adoption` `get_family_cert_adoption` `req_family_cert_adoption_detail` `get_family_cert_adoption_detail` `req_family_cert_full_adoption` `get_family_cert_full_adoption` `req_family_cert_full_adoption_detail` `get_family_cert_full_adoption_detail` `req_nhis_payment_certificate` `get_nhis_payment_certificate` `req_efine_license_info` `get_efine_license_info` `req_efine_license_suspension` `get_efine_license_suspension` `req_efine_license_incapacity` `get_efine_license_incapacity` `req_efine_international_license` `get_efine_international_license` `req_efine_fine_unpaid` `get_efine_fine_unpaid` `req_efine_fine_paid` `get_efine_fine_paid` `req_efine_penalty_unpaid` `get_efine_penalty_unpaid` `req_efine_penalty_paid` `get_efine_penalty_paid` `req_efine_violation_check` `get_efine_violation_check` `req_efine_accident_confirm` `get_efine_accident_confirm` `req_cash_receipt_issue` `get_cash_receipt_issue` `req_cash_receipt_cancel` `get_cash_receipt_cancel` `req_cash_receipt_amend` `get_cash_receipt_amend` `req_cash_receipt_list` `get_cash_receipt_list` `req_income_by_payer` `get_income_by_payer` `req_income_data_check` `get_income_data_check` `req_withholding_submit_history` `get_withholding_submit_history` `req_wage_income_statement` `get_wage_income_statement` `req_tax_payment_history` `get_tax_payment_history` `req_local_tax_payment` `get_local_tax_payment` `req_wetax_history` `get_wetax_history` `req_police_penalty` `get_police_penalty` `req_mortgage_loan` `get_mortgage_loan` `req_housing_refund_balance` `get_housing_refund_balance` `req_housing_pension_balance` `get_housing_pension_balance` `req_housing_loan_stage` `get_housing_loan_stage` `req_mortgage_application` `get_mortgage_application` `req_parking_fine_target` `get_parking_fine_target` `req_confirm_verify` `get_confirm_verify` `req_power_bill` `get_power_bill` `req_employment_insurance_burden` `get_employment_insurance_burden` `req_gwangju_water_bill` `get_gwangju_water_bill` `req_tech_cert_verify` `get_tech_cert_verify` `req_social_insurance_workplace` `get_social_insurance_workplace` `req_nhis_premium_status` `get_nhis_premium_status` `req_nhis_premium_arrears_check` `get_nhis_premium_arrears_check` `req_accident_free_7y` `get_accident_free_7y` `req_franchise_sales_total` `get_franchise_sales_total` `req_biz_purchase_total` `get_biz_purchase_total` `req_consumer_usage_total` `get_consumer_usage_total` `req_standard_pay_history` `get_standard_pay_history` `req_passport_status` `get_passport_status` `req_passport_history` `get_passport_history` `req_military_service_cert` `get_military_service_cert` `req_vehicle_register_doc` `get_vehicle_register_doc` `req_vehicle_owner_verify` `get_vehicle_owner_verify` `req_driving_license_valid` `get_driving_license_valid` `req_vehicle_status_check` `get_vehicle_status_check` `req_vehicle_commercial_check` `get_vehicle_commercial_check` `req_vehicle_vin_match` `get_vehicle_vin_match` `req_vehicle_inspection_due` `get_vehicle_inspection_due` `req_vehicle_lien_check` `get_vehicle_lien_check` `req_vehicle_tax_check` `get_vehicle_tax_check` `req_vehicle_insurance_check` `get_vehicle_insurance_check` `req_vehicle_tuning_check` `get_vehicle_tuning_check` `req_vehicle_total_loss_check` `get_vehicle_total_loss_check` `req_local_tax_arrears_check` `get_local_tax_arrears_check` `req_landlord_tax_arrears_check` `get_landlord_tax_arrears_check` `req_building_owner_match` `get_building_owner_match` `req_driver_career_cert` `get_driver_career_cert` `req_local_tax_clearance_cert` `get_local_tax_clearance_cert` `req_immigration_fact_cert` `get_immigration_fact_cert` `req_building_register_cho` `get_building_register_cho` `req_land_register` `get_land_register` `req_cadastral_map` `get_cadastral_map` `req_forest_map` `get_forest_map` `req_tax_return_pdf` `get_tax_return_pdf` `req_income_amount_cert` `get_income_amount_cert` `req_pension_credit_cert` `get_pension_credit_cert` `req_business_registration_cert` `get_business_registration_cert` `req_vat_tax_base_cert` `get_vat_tax_base_cert` `req_financial_statement_cert` `get_financial_statement_cert` `req_fact_cert` `get_fact_cert` `req_tax_clearance_cert` `get_tax_clearance_cert` `req_closure_cert` `get_closure_cert` `req_resident_registration` `get_resident_registration` `req_resident_registration_cho` `get_resident_registration_cho` `req_business_sales` `get_business_sales` `req_business_purchase` `get_business_purchase` `req_etax_sales_list` `get_etax_sales_list` `req_etax_purchase_list` `get_etax_purchase_list` `req_etax_sales_summary` `get_etax_sales_summary` `req_etax_purchase_summary` `get_etax_purchase_summary` `req_etax_stats` `get_etax_stats` `req_etax_client_list` `get_etax_client_list` `req_etax_item_list` `get_etax_item_list` `req_etax_issue` `get_etax_issue` `req_etax_amend` `get_etax_amend` `req_etax_status` `get_etax_status` `req_vehicle_history` `get_vehicle_history` `req_income_bundle` `get_income_bundle` `req_tax_bundle` `get_tax_bundle` `req_housing_bundle` `get_housing_bundle` `req_license_bundle` `get_license_bundle` `req_nhis_bundle` `get_nhis_bundle` `req_family_cert_bundle` `get_family_cert_bundle` `req_nps_cert_bundle` `get_nps_cert_bundle` `req_nps_insolvency_bundle` `get_nps_insolvency_bundle` `req_gov24_bundle` `get_gov24_bundle` `req_kb_account_list` `get_kb_account_list` `req_kb_transaction_history` `get_kb_transaction_history` `req_kb_biz_account_list` `get_kb_biz_account_list` `req_kb_biz_transaction_history` `get_kb_biz_transaction_history` `req_ibk_account_list` `get_ibk_account_list` `req_ibk_transaction_history` `get_ibk_transaction_history` `req_ibk_biz_account_list` `get_ibk_biz_account_list` `req_ibk_biz_transaction_history` `get_ibk_biz_transaction_history` `req_hana_account_list` `get_hana_account_list` `req_hana_transaction_history` `get_hana_transaction_history` `req_hana_biz_account_list` `get_hana_biz_account_list` `req_hana_biz_transaction_history` `get_hana_biz_transaction_history` `req_nh_account_list` `get_nh_account_list` `req_nh_transaction_history` `get_nh_transaction_history` `req_kb_account_detail` `get_kb_account_detail` `req_kb_biz_account_detail` `get_kb_biz_account_detail` `req_ibk_account_detail` `get_ibk_account_detail` `req_ibk_biz_account_detail` `get_ibk_biz_account_detail` `req_hana_account_detail` `get_hana_account_detail` `req_hana_biz_account_detail` `get_hana_biz_account_detail` `req_nh_account_detail` `get_nh_account_detail` `req_kb_transfer_limit` `get_kb_transfer_limit` `req_shinhan_biz_transfer_limit` `get_shinhan_biz_transfer_limit` `req_woori_biz_transfer_limit` `get_woori_biz_transfer_limit` `req_nh_biz_transfer_limit` `get_nh_biz_transfer_limit` `req_bccard_biz_card_limit` `get_bccard_biz_card_limit` `req_shinhancard_biz_card_limit` `get_shinhancard_biz_card_limit` `req_hanacard_biz_card_limit` `get_hanacard_biz_card_limit` `req_hana_biz_card_limit` `get_hana_biz_card_limit` `req_woori_biz_card_limit` `get_woori_biz_card_limit` `req_shinhan_biz_card_limit` `get_shinhan_biz_card_limit` `req_lottecard_biz_card_list` `get_lottecard_biz_card_list` `req_lottecard_biz_transaction_history` `get_lottecard_biz_transaction_history` `req_lottecard_biz_card_limit` `get_lottecard_biz_card_limit` `req_wooricard_biz_card_list` `get_wooricard_biz_card_list` `req_wooricard_biz_transaction_history` `get_wooricard_biz_transaction_history` `req_wooricard_biz_card_limit` `get_wooricard_biz_card_limit` `req_nhcard_biz_card_list` `get_nhcard_biz_card_list` `req_nhcard_biz_transaction_history` `get_nhcard_biz_transaction_history` `req_nhcard_biz_card_limit` `get_nhcard_biz_card_limit` `req_kb_biz_transfer_limit` `get_kb_biz_transfer_limit` `req_ibk_transfer_limit` `get_ibk_transfer_limit` `req_ibk_biz_transfer_limit` `get_ibk_biz_transfer_limit` `req_hana_transfer_limit` `get_hana_transfer_limit` `req_hana_biz_transfer_limit` `get_hana_biz_transfer_limit` `req_nh_transfer_limit` `get_nh_transfer_limit` `req_kb_passbook_copy` `get_kb_passbook_copy` `req_kb_biz_passbook_copy` `get_kb_biz_passbook_copy` `req_ibk_passbook_copy` `get_ibk_passbook_copy` `req_ibk_biz_passbook_copy` `get_ibk_biz_passbook_copy` `req_hana_passbook_copy` `get_hana_passbook_copy` `req_hana_biz_passbook_copy` `get_hana_biz_passbook_copy` `req_nh_passbook_copy` `get_nh_passbook_copy` `req_kb_bank_bundle` `get_kb_bank_bundle` `req_kb_biz_bank_bundle` `get_kb_biz_bank_bundle` `req_ibk_bank_bundle` `get_ibk_bank_bundle` `req_ibk_biz_bank_bundle` `get_ibk_biz_bank_bundle` `req_hana_bank_bundle` `get_hana_bank_bundle` `req_hana_biz_bank_bundle` `get_hana_biz_bank_bundle` `req_shinhan_biz_account_list` `get_shinhan_biz_account_list` `req_shinhan_biz_transaction_history` `get_shinhan_biz_transaction_history` `req_shinhan_biz_account_detail` `get_shinhan_biz_account_detail` `req_shinhan_biz_passbook_copy` `get_shinhan_biz_passbook_copy` `req_shinhan_biz_bank_bundle` `get_shinhan_biz_bank_bundle` `req_woori_biz_account_list` `get_woori_biz_account_list` `req_woori_biz_transaction_history` `get_woori_biz_transaction_history` `req_woori_biz_account_detail` `get_woori_biz_account_detail` `req_nh_biz_account_detail` `get_nh_biz_account_detail` `req_nh_biz_passbook_copy` `get_nh_biz_passbook_copy` `req_woori_biz_passbook_copy` `get_woori_biz_passbook_copy` `req_nh_biz_foreign_account_list` `get_nh_biz_foreign_account_list` `req_nh_biz_loan_account_list` `get_nh_biz_loan_account_list` `req_woori_biz_foreign_account_list` `get_woori_biz_foreign_account_list` `req_woori_biz_loan_account_list` `get_woori_biz_loan_account_list` `req_nh_biz_bank_bundle` `get_nh_biz_bank_bundle` `req_woori_biz_bank_bundle` `get_woori_biz_bank_bundle` `req_nh_biz_account_list` `get_nh_biz_account_list` `req_nh_biz_transaction_history` `get_nh_biz_transaction_history` `req_nh_bank_bundle` `get_nh_bank_bundle` `req_kbcard_biz_card_list` `get_kbcard_biz_card_list` `req_kbcard_biz_card_limit` `get_kbcard_biz_card_limit` `req_kbcard_biz_card_detail` `get_kbcard_biz_card_detail` `req_kbcard_biz_transaction_history` `get_kbcard_biz_transaction_history` `req_kbcard_biz_transaction_detail` `get_kbcard_biz_transaction_detail` `req_bccard_biz_card_list` `get_bccard_biz_card_list` `req_bccard_biz_transaction_history` `get_bccard_biz_transaction_history` `req_shinhancard_biz_card_list` `get_shinhancard_biz_card_list` `req_shinhancard_biz_transaction_history` `get_shinhancard_biz_transaction_history` `req_hana_biz_card_list` `get_hana_biz_card_list` `req_hana_biz_card_transaction_history` `get_hana_biz_card_transaction_history` `req_hanacard_biz_card_list` `get_hanacard_biz_card_list` `req_hanacard_biz_transaction_history` `get_hanacard_biz_transaction_history` `req_shinhan_biz_card_list` `get_shinhan_biz_card_list` `req_shinhan_biz_card_transaction_history` `get_shinhan_biz_card_transaction_history` `req_woori_biz_card_list` `get_woori_biz_card_list` `req_ibk_biz_card_list` `get_ibk_biz_card_list` `req_ibk_biz_card_limit` `get_ibk_biz_card_limit` `req_ibk_biz_card_transaction_history` `get_ibk_biz_card_transaction_history` `req_ibk_biz_card_transaction_detail` `get_ibk_biz_card_transaction_detail` `req_ibk_biz_monthly_usage` `get_ibk_biz_monthly_usage` `req_ibk_biz_next_payment` `get_ibk_biz_next_payment` `req_ibk_biz_statement` `get_ibk_biz_statement` `req_ibk_biz_overdue` `get_ibk_biz_overdue` `req_ibk_biz_slip_history` `get_ibk_biz_slip_history` `req_ibk_biz_transit_history` `get_ibk_biz_transit_history` `req_pkg_driver_hiring_check` `get_pkg_driver_hiring_check` `req_pkg_career_verification` `get_pkg_career_verification` `req_pkg_year_end_tax_check` `get_pkg_year_end_tax_check` `req_pkg_personal_rehabilitation_check` `get_pkg_personal_rehabilitation_check` `req_pkg_business_loan_check` `get_pkg_business_loan_check` `req_pkg_corporate_loan_check` `get_pkg_corporate_loan_check` `req_pkg_business_closure_check` `get_pkg_business_closure_check` `req_pkg_rental_eligibility_check` `get_pkg_rental_eligibility_check` `req_pkg_traffic_accident_check` `get_pkg_traffic_accident_check` `req_pkg_healthcare_check` `get_pkg_healthcare_check` `req_pkg_vat_filing_check` `get_pkg_vat_filing_check` `req_pkg_franchise_sales_check` `get_pkg_franchise_sales_check` `req_pkg_counterparty_docs_check` `get_pkg_counterparty_docs_check` `req_pkg_phone_sale_check` `get_pkg_phone_sale_check` `req_pkg_phone_recycle_check` `get_pkg_phone_recycle_check` `req_pkg_rental_customer_check` `get_pkg_rental_customer_check` `req_pkg_rental_install_check` `get_pkg_rental_install_check` `req_pkg_seller_onboarding_check` `get_pkg_seller_onboarding_check` `req_pkg_rental_biz_check` `get_pkg_rental_biz_check` `registry_realestate_search` `registry_corporate_search` `registry_realestate_jobs_create` `registry_corporate_jobs_create` `kras_report_jobs_create` `kras_report_jobs_status` `registry_pdf_parse` `registry_risk` `kras_report_jobs_pdf` `registry_case_status` `sanctions_screening` `registry_ai_analysis` `registry_realestate_ai` `court_auction_rights_ai_request` `court_auction_rights_ai_result` `court_auction_total_ai_request` `court_auction_total_ai_result` `iros_monitor_register` `iros_monitor_status` `iros_monitor_changed` `iros_monitor_list` `biz_search` `biz_search_marketing` `biz_search_mobile` `biz_search_email` `biz_search_seller` `biz_search_fresh` `biz_search_closed` `biz_search_food` `biz_search_cafe` `biz_search_medical` `biz_search_beauty` `biz_search_academy` `biz_search_factory` `biz_search_it` `biz_search_construction` `biz_search_realty` `biz_search_region` `biz_search_nearby` `biz_search_scale` `biz_search_finance` `biz_search_venture` `biz_search_procurement` `biz_search_stats` `biz_bulk_match` `biz_address_history` `biz_workforce` `biz_bid_profile` `biz_change_feed` `biz_data_file` `biz_package_lead` `biz_package_company` `biz_package_region` `court_auction_photos` `court_auction_docs` `court_auction_appraisal` `court_auction_appraisal_status` `court_auction_docs_status` `court_auction_jobs_status` `geo_intel_population` `geo_intel_household` `geo_intel_company` `geo_intel_boundary` `geo_intel_transcoord` `geo_intel_reverse` `geo_intel_living_pop` `geo_intel_living_pop_district` `geo_intel_est_sales` `geo_intel_subway_flow` `biz_density` `biz_industry_mix` `biz_open_close` `biz_competitors` `biz_vacancy_scan` `biz_status_lookup` `biz_survival_stats` `biz_compare` `biz_heat_grid` `biz_new_stores` `auction_location_brief` `vehicle_identity_bundle` `business_basic_bundle` `company_bid_bundle` `address_geo_bundle` `address_realestate_bundle` `doc_verify_bundle` `realestate_bundle` `corporate_disclosure_bundle` `building_use_check` `registry_owner_match` `registry_secured_rights` `registry_restrictions` `vehicle_flood_check` `vehicle_recall_check` `debarred_check` `pkg_used_car_check` `pkg_jeonse_registry_check` `registry_trust_check` `registry_shared_ownership` `building_age_check` `biz_active_check` `biz_ceo_match` `pkg_partner_onboarding` `pkg_sale_registry_check` `building_area_check` `land_zoning_check` `building_seismic_check` `building_parking_elevator_check` `account_holder_match` `building_profile_autofill` `biz_invoice_ready` `biz_registry_summary` `biz_monthly_sales_estimate` `web_page_diff_check` `jeonse_ratio_check` `biz_density_check` `vin_decode_check` `tire_size_match` `webhook_signature_verify` `business_doc_valid` `doc_struct_ready` `doc_schema_extract` `contract_clause_extract` `text_translate` `text_embedding` `apt_price_trend` `seoul_poptime_report` `seoul_pop_compare` `seoul_pop_trend` `geo_age_structure` `geo_extinction_index` `seoul_subway_crowd_check` `seoul_pop_evening_check` `biz_open_close_check` `biz_survival_check` `biz_vacancy_check` `biz_status_check` `biz_area_compare` `biz_new_stores_check` `toll_fare` `charging_station` `corp_outline_lookup` `biz_license_lookup` `bid_contract_lookup` `pkg_vehicle_total_check` `pkg_realestate_total_check`

**Identity** `identi_card1` `identi_card2` `identi_card3` `identi_card4` `identi_card5` `identi_card_image1` `identi_card_image2` `identi_card_image3` `identi_card_image4` `identi_card_image5` `name_rrn_auth` `hide_rrn` `identity_document_residence_card` `identity_document_passport` `identity_document_id_card` `identity_document_driver_license`

**OCR** `ocr` `business_doc_ocr` `payment_card_ocr` `ocr_identi1` `ocr_identi2` `ocr_identi3` `ocr_identi4` `ocr_identi5`

**Finance** `transfer_1won` `account_realname` `bank_code` `exchange_rate` `loan_interest_rate` `intl_interest_rate` `seomin_loan_products` `fund_products` `disclosure_info` `stock_issuance` `governance_disclosure` `market_other_disclosure` `retirement_pension_products` `variable_insurance_products` `market_statistics` `derivative_statistics` `trade_fx_rate` `rent_loan_rate` `rent_loan_rate_by_segment` `u_loan_rate` `mortgage_sales_by_region` `corp_financial_statements`

**Web** `nslookup` `reverse_ip` `location` `ip_intel` `ip_history` `whois` `url_html` `url_screenshot` `url_similarity` `google_search` `google_image_search` `google_news_search` `google_shopping_search` `google_maps_search` `google_rank_check` `google_lens_search` `coupang_product` `url_to_markdown` `web_capture_extract` `web_scrape` `web_reader` `web_map` `web_links` `web_metadata` `web_sitemap` `web_parse_pdf` `web_diff` `web_extract` `web_site_search` `web_search` `web_crawl` `web_batch_scrape` `web_llmstxt` `web_research` `price_watch` `naver_rank` `job_postings` `hiring_signal` `subsidy_program` `company_news` `used_car_price` `car_market_trend` `apt_school` `commercial_zone` `auction_insight` `realestate_news` `threat_ip_check` `threat_wallet_check` `threat_phone_check` `ip_threat` `ip_threat_bulk` `ip_threat_feed` `threat_ip_list`

**Convert** `stt` `tts_jobs_create` `tts_gemini_create` `tts_gemini_voices` `tts_openai_create` `tts_openai_voices` `tts_options` `tts_quote` `tts_jobs_status` `tts_jobs_cancel` `tts_jobs_result` `tts_jobs_subtitles` `voice_change` `face_blur` `pdf_to_docx` `pdf_to_image` `pdf_merge` `html_to_pdf` `docx_to_pdf` `hwp_to_pdf` `file_convert` `file_to_markdown` `json_to_excel` `base64_to_image` `set_watermark` `get_watermark` `draw_watermark_pdf` `draw_watermark_image` `remove_watermark_image` `remove_watermark_pdf` `remove_watermark_video` `form_document` `form_list` `form_fields` `form_preview` `form_bundle` `form_ai_fill` `document_create` `document_list` `document_get` `document_update` `document_delete` `document_ai_write` `document_quote` `document_download` `document_quota` `document_template` `document_templates` `document_assist` `document_review` `document_attachment_list` `document_attachment_add` `document_attachment_remove` `document_download_bundle` `document_download_pdf` `document_workflow_quote` `document_workflow_start` `document_workflow_get` `document_workflow_answer` `document_workflow_apply` `document_workflow_cancel` `document_verify` `document_finalize`

**Vision** `nsfw_detection` `image_similarity` `video_to_mp3` `extract_video_thumbnail` `word_cloud` `face_detection` `face_similarity` `kyc_verify`

**AI** `llm_models` `llm_chat` `text_summary` `text_polish` `image_generate` `image_edit` `image_batch_create` `image_batch_status` `image_batch_result` `seedance_jobs_create` `seedance_jobs_status` `veo_jobs_create` `veo_jobs_status` `kling_jobs_create` `kling_jobs_status` `gemini_jobs_create` `gemini_jobs_status` `llm_sessions` `text_pronunciation` `doc_struct`

**All only 통합 서버 전용** `find_tools`

</details>

### Find the right tool / 알맞은 Tool 찾기 — `find_tools`

**EN** — The `all` server has 1051 tools. `find_tools` recommends the best-matching APICK tools for a task described in natural language (Korean or English). It returns each tool's name, title, description and a relevance label (`high`, `medium`, `low`). It is free, works without an API key, and is available on the `all` server only; domain servers are small enough to choose from `tools/list` directly.

**KO** — `all` 서버에는 Tool이 1051개 있습니다. `find_tools`는 자연어(한국어·영어)로 설명한 작업에 가장 알맞은 에이픽 Tool을 추천하고, Tool 이름·제목·설명과 관련도(`high`·`medium`·`low`)를 돌려줍니다. 무료이며 인증키 없이 호출할 수 있고, `all` 서버에서만 제공합니다. 분야별 서버는 Tool 수가 적어 `tools/list`만으로 고를 수 있습니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `task` | `string` | **required 필수** | Task to perform, 2–500 characters · 하려는 작업 설명 (2~500자) |
| `limit` | `integer` | optional 선택 | Number of tools to return, 1–10 (default 5) · 돌려받을 Tool 수 (1~10, 기본 5) |

```bash
curl -X POST "https://apick.app/mcp/all" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"find_tools","arguments":{"task":"사업자등록번호로 폐업 여부 확인","limit":3}}}'
```

Response `structuredContent` / 응답 `structuredContent`:

```json
{"task":"사업자등록번호로 폐업 여부 확인","tools":[{"name":"biz_detail","title":"사업자 정보 조회","description":"Look up general status information of a Korean business ...","relevance":"high"}]}
```

If nothing fits, `tools` is empty and a `message` asks you to describe the task more specifically. Call the recommended tool with your API key as usual.
맞는 Tool이 없으면 `tools`가 빈 배열이고 작업을 더 구체적으로 적어 달라는 `message`가 포함됩니다. 추천받은 Tool은 평소처럼 인증키로 호출하세요.

---

## Use cases / 주요 활용 사례

### 1. B2B onboarding & KYB — 거래처 실사 자동화

> "거래처 사업자번호 목록 검증하고, 폐업이나 휴업 있으면 표로 정리해줘"
> "Validate this list of Korean business numbers and flag any that are closed or suspended"

`biz_detail` → `venture_biz_info` → `check_email_valid` · `check_phone_valid`

Pull registry status, representative, industry code and address for each business number, cross-check the contact email and phone, and get one table back. Replaces manual one-by-one lookups.
사업자번호마다 사업자 상태·대표자·업종·주소를 끌어오고 담당자 이메일·전화 유효성까지 교차검증해 표 하나로 받습니다.

### 2. Identity verification pipeline — 비대면 신원확인

> "이 신분증 이미지 진위확인하고 주민번호 뒷자리 마스킹한 사본 만들어줘"
> "Verify this ID document image and produce a copy with the registration number masked"

`identi_card_image1` → `ocr_identi1` → `identity_document_id_card`

Checks the document against the government registry, extracts the fields, then returns a masked image safe to store. Covers 주민등록증 · 운전면허증 · 여권 · 외국인등록증 · 주민등록등본.
정부 registry 대조로 진위를 확인하고, 항목을 추출한 뒤, 보관 가능한 마스킹 사본까지 한 번에 만듭니다.

`identity_document_residence_card`는 외국인등록증·영주증·외국국적동포 국내거소신고증의 개인정보 마스킹을 지원합니다. 영주증과 외국국적동포 국내거소신고증은 마스킹만 지원하며 외국인등록증 진위확인 Tool의 범위에는 포함되지 않습니다.
`identity_document_residence_card` masks residence cards, permanent resident cards, and overseas Korean resident cards. The latter two are masking-only and are not accepted by the alien registration card authenticity-check tools.

### 3. Logistics & CS automation — 배송 문의 자동응답

> "운송장 123456789012 지금 어디야? 지연되면 고객 안내문도 써줘"
> "Where is tracking number 123456789012? Draft a customer notice if it's delayed"

`parcel_tracking_auto` → `text_polish`

Auto-detects the carrier from the number alone across **33 Korean carriers** (CJ대한통운, 한진, 롯데, 우체국, 로젠, 쿠팡로지스틱스 …), then drafts the customer message.
운송장 번호만으로 **33개 택배사**를 자동 판별해 조회하고, 고객 안내문 초안까지 씁니다.

### 4. Document processing — 문서 파이프라인

> "이 PDF들 하나로 합치고 워터마크 넣은 다음 DOCX로도 뽑아줘"
> "Merge these PDFs, add a watermark, and also give me a DOCX"

`pdf_merge` → `draw_watermark_pdf` → `pdf_to_docx`

Also: `html_to_pdf` for invoices and reports, `json_to_excel` for data exports, and `stt` for speech recognition.
견적서·리포트는 `html_to_pdf`, 데이터 내보내기는 `json_to_excel`, 음성 인식은 `stt`를 사용합니다.

### 5. Korean web data for AI agents — AI용 한국 웹 데이터

Connect to `web-data` and give an agent page reading, site mapping and structured extraction without writing a crawler. `web_reader` returns Markdown or text, `web_map` returns URLs, `web_extract` pulls a schema, `web_llmstxt` turns a site into llms.txt, `web_research` answers one question with numbered sources, and `web_crawl`·`web_batch_scrape`·`web_search` return results in the same call — charged only for successful results (0P for failures and empty results). EUC-KR/CP949 pages and JavaScript-rendered pages are handled by the same key.

`web-data` 서버에 연결하면 크롤러를 따로 만들지 않고 페이지 읽기·사이트 지도·구조화 추출을 에이전트에 맡길 수 있습니다. `web_llmstxt`(llms.txt 생성)·`web_research`(근거 번호가 달린 딥 리서치)도 같은 서버에 있고, `web_crawl`·`web_batch_scrape`·`web_search` 도 호출 안에서 바로 결과를 돌려주고, 성공한 결과만 과금합니다(실패·빈 결과 0P). Jina Reader·Firecrawl 과 비슷한 도구 이름과 입력을 쓰고, 한국어 인코딩(EUC-KR·CP949)과 자바스크립트 렌더링 페이지도 같은 키로 처리합니다.

```bash
curl -s https://apick.app/mcp/web-data \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"web_reader","arguments":{"url":"https://example.com","format":"markdown"}}}'
```

### 6. Domain & fraud investigation — 도메인·사기 조사

> "이 사이트 IP, 위치, WHOIS 조사하고 우리 사이트랑 얼마나 비슷한지 봐줘"
> "Investigate this site's IP, location and WHOIS, and compare it to ours"

`nslookup` → `location` → `whois` → `ip_history` → `url_similarity` → `url_screenshot`

Built for phishing and copycat-site investigation: resolve the host, trace its IP history, score how closely it clones your page, and capture a screenshot as evidence.
피싱·모방 사이트 조사용입니다. 호스트를 확인하고 IP 이력을 추적한 뒤, 우리 페이지와의 유사도를 점수화하고 증거용 스크린샷까지 남깁니다.

### 7. Content safety & media — 콘텐츠 검수

> "업로드된 이미지 중 유해한 거 걸러내고 사람 얼굴은 블러 처리해줘"
> "Filter unsafe uploads and blur any faces"

`nsfw_detection` → `face_detection` → `face_blur`

### 8. Payout & account verification — 정산 계좌 검증

> "정산 대상 계좌 예금주가 등록된 이름과 같은지 확인해줘"
> "Check that the payout account holder matches the registered name"

`bank_code` → `account_realname` → `transfer_1won`

`account_realname` reads the holder name; `transfer_1won` proves ownership by depositing 1 KRW with a code in the memo.
`account_realname`은 예금주명을 읽고, `transfer_1won`은 적요에 인증코드를 담아 1원을 입금해 실소유를 증명합니다.

Pass the same `idempotency_key` when retrying `transfer_1won` after a timeout; it returns the first result without depositing again.
`transfer_1won` 을 응답 없이 다시 호출할 때는 같은 `idempotency_key` 를 넣으세요. 1원을 다시 보내지 않고 처음 결과를 돌려줍니다.

### 9. AI video generation — AI 영상 생성

> "제품 사진으로 4초짜리 짧은 홍보 영상 만들어줘"
> "Turn this product photo into a short 4-second promo video"

`veo_jobs_create` → `veo_jobs_status`

Video generation (`seedance_jobs_create`, `veo_jobs_create`, `kling_jobs_create`) is asynchronous — submit a job, poll status, then download once it's `completed` via the status result's `result_url`. Billed per second (`duration × per-second points`), refunded in full on failure or timeout.
영상 생성(`seedance_jobs_create`, `veo_jobs_create`, `kling_jobs_create`)은 비동기입니다 — 접수 후 상태를 조회하다가 `completed`가 되면 상태 결과의 `result_url`로 다운로드합니다. 초당 포인트 × 길이(초)로 과금되며 실패·시간 초과 시 전액 환불됩니다.

Seedance 참조 소재 모드는 지원 버전에서 참조 이미지·영상·오디오(MP3·WAV) URL을 함께 받을 수 있습니다.

---

## How it works / 동작 방식

| | EN | KO |
| --- | --- | --- |
| **Transport** | Streamable HTTP — one endpoint per server, JSON-RPC 2.0 over HTTPS POST, stateless | 서버당 단일 엔드포인트, HTTPS POST로 JSON-RPC 2.0, 세션 없이 요청 단위 |
| **Protocol** | MCP `2026-07-28`, auto-compatible with earlier client versions | MCP `2026-07-28` 기본, 이전 규격 클라이언트 자동 호환 |
| **Discovery** | `tools/list` returns every tool with JSON Schema, description and live price — no key needed | `tools/list`가 스키마·설명·실시간 단가를 반환, 인증 불필요 |
| **Annotations** | Every tool declares `title`, `readOnlyHint`, `openWorldHint`. 649 of 1051 are not read-only | 전 Tool이 `title`·`readOnlyHint`·`openWorldHint` 선언. 1051개 중 상태 변경 Tool은 649개 |
| **Results** | Text (JSON) + `structuredContent`. Images as image content; files up to 8MB as base64 | 텍스트(JSON)와 `structuredContent` 동시 반환. 이미지는 이미지 콘텐츠, 8MB 이하 파일은 base64 |
| **File input** | File-taking tools accept a public `https` URL (`image_url`, `pdf_url`, …) — APICK downloads and processes it | 파일 Tool은 공개 `https` URL을 받습니다. 에이픽 서버가 내려받아 처리합니다 |
| **Errors** | Delivered via `isError`; identity masking also preserves `structuredContent.error_code` | `isError`로 전달되며 신분증 마스킹은 `structuredContent.error_code`도 보존합니다 |
| **Auth** | `Authorization: Bearer <key>`; `X-API-Key` also accepted | `Authorization: Bearer 인증키`, `X-API-Key`도 지원 |

## 간편인증 데이터 조회 / Simple-auth data lookups

Business 또는 All 서버에서 접수 Tool을 호출하고, 사용자가 휴대폰에서 승인한 뒤 같은 상품의 결과 Tool에 `transactionId`를 전달합니다. 접수는 알림 발송·과금을 동반하므로 사용자 확인 후 실행하며 승인 대기 중 자동으로 재접수하지 않습니다.

Call the request tool on Business or All, ask the user to approve on their phone, then pass `transactionId` to the matching result tool. Request calls send a notification and incur a charge; obtain confirmation and do not repeatedly submit while waiting.

| 기능 | SDK 메서드 | MCP Tool |
| --- | --- | --- |
| 재직·보험료 확인 | `requestEmployment` / `getEmployment` | `req_employment` / `get_employment` |
| 금융소득(이자·배당) 조회 | `requestPersonalIncome` / `getPersonalIncome` | `req_personal_income` / `get_personal_income` |
| 국민연금 가입내역 | `requestNpsJoinHistory` / `getNpsJoinHistory` | `req_nps_join_history` / `get_nps_join_history` |
| 국민연금 소득공제용 납부확인서 | `requestNpsDeductionCert` / `getNpsDeductionCert` | `req_nps_deduction_cert` / `get_nps_deduction_cert` |
| 국민연금 경력 이력 | `requestNpsCareerHistory` / `getNpsCareerHistory` | `req_nps_career_history` / `get_nps_career_history` |
| 국민연금 가입자 가입증명 발급 | `requestNpsJoinCert` / `getNpsJoinCert` | `req_nps_join_cert` / `get_nps_join_cert` |
| 국민연금 연금산정용 가입내역 확인서 발급 | `requestNpsCareerCert` / `getNpsCareerCert` | `req_nps_career_cert` / `get_nps_career_cert` |
| 국민연금 일시금 지급내역 발급 | `requestNpsLumpSumCert` / `getNpsLumpSumCert` | `req_nps_lump_sum_cert` / `get_nps_lump_sum_cert` |
| 국민연금 개인회생 신청용 확인서 발급 | `requestNpsRehabilitationCert` / `getNpsRehabilitationCert` | `req_nps_rehabilitation_cert` / `get_nps_rehabilitation_cert` |
| 국민연금 연금소득 원천징수영수증 발급 | `requestNpsPensionTaxCert` / `getNpsPensionTaxCert` | `req_nps_pension_tax_cert` / `get_nps_pension_tax_cert` |
| 국민연금 수급증명서 재발급 | `requestNpsPensionPaymentCert` / `getNpsPensionPaymentCert` | `req_nps_pension_payment_cert` / `get_nps_pension_payment_cert` |
| 국민연금 가입자증명서 발급 | `requestNpsMemberCert` / `getNpsMemberCert` | `req_nps_member_cert` / `get_nps_member_cert` |
| 국민연금보험료 납부확인서 발급 | `requestNpsPaidCert` / `getNpsPaidCert` | `req_nps_paid_cert` / `get_nps_paid_cert` |
| 국민연금보험료 미납증명 발급 | `requestNpsContributionUnpaidCert` / `getNpsContributionUnpaidCert` | `req_nps_contribution_unpaid_cert` / `get_nps_contribution_unpaid_cert` |
| 운전면허 조회 | `requestDrivingLicense` / `getDrivingLicense` | `req_driving_license` / `get_driving_license` |
| 국가 건강검진 결과 | `requestHealthCheckup` / `getHealthCheckup` | `req_health_checkup` / `get_health_checkup` |
| 현금영수증 소득공제 내역 | `requestCashReceiptDeduction` / `getCashReceiptDeduction` | `req_cash_receipt_deduction` / `get_cash_receipt_deduction` |
| 국세 신고내역 조회 | `requestTaxReturnHistory` / `getTaxReturnHistory` | `req_tax_return_history` / `get_tax_return_history` |
| 소득 증빙서류 통합발급 (소득금액증명·연금보험료등 소득세액 공제확인서) | `requestIncomeCertBundle` / `getIncomeCertBundle` | `req_income_cert_bundle` / `get_income_cert_bundle` |
| 사업자 증빙서류 통합발급 (사업자등록증명·부가가치세 과세표준증명·표준재무제표증명) | `requestBusinessCertBundle` / `getBusinessCertBundle` | `req_business_cert_bundle` / `get_business_cert_bundle` |
| 국민연금 통합조회 (가입내역·소득공제용 납부확인서·경력이력) | `requestNpsBundle` / `getNpsBundle` | `req_nps_bundle` / `get_nps_bundle` |
| 개인 국세 통합조회 (소득·신고·납부·증명 중 고른 조회) | `requestHometaxBundle` / `getHometaxBundle` | `req_hometax_bundle` / `get_hometax_bundle` |
| 사업자 국세 통합조회 (매출·매입·증명·전자세금계산서 중 고른 조회) | `requestHometaxBizBundle` / `getHometaxBizBundle` | `req_hometax_biz_bundle` / `get_hometax_biz_bundle` |

공통 입력은 SDK와 같은 `name`, `birthDate`(YYYYMMDD), `phone`, `authProvider`입니다. 상품별 기간 옵션과 응답 상태·오류는 [Tool 계약](TOOLS.md#simple-auth-data)을 확인하세요. 요금은 접수할 때 조회 범위에 따라 한 번에 모두 결제되고, 대기 중 조회는 무료입니다. 결과는 1회 무료, 2회부터 회당 30P입니다.

Common inputs match the SDK: `name`, `birthDate`, `phone`, and `authProvider`. The full price for the query scope is paid once at submission and waiting polls are free. The first result delivery is free; each delivery from the second costs 20P. See the [tool contract](TOOLS.md#simple-auth-data) for options and response fields.

**증빙서류 묶음:** 승인 한 번으로 증명 여러 장을 발급합니다. 공통 입력에 더해 `year`·`use_purpose`·`submit_to`·`delivery`가 필요하고, 사업자 묶음은 `business_no`와 대표자 확인(`agreed: true` 또는 이전 응답의 `bind_id`)이 필요합니다. 결과는 증명마다 섹션이 따로 오며, 대화형 사용은 `format: "json"`으로 PDF 원본 없이 받는 것을 권장합니다. 요금은 접수할 때 소득 묶음 104P, 사업자 묶음 146P를 한 번에 결제하고, 결과는 1회 무료, 2회부터 회당 30P입니다. 자세한 입력은 [발급 입력](TOOLS.md#cert-bundle-inputs)을 확인하세요.

**Certificate bundles:** one approval issues several certificates. Besides the common inputs they need `year`, `use_purpose`, `submit_to` and `delivery`; the business bundle also needs `business_no` and representative consent (`agreed: true` or a previous `bind_id`). Each certificate has its own result section; use `format: "json"` in chat clients to skip the PDF payload. The full 104P (income) or 146P (business) is paid at submission; the first result delivery is free, then 30P each.

**국민연금 증명서 발급 9종:** `req_nps_*_cert`는 공통으로 `purpose`(01~04, 기본 01 개인 확인용)·`pdf`(boolean)·`format`(json·pdf·both, 기본 json)을 받고, 가입증명·연금산정용·일시금·수급증명은 `lang`(K·E), 원천징수영수증은 `year`, 가입자증명서는 `maskRrn`, 납부확인서는 `workplaceNo`·`fromYear`·`toYear`를 더 받습니다. 기본은 조회값만 받고, PDF를 요청하면 `result.<상품>.발급`에 발급번호와 `발급문서`(PDF base64, format이 pdf·both일 때)가 옵니다. 요금 80P(PDF 포함 같은 금액)는 접수할 때 한 번에 결제하고, 결과는 1회 무료, 2회부터 회당 30P입니다.

**National Pension certificates (9):** `req_nps_*_cert` share `purpose` (01-04, default 01 personal use), `pdf` (boolean) and `format` (json, pdf or both; default json); the enrollment, pension-calculation, lump-sum and recipient certificates also take `lang` (K or E), the withholding receipt takes `year`, the subscriber certificate takes `maskRrn`, and the payment confirmation takes `workplaceNo`, `fromYear` and `toYear`. By default only the looked-up values are returned; when a PDF is requested, `result.<product>.발급` carries the issue number and `발급문서` (PDF as base64, when format is pdf or both). The full 80P (same with a PDF) is paid at submission; the first result delivery is free, then 30P each.

**통합 조회 묶음:** 승인 한 번으로 여러 조회를 처리합니다. `req_nps_bundle`은 국민연금 3종을 항상 함께 조회하고, `req_hometax_bundle`·`req_hometax_biz_bundle`·`req_efine_bundle`(경찰청 교통민원 12종, 본인 주민등록번호 `rrn` 필요)은 `products`로 고른 조회만 실행합니다. 과금은 고른 상품 단가의 합(국민연금은 묶음 126P)이고 모두 실패하면 과금되지 않습니다. 사업자 묶음은 `business_no`와 대표자 확인(`agreed: true` 또는 이전 응답의 `bind_id`)이 필요합니다. 고를 수 있는 키는 [TOOLS.md](TOOLS.md#req-hometax-bundle)에 있습니다.

**Lookup bundles:** one approval runs several lookups. `req_nps_bundle` always runs the three pension lookups; `req_hometax_bundle`, `req_hometax_biz_bundle` and `req_efine_bundle` (12 police traffic civil-service lookups; needs your resident registration number `rrn`) run only the products named in `products`. Billing is the sum of the selected products (126P fixed for the pension bundle) and nothing is charged when every lookup fails. The business bundle also needs `business_no` and representative consent (`agreed: true` or a previous `bind_id`).

**PCCC 비교:** 승인 흐름은 같지만 `req_pccc`는 `birthday`·`provider`, `get_pccc`는 `tx_id`를 사용합니다. 요금 방식은 같아서 접수할 때 60P를 결제하고 결과는 1회 무료, 2회부터 회당 30P입니다. 간편인증 데이터 조회 상품의 입력 이름을 PCCC에 적용하지 마세요.

**PCCC comparison:** The approval flow is the same, but PCCC retains `birthday`/`provider` and `tx_id`, and charges for repeated result reads. Its contract is unchanged.

---

### Tools with side effects / 부작용이 있는 Tool

402 of 1051 tools are read-only. The other 649 change state, charge points, cancel work, or consume a result and carry `readOnlyHint: false` so your client can require approval:
1051개 중 388개는 조회입니다. 나머지 649개는 과금·취소·결과 생성 등 상태를 바꾸므로 `readOnlyHint: false`가 붙습니다.

| Tool | What it does / 하는 일 |
| --- | --- |
| `court_auction_photos` | Returns auction item photos and charges points; not charged when not ready yet · 경매 물건 사진 조회·과금(아직 준비되지 않았으면 과금 없음) |
| `court_auction_docs` | Returns auction documents and charges points; not charged when not ready yet · 경매 문서 조회·과금(아직 준비되지 않았으면 과금 없음) |
| `court_auction_appraisal` | Returns the auction appraisal report and charges points; not charged when not ready yet · 경매 감정평가서 조회·과금(아직 준비되지 않았으면 과금 없음) |
| `llm_sessions` | Creates, resets or deletes stored conversations · 대화 세션 생성·초기화·삭제 |
| `req_employment` | Requests phone approval and charges the full price · 재직·보험료 확인 인증 요청·전액 결제 |
| `get_employment` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_personal_income` | Requests phone approval and charges the full price · 금융소득(이자·배당) 조회 인증 요청·전액 결제 |
| `get_personal_income` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_join_history` | Requests phone approval and charges the full price · 국민연금 가입내역 인증 요청·전액 결제 |
| `get_nps_join_history` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_deduction_cert` | Requests phone approval and charges the full price · 국민연금 소득공제용 납부확인서 인증 요청·전액 결제 |
| `get_nps_deduction_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_career_history` | Requests phone approval and charges the full price · 국민연금 경력 이력 인증 요청·전액 결제 |
| `get_nps_career_history` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_join_cert` | Requests phone approval and charges the full price · 국민연금 가입자 가입증명 발급 인증 요청·전액 결제 |
| `get_nps_join_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_career_cert` | Requests phone approval and charges the full price · 국민연금 연금산정용 가입내역 확인서 발급 인증 요청·전액 결제 |
| `get_nps_career_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_lump_sum_cert` | Requests phone approval and charges the full price · 국민연금 일시금 지급내역 발급 인증 요청·전액 결제 |
| `get_nps_lump_sum_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_rehabilitation_cert` | Requests phone approval and charges the full price · 국민연금 개인회생 신청용 확인서 발급 인증 요청·전액 결제 |
| `get_nps_rehabilitation_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_pension_tax_cert` | Requests phone approval and charges the full price · 국민연금 연금소득 원천징수영수증 발급 인증 요청·전액 결제 |
| `get_nps_pension_tax_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_pension_payment_cert` | Requests phone approval and charges the full price · 국민연금 수급증명서 재발급 인증 요청·전액 결제 |
| `get_nps_pension_payment_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_member_cert` | Requests phone approval and charges the full price · 국민연금 가입자증명서 발급 인증 요청·전액 결제 |
| `get_nps_member_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_paid_cert` | Requests phone approval and charges the full price · 국민연금보험료 납부확인서 발급 인증 요청·전액 결제 |
| `get_nps_paid_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_nps_contribution_unpaid_cert` | Requests phone approval and charges the full price · 국민연금보험료 미납증명 발급 인증 요청·전액 결제 |
| `get_nps_contribution_unpaid_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_driving_license` | Requests phone approval and charges the full price · 운전면허 조회 인증 요청·전액 결제 |
| `get_driving_license` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_health_checkup` | Requests phone approval and charges the full price · 국가 건강검진 결과 인증 요청·전액 결제 |
| `get_health_checkup` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_cash_receipt_deduction` | Requests phone approval and charges the full price · 현금영수증 소득공제 내역 인증 요청·전액 결제 |
| `get_cash_receipt_deduction` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_tax_return_history` | Requests phone approval and charges the full price · 국세 신고내역 조회 인증 요청·전액 결제 |
| `get_tax_return_history` | Returns the prepaid result; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_income_cert_bundle` | Requests phone approval and charges the full price · 소득 증빙서류 통합발급 인증 요청·전액 결제 |
| `get_income_cert_bundle` | Returns the prepaid certificates; first delivery free, 30P each from the second · 증명 결과 1회 무료, 2회부터 20P |
| `req_business_cert_bundle` | Requests phone approval and charges the full price · 사업자 증빙서류 통합발급 인증 요청·전액 결제 |
| `get_business_cert_bundle` | Returns the prepaid certificates; first delivery free, 30P each from the second · 증명 결과 1회 무료, 2회부터 20P |
| `req_nps_bundle` | Requests phone approval and charges the full price once for all three lookups · 국민연금 3종 인증 요청·전액 결제 |
| `get_nps_bundle` | Returns all three prepaid lookups; first delivery free, 30P each from the second · 3종 결과 1회 무료, 2회부터 20P |
| `req_hometax_bundle` | Requests phone approval for the selected personal tax products · 개인 국세 고른 조회 인증 요청·전액 결제 |
| `get_hometax_bundle` | Returns the selected prepaid lookups; first delivery free, 30P each from the second · 고른 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_bundle` | Requests phone approval for the selected traffic civil-service products · 교통민원 고른 조회 인증 요청·전액 결제 |
| `get_efine_bundle` | Returns the selected prepaid lookups; first delivery free, 30P each from the second · 고른 조회 결과 1회 무료, 2회부터 20P |
| `req_building_register` | Requests a building register copy without end-user authentication and charges the full price · 건축물대장 등본 발급 접수·전액 결제 |
| `get_building_register` | Returns the issued copy; first delivery free, 30P each from the second · 결과 1회 무료, 2회부터 20P |
| `req_hometax_biz_bundle` | Requests phone approval for the selected business tax products · 사업자 국세 고른 조회 인증 요청·전액 결제 |
| `get_hometax_biz_bundle` | Returns the selected prepaid lookups; first delivery free, 30P each from the second · 고른 조회 결과 1회 무료, 2회부터 20P |
| `image_generate` / `image_edit` / `image_batch_create` | Creates images and charges points · 이미지 생성·편집·작업 접수 과금 |
| `transfer_1won` | Deposits 1 KRW into a bank account · 실제로 1원을 입금합니다 |
| `req_pccc` | Sends a simple-authentication request to the person's phone and charges the full 60P · 본인 휴대폰으로 간편인증 요청을 발송하고 60P를 결제합니다 |
| `get_pccc` | Reads the approval result by tx_id; first delivery free, 30P each from the second · tx_id 로 승인 결과를 조회합니다(1회 무료, 2회부터 20P) |
| `tts_jobs_create` / `tts_gemini_create` / `tts_openai_create` | Reserves the maximum, then settles actual usage · 상한 예약 후 실제 요금 확정 |
| `tts_jobs_cancel` | Requests cancellation of a waiting or processing job; already performed paid work is settled · 대기·생성 중 취소를 요청하며 이미 수행한 유료 처리분만 정산합니다 |
| `tts_jobs_result` | Permanently consumes the one-time result · 1회용 결과 원본을 영구 소모합니다 |
| `tts_jobs_subtitles` | Permanently consumes the one-time ASS subtitles · 1회용 ASS 자막 원본을 영구 소모합니다 |
| `seedance_jobs_create` | Submits and charges an async Seedance video job · Seedance 영상 작업을 접수하고 과금합니다 |
| `veo_jobs_create` | Submits and charges an async Veo video job · Veo 영상 작업을 접수하고 과금합니다 |
| `kling_jobs_create` | Submits and charges an async Kling video job · Kling 영상 작업을 접수하고 과금합니다 |
| `req_efine_penalty_points` | Sends an approval request or issues a document and charges the full price · 운전면허 벌점 조회 인증 요청·전액 결제 |
| `get_efine_penalty_points` | Returns the prepaid result; first delivery free, 30P each from the second · 운전면허 벌점 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_muin_list` | Sends an approval request or issues a document and charges the full price · 무인단속내역 조회 인증 요청·전액 결제 |
| `get_efine_muin_list` | Returns the prepaid result; first delivery free, 30P each from the second · 무인단속내역 조회 결과 1회 무료, 2회부터 20P |
| `req_family_cert_basic` | Sends an approval request or issues a document and charges the full price · 기본증명서 발급 인증 요청·전액 결제 |
| `get_family_cert_basic` | Returns the prepaid result; first delivery free, 30P each from the second · 기본증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_family` | Sends an approval request or issues a document and charges the full price · 가족관계증명서 발급 인증 요청·전액 결제 |
| `get_family_cert_family` | Returns the prepaid result; first delivery free, 30P each from the second · 가족관계증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_marriage` | Sends an approval request or issues a document and charges the full price · 혼인관계증명서 발급 인증 요청·전액 결제 |
| `get_family_cert_marriage` | Returns the prepaid result; first delivery free, 30P each from the second · 혼인관계증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_basic_detail` | Sends an approval request or issues a document and charges the full price · 기본증명서 상세 발급 인증 요청·전액 결제 |
| `get_family_cert_basic_detail` | Returns the prepaid result; first delivery free, 30P each from the second · 기본증명서 상세 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_family_detail` | Sends an approval request or issues a document and charges the full price · 가족관계증명서 상세 발급 인증 요청·전액 결제 |
| `get_family_cert_family_detail` | Returns the prepaid result; first delivery free, 30P each from the second · 가족관계증명서 상세 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_marriage_detail` | Sends an approval request or issues a document and charges the full price · 혼인관계증명서 상세 발급 인증 요청·전액 결제 |
| `get_family_cert_marriage_detail` | Returns the prepaid result; first delivery free, 30P each from the second · 혼인관계증명서 상세 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_adoption` | Sends an approval request or issues a document and charges the full price · 입양관계증명서 발급 인증 요청·전액 결제 |
| `get_family_cert_adoption` | Returns the prepaid result; first delivery free, 30P each from the second · 입양관계증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_adoption_detail` | Sends an approval request or issues a document and charges the full price · 입양관계증명서 상세 발급 인증 요청·전액 결제 |
| `get_family_cert_adoption_detail` | Returns the prepaid result; first delivery free, 30P each from the second · 입양관계증명서 상세 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_full_adoption` | Sends an approval request or issues a document and charges the full price · 친양자입양관계증명서 발급 인증 요청·전액 결제 |
| `get_family_cert_full_adoption` | Returns the prepaid result; first delivery free, 30P each from the second · 친양자입양관계증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_full_adoption_detail` | Sends an approval request or issues a document and charges the full price · 친양자입양관계증명서 상세 발급 인증 요청·전액 결제 |
| `get_family_cert_full_adoption_detail` | Returns the prepaid result; first delivery free, 30P each from the second · 친양자입양관계증명서 상세 발급 결과 1회 무료, 2회부터 20P |
| `req_nhis_payment_certificate` | Sends an approval request or issues a document and charges the full price · 건강보험료 납부확인서 발급 인증 요청·전액 결제 |
| `get_nhis_payment_certificate` | Returns the prepaid result; first delivery free, 30P each from the second · 건강보험료 납부확인서 발급 결과 1회 무료, 2회부터 20P |
| `req_efine_license_info` | Sends an approval request or issues a document and charges the full price · 운전면허 보유·상태 조회 인증 요청·전액 결제 |
| `get_efine_license_info` | Returns the prepaid result; first delivery free, 30P each from the second · 운전면허 보유·상태 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_license_suspension` | Sends an approval request or issues a document and charges the full price · 운전면허 정지기간 조회 인증 요청·전액 결제 |
| `get_efine_license_suspension` | Returns the prepaid result; first delivery free, 30P each from the second · 운전면허 정지기간 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_license_incapacity` | Sends an approval request or issues a document and charges the full price · 운전면허 결격기간 조회 인증 요청·전액 결제 |
| `get_efine_license_incapacity` | Returns the prepaid result; first delivery free, 30P each from the second · 운전면허 결격기간 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_international_license` | Sends an approval request or issues a document and charges the full price · 국제운전면허 발급 조회 인증 요청·전액 결제 |
| `get_efine_international_license` | Returns the prepaid result; first delivery free, 30P each from the second · 국제운전면허 발급 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_fine_unpaid` | Sends an approval request or issues a document and charges the full price · 교통 미납과태료 조회 인증 요청·전액 결제 |
| `get_efine_fine_unpaid` | Returns the prepaid result; first delivery free, 30P each from the second · 교통 미납과태료 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_fine_paid` | Sends an approval request or issues a document and charges the full price · 교통 기납과태료 조회 인증 요청·전액 결제 |
| `get_efine_fine_paid` | Returns the prepaid result; first delivery free, 30P each from the second · 교통 기납과태료 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_penalty_unpaid` | Sends an approval request or issues a document and charges the full price · 교통 미납범칙금 조회 인증 요청·전액 결제 |
| `get_efine_penalty_unpaid` | Returns the prepaid result; first delivery free, 30P each from the second · 교통 미납범칙금 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_penalty_paid` | Sends an approval request or issues a document and charges the full price · 교통 기납범칙금 조회 인증 요청·전액 결제 |
| `get_efine_penalty_paid` | Returns the prepaid result; first delivery free, 30P each from the second · 교통 기납범칙금 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_violation_check` | Sends an approval request or issues a document and charges the full price · 교통법규 위반 사실확인 요청 조회 인증 요청·전액 결제 |
| `get_efine_violation_check` | Returns the prepaid result; first delivery free, 30P each from the second · 교통법규 위반 사실확인 요청 조회 결과 1회 무료, 2회부터 20P |
| `req_efine_accident_confirm` | Sends an approval request or issues a document and charges the full price · 교통사고 사실확인원 대상 조회 인증 요청·전액 결제 |
| `get_efine_accident_confirm` | Returns the prepaid result; first delivery free, 30P each from the second · 교통사고 사실확인원 대상 조회 결과 1회 무료, 2회부터 20P |
| `req_cash_receipt_issue` | Sends an approval request or issues a document and charges the full price · 현금영수증 발급 인증 요청·전액 결제 |
| `get_cash_receipt_issue` | Returns the prepaid result; first delivery free, 30P each from the second · 현금영수증 발급 결과 1회 무료, 2회부터 20P |
| `req_cash_receipt_cancel` | Sends an approval request or issues a document and charges the full price · 현금영수증 취소 인증 요청·전액 결제 |
| `get_cash_receipt_cancel` | Returns the prepaid result; first delivery free, 30P each from the second · 현금영수증 취소 결과 1회 무료, 2회부터 20P |
| `req_cash_receipt_amend` | Sends an approval request or issues a document and charges the full price · 현금영수증 정정 인증 요청·전액 결제 |
| `get_cash_receipt_amend` | Returns the prepaid result; first delivery free, 30P each from the second · 현금영수증 정정 결과 1회 무료, 2회부터 20P |
| `req_cash_receipt_list` | Sends an approval request or issues a document and charges the full price · 현금영수증 발급내역 조회 인증 요청·전액 결제 |
| `get_cash_receipt_list` | Returns the prepaid result; first delivery free, 30P each from the second · 현금영수증 발급내역 조회 결과 1회 무료, 2회부터 20P |
| `req_income_by_payer` | Sends an approval request or issues a document and charges the full price · 일용·간이·용역 소득내역 인증 요청·전액 결제 |
| `get_income_by_payer` | Returns the prepaid result; first delivery free, 30P each from the second · 일용·간이·용역 소득내역 결과 1회 무료, 2회부터 20P |
| `req_income_data_check` | Sends an approval request or issues a document and charges the full price · 소득자료 확인 인증 요청·전액 결제 |
| `get_income_data_check` | Returns the prepaid result; first delivery free, 30P each from the second · 소득자료 확인 결과 1회 무료, 2회부터 20P |
| `req_withholding_submit_history` | Sends an approval request or issues a document and charges the full price · 지급명세서 제출내역조회 인증 요청·전액 결제 |
| `get_withholding_submit_history` | Returns the prepaid result; first delivery free, 30P each from the second · 지급명세서 제출내역조회 결과 1회 무료, 2회부터 20P |
| `req_wage_income_statement` | Sends an approval request or issues a document and charges the full price · 근로소득지급명세서 조회 인증 요청·전액 결제 |
| `get_wage_income_statement` | Returns the prepaid result; first delivery free, 30P each from the second · 근로소득지급명세서 조회 결과 1회 무료, 2회부터 20P |
| `req_tax_payment_history` | Sends an approval request or issues a document and charges the full price · 국세 납부·환급·체납조회 인증 요청·전액 결제 |
| `get_tax_payment_history` | Returns the prepaid result; first delivery free, 30P each from the second · 국세 납부·환급·체납조회 결과 1회 무료, 2회부터 20P |
| `req_local_tax_payment` | Sends an approval request or issues a document and charges the full price · 지방세 납부·환급조회 인증 요청·전액 결제 |
| `get_local_tax_payment` | Returns the prepaid result; first delivery free, 30P each from the second · 지방세 납부·환급조회 결과 1회 무료, 2회부터 20P |
| `req_police_penalty` | Sends an approval request or issues a document and charges the full price · 기납 과태료·범칙금 조회 인증 요청·전액 결제 |
| `get_police_penalty` | Returns the prepaid result; first delivery free, 30P each from the second · 기납 과태료·범칙금 조회 결과 1회 무료, 2회부터 20P |
| `req_mortgage_loan` | Sends an approval request or issues a document and charges the full price · 주택담보대출 조회 인증 요청·전액 결제 |
| `get_mortgage_loan` | Returns the prepaid result; first delivery free, 30P each from the second · 주택담보대출 조회 결과 1회 무료, 2회부터 20P |
| `req_housing_refund_balance` | Sends an approval request or issues a document and charges the full price · 주택자금대출 보증료 미환급금 조회 인증 요청·전액 결제 |
| `get_housing_refund_balance` | Returns the prepaid result; first delivery free, 30P each from the second · 주택자금대출 보증료 미환급금 조회 결과 1회 무료, 2회부터 20P |
| `req_housing_pension_balance` | Sends an approval request or issues a document and charges the full price · 주택연금 보증잔액 조회 인증 요청·전액 결제 |
| `get_housing_pension_balance` | Returns the prepaid result; first delivery free, 30P each from the second · 주택연금 보증잔액 조회 결과 1회 무료, 2회부터 20P |
| `req_housing_loan_stage` | Sends an approval request or issues a document and charges the full price · 주택금융 대출진행단계 조회 인증 요청·전액 결제 |
| `get_housing_loan_stage` | Returns the prepaid result; first delivery free, 30P each from the second · 주택금융 대출진행단계 조회 결과 1회 무료, 2회부터 20P |
| `req_mortgage_application` | Sends an approval request or issues a document and charges the full price · 모기지론 신청결과 조회 인증 요청·전액 결제 |
| `get_mortgage_application` | Returns the prepaid result; first delivery free, 30P each from the second · 모기지론 신청결과 조회 결과 1회 무료, 2회부터 20P |
| `req_parking_fine_target` | Sends an approval request or issues a document and charges the full price · 주정차 과태료 납부 대상 확인 인증 요청·전액 결제 |
| `get_parking_fine_target` | Returns the prepaid result; first delivery free, 30P each from the second · 주정차 과태료 납부 대상 확인 결과 1회 무료, 2회부터 20P |
| `req_confirm_verify` | Sends an approval request or issues a document and charges the full price · 자격 확인서 진위확인 인증 요청·전액 결제 |
| `get_confirm_verify` | Returns the prepaid result; first delivery free, 30P each from the second · 자격 확인서 진위확인 결과 1회 무료, 2회부터 20P |
| `req_power_bill` | Sends an approval request or issues a document and charges the full price · 전기요금 납부내역 조회 인증 요청·전액 결제 |
| `get_power_bill` | Returns the prepaid result; first delivery free, 30P each from the second · 전기요금 납부내역 조회 결과 1회 무료, 2회부터 20P |
| `req_employment_insurance_burden` | Sends an approval request or issues a document and charges the full price · 고용·산재보험 사업장 부과내역 조회 인증 요청·전액 결제 |
| `get_employment_insurance_burden` | Returns the prepaid result; first delivery free, 30P each from the second · 고용·산재보험 사업장 부과내역 조회 결과 1회 무료, 2회부터 20P |
| `req_gwangju_water_bill` | Sends an approval request or issues a document and charges the full price · 광주 상수도요금 전자고지 신청 결과 조회 인증 요청·전액 결제 |
| `get_gwangju_water_bill` | Returns the prepaid result; first delivery free, 30P each from the second · 광주 상수도요금 전자고지 신청 결과 조회 결과 1회 무료, 2회부터 20P |
| `req_tech_cert_verify` | Sends an approval request or issues a document and charges the full price · 국가기술자격증 진위확인 인증 요청·전액 결제 |
| `get_tech_cert_verify` | Returns the prepaid result; first delivery free, 30P each from the second · 국가기술자격증 진위확인 결과 1회 무료, 2회부터 20P |
| `req_social_insurance_workplace` | Sends an approval request or issues a document and charges the full price · 사업장 4대 사회보험료 조회 인증 요청·전액 결제 |
| `get_social_insurance_workplace` | Returns the prepaid result; first delivery free, 30P each from the second · 사업장 4대 사회보험료 조회 결과 1회 무료, 2회부터 20P |
| `req_nhis_premium_status` | Sends an approval request or issues a document and charges the full price · 건강·연금보험료 납부 현황 조회 인증 요청·전액 결제 |
| `get_nhis_premium_status` | Returns the prepaid result; first delivery free, 30P each from the second · 건강·연금보험료 납부 현황 조회 결과 1회 무료, 2회부터 20P |
| `req_accident_free_7y` | Sends an approval request or issues a document and charges the full price · 7년 무사고 조회 인증 요청·전액 결제 |
| `get_accident_free_7y` | Returns the prepaid result; first delivery free, 30P each from the second · 7년 무사고 조회 결과 1회 무료, 2회부터 20P |
| `req_franchise_sales_total` | Sends an approval request or issues a document and charges the full price · 가맹점 매출내역 누계 조회 인증 요청·전액 결제 |
| `get_franchise_sales_total` | Returns the prepaid result; first delivery free, 30P each from the second · 가맹점 매출내역 누계 조회 결과 1회 무료, 2회부터 20P |
| `req_biz_purchase_total` | Sends an approval request or issues a document and charges the full price · 사업자 매입내역 누계 조회 인증 요청·전액 결제 |
| `get_biz_purchase_total` | Returns the prepaid result; first delivery free, 30P each from the second · 사업자 매입내역 누계 조회 결과 1회 무료, 2회부터 20P |
| `req_consumer_usage_total` | Sends an approval request or issues a document and charges the full price · 소비자 사용내역 누계 조회 인증 요청·전액 결제 |
| `get_consumer_usage_total` | Returns the prepaid result; first delivery free, 30P each from the second · 소비자 사용내역 누계 조회 결과 1회 무료, 2회부터 20P |
| `req_standard_pay_history` | Sends an approval request or issues a document and charges the full price · 중소기업사업주 기준보수이력 조회 인증 요청·전액 결제 |
| `get_standard_pay_history` | Returns the prepaid result; first delivery free, 30P each from the second · 중소기업사업주 기준보수이력 조회 결과 1회 무료, 2회부터 20P |
| `req_passport_status` | Sends an approval request or issues a document and charges the full price · 여권 발급 상태 조회 인증 요청·전액 결제 |
| `get_passport_status` | Returns the prepaid result; first delivery free, 30P each from the second · 여권 발급 상태 조회 결과 1회 무료, 2회부터 20P |
| `req_passport_history` | Sends an approval request or issues a document and charges the full price · 여권 발급 이력 조회 인증 요청·전액 결제 |
| `get_passport_history` | Returns the prepaid result; first delivery free, 30P each from the second · 여권 발급 이력 조회 결과 1회 무료, 2회부터 20P |
| `req_military_service_cert` | Sends an approval request or issues a document and charges the full price · 병적증명서 발급 인증 요청·전액 결제 |
| `get_military_service_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 병적증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_vehicle_register_doc` | Sends an approval request or issues a document and charges the full price · 자동차등록원부 조회 접수·전액 결제 |
| `get_vehicle_register_doc` | Returns the prepaid result; first delivery free, 30P each from the second · 자동차등록원부 조회 결과 1회 무료, 2회부터 20P |
| `req_vehicle_owner_verify` | Sends an approval request or issues a document and charges the full price · 차량 소유자 확인 접수·전액 결제 |
| `get_vehicle_owner_verify` | Returns the prepaid result; first delivery free, 30P each from the second · 차량 소유자 확인 결과 1회 무료, 2회부터 20P |
| `req_driver_career_cert` | Sends an approval request or issues a document and charges the full price · 운전경력증명서 발급 인증 요청·전액 결제 |
| `get_driver_career_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 운전경력증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_local_tax_clearance_cert` | Sends an approval request or issues a document and charges the full price · 지방세 납세증명서 발급 인증 요청·전액 결제 |
| `get_local_tax_clearance_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 지방세 납세증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_immigration_fact_cert` | Sends an approval request or issues a document and charges the full price · 출입국에 관한 사실증명 발급 인증 요청·전액 결제 |
| `get_immigration_fact_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 출입국에 관한 사실증명 발급 결과 1회 무료, 2회부터 20P |
| `req_building_register_cho` | Sends an approval request or issues a document and charges the full price · 건축물대장 초본 발급 접수·전액 결제 |
| `get_building_register_cho` | Returns the prepaid result; first delivery free, 30P each from the second · 건축물대장 초본 발급 결과 1회 무료, 2회부터 20P |
| `req_land_register` | Sends an approval request or issues a document and charges the full price · 토지(임야)대장 등본 발급 접수·전액 결제 |
| `get_land_register` | Returns the prepaid result; first delivery free, 30P each from the second · 토지(임야)대장 등본 발급 결과 1회 무료, 2회부터 20P |
| `req_cadastral_map` | Sends an approval request or issues a document and charges the full price · 지적도 등본 발급 접수·전액 결제 |
| `get_cadastral_map` | Returns the prepaid result; first delivery free, 30P each from the second · 지적도 등본 발급 결과 1회 무료, 2회부터 20P |
| `req_forest_map` | Sends an approval request or issues a document and charges the full price · 임야도 등본 발급 접수·전액 결제 |
| `get_forest_map` | Returns the prepaid result; first delivery free, 30P each from the second · 임야도 등본 발급 결과 1회 무료, 2회부터 20P |
| `req_tax_return_pdf` | Sends an approval request or issues a document and charges the full price · 국세 신고서 원본 PDF 인증 요청·전액 결제 |
| `get_tax_return_pdf` | Returns the prepaid result; first delivery free, 30P each from the second · 국세 신고서 원본 PDF 결과 1회 무료, 2회부터 20P |
| `req_income_amount_cert` | Sends an approval request or issues a document and charges the full price · 소득금액증명 발급 인증 요청·전액 결제 |
| `get_income_amount_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 소득금액증명 발급 결과 1회 무료, 2회부터 20P |
| `req_pension_credit_cert` | Sends an approval request or issues a document and charges the full price · 연금보험료등 소득세액 공제확인서 발급 인증 요청·전액 결제 |
| `get_pension_credit_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 연금보험료등 소득세액 공제확인서 발급 결과 1회 무료, 2회부터 20P |
| `req_business_registration_cert` | Sends an approval request or issues a document and charges the full price · 사업자등록증명 발급 인증 요청·전액 결제 |
| `get_business_registration_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 사업자등록증명 발급 결과 1회 무료, 2회부터 20P |
| `req_vat_tax_base_cert` | Sends an approval request or issues a document and charges the full price · 부가가치세 과세표준증명 발급 인증 요청·전액 결제 |
| `get_vat_tax_base_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 부가가치세 과세표준증명 발급 결과 1회 무료, 2회부터 20P |
| `req_financial_statement_cert` | Sends an approval request or issues a document and charges the full price · 표준재무제표증명 발급 인증 요청·전액 결제 |
| `get_financial_statement_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 표준재무제표증명 발급 결과 1회 무료, 2회부터 20P |
| `req_fact_cert` | Sends an approval request or issues a document and charges the full price · 납부내역증명(납세사실증명) 발급 인증 요청·전액 결제 |
| `get_fact_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 납부내역증명(납세사실증명) 발급 결과 1회 무료, 2회부터 20P |
| `req_tax_clearance_cert` | Sends an approval request or issues a document and charges the full price · 납세증명서 발급 인증 요청·전액 결제 |
| `get_tax_clearance_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 납세증명서 발급 결과 1회 무료, 2회부터 20P |
| `req_closure_cert` | Sends an approval request or issues a document and charges the full price · 폐업사실증명 발급 인증 요청·전액 결제 |
| `get_closure_cert` | Returns the prepaid result; first delivery free, 30P each from the second · 폐업사실증명 발급 결과 1회 무료, 2회부터 20P |
| `req_resident_registration` | Sends an approval request or issues a document and charges the full price · 주민등록표등본 발급 인증 요청·전액 결제 |
| `get_resident_registration` | Returns the prepaid result; first delivery free, 30P each from the second · 주민등록표등본 발급 결과 1회 무료, 2회부터 20P |
| `req_resident_registration_cho` | Sends an approval request or issues a document and charges the full price · 주민등록표초본 발급 인증 요청·전액 결제 |
| `get_resident_registration_cho` | Returns the prepaid result; first delivery free, 30P each from the second · 주민등록표초본 발급 결과 1회 무료, 2회부터 20P |
| `req_business_sales` | Sends an approval request or issues a document and charges the full price · 사업자 매출조회 인증 요청·전액 결제 |
| `get_business_sales` | Returns the prepaid result; first delivery free, 30P each from the second · 사업자 매출조회 결과 1회 무료, 2회부터 20P |
| `req_business_purchase` | Sends an approval request or issues a document and charges the full price · 사업자 매입조회 인증 요청·전액 결제 |
| `get_business_purchase` | Returns the prepaid result; first delivery free, 30P each from the second · 사업자 매입조회 결과 1회 무료, 2회부터 20P |
| `req_etax_sales_list` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 매출내역 조회 인증 요청·전액 결제 |
| `get_etax_sales_list` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 매출내역 조회 결과 1회 무료, 2회부터 20P |
| `req_etax_purchase_list` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 매입내역 조회 인증 요청·전액 결제 |
| `get_etax_purchase_list` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 매입내역 조회 결과 1회 무료, 2회부터 20P |
| `req_etax_sales_summary` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 매출 합계표 조회 인증 요청·전액 결제 |
| `get_etax_sales_summary` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 매출 합계표 조회 결과 1회 무료, 2회부터 20P |
| `req_etax_purchase_summary` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 매입 합계표 조회 인증 요청·전액 결제 |
| `get_etax_purchase_summary` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 매입 합계표 조회 결과 1회 무료, 2회부터 20P |
| `req_etax_stats` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 매입·매출 통계 조회 인증 요청·전액 결제 |
| `get_etax_stats` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 매입·매출 통계 조회 결과 1회 무료, 2회부터 20P |
| `req_etax_client_list` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 거래처 목록 조회 인증 요청·전액 결제 |
| `get_etax_client_list` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 거래처 목록 조회 결과 1회 무료, 2회부터 20P |
| `req_etax_item_list` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 내품목 목록 조회 인증 요청·전액 결제 |
| `get_etax_item_list` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 내품목 목록 조회 결과 1회 무료, 2회부터 20P |
| `req_etax_issue` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 발급 인증 요청·전액 결제 |
| `get_etax_issue` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 발급 결과 1회 무료, 2회부터 20P |
| `req_etax_amend` | Sends an approval request or issues a document and charges the full price · 수정세금계산서 발급 인증 요청·전액 결제 |
| `get_etax_amend` | Returns the prepaid result; first delivery free, 30P each from the second · 수정세금계산서 발급 결과 1회 무료, 2회부터 20P |
| `req_etax_status` | Sends an approval request or issues a document and charges the full price · 전자세금계산서 전송 상태 조회 인증 요청·전액 결제 |
| `get_etax_status` | Returns the prepaid result; first delivery free, 30P each from the second · 전자세금계산서 전송 상태 조회 결과 1회 무료, 2회부터 20P |
| `req_vehicle_history` | Sends an approval request or issues a document and charges the full price · 차량 통합이력조회 인증 요청·전액 결제 |
| `get_vehicle_history` | Returns the prepaid result; first delivery free, 30P each from the second · 차량 통합이력조회 결과 1회 무료, 2회부터 20P |
| `req_income_bundle` | Sends an approval request or issues a document and charges the full price · 소득 통합조회 인증 요청·전액 결제 |
| `get_income_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 소득 통합조회 결과 1회 무료, 2회부터 20P |
| `req_tax_bundle` | Sends an approval request or issues a document and charges the full price · 국세 신고·납부 통합조회 인증 요청·전액 결제 |
| `get_tax_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 국세 신고·납부 통합조회 결과 1회 무료, 2회부터 20P |
| `req_housing_bundle` | Sends an approval request or issues a document and charges the full price · 주택금융 통합조회 인증 요청·전액 결제 |
| `get_housing_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 주택금융 통합조회 결과 1회 무료, 2회부터 20P |
| `req_license_bundle` | Sends an approval request or issues a document and charges the full price · 운전·차량 행정 통합조회 인증 요청·전액 결제 |
| `get_license_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 운전·차량 행정 통합조회 결과 1회 무료, 2회부터 20P |
| `req_nhis_bundle` | Sends an approval request or issues a document and charges the full price · 건강보험 통합조회·발급 인증 요청·전액 결제 |
| `get_nhis_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 건강보험 통합조회·발급 결과 1회 무료, 2회부터 20P |
| `req_family_cert_bundle` | Sends an approval request or issues a document and charges the full price · 가족관계 증명서 통합발급 인증 요청·전액 결제 |
| `get_family_cert_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 가족관계 증명서 통합발급 결과 1회 무료, 2회부터 20P |
| `req_nps_cert_bundle` | Sends an approval request or issues a document and charges the full price · 국민연금 증명서 통합발급 인증 요청·전액 결제 |
| `get_nps_cert_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 국민연금 증명서 통합발급 결과 1회 무료, 2회부터 20P |
| `req_nps_insolvency_bundle` | Sends an approval request or issues a document and charges the full price · 개인회생 국민연금 증빙 통합발급 인증 요청·전액 결제 |
| `get_nps_insolvency_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 개인회생 국민연금 증빙 통합발급 결과 1회 무료, 2회부터 20P |
| `req_gov24_bundle` | Sends an approval request or issues a document and charges the full price · 민원서류 통합조회 인증 요청·전액 결제 |
| `get_gov24_bundle` | Returns the prepaid result; first delivery free, 30P each from the second · 민원서류 통합조회 결과 1회 무료, 2회부터 20P |
| `req_pkg_driver_hiring_check` | Sends an approval request or issues a document and charges the full price · 운전직 채용 패키지 인증 요청·전액 결제 |
| `get_pkg_driver_hiring_check` | Returns the prepaid result; first delivery free, 30P each from the second · 운전직 채용 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_career_verification` | Sends an approval request or issues a document and charges the full price · 경력 검증 패키지 인증 요청·전액 결제 |
| `get_pkg_career_verification` | Returns the prepaid result; first delivery free, 30P each from the second · 경력 검증 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_year_end_tax_check` | Sends an approval request or issues a document and charges the full price · 연말정산·종소세 패키지 인증 요청·전액 결제 |
| `get_pkg_year_end_tax_check` | Returns the prepaid result; first delivery free, 30P each from the second · 연말정산·종소세 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_personal_rehabilitation_check` | Sends an approval request or issues a document and charges the full price · 개인회생·파산 신청 패키지 인증 요청·전액 결제 |
| `get_pkg_personal_rehabilitation_check` | Returns the prepaid result; first delivery free, 30P each from the second · 개인회생·파산 신청 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_business_loan_check` | Sends an approval request or issues a document and charges the full price · 사업자 대출·정책자금 패키지 인증 요청·전액 결제 |
| `get_pkg_business_loan_check` | Returns the prepaid result; first delivery free, 30P each from the second · 사업자 대출·정책자금 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_business_closure_check` | Sends an approval request or issues a document and charges the full price · 폐업 정리 패키지 인증 요청·전액 결제 |
| `get_pkg_business_closure_check` | Returns the prepaid result; first delivery free, 30P each from the second · 폐업 정리 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_rental_eligibility_check` | Sends an approval request or issues a document and charges the full price · 대여 자격 확인 패키지 인증 요청·전액 결제 |
| `get_pkg_rental_eligibility_check` | Returns the prepaid result; first delivery free, 30P each from the second · 대여 자격 확인 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_traffic_accident_check` | Sends an approval request or issues a document and charges the full price · 교통사고 처리 패키지 인증 요청·전액 결제 |
| `get_pkg_traffic_accident_check` | Returns the prepaid result; first delivery free, 30P each from the second · 교통사고 처리 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_healthcare_check` | Sends an approval request or issues a document and charges the full price · 헬스케어 조회 패키지 인증 요청·전액 결제 |
| `get_pkg_healthcare_check` | Returns the prepaid result; first delivery free, 30P each from the second · 헬스케어 조회 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_vat_filing_check` | Sends an approval request or issues a document and charges the full price · 부가가치세 통합 조회 패키지 인증 요청·전액 결제 |
| `get_pkg_vat_filing_check` | Returns the prepaid result; first delivery free, 30P each from the second · 부가가치세 통합 조회 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_franchise_sales_check` | Sends an approval request or issues a document and charges the full price · 가맹점 매출 정산 패키지 인증 요청·전액 결제 |
| `get_pkg_franchise_sales_check` | Returns the prepaid result; first delivery free, 30P each from the second · 가맹점 매출 정산 패키지 결과 1회 무료, 2회부터 20P |
| `req_pkg_counterparty_docs_check` | Sends an approval request or issues a document and charges the full price · 거래처 검증 서류 패키지 인증 요청·전액 결제 |
| `get_pkg_counterparty_docs_check` | Returns the prepaid result; first delivery free, 30P each from the second · 거래처 검증 서류 패키지 결과 1회 무료, 2회부터 20P |
| `registry_ai_analysis` | Charges points on success · 등기부등본 AI 권리분석·성공 시 과금 |
| `court_auction_rights_ai_request` | Starts an auction rights analysis from your own registry certificates and charges the analysis fee · 경매 물건 권리분석 접수(등기 직접 입력)·분석료 결제 |
| `court_auction_rights_ai_result` | Returns the prepaid analysis; first delivery free, 30P each from the second · 분석 결과 1회 무료, 2회부터 30P |
| `court_auction_total_ai_request` | Retrieves registry certificates for the auction item and charges registry and analysis fees up front · 등기 열람·발급과 분석료 전액 결제 |
| `court_auction_total_ai_result` | Returns the prepaid analysis; first delivery free, 30P each from the second · 분석 결과 1회 무료, 2회부터 30P |
| `registry_realestate_ai` | Charges the full price at submission; first result free, 30P each from the second · 부동산 등기 열람 + AI 권리분석·접수 때 전액 결제, 결과 1회 무료 |
| `iros_monitor_register` | Prepays a monitoring period · 등기 변동 모니터링 기간 선결제 등록 |

현재 목소리는 `tts_gemini_voices` 또는 `tts_openai_voices`로 조회합니다.

TTS 입력은 정규화 사용 시 최대 2,000자, 끄면 8,000자입니다. 완성된 MP3와 ASS 자막은 서로 독립된 1회용 원본이므로, 결과를 저장할 준비가 된 뒤 `tts_jobs_result`와 `tts_jobs_subtitles`를 각각 한 번만 호출하세요.

정규화는 기본 켜짐이며 발음을 다듬는 스킬 요금이 추가됩니다. `normalize_text: false`(SDK `normalizeText: false`)로 실행과 요금을 끕니다. 스킬 최종가는 기본요금(판매자 금액·기본 수수료) + 실제 AI 사용료입니다. 정규화 실패는 제작을 중단하며, 서버의 최종 제작 실패는 정규화까지 전액 환불합니다. ASS에는 원문을 표시합니다.

Normalization is on by default and adds a skill charge. Set `normalize_text: false` (SDK `normalizeText: false`) to skip execution and billing. The skill price is its base fee (seller amount and base commission) plus the actual AI usage fee. Normalization failure stops synthesis; final server/provider failures refund normalization as well. ASS preserves the original spelling.

### Try it with curl / curl로 바로 확인

```bash
# Tool list — no key needed / 인증 불필요
curl -X POST "https://apick.app/mcp/business" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'

# Business lookup / 사업자 조회
curl -X POST "https://apick.app/mcp/business" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"biz_detail","arguments":{"biz_no":"4398700761"}}}'
```

More in [`examples/`](examples). 더 많은 예시는 [`examples/`](examples).

### stdio bridge options / 브릿지 옵션

```bash
npx -y apick-mcp --server business     # one server / 특정 서버만
npx -y apick-mcp --help
```

| Variable 환경변수 | Default | Meaning 설명 |
| --- | --- | --- |
| `APICK_API_KEY` | — | License key. Optional for discovery, required for calls · 인증키. 탐색은 없어도 되고 호출에 필요 |
| `APICK_MCP_SERVER` | `all` | Same as `--server` · `--server`와 동일 |
| `APICK_MCP_URL` | `https://apick.app/mcp` | Base URL override · 기본 URL 변경 |

---

<!-- product-reference:start -->
## 상품별 사용법·응답 샘플 / Usage and sample responses per product

[![가입부터 첫 호출까지 4단계](https://raw.githubusercontent.com/lead788/apick-mcp/main/assets/flow.png)](https://apick.app/?utm_source=github&utm_medium=readme&utm_campaign=apick-mcp)

[![무료 포인트와 무료 체험 안내](https://raw.githubusercontent.com/lead788/apick-mcp/main/assets/free-start.png)](https://apick.app/?utm_source=github&utm_medium=readme&utm_campaign=apick-mcp)

기능 하나마다 **사용법, 입력값(한·영 설명), 응답 샘플(개인정보·키 가림), 응답 필드, 오류**를 정리한 문서가 있습니다. 샘플은 개발가이드의 가상 예시입니다. / Each feature has a guide with **usage, inputs (Korean and English), a sample response (personal data and keys masked), response fields and errors**. Samples are fictional examples from the developer guide.

가장 많이 쓰는 호출 예 / Most common call:

```bash
curl -X POST https://apick.app/rest/biz_detail \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"biz_no":"1234567890"}'
```

요금 없이 형식만 보려면 주소 끝에 `/test` 를 붙입니다. / Append `/test` to the URL to see the format without being charged.

| 기능 | Feature | 문서 Guide |
| --- | --- | --- |
| 계좌 예금주 조회 | Korean bank account holder lookup | [korean-account-holder](https://github.com/lead788/apick-mcp/blob/main/reference/korean-account-holder.md) |
| 신분증 진위확인 | Korean ID card authenticity verification | [korean-id-verify](https://github.com/lead788/apick-mcp/blob/main/reference/korean-id-verify.md) |
| 법인등기부등본 검색·열람·발급 | Korean corporate registry search and issuance | [korean-corp-registry](https://github.com/lead788/apick-mcp/blob/main/reference/korean-corp-registry.md) |
| 부동산 등기부등본 검색·열람·발급 | Korean real estate registry search and issuance | [korean-realestate-registry](https://github.com/lead788/apick-mcp/blob/main/reference/korean-realestate-registry.md) |
| 사업자 상세정보 조회 | Korean business detail lookup | [korean-biz-detail](https://github.com/lead788/apick-mcp/blob/main/reference/korean-biz-detail.md) |
| 1원 인증 계좌 소유 확인 | Korean 1 won account ownership verification | [korean-transfer-1won](https://github.com/lead788/apick-mcp/blob/main/reference/korean-transfer-1won.md) |
| 실명 확인(이름·주민번호 일치) | Korean real-name verification by name and resident number | [korean-name-rrn-verify](https://github.com/lead788/apick-mcp/blob/main/reference/korean-name-rrn-verify.md) |
| 신분증 이미지 판독·마스킹 | Korean ID document reading and masking | [korean-id-masking](https://github.com/lead788/apick-mcp/blob/main/reference/korean-id-masking.md) |
| 벤처기업 확인 | Korean venture company verification | [korean-venture-check](https://github.com/lead788/apick-mcp/blob/main/reference/korean-venture-check.md) |
| 범용 문서 OCR | Korean document OCR | [korean-ocr](https://github.com/lead788/apick-mcp/blob/main/reference/korean-ocr.md) |
| 신분증 OCR | Korean ID card OCR | [korean-id-ocr](https://github.com/lead788/apick-mcp/blob/main/reference/korean-id-ocr.md) |
| 신분증 이미지 진위확인 | Korean ID image authenticity verification | [korean-id-image-verify](https://github.com/lead788/apick-mcp/blob/main/reference/korean-id-image-verify.md) |
| 차량 이력·자동차등록원부 조회 | Korean vehicle history and registration document lookup | [korean-vehicle-history](https://github.com/lead788/apick-mcp/blob/main/reference/korean-vehicle-history.md) |
| 전화번호 유효성·스팸 확인 | Korean phone number validation and spam check | [korean-phone-validator](https://github.com/lead788/apick-mcp/blob/main/reference/korean-phone-validator.md) |
| 건축물대장 조회 | Korean building register lookup | [korean-building-register](https://github.com/lead788/apick-mcp/blob/main/reference/korean-building-register.md) |
| URL 마크다운 변환 | URL to Markdown converter | [korean-url-to-markdown](https://github.com/lead788/apick-mcp/blob/main/reference/korean-url-to-markdown.md) |
| 재직·고용 이력 조회 | Korean employment history lookup | [korean-employment-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-employment-cert.md) |
| 구글 검색 결과 조회 | Google search results API | [korean-google-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-google-search.md) |
| 사업자등록증명 발급 | Korean business registration certificate issuance | [korean-biz-registration-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-biz-registration-cert.md) |
| 개인통관고유부호 조회 | Korean personal customs clearance code lookup | [korean-pccc](https://github.com/lead788/apick-mcp/blob/main/reference/korean-pccc.md) |
| 기업 재무정보 조회 | Korean corporate financials lookup | [korean-corp-finance](https://github.com/lead788/apick-mcp/blob/main/reference/korean-corp-finance.md) |
| 택배 배송조회 | Korean parcel tracking | [korean-parcel-tracking](https://github.com/lead788/apick-mcp/blob/main/reference/korean-parcel-tracking.md) |
| 납세·납부 이력 조회 | Korean tax payment history lookup | [korean-tax-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-tax-cert.md) |
| 토지대장 조회 | Korean land register lookup | [korean-land-register](https://github.com/lead788/apick-mcp/blob/main/reference/korean-land-register.md) |
| 소득 내역 조회 | Korean income by payer lookup | [korean-income-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-income-cert.md) |
| 주소 좌표 변환 | Korean address geocoding | [korean-geocode](https://github.com/lead788/apick-mcp/blob/main/reference/korean-geocode.md) |
| 통신판매업 신고 조회 | Korean e-commerce business registration lookup | [korean-ecommerce-registration](https://github.com/lead788/apick-mcp/blob/main/reference/korean-ecommerce-registration.md) |
| 부정당제재 업체 조회 | Korean debarred company check | [korean-debarred-company](https://github.com/lead788/apick-mcp/blob/main/reference/korean-debarred-company.md) |
| 기업 공시·재무 분석 | Korean corporate disclosure and financials | [korean-corp-disclosure](https://github.com/lead788/apick-mcp/blob/main/reference/korean-corp-disclosure.md) |
| 입찰 공고·낙찰 분석 | Korean public bid notice and award analysis | [korean-bid-notice](https://github.com/lead788/apick-mcp/blob/main/reference/korean-bid-notice.md) |
| 자동차 리콜 조회 | Korean vehicle recall check | [korean-vehicle-recall](https://github.com/lead788/apick-mcp/blob/main/reference/korean-vehicle-recall.md) |
| 자동차세 계산 | Korean vehicle tax calculator | [korean-vehicle-tax-calc](https://github.com/lead788/apick-mcp/blob/main/reference/korean-vehicle-tax-calc.md) |
| 차량 침수·폐차 이력 조회 | Korean vehicle flood and scrapping history check | [korean-car-flooding-check](https://github.com/lead788/apick-mcp/blob/main/reference/korean-car-flooding-check.md) |
| 차량 제원·부품 정보 | Korean vehicle catalog, emission and parts data | [korean-vehicle-data](https://github.com/lead788/apick-mcp/blob/main/reference/korean-vehicle-data.md) |
| 부동산 실거래가·전월세 시세 | Korean real estate trade and rent prices | [korean-real-estate-trade](https://github.com/lead788/apick-mcp/blob/main/reference/korean-real-estate-trade.md) |
| 공시가격·기준시가 조회 | Korean official property price lookup | [korean-public-price](https://github.com/lead788/apick-mcp/blob/main/reference/korean-public-price.md) |
| 법원경매 물건 조회 | Korean court auction search | [korean-court-auction](https://github.com/lead788/apick-mcp/blob/main/reference/korean-court-auction.md) |
| 도로명주소 검색 | Korean road-name address search | [korean-address-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-address-search.md) |
| 환율 조회 | Korean exchange rate lookup | [korean-exchange-rate](https://github.com/lead788/apick-mcp/blob/main/reference/korean-exchange-rate.md) |
| 대출·국제 금리 조회 | Korean loan and international interest rates | [korean-interest-rate](https://github.com/lead788/apick-mcp/blob/main/reference/korean-interest-rate.md) |
| 암호화폐 시세·김치프리미엄 | Korean crypto market prices and kimchi premium | [korean-crypto-market](https://github.com/lead788/apick-mcp/blob/main/reference/korean-crypto-market.md) |
| 공휴일·특일 조회 | Korean public holiday lookup | [korean-holiday](https://github.com/lead788/apick-mcp/blob/main/reference/korean-holiday.md) |
| 이메일 유효성·위험도 검사 | Korean email validation and risk check | [korean-email-validator](https://github.com/lead788/apick-mcp/blob/main/reference/korean-email-validator.md) |
| 도메인 WHOIS·IP 조회 | Domain WHOIS and IP lookup | [korean-domain-whois](https://github.com/lead788/apick-mcp/blob/main/reference/korean-domain-whois.md) |
| IP 평판·위험도 조회 | IP reputation and risk lookup | [korean-ip-intel](https://github.com/lead788/apick-mcp/blob/main/reference/korean-ip-intel.md) |
| URL 화면캡처·HTML 추출 | URL screenshot and HTML extraction | [korean-url-screenshot](https://github.com/lead788/apick-mcp/blob/main/reference/korean-url-screenshot.md) |
| PDF·문서 변환 | PDF and document conversion | [korean-pdf-tools](https://github.com/lead788/apick-mcp/blob/main/reference/korean-pdf-tools.md) |
| 음성 텍스트 변환(STT) | Korean speech-to-text | [korean-stt](https://github.com/lead788/apick-mcp/blob/main/reference/korean-stt.md) |
| 텍스트 요약·다듬기 | Korean text summarization and polishing | [korean-text-summary](https://github.com/lead788/apick-mcp/blob/main/reference/korean-text-summary.md) |
| 얼굴 인식·유사도·모자이크 | Face detection, similarity and blur | [korean-face-compare](https://github.com/lead788/apick-mcp/blob/main/reference/korean-face-compare.md) |
| 결제카드·사업자 서류 판독(OCR) | Payment card and business document OCR | [korean-card-ocr](https://github.com/lead788/apick-mcp/blob/main/reference/korean-card-ocr.md) |
| 하이패스 미납 조회 | Korean Hi-Pass unpaid toll check | [korean-hipass-unpaid](https://github.com/lead788/apick-mcp/blob/main/reference/korean-hipass-unpaid.md) |
| 연금 가입·납부 증명서 발급 | Korean pension enrollment and payment certificates | [korean-pension-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-pension-cert.md) |
| 연금 가입·경력·수급 내역 조회 | Korean pension history and benefit records | [korean-pension-history](https://github.com/lead788/apick-mcp/blob/main/reference/korean-pension-history.md) |
| 보험료 납부·사업장 부과 내역 조회 | Korean insurance premium and workplace charge records | [korean-insurance-premium-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-insurance-premium-cert.md) |
| 납세증명·소득금액증명 등 세금 증명서 | Korean tax clearance and income certificates | [korean-tax-clearance-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-tax-clearance-cert.md) |
| 현금영수증 발급·소득공제 내역 조회 | Korean cash receipt records | [korean-cash-receipt](https://github.com/lead788/apick-mcp/blob/main/reference/korean-cash-receipt.md) |
| 전자세금계산서 매입·매출 조회 | Korean electronic tax invoice records | [korean-etax-invoice](https://github.com/lead788/apick-mcp/blob/main/reference/korean-etax-invoice.md) |
| 사업자 매출·매입 내역 조회 | Korean business sales and purchase records | [korean-business-sales-purchase](https://github.com/lead788/apick-mcp/blob/main/reference/korean-business-sales-purchase.md) |
| 개인 소득·신고 내역 조회 | Korean personal income and tax filing records | [korean-personal-tax-records](https://github.com/lead788/apick-mcp/blob/main/reference/korean-personal-tax-records.md) |
| 운전면허·무사고·과태료 조회 | Korean driver license and traffic record check | [korean-driver-license-check](https://github.com/lead788/apick-mcp/blob/main/reference/korean-driver-license-check.md) |
| 주택금융 대출·보증 내역 조회 | Korean housing finance records | [korean-housing-finance](https://github.com/lead788/apick-mcp/blob/main/reference/korean-housing-finance.md) |
| 가족관계·기본·혼인관계 증명서 | Korean family relation certificates | [korean-family-cert](https://github.com/lead788/apick-mcp/blob/main/reference/korean-family-cert.md) |
| 주민등록 등본·초본 발급 | Korean resident registration certificates | [korean-resident-registration](https://github.com/lead788/apick-mcp/blob/main/reference/korean-resident-registration.md) |
| 병적·여권·출입국 등 생활 행정 증명 | Korean civil records and certificates | [korean-life-records](https://github.com/lead788/apick-mcp/blob/main/reference/korean-life-records.md) |
| 채용·대출·회생·폐업 패키지 조회 | Korean hiring, loan and closure check packages | [korean-verification-packages](https://github.com/lead788/apick-mcp/blob/main/reference/korean-verification-packages.md) |
| 구글 이미지·뉴스·쇼핑·지도 검색과 순위 확인 | Google image, news, shopping and maps search with rank check | [korean-google-media-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-google-media-search.md) |
| 이미지로 검색하는 역검색 | Reverse image search | [korean-reverse-image-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-reverse-image-search.md) |
| 이미지 유해성 탐지와 유사도 비교 | Image moderation and similarity | [korean-image-moderation](https://github.com/lead788/apick-mcp/blob/main/reference/korean-image-moderation.md) |
| 사업자 통합 검색 | Korean business search | [korean-biz-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-biz-search.md) |
| 서식 자동 작성과 AI 채우기 | Form document auto-fill | [korean-form-document](https://github.com/lead788/apick-mcp/blob/main/reference/korean-form-document.md) |
| 증명서·세금계산서·등기 발급 진위 확인 | Certificate and tax invoice authenticity check | [korean-tax-verify](https://github.com/lead788/apick-mcp/blob/main/reference/korean-tax-verify.md) |
| AI 영상 생성(텍스트·이미지 투 비디오) | AI video generation from text and images | [korean-ai-video](https://github.com/lead788/apick-mcp/blob/main/reference/korean-ai-video.md) |
| 부동산·법인 등기 변동 감시 알림 | Korean real estate and corporate registry change monitoring | [korean-registry-watch](https://github.com/lead788/apick-mcp/blob/main/reference/korean-registry-watch.md) |
| 부동산종합보고서 PDF 자동 생성 | Korean real estate comprehensive report PDF generator | [korean-realestate-report](https://github.com/lead788/apick-mcp/blob/main/reference/korean-realestate-report.md) |
| 사업자 통합 검색·시장 통계 | Korean business search and market statistics | [korean-business-search-pro](https://github.com/lead788/apick-mcp/blob/main/reference/korean-business-search-pro.md) |
| 연락처 보유 사업자 검색 | Korean business search with contact info | [korean-business-leads](https://github.com/lead788/apick-mcp/blob/main/reference/korean-business-leads.md) |
| 온라인 셀러·쇼핑몰 사업자 검색 | Korean online seller and e-commerce business search | [korean-online-seller-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-online-seller-search.md) |
| 신설·휴폐업 사업자 변동 검색 | Korean newly opened and closed business search | [korean-new-closed-business](https://github.com/lead788/apick-mcp/blob/main/reference/korean-new-closed-business.md) |
| 업종별 사업자 검색(외식·의료·교육·제조 등) | Korean business search by industry | [korean-industry-business-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-industry-business-search.md) |
| 지역·반경·규모별 사업자 검색 | Korean business search by region, radius and size | [korean-business-by-area](https://github.com/lead788/apick-mcp/blob/main/reference/korean-business-by-area.md) |
| 토지 종합 분석·입지 분석 | Korean land analysis and site analysis | [korean-land-analysis](https://github.com/lead788/apick-mcp/blob/main/reference/korean-land-analysis.md) |
| 법원 경매 문서 조회 | Korean court auction documents | [korean-court-auction-docs](https://github.com/lead788/apick-mcp/blob/main/reference/korean-court-auction-docs.md) |
| 건축물대장 초본 발급 | Korean building register extract issuance | [korean-building-register-issue](https://github.com/lead788/apick-mcp/blob/main/reference/korean-building-register-issue.md) |
| 연금 증명서 통합·개인회생 증빙 | Korean pension certificate bundles | [korean-pension-certificates](https://github.com/lead788/apick-mcp/blob/main/reference/korean-pension-certificates.md) |
| 전자세금계산서 거래처·품목 목록 조회 | Korean e-tax invoice partner and item lists | [korean-tax-invoice-partners](https://github.com/lead788/apick-mcp/blob/main/reference/korean-tax-invoice-partners.md) |
| 자격 확인서 진위확인 | Korean qualification certificate verification | [korean-qualification-verify](https://github.com/lead788/apick-mcp/blob/main/reference/korean-qualification-verify.md) |
| 여권 텍스트 추출(OCR) | Korean passport OCR | [korean-passport-ocr](https://github.com/lead788/apick-mcp/blob/main/reference/korean-passport-ocr.md) |
| 외국인등록증 텍스트 추출(OCR) | Korean alien registration card OCR | [korean-foreigner-id-ocr](https://github.com/lead788/apick-mcp/blob/main/reference/korean-foreigner-id-ocr.md) |
| 주민등록등본 텍스트 추출(OCR) | Korean resident register OCR | [korean-resident-register-ocr](https://github.com/lead788/apick-mcp/blob/main/reference/korean-resident-register-ocr.md) |
| 등본·외국인등록증 진위 확인(이미지·PDF) | Korean document authenticity check from image or PDF | [korean-document-authenticity](https://github.com/lead788/apick-mcp/blob/main/reference/korean-document-authenticity.md) |
| JSON·base64 변환(엑셀·이미지) | JSON to Excel and base64 to image converter | [korean-excel-converter](https://github.com/lead788/apick-mcp/blob/main/reference/korean-excel-converter.md) |
| 동영상 MP3 추출·썸네일·워드클라우드 | Video audio extraction, thumbnails and word clouds | [korean-video-tools](https://github.com/lead788/apick-mcp/blob/main/reference/korean-video-tools.md) |
| 이미지·PDF 워터마크 삽입과 조회 | Image and PDF watermarking | [korean-watermark](https://github.com/lead788/apick-mcp/blob/main/reference/korean-watermark.md) |
| eKYC 촬영 본인확인 | Korean eKYC selfie and ID verification | [korean-ekyc](https://github.com/lead788/apick-mcp/blob/main/reference/korean-ekyc.md) |
| LLM 채팅 API(모델 목록·대화) | Korean LLM chat API | [korean-llm-chat](https://github.com/lead788/apick-mcp/blob/main/reference/korean-llm-chat.md) |
| LLM 대화 세션 관리 | LLM conversation session management | [korean-chat-session](https://github.com/lead788/apick-mcp/blob/main/reference/korean-chat-session.md) |
| 한글 표기 정규화(숫자·단위 읽기) | Korean text normalization for speech | [korean-text-normalize](https://github.com/lead788/apick-mcp/blob/main/reference/korean-text-normalize.md) |
| AI 이미지 생성 | AI image generation | [korean-image-ai](https://github.com/lead788/apick-mcp/blob/main/reference/korean-image-ai.md) |
| 음성 변조 | Voice changer | [korean-voice-change](https://github.com/lead788/apick-mcp/blob/main/reference/korean-voice-change.md) |
| 주소 표준화·검색·품질 진단 | Korean address standardization and quality tools | [korean-address-tools](https://github.com/lead788/apick-mcp/blob/main/reference/korean-address-tools.md) |
| 좌표 변환·장소 검색 | Korean geocoding, reverse geocoding and place search | [korean-geocode-batch](https://github.com/lead788/apick-mcp/blob/main/reference/korean-geocode-batch.md) |
| 거리·면적 측량과 행정구역 경계 분석 | Distance, area and district boundary analysis | [korean-geo-measure](https://github.com/lead788/apick-mcp/blob/main/reference/korean-geo-measure.md) |
| 입지 점수·주변 생활시설 분석 | Location score and neighborhood amenity analysis | [korean-location-score](https://github.com/lead788/apick-mcp/blob/main/reference/korean-location-score.md) |
| 택배 배송조회(운송사 자동 인식) | Korean parcel tracking with automatic carrier detection | [korean-parcel-auto-tracking](https://github.com/lead788/apick-mcp/blob/main/reference/korean-parcel-auto-tracking.md) |
| 법원경매 분석(주소 역조회·예상 낙찰가·권리 요약) | Korean court auction analysis | [korean-court-auction-analysis](https://github.com/lead788/apick-mcp/blob/main/reference/korean-court-auction-analysis.md) |
| 가격 변동 감지·검색 순위 확인 | Price change watch and search rank check | [korean-commerce-watch](https://github.com/lead788/apick-mcp/blob/main/reference/korean-commerce-watch.md) |
| 웹페이지 캡처+텍스트 좌표·URL 유사도 비교 | Web page capture with text boxes and URL similarity | [korean-url-tools](https://github.com/lead788/apick-mcp/blob/main/reference/korean-url-tools.md) |
| 한국어 웹페이지 읽기 | Korean web page reader | [korean-web-reader](https://github.com/lead788/apick-mcp/blob/main/reference/korean-web-reader.md) |
| 한국어 웹 검색 | Korean web search | [korean-web-search](https://github.com/lead788/apick-mcp/blob/main/reference/korean-web-search.md) |
| 한국어 사이트 크롤링 | Korean site crawl and URL map | [korean-web-crawl](https://github.com/lead788/apick-mcp/blob/main/reference/korean-web-crawl.md) |
| 웹 구조화 추출·변경 감지 | Structured web extraction and change detection | [korean-web-extract](https://github.com/lead788/apick-mcp/blob/main/reference/korean-web-extract.md) |
| 한국 지원사업·채용·뉴스 피드 | Korean subsidy, hiring and news feeds | [korean-web-feeds](https://github.com/lead788/apick-mcp/blob/main/reference/korean-web-feeds.md) |

[![에이픽이 제공하는 API 분야](https://raw.githubusercontent.com/lead788/apick-mcp/main/assets/all-apis.png)](https://apick.app/all_products_list?utm_source=github&utm_medium=readme&utm_campaign=apick-mcp)

### 지금 시작하기 / Get started now

1. [무료 회원가입](https://apick.app/?utm_source=github&utm_medium=readme&utm_campaign=apick-mcp) — 승인·계약 없이 가입하면 무료 포인트가 지급됩니다. / Sign up with no approval or contract; free points are granted.
2. 인증키를 발급받아 `/test` 로 무료 체험한 뒤 실제 호출로 전환합니다. / Get your key, try `/test` for free, then switch to real calls.
3. 더 쓰고 싶을 때만 사이트에서 포인트를 충전합니다. 월 고정비 없이 쓴 만큼만 차감되고 같은 키로 모든 API를 씁니다. / Top up only when you need more — no monthly fee, one key for every API.

**[→ 에이픽에서 무료로 시작하기 / Start free at APICK](https://apick.app/?utm_source=github&utm_medium=readme&utm_campaign=apick-mcp)**

<!-- product-reference:end -->

## 에이픽이 지원하는 전체 상품 (722개)

에이픽의 모든 상품은 **같은 인증키 하나**로 쓸 수 있습니다. 상품마다 이용 방법은 세 가지입니다.

| 이용 방법 | 안내 |
| --- | --- |
| 기능별 패키지 | 아래 표의 "기능별 패키지"에 있는 상품은 `npm install <패키지>` 로 설치해 바로 씁니다. 저장소는 `https://github.com/lead788/<패키지>` 입니다. |
| 통합 SDK [`apick-api`](https://www.npmjs.com/package/apick-api) · AI 도구 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) | 별도 패키지가 없는 상품을 포함해 **모든 상품**을 쓸 수 있습니다. 코드에서는 `apick-api`, Claude·Cursor 같은 AI 에이전트에서는 `apick-mcp` 를 쓰세요. |
| REST API | 어떤 언어에서든 HTTP 로 **모든 상품**을 호출합니다. [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=npm&utm_medium=apick-mcp&utm_campaign=apick-mcp)와 [전체 상품 목록](https://apick.app/all_products_list?utm_source=npm&utm_medium=apick-mcp&utm_campaign=apick-mcp)에서 입력값과 응답을 확인하세요. |

기능별 패키지 109종을 한곳에 모은 목록은 [awesome-korean-api](https://github.com/lead788/awesome-korean-api) 에서도 볼 수 있습니다. 패키지가 없는 상품도 `apick-api`·`apick-mcp`·REST API 로 같은 요금에 쓸 수 있습니다.

<details>
<summary><b>계좌·본인 확인 (171개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 전자세금계산서 발급사실 확인<br>[`korean-id-verify`](https://www.npmjs.com/package/korean-id-verify) — (텍스트) 주민등록증 진위 확인, (텍스트) 운전면허증 진위 확인, (텍스트) 여권 진위 확인, (텍스트) 주민등록등본 진위 확인, (텍스트) 외국인등록증 진위 확인<br>[`korean-id-image-verify`](https://www.npmjs.com/package/korean-id-image-verify) — (이미지·PDF) 주민등록증 진위 확인, (이미지·PDF) 운전면허증 진위 확인, (이미지·PDF) 여권 진위 확인<br>[`korean-document-authenticity`](https://www.npmjs.com/package/korean-document-authenticity) — (이미지·PDF) 주민등록등본 진위 확인, (이미지·PDF) 외국인등록증 진위 확인<br>[`korean-name-rrn-verify`](https://www.npmjs.com/package/korean-name-rrn-verify) — 성명/주민등록번호 실명확인 | - |
| 금융 | [`korean-transfer-1won`](https://www.npmjs.com/package/korean-transfer-1won) — 1원 인증<br>[`korean-interest-rate`](https://www.npmjs.com/package/korean-interest-rate) — 대출금리 조회, 국제금리 조회<br>[`korean-account-holder`](https://www.npmjs.com/package/korean-account-holder) — 계좌 예금주 실명 조회, 은행코드 조회 | KB국민카드 법인카드 이용대금명세서 조회 · KB국민카드 법인카드 결제예정내역 조회 · KB국민카드 법인카드 연체현황 조회 · KB국민카드 법인카드 월별사용액 조회 · KB국민카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용대금명세서 조회 · 하나카드 법인카드 결제예정내역 조회 · 하나카드 법인카드 연체현황 조회 · 하나카드 법인카드 월별사용액 조회 · 하나카드 법인카드 매입전표 조회 · 신한카드 법인카드 이용대금명세서 조회 · 신한카드 법인카드 결제예정내역 조회 · 신한카드 법인카드 연체현황 조회 · 신한카드 법인카드 월별사용액 조회 · 신한카드 법인카드 매입전표 조회 · 롯데카드 법인카드 이용대금명세서 조회 · 롯데카드 법인카드 결제예정내역 조회 · 롯데카드 법인카드 연체현황 조회 · 롯데카드 법인카드 월별사용액 조회 · 롯데카드 법인카드 매입전표 조회 · 우리카드 법인카드 이용대금명세서 조회 · 우리카드 법인카드 결제예정내역 조회 · 우리카드 법인카드 연체현황 조회 · 우리카드 법인카드 월별사용액 조회 · 우리카드 법인카드 매입전표 조회 · NH농협카드 법인카드 이용대금명세서 조회 · NH농협카드 법인카드 결제예정내역 조회 · NH농협카드 법인카드 연체현황 조회 · NH농협카드 법인카드 월별사용액 조회 · NH농협카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용내역상세 조회 · 신한카드 법인카드 이용내역상세 조회 · 롯데카드 법인카드 이용내역상세 조회 · 우리카드 법인카드 이용내역상세 조회 · NH농협카드 법인카드 이용내역상세 조회 · BC카드 법인카드 이용내역상세 조회 · 국민은행 계좌목록 조회 · 국민은행 계좌 거래내역 조회 · 국민은행 기업 계좌목록 조회 · 국민은행 기업 계좌 거래내역 조회 · IBK기업은행 계좌목록 조회 · IBK기업은행 계좌 거래내역 조회 · IBK기업은행 기업 계좌목록 조회 · IBK기업은행 기업 계좌 거래내역 조회 · 하나은행 계좌목록 조회 · 하나은행 계좌 거래내역 조회 · 하나은행 기업 계좌목록 조회 · 하나은행 기업 계좌 거래내역 조회 · NH농협은행 계좌목록 조회 · NH농협은행 계좌 거래내역 조회 · KB국민은행 계좌 상세정보 조회 · KB국민은행 기업 계좌 상세정보 조회 · IBK기업은행 계좌 상세내역 조회 · IBK기업은행 기업 계좌 상세내역 조회 · 하나은행 계좌 상세정보 조회 · 하나은행 기업 계좌 상세정보 조회 · NH농협은행 계좌 상세정보 조회 · KB국민은행 이체한도 조회 · 신한은행 기업 이체한도 조회 · 우리은행 기업 이체한도 조회 · NH농협은행 기업 이체한도 조회 · BC카드 법인카드 한도 조회 · 신한카드 법인카드 한도 조회 · 하나카드 법인카드 한도 조회 · 하나은행 기업 법인카드 한도 조회 · 우리은행 기업 법인카드 한도 조회 · 신한은행 기업 법인카드 한도 조회 · 롯데카드 법인카드 목록 조회 · 롯데카드 법인카드 이용내역 조회 · 롯데카드 법인카드 한도 조회 · 우리카드 법인카드 목록 조회 · 우리카드 법인카드 이용내역 조회 · 우리카드 법인카드 한도 조회 · NH농협카드 법인카드 목록 조회 · NH농협카드 법인카드 이용내역 조회 · NH농협카드 법인카드 한도 조회 · KB국민은행 기업 이체한도 조회 · IBK기업은행 이체한도 조회 · IBK기업은행 기업 이체한도 조회 · 하나은행 출금가능금액·이체한도 조회 · 하나은행 기업 출금가능금액·이체한도 조회 · NH농협은행 이체한도 조회 · KB국민은행 통장사본 조회 · KB국민은행 기업 통장사본 조회 · IBK기업은행 통장사본 조회 · IBK기업은행 기업 통장사본 조회 · 하나은행 통장사본 조회 · 하나은행 기업 통장사본 조회 · NH농협은행 통장사본 조회 · KB국민은행 계좌·거래내역 통합 조회 · KB국민은행 기업 계좌·거래내역 통합 조회 · IBK기업은행 계좌·거래내역 통합 조회 · IBK기업은행 기업 계좌·거래내역 통합 조회 · 하나은행 계좌·거래내역 통합 조회 · 하나은행 기업 계좌·거래내역 통합 조회 · 신한은행 기업 계좌목록 조회 · 신한은행 기업 계좌 거래내역 조회 · 신한은행 기업 계좌 상세내역 조회 · 신한은행 기업 통장사본 조회 · 신한은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌목록 조회 · 우리은행 기업 계좌 거래내역 조회 · 우리은행 기업 계좌상세 조회 · NH농협은행 기업 계좌상세 조회 · NH농협은행 기업 통장사본 조회 · 우리은행 기업 통장사본 조회 · NH농협은행 기업 외화계좌 조회 · NH농협은행 기업 대출계좌 조회 · 우리은행 기업 외화계좌 조회 · 우리은행 기업 대출계좌 조회 · NH농협은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌·거래내역 통합 조회 · NH농협은행 기업 계좌목록 조회 · NH농협은행 기업 계좌 거래내역 조회 · NH농협은행 계좌·거래내역 통합 조회 · KB국민카드 법인카드 목록 조회 · KB국민카드 법인카드 한도 조회 · KB국민카드 법인카드 카드상세 조회 · KB국민카드 법인카드 이용내역 조회 · KB국민카드 법인카드 이용내역상세 조회 · BC카드 법인카드 목록 조회 · BC카드 법인카드 이용내역 조회 · 신한카드 법인카드 목록 조회 · 신한카드 법인카드 이용내역 조회 · 하나은행 기업 법인카드 목록·결제예정 조회 · 하나은행 기업 법인카드 승인내역 조회 · 하나카드 법인카드 목록 조회 · 하나카드 법인카드 이용내역 조회 · 신한은행 기업 법인카드 목록 조회 · 신한은행 기업 법인카드 이용내역 조회 · 우리은행 기업 법인카드 목록 조회 · IBK기업은행 법인카드 목록 조회 · IBK기업은행 법인카드 한도 조회 · IBK기업은행 법인카드 이용내역 조회 · IBK기업은행 법인카드 이용내역상세 조회 · IBK기업은행 법인카드 월별 결제금액 조회 · IBK기업은행 법인카드 이번 결제예정금액 조회 · IBK기업은행 법인카드 이용대금명세서 조회 · IBK기업은행 법인카드 연체현황 조회 · IBK기업은행 법인카드 매출표매입내역 조회 · IBK기업은행 법인카드 교통·하이패스 이용내역 조회 · 계좌 예금주 일치 확인 |
| 정보 조회 | [`korean-pccc`](https://www.npmjs.com/package/korean-pccc) — 개인통관고유부호, 개인통관고유부호 조회 | - |
| 유효성 검사 | [`korean-email-validator`](https://www.npmjs.com/package/korean-email-validator) — 이메일 유효성 검사, 이메일 위험도 일괄 검사<br>[`korean-phone-validator`](https://www.npmjs.com/package/korean-phone-validator) — 전화번호 유효성 검사, 스팸/광고/범죄 전화번호 조회 | - |
| 자격·진위확인 | [`korean-qualification-verify`](https://www.npmjs.com/package/korean-qualification-verify) — 자격 확인서 진위확인 조회 | - |
| 개인 검증·채용 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 운전직 채용 패키지 조회, 경력 검증 패키지 조회 | 헬스케어 조회 패키지 조회 · 휴대폰 판매 고객확인 패키지 조회 · 중고폰 매입·거래 검증 패키지 조회 |

</details>

<details>
<summary><b>사업자·기업·입찰 (158개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 입찰·조달 | [`korean-bid-notice`](https://www.npmjs.com/package/korean-bid-notice) — 입찰 기회 분석, 낙찰 경쟁 분석<br>[`korean-debarred-company`](https://www.npmjs.com/package/korean-debarred-company) — 부정당제재 업체 조회 | - |
| 기업·공시 | [`korean-corp-disclosure`](https://www.npmjs.com/package/korean-corp-disclosure) — 공시 이벤트 분석, 기업 스냅샷, 재무 건전성 분석<br>[`korean-corp-finance`](https://www.npmjs.com/package/korean-corp-finance) — 기업 재무정보 | 재무 추이 분석 · 주주·임원·자사주 현황 · 기업 종합 리포트 · 기업 개황 조회 |
| 부동산 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 매매 시장 분석, 전월세 시장 분석<br>[`korean-public-price`](https://www.npmjs.com/package/korean-public-price) — 공시가격 추이 분석, 상가·오피스텔 기준시가<br>[`korean-land-analysis`](https://www.npmjs.com/package/korean-land-analysis) — 토지 종합 분석, 주소·필지 입지 분석<br>[`korean-building-register`](https://www.npmjs.com/package/korean-building-register) — 건축물대장 조회, 건축물대장 등본 발급 접수<br>[`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 등기·증명서 발급확인, 국세 증명서 원본 확인<br>[`korean-court-auction`](https://www.npmjs.com/package/korean-court-auction) — 법원 경매 사건 조회, 법원 경매 목록 검색, 법원 경매 물건 사진, 법원 경매 신규·변경 피드<br>[`korean-court-auction-analysis`](https://www.npmjs.com/package/korean-court-auction-analysis) — 법원 경매 주소 역조회, 법원 경매 예상 낙찰가, 법원 경매 지역·용도 통계, 법원 경매 시세 비교, 법원 경매 권리관계 요약, 법원 경매 종합 보고서<br>[`korean-court-auction-docs`](https://www.npmjs.com/package/korean-court-auction-docs) — 법원 경매 문서<br>[`korean-building-register-issue`](https://www.npmjs.com/package/korean-building-register-issue) — 건축물대장 초본 발급 접수<br>[`korean-land-register`](https://www.npmjs.com/package/korean-land-register) — 토지(임야)대장 등본 발급 접수<br>[`korean-realestate-registry`](https://www.npmjs.com/package/korean-realestate-registry) — 부동산 등기 검색, 부동산 등기 열람·발급<br>[`korean-corp-registry`](https://www.npmjs.com/package/korean-corp-registry) — 법인 등기 검색, 법인 등기 열람·발급<br>[`korean-registry-watch`](https://www.npmjs.com/package/korean-registry-watch) — 등기 변동 모니터링<br>[`korean-realestate-report`](https://www.npmjs.com/package/korean-realestate-report) — 부동산종합보고서 | 법원 경매 AI 분석 · 법원 경매 입찰가 계산 · 공매 목록 검색 · 공매 신규·변경 피드 · 공매 과거 사건검색 · 공매 주소 역조회 · 공매 예상 낙찰가 · 공매 통계 · 공매 시세 비교 · 공매 종합 보고서 · 공매 입찰가 계산 · 공매 물건 사진 · 공매 문서 · 법원 경매 대량 일괄 분석 · 법원 경매 고객 브리핑 · 법원 경매 조건 맞춤 추천 · 법원 경매 물건 비교 분석 · 법원 경매 수익형 투자·대출 분석 · 법원 경매 시장 리포트 · 법원 경매 감정평가서 · 건축물 소유자 일치 확인 발급 접수 · 지적도 등본 발급 접수 · 임야도 등본 발급 접수 · 렌탈 설치지·계약지 확인 패키지 조회 · 경매 물건 권리분석(등기 직접 입력) · 경매 물건 토탈 권리분석(등기 발급 포함) · 등기부등본 AI 권리분석 · 부동산 등기 열람 + AI 권리분석 · 등기부등본 PDF 분석 · 등기부등본 위험 분석 · 전세·임대차 안전 점검 · 등기신청사건 처리현황 · 건축물 시가표준액 조회 · 주택 시가인정액 조회 · 부동산 거래사례 조회 · 건물 용도 확인(주거용·근생 여부) · 등기부 현재 소유자 일치 확인 · 근저당·전세권 잔존 확인(금액 합계) · 압류·가압류·경매 잔존 확인 · 전세 계약 전 등기부 점검 묶음 · 신탁 등기 여부 확인 · 공유(지분) 소유 여부 확인 · 건물 노후 여부 확인(사용승인 경과 연수) · 매매 계약 전 등기부 점검 묶음 · 건물 전유면적 확인(기준 면적 이상 여부) · 지역지구 지정 확인(용도지역·지구·구역) · 건물 내진설계 적용 확인 · 건물 주차·승강기 확인 · 매물 정보 자동완성 · 전세가율 확인 · 아파트 시세 추이 · 부동산 통합 조회 패키지 |
| 정보 조회 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 부동산 실거래가 조회 | - |
| 사업자 | [`korean-biz-detail`](https://www.npmjs.com/package/korean-biz-detail) — 사업자 정보 조회<br>[`korean-biz-search`](https://www.npmjs.com/package/korean-biz-search) — 사업자 통합 검색<br>[`korean-business-leads`](https://www.npmjs.com/package/korean-business-leads) — 마케팅 채널 사업자 검색, 휴대폰 번호 보유 사업자 검색, 이메일 보유 사업자 검색<br>[`korean-online-seller-search`](https://www.npmjs.com/package/korean-online-seller-search) — 온라인 셀러·쇼핑몰 사업자 검색<br>[`korean-new-closed-business`](https://www.npmjs.com/package/korean-new-closed-business) — 신설 사업자·법인 검색, 휴·폐업 변동 사업자 검색<br>[`korean-industry-business-search`](https://www.npmjs.com/package/korean-industry-business-search) — 외식·요식업 사업자 검색, 카페·디저트 사업자 검색, 병원·약국·의료기관 검색, 뷰티·미용·헬스 사업자 검색, 교육·학원·교습소 검색, 전국 등록공장·제조업 검색, IT·소프트웨어·스타트업 검색, 건설·건축·인테리어 사업자 검색, 부동산·공인중개사 검색<br>[`korean-business-by-area`](https://www.npmjs.com/package/korean-business-by-area) — 지역별 사업자 검색, 위치 반경 기반 사업자 검색, 근로자수·기업 규모별 검색<br>[`korean-business-search-pro`](https://www.npmjs.com/package/korean-business-search-pro) — 기업 재무·상장사 검색, 벤처기업·투자유치 기업 검색, 공공 입찰 참여 기업 검색, 사업자 통계·시장 분석 API<br>[`korean-venture-check`](https://www.npmjs.com/package/korean-venture-check) — 벤처기업 정보조회<br>[`korean-ecommerce-registration`](https://www.npmjs.com/package/korean-ecommerce-registration) — 통신판매업 신고 조회 | B2B 영업 리드 패키지 API · 거래처 목록 일괄 정제 · 주소 영업 이력 조회 · 사업장 인원 지표 조회 · 조달 실적 프로필 조회 · 개업·폐업 업체 조회 · 지역×업종 사업자 데이터 파일 · 기업 종합 분석 패키지 API · 상권·지역 분석 패키지 API · 거래처 컴플라이언스 리포트 · 부정당 제재 여부 확인(예/아니오) · 사업자 정상 영업 확인(예/아니오) · 사업자 대표자 일치 확인(예/아니오) · 거래처 온보딩 점검 묶음(영업·대표자·제재) · 세금계산서 발행 가능 판정 · 법인등기 요약 · 사업자 인허가 조회 · 조달청 계약 현황 조회 |
| 라이선스 정보 | - | 라이선스 정보 조회 · 이용내역 조회 · 결제내역 조회 |
| 기업·B2B | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 폐업 정리 패키지 조회 | 가맹점 매출 정산 패키지 조회 · 거래처 검증 서류 패키지 조회 · 온라인 판매업자 온보딩 패키지 조회 · 렌탈 법인·사업자 계약 검증 패키지 조회 |
| 사업자·금융 | - | 제재명단 조회(AML 스크리닝) |
| 사업 | - | 상권 밀도 확인 · 사업자 서류 유효 확인 |
| 상권 | - | 개폐업 추이 확인 · 업종 생존율 확인 · 공실 위험 확인 · 가게 영업상태 확인 · 상권 A/B 비교 · 신규 개업 확인 |
| 부동산·자동차 | - | 학교 기본정보·위치 조회 · 상권 업종 분석 · 경매 수익성 분석 · 지역 부동산 뉴스 |

</details>

<details>
<summary><b>차량 (42개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 자동차 | [`korean-car-flooding-check`](https://www.npmjs.com/package/korean-car-flooding-check) — 차량 침수차 여부 조회, 차량 폐차사고처리 여부 조회<br>[`korean-vehicle-data`](https://www.npmjs.com/package/korean-vehicle-data) — 차종별 차량정보 조회, 차량목록 조회, 배출가스 인증정보 조회, 차량 부품정보 조회, 차량 부품 품번 조회<br>[`korean-vehicle-history`](https://www.npmjs.com/package/korean-vehicle-history) — 자동차등록원부 발급 접수, 차량 통합이력 조회<br>[`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전경력증명서 발급 접수, 대여 자격 확인 패키지 조회, 교통사고 처리 패키지 조회<br>[`korean-vehicle-recall`](https://www.npmjs.com/package/korean-vehicle-recall) — 자동차 리콜 여부<br>[`korean-hipass-unpaid`](https://www.npmjs.com/package/korean-hipass-unpaid) — 하이패스 미납 여부<br>[`korean-vehicle-tax-calc`](https://www.npmjs.com/package/korean-vehicle-tax-calc) — 자동차세 계산 | 차량 차대번호 해석 · 차량 정비 소모품 키트 · 차량 부품 적용성 확인 · 운전면허 벌점 조회 · 무인단속내역 조회 · 차량 소유자 확인 발급 접수 · 운전면허 유효 확인 조회 · 차량 말소·검사유효 여부 확인 발급 접수 · 차량 영업용 여부 확인 발급 접수 · 차량 차대번호 일치 확인 발급 접수 · 차량 정기검사 만료 확인 발급 접수 · 차량 압류·저당 여부 확인 조회 · 자동차세 체납 여부 확인 조회 · 의무보험 가입 여부 확인 조회 · 튜닝 이력 확인 조회 · 전손 처리 이력 확인 조회 · 침수 이력 확인(예/아니오) · 리콜·무상점검 대상 확인(예/아니오) · 중고차 매입 점검 묶음(침수·리콜) · 차대번호 해독 확인 · 타이어 규격 일치 확인 · 고속도로 통행료 조회 · 전기차 충전소 조회 · 유가 조회 · 자동차 종합 조회 패키지 |
| 부동산·자동차 | - | 중고차 시세 · 차종별 시세 추이 |

</details>

<details>
<summary><b>문서·서식·변환 (72개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-id-masking`](https://www.npmjs.com/package/korean-id-masking) — 개인정보 마스킹(주민등록번호), 외국인등록증 개인정보 마스킹, 여권 개인정보 마스킹, 주민등록증 개인정보 마스킹, 운전면허증 개인정보 마스킹 | - |
| OCR | [`korean-ocr`](https://www.npmjs.com/package/korean-ocr) — 이미지 텍스트 추출(OCR)<br>[`korean-card-ocr`](https://www.npmjs.com/package/korean-card-ocr) — 사업자 서류 판독(OCR), 결제카드 판독(OCR)<br>[`korean-id-ocr`](https://www.npmjs.com/package/korean-id-ocr) — 주민등록증 텍스트 추출(OCR), 운전면허증 텍스트 추출(OCR)<br>[`korean-passport-ocr`](https://www.npmjs.com/package/korean-passport-ocr) — 여권 텍스트 추출(OCR)<br>[`korean-resident-register-ocr`](https://www.npmjs.com/package/korean-resident-register-ocr) — 주민등록등본 텍스트 추출(OCR)<br>[`korean-foreigner-id-ocr`](https://www.npmjs.com/package/korean-foreigner-id-ocr) — 외국인등록증 텍스트 추출(OCR) | - |
| 파일 변환 | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 얼굴 모자이크 처리<br>[`korean-pdf-tools`](https://www.npmjs.com/package/korean-pdf-tools) — PDF 파일 DOCX 변환, PDF 파일 이미지 변환, PDF 파일 합치기, HTML PDF 변환, DOCX 파일을 PDF 파일로 변환<br>[`korean-excel-converter`](https://www.npmjs.com/package/korean-excel-converter) — JSON 데이터 EXCEL 파일 변환, base64 이미지 변환 | 파일 형식 변환 · 한글(HWP) 파일을 PDF로 변환 · 파일을 Markdown으로 변환 |
| 파일 추출 | [`korean-image-moderation`](https://www.npmjs.com/package/korean-image-moderation) — 선정적인 컨텐츠(NSFW) 탐지, 이미지 유사도 비교<br>[`korean-video-tools`](https://www.npmjs.com/package/korean-video-tools) — 동영상 MP3 추출, 동영상 미리보기 이미지 추출, 워드클라우드 생성 | - |
| 워터마크 | [`korean-watermark`](https://www.npmjs.com/package/korean-watermark) — 비가시성 워터마크 삽입, 비가시성 워터마크 조회, PDF 워터마크 삽입, Image 워터마크 삽입 | 이미지 워터마크 제거 · PDF 워터마크 제거 · 동영상 워터마크 제거 |
| 물체 인식 AI | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 이미지 얼굴 인식, 얼굴 유사도 비교<br>[`korean-ekyc`](https://www.npmjs.com/package/korean-ekyc) — eKYC 본인확인 | eKYC 임시 토큰 · eKYC 촬영 세션 · eKYC 촬영 서명 |
| 문서 | [`korean-form-document`](https://www.npmjs.com/package/korean-form-document) — 서식 자동작성, 서식 AI 채우기 | 문서 구조화 준비 확인 · 서식 자동채움 입력 정리 · 문서 만들기 · 내 문서 목록 · 내 문서 열기 · 문서 수정 · 문서 삭제 · AI 문서 작성 · 문서 다운로드 견적 · 문서 DOCX 다운로드 · 문서 AI 이용 기준 · 서식·판본 불러오기 · 핵심 문서 작성 기준 · 문서 작성 보조 · 문서 검토 · 문서 첨부 목록 · 문서 첨부 추가 · 문서 첨부 삭제 · 문서·첨부 ZIP 다운로드 · 문서 PDF 다운로드 · 문서 작성 단계 견적 · 대화 문서 작성 시작 · 문서 작성 상태 · 문서 작성 추가 답변 · 문서 초안 저장 · 문서 작성 취소 · 문서 자료·규칙 검증 · 문서 완성본 확정 |

</details>

<details>
<summary><b>생활·행정·세금·보험 증명서 (122개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 금융 | [`korean-crypto-market`](https://www.npmjs.com/package/korean-crypto-market) — 암호화폐 통합 시세·김치프리미엄<br>[`korean-exchange-rate`](https://www.npmjs.com/package/korean-exchange-rate) — 환율 조회(월평균·연평균·일별) | - |
| 사회보험 | [`korean-employment-cert`](https://www.npmjs.com/package/korean-employment-cert) — 재직·보험료 확인 조회<br>[`korean-pension-history`](https://www.npmjs.com/package/korean-pension-history) — 국민연금 가입내역 조회, 국민연금 경력 이력 조회, 국민연금 연금산정용 가입내역 확인서 발급 접수, 국민연금 일시금 지급내역 발급 접수, 국민연금 개인회생 신청용 확인서 발급 접수, 국민연금 연금소득 원천징수영수증 발급 접수, 국민연금 수급증명서 재 발급 접수<br>[`korean-pension-cert`](https://www.npmjs.com/package/korean-pension-cert) — 국민연금 소득공제용 납부확인서 조회, 국민연금 가입자 가입증명 발급 접수, 국민연금 가입자증명서 발급 접수, 국민연금보험료 납부확인서 발급 접수, 국민연금보험료 미납증명 발급 접수, 국민연금 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 국가 건강검진 결과 조회, 사업장 4대 사회보험료 조회, 건강·연금보험료 납부 현황 조회, 건강보험 통합조회· 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 국민연금 증명서 통합 발급 접수, 개인회생 국민연금 증빙 통합 발급 접수 | - |
| 국세 | [`korean-personal-tax-records`](https://www.npmjs.com/package/korean-personal-tax-records) — 금융소득(이자·배당) 조회, 소득자료 확인 조회, 국세 신고내역 조회, 지급명세서 제출내역 조회, 근로소득지급명세서 조회, 국세 신고서 원본 PDF 조회, 소득 통합 조회, 국세 신고·납부 통합 조회<br>[`korean-cash-receipt`](https://www.npmjs.com/package/korean-cash-receipt) — 현금영수증 소득공제 내역 조회, 현금영수증 발급 접수, 현금영수증 취소 조회, 현금영수증 정정 조회, 현금영수증 발급내역 조회<br>[`korean-income-cert`](https://www.npmjs.com/package/korean-income-cert) — 일용·간이·용역 소득내역 조회<br>[`korean-tax-cert`](https://www.npmjs.com/package/korean-tax-cert) — 국세 납부·환급·체납 조회<br>[`korean-business-sales-purchase`](https://www.npmjs.com/package/korean-business-sales-purchase) — 가맹점 매출내역 누계 조회, 사업자 매입내역 누계 조회, 소비자 사용내역 누계 조회, 사업자 매출 조회, 사업자 매입 조회, 사업자 증빙서류 통합 발급 접수<br>[`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 소득금액증명 발급 접수, 부가가치세 과세표준증명 발급 접수, 표준재무제표증명 발급 접수, 납부내역증명(납세사실증명) 발급 접수, 납세증명서 발급 접수, 폐업사실증명 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 연금보험료등 소득세액 공제확인서 발급 접수<br>[`korean-biz-registration-cert`](https://www.npmjs.com/package/korean-biz-registration-cert) — 사업자등록증명 발급 접수<br>[`korean-etax-invoice`](https://www.npmjs.com/package/korean-etax-invoice) — 전자세금계산서 매출내역 조회, 전자세금계산서 매입내역 조회, 전자세금계산서 매출 합계표 조회, 전자세금계산서 매입 합계표 조회, 전자세금계산서 매입·매출 통계 조회, 전자세금계산서 발급 접수, 수정세금계산서 발급 접수, 전자세금계산서 전송 상태 조회<br>[`korean-tax-invoice-partners`](https://www.npmjs.com/package/korean-tax-invoice-partners) — 전자세금계산서 거래처 목록 조회, 전자세금계산서 내품목 목록 조회 | 소득 증빙서류 통합 발급 접수 · 개인 국세 통합 조회 · 사업자 국세 통합 조회 |
| 증명서 | [`korean-family-cert`](https://www.npmjs.com/package/korean-family-cert) — 기본증명서 발급 접수, 가족관계증명서 발급 접수, 혼인관계증명서 발급 접수, 가족관계 증명서 통합 발급 접수<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 건강보험료 납부확인서 발급 접수 | 기본증명서 상세 발급 접수 · 가족관계증명서 상세 발급 접수 · 혼인관계증명서 상세 발급 접수 · 입양관계증명서 발급 접수 · 입양관계증명서 상세 발급 접수 · 친양자입양관계증명서 발급 접수 · 친양자입양관계증명서 상세 발급 접수 |
| 운전면허·범칙금 | [`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전면허 조회, 기납 과태료·범칙금 조회, 7년 무사고 조회, 운전·차량 행정 통합 조회 | 운전면허 보유·상태 조회 · 운전면허 정지기간 조회 · 운전면허 결격기간 조회 · 국제운전면허 발급 조회 · 교통 미납과태료 조회 · 교통 기납과태료 조회 · 교통 미납범칙금 조회 · 교통 기납범칙금 조회 · 교통법규 위반 사실확인 요청 조회 · 교통사고 사실확인원 대상 조회 · 교통민원 통합 조회 |
| 지방세 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 지방세 납부·환급 조회 | 지방세 내역 조회 |
| 주택금융 | [`korean-housing-finance`](https://www.npmjs.com/package/korean-housing-finance) — 주택담보대출 조회, 주택자금대출 보증료 미환급금 조회, 주택연금 보증잔액 조회, 주택금융 대출진행단계 조회, 모기지론 신청결과 조회, 주택금융 통합 조회 | - |
| 행정·과태료 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 주정차 과태료 납부 대상 확인 조회, 국가기술자격증 진위확인 조회<br>[`korean-resident-registration`](https://www.npmjs.com/package/korean-resident-registration) — 주민등록표등본 발급 접수, 주민등록표초본 발급 접수 | - |
| 전력요금 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 전기요금 납부내역 조회 | - |
| 세금 | [`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 지방세 납세증명서 발급 접수 | 건강·연금보험료 체납 확인 조회 · 지방세 체납 확인 발급 접수 · 임대인 국세 체납 확인 발급 접수 |
| 출입국 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 출입국에 관한 사실증명 발급 접수 | - |
| 민원서류 | - | 민원서류 통합 조회 |
| 금융·대출·보험·세무 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 연말정산·종소세 패키지 조회, 개인회생·파산 신청 패키지 조회, 사업자 대출·정책자금 패키지 조회 | 법인 대출·정책자금 패키지 조회 · 부가가치세 통합 조회 패키지 조회 · 렌탈 고객 확인 패키지 조회 |
| 통신 | - | SKT 휴대폰 가입정보 조회 · KT 휴대폰 가입정보 조회 · LG U+ 휴대폰 가입정보 조회 · SKT 가입·약정·단말·청구 통합 조회 · KT 가입·약정·단말·청구 통합 조회 · LG U+ 가입·약정·단말·청구 통합 조회 |

</details>

<details>
<summary><b>AI·LLM·생성 (31개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 파일 변환 | [`korean-stt`](https://www.npmjs.com/package/korean-stt) — 오디오 텍스트 변환(STT)<br>[`korean-voice-change`](https://www.npmjs.com/package/korean-voice-change) — 음성 변조 | - |
| AI | [`korean-llm-chat`](https://www.npmjs.com/package/korean-llm-chat) — LLM 모델 카탈로그·가격·컨텍스트, LLM 채팅 API 레퍼런스<br>[`korean-chat-session`](https://www.npmjs.com/package/korean-chat-session) — LLM 대화 세션 관리 API<br>[`korean-text-summary`](https://www.npmjs.com/package/korean-text-summary) — 텍스트 요약 AI, 텍스트 다듬기 AI<br>[`korean-text-normalize`](https://www.npmjs.com/package/korean-text-normalize) — 한글 표기 정규화 AI | LLM 단발 호출 가이드 · LLM 멀티챗 가이드 · LLM 챗봇 구축 가이드 · AI 에이전트(비서) 구축 가이드 · DeepSeek Flash·Pro 대화 API · 문서 스키마 값 추출 · 계약 핵심 조항 추출 · 텍스트 번역 · 텍스트 임베딩 벡터 |
| AI•LLM | [`korean-ai-narration`](https://www.npmjs.com/package/korean-ai-narration) — 한국어 AI 내레이션 TTS<br>[`korean-image-ai`](https://www.npmjs.com/package/korean-image-ai) — 에이픽 이미지 AI<br>[`korean-ai-video`](https://www.npmjs.com/package/korean-ai-video) — Seedance 영상 생성 AI, Veo 영상 생성 AI, Kling 영상 생성 AI | Gemini Omni 영상 생성 AI · Wan 3.0 영상 생성 AI · MiniMax H3 영상 생성 AI · Grok Imagine Video 영상 생성 AI · Vidu Q4 Preview 영상 생성 AI · Magi 2 영상 생성 AI · HappyWan 영상 생성 AI · HappyHorse 영상 생성 AI · 문서 정형화 추출 |

</details>

<details>
<summary><b>업무 유틸리티 (93개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 정보 조회 | [`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 고용·산재보험 사업장 부과내역 조회, 중소기업사업주 기준보수이력 조회<br>[`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 여권 발급 상태 조회, 여권 발급 이력 조회, 병적증명서 발급 접수 | 나의사건검색 조회 · 광주 상수도요금 전자고지 신청 결과 조회 · 조회 API 공통 가이드 |
| 배송 | [`korean-parcel-tracking`](https://www.npmjs.com/package/korean-parcel-tracking) — 택배 배송조회<br>[`korean-parcel-auto-tracking`](https://www.npmjs.com/package/korean-parcel-auto-tracking) — 택배 배송조회(자동) | - |
| 도메인·IP 정보 조회 | [`korean-domain-whois`](https://www.npmjs.com/package/korean-domain-whois) — 도메인으로 IP 조회, IP로 도메인 조회, IP 변경 이력 조회, WHOIS 조회<br>[`korean-geocode`](https://www.npmjs.com/package/korean-geocode) — 도메인/IP 위치 조회<br>[`korean-ip-intel`](https://www.npmjs.com/package/korean-ip-intel) — IP 평판 통합 조회 | IP 위협·악성 행위 조회 · IP 대량 위협 조회 · IP 위협 피드 · IP 위치 기본 조회 · IP 위치·네트워크 상세 조회 · IP ASN 조회 · IP ISP 조회 · IP 도메인 조회 · IP 연결 유형 조회 · IP 네트워크 대역 조회 · IP 위치 정확도 조회 · IP EU 국가 여부 조회 · IP 기업·조직 정보 조회 · IP VPN 여부 판정 · IP 프록시 여부 판정 · IP 호스팅 여부 판정 · IP Tor 출구 여부 판정 · IP 익명 네트워크 종합 판정 · IP 위험도 점수 · IP 지역 정책 판정 · IP 봇 가능성 점수 · IP 위치·위험 일괄 조회 |
| 사이트 정보 | [`korean-url-screenshot`](https://www.npmjs.com/package/korean-url-screenshot) — URL HTML 추출, URL 화면캡처<br>[`korean-url-to-markdown`](https://www.npmjs.com/package/korean-url-to-markdown) — URL을 Markdown·JSON으로 변환<br>[`korean-url-tools`](https://www.npmjs.com/package/korean-url-tools) — 웹페이지 캡처+텍스트 좌표, URL 유사도 비교 | - |
| 기타 | [`korean-holiday`](https://www.npmjs.com/package/korean-holiday) — 공휴일 조회<br>[`korean-address-search`](https://www.npmjs.com/package/korean-address-search) — 도로명주소 조회 | - |
| 공간정보 | [`korean-address-tools`](https://www.npmjs.com/package/korean-address-tools) — 주소 표준화·코드 변환, 주소 검색·정규화, 행정구역 코드 조회, 주소 동일성 판정, 주소 품질 진단, 주소 자동완성, 주소록 중복·권역 정비<br>[`korean-geocode-batch`](https://www.npmjs.com/package/korean-geocode-batch) — 대량 주소 좌표 변환, 좌표→주소·행정구역, 장소 검색·거리 정렬<br>[`korean-geo-measure`](https://www.npmjs.com/package/korean-geo-measure) — 좌표 거리·면적 측량, GeoJSON 면적·포함 분석, 행정구역 경계·면적 분석<br>[`korean-location-score`](https://www.npmjs.com/package/korean-location-score) — 주변 생활시설 분석, 입지 종합 점수 | 행정동 인구 통계 · 행정동 가구 통계 · 행정동 사업체 통계 · 행정동 경계 GeoJSON · 좌표계 변환 (WGS84·UTM-K) · 좌표 → 행정동·도로명 주소 · 서울 생활인구 (행정동) · 서울 생활인구 (자치구 일별) · 서울 골목상권 추정매출 · 지하철역 승하차 유동 · 상권 사업체 밀도 · 상권 업종 구성비 · 상권 개폐업 추이 · 상권 경쟁 사업체 목록 · 상권 빈 점포·폐업 스캔 · 사업체 영업상태 조회 · 업종 생존 통계 · 두 상권 비교 · 상권 밀도 격자 · 최근 신규 점포 스캔 · 경매 입지 브리핑 · 상권 월매출 추정 · 골목상권 피크타임 리포트 · 입지 A/B 비교 · 유동인구 시계열 · 연령구조·고령화 · 소멸위험 진단 · 지하철역 혼잡도 확인 · 저녁 유동인구 확인 |
| 보안·위협 조회 | - | IP 위협 이력 조회 · 가상자산 지갑 위협 이력 조회 · 해외 발신번호 신고 이력 조회 · 악성 해킹 IP 목록 조회 |

</details>

<details>
<summary><b>웹·검색·SNS (33개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 커머스 | [`korean-commerce-watch`](https://www.npmjs.com/package/korean-commerce-watch) — 가격 변동 감지, 네이버 검색 순위 | 쿠팡 상품 조회 · 네이버 브랜드스토어 상품 조회 · 쇼핑몰 비교 검색 |
| 구글 검색 | [`korean-google-search`](https://www.npmjs.com/package/korean-google-search) — 구글 키워드 검색<br>[`korean-google-media-search`](https://www.npmjs.com/package/korean-google-media-search) — 구글 이미지 검색(키워드로 검색), 구글 뉴스 검색, 구글 쇼핑 검색, 구글 지도 장소 검색, 구글 검색 순위 확인<br>[`korean-reverse-image-search`](https://www.npmjs.com/package/korean-reverse-image-search) — 구글 렌즈 검색(이미지로 검색) | - |
| 웹 | - | 웹 페이지 변경 확인 |
| 개발 | - | 웹훅 서명 확인 |
| 사이트 정보 | - | 웹페이지 본문 추출(Markdown·JSON) · URL 리더(Jina 호환) · 사이트 URL 지도 · 페이지 링크 추출 · 페이지 메타데이터 · 사이트맵 URL 목록 · PDF 텍스트 추출 · 페이지 변경 감지 · 구조화 데이터 추출 · 사이트 내 검색 · 한국형 웹 검색 · 사이트 전체 페이지 탐색 · 여러 URL 한 번에 · llms.txt 생성 · 딥 리서치(근거 링크 포함 종합 답변) |
| B2B 리드 | - | 채용공고 검색 · 채용 증가 신호 · 정부 지원사업 공고 · 기업 뉴스 조회 |

</details>

## Pricing / 요금

Prepaid points, charged per call, at the same rate as the APICK REST API. No subscription, no per-seat fee. **Failed calls are not charged.** Each tool's live price is appended to its description in `tools/list`, so the agent sees the cost before it decides to call. Free tools include `bank_code`, `info`, `llm_models` and `find_tools`.

포인트 선불, 호출당 차감이며 단가는 에이픽 REST API와 동일합니다. 구독료도 좌석당 요금도 없습니다. **실패한 호출은 과금되지 않습니다.** 각 Tool의 현재 단가는 `tools/list` 설명에 자동으로 붙어 AI가 호출 전에 비용을 보고 판단합니다. `bank_code`·`info`·`llm_models`·`find_tools`는 무료입니다.

**Current rates 단가표 → <https://apick.app/dev_guide/mcp>**

---

## Links / 링크

| | |
| --- | --- |
| **Official site 공식 사이트** | <https://apick.app> |
| Integration guide 연동 가이드 | <https://apick.app/dev_guide/mcp> |
| REST API list API 목록 | <https://apick.app/api_list> |
| Full tool catalog 전체 Tool | [TOOLS.md](TOOLS.md) |
| Install guide for agents | [llms-install.md](llms-install.md) |
| MCP Registry | [`app.apick/*`](https://registry.modelcontextprotocol.io/v0/servers?search=app.apick) |
| npm | [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) |
| Issues 문의·버그 | <https://github.com/lead788/apick-mcp/issues> |

---

## Keywords / 검색 키워드

Korean business registry API · 사업자등록번호 조회 API · business registration number lookup · 휴폐업 조회 · 법인등록번호 · 벤처기업 조회 · Korean ID verification · 신분증 진위확인 API · 주민등록증 진위확인 · 운전면허증 진위확인 · 여권 진위확인 · 외국인등록증 · 실명확인 · 주민번호 마스킹 · 개인정보 비식별화 · Korean OCR API · 신분증 OCR · 문자인식 · parcel tracking API Korea · 택배 배송조회 API · 운송장 조회 · CJ대한통운 한진 롯데택배 우체국 로젠 · 계좌 실명조회 · 예금주 조회 · 1원 인증 API · 개인통관고유부호 · PCCC · 부동산 실거래가 API · 침수차 조회 · 폐차 조회 · 도로명주소 검색 API · 공휴일 API · WHOIS API · DNS lookup · IP 위치조회 · 웹페이지 스크린샷 API · 구글 검색 API · 구글 이미지 검색 · 구글 렌즈 · 유튜브 데이터 · PDF 변환 API · PDF to DOCX · HTML to PDF · 엑셀 변환 · 워터마크 API · STT 음성인식 API · 얼굴 인식 API · 얼굴 블러 · 유해이미지 판별 · NSFW detection · 이미지 유사도 · 워드클라우드 · LLM API

## Hashtags

`#MCP` `#ModelContextProtocol` `#MCPServer` `#MCPTools` `#AIAgent` `#ClaudeMCP` `#ClaudeCode` `#ClaudeDesktop` `#Cursor` `#Cline` `#Windsurf` `#VSCode` `#APICK` `#에이픽` `#OpenAPI` `#RESTAPI` `#KoreaAPI` `#한국API` `#사업자조회` `#사업자등록번호조회` `#휴폐업조회` `#신분증진위확인` `#실명확인` `#본인인증` `#개인정보마스킹` `#OCR` `#문자인식` `#택배조회` `#배송조회` `#운송장조회` `#계좌실명조회` `#1원인증` `#통관고유부호` `#부동산실거래가` `#도로명주소` `#공휴일API` `#WHOIS` `#DNS` `#IP조회` `#웹페이지조회` `#구글검색API` `#스크린샷API` `#PDF변환` `#DOCX변환` `#엑셀변환` `#워터마크` `#STT` `#음성인식` `#얼굴인식` `#얼굴블러` `#유해이미지` `#NSFW` `#이미지유사도` `#LLM` `#KYC` `#KYB` `#핀테크` `#이커머스` `#물류자동화` `#업무자동화`

---

## Privacy Policy / 개인정보처리방침

**<https://apick.app/personal_policy>** · Terms 이용약관: **<https://apick.app/terms>**

**EN** — This repository ships documentation and a stdio bridge. The bridge stores nothing and transmits nothing beyond the JSON-RPC messages your MCP client sends, forwarded to `https://apick.app/mcp/{server}` over HTTPS with your license key in the `Authorization` header. It writes no logs and never prints your key.

What APICK collects when you call a tool — the request parameters needed to fulfil it, the account the key belongs to, and a billing record (which tool, cost, timestamp) — plus retention periods, third-party sharing and contact details, is covered in the policy above. Tools that take a file fetch it from the `https` URL you supply; the file is processed and not retained. Do not send personal data you are not authorized to process.

**KO** — 이 저장소는 문서와 stdio 브릿지로 구성됩니다. 브릿지는 아무것도 저장하지 않으며, MCP 클라이언트가 보낸 JSON-RPC 메시지를 HTTPS로 `https://apick.app/mcp/{server}` 에 전달하는 것 외의 통신을 하지 않습니다. 로그를 남기지 않고 인증키를 출력하지 않습니다.

Tool 호출 시 에이픽이 수집하는 항목(처리에 필요한 요청 파라미터, 인증키에 연결된 계정, 과금 기록)과 보관기간·제3자 제공·문의처는 위 방침에 정리되어 있습니다. 파일을 받는 Tool은 사용자가 준 `https` URL에서 파일을 내려받아 처리하며 보관하지 않습니다. 처리 권한이 없는 개인정보는 전송하지 마세요.

---

## License / 라이선스

MIT — see [LICENSE](LICENSE). Covers this repository (documentation and the stdio bridge). Use of the APICK service is governed by the [APICK terms](https://apick.app).

MIT — [LICENSE](LICENSE) 참고. 이 저장소(문서와 stdio 브릿지)에 적용됩니다. 에이픽 서비스 이용은 [에이픽 이용약관](https://apick.app)을 따릅니다.

## TTS 폐기 기능 / Retired TTS features

Legacy quality, retry and candidate-audio tools are no longer supported. 기존 품질 검수·발화 재개·후보 음원 도구는 지원하지 않습니다.

## Video model versions

Omitting `version` preserves Seedance 2.5, Veo 3.1 and Kling 3.0. Set `version` and `tier` explicitly to select a generation; jobs are never silently switched to another version. Submission and status responses include `version`.

Available generations: Seedance 1.0/1.5/2.0/2.5, including Seedance 2.0 Standard/Fast/Mini; Veo 3.1 (Standard/Fast/Lite); Kling 1.6/2.0/2.1/2.5/2.6/3.0/O1/O3. Veo 3.0 is unavailable. Modes, tiers, resolutions, durations, audio, file limits and prices vary by combination. See the [Seedance](https://apick.app/dev_guide/seedancejobs), [Veo](https://apick.app/dev_guide/veojobs) and [Kling](https://apick.app/dev_guide/klingjobs) version tables. Unsupported combinations are rejected before submission.

## 영상 모델 버전 선택

`version`을 생략하면 Seedance 2.5, Veo 3.1, Kling 3.0을 사용합니다. 버전과 등급을 명시하면 해당 조합으로 생성하며 다른 모델로 자동 대체하지 않습니다. 생성과 상태 응답의 `version`으로 확인할 수 있습니다.

| 제품 | 제공 버전 | 제약과 요금 |
|---|---|---|
| Seedance | 2.5, 2.0(Standard·Fast·Mini), 1.5, 1.0 | [버전별 지원표](https://apick.app/dev_guide/seedancejobs) |
| Veo | 3.1 (Standard, Fast, Lite) | [버전별 지원표](https://apick.app/dev_guide/veojobs) |
| Kling | 3.0, O3, O1, 2.6, 2.5, 2.1, 2.0, 1.6 | [버전별 지원표](https://apick.app/dev_guide/klingjobs) |

등급·해상도·길이·오디오·파일 개수와 초당 포인트는 선택 조합별로 다릅니다. Seedance 2.0은 Standard·Fast·Mini를 제공하며 Mini는 480p·720p와 4~15초를 지원합니다. 무음 전용 모델은 `audio=false`, 오디오 필수 모델은 `audio=true`만 허용합니다. Veo 3.0은 현재 제공하지 않습니다. 지원하지 않는 조합은 접수 전에 거절됩니다.

## 스킬 실행 견적과 파일 / Skill estimates and files

스킬 상세·견적의 `execution_info`에는 가격·소요시간 범위와 도구 호출 횟수 예상이 있습니다. 입력에 따라 달라지며 보장값이 아닙니다. `quote_skill`의 최대 예약액을 확인한 후 실행하세요. 성공 결과의 `artifacts`에는 파일 ID·형식·크기·SHA-256이 있습니다. 인증이 필요한 다운로드는 `apick-api`의 `getSkillArtifact(runId, fileId)`로 처리할 수 있습니다. 결과 만료 시 파일도 만료됩니다.

`execution_info` provides estimated price/duration ranges and tool call counts, not guarantees. Check the maximum reservation in `quote_skill` before execution. Successful results may include `artifacts` with file IDs, MIME types, byte sizes, and SHA-256 digests. Use `getSkillArtifact(runId, fileId)` in `apick-api` for authenticated downloads. Files expire with the run result. Tool counts and bridge behavior are unchanged.

## 서브에이전트 / Subagent

설치형 `apick-agent` 상품은 `apick-subagent` 스킬 패키지와 전용 REST·MCP를 사용합니다. 설치비·도입비·구독료 없이 성공한 작업만 사용량대로 정산(AI 사용 작업 기본 5P), 승인된 동일 결과 캐시 1P, 충전 잔액 외 상품 한도 없음. 파일 5개 이상·30KB 이상은 직접 읽기 전에 먼저 맡기세요(구조 목차·위치 찾기·질문 근거·로그 분류·변경점·추출·요약·비교). [연동 가이드](https://apick.app/dev_guide/subagent).

The installed `apick-agent` product uses the `apick-subagent` skill package and dedicated REST/MCP interfaces. No installation, setup or subscription fee. Successful work is billed by actual usage (5-point base fee for AI jobs); approved identical cache reuse costs 1 point, with no product quota beyond prepaid balance. Delegate before reading 5+ files or 30 KB+ yourself (outline, locate, answer, triage, scan, changes, extract, summarize, compare). [Integration guide](https://apick.app/dev_guide/subagent).

```sh
npx -y apick-mcp --server subagent
# Local workspace collection / 로컬 파일 수집
npm install -g apick-subagent
apick-subagent install
```

Set `APICK_API_KEY` in the environment. 원격 MCP는 업로드된 자료를 처리합니다. The remote MCP processes uploaded content; the installed bridge collects local files.


## Gemini·ChatGPT TTS

`tts_jobs_create`와 `tts_gemini_create`는 Gemini(기본 Kore), `tts_openai_create`는 ChatGPT(기본 alloy)를 사용합니다. `tts_gemini_voices`, `tts_openai_voices`, `tts_options`, `tts_quote`로 목소리·옵션·요금을 조회합니다.

Use `tts_jobs_create` or `tts_gemini_create` for Gemini (default Kore), and `tts_openai_create` for ChatGPT (default alloy). Query voices, options and estimates with the corresponding tools. Legacy APICK voices and automatic fallback have retired.

`style`, `emotion`, `tone`, `accent`, `pace`(0.5–2), `pitch`(-12–12), `volume_gain_db`(-12–12)는 최상위·화자·발화에 지정할 수 있습니다. `speakers`는 화자 이름별 설정이고 `multi_speaker: true`는 Gemini 최대 2명, ChatGPT 최대 8명입니다. 엔진에 따라 표현 효과가 달라지며 정확한 속도 배율·반음·dB 적용을 보장하지 않습니다. 특히 ChatGPT는 수치의 방향을 낭독 지시로 전달합니다.

Style, emotion, tone, accent, pace, pitch and volume options can be set per request, speaker or utterance. Gemini supports up to two native speakers; ChatGPT supports up to eight speakers across utterances. Numeric acoustic adjustments are not guaranteed: ChatGPT receives directional instructions rather than precise rate, semitone or decibel controls.

정규화는 기본 켜짐이며 추가 스킬 요금이 합산됩니다. `normalize_text: false`(SDK 문자열 호출은 `normalizeText: false`)로 끌 수 있습니다. 정규화 입력은 발화 사이 줄바꿈을 포함해 최대 2,000자, 정규화 없이 최대 8,000자입니다. 견적은 `tts_quote`, 현재 목소리는 엔진별 목록, 옵션은 `tts_options`로 조회합니다.

Normalization is enabled by default and costs extra. Disable it with `normalize_text: false` (`normalizeText: false` for the string SDK helper). Input limits are 2,000 characters including utterance separators with normalization, or 8,000 without it. Query a quote, engine-specific voices and supported options before submitting.

실제 사용량에 정규화 요금을 더해 정산합니다. 엔진별 요금이 다르며, 예상 금액은 `tts_quote`로 미리 확인할 수 있습니다.

AI usage is charged by actual usage, plus normalization. Rates differ by engine; check the estimate with `tts_quote` first.

두 엔진은 같은 작업 조회·취소·MP3·원문 ASS 계약을 사용합니다. `billing`의 예약·해제·확정·환불을 확인하세요. MP3는 24kHz 모노 48kbps, 결과는 완료 후 24시간 보관합니다. MP3와 ASS는 각각 완료된 다운로드 1회만 허용하며 전송 중단은 재시도할 수 있습니다. 접수 응답 유실 시 같은 입력과 멱등 키를 재사용하세요. 서버 최종 실패는 정규화까지 환불하며, 연결 종료는 작업 취소가 아닙니다. 취소 시 이미 수행된 작업분을 정산합니다.

Both engines share job status, cancellation, MP3 and original-text ASS downloads. Check reserved, released, captured and refunded amounts in `billing`. MP3 is 24 kHz mono at 48 kbps. Files are kept for 24 hours; each permits one completed download, and interrupted transfers can be retried. Reuse the same input and idempotency key after a lost response. Final server/provider failures refund synthesis and normalization; disconnecting does not cancel work. Explicit cancellation settles work already performed.

## 차량 자유문 검색 / Vehicle free-text search

차명에 등급·연식·좌석을 함께 넣을 수 있습니다(`파나메라 gts 4인승 19년식`, `PANAMERA GTS 19년`). 입력한 연식·등급을 우선하며 좌석 수는 실제 제원과 일치해야 합니다. 근접 연식을 선택하면 반환 연식과 안내를 확인하세요. 지정 등급을 찾지 못하거나 확신이 낮으면 제원 없이 무료 후보만 반환하며, 유사 차량이 전혀 없으면 없음 오류로 응답하고 과금하지 않습니다. 별도 연식·등급과 문장 조건이 충돌하면 입력 오류입니다.

Put the model, trim, year and seat count in model (for example, PANAMERA GTS 19년). Matching prioritizes the supplied year and trim, and the seat count must match the specification. Check the returned year and notice when a nearby year is selected. Unmatched trims and low-confidence matches return suggestions without specifications or charges; no similar vehicle returns a no-result error without charging. Conflicting explicit and free-text constraints are rejected.

도구 / Tool: `vehicle_model_info`, arguments: `{ "model": "PANAMERA GTS 19년" }`.


## 리퀘오 이전 / Move to REQEO

스킬 판매·실행은 [리퀘오 REQEO](https://reqeo.com/dev_guide/skills)로 이전했습니다. 원격 MCP 주소는 `https://reqeo.com/mcp/skills`입니다. 리퀘오 계정에서 발급한 인증키로 연결하세요. 두 서비스의 계정과 포인트는 별개이며 에이픽 인증키는 전달하지 않습니다. `--server skills`는 이전 안내와 함께 종료합니다. 일반 API·TTS·설치형 에이전트는 계속 지원합니다.

Skill sales and execution have moved to [REQEO](https://reqeo.com/dev_guide/skills). Connect directly to `https://reqeo.com/mcp/skills` with a key from your REQEO account. Accounts and points are separate; APICK credentials are not forwarded. `--server skills` exits with a migration notice. General APIs, TTS and the installed agent remain supported.


## 문서함·AI 작성 / Documents

`document_create` · `document_list` · `document_get` · `document_update` · `document_delete` · `document_ai_write` · `document_quote` · `document_download`

저장·조회는 무료, AI 작성은 성공당 20P, DOCX 최초 다운로드는 100P입니다. 같은 문서에서 구매한 내용은 14일 보관기간 안에 무료로 다시 받습니다. 수정 또는 다운로드하면 보관기간이 연장됩니다. 요청 ID와 버전으로 재시도·수정 충돌을 처리합니다.

Storage and reads are free. AI writing costs 20P per successful request; initial DOCX download costs 100P. Purchased content of the same document is free to download again during its 14-day retention. Actual edits and successful downloads extend retention. See [document tools](TOOLS.md#문서함과-docx--saved-documents) for request fields and retry rules.

### 문서 고도화 / Document workflows

`document_templates`, `document_template`, `document_workflow_quote/start/get/answer/apply/cancel`, `document_verify/finalize`, 첨부 관리, PDF·ZIP 출력을 지원합니다. 기존 문서 도구 8개는 유지합니다. 전체 입력과 요금은 [문서 도구](TOOLS.md#핵심-문서-작성검증--core-document-workflows)를 확인하세요.

Core profiles, edition selection, persistent writing workflows, attachment review, version-bound verification, PDF and ZIP are supported. The original eight document tools remain compatible. See [TOOLS.md](TOOLS.md) for exact tool names, parameters and pricing.

## Glama listing

<a href="https://glama.ai/mcp/servers/lead788/apick-mcp"><img width="380" height="200" src="https://glama.ai/mcp/servers/lead788/apick-mcp/badge" alt="APICK MCP server on Glama" /></a>

Browse the server's tools, check its quality score and try it online with [MCP Inspector](https://glama.ai/mcp/inspector) on the [Glama listing](https://glama.ai/mcp/servers/lead788/apick-mcp). Focused per-feature servers: https://apick.app/mcp-servers/
