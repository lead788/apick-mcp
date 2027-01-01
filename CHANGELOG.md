## 5.47.0 (2027-01-01)

- 금융지표 16종(서민금융·펀드·공시·주식발행·지배구조·기타공시·퇴직연금·변액보험·금융통계·파생상품통계·관세환율·전세자금대출금리·u-보금자리론·지역별 판매실적·기업 재무제표) MCP 도구를 추가했습니다.
- 제공을 중단한 암호화폐 시세(`crypto_market`)와 유가(`fuel_price`) 도구를 제거했습니다. 전체 도구 1051개(분야별 1050개 + `find_tools`).
- Added 16 financial indicator MCP tools and removed retired `crypto_market` and `fuel_price` tools.

## 5.46.0 (2026-12-31)

- 법인카드(BC·신한·하나·롯데·우리·NH농협) 카드목록·이용내역·승인 상세·한도 조회와, 신한·하나·롯데·우리·NH농협카드의 명세서·결제예정·연체·월별 이용·매입전표 조회 Tool 을 추가(일부는 다시 제공)했습니다.
- NH농협·우리은행 기업의 통장사본·외화 계좌·대출 계좌·통합 조회, 지방세 납부내역, 법원 사건 조회(`scourt_case`), 법인 대출·정책자금 등 업무 패키지 7종을 추가했습니다.
- 더 이상 제공하지 않는 유튜브·인스타그램·X·아마존·링크드인·앱 리뷰 Tool 18개를 문서에서 뺐습니다. 브리지 동작은 바뀌지 않았습니다.
- Added corporate card, corporate banking, local tax, court case and business package tools (133 in total). Removed 18 discontinued social media, marketplace and app review tools from the documentation. No bridge changes.

## 5.45.0 (2026-12-30)

- 사업자 데이터 Tool 6개를 추가했습니다: `biz_bulk_match`(거래처 목록 일괄 정제), `biz_address_history`(주소 영업 이력), `biz_workforce`(사업장 인원 지표), `biz_bid_profile`(조달 실적 프로필), `biz_change_feed`(개업·폐업 업체 조회), `biz_data_file`(사업자 데이터 파일).
- 전화번호·이메일은 `include_contact` 를 켠 경우에만 담기며 담긴 건은 단가가 높습니다. 브리지 동작은 바뀌지 않았습니다.
- Added 6 Korean business data tools: `biz_bulk_match`, `biz_address_history`, `biz_workforce`, `biz_bid_profile`, `biz_change_feed`, `biz_data_file`. No bridge changes.

## 5.44.3 (2026-12-30)

- `registry_case_status` 에 `no_cache` 입력이 생겼습니다. `true` 면 3시간 저장 결과를 쓰지 않고 새로 조회합니다(기본 `false`, 5초 제한과 이용료는 같습니다).
- 등기 열람·발급의 `publish_resident_no` 는 `false` 만 가능합니다. `true` 는 400 으로 거절되며 차감되지 않습니다.
- Tool 목록과 브리지 동작은 바뀌지 않았습니다.
- `registry_case_status` accepts `no_cache: true` to skip the 3-hour stored result. `publish_resident_no: true` is now rejected with HTTP 400 and no charge. No tool or bridge changes.

## 5.44.2 (2026-12-27)

- `iros_monitor_register`·`registry_case_status` 의 입력 설명을 갱신했습니다. 부동산은 본인의 등기소 회원 계정(`login_id`·`login_pw`)이 필요하고, `lot_no` 는 등기사항증명서에 적힌 고유번호 14자리입니다. 필지번호는 쓸 수 없습니다. 법인은 그대로입니다.
- `registry_case_status`: 같은 등기소 계정은 5초에 한 번만 조회할 수 있고(429), 같은 조회는 3시간 동안 앞선 결과(`is_cached: true`)를 돌려줍니다. 짧은 시간에 지나치게 조회해 등기소가 검색을 차단하면 `search_limited: true` 로 알리며 이때도 차감됩니다.
- Tool 목록과 브리지 동작은 바뀌지 않았습니다.
- Updated inputs of `iros_monitor_register` and `registry_case_status`. Real-estate requests now need your own registry office account (`login_id`, `login_pw`), and `lot_no` is the 14-digit number printed on the registry certificate. Corporate requests are unchanged. One lookup per registry account every 5 seconds (429); repeated lookups return the earlier result for 3 hours; lookups blocked by the registry office (`search_limited: true`) are charged. No tool or bridge changes.

## 5.44.1 (2026-12-27)

- `building_std_value` 설명에 금액 항목을 추가했습니다. 줄마다 `original_std_value`(원래 금액)와 `calculated_std_value`(계산된 금액, 계산하지 않은 줄은 `null`)를 나눠 돌려줍니다. 고시된 금액에는 가감산율이 이미 들어 있어 층별 감산을 다시 적용하면 안 됩니다.
- Tool 목록과 브리지 동작은 바뀌지 않았습니다.
- Documented the amount fields of `building_std_value`: `original_std_value` and `calculated_std_value`. Announced amounts already include floor and use adjustments. No tool or bridge changes.

## 5.44.0 (2026-12-27)

- 카드사 법인카드 조회 20종(Tool 40개)의 제공을 중단해 문서와 목록에서 뺐습니다: BC카드·신한카드 한도, 하나카드·현대카드·롯데카드·NH농협카드·삼성카드·우리카드의 카드목록·이용내역·한도. 전체 목록은 916개입니다.
- KB국민카드와 은행(IBK기업은행·하나은행·신한은행·우리은행)의 법인카드 Tool 은 그대로입니다.
- 브리지 동작은 바뀌지 않았습니다.
- Removed 40 tools for 20 corporate card lookups that are no longer available (BC, Shinhan Card, Hana Card, Hyundai, Lotte, NH, Samsung and Woori Card). The catalog now has 916 tools. No bridge changes.

## 5.43.0 (2026-12-27)

- 부동산 거래사례 조회 Tool `property_trade_cases` 를 추가했습니다. 주소 또는 PNU와 부동산 유형으로 기준일자 주변의 매매 거래를 같은 필지와 같은 법정동으로 나눠 돌려줍니다. 거래가 없으면 `found=false` 이고 과금하지 않습니다. 전체 목록은 956개입니다.
- 브리지 동작은 바뀌지 않았습니다.
- Added `property_trade_cases`: real-estate sale cases by address or PNU and property type. The catalog now has 956 tools. No bridge changes.

## 5.42.0 (2026-12-27)

- KB국민카드 법인카드 조회 5종의 요청·결과 Tool 10개를 추가했습니다: `req_kbcard_biz_statement`(이용대금 명세서), `req_kbcard_biz_next_payment`(결제 예정내역), `req_kbcard_biz_overdue`(연체현황), `req_kbcard_biz_monthly_usage`(월별 사용액), `req_kbcard_biz_slip_history`(매입전표)와 각각의 `get_` Tool. 전체 목록은 955개입니다.
- 월별 사용액과 매입전표는 `cardNumber` 가 필요합니다.
- 브리지 동작은 바뀌지 않았습니다.
- Added 10 tools for five KB Kookmin Card corporate card lookups: statement, upcoming payment, overdue status, monthly usage and slip history. The catalog now has 955 tools. No bridge changes.

## 5.41.3 (2026-12-26)

- `registry_corporate_search` 에 상호 검색을 추가했습니다: `corp_name`(상호)·`registry_office`(관할 등기소, 생략하면 전국). 번호 검색은 그대로 동작합니다.
- 상호 검색 응답의 `same_name_total`·`same_name_active` 로 같은 상호로 등기된 기록 수와 그중 살아 있는 등기 수를 확인할 수 있습니다. 쪽당 10건이며 쪽마다 40P입니다.
- 브리지 동작은 바뀌지 않았습니다.
- `registry_corporate_search` now accepts `corp_name` and `registry_office`, and returns `same_name_total`/`same_name_active`. No bridge changes.

## 5.41.2 (2026-12-26)

- `building_std_value` 에 `page`·`page_size`(최대 5,000)를 추가했습니다. 동·호를 `A동`·`7층`·`B-87호`·`지하101호` 처럼 건물에 적힌 표기로 보낼 수 있습니다.
- 금액의 상태를 `value_status` 로 돌려줍니다(고시된 금액, 계산한 금액, 고시 전 금액 등).
- 요금 안내를 현재 기준으로 바로잡았습니다. 자료 없음도 정상 조회로 과금하며, 입력 오류와 실패는 과금하지 않습니다.
- 브리지 동작은 바뀌지 않았습니다.
- `building_std_value` now accepts `page`/`page_size` and building-style unit names, and returns `value_status`. Corrected the pricing note: lookups with no data are charged. No bridge changes.

## 5.41.1 (2026-12-26)

- `used_car_price`·`car_market_trend` 에 조회 조건을 추가했습니다: 연식(`year_from`·`year_to`), 등급(`grade`), 주행거리, 가격, 연료, 지역, 차량 구분. `used_car_price` 는 정렬(`sort`)도 지원합니다.
- 응답에 중앙값·연식별 집계와 기준 문구(`data.basis.citation`)를 추가했습니다. 값은 판매 희망가입니다.
- 브리지 동작은 바뀌지 않았습니다.
- Used car tools now accept year, grade, mileage, price, fuel, region and vehicle type filters, and return median and per-year statistics of asking prices. No bridge changes.

## 5.41.0 (2026-12-26)

- 법인카드와 기업 계좌 조회 Tool 102개를 추가했습니다(전체 945개): 국민·BC·신한·하나·롯데·삼성·우리·농협·현대카드와 기업·하나·신한·우리은행 발행 법인카드의 카드목록·이용내역·한도, 우리·농협은행 기업 계좌, 신한은행 기업 이체한도. 본인 동의(간편인증 또는 공동인증서)를 받아 조회합니다.
- IP 보안 조회 Tool 4개를 추가했습니다: `ip_threat` · `ip_threat_bulk` · `ip_threat_feed` · `threat_ip_list`.
- 결과를 2회 이상 다시 받을 때의 요금 안내를 현재 요금(회당 30P)으로 바로잡았습니다. 첫 결과 1회는 그대로 무료입니다.
- 브리지 동작은 바뀌지 않았습니다.
- Added 102 corporate card and business account lookup tools (user consent required) and 4 IP threat tools. No bridge changes.

## 5.40.0 (2026-12-25)

- 은행 계좌 조회 Tool 94개를 추가했습니다(전체 839개): 국민·기업·하나·농협·신한은행의 계좌목록·거래내역·계좌 상세·이체한도·통장사본·통합조회. 본인 동의(간편인증 또는 공동인증서)를 받아 조회합니다.
- 브리지 동작은 바뀌지 않았습니다.
- Added 94 Korean bank account lookup tools (user consent required). No bridge changes.

## 5.39.0 (2026-12-24)

- 묶음 조회 Tool 8개를 추가했습니다(전체 745개): `business_basic_bundle` · `company_bid_bundle` · `corporate_disclosure_bundle` · `doc_verify_bundle` · `address_geo_bundle` · `address_realestate_bundle` · `realestate_bundle` · `vehicle_identity_bundle`.
- 성공한 조회가 하나라도 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.
- 브리지 동작은 바뀌지 않았습니다.
- Added 8 one-call bundle tools. No bridge changes.

## 5.38.0 (2026-12-24)

- 개발 업무별 MCP 서버 5종(ERP·인트라넷·CRM·HR·커머스)을 README 에 소개했습니다. 서버에 에이전트 지시문이 함께 실립니다.
- 도구와 브리지 동작은 바뀌지 않았습니다.
- Introduced five developer kits (ERP, intranet, CRM, HR, commerce). No tool or bridge changes.

## 5.37.0 (2026-12-24)

- 등기부등본 PDF 분석 Tool `registry_pdf_parse` 를 추가했습니다. 부동산·법인 등기부등본 PDF의 기재 사항을 항목별 JSON으로 돌려줍니다.
- 브리지 동작은 바뀌지 않았습니다.
- Added `registry_pdf_parse`, which turns a Korean real estate or corporate registry certificate PDF into structured JSON. No bridge changes.

## 5.36.2 (2026-12-23)

- 법원 경매 Tool 문서를 현재 응답에 맞췄습니다: 사진·문서·감정평가서는 바로 돌려주고, 아직 준비되지 않은 물건은 과금 없이 `COURT_AUCTION_NOT_PREPARED`(422)로 답합니다. 안내된 시간 뒤 같은 요청을 다시 보내면 됩니다.
- `court_auction_search` 의 새 조건(`case_no`, `status` 의 `ended`·`sold`·`failed`)과 0건 무과금, `court_auction` 의 `detail`·`item_no` 를 문서에 추가했습니다.
- 브리지 동작은 바뀌지 않았습니다.
- Updated the court auction tool docs: photos, documents and appraisals are returned right away, or `COURT_AUCTION_NOT_PREPARED` (422) at no charge when not ready yet. No bridge changes.

## 5.36.1 (2026-12-23)

- 등기 열람·발급 Tool 문서에 새 입력값을 추가했습니다: 법인 `include_cancelled`·`include_branches`·`include_managers`·`overload_fallback`, 부동산 `extras.joint_collateral`. 과다등기로 실패하면 항목을 빼고 다시 접수할 수 있습니다.
- 브리지 동작은 바뀌지 않았습니다.
- Documented new registry options for leaving out items when a registry is oversized. No bridge changes.

## 5.36.0 (2026-12-23)

- 실서버에 이미 있던 Tool 9개를 문서와 목록에 추가했습니다(전체 736개): 워터마크 제거 `remove_watermark_image`·`remove_watermark_pdf`·`remove_watermark_video`, 부동산 `building_std_value`·`house_market_value`, 지적도·임야도 등본 `req_cadastral_map`·`get_cadastral_map`·`req_forest_map`·`get_forest_map`.
- 브리지 동작은 바뀌지 않았습니다.
- Documented 9 tools that were already live: watermark removal, property value lookups, and cadastral/forest map issuance. No bridge changes.

## 5.35.0 (2026-12-23)

- 파일 변환 Tool 3개를 추가했습니다: `file_convert`(한글·워드·엑셀·PPT·이메일·전자책·이미지 등), `hwp_to_pdf`, `file_to_markdown`.
- `docx_to_pdf` 는 DOC·XLSX·PPTX·HWP·HWPX 도 받습니다. 브리지 동작은 바뀌지 않았습니다.
- Added 3 file conversion tools: `file_convert`, `hwp_to_pdf` and `file_to_markdown`. `docx_to_pdf` accepts more document formats. No bridge changes.

## 5.34.0 (2026-12-22)

- 한 번에 조회하는 패키지 6종의 Tool 10개를 추가했습니다: 자동차 종합(`pkg_vehicle_total_check`), 부동산 통합(`pkg_realestate_total_check`), 헬스케어·부가가치세·가맹점 매출·거래처 검증 서류(`req_/get_pkg_*_check`).
- 위협 이력 조회 Tool 3개를 추가했습니다: IP(`threat_ip_check`), 가상자산 지갑(`threat_wallet_check`), 해외 발신번호(`threat_phone_check`).
- Tool 목록을 전체 724개(분야 서버 723개 + `find_tools`), 조회 377개·상태 변경 347개 기준으로 갱신했습니다. 브리지 동작은 바뀌지 않았습니다.
- Added 10 tools for six one-call packages (vehicle, property, healthcare, VAT filing, franchise sales, counterparty documents) and 3 threat-history tools. The inventory now lists 724 tools. No bridge changes.

## 5.33.3 (2026-12-22)

- 요금 안내를 새 요금으로 갱신했습니다: 접수할 때 전액을 한 번에 결제하고, 결과는 1회 무료, 2회부터 회당 20P입니다.
- 등기·경매 AI 권리분석도 접수할 때 분석료까지 결제하고, 결과는 1회 무료, 2회부터 회당 30P입니다.
- `TOOLS.md`·`README.md`·`reference/` 의 도구별 요금을 운영 기준으로 맞췄습니다. 브리지 동작은 바뀌지 않았습니다.
- Pricing notes updated: the full price is paid once at submission; the first result delivery is free and each delivery from the second costs 20P. Registry and auction AI analyses are also paid in full at submission; the first result is free, then 30P per delivery. No bridge changes.

## 5.33.1 (2026-12-22)

- README 의 전체 상품 표를 최신 상품 목록(539개)으로 갱신했습니다.
- Refreshed the full product table in the README.

## 5.33.2 (2026-12-22)

- 고침: 응답 본문이 끊기거나, 비었거나, JSON-RPC 가 아닌 오류 본문(429 등)이 와도 요청마다 JSON-RPC 응답 하나를 돌려줍니다(클라이언트 무한 대기 해소).
- 고침: 게이트웨이 오류가 `id: null` 로 와도 대기 중인 요청의 `id` 로 돌려줍니다.
- 고침: 큰 요청 한 줄(파일 base64 등)의 처리 시간이 크기의 제곱으로 늘던 문제(50MB 기준 12.7초 → 0.2초).
- 고침: 클라이언트가 출력 파이프를 먼저 닫아도 예외 없이 끝납니다.

## 5.33.0 (2026-12-22)

- Tool 목록을 최신 운영 기준(전체 711개, 분야 서버 710개 + `find_tools`)으로 다시 생성했습니다. Business 497개·Web 82개·AI 35개·Web Data 28개.
- 새로 실은 Tool 70개: 차량 판정(압류·저당, 자동차세 체납, 의무보험, 튜닝 이력, 전손 처리 이력)과 임대인 체납 확인, 사업자등록증·법인 개요·조달 계약 조회, 상권·인구 분석 판정, 통행료·충전소·유가, IP 분석, 문서 스키마·계약 조항 추출, 번역·임베딩, 그림 견적, 비동기 영상 생성 모델.
- Regenerated the public tool inventory from the live catalog: 711 tools (710 domain tools plus `find_tools`), 372 read-only and 339 state-changing, adding vehicle verdicts, business and procurement lookups, area analytics, IP intelligence, document extraction, translation, embeddings and new async video models.

## 5.32.0 (2026-12-20)

- Tool 목록을 최신 운영 기준(전체 641개, 분야 서버 640개 + `find_tools`)으로 다시 생성했습니다. Business 461개·AI 20개·Web Data 28개로 늘어난 도구 수와 읽기 전용 321개·상태 변경 320개 메타데이터를 README·TOOLS·시험에 반영했습니다.
- 12월 19~20일 공개된 도구(등기신청사건 처리현황 `registry_case_status`, 제재명단 조회 `sanctions_screening`, 자동차 제원·부품, 건축물 면적·층수, 세금계산서 발행 가능 확인, 예금주 일치 등)를 전체 목록과 기능별 MCP 패키지(`apick-mcp-servers`)에 포함했습니다.
- Regenerated the public tool inventory from the current catalog: 641 tools (640 domain tools plus `find_tools`), 321 read-only and 320 state-changing, including the newest registry status, sanctions screening, vehicle, building and tax tools.

## 5.31.0 (2026-12-16)

- Tool 7개를 더하고 1개를 뺐습니다(전체 586개, Business 407개).
  - 법원 경매 권리분석 묶음: `court_auction_rights_ai_request`·`court_auction_rights_ai_result`(이미 받은 등기부를 넣어 경매 물건 권리분석, 성공 시 190~360P)와 `court_auction_total_ai_request`·`court_auction_total_ai_result`(사건번호만으로 목적물 등기 열람 1300P·발급 1700P/장 + 분석 190~360P). 매각물건명세서·사건 진행 정보·감정가 안분을 자동으로 붙이고 실제로 들어간 구성만 과금합니다. 요청은 `job_id` 를 돌려주고 결과 Tool 로 받습니다. REST 에는 내부에서 요청·결과를 이어 부르고 최대 9분 기다리는 동기 경로(`/rest/court_auction_rights_ai`·`/rest/court_auction_total_ai`)도 있습니다.
  - 기업 공시: `dart_financial_trend`(여러 해 재무 추이), `dart_ownership`(최대주주·임원·자기주식), `dart_company_report`(기업 종합 보고서).
  - `biz_search_pro` 를 폐지했습니다. `biz_search` 와 조건별 사업자 검색 Tool 을 쓰세요.
- `registry_ai_analysis`·`registry_realestate_ai` 요금 표기를 현재 단가로 고쳤습니다(분석 성공 시 150P, 경매 진행 정보 결합 시 190P).
- Added the court auction rights analysis tools (`court_auction_rights_ai_*`, `court_auction_total_ai_*`) and three company disclosure tools (`dart_financial_trend`, `dart_ownership`, `dart_company_report`); removed `biz_search_pro`; corrected registry AI prices.

## 5.30.0 (2026-12-16)

- 유료 Tool은 apick.app에서 충전한 포인트로만 실행됩니다. 무료 `info` Tool으로 잔여 포인트를 확인하고, 부족하면 https://apick.app/charge 에서 충전하세요. 카드 자동결제를 등록하면 잔여가 기준 포인트 아래로 내려갈 때 자동 충전되며, 같은 페이지에서 언제든 해제할 수 있습니다. README와 `info` Tool 설명에 반영했습니다. Tool·요금·응답 형식 변경은 없습니다.
- Paid tools run only on points topped up on apick.app. Check the balance with the free `info` tool and top up at https://apick.app/charge when it is low. With a registered card APICK tops up automatically when the balance drops below your threshold; cancel any time on the same page. Documented in the README and the `info` tool description. Tools, prices and response shapes are unchanged.

## 5.29.0 (2026-12-16)

- Tool 2개를 더했습니다(전체 580개, Business 401개). `court_auction_appraisal`(법원 경매 감정평가서, 120P)은 원본 PDF 와 감정가 내역(토지·건물·제시외 금액, 매각물건명세서 감정평가액 대조, 비율, 가격시점, 감정평가 요점)을 주며, `registry_ai_input` 은 `registry_ai_analysis` 의 `appraisal` 입력에 그대로 넣을 수 있습니다. `court_auction_appraisal_status` 로 작업 상태를 확인합니다. `court_auction_docs` 의 `doc_type` 에도 `appraisal` 을 받습니다.
- `court_auction` 에 `detail`·`item_no` 입력을 더했습니다. 물건 하나의 상세(회차별 최저가 이력·매각결정기일·목적물별 감정가·층별 구조·제시외 건물·감정평가 요점)가 `items[].detail` 로 옵니다(요금 같음).
- Added `court_auction_appraisal`/`court_auction_appraisal_status` (580 tools total) and the `detail`/`item_no` inputs of `court_auction`.

## 5.28.0 (2026-12-16)

- Tool 4개를 더했습니다(전체 578개, Business 399개). `vehicle_part_fit`(차량 부품 적용성 확인)은 부품 품번이 지정한 차종에 맞는지 확인합니다. `pkg_sale_registry_check`(매매 계약 전 등기부 점검 묶음, 80P)는 이미 발급한 등기부 하나로 소유자 일치·근저당·압류·신탁·공유 소유를 한 번에 판정합니다. `req_driving_license_valid`·`get_driving_license_valid`(운전면허 유효 확인, 접수 20P·결과 60P)는 본인 간편인증으로 면허의 취소·정지·갱신기간 경과 여부를 예/아니오로 답합니다.
- Added 4 tools (578 total, 399 in Business): `vehicle_part_fit` (part fitment check), `pkg_sale_registry_check` (pre-purchase registry check bundle) and `req_driving_license_valid`/`get_driving_license_valid` (driving licence validity verdict).

## 5.27.0 (2026-12-16)

- `registry_ai_analysis`·`registry_realestate_ai` 에 입력을 더했습니다. `auction_lookup`(법원 경매 진행 정보 결합, 성공 시 80P)·`case_no`·`court`·`item_no`, 그리고 결과가 갈릴 수 있는 가정을 고르는 `subrogee_small_tenant`(보증기관 승계분 최우선변제 `deny`|`allow`)·`claim_basis`(신청채권자 청구액 `max`|`claim`)입니다. 반대 가정으로 다시 계산한 배당표는 응답 `alternatives` 에 함께 담깁니다.
- Added `auction_lookup`, `case_no`, `court`, `item_no`, `subrogee_small_tenant` and `claim_basis` inputs to the registry AI analysis tools; alternative distribution tables come back in `alternatives`.

## 5.26.1 (2026-12-15)

- `iros_monitor_register` 입력 설명을 서버 규칙에 맞췄습니다. 부동산 대상 `lot_no` 는 등기 부동산 고유번호 **19자리**(하이픈 허용)이고, `corp_reg_no` 는 `110111-1234567` 형식의 13자리입니다. 이전 문서의 '14자리' 안내는 틀렸습니다.
- Fixed the `iros_monitor_register` input notes: `lot_no` is the 19-digit registry property number (hyphens allowed); `corp_reg_no` is 13 digits like `110111-1234567`.

## 5.26.0 (2026-12-15)

- 구매자용 예/아니오 판정 Tool 5개와 묶음 Tool 1개를 추가했습니다. 전체 Tool 이 574개(`all`), Business 가 395개가 됐습니다. 모두 읽기 전용이며 판정을 하지 못하면 과금되지 않습니다.
  - 등기부 판정(이미 발급받은 부동산 등기부 `job_id` 를 다시 씀): `registry_trust_check`(신탁 등기 여부), `registry_shared_ownership`(공유·지분 소유 여부와 공유자 수).
  - `building_age_check`: 건축물대장 사용승인일로 기준 연수(기본 30년) 경과 여부.
  - `biz_active_check`(휴업·폐업이 아닌 계속사업자인지), `biz_ceo_match`(대표자 이름 일치, 이름은 응답에 싣지 않음).
  - `pkg_partner_onboarding`: 정상 영업·대표자 일치·부정당 제재를 한 번에(판정된 항목만 과금).
- Added 5 yes/no judgment tools and 1 bundle tool: trust registration, co-ownership, building age, business active status, representative name match, and a partner onboarding bundle (574 on `all`, 395 on `business`).

## 5.25.1 (2026-12-15)

- README 의 전체 상품 표를 421개 기준으로 갱신했습니다(기능별 패키지 116종 링크).
- Refreshed the full product table (421 products).

## 5.25.0 (2026-12-15)

- 실서버에 열려 있던 Tool 225개를 문서에 추가했습니다. 전체 Tool 이 568개(`all`), Business 가 389개가 됐습니다.
  - 운영자 발급(이용자 인증 없음): `req_building_register_cho`·`get_building_register_cho`(건축물대장 초본), `req_land_register`·`get_land_register`(토지·임야대장 등본), `req_vehicle_register_doc`·`get_vehicle_register_doc`(자동차등록원부), `req_vehicle_owner_verify`·`get_vehicle_owner_verify`(차량 소유자 확인).
  - 간편인증 조회·발급 접수·결과 Tool 쌍: 가족관계증명서 11종(`family_cert_*`), 주민등록표 등본·초본, 병적증명서, 출입국 사실증명, 여권 발급 상태, 교통민원(벌점·면허 정지·과태료·범칙금 등), 국세 증명(소득금액·납세·사업자등록·폐업사실 등), 근로소득·지급명세, 전자세금계산서 10종(`etax_*`), 현금영수증 발급·취소·내역, 주택금융, 건강·사회보험, 통합 묶음과 경력·대출·폐업·개인회생 패키지.
  - 등기: `registry_ai_analysis`(등기부 AI 권리분석, 성공 40P), `registry_realestate_ai`(등기 열람 + AI 분석), `iros_monitor_register`·`iros_monitor_status`·`iros_monitor_changed`·`iros_monitor_list`(등기 변동 모니터링 등록·조회).
  - 경매·점검: `court_auction_ai`·`court_auction_bid_calc`·`court_auction_batch`·`court_auction_brief`·`court_auction_recommend`·`court_auction_compare`·`court_auction_investment`·`court_auction_market_report`, `lease_safety_check`, `counterparty_compliance_report`, `vehicle_vin`, `vehicle_maintenance_kit`.
  - 공동인증서 파일·비밀번호는 Tool 입력으로 받지 않습니다. 상태 변경 Tool 은 298개, 읽기 전용은 270개입니다.
- Documented 225 tools already live on the server (568 on `all`, 389 on `business`): operator-issued building/land/vehicle registers, simple-auth certificate lookups, registry AI analysis and change monitoring, and auction/lease/counterparty checks.

## 5.24.0 (2026-12-15)

- 구매자가 바로 쓰는 예/아니오 판정 Tool 7개와 묶음 Tool 2개를 추가했습니다. 전체 Tool 이 343개(`all`), Business 가 164개가 됐습니다. 모두 읽기 전용이며 판정을 하지 못하면 과금되지 않습니다.
  - 등기부 판정(이미 발급받은 부동산 등기부 `job_id` 를 다시 씀): `registry_owner_match`(집주인·소유자 일치), `registry_secured_rights`(근저당·전세권·임차권과 금액 합계), `registry_restrictions`(압류·가압류·가처분·경매·가등기·신탁).
  - `building_use_check`: 건물 용도가 주거용인지 판정.
  - `debarred_check`: 사업자의 공공조달 부정당제재 대상 여부.
  - `vehicle_flood_check`: 차량의 침수 이력 여부. `vehicle_recall_check`: 리콜·무상점검 대상 여부(없는 차량은 판정하지 않음).
  - 묶음: `pkg_jeonse_registry_check`(전세 계약 전 등기부 3종 판정), `pkg_used_car_check`(중고차 침수·리콜 판정). 일부 항목만 판정되면 판정된 항목만큼만 차감됩니다.
- Added 7 yes/no judgment tools and 2 bundles for buyers (343 tools on `all`, 164 on `business`).

## 5.23.0 (2026-12-15)

- 건축물대장 등본 발급 Tool 2개를 추가했습니다. 전체 Tool 이 334개(`all`), Business 가 155개가 됐습니다.
  - `req_building_register`: 이용자 본인인증 없이 주소(`address`)와 대장 구분(`ledgerSe`: 일반·집합)으로 등본 발급을 접수하고 `transactionId` 를 돌려줍니다. 접수 성공 시 20P.
  - `get_building_register`: `transactionId` 로 결과를 받습니다. `result.buildingRegisterDoc` 에 문서확인번호·발급일자·소유자정보·발급문서(PDF base64)가 담깁니다. 최초 결과 80P, 준비 중 조회와 유효기간 안 재조회는 무료.
  - 두 Tool 모두 과금이 있어 `readOnlyHint: false` 입니다. 기능 서버 `https://apick.app/mcp/building-register` 에도 들어 있습니다.
- `reference/korean-building-register.md` 의 도구 표와 결과 조회 REST 예시를 바로잡았습니다.
- Added `req_building_register` and `get_building_register` to issue a certified Korean building register copy by address without end-user authentication (334 tools on `all`, 155 on `business`).

## 5.22.1 (2026-12-14)

- `TOOLS.md` 첫머리의 서버·Tool 수를 실제 구성(통합 332개 = 분야별 서버 9개의 331개 + `find_tools`)으로 바로잡았습니다. 코드 변경은 없습니다.
- Corrected the server and tool counts at the top of `TOOLS.md` (332 in `all` = 331 across 9 domain servers + `find_tools`). No code changes.

## 5.22.0 (2026-12-14)

- 공개 상품을 빠짐없이 Tool 로 제공합니다. 전체 Tool 이 332개(`all`)가 됐습니다.
  - 사업자 검색 27종: `biz_search`·`biz_search_pro`, 마케팅·휴대폰·이메일·온라인 셀러, 신설·휴폐업, 외식·카페·의료·뷰티·교육·제조·IT·건설·부동산 업종별, 지역·반경, 규모·재무·벤처·공공조달, `biz_search_stats` 통계, `biz_package_lead`·`biz_package_company`·`biz_package_region` 패키지. 새 기능 서버 `https://apick.app/mcp/business-search`.
  - 법원 경매 사진·문서: `court_auction_photos`·`court_auction_jobs_status`, `court_auction_docs`·`court_auction_docs_status`.
  - AI: `llm_sessions`(대화 세션 생성·목록·조회·초기화·삭제), `text_pronunciation`(숫자·단위·영문을 읽히는 한글로 바꾸는 TTS 전처리).
- `TOOLS.md` 끝에 실서버 `tools/list` 기준 전체 Tool 목록(분야별, 필수 입력 포함)을 추가했고 README 의 개수를 맞췄습니다.
- Every public APICK product is now an MCP tool (332 tools on `all`): 27 Korean business search tools (new `business-search` server), court auction photos and documents with job status, `llm_sessions` and `text_pronunciation`. `TOOLS.md` now ends with a complete per-server inventory generated from the live `tools/list`.

## 5.21.0 (2026-12-14)

- `--server` 가 대표 분야 11개뿐 아니라 기능·상품·서비스별 서버 이름도 받습니다(예: `--server web-llmstxt`, `--server biz-detail`). 이름은 소문자·숫자·하이픈만 허용하고, 목록은 https://apick.app/mcp-servers/ 에 있습니다.
- `web-data` 서버에 추가된 `web_llmstxt`(llms.txt 생성)·`web_research`(딥 리서치)와 `web_search` 의 `with_content`·`web_scrape` 의 `html`·`block_ads`·`remove_selector` 를 `TOOLS.md`·README 에 반영했습니다.
- `--server` now accepts any per-feature, per-product or per-service server name (e.g. `web-llmstxt`, `biz-detail`), not just the 11 group servers. Documented `web_llmstxt`, `web_research`, `web_search` `with_content` and `web_scrape` `html`/`block_ads`/`remove_selector`.

## 5.20.0 (2026-12-14)

- `web_search`·`web_crawl`·`web_batch_scrape` 가 접수형에서 **동기형**으로 바뀌었습니다. 호출 안에서 바로 결과를 돌려주고, 성공한 결과만 과금합니다(빈 결과·실패 0P). `web_crawl` 은 최대 100페이지, `web_batch_scrape` 는 최대 50 URL 입니다.
- `web_scrape`·`web_crawl`·`web_batch_scrape` 에 `actions`(wait·click·write·press·scroll), `mobile`, `wait_for`, `remove_base64_images`, `store_in_cache`, `only_main_content` 등 Firecrawl 호환 옵션과 크롤 경로 필터(`include_paths`·`exclude_paths`·`ignore_query_parameters`·`allow_external_links`·`delay`)를 문서에 반영했습니다.
- `TOOLS.md`·README·`reference/korean-web-*.md` 를 동기 응답 기준으로 갱신했습니다.
- Switched `web_search`, `web_crawl` and `web_batch_scrape` to synchronous responses (billed only for successful results; 0P for failures and empty results) and documented the Firecrawl-compatible scrape and crawl options.


## 5.19.0 (2026-12-13)

- `web-data` 서버(`https://apick.app/mcp/web-data`)를 추가했습니다. 한 페이지 Markdown 추출, 사이트맵·링크 지도, 구조화 추출·변경 감지, 검색·크롤·배치 접수와 상태 조회를 Jina Reader·Firecrawl 과 비슷한 도구 이름으로 제공합니다.
- Added the `web-data` server for Korean-optimized page reading, mapping, extraction, change detection and crawl jobs.


## 5.18.6 (2026-12-13)

- 상품별 사용법 문서(`reference/`) 112종과 README 구역을 추가했습니다: 입력값(한·영 설명), 응답 샘플(개인정보·키 가림), 응답 필드, 오류. 코드 동작 변경은 없습니다.
- Added 112 per-product guides (`reference/`) and a README section: inputs (Korean and English), sample responses (personal data and keys masked), response fields and errors. No code changes.


## 5.18.5 (2026-12-12)

- `vehicle_model_info` 응답 문서에 `data.이미지`(공식 이미지)와 `data.대표이미지`(공식 이미지가 없는 차종의 모델 대표 이미지, AI 편집)를 적었습니다. 원본 이미지의 라이선스에 따라 `출처` 를 함께 표시해야 합니다. 도구 이름과 개수는 그대로입니다.
- Documented `data.이미지` (official images) and `data.대표이미지` (a representative model image, AI-edited, returned when a model has no official image) in the `vehicle_model_info` response; show the `출처` as the original image license requires. Tool names and counts unchanged.

## 5.18.4 (2026-12-10)

- README 의 전체 상품 표를 서버에 열린 상품 353개·기능별 패키지 111종 기준으로 갱신했습니다. 도구 이름과 개수는 그대로입니다.
- README product table refreshed (353 products, 111 per-feature packages). Tool names and counts unchanged.

## 5.18.3 (2026-12-09)

- 서브에이전트 문서를 서버의 새 업무 종류(outline·answer·locate·triage·scan·changes)와 위임 기준에 맞췄습니다. 도구 이름과 개수는 그대로입니다.
- Subagent docs now describe the server's new job kinds and delegation guidance. Tool names and counts are unchanged.

## 5.18.2 (2026-12-08)

- README 에 에이픽 전체 지원 상품 표와 기능별 패키지·apick-api·REST API 이용 안내를 추가했습니다.

## 5.18.1 (2026-12-08)

- 지원 서식을 338종으로 늘린 서버에 맞춰 문서의 서식 수를 갱신했습니다(신규 36종: 상속·가사·투자·금융·직장 내 괴롭힘·공문 등). 도구 이름·개수는 그대로이며 도구 정의는 서버에서 내려오므로 브릿지 코드 변경은 없습니다. 서식 키는 무료 `form_list` 로 확인합니다.
- Updated the documented form count to 338 to match the server (36 new forms: inheritance, family, investment, finance, workplace harassment, official letters and more). Tool names and counts are unchanged; tool definitions come from the server, so the bridge code is unchanged. List the keys with the free `form_list`.

## 5.18.0 (2026-12-02)

- `req_vehicle_register_doc`·`get_vehicle_register_doc` 와 `vehicle_model_info` 의 `제원` 에 타이어 추천 항목을 문서에 반영했습니다. `추천타이어`(`{전륜, 후륜, 기준}`)는 등급 확정 시 그 등급의 순정 규격이고, 등급이 없거나 부정확하면 같은 연식·엔진의 선택 규격 중 상위 사양(가장 큰 휠) 기준 추정값입니다. `등급별타이어`(`[{등급, 전륜, 후륜}]`, 규격이 갈릴 때만)·`타이어옵션`·`타이어안내` 가 함께 오고, 등급에 따라 갈리는 차는 `전륜타이어`·`후륜타이어` 가 비며 `타이어기준` 이 `등급에 따라 다름` 입니다.
- 도구 이름·개수는 그대로이며 도구 정의는 서버에서 내려오므로 브릿지 코드 변경은 없습니다.
- Documented the tire recommendation fields in `제원` for `req_vehicle_register_doc`, `get_vehicle_register_doc` and `vehicle_model_info`. `추천타이어` (`{전륜, 후륜, 기준}`) is the factory size of the confirmed trim, or an estimate from the top specification (largest wheel) among the sizes for the same year and engine when the trim is missing or inexact. `등급별타이어` (`[{등급, 전륜, 후륜}]`, only when sizes differ), `타이어옵션` and `타이어안내` come with it; for trim-dependent cars `전륜타이어` and `후륜타이어` stay empty and `타이어기준` is `등급에 따라 다름`.
- Tool names and counts are unchanged; tool definitions come from the server, so the bridge code is unchanged.
## 5.17.0 (2026-12-02)

- 법원 경매 신규·변경 피드 도구 `court_auction_changes`(Business)를 문서에 반영했습니다. `since`(ISO 시각) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 물건만 변경 순서로 받고(한 번에 최대 500건, 호출 1회 60P), 응답의 `next_cursor` 로 같은 변경을 두 번 받거나 빠뜨리지 않고 이어 받습니다. 변경이 없어도 정상 조회로 과금되며 잘못된 조건은 과금 없이 오류로 옵니다.
- Tool 수: all 255(domain 254 + `find_tools`), Business 109, 조회 전용 173. 물건 사진·문서는 파일 응답이라 MCP 도구가 아니며 `apick-api` 로 받습니다.
- Documented the new Business tool `court_auction_changes`: items that are new or changed since a given time (ISO), in change order, up to 500 per call, 60P per call, continued through `next_cursor` without duplicates or gaps. An empty result is still a billed lookup; invalid conditions return an error without a charge.
- Tool counts: 255 on `all` (254 domain + `find_tools`), 109 on Business, 173 read-only. Item photos and documents return files, so they are not MCP tools; use `apick-api` for them.

## 5.16.0 (2026-12-02)

- 교통민원 통합조회 도구 `req_efine_bundle`·`get_efine_bundle`(Business)를 문서에 반영했습니다. 경찰청 교통민원 12종(운전면허 보유·상태, 벌점, 정지·결격기간, 국제운전면허, 무인단속내역, 미납·기납 과태료·범칙금, 위반 사실확인 요청, 교통사고 사실확인원 대상) 중 `products` 로 고른 조회만 간편인증 한 번으로 실행하며 상품당 60P입니다. 본인 주민등록번호 `rrn`(13자리 또는 뒤 7자리)이 필요하고 서버는 암호화해 보관하며 응답에 싣지 않습니다.
- Tool 수: all 254(domain 253 + `find_tools`), Business 108, 조회 전용 172. 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로입니다.
- Documented the new Business tools `req_efine_bundle` and `get_efine_bundle`: run only the products you pick from 12 police traffic civil-service lookups (licence status, penalty points, suspension and disqualification periods, international licence, automated enforcement records, unpaid and paid fines and penalties, violation confirmation requests, accident confirmation cases) under one approval, 60P per product. They need your own resident registration number `rrn` (13 digits or the last 7), which the server stores encrypted and never returns.
- Tool counts: 254 on `all` (253 domain + `find_tools`), 108 on Business, 172 read-only. Tool definitions come from the server, so the bridge code is unchanged.

## 5.15.0 (2026-12-01)

- 법원 경매 목록 검색 도구 `court_auction_search`(Business)를 문서에 반영했습니다. 법원·용도·시도·시군구·매각기일·최저매각가격 조건으로 전국 입찰 예정 물건 목록(한 번에 최대 100건, 매각기일 순)을 찾고, 호출 1회 40P입니다. 조건에 맞는 물건이 없어도 정상 조회로 과금되며 잘못된 조건은 과금 없이 오류로 옵니다. 응답의 `caseNo`·`courtCode` 를 `court_auction` 에 보내 사건 상세를 이어 받습니다.
- Tool 수: all 252(domain 251 + `find_tools`), Business 106, 조회 전용 172.
- Documented the new Business tool `court_auction_search`: search upcoming Korean court auction items by court, property kind, region, sale date and minimum bid price (up to 100 per call, ordered by sale date), 40P per call. An empty result is still a billed lookup; invalid conditions return an error without charge. Send an item's `caseNo` and `courtCode` to `court_auction` for case details.
- Tool counts: 252 on `all` (251 domain + `find_tools`), 106 on Business, 172 read-only.

## 5.14.5 (2026-11-24)

- 등기 열람·발급 도구(`registry_realestate_jobs_create`·`registry_corporate_jobs_create`) 설명의 요금을 현재 값으로 맞췄습니다: 열람 1300P · 발급 1700P(PDF 전송 포함). 2026-11-23 요금 변경 안내 문구는 지웠습니다.
- 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로입니다.
- Updated the pricing in the registry view/issue tool descriptions to the current rates: 1300P for view and 1700P for issue (PDF delivery included). The notice about the 2026-11-23 change was removed.
- Tool definitions are served by the server, so the bridge code is unchanged.

## 5.14.4 (2026-11-23)

- 서식 목록 `form_list`·서식 필드 `form_fields` 결과의 제공 상태 `status`(서비스·준비중)와 `available`을 문서에 반영했습니다. 실제로 통용되는 양식을 확인하는 중인 준비중 서식(`available: false`)은 `form_document`가 `FORM_PREPARING` 오류로 답하며 차감하지 않고, `form_bundle`은 ZIP의 `_index.txt`에 실패로 적습니다.
- 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로입니다.
- Documented the availability fields `status` and `available` in `form_list`/`form_fields` results. Forms in preparation (`available: false`) are rejected by `form_document` with `FORM_PREPARING` at no charge, and `form_bundle` lists them as failures in the ZIP's `_index.txt`.

## 5.14.3 (2026-11-23)

- 차량목록 조회 `vehicle_catalog` 에 `specId`(제원관리번호) 파라미터를 문서에 추가했습니다. 넣으면 그 한 건만 `차량`으로 돌려주며 다른 조건은 무시합니다. 목록의 각 행에 `제원관리번호`가 담기는 것도 적었습니다. 무료입니다.
- 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로입니다.
- Documented the `specId` (spec ID) parameter of `vehicle_catalog`: when set, only that vehicle is returned in `차량` and other filters are ignored. List rows now include `제원관리번호`. Free of charge.

## 5.14.2 (2026-11-23)

- 문서 도구 `document_create`·`document_update`의 `content` 설명에 글 속 이미지 노드 `inlineImage`(서명·도장·이미지를 글자 사이에 넣고, 글자처럼 취급하거나 글자 위에 표시)를 적었습니다. 도구 정의는 서버에서 오므로 브릿지 코드는 바뀌지 않았습니다.
- Documented the inline image node `inlineImage` (signature, stamp or image placed between characters, treated like a character or drawn over the text) in the `content` description of `document_create` and `document_update`. Tool definitions come from the server, so the bridge code is unchanged.

## 5.14.1 (2026-11-23)

- 차량목록 조회 도구 `vehicle_catalog` 가 무료가 되었습니다. 포인트가 차감되지 않으며 입력 오류·서버 오류는 오류로 응답합니다. 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로입니다.
- 자동차등록원부 REST 결과에 차량 제원이 `제원`으로 항상 함께 담기며 추가 요금이 없다는 점을 문서에 적었습니다.
- The `vehicle_catalog` tool is now free of charge; no points are deducted. Input and server errors are returned as errors. Tool definitions come from the server, so the bridge code is unchanged.
- Documented that the vehicle register REST result always includes the vehicle specifications as `제원` at no extra charge.

## 5.14.0 (2026-11-23)

- 차량목록 조회 도구 `vehicle_catalog` 를 추가했습니다(건당 10P). 제조사만 넣으면 그 제조사의 전체 목록을, 모두 비우면 전체 차량 목록을 제조사·차명·연식·등급 단위로 돌려줍니다(타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기 포함). 한 번에 최대 10,000건이며 `다음오프셋`으로 이어 조회합니다. 정상 조회는 0건이어도 과금되고, 입력 오류(알 수 없는 브랜드 포함)·서버 오류는 과금되지 않습니다.
- `vehicle_model_info` 의 차종 목록 응답(`차종목록[]`)에 `연식별등급`이 더해진 것을 문서에 적었습니다.
- 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로입니다.
- Added the `vehicle_catalog` tool (10 points per call): flat brand/model/year/trim rows (with tire and wheel sizes when known) for one brand or every vehicle, up to 10,000 rows per call and continued with `다음오프셋`. Normal calls are charged even when empty; input errors (including unknown brands) and server errors are free.
- Documented the `연식별등급` (model year → trims) field now included in `vehicle_model_info` model lists.

## 5.13.0 (2026-11-20)

- 국민연금 증명서 발급 9종 도구 18개를 추가했습니다: `req_`/`get_` + `nps_join_cert`(가입자 가입증명)·`nps_career_cert`(연금산정용 가입내역 확인서)·`nps_lump_sum_cert`(일시금 지급내역)·`nps_rehabilitation_cert`(개인회생 신청용 확인서)·`nps_pension_tax_cert`(연금소득 원천징수영수증)·`nps_pension_payment_cert`(수급증명서 재발급)·`nps_member_cert`(가입자증명서)·`nps_paid_cert`(보험료 납부확인서)·`nps_contribution_unpaid_cert`(보험료 미납증명). 공통 입력 `purpose`·`pdf`·`format`과 상품별 `lang`·`year`·`maskRrn`·`workplaceNo`·`fromYear`·`toYear`를 받고, PDF를 요청하면 결과의 `발급.발급문서`(base64)로 받습니다. 접수 20P, 최초 결과 60P, 재조회 무료입니다.
- TOOLS.md·README의 도구 수를 서버 현재 목록에 맞췄습니다(전체 250개, Business 104·Finance 7·Vision 8). 이미 서버에 있던 `debarred_company`·`tax_cert_verify`·`tax_invoice_third_party_check`·`std_price_commercial`·`loan_interest_rate`·`intl_interest_rate`·`kyc_verify`도 목록에 넣었습니다.
- 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로입니다.
- Added 18 tools for nine National Pension certificates (`req_`/`get_` + `nps_join_cert`, `nps_career_cert`, `nps_lump_sum_cert`, `nps_rehabilitation_cert`, `nps_pension_tax_cert`, `nps_pension_payment_cert`, `nps_member_cert`, `nps_paid_cert`, `nps_contribution_unpaid_cert`). They take the shared `purpose`, `pdf` and `format` inputs plus product-specific `lang`, `year`, `maskRrn`, `workplaceNo`, `fromYear` and `toYear`; a requested PDF arrives as base64 in the result's `발급.발급문서`. Acceptance 20 points, first result 60 points, re-reads free.
- Synced the tool counts in TOOLS.md and README with the server (250 in total; Business 104, Finance 7, Vision 8) and listed tools that were already live but undocumented.

## 5.12.2 (2026-11-19)

- 부동산·법인 등기 열람·발급(`registry_realestate_jobs_create`·`registry_corporate_jobs_create`) 설명의 환급 안내를 고쳤습니다. 발급이 실패하면 같은 `job_id` 로 결과 조회(`POST /rest/registry_jobs/:job_id/download`)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 조회를 하지 않으면 환급되지 않고, 접수 후 24시간이 지난 조회는 환급되지 않습니다.
- 주소(`query`)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급합니다. 특정 건물·호실은 `registry_realestate_search` 결과의 `pin`(부동산고유번호)으로 접수하세요. 열람 850P·발급 1250P(2026-11-23 00:00 KST부터 열람 1300P·발급 1700P)와 검색 40P(결과가 없어도 정상 종료 시 차감) 표기도 서버 설명과 맞췄습니다.
- 도구 정의는 서버에서 내려오므로 브릿지 코드는 그대로이고, 도구 수도 그대로입니다(전체 225개).
- Corrected the refund notes of `registry_realestate_jobs_create` and `registry_corporate_jobs_create`: when issuance fails, the amount charged at submission is refunded when you call the result endpoint (`POST /rest/registry_jobs/:job_id/download`) with the same `job_id`. Without that call there is no refund, and calls made more than 24 hours after submission are not refunded.
- Address (`query`) submissions issue the top matching register for that exact address; use the `pin` from `registry_realestate_search` for a specific building or unit. Prices (view 850P, issue 1250P; 1300P / 1700P from 2026-11-23 00:00 KST) and the 40P search charge (also charged when a completed search finds nothing) now match the server descriptions.

## 5.12.1 (2026-11-19)

- `transfer_1won`(1원 인증)에 선택 입력 `idempotency_key` 를 문서화했습니다. 응답을 받지 못해 다시 호출할 때 같은 키를 넣으면 1원을 다시 보내지 않고 처음 결과를 요금 없이 돌려줍니다(`api.idempotent_replay: true`). 결과를 확인할 수 없는 키는 다시 보내지 않고 `IDEMPOTENCY_OUTCOME_UNKNOWN` 으로 알려 줍니다. 입금통장메모는 자동 생성되며 응답 값으로 인증합니다.
- 도구 수는 그대로입니다(전체 225개).
- Documented the optional `idempotency_key` input of `transfer_1won`: retrying with the same key returns the first result without depositing again or charging (`api.idempotent_replay: true`). Keys whose outcome cannot be confirmed are not resent (`IDEMPOTENCY_OUTCOME_UNKNOWN`). The deposit memo is generated automatically; verify with the value in the response.

## 5.12.0 (2026-11-17)

- 사업자 서버(`business`)에 `ecommerce_registration`(통신판매업 신고 조회)을 추가했습니다. 사업자등록번호로 통신판매업 신고 이력 전부(신고번호·상호·대표자·운영상태·신고일자·신고기관·소재지)를 돌려주며 정상영업 신고가 앞에 옵니다. 건당 10P(결제 이력 필요)이고, 신고 이력이 없으면 `count` 0 으로 응답하며 차감되지 않습니다.
- 사업자 서버 82개, 전체 도구 수는 225개입니다. 조회 전용 도구는 163개입니다.
- Added `ecommerce_registration` to the `business` server: returns every e-commerce (mail-order) business registration filed by a Korean business, active ones first. 10 points (paid account required); no charge when there are none (`count` 0).
- 82 tools on `business`, 225 in total; 163 are read-only.

## 5.11.0 (2026-11-17)

- 이미지 서버(`vision`)에 `face_similarity`(얼굴 유사도 비교)를 추가했습니다. 기준 사진과 비교 사진의 대표 얼굴이 같은 사람인지 0~1 점수·판정(`is_match`)·구간(높음·보통·낮음)으로 돌려줍니다. 신분증 사진과 셀피 대조에 씁니다. 기본 10P이며 얼굴을 찾지 못하면 과금되지 않습니다. 얼굴 특징값은 응답에 담지 않습니다.
- OCR 서버(`ocr`)에 `business_doc_ocr`(사업자 서류 판독)를 추가했습니다. 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서 사진을 항목별로 읽고(주민등록번호는 뒤 6자리 가림) 등록번호 검증과 읽지 못한 필수 항목을 알려주며, `check_status=1`이면 현재 사업자 상태도 함께 확인합니다(추가 요금 없음). 판독 20P이며 결제 이력이 있는 계정에서 쓸 수 있고, 글자를 읽지 못했거나 사업자 서류가 아니면 과금되지 않습니다.
- 이미지 서버 7개, OCR 서버 7개, 전체 도구 수는 224개입니다. 조회 전용 도구는 162개입니다.
- Added `face_similarity` to the `vision` server: compares the main faces in a reference image and another image and returns a 0-1 score, a match decision and a level. 10 points by default; no charge when no face is found. Face feature vectors are never returned.
- Added `business_doc_ocr` to the `ocr` server: reads Korean business registration, e-commerce registration, corporate registry and seal certificates field by field (resident registration numbers are masked), validates the registration number, lists unread required fields, and optionally checks the current business status at no extra cost. 20 points per document (requires a paid account); no charge when no text or no business document is found.
- 7 tools on `vision`, 7 on `ocr`, 224 in total; 162 are read-only.

## 5.10.1 (2026-11-12)

- 틱톡 프로필 조회(`tiktok_profile`)가 종료돼 문서의 웹 서버 설명에서 틱톡을 뺐습니다. 도구 수는 그대로입니다(웹 35개, 전체 222개).
- `coupang_product` 설명에 품절 안내를 더했습니다. 품절 상품도 정상 응답이며 과금되고, `is_in_stock` 은 `false`, 판매가는 빈 값일 수 있습니다.
- `tiktok_profile` is retired; removed TikTok from the `web` server description. Tool counts are unchanged (35 on `web`, 222 in total).
- `coupang_product` now notes that sold-out items are returned and billed (`is_in_stock` false, price may be empty).

## 5.10.0 (2026-11-11)

- 웹 서버(`web`)에서 `tiktok_profile`(틱톡 프로필)·`naver_shopping_product`(네이버 브랜드스토어 상품)·`linkedin_profile`(링크드인 프로필)을 뺐습니다. 응답 시간·성공률이 공개 기준에 못 미쳐 공개 전 점검으로 돌렸고, 기준을 충족하면 다시 공개합니다. 호출하면 과금 없이 실패합니다. 웹 서버는 35개, 전체 도구 수는 222개입니다.
- `coupang_product`(쿠팡 상품 조회)를 다시 정상 제공합니다. 응답은 보통 15~30초이며 최대 40초 안에 끝납니다. 클라이언트의 요청 시간 제한은 45초 이상으로 잡으세요.
- Removed `tiktok_profile`, `naver_shopping_product` and `linkedin_profile` from the `web` server while they are under pre-release review (latency and success rate below the public bar). Calls fail without charge. The `web` server now has 35 tools, 222 in total.
- `coupang_product` is available again. Typical response is 15–30 s with a 40 s upper bound; set client timeouts to at least 45 s.

## 5.9.0 (2026-11-11)

- 금융 서버(`finance`)에 `exchange_rate`(월평균·연평균 환율 조회)를 추가했습니다. 원화 기준 50여 개 통화의 월평균 환율과 연평균 환율을 월 단위로 돌려줍니다. `month`(YYYYMM)를 생략하면 지난달이고, `currency`로 통화를 고를 수 있습니다. JPY·IDR·VND 는 100단위(`unit`=100) 값입니다. 호출당 5P, 실패하면 과금되지 않습니다. 전체 도구 수는 225개입니다.
- Added `exchange_rate` to the `finance` server: monthly and yearly (year-to-date for the current year) average KRW exchange rates for about 50 currencies. `month` (YYYYMM) defaults to last month; `currency` filters codes; JPY, IDR and VND are quoted per 100 units. 5 points per call, no charge on failure. 225 tools in total.

## 5.8.5 (2026-11-09)

- 간편인증 접수 공통 계약에 `telco`(통신사 코드) 입력을 추가했습니다. `authProvider=pass`(통신사 PASS)일 때만 필수이며 `S`(SKT)·`K`(KT)·`L`(LGU+)·`SA`·`KA`·`LA`(각 알뜰폰)를 받습니다. 다른 인증수단은 기존처럼 `telco` 없이 요청합니다.
- Added `telco` (carrier code) to the shared simple-auth request contract. Required only for `authProvider=pass`; other providers keep working without it.

## 5.8.4 (2026-11-09)

- 지원 서식을 200종으로 늘린 서버에 맞춰 문서의 서식 수를 갱신했습니다(신규 40종: 희망퇴직 신청서·근로조건 변경 확인서·연차사용 촉진 통지서·보안서약서·교육 이수 확인서·수습사원 평가서·계약 만료 통지서·채용 공고문·면접 안내 통지서·채용 취소 통지서, 토지 매매계약서·건물 사용대차 계약서·부동산 중개 의뢰서·퇴거 통지서·차임 증감 합의서, 위탁생산 계약서·총판 계약서·대리점 계약서·기술이전 계약서·운송계약서·임치(보관) 계약서, 급여대장·기부금 영수증·원천징수 영수증·채무변제 계약서·대출 신청서·분할상환 약정서, 회의 소집 통지서·주간 업무보고서·외주 의뢰서·자산 목록표·시설 사용 신청서, 의견서(법원)·이의신청서·정정보도 요청서·법률구조 신청서·채무 이행 독촉장, 방과후학교 신청서·결석계·이사 안내문).
- Updated documented form count to 200 to match the server (40 new forms across HR, real estate, business, tax/finance, operations, civil, and life/school categories).

## 5.8.3 (2026-11-08)

- 지원 서식을 160종으로 늘린 서버에 맞춰 문서의 서식 수를 갱신했습니다(신규 28종: 퇴직금 지급 확인서·인사평가표·표창장·취업규칙·육아휴직 신청서·체불임금 진정서, 프리랜서 용역계약서·동업계약서·컨설팅 계약서·유지보수 계약서·장비 임대차 계약서·계산서·물품수령증·자금일보·반품 교환 신청서·사내 교육 신청서, 이행각서·지불각서·상속재산 분할협의서·토지사용승낙서·직무수행계획서, 교외체험학습 신청서·체험학습 보고서·독서기록장·학교 추천서·결혼식 초대장·부고장·개업 안내문).
- Updated documented form count to 160 to match the server (28 new forms across HR, business, civil, and life/school categories).

# 5.8.2

- `document_assist`에 대화 맥락 입력 `history`와 서식 전환 확인 응답(`switch: true`, 차감 없음)을 문서화했습니다. 입력 글자 수 상한을 실제 값(3,000자)으로 바로잡았습니다.
- Documented the `history` input and the free template-switch confirmation (`switch: true`) for `document_assist`, and corrected the text limit to 3,000 characters.

## 5.8.1

- 공개 도구 수·읽기 전용 안내·패키지 버전 검증을 갱신했습니다. 5.8.0은 게시 전 검사에서 중단되어 npm에 게시되지 않았습니다.
- Updated metadata checks for the expanded tool set. Version 5.8.0 was stopped by pre-publish tests and was not published to npm.

## 5.8.0

- 문서 작성·첨부·검증·출력 도구 18개와 총 224개 도구 안내를 추가했습니다.
- Added documentation for 18 document operations; the bridge preserves nested arguments and verification results unchanged.

## 5.7.1 (2026-11-04)

- 자동차등록원부 PDF·JSON을 제공하는 REST·SDK 경로를 안내했습니다.
- Documented REST and SDK access to vehicle register text and the optional VIN.

## 5.6.1 (2026-11-03)

## 5.7.0 — 2026-11-04

- 문서함·AI 제안·견적·DOCX 도구 8종을 문서화했습니다. 전체 206개, 분야별 205개, Convert 39개입니다.
- Documented eight document tools, shared purchase history, retention and retry contracts.

현재 제공하지 않는 Tool 2종(`geocode`·`public_price`)을 문서에서 뺐습니다. 이제 문서의 개수가 실제 `tools/list` 와 같습니다(통합 198개, 분야별 197개, Business 81개).

Removes two tools that are not currently offered (`geocode`, `public_price`) from the docs so the documented counts match `tools/list` (198 total, Business 81).

## 5.6.0 (2026-11-03)

서식 AI 채우기 Tool 을 추가하고 지원 서식을 130종으로 넓혔습니다(통합 200개, Convert 31개).

- `form_ai_fill` — 상황을 문장으로 적으면(최대 3,000자) 서식 항목에 맞는 값만 골라 돌려줍니다. 경위·사유 같은 서술 항목은 적은 사실만으로 다듬고, 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 둡니다. `data` 로 준 값은 바꾸지 않습니다. 결과 `values` 를 `form_document` 의 `data` 로 넘기면 됩니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다.
- `form_document`·`form_bundle`·`form_list` 가 다루는 서식이 100종에서 130종으로 늘었습니다(시말서·경위서·품의서·지출결의서·고소장·탄원서 등).
- `form_bundle` 의 `forms` 항목 스키마를 배열 항목 정의로 바로잡아, 속성 이름을 엄격하게 검사하는 클라이언트에서도 Tool 이 빠지지 않습니다.

Adds `form_ai_fill` (AI form filling from a situation description; unknown facts stay blank; 20P) and expands form generation to 130 forms (200 tools total, Convert 31).

## 5.5.0 (2026-11-03)

서식 지원 Tool 4종을 추가했습니다(통합 199개, Convert 30개). 조회 3종은 무료이고 묶음 생성은 성공한 건만 합계 과금합니다.

- `form_list` — 만들 수 있는 서식 100종의 키·이름·분류·필드 수를 돌려줍니다. `category`·`keyword` 로 좁힙니다. 무료.
- `form_fields` — 서식 1종의 입력 항목(키·라벨·형식·필수 여부·예시)을 돌려줍니다. 무료.
- `form_preview` — 문서를 만들지 않고 자유 문장·정형 필드를 해석한 결과와 비어 있는 필수 항목을 돌려줍니다. 무료.
- `form_bundle` — 서식 최대 10건을 한 번에 만들어 ZIP 하나로 돌려줍니다. 항목마다 `form_document` 와 같은 입력을 쓰고, 실패 사유는 ZIP 안 `_index.txt` 에 남깁니다.
- `form_document` 지원 서식이 50종에서 100종으로 늘었고, 서명·도장 이미지(data URL)를 넣을 수 있습니다.

Adds three free form helpers plus a 10-item ZIP bundle (199 tools total, Convert 30) and expands `form_document` to 100 form types with signature/stamp images.

## 5.4.0 (2026-11-02)

서식 자동작성 Tool 1종을 추가했습니다(통합 192개, Convert 26개).

- `form_document` — 계약서·증명서·신고서 50종을 자유 문장(`text`) 또는 정형 필드(`data`)로 받아 PDF·DOCX·HWPX·RTF·HTML·MD·TXT·JSON·XLSX 로 만듭니다. 없는 항목은 오류 없이 빈칸으로 남습니다. 문서 포맷 100P·값 포맷 30P.
- 서식 키·필드 정의는 무료 REST(`/rest/form_list`·`/rest/form_fields`)에서 확인합니다.

Adds one Korean form-generation tool (192 total, Convert 26). 50 form types, free-form text and/or structured fields, blank fields left blank, nine output formats.
## 5.3.0 (2026-11-02)

기업·공시 Tool 3종을 추가했습니다(통합 191개, Business 81개·Web 38개·Finance 4개·Identity 그대로). 모두 조회 전용입니다.

- `dart_disclosure` — 기업 공시를 유형별로 나눠 공시 밀도와 위험 공시 타임라인을 분석합니다. `corpCode`를 생략하면 기간 전체를 훑고, 넣으면 해당 기업으로 좁힙니다. 호출당 50P.
- `dart_company` — 기업 개황에 최근 90일 공시 이벤트와 위험 신호를 붙여 상장구분·업력·위험공시를 한 장으로 정리합니다. 호출당 30P.
- `dart_financials` — 재무제표 계정에서 영업이익률·순이익률·부채비율·유동비율·ROE·ROA와 전년 대비 성장률, 적자·과다부채 신호를 계산합니다. 호출당 50P.
- 실패·0건 호출은 과금되지 않습니다. `TOOLS.md` 색인·분야별 표·본문 절과 `README` 수치를 서버 목록 191개에 맞췄습니다(조회 146개·상태 변경 45개).

Adds three corporate-disclosure tools (191 tools total; Business 81). All are read-only.

- `dart_disclosure` — disclosure event mix, per-company density and a high-risk timeline; `corpCode` narrows the range to one company. 50 points per call.
- `dart_company` — company profile with the last 90 days of disclosure events and risk flags. 30 points per call.
- `dart_financials` — margins, debt and current ratios, ROE/ROA, year-over-year growth and distress flags. 50 points per call.
- Failed or empty calls are not charged. `TOOLS.md` and `README` counts now match the 191-tool server list (146 read-only, 45 state-changing).

## 5.2.0 (2026-11-01)

웹 데이터 가공 4종을 추가했습니다(통합 188개, Business 78개·Web 38개·Finance 4개). 모두 조회 전용입니다.

- `crypto_market` — 국내외 주요 거래소의 원화·USDT 시세를 모아 코인별 한국 시장 프리미엄을 계산합니다. `symbols`를 생략하면 BTC·ETH·XRP·SOL·DOGE를 봅니다. 일부 거래소가 응답하지 않으면 `partial: true`와 나머지 시세를 돌려줍니다. 호출당 30P.
- `url_to_markdown` — 웹페이지 본문에서 메뉴·광고·각주를 걷어 내 Markdown과 구조화 JSON으로 정리합니다. `format`은 `markdown`·`json`·`both`. 호출당 15P.
- `web_capture_extract` — 페이지 전체 화면 이미지와 화면에 보이는 글자의 `x`·`y`·`width`·`height`를 함께 돌려줍니다. 호출당 20P.
- `email_risk_batch` — 이메일 최대 100건의 형식·일회용 메일·무료 메일·공용 주소 여부와 위험 등급(`high`·`medium`·`low`)을 한 번에 판정합니다. 도메인 목록으로 판정하며 메일 서버는 조회하지 않습니다. 호출당 20P.
- 실패한 호출은 과금되지 않습니다. `TOOLS.md` 색인·분야별 표·본문 절과 `README` 수치를 서버 목록 188개에 맞췄습니다(조회 143개·상태 변경 45개).

Adds four web-data tools (188 tools total; Business 78, Web 38, Finance 4). All are read-only.

- `crypto_market` — Korean-won and USDT prices by coin with the Korea premium; `symbols` defaults to BTC·ETH·XRP·SOL·DOGE; partial exchanges return `partial: true`. 30 points per call.
- `url_to_markdown` — turns a page's main content into clean Markdown and structured JSON (`format`: `markdown`, `json`, `both`). 15 points per call.
- `web_capture_extract` — full-page screenshot plus on-screen text blocks with `x`·`y`·`width`·`height`. 20 points per call.
- `email_risk_batch` — checks up to 100 addresses for syntax, disposable, free and role-account flags with a risk level; domain-list based, no mailbox probing. 20 points per call.
- Failed calls are not charged. `TOOLS.md` and `README` counts now match the 188-tool server list (143 read-only, 45 state-changing).

## 5.1.1 (2026-10-29)

README에 클라이언트 MCP 도구 대기 시간 안내를 더했습니다. 대부분의 Tool은 2분 안에 끝나지만 음성 받아쓰기·긴 대화·그림 생성·등기 발급은 몇 분이 걸리므로 대기 시간을 최소 120초, 이런 Tool을 쓰면 660초 이상으로 두세요(Claude Code: 서버 항목 `"timeout": 660000` 또는 `MCP_TOOL_TIMEOUT`). 코드와 Tool 목록은 바뀌지 않았습니다.

README now explains client tool timeouts. Most tools finish within two minutes; speech-to-text, long chats, image generation and registry issuance can take several minutes, so set the MCP tool timeout to at least 120 seconds, or 660 seconds for those tools (Claude Code: `"timeout": 660000` on the server entry or `MCP_TOOL_TIMEOUT`). No code or tool-list changes.

## 5.1.0 (2026-10-28)

통합 조회 묶음 6개 Tool을 추가했습니다(통합 184개, Business 77개). 한 번 인증으로 여러 조회를 처리합니다.

- `req_nps_bundle` / `get_nps_bundle` — 국민연금 가입내역·소득공제용 납부확인서·경력이력을 승인 한 번으로 조회합니다. 최초 결과 126P(3종 묶음).
- `req_hometax_bundle` / `get_hometax_bundle` — 개인 국세 9종 중 `products`로 고른 조회만 홈택스 간편인증 한 번으로 실행합니다. 과금은 고른 상품 단가의 합입니다.
- `req_hometax_biz_bundle` / `get_hometax_biz_bundle` — 사업자 국세 15종 중 `products`로 고른 조회만 실행합니다. `business_no`와 대표자 확인(`agreed: true` 또는 이전 `bind_id`)이 필요합니다.
- 담지 않은 조회는 인증도 수집도 하지 않으며, 고른 조회가 모두 실패하면 과금되지 않습니다. 같은 인증 단위의 조회는 승인 요청을 한 번만 보냅니다.
- `TOOLS.md`에 빠져 있던 `land_info`·`geo_site_score`·`geo_address_cleanup`과 새 묶음 6개를 더해 전체 184개 목록·Business 77개 표를 서버와 맞췄습니다.

Adds six lookup-bundle tools (184 tools total, 77 on the Business server). One phone approval runs several lookups.

- `req_nps_bundle` / `get_nps_bundle` — three pension lookups under one approval; 126P for the first result.
- `req_hometax_bundle` / `get_hometax_bundle` — runs only the personal tax products listed in `products` under one approval; billing is the sum of the selected products.
- `req_hometax_biz_bundle` / `get_hometax_biz_bundle` — same for 15 business tax products; needs `business_no` and representative consent (`agreed: true` or a previous `bind_id`).
- Products not listed are neither approved nor collected, and nothing is charged when every selected lookup fails. Lookups sharing one authentication unit request approval only once.
- `TOOLS.md` now documents `land_info`, `geo_site_score`, `geo_address_cleanup` and the six bundles, so the 184-tool inventory and the 77-tool Business table match the server.

## 5.0.0 (2026-10-25)

스킬 판매·실행은 [리퀘오 REQEO](https://reqeo.com/dev_guide/skills)로 이전했습니다. 원격 MCP 주소는 `https://reqeo.com/mcp/skills`입니다. 리퀘오 계정에서 발급한 인증키로 연결하세요. 두 서비스의 계정과 포인트는 별개이며 에이픽 인증키는 전달하지 않습니다. `--server skills`는 이전 안내와 함께 종료합니다. 일반 API·TTS·설치형 에이전트는 계속 지원합니다.

Skill sales and execution have moved to [REQEO](https://reqeo.com/dev_guide/skills). Connect directly to `https://reqeo.com/mcp/skills` with a key from your REQEO account. Accounts and points are separate; APICK credentials are not forwarded. `--server skills` exits with a migration notice. General APIs, TTS and the installed agent remain supported.

# 4.15.0

- 등기 Tool 목록을 서버와 맞췄습니다. 서버에 없는 `registry_jobs_status`·`registry_jobs_download`를 목록과 설명에서 뺐습니다. 열람·발급 2종은 한 호출로 결제와 PDF 확보를 끝내고 PDF를 돌려주며(최대 180초, 건당 850P, 실패 시 차감 없음), 다시 받을 때는 응답 헤더 `X-Apick-Job-Id`를 `job_id`로 `POST /rest/registry_jobs/:job_id/download`에 보냅니다(건당 30P).

- The registry tool list now matches the server. `registry_jobs_status` and `registry_jobs_download` were removed from the index and descriptions (175 tools). The two view/issue tools submit, pay and return the PDF in one call (up to 180 seconds, 850P per issue, no charge on failure); to fetch the same PDF again, send `X-Apick-Job-Id` as `job_id` to `POST /rest/registry_jobs/:job_id/download` (30P per issue).

# 4.14.2

- 등기 Tool 4개(`registry_realestate_jobs_create`·`registry_corporate_jobs_create`·`registry_jobs_status`·`registry_jobs_download`) 설명을 서버 동작에 맞췄습니다. 열람이 끝나 `completed`가 되면 830P가 확정되고(이후 환급 없음), 그 전에 실패하거나 접수 후 3분 안에 끝나지 않으면 전액 환급됩니다. PDF는 그 뒤 준비되며 `pdf_state`가 `ready`일 때 받습니다. 준비 중 다운로드는 HTTP 202로 안내하고 차감하지 않습니다. 보관 기한은 PDF 준비 시점부터 72시간입니다.

- Updated the four registry tool descriptions: 830P is confirmed once the job is `completed` (no refund afterwards) and fully refunded if it fails earlier or does not finish within three minutes. Download once `pdf_state` is `ready`; while the PDF is being prepared the download returns HTTP 202 without a charge. PDFs are kept for 72 hours from when they are ready.

# 4.14.1

- 요금 안내 문구를 서버와 맞췄습니다. `README.md`·`TOOLS.md`의 TTS 합성, `llm_chat`, 설치형 에이전트(`apick-agent`), 요청당 기본 100P 상품 설명에서 시행일(2026-11-06)과 소수점 올림 표기를 뺐습니다. 요금과 Tool·파라미터는 바뀌지 않았습니다.

- Pricing notes now match the server: the effective date (2026-11-06) and the rounding note were removed from the TTS, `llm_chat`, `apick-agent` and 100-point base-fee descriptions in `README.md` and `TOOLS.md`. Prices, tools and parameters are unchanged.

# 4.14.0

- Tool 3개를 추가했습니다(통합 177개, Business 70개): `vehicle_recall`(자동차 리콜 대상, 대상이 아니면 0P), `hipass_unpaid`(하이패스 미납 여부, 미납이 없으면 0P), `vehicle_tax_calc`(비영업용 승용차 자동차세 계산).
- `rtms_rent`에 `includeTrade`(기본 true)를 추가했습니다. `false`면 같은 단지 매매가 비교(전세가율) 없이 임대 분석만 돌려줍니다.
- `TOOLS.md`의 Business 표를 실제 제공 목록과 맞췄습니다. 빠져 있던 공간정보 13종·등기 6종·배출가스·기업 재무정보·국민연금 2종 등 Tool을 표에 넣고, 공개 전 점검 중이라 `tools/list`에 없는 상품 8종의 계약을 문서에서 뺐습니다. 전체 이름 목록에 증빙서류 묶음 4개를 넣었습니다.
- 서버 변경: 공간정보·차량 조회·입찰·부동산 분석·건축물대장·경매·발급확인의 입력 오류는 HTTP 400, 공간정보에서 위치·주소·장소를 찾지 못하면 404로 응답합니다. 오류 결과는 계속 `isError`로 오며 과금되지 않습니다.
- GeoJSON 입력 한도 표기를 실제 한도(1MB)로 고쳤습니다. 문서의 상품 이름과 설명 문구를 서버 공개 명칭에 맞췄습니다.

- Added three tools (177 overall, Business 70): `vehicle_recall` (free when no recall), `hipass_unpaid` (free when nothing is unpaid) and `vehicle_tax_calc`.
- `rtms_rent` accepts `includeTrade` (default true) to skip the same-complex sale comparison.
- The Business table in `TOOLS.md` now matches the live tool list; contracts for eight products not yet in `tools/list` were removed, and the four certificate-bundle tools were added to the full name list.
- Server change: input errors for geo, vehicle, bid/real-estate analytics, building register, court auction and registry verification return HTTP 400, and geo lookups that find nothing return 404. Errors still arrive as `isError` with no charge.
- The GeoJSON input limit is documented as 1 MB, matching the server.

# 4.13.3

- 등기 열람·발급 접수 예약 포인트를 830P로 바로잡았습니다. `registry_realestate_jobs_create`·`registry_corporate_jobs_create` 문서의 880P 표기가 실제 접수 금액과 달랐습니다. 결제 전 실패 시 전액 환급되고, PDF 전송 성공 시 20P가 차감되는 동작은 그대로입니다.
- 결제가 끝난 작업은 문서 준비가 한 번 더 필요해 완료까지 시간이 조금 더 걸릴 수 있습니다. 그동안 `registry_jobs_status`는 처리 중으로 응답하며, 같은 작업에 다시 접수·재결제할 필요가 없습니다.

- Registry view/issue jobs now reserve 830P; the tool docs for `registry_realestate_jobs_create` and `registry_corporate_jobs_create` said 880P. Refund on pre-payment failure and the 20P charge on a successful PDF transfer are unchanged.
- A paid job may need one more step to prepare the document, so completion can take slightly longer. `registry_jobs_status` reports it as in progress in the meantime, and you should not resubmit or pay again for the same job.

# 4.13.2

- `identi_card4`(주민등록등본 진위 확인)에서 `name`(성명) 파라미터를 없앴습니다. 진위는 문서확인번호로만 판정하며, 성명을 보내도 쓰지 않습니다. `identi_card_image4` 응답의 `parsed`에도 성명이 들어가지 않습니다. `TOOLS.md`의 설명을 서버 카탈로그와 맞췄습니다(마지막 구획 4~5자리, 발급 경로 구분).

- Removed the `name` parameter from `identi_card4` (resident registration certificate verification). Authenticity is decided by the document confirmation number only, and a supplied name is ignored. `identi_card_image4` no longer returns a name in `parsed`. `TOOLS.md` now matches the server catalog (4–5 digit last segment, issuance channel).

# 4.13.1

- 요금 안내 문구를 정리했습니다. 모델별 판매 단가, 실제 사용량 기준, 기본요금·소수점 올림, 견적 도구처럼 청구되는 결과만 적습니다. 요금과 동작은 바뀌지 않습니다.

- Billing notes now describe only what you are charged: per-model rates, actual usage, base fees, rounding and quote tools. Prices and behaviour are unchanged.

# 4.13.0

- `bid_notice`·`bid_award`·`rtms_trade`·`rtms_rent` 4종이 단순 조회에서 **분석 결과**로 바뀌어 판매를 시작했습니다. 응답은 `summary`·`distribution`·`insights` 중심이며 원본 목록(`items`·`totalCount`)은 더 이상 제공하지 않습니다. 기존 호출 파라미터와 요금은 그대로입니다.
  - `bid_notice`: 예산구간·발주기관·업종·계약방법 분포, 마감 임박 공고, 규모 상위 공고
  - `bid_award`: 평균·중위 낙찰률과 표준편차, 낙찰률 구간 분포, 업체별 점유와 집중도, 저가 낙찰
  - `rtms_trade`: ㎡당 중위가, 면적·가격·층 분포, 단지별 시세, 직거래·해제 비중, 시세 이탈 거래
  - `rtms_rent`: 전세 비중, 보증금·월세 분포, 보증금 대비 연월세 비율, 갱신 비중, 같은 단지 매매 대비 전세가율
- 네 상품은 실제 호출 검증을 통과한 뒤 공개했습니다. 나머지 공개데이터 상품은 준비가 끝날 때까지 `tools/list`에서 제외됩니다.

- `bid_notice`, `bid_award`, `rtms_trade` and `rtms_rent` now return **analysis** instead of raw lookups. Responses centre on `summary`, `distribution` and `insights`, and the original lists (`items`, `totalCount`) are no longer returned. Parameters and pricing are unchanged.
  - `bid_notice`: budget, agency, industry and contract-method distributions, closing urgency and largest opportunities
  - `bid_award`: average and median success rate with spread, success-rate bands, winner share and concentration, low-rate awards
  - `rtms_trade`: median price per square metre, area/price/floor bands, per-complex medians, direct-deal and cancellation shares, price outliers
  - `rtms_rent`: jeonse share, deposit and monthly-rent bands, annual rent to deposit ratio, renewal share, and jeonse ratio against same-complex sale prices
- These four products were published after passing live verification. The remaining public-data products stay excluded from `tools/list` until they are ready.

# 4.12.0

- 공개 문서를 실제 서버 카탈로그와 다시 맞췄습니다. 통합 166개, Business 59개, Web 36개이며 상태 변경 Tool은 35개입니다. `TOOLS.md`의 전체 목록·서버별 개수·읽기 전용 표기가 실서버와 같아졌습니다.
- 그동안 문서에 없던 26개 Tool의 상세 절을 채웠습니다: `vehicle_emission`, `corp_finance`, `geo_*` 13종, `registry_*` 6종, `image_generate`, `image_edit`, `image_batch_*` 3종.
- REST 전용인 증빙서류 묶음 4종은 '전체 MCP Tool 이름' 목록에서 빼고 색인 표·상세 절로만 안내합니다.

- Synchronised the public documents with the live server catalog: 166 tools overall, 59 on Business, 36 on Web, 35 non-read-only. The inventory, per-server counts and read-only markers in `TOOLS.md` now match the server.
- Documented 26 tools that had no detail section: `vehicle_emission`, `corp_finance`, 13 `geo_*` tools, 6 `registry_*` tools, `image_generate`, `image_edit` and 3 `image_batch_*` tools.
- Removed the four REST-only certificate bundles from the all-tools name list; they stay in the index table and detail sections.

# 4.11.0

- `court_auction`(법원 경매 사건 조회)과 `registry_doc_verify`(등기·증명서 발급확인)를 Business 서버에 추가했습니다. 경매는 사건번호와 법원(이름 또는 코드)으로 사건 기본정보·매각물건·감정평가액·최저매각가격·매각기일·배당요구종기를 조회하며 건당 60P입니다. 발급확인은 증명서에 인쇄된 발급확인번호 12자리로 발급 사실과 종류·발급일·등기소를 확인하며 건당 60P입니다. 통합 150개, Business 42개입니다.
- Added `court_auction` (Korean court auction case) and `registry_doc_verify` (issued certificate verification) to the Business server. The auction lookup takes a case number and court (name or code) and returns case details, sale items, appraised price, minimum price, sale schedule and the dividend claim deadline at 60P per call. Certificate verification takes the 12-digit verification number printed on the certificate and returns the issue fact, document kind, issue date and registry office at 60P per call. 150 tools overall, 42 on Business.

# 4.10.0

- 증빙서류 통합발급 묶음 2종을 Business 서버에 추가했습니다. `req_income_cert_bundle`·`get_income_cert_bundle`은 소득금액증명과 연금보험료등 소득세액 공제확인서를, `req_business_cert_bundle`·`get_business_cert_bundle`은 사업자등록증명·부가가치세 과세표준증명·표준재무제표증명을 휴대폰 승인 한 번으로 함께 발급합니다. 발급 입력 `year`·`use_purpose`·`submit_to`·`delivery`가 필요하고, 사업자 묶음은 `business_no`와 대표자 확인(`agreed: true` 또는 `bind_id`)을 받습니다. 접수 20P, 최초 결과는 소득 묶음 84P·사업자 묶음 126P이며 유효기간 내 재조회는 무료입니다. 통합 148개, Business 40개, 상태 변경 Tool 37개입니다.
- Added two certificate bundles to the Business server. `req_income_cert_bundle`/`get_income_cert_bundle` issue the income amount certificate and the pension premium tax credit certificate, and `req_business_cert_bundle`/`get_business_cert_bundle` issue the business registration, VAT tax base and standard financial statement certificates after a single phone approval. They take `year`, `use_purpose`, `submit_to` and `delivery`; the business bundle also takes `business_no` and representative consent (`agreed: true` or `bind_id`). 20P on acceptance and 84P (income) / 126P (business) on the first result; repeat reads within the result lifetime are free. 148 tools overall, 40 on Business, 37 non-read-only.

# 4.9.0

- `bldrgst`(건축물대장 조회)를 Business 서버에 추가했습니다. 필지고유번호(PNU) 또는 시군구·법정동·번지로 표제부·총괄표제부·기본개요·층별개요·전유부·전유공용면적·주택가격·오수정화시설·부속지번·지역지구구역 10종을 조회하고, 생성일 범위·동·호·층·쪽 단위 옵션을 받습니다. 그 종류가 지원하지 않는 옵션은 무시하지 않고 오류로 알려줍니다. 호출당 60 포인트입니다. 통합 144개, Business 36개입니다.
- Added `bldrgst` (Korean building register) to the Business server: look up any of ten register types by parcel number or lot address, with creation-date range, dong, ho, floor and paging options, and options a register type does not support are reported instead of ignored. 60 points per call — 144 tools overall, 36 on Business.

# 2026-10-19 서버 동작 안내 / Server behavior notes

- 차량정보는 공백·대소문자가 다른 동일 등급을 우선해 찾으며 연식·사양이 다른 차량은 구분합니다. 기존 `안내`에서 연식·사양 대체, 사양 충돌, 국내 출시 여부 확인 보류, 일부 제원의 추가 검증 상태를 확인할 수 있습니다. 국내 미출시가 확인된 차량은 해외 자료 기준이며 100% 정확성을 보장하지 않는다는 안내가 추가됩니다. 반환된 연식·등급과 안내를 확인하세요. 입력·응답 구조와 과금 방식은 유지됩니다.
- Vehicle information prioritizes the same trim across spacing and case variations while distinguishing model years and specifications. The existing `안내` notice can describe year/specification substitutions, conflicting specifications, unverified Korean-market availability, or specifications still under review. Confirmed non-Korean-market vehicles receive an additional notice that overseas data does not guarantee 100% accuracy. Check the returned year, trim and notices. Request/response shapes and billing behavior remain unchanged.
- 유효한 특장차 전고와 전기차 CO₂ 배출량 0을 보존합니다. 누락값은 0으로 대체하지 않습니다.
- Valid special-body vehicle heights and zero CO₂ emissions for electric vehicles are preserved. Missing values are not replaced with zero.

# 4.8.2

- 차명에 등급·연식·좌석을 함께 넣을 수 있습니다(`파나메라 gts 4인승 19년식`, `PANAMERA GTS 19년`). 입력한 연식·등급을 우선하며 좌석 수는 실제 제원과 일치해야 합니다. 근접 연식을 선택하면 반환 연식과 안내를 확인하세요. 지정 등급을 찾지 못하거나 확신이 낮으면 제원 없이 무료 후보만 반환하며, 유사 차량이 전혀 없으면 없음 오류로 응답하고 과금하지 않습니다. 별도 연식·등급과 문장 조건이 충돌하면 입력 오류입니다.
- Put the model, trim, year and seat count in model (for example, PANAMERA GTS 19년). Matching prioritizes the supplied year and trim, and the seat count must match the specification. Check the returned year and notice when a nearby year is selected. Unmatched trims and low-confidence matches return suggestions without specifications or charges; no similar vehicle returns a no-result error without charging. Conflicting explicit and free-text constraints are rejected.

# 4.8.1

- `vehicle_model_info` 설명을 갱신했습니다. 승용차에 더해 오토바이·스쿠터 같은 이륜차도 브랜드·차명·연식·등급으로 조회되며, 차체형상에 스쿠터·언더본·네이키드·스포츠바이크·투어링바이크·크루저·어드벤처·오프로드·클래식바이크 값이 추가됩니다. 요청·응답 형식은 바뀌지 않았습니다.
- Updated the `vehicle_model_info` description: motorcycles and scooters are now covered alongside passenger cars, and `차체형상` adds the values 스쿠터, 언더본, 네이키드, 스포츠바이크, 투어링바이크, 크루저, 어드벤처, 오프로드 and 클래식바이크. Request and response shapes are unchanged.

# 4.8.0

- 차종별 차량정보 조회 `vehicle_model_info` 를 공개했습니다(통합 143개, Business 35개). 브랜드·차명·연식·등급으로 제원·사양·등급 후보를 조회하며, 차명 표기가 달라도 가장 비슷한 차종을 찾습니다. 차명 없이 부르면 브랜드·차종 목록을 무료로 줍니다. 확신이 낮으면 제원 없이 후보만 알려주고 과금하지 않습니다.
- Published `vehicle_model_info` (143 tools overall, 35 on Business) to look up Korean-market vehicle specifications by brand, model name, model year and trim. Similarity matching finds the closest model when the name is spelled differently; calling without a model returns the brand/model list for free, and low-confidence matches return suggestions without charging.

# 4.6.1

- `text_summary`·`text_polish` 요금 안내를 고쳤습니다. 요청당 기본 100P이며, 사용량 금액(모델별 단가 기준, 소수점 올림)이 더 크면 그 금액을 받습니다. 긴 입력일수록 100P보다 커질 수 있습니다.
- `llm_chat` 은 한 요청 안에서 쓰인 사용량(긴 대화의 이전 내용을 정리하는 처리 포함)을 합산해 과금합니다. 도구·파라미터 추가나 삭제는 없습니다.
- Corrected the billing notes for `text_summary` and `text_polish`: 100 points per request as the base fee, or the usage amount (per-model rates, rounded up) when that is higher, so long inputs can cost more than 100 points.
- `llm_chat` bills the usage summed over the whole request, including trimming earlier turns of long conversations. No tools or parameters were added or removed.

# 4.5.0

- 상품 조회 도구 5개를 추가했습니다(`all` 146개, Web 44개): `coupang_product`(쿠팡 상품 주소·상품번호로 상품명·가격·할인·평점·리뷰·재고·판매자·옵션·카테고리·이미지), `naver_shopping_product`(네이버 브랜드스토어 상품), `linkedin_profile`(링크드인 공개 프로필), `linkedin_company`(링크드인 회사), `linkedin_job`(링크드인 채용공고). 모두 호출당 30P이고 실패하면 과금하지 않습니다.
- Added five product lookup tools (`all` 146, Web 44): `coupang_product` (Coupang product by URL or product id), `naver_shopping_product` (Naver brand store product), `linkedin_profile`, `linkedin_company` and `linkedin_job`. Each is 30 points per call and failed calls are free.

# 4.4.0

- 유튜브 영상 다운로드(`download_youtube_video`)·오디오 다운로드(`youtube_audio_download`)·화질 조회(`youtube_formats`) 세 Tool 과 관련 안내를 제거했습니다. 통합 서버 141개, Web 서버 39개입니다. 유튜브 메타정보·썸네일·자막·검색·채널·재생목록·해시태그·댓글 조회와 `crawl_youtube` 는 그대로 제공합니다.
- Removed the YouTube video download (`download_youtube_video`), audio download (`youtube_audio_download`) and quality lookup (`youtube_formats`) tools and their notes — 141 tools overall, 39 on Web. YouTube metadata, thumbnails, subtitles, search, channels, playlists, hashtags, comments and `crawl_youtube` are unchanged.

# 4.3.3

- `google_rank_check` 가 정확한 순위만 돌려줍니다. 찾은 순위보다 앞쪽 구간을 모두 확인했을 때만 순위를, 찾지 못했을 때는 1~100위를 모두 확인했을 때만 `found: false` 를 응답합니다. 그렇지 못하면 결과 없이 실패로 끝나며 과금하지 않습니다(이전의 확인 구간 비율 과금은 없어졌습니다). `complete`·`unchecked_ranks` 필드는 그대로 있으며 성공 응답에서는 항상 `true`·빈 배열입니다.
- `app_reviews` 의 2페이지 이후 리뷰를 더 안정적으로 가져옵니다.
- `google_maps_search` 가 혼잡한 시간에도 더 안정적으로 응답합니다. 처리에 보통 30~60초가 걸리므로 클라이언트의 도구 대기 시간을 120초 이상으로 두기를 권장합니다. 도구·파라미터 추가나 삭제는 없습니다.
- `google_rank_check` now returns only exact results. It reports a rank only when every range above it was checked, and `found: false` only when ranks 1-100 were all checked; otherwise the call fails without charge (proportional charging for partially checked ranges is gone). `complete` and `unchecked_ranks` remain and are always `true` and empty on success.
- `app_reviews` reads review pages 2 and later more reliably.
- `google_maps_search` responds more reliably at busy times. It usually takes 30-60 s, so keep your client tool timeout at 120 s or more. No tools or parameters were added or removed.

# 4.3.2

- 응답을 받기 전에 연결이 끊긴 호출은 과금하지 않습니다. MCP 클라이언트가 시간 초과 등으로 요청을 취소하면 서버도 처리를 멈추고 포인트를 차감하지 않으며, 같은 요청을 다시 보내면 한 번만 과금됩니다. 오래 걸리는 조회(인스타그램·틱톡 프로필, 구글 지도 검색 등)를 쓸 때 클라이언트의 도구 대기 시간을 넉넉히(120초 이상) 두기를 권장합니다.
- `crawl_youtube` 가 정상 동작합니다. `user_id` 에 채널 아이디(예: `CNN`)·핸들(`@CNN`)·채널 ID(`UC…`)·채널 주소를 받고, 채널 정보(구독자 수·설명·인증 여부)와 최근 업로드 영상 최대 60개를 돌려줍니다.
- `app_reviews` 가 리뷰를 더 안정적으로 가져옵니다. 리뷰가 있는 앱인데 리뷰를 가져오지 못하면 과금 없이 오류로 응답합니다. 잘못된 앱 ID 는 입력 오류(400), 없는 앱은 404 입니다.
- `youtube_formats` 의 `estimated_cost` 가 호출한 계정에 실제로 적용되는 단가로 계산됩니다.
- 파일로 돌려주는 도구의 파일 이름 확장자가 실제 형식과 맞습니다(예: `youtube_subtitle` 의 srt 는 `.srt`).
- `google_shopping_search` 의 모든 상품에 `image_url` 이 채워집니다(상위 상품도 72시간 유효한 이미지 주소로 제공). 도구·파라미터 추가나 삭제는 없습니다.
- Calls whose connection drops before the response arrives are no longer charged. When an MCP client cancels a request (for example on its own timeout) the server stops and charges nothing; retrying the same request is charged once. For slow lookups (Instagram/TikTok profiles, Google Maps search) give your client a generous tool timeout (120 s or more).
- `crawl_youtube` now works. `user_id` accepts a channel name (e.g. `CNN`), a handle (`@CNN`), a channel ID (`UC…`) or a channel URL, and returns the channel profile (subscribers, description, verification) with up to 60 latest uploads.
- `app_reviews` fetches reviews more reliably and returns an unbilled error when an app that has reviews cannot be read; an invalid app ID is a 400 input error and an unknown app is 404.
- `youtube_formats` `estimated_cost` now uses the price that actually applies to the calling account.
- File results carry the right extension (e.g. `.srt` for `youtube_subtitle` in srt).
- Every `google_shopping_search` item now has an `image_url` (top items get an image URL valid for 72 hours). No tools or parameters were added or removed.

# 4.3.1

- 요금 안내 갱신(서버 이용약관 제9조 개정, 2026-11-06 시행): 사용량 과금 상품의 기본요금을 안내합니다. TTS 작업당 5P, LLM 채팅(`llm_chat`) 요청당 5P, 결과 건수 과금 수집 작업은 결과가 있을 때 작업당 10P(인스타그램 댓글 50P)입니다. 포인트 계산의 소수점은 올림하며(0.1P → 1P) 과금되는 이용 1건은 최소 1P입니다. 도구·파라미터 변경은 없습니다.
- Pricing notes (Terms art. 9 amended, effective 2026-11-06): usage-billed products now have a base fee — TTS 5 points per job, `llm_chat` 5 points per request, result-billed collection jobs 10 points per job with results (Instagram comments 50). Fractional points are rounded up (0.1 → 1) and every billed use is at least 1 point. No tool or parameter changes.
- 에이픽 에이전트(`apick-agent`) 안내: AI 사용 작업 기본 5P(2026-11-06부터), 캐시 재사용 1P로 표기를 실제 요금에 맞췄습니다. / `apick-agent` notes now match billing: 5-point base fee for AI jobs from 2026-11-06, cache reuse 1 point.

# 4.3.0

- Web 서버에 `google_maps_place_create`(구글 지도 장소 상세·리뷰 조회 접수)를 추가했습니다. 평점·리뷰 수·별점 분포(1~5점)·대표 리뷰(최대 10건)·영업시간·시간대별 혼잡도·비슷한 장소·사진을 돌려주며, 결과는 `scrape_jobs_status` 로 받습니다. 건당 20포인트, 장소를 찾지 못하면 환불됩니다. 통합 도구는 144개, Web은 42개입니다.
- Add `google_maps_place_create` to the Web server: Google Maps place rating, reviews count, 1-5 star distribution, top reviews, opening hours, busy hours, similar places and photos, read through `scrape_jobs_status`. 20 points per place, refunded if not found — 144 tools overall, 42 on Web.

# 4.2.1

- `youtube_subtitle` 이 자동 번역 자막(`translated: true`) 때문에 받지 못하면 원어 자막을 쓰라는 안내와 함께 실패로 응답합니다(과금 없음). 서버 재시작 등으로 처리가 끊긴 유튜브 요청은 서버가 자동으로 다시 시도합니다.
- `youtube_subtitle` now fails with guidance to use an original-language track when an auto-translated caption is refused (not charged). YouTube requests interrupted by a server restart are retried automatically.

# 4.2.0

- Web 서버에 아마존 상품 조회, X 프로필·게시물 조회와 수집 작업 7개(인스타그램 게시물 목록·댓글, 틱톡 키워드 검색·영상·댓글, 아마존 리뷰 접수, 작업 상태·결과 조회)를 추가했습니다. 통합 도구는 143개, Web은 41개입니다.
- 수집 작업(`*_create`)은 바로 `job_id` 를 돌려줍니다. 접수 때 `max_results` × 단가를 예약하고, `scrape_jobs_status` 로 결과를 받을 때 실제 결과 건수만 차감한 뒤 나머지는 돌려드립니다. 실패·대상 없음은 전액 환불, 결과는 72시간 보관합니다.
- 댓글·리뷰 작성자는 공개 사용자명만 제공합니다.
- Add Amazon product lookup, X profile and post lookup, and 7 collection-job tools (Instagram posts and comments, TikTok keyword search, video and comments, Amazon reviews, and job status) — 143 tools overall, 41 on Web.
- Collection jobs return a `job_id` immediately, reserve `max_results` × unit price, and charge only the results actually returned when read through `scrape_jobs_status`; failures are fully refunded and results are kept for 72 hours.

# 4.1.0

- Web 서버에 유튜브 검색·채널·재생목록·해시태그·댓글·다운로드 화질 조회와 오디오 다운로드 7개 도구를 추가했습니다. 통합 도구는 133개, Web은 31개입니다.
- `download_youtube_video` 는 화질(quality)·코덱(codec)·구간(start·end)을 고를 수 있고, 1시간 유효한 다운로드 링크를 돌려줍니다. 요금은 30포인트 + 파일 10MB당 2포인트입니다(오디오는 20포인트 기본).
- Add 7 Web tools for YouTube: search, channel, playlist, hashtag, comments, downloadable formats and audio download — 133 tools overall, 31 on Web.
- `download_youtube_video` now accepts quality, codec and a time range, and returns a download link valid for 1 hour. Billed as 30 points plus 2 points per 10MB (audio: 20 points base).
- Web 서버에 구글 뉴스·쇼핑·지도 장소 검색, 구글 검색 순위 확인(1~100위), 인스타그램 프로필·게시물/릴스 조회, 틱톡 프로필 조회 7개 도구를 추가했습니다. 통합 도구는 126개, Web은 24개입니다.
- `google_rank_check` 는 일부 순위 구간을 확인하지 못하면 `complete:false`·`unchecked_ranks` 와 함께 확인한 구간 비율만큼만 과금됩니다.
- `google_search` 는 페이지당 최대 10건을 돌려줍니다. `google_image_search` 의 page 는 1~5(페이지당 20건, 최대 100건)입니다. 실패한 호출은 과금되지 않습니다.
- Add 7 Web tools: Google News, Shopping and Maps place search, Google rank check (top 100), Instagram profile and post/reel lookup, and TikTok profile lookup — 126 tools overall, 24 on Web.
- `google_search` returns up to 10 results per page; `google_image_search` pages are 1-5 (20 per page, 100 max). Failed calls are not charged.
- The bridge remains a transparent JSON-RPC transport; no server implementation or credentials are included.

# 4.0.1 — 2026-10-06

- 이미지 도구(`image_generate`·`image_edit`·`image_batch_create`) 문서에 `quality` 옵션과 품질별 장당 고정가(기본 40P · 고급 350P · 최고급 1,400P)를 반영했습니다. 같은 요청도 매번 새로 생성·과금하므로 이미지 도구의 `idempotency_key` 안내를 삭제했습니다.
- Document the image `quality` option and fixed per-image prices (basic 40, advanced 350, premium 1,400 points). Image tools no longer accept `idempotency_key`; every request is generated and charged again.

# 4.0.0

- 공개 전 점검 중인 Business 12개를 활성 목록에서 제외했습니다. 상세 계약은 비활성 표시와 함께 보존합니다. / Exclude 12 unavailable Business tools from the active inventory and retain their contracts with an availability notice.

- Align TTS documentation with Gemini/ChatGPT, shared expression options, multi-speaker input and default-on paid normalization. Legacy APICK voices, automatic fallback and quality/retry/candidate tools have retired.
- TTS 현재 계약과 한영 문서·중계 시험을 동기화했습니다. 기본 접수는 Gemini이며 두 엔진 모두 MP3·원문 ASS 결과를 사용합니다. 현재 통합 도구는 119개, Convert는 25개입니다.
- The bridge remains a transparent JSON-RPC transport; no server implementation or credentials are included.

# 3.12.0

- TTS: ChatGPT 음성 직접 합성 도구 `tts_openai_create`·`tts_openai_voices`를 추가했습니다. 도구 수는 133개(Convert 27개)입니다.
- TTS: 감정·톤·억양·속도·음높이·음량·멀티화자 옵션과 `speakers`·`multi_speaker`를 Gemini·ChatGPT 공통으로 지원합니다. 옵션을 생략한 기존 호출은 그대로 동작합니다.
- TTS: `tts_quote` 엔진이 `gemini | openai`로 바뀌었습니다. `apick` 자체 합성과 대기열 전환(`fallback_policy`·`fallback_options`)은 종료되었습니다.
- TTS: add ChatGPT voice synthesis tools `tts_openai_create` and `tts_openai_voices`, for 133 tools overall (Convert 27).
- TTS: emotion, tone, accent, pace, pitch, volume and multi-speaker options now work on both engines through the same fields; omitting them keeps the previous behavior.
- TTS: `tts_quote` now takes `engine: gemini | openai`. The apick engine and its queue fallback options are retired.

# 3.11.0

- TTS: Gemini direct synthesis, queue fallback, default-on paid normalization, unified MP3/ASS and billing.
- TTS: Gemini 직접 합성, 대기 상태별 전환, 기본 on 유료 정규화, 공통 MP3·ASS와 정산 내역.
- 사용량 미확정 작업은 재호출하지 않고 작업 ID로 정산 상태를 조회합니다.
- Poll the returned job ID for unconfirmed usage instead of resubmitting generation.

# 3.10.0 — 2026-10-04

subagent 서버(7개 도구)를 추가했습니다. 로컬 파일 수집과 스킬 설치는 apick-subagent 패키지를 사용합니다.

Adds the Subagent integration and usage-based installed-agent contract. Existing API contracts remain supported.

# 변경 기록

## 4.6.0 — 대량·예약 수집 도구 폐지 (2026-10-12)

- 통합 138개 / Web 36개 / 상태 변경 29개로 정리.
- 대량·예약(스케줄링) 수집 도구 7종을 폐지했습니다: `instagram_posts_create`, `instagram_comments_create`, `tiktok_search_create`, `tiktok_video_create`, `tiktok_comments_create`, `amazon_reviews_create`, `google_maps_place_create`.
- 결과 조회 도구 `scrape_jobs_status` 도 폐지했습니다. 남은 도구는 요청 1건에 응답 1건인 단발 조회만 합니다.
- 같은 대상은 단발 조회 도구(`instagram_profile`·`instagram_post`·`tiktok_profile`·`amazon_product` 등)로 이용할 수 있습니다.

## 3.9.3 — 2026-10-04

- 기존·신규 스킬의 성능표와 공개 측정 JSON 안내를 추가했습니다. 도구 수·브릿지 동작은 그대로입니다.
- Document measured Skill performance and its public JSON report. Tool counts and bridge behavior are unchanged.

## 3.9.2 — 2026-10-03

- 상품별 조회 안내와 공통 인증 가이드 링크를 보강했습니다. API 계약 변경은 없습니다.
- Document product-specific data guides and shared authentication; API contracts are unchanged.

## 3.9.1 — 2026-10-03

- 스킬 가변 견적·시간·도구 호출 수와 결과 파일 안내 추가. 브릿지 동작 변경 없음.
- Document Skill execution estimates and authenticated artifact downloads; bridge behavior unchanged.

## 3.9.0 — 2026-10-02

- `skills` 서버의 `search_skills` 에 `sort` 를 추가했습니다: `recommended`(추천)·`popular`(인기)·`used`(많이 사용)·`likes`(좋아요순)·`rating`(평점순)·`new`(최신)·`mine`(내가 자주 쓴)·`liked`(내가 좋아요한). 생략하면 예전처럼 등록 순서입니다. 검색어는 Skill 의 이름·요약·설명과 판매자 이름에서 찾습니다.
- Add `sort` to `search_skills` on the `skills` server: `recommended`, `popular`, `used`, `likes`, `rating`, `new`, `mine` and `liked` (the last two are scoped to the API key's account). Omitting it keeps registration order. The query now matches a Skill's name, summary, description and seller name.
- `search_skills`·`get_skill` 결과에 고를 때 참고하는 `usage_label`(사용 건수 구간: `1,000회 미만`, `1,000+`, `1만+` …)·`like_count`·`review_count`·`rating_average` 가 추가됐습니다. 좋아요와 리뷰는 에이픽 웹의 Skill 화면에서 남깁니다.
- `search_skills` and `get_skill` results now include `usage_label` (a usage tier, not an exact count), `like_count`, `review_count` and `rating_average`. Likes and reviews are left on the Skill page of the APICK website.
- Tool 수와 브릿지 전송 방식은 바뀌지 않았습니다. 원격 서버에는 이미 배포돼 있습니다. / No tool-count or bridge transport change. Already live on the remote server.

## 3.8.2 — 2026-10-02

- TTS 목소리 문서를 현재 지원하는 14개 `voice_id`와 표시 이름으로 갱신했습니다. 더 이상 제공하지 않는 예전 목록과 예시를 정리했습니다.
- Update the TTS voice documentation to the 14 currently supported `voice_id` values and display names, removing the outdated list and example.
- TTS 요금이 100자당 10포인트에서 "100자까지 30포인트, 이후 100자당 10포인트"로 바뀌었습니다(100자 30P, 101자 40P, 800자 100P). 한국어 읽기 자동 변환이 이 요금에 포함되며, 과금 기준은 계속 보낸 원문의 글자 수입니다.
- TTS pricing changed from 10 points per 100 characters to 30 points for up to 100 characters plus 10 points for each additional 100 characters (100 chars 30P, 101 chars 40P, 800 chars 100P). Automatic Korean reading conversion is included, and billing is still based on the character count of the text you send.
- 모든 TTS 요청에 한국어 읽기 전처리가 자동 적용되어 추가 옵션이나 별도 Skill 호출이 필요하지 않음을 한영 문서에 명시했습니다. 원문 기준 요금과 ASS 자막 표기는 유지되며, 정규화에 실패하면 원문으로 합성합니다. 요청·응답과 브릿지 동작은 변경하지 않았습니다.
- Clarify in Korean and English that every TTS request automatically applies Korean reading normalization, with no extra option or separate Skill call. Billing and ASS subtitle spelling remain based on the original text; failed normalization falls back to synthesis from that text. No request, response or bridge behavior changes.

## 3.8.1 — 2026-10-02

- `tts_jobs_create`가 문장의 숫자·단위·기호·영문 약어를 문맥에 맞는 한글 읽기로 자동 변환해 합성한다는 안내를 문서에 추가했습니다. 과금 글자 수와 요금은 보낸 원문 기준이고 요청·응답 형식은 그대로이며, ASS 자막은 보낸 원문 표기로 제공됩니다. 문서만 바뀌었고 브릿지와 Tool 수는 그대로입니다.
- Document that `tts_jobs_create` automatically converts numbers, units, symbols and English abbreviations into context-appropriate Korean readings before synthesis. Billing is based on the text you send, request and response formats are unchanged, and ASS subtitles keep the text as you sent it. Documentation only; no bridge or tool-count change.

## 3.8.0 — 2026-10-02

- 브릿지가 `skills` 서버(`https://apick.app/mcp/skills`)를 받습니다: `npx -y apick-mcp --server skills`. 검수된 Skill 을 검색·상세·견적·실행·조회·취소하는 Tool 6개(`search_skills`·`get_skill`·`quote_skill`·`run_skill`·`get_skill_run`·`cancel_skill_run`)이며 `all` 서버의 115개에는 포함되지 않습니다.
- The bridge accepts the `skills` server (`https://apick.app/mcp/skills`): `npx -y apick-mcp --server skills`. Six tools to search, inspect, quote, run, read and cancel reviewed Skills. They are not part of the 115 tools on `all`.
- `run_skill`은 `idempotency_key`가 필수이며 결과가 약속한 형식으로 반환된 실행만 차감합니다. 실패·시간초과·취소는 차감하지 않습니다. 차감 금액은 기본 금액에 실제 AI 사용량을 더한 값이고, `quote_skill`이 예상 금액(`estimated_points`)과 최대 금액(`max_points`)을 알려 줍니다.
- `run_skill` requires `idempotency_key` and charges only when a result in the promised format is returned; failures, timeouts and cancellations are not charged. The charge is the base amount plus actual AI usage; `quote_skill` returns `estimated_points` and `max_points`.
- 브릿지 전송 방식은 바뀌지 않았습니다. / No bridge transport change.

## 3.7.0 — 2026-10-01

- `all` 서버에 도구 찾기 Tool `find_tools`를 추가했습니다. 자연어(한국어·영어) 작업 설명(`task`, 2~500자)을 받아 알맞은 Tool을 최대 `limit`개(1~10, 기본 5) 추천하고 이름·제목·설명·관련도(`high`·`medium`·`low`)를 돌려줍니다. 무료이며 인증키 없이 호출할 수 있습니다. 전체 115개, 조회 Tool 87개, 상태 변경 Tool 28개이며 분야별 서버의 Tool 수는 그대로입니다. 원격 서버에는 이미 배포돼 있습니다.
- Add `find_tools` to the `all` server. It takes a natural-language task (`task`, 2–500 chars, Korean or English) and recommends up to `limit` (1–10, default 5) matching tools with name, title, description and a `high`/`medium`/`low` relevance label. Free and callable without an API key. 115 total, 87 read-only, 28 non-read-only; domain server counts are unchanged. Already live on the remote server.
- `stt`에 선택 인자 `artifact_filter`(`flag`·`remove`)를 추가했습니다. 무음·잡음 구간에서 생긴 비음성 문구를 `flag`는 `segments[].suspect`로 표시하고 `remove`는 제거한 뒤 `text`를 다시 구성합니다. 응답의 `artifact_filter`에 `mode`·`applied`와 `suspect_count` 또는 `removed`가 포함되며 추가 요금은 없습니다. 생략하면 기존 응답과 같습니다.
- Add optional `artifact_filter` (`flag` | `remove`) to `stt` to mark or remove non-speech phrases produced by silence or noise. Responses include `segments[].suspect` (flag) and `artifact_filter { mode, applied, suspect_count | removed }`. No extra charge; omitting it keeps the previous response.
- `llm_chat`의 `compact.strategy`에 `relevance`를 추가했습니다. 최근 2페어와 마지막 질문에 필요한 이전 페어를 골라 `window_pairs` 이내로 보내 input 토큰을 줄입니다.
- `llm_chat` `compact.strategy` now accepts `relevance`, which keeps the 2 latest pairs plus earlier pairs needed for the latest question, within `window_pairs`, to reduce input tokens.
- 브릿지 전송 방식은 바뀌지 않았습니다. / No bridge transport change.

## 3.6.0 — 2026-09-30

- 간편인증 데이터 조회 2종(현금영수증 소득공제 내역, 국세 신고내역 조회)의 접수·결과 Tool 4개와 유튜브 영상 정보·썸네일·자막 목록·자막 다운로드 Tool 4개를 추가했습니다. 전체 114개, Business 29개, Web 17개, 상태 변경 Tool 28개입니다. 원격 서버에는 이미 배포돼 있습니다.
- Add four request/result tools for two simple-auth data products (cash receipt deductions, tax return history) and four YouTube tools (metadata, thumbnail, subtitle list, subtitle download). 114 total, 29 Business, 17 Web, 28 non-read-only. Already live on the remote server.
- 새 간편인증 상품은 인증 발송 성공 시 20P, 최초 결과 60P × (1 + 0.5 × (연수 - 1))로 과금되며 대기·유효기간 내 재조회는 무료입니다.
- The new simple-auth products charge 20P on successful authentication dispatch and 60P × (1 + 0.5 × (years - 1)) for the first result; waiting polls and repeat reads are free.

## 3.5.0 — 2026-09-28

- 간편인증 데이터 조회 5종의 접수·결과 Tool 10개 계약을 추가했습니다. 전체 106개, Business 25개, 상태 변경 Tool 25개입니다. 원격 서버의 대응 패치 배포가 필요합니다.
- Document ten request/result tools for five simple-auth data products (106 total, 25 Business, 24 non-read-only). Requires the corresponding remote-server deployment.
- SDK와 동일한 입력·응답 이름, 승인 대기 흐름, 최초 결과 과금·무료 재조회와 PCCC 계약 차이를 명시했습니다.
- Preserve the bridge protocol; verify metadata, tool discovery, and request/result forwarding without live data calls.

## 3.4.1 — 2026-09-27

- 이미지 생성·편집 요금을 장당 25포인트에서 40포인트로 인상했습니다.
- Image generation/editing price increased from 25 to 40 points per image.

## 3.4.0 — 2026-09-19

- 개인통관고유부호 조회가 문자(SMS) 인증번호 방식에서 간편인증 방식으로 바뀌었습니다. 기존 `rrn1`·`rrn2`·`auth_key`·`answer` 인자는 더 이상 쓰지 않습니다.
- `req_pccc` 는 `name`, `birthday`(생년월일 8자리), `phone`, `provider`(간편인증 방식)를 받아 tx_id 를 즉시 반환합니다.
- `get_pccc` 는 `tx_id` 만 받아 처리 상태와 결과를 확인합니다. 결과는 수집 시각(`checked_at`) 기준 24시간 동안 재조회할 수 있습니다.
- `check_pccc` Tool 이 제거되어 전체 Tool 이 97개에서 96개로 줄었습니다.
- Replace the SMS-verification PCCC flow with simple authentication; `check_pccc` is removed.

## 3.3.0 — 2026-09-14

- Seedance 참조 소재의 이미지·영상·오디오 파일 인자를 문서화했습니다.
- Add video generation version selection documentation and compatibility tests.
- 영상 생성 버전 선택, 버전별 옵션·요금 안내와 호환 검증을 추가했습니다.
- Pass version and tier through the existing bridge; no transport change.
- Document and verify Seedance 2.0 Fast and Mini tier pass-through.

## 3.2.2 - 2026-09-14

- 운전면허 `ghost_num`의 생략·빈값·임의 문자열 허용과 판정 미사용 계약을 한영 문서에 명시했습니다.
- 운전면허 불일치와 무과금 처리 실패를 구분하고, 응답에 조회 페이지 HTML을 포함하지 않는 계약을 안내합니다.
- Clarify optional driver-license serial input, match semantics, safe messages, and uncharged processing failures.

## 3.2.1 - 2026-09-14

- Seedance 영상 생성 요금을 해상도별로 세분화(480p 560P·720p 1,250P·1080p 2,810P)하고 1080p 해상도를 지원합니다.
- Kling 영상 생성 요금을 std 410P·pro 550P로 갱신했습니다.

## 3.2.0 - 2026-09-14

- Seedance·Veo·Kling 영상 생성 Tool 6종을 추가해 전체 97개, AI 그룹 15개로 갱신했습니다.
- 비동기 접수 후 상태를 폴링하고, 완료 시 응답의 `result_url`로 REST 다운로드하는 계약을 문서화했습니다.
- 초당 포인트 × 길이(초)로 과금되며, 실패·시간 초과·Seedance 오디오 정책 거부 시 전액 환불됩니다.

## 3.0.0 - 2026-09-05

- 이미지 프롬프트 입력 한도를 최대 28,000자로 확대했습니다.
- 대량 이미지 작업의 접수 시 선차감·실패 이미지 즉시 환급 계약을 반영했습니다.
- 접수 후 취소할 수 없는 계약에 맞춰 `image_batch_cancel`을 제거하고 전체 88개, AI 그룹 9개로 갱신했습니다.

## 2.5.0 - 2026-09-05

- 이미지 대량 수량 필드를 `image_count`로 명확히 하고 압축 조정 필드를 제거했습니다.
- 이미지 크기를 5개 표준 크기로 제한하고 파라미터 설명과 예시를 보강했습니다.
- 생성 Tool에 선택적 `reference_image_url`을 추가해 참고 이미지와 텍스트를 함께 사용할 수 있습니다.

## 2.4.1 - 2026-09-05

- 이미지 편집 Tool에서 마스크 입력을 제거하고 원본 이미지와 프롬프트만 받도록 동기화했습니다.

## 2.4.0 - 2026-09-05

- 이미지 생성·편집·대량 작업 Tool 6종을 추가해 전체 89개, AI 그룹 10개로 갱신했습니다.
- 성공 이미지당 25포인트, 최대 50장, 멱등 키와 24시간 결과 보관 계약을 반영했습니다.

## 2.3.0 - 2026-09-03

- `identity_document_residence_card`의 개인정보 마스킹 대상을 외국인등록증·영주증·외국국적동포 국내거소신고증으로 확대했습니다.
- 요청·응답 형식과 `document_type: residence_card` 계약은 유지합니다.
- 외국인등록증 진위확인 Tool의 지원 범위는 변경하지 않았습니다.

## 2.2.0 - 2026-09-01

- 운영 MCP에 비동기 TTS 접수·상태·취소·MP3·ASS 자막 Tool 5종을 동기화했습니다.
- 전체 83개, Convert 그룹 19개 Tool 계약으로 갱신했습니다.
- TTS 입력 한도를 실제 계약인 800자로 바로잡고, MP3·ASS를 각각 한 번 다운로드하는 규칙을 반영했습니다.
- 허용 IP 공란·CIDR·즉시 반영과 `tools/list`의 무인증 범위를 한영 문서에 추가했습니다.

## 2.1.2 - 2026-08-31

- `tts_jobs_cancel`이 `waiting`뿐 아니라 `processing` 작업도 취소하는 계약을 한영 문서에 반영했습니다.
- 실행 중 취소에도 접수 시 과금액은 환불되지 않습니다.
- 17개 TTS `voice_id`의 사용자 표시 이름을 공개 문서와 도구 설명에 추가했습니다.

## 2.1.1 - 2026-08-30

- TTS 결과 다운로드 계약을 ZIP에서 MP3(`audio/mpeg`)로 맞췄습니다.

## 2.1.0 - 2026-08-30

- 비동기 TTS 작업 접수·상태 조회·대기 취소·1회 결과 다운로드 Tool 4종을 추가했습니다.
- 17개 중립 내레이션 `voice_id`, 접수 시 과금, 취소 시 미환불, 결과 즉시 소모 계약을 문서화했습니다.
- 운영 `tools/list`와 공개 카탈로그를 전체 82개, Convert 그룹 18개로 확장했습니다.

## 2.0.1 - 2026-08-30

- 종료된 기존 동기 TTS Tool과 사용법을 공개 문서·키워드에서 제거했습니다.
- 운영 `tools/list`와 공개 카탈로그를 전체 78개, Convert 그룹 14개로 동기화했습니다.

## 2.0.0 - 2026-08-30

- 종료된 이미지 기능과 관련 문서·메타데이터를 제거했습니다.
- 운영 `tools/list`와 공개 카탈로그를 전체 79개, AI 그룹 4개로 동기화했습니다.
- OCR, Google Lens 이미지 역검색, 이미지 변환과 얼굴 검출 Tool은 그대로 유지합니다.

## 5.19.1 (2026-12-14)

- README 에 안내 이미지 4종(대표·가입 4단계·무료 체험·전체 API 분야)과 무료 가입·충전 안내를 추가했습니다. / Added four guide images and a start-free section to the README.
- 도구 동작은 바뀌지 않았습니다. / No functional changes.

## 5.19.2 (2026-12-14)

- 상품별 사용법 문서에 법원경매 분석·유튜브 계정·커머스 감시·URL 도구 등 신규 상품 문서를 추가하고 목록을 갱신했습니다. / Added per-product guides for the new products and refreshed the index.
- 도구 동작은 바뀌지 않았습니다. / No functional changes.

## 5.19.3 (2026-12-14)

- `vehicle_model_info` 문서에 제원이 없는 차종도 "해당 차종을 찾을 수 없습니다" 안내와 함께 `data.대표이미지`만 들어갈 수 있다는 점을 적었습니다.
- Documented that `vehicle_model_info` may return `data.대표이미지` alone with the not-found notice for a model with no spec data.
- 도구 동작은 바뀌지 않았습니다. / No functional changes.

## 5.19.4 (2026-12-14)

- `registry_realestate_search`·`registry_corporate_search` 도구에 `page`(1~50, 쪽당 10건, 쪽마다 40P)를 문서에 적었습니다. 응답의 `has_next` 가 true 이면 다음 쪽을 받습니다. 브릿지 동작은 바뀌지 않았고 서버가 `page` 를 처리합니다.
- Documented the `page` argument (1~50, 10 results per page, 40P per page) of `registry_realestate_search` and `registry_corporate_search`; use `has_next` to fetch the next page. The bridge is unchanged; the server handles `page`.
