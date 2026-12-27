# APICK MCP — Full Tool Catalog / 전체 Tool 목록

자동차등록원부 등본의 PDF·본문·차대번호는 REST 또는 `apick-api` SDK로 받습니다. 이 상품에는 전용 MCP 도구가 없습니다. The vehicle register is available through REST or the SDK. Read `data.result.vehicleRegisterDoc.문서내용` for the text and optional VIN.

**956 tools** in the combined `all` server: 955 domain tools across **9 domain servers** plus `find_tools`.
통합 서버 `all` 에 **Tool 956개**: 분야별 서버 9개의 Tool 955개와 `find_tools`.

5.43.0 계약 기준입니다. 맨 아래 [전체 Tool 목록](#complete-inventory--전체-tool-목록-956)에 모든 Tool 이 있습니다. 실제 연결한 서버의 현재 제공 목록은 `tools/list`로 확인하세요. Current availability is returned by `tools/list` on the connected server.



Official site 공식 사이트: **<https://apick.app>** · Docs 연동 가이드: **<https://apick.app/dev_guide/mcp>**

Endpoint pattern: `https://apick.app/mcp/{server}` — connect to `all` for everything, or to one server to keep the tool list short.
엔드포인트: `https://apick.app/mcp/{server}` — 전부 쓰려면 `all`, 특정 분야만 쓰려면 해당 서버에 연결하면 Tool 목록이 짧아집니다.

## Index / 목차

| Server 서버 | Endpoint | Tools | Coverage 범위 |
| --- | --- | --- | --- |
| [Business & Commerce · 사업자 · 커머스](#business) | `/mcp/business` | 729 | 사업자·법인 조회, 택배 배송조회, 부동산 실거래가, 차량 이력, 건축물대장·토지대장 발급, 등기부 AI 권리분석·변동 모니터링, 간편인증 데이터 조회·가족관계·주민등록·세무 증빙서류 발급·전자세금계산서, 이메일 위험 일괄 검사, 유효성 검사. |
| [Identity Verification · 신분증 진위확인 · 마스킹](#identity) | `/mcp/identity` | 16 | 주민등록증·운전면허증·여권·외국인등록증 진위확인, 실명확인, 개인정보 마스킹. |
| [OCR · OCR 문자인식](#ocr) | `/mcp/ocr` | 8 | 이미지 텍스트 추출, 신분증 항목 추출, 사업자 서류 판독. |
| [Finance · 금융 · 계좌확인](#finance) | `/mcp/finance` | 7 | 계좌 예금주 실명조회, 1원 인증, 암호화폐 통합 시세·김치프리미엄, 월평균·연평균 환율. |
| [Web Data · 웹 데이터](#web-data) | `/mcp/web-data` | 27 | 페이지 Markdown·링크·메타·PDF, 사이트맵·URL 지도, 구조화 추출·변경 감지·가격 추적, 검색·크롤·배치 동기 수집. |
| [Web & Search · 웹 · 검색](#web) | `/mcp/web` | 89 | 도메인·IP 조회, WHOIS, 웹페이지 조회, URL→Markdown 변환, 페이지 캡처·텍스트 좌표, 구글 검색(웹·이미지·뉴스·쇼핑·지도·장소 상세·순위), 유튜브(검색·채널·재생목록·댓글·자막·영상 정보·썸네일), 인스타그램·X(프로필·게시물), 아마존·쿠팡 상품, 링크드인(회사·채용공고). |
| [File Conversion · 파일 변환 · 워터마크](#convert) | `/mcp/convert` | 63 | 한글·워드·엑셀·PPT·PDF·이미지 파일 변환, 문서 Markdown 변환, 서식 문서 작성·목록·미리보기·AI 채우기, 음성인식(STT), 비동기 TTS, 워터마크. |
| [Vision · 이미지 · 영상 분석](#vision) | `/mcp/vision` | 8 | 얼굴 검출, 얼굴 유사도 비교, 이미지 유사도, 유해이미지 판별, 영상 추출. |
| [AI & LLM · AI · LLM](#ai) | `/mcp/ai` | 35 | LLM 챗, 텍스트 도구, 이미지 생성·편집·대량 작업, 비동기 영상 생성. |
| **All 통합** | `/mcp/all` | **956** | 아래 전부 + [`find_tools`](#find-tools) |

<details><summary><b>All 956 MCP tool names / 전체 MCP Tool 이름</b></summary>

Business`biz_detail` · `venture_biz_info` · `ecommerce_registration` · `land_rt_price` · `req_pccc` · `get_pccc` · `get_car_flooding` · `get_car_scrap` · `vehicle_model_info` · `vehicle_catalog` · `vehicle_parts` · `vehicle_part` · `vehicle_vin` · `vehicle_maintenance_kit` · `vehicle_part_fit` · `vehicle_emission` · `vehicle_recall` · `hipass_unpaid` · `vehicle_tax_calc` · `parcel_tracking` · `parcel_tracking_auto` · `check_email_valid` · `email_risk_batch` · `check_phone_valid` · `check_spam_number` · `holiday_info` · `search_juso` · `info` · `bid_notice` · `bid_award` · `debarred_company` · `dart_disclosure` · `dart_company` · `dart_financials` · `dart_financial_trend` · `dart_ownership` · `dart_company_report` · `corp_finance` · `rtms_trade` · `rtms_rent` · `public_price` · `land_info` · `bldrgst` · `court_auction` · `court_auction_search` · `court_auction_changes` · `court_auction_address` · `court_auction_estimate` · `court_auction_stats` · `court_auction_market` · `court_auction_rights` · `court_auction_report` · `court_auction_ai` · `court_auction_bid_calc` · `court_auction_batch` · `court_auction_brief` · `court_auction_recommend` · `court_auction_compare` · `court_auction_investment` · `court_auction_market_report` · `registry_doc_verify` · `registry_pdf_parse` · `geocode` · `tax_cert_verify` · `tax_invoice_third_party_check` · `std_price_commercial` · `building_std_value` · `house_market_value` · `property_trade_cases` · `app_reviews` · `geo_standardize` · `geo_batch_geocode` · `geo_reverse` · `geo_address_search` · `geo_place_search` · `geo_admin_code` · `geo_compare_address` · `geo_measure` · `geo_geojson_analyze` · `geo_address_quality` · `geo_address_autocomplete` · `geo_district_boundary` · `geo_neighborhood` · `geo_site_score` · `geo_address_cleanup` · `lease_safety_check` · `counterparty_compliance_report` · `req_cash_receipt_deduction` · `get_cash_receipt_deduction` · `req_tax_return_history` · `get_tax_return_history` · `req_employment` · `get_employment` · `req_personal_income` · `get_personal_income` · `req_nps_join_history` · `get_nps_join_history` · `req_nps_deduction_cert` · `get_nps_deduction_cert` · `req_nps_career_history` · `get_nps_career_history` · `req_nps_join_cert` · `get_nps_join_cert` · `req_nps_career_cert` · `get_nps_career_cert` · `req_nps_lump_sum_cert` · `get_nps_lump_sum_cert` · `req_nps_rehabilitation_cert` · `get_nps_rehabilitation_cert` · `req_nps_pension_tax_cert` · `get_nps_pension_tax_cert` · `req_nps_pension_payment_cert` · `get_nps_pension_payment_cert` · `req_nps_member_cert` · `get_nps_member_cert` · `req_nps_paid_cert` · `get_nps_paid_cert` · `req_nps_contribution_unpaid_cert` · `get_nps_contribution_unpaid_cert` · `req_driving_license` · `get_driving_license` · `req_health_checkup` · `get_health_checkup` · `req_income_cert_bundle` · `get_income_cert_bundle` · `req_business_cert_bundle` · `get_business_cert_bundle` · `req_nps_bundle` · `get_nps_bundle` · `req_hometax_bundle` · `get_hometax_bundle` · `req_hometax_biz_bundle` · `get_hometax_biz_bundle` · `req_efine_bundle` · `get_efine_bundle` · `req_building_register` · `get_building_register` · `req_efine_penalty_points` · `get_efine_penalty_points` · `req_efine_muin_list` · `get_efine_muin_list` · `req_family_cert_basic` · `get_family_cert_basic` · `req_family_cert_family` · `get_family_cert_family` · `req_family_cert_marriage` · `get_family_cert_marriage` · `req_family_cert_basic_detail` · `get_family_cert_basic_detail` · `req_family_cert_family_detail` · `get_family_cert_family_detail` · `req_family_cert_marriage_detail` · `get_family_cert_marriage_detail` · `req_family_cert_adoption` · `get_family_cert_adoption` · `req_family_cert_adoption_detail` · `get_family_cert_adoption_detail` · `req_family_cert_full_adoption` · `get_family_cert_full_adoption` · `req_family_cert_full_adoption_detail` · `get_family_cert_full_adoption_detail` · `req_nhis_payment_certificate` · `get_nhis_payment_certificate` · `req_efine_license_info` · `get_efine_license_info` · `req_efine_license_suspension` · `get_efine_license_suspension` · `req_efine_license_incapacity` · `get_efine_license_incapacity` · `req_efine_international_license` · `get_efine_international_license` · `req_efine_fine_unpaid` · `get_efine_fine_unpaid` · `req_efine_fine_paid` · `get_efine_fine_paid` · `req_efine_penalty_unpaid` · `get_efine_penalty_unpaid` · `req_efine_penalty_paid` · `get_efine_penalty_paid` · `req_efine_violation_check` · `get_efine_violation_check` · `req_efine_accident_confirm` · `get_efine_accident_confirm` · `req_cash_receipt_issue` · `get_cash_receipt_issue` · `req_cash_receipt_cancel` · `get_cash_receipt_cancel` · `req_cash_receipt_amend` · `get_cash_receipt_amend` · `req_cash_receipt_list` · `get_cash_receipt_list` · `req_income_by_payer` · `get_income_by_payer` · `req_income_data_check` · `get_income_data_check` · `req_withholding_submit_history` · `get_withholding_submit_history` · `req_wage_income_statement` · `get_wage_income_statement` · `req_tax_payment_history` · `get_tax_payment_history` · `req_local_tax_payment` · `get_local_tax_payment` · `req_police_penalty` · `get_police_penalty` · `req_mortgage_loan` · `get_mortgage_loan` · `req_housing_refund_balance` · `get_housing_refund_balance` · `req_housing_pension_balance` · `get_housing_pension_balance` · `req_housing_loan_stage` · `get_housing_loan_stage` · `req_mortgage_application` · `get_mortgage_application` · `req_parking_fine_target` · `get_parking_fine_target` · `req_confirm_verify` · `get_confirm_verify` · `req_power_bill` · `get_power_bill` · `req_employment_insurance_burden` · `get_employment_insurance_burden` · `req_gwangju_water_bill` · `get_gwangju_water_bill` · `req_tech_cert_verify` · `get_tech_cert_verify` · `req_social_insurance_workplace` · `get_social_insurance_workplace` · `req_nhis_premium_status` · `get_nhis_premium_status` · `req_nhis_premium_arrears_check` · `get_nhis_premium_arrears_check` · `req_accident_free_7y` · `get_accident_free_7y` · `req_franchise_sales_total` · `get_franchise_sales_total` · `req_biz_purchase_total` · `get_biz_purchase_total` · `req_consumer_usage_total` · `get_consumer_usage_total` · `req_standard_pay_history` · `get_standard_pay_history` · `req_passport_status` · `get_passport_status` · `req_passport_history` · `get_passport_history` · `req_military_service_cert` · `get_military_service_cert` · `req_vehicle_register_doc` · `get_vehicle_register_doc` · `req_vehicle_owner_verify` · `get_vehicle_owner_verify` · `req_driving_license_valid` · `get_driving_license_valid` · `req_vehicle_status_check` · `get_vehicle_status_check` · `req_vehicle_commercial_check` · `get_vehicle_commercial_check` · `req_vehicle_vin_match` · `get_vehicle_vin_match` · `req_vehicle_inspection_due` · `get_vehicle_inspection_due` · `req_vehicle_lien_check` · `get_vehicle_lien_check` · `req_vehicle_tax_check` · `get_vehicle_tax_check` · `req_vehicle_insurance_check` · `get_vehicle_insurance_check` · `req_vehicle_tuning_check` · `get_vehicle_tuning_check` · `req_vehicle_total_loss_check` · `get_vehicle_total_loss_check` · `req_local_tax_arrears_check` · `get_local_tax_arrears_check` · `req_landlord_tax_arrears_check` · `get_landlord_tax_arrears_check` · `req_building_owner_match` · `get_building_owner_match` · `req_driver_career_cert` · `get_driver_career_cert` · `req_local_tax_clearance_cert` · `get_local_tax_clearance_cert` · `req_immigration_fact_cert` · `get_immigration_fact_cert` · `req_building_register_cho` · `get_building_register_cho` · `req_land_register` · `get_land_register` · `req_cadastral_map` · `get_cadastral_map` · `req_forest_map` · `get_forest_map` · `req_tax_return_pdf` · `get_tax_return_pdf` · `req_income_amount_cert` · `get_income_amount_cert` · `req_pension_credit_cert` · `get_pension_credit_cert` · `req_business_registration_cert` · `get_business_registration_cert` · `req_vat_tax_base_cert` · `get_vat_tax_base_cert` · `req_financial_statement_cert` · `get_financial_statement_cert` · `req_fact_cert` · `get_fact_cert` · `req_tax_clearance_cert` · `get_tax_clearance_cert` · `req_closure_cert` · `get_closure_cert` · `req_resident_registration` · `get_resident_registration` · `req_resident_registration_cho` · `get_resident_registration_cho` · `req_business_sales` · `get_business_sales` · `req_business_purchase` · `get_business_purchase` · `req_etax_sales_list` · `get_etax_sales_list` · `req_etax_purchase_list` · `get_etax_purchase_list` · `req_etax_sales_summary` · `get_etax_sales_summary` · `req_etax_purchase_summary` · `get_etax_purchase_summary` · `req_etax_stats` · `get_etax_stats` · `req_etax_client_list` · `get_etax_client_list` · `req_etax_item_list` · `get_etax_item_list` · `req_etax_issue` · `get_etax_issue` · `req_etax_amend` · `get_etax_amend` · `req_etax_status` · `get_etax_status` · `req_vehicle_history` · `get_vehicle_history` · `req_income_bundle` · `get_income_bundle` · `req_tax_bundle` · `get_tax_bundle` · `req_housing_bundle` · `get_housing_bundle` · `req_license_bundle` · `get_license_bundle` · `req_nhis_bundle` · `get_nhis_bundle` · `req_family_cert_bundle` · `get_family_cert_bundle` · `req_nps_cert_bundle` · `get_nps_cert_bundle` · `req_nps_insolvency_bundle` · `get_nps_insolvency_bundle` · `req_gov24_bundle` · `get_gov24_bundle` · `req_pkg_driver_hiring_check` · `get_pkg_driver_hiring_check` · `req_pkg_career_verification` · `get_pkg_career_verification` · `req_pkg_year_end_tax_check` · `get_pkg_year_end_tax_check` · `req_pkg_personal_rehabilitation_check` · `get_pkg_personal_rehabilitation_check` · `req_pkg_business_loan_check` · `get_pkg_business_loan_check` · `req_pkg_business_closure_check` · `get_pkg_business_closure_check` · `req_pkg_rental_eligibility_check` · `get_pkg_rental_eligibility_check` · `req_pkg_traffic_accident_check` · `get_pkg_traffic_accident_check` · `req_pkg_healthcare_check` · `get_pkg_healthcare_check` · `req_pkg_vat_filing_check` · `get_pkg_vat_filing_check` · `req_pkg_franchise_sales_check` · `get_pkg_franchise_sales_check` · `req_pkg_counterparty_docs_check` · `get_pkg_counterparty_docs_check` · `registry_realestate_search` · `registry_corporate_search` · `registry_realestate_jobs_create` · `registry_corporate_jobs_create` · `kras_report_jobs_create` · `kras_report_jobs_status` · `registry_risk` · `kras_report_jobs_pdf` · `registry_case_status` · `sanctions_screening` · `registry_ai_analysis` · `registry_realestate_ai` · `court_auction_rights_ai_request` · `court_auction_rights_ai_result` · `court_auction_total_ai_request` · `court_auction_total_ai_result` · `iros_monitor_register` · `iros_monitor_status` · `iros_monitor_changed` · `iros_monitor_list` · `biz_search` · `biz_search_marketing` · `biz_search_mobile` · `biz_search_email` · `biz_search_seller` · `biz_search_fresh` · `biz_search_closed` · `biz_search_food` · `biz_search_cafe` · `biz_search_medical` · `biz_search_beauty` · `biz_search_academy` · `biz_search_factory` · `biz_search_it` · `biz_search_construction` · `biz_search_realty` · `biz_search_region` · `biz_search_nearby` · `biz_search_scale` · `biz_search_finance` · `biz_search_venture` · `biz_search_procurement` · `biz_search_stats` · `biz_package_lead` · `biz_package_company` · `biz_package_region` · `court_auction_photos` · `court_auction_docs` · `court_auction_appraisal` · `court_auction_appraisal_status` · `court_auction_docs_status` · `court_auction_jobs_status` · `geo_intel_population` · `geo_intel_household` · `geo_intel_company` · `geo_intel_boundary` · `geo_intel_transcoord` · `geo_intel_reverse` · `geo_intel_living_pop` · `geo_intel_living_pop_district` · `geo_intel_est_sales` · `geo_intel_subway_flow` · `biz_density` · `biz_industry_mix` · `biz_open_close` · `biz_competitors` · `biz_vacancy_scan` · `biz_status_lookup` · `biz_survival_stats` · `biz_compare` · `biz_heat_grid` · `biz_new_stores` · `auction_location_brief` · `building_use_check` · `registry_owner_match` · `registry_secured_rights` · `registry_restrictions` · `vehicle_flood_check` · `vehicle_recall_check` · `debarred_check` · `pkg_used_car_check` · `pkg_vehicle_total_check` · `pkg_realestate_total_check` · `pkg_jeonse_registry_check` · `registry_trust_check` · `registry_shared_ownership` · `building_age_check` · `biz_active_check` · `biz_ceo_match` · `pkg_partner_onboarding` · `pkg_sale_registry_check` · `building_area_check` · `land_zoning_check` · `building_seismic_check` · `building_parking_elevator_check` · `account_holder_match` · `building_profile_autofill` · `biz_invoice_ready` · `biz_registry_summary` · `biz_monthly_sales_estimate` · `web_page_diff_check` · `jeonse_ratio_check` · `biz_density_check` · `vin_decode_check` · `tire_size_match` · `webhook_signature_verify` · `business_doc_valid` · `doc_struct_ready` · `doc_schema_extract` · `contract_clause_extract` · `text_translate` · `text_embedding` · `apt_price_trend` · `seoul_poptime_report` · `seoul_pop_compare` · `seoul_pop_trend` · `geo_age_structure` · `geo_extinction_index` · `seoul_subway_crowd_check` · `seoul_pop_evening_check` · `biz_open_close_check` · `biz_survival_check` · `biz_vacancy_check` · `biz_status_check` · `biz_area_compare` · `biz_new_stores_check` · `toll_fare` · `charging_station` · `fuel_price` · `corp_outline_lookup` · `biz_license_lookup` · `bid_contract_lookup` · `business_basic_bundle` · `company_bid_bundle` · `corporate_disclosure_bundle` · `doc_verify_bundle` · `address_geo_bundle` · `address_realestate_bundle` · `realestate_bundle` · `vehicle_identity_bundle` · `req_kb_account_list` · `get_kb_account_list` · `req_kb_transaction_history` · `get_kb_transaction_history` · `req_kb_biz_account_list` · `get_kb_biz_account_list` · `req_kb_biz_transaction_history` · `get_kb_biz_transaction_history` · `req_ibk_account_list` · `get_ibk_account_list` · `req_ibk_transaction_history` · `get_ibk_transaction_history` · `req_ibk_biz_account_list` · `get_ibk_biz_account_list` · `req_ibk_biz_transaction_history` · `get_ibk_biz_transaction_history` · `req_hana_account_list` · `get_hana_account_list` · `req_hana_transaction_history` · `get_hana_transaction_history` · `req_hana_biz_account_list` · `get_hana_biz_account_list` · `req_hana_biz_transaction_history` · `get_hana_biz_transaction_history` · `req_nh_account_list` · `get_nh_account_list` · `req_nh_transaction_history` · `get_nh_transaction_history` · `req_kb_account_detail` · `get_kb_account_detail` · `req_kb_biz_account_detail` · `get_kb_biz_account_detail` · `req_ibk_account_detail` · `get_ibk_account_detail` · `req_ibk_biz_account_detail` · `get_ibk_biz_account_detail` · `req_hana_account_detail` · `get_hana_account_detail` · `req_hana_biz_account_detail` · `get_hana_biz_account_detail` · `req_nh_account_detail` · `get_nh_account_detail` · `req_kb_transfer_limit` · `get_kb_transfer_limit` · `req_kb_biz_transfer_limit` · `get_kb_biz_transfer_limit` · `req_ibk_transfer_limit` · `get_ibk_transfer_limit` · `req_ibk_biz_transfer_limit` · `get_ibk_biz_transfer_limit` · `req_hana_transfer_limit` · `get_hana_transfer_limit` · `req_hana_biz_transfer_limit` · `get_hana_biz_transfer_limit` · `req_nh_transfer_limit` · `get_nh_transfer_limit` · `req_kb_passbook_copy` · `get_kb_passbook_copy` · `req_kb_biz_passbook_copy` · `get_kb_biz_passbook_copy` · `req_ibk_passbook_copy` · `get_ibk_passbook_copy` · `req_ibk_biz_passbook_copy` · `get_ibk_biz_passbook_copy` · `req_hana_passbook_copy` · `get_hana_passbook_copy` · `req_hana_biz_passbook_copy` · `get_hana_biz_passbook_copy` · `req_nh_passbook_copy` · `get_nh_passbook_copy` · `req_kb_bank_bundle` · `get_kb_bank_bundle` · `req_kb_biz_bank_bundle` · `get_kb_biz_bank_bundle` · `req_ibk_bank_bundle` · `get_ibk_bank_bundle` · `req_ibk_biz_bank_bundle` · `get_ibk_biz_bank_bundle` · `req_hana_bank_bundle` · `get_hana_bank_bundle` · `req_hana_biz_bank_bundle` · `get_hana_biz_bank_bundle` · `req_shinhan_biz_account_list` · `get_shinhan_biz_account_list` · `req_shinhan_biz_transaction_history` · `get_shinhan_biz_transaction_history` · `req_shinhan_biz_account_detail` · `get_shinhan_biz_account_detail` · `req_shinhan_biz_passbook_copy` · `get_shinhan_biz_passbook_copy` · `req_shinhan_biz_bank_bundle` · `get_shinhan_biz_bank_bundle` · `req_nh_bank_bundle` · `get_nh_bank_bundle` · `req_shinhan_biz_transfer_limit` · `get_shinhan_biz_transfer_limit` · `req_woori_biz_transfer_limit` · `get_woori_biz_transfer_limit` · `req_nh_biz_transfer_limit` · `get_nh_biz_transfer_limit` · `req_bccard_biz_card_limit` · `get_bccard_biz_card_limit` · `req_shinhancard_biz_card_limit` · `get_shinhancard_biz_card_limit` · `req_hanacard_biz_card_limit` · `get_hanacard_biz_card_limit` · `req_hana_biz_card_limit` · `get_hana_biz_card_limit` · `req_woori_biz_card_limit` · `get_woori_biz_card_limit` · `req_shinhan_biz_card_limit` · `get_shinhan_biz_card_limit` · `req_lottecard_biz_card_list` · `get_lottecard_biz_card_list` · `req_lottecard_biz_transaction_history` · `get_lottecard_biz_transaction_history` · `req_lottecard_biz_card_limit` · `get_lottecard_biz_card_limit` · `req_samsungcard_biz_card_list` · `get_samsungcard_biz_card_list` · `req_samsungcard_biz_transaction_history` · `get_samsungcard_biz_transaction_history` · `req_samsungcard_biz_card_limit` · `get_samsungcard_biz_card_limit` · `req_wooricard_biz_card_list` · `get_wooricard_biz_card_list` · `req_wooricard_biz_transaction_history` · `get_wooricard_biz_transaction_history` · `req_wooricard_biz_card_limit` · `get_wooricard_biz_card_limit` · `req_nhcard_biz_card_list` · `get_nhcard_biz_card_list` · `req_nhcard_biz_transaction_history` · `get_nhcard_biz_transaction_history` · `req_nhcard_biz_card_limit` · `get_nhcard_biz_card_limit` · `req_hyundaicard_biz_card_list` · `get_hyundaicard_biz_card_list` · `req_hyundaicard_biz_transaction_history` · `get_hyundaicard_biz_transaction_history` · `req_hyundaicard_biz_card_limit` · `get_hyundaicard_biz_card_limit` · `req_woori_biz_account_list` · `get_woori_biz_account_list` · `req_woori_biz_transaction_history` · `get_woori_biz_transaction_history` · `req_woori_biz_account_detail` · `get_woori_biz_account_detail` · `req_nh_biz_account_list` · `get_nh_biz_account_list` · `req_nh_biz_transaction_history` · `get_nh_biz_transaction_history` · `req_kbcard_biz_card_list` · `get_kbcard_biz_card_list` · `req_kbcard_biz_card_limit` · `get_kbcard_biz_card_limit` · `req_kbcard_biz_card_detail` · `get_kbcard_biz_card_detail` · `req_kbcard_biz_transaction_history` · `get_kbcard_biz_transaction_history` · `req_kbcard_biz_transaction_detail` · `get_kbcard_biz_transaction_detail` · `req_kbcard_biz_statement` · `get_kbcard_biz_statement` · `req_kbcard_biz_next_payment` · `get_kbcard_biz_next_payment` · `req_kbcard_biz_overdue` · `get_kbcard_biz_overdue` · `req_kbcard_biz_monthly_usage` · `get_kbcard_biz_monthly_usage` · `req_kbcard_biz_slip_history` · `get_kbcard_biz_slip_history` · `req_hana_biz_card_list` · `get_hana_biz_card_list` · `req_hana_biz_card_transaction_history` · `get_hana_biz_card_transaction_history` · `req_hanacard_biz_card_list` · `get_hanacard_biz_card_list` · `req_hanacard_biz_transaction_history` · `get_hanacard_biz_transaction_history` · `req_shinhan_biz_card_list` · `get_shinhan_biz_card_list` · `req_shinhan_biz_card_transaction_history` · `get_shinhan_biz_card_transaction_history` · `req_woori_biz_card_list` · `get_woori_biz_card_list` · `req_ibk_biz_card_list` · `get_ibk_biz_card_list` · `req_ibk_biz_card_limit` · `get_ibk_biz_card_limit` · `req_ibk_biz_card_transaction_history` · `get_ibk_biz_card_transaction_history` · `req_ibk_biz_card_transaction_detail` · `get_ibk_biz_card_transaction_detail` · `req_ibk_biz_monthly_usage` · `get_ibk_biz_monthly_usage` · `req_ibk_biz_next_payment` · `get_ibk_biz_next_payment` · `req_ibk_biz_statement` · `get_ibk_biz_statement` · `req_ibk_biz_overdue` · `get_ibk_biz_overdue` · `req_ibk_biz_slip_history` · `get_ibk_biz_slip_history` · `req_ibk_biz_transit_history` · `get_ibk_biz_transit_history`

Identity`identi_card1` · `identi_card2` · `identi_card3` · `identi_card4` · `identi_card5` · `identi_card_image1` · `identi_card_image2` · `identi_card_image3` · `identi_card_image4` · `identi_card_image5` · `name_rrn_auth` · `hide_rrn` · `identity_document_residence_card` · `identity_document_passport` · `identity_document_id_card` · `identity_document_driver_license`

OCR`ocr` · `business_doc_ocr` · `payment_card_ocr` · `ocr_identi1` · `ocr_identi2` · `ocr_identi3` · `ocr_identi4` · `ocr_identi5`

Finance`transfer_1won` · `account_realname` · `bank_code` · `crypto_market` · `exchange_rate` · `loan_interest_rate` · `intl_interest_rate`

Web`nslookup` · `reverse_ip` · `location` · `ip_intel` · `ip_history` · `whois` · `url_html` · `url_screenshot` · `url_similarity` · `google_search` · `google_image_search` · `google_news_search` · `google_shopping_search` · `google_maps_search` · `google_rank_check` · `google_lens_search` · `crawl_youtube` · `youtube_search` · `youtube_playlist` · `youtube_channel` · `youtube_hashtag` · `youtube_comments` · `youtube_metadata` · `youtube_thumbnail` · `youtube_subtitle_list` · `youtube_subtitle` · `instagram_profile` · `instagram_post` · `amazon_product` · `x_profile` · `x_post` · `coupang_product` · `linkedin_company` · `linkedin_job` · `url_to_markdown` · `web_capture_extract` · `web_scrape` · `web_reader` · `web_map` · `web_links` · `web_metadata` · `web_sitemap` · `web_parse_pdf` · `web_diff` · `web_extract` · `web_site_search` · `web_search` · `web_crawl` · `web_batch_scrape` · `web_llmstxt` · `web_research` · `price_watch` · `naver_rank` · `job_postings` · `hiring_signal` · `subsidy_program` · `company_news` · `used_car_price` · `car_market_trend` · `apt_school` · `commercial_zone` · `auction_insight` · `realestate_news` · `ip_geo_basic` · `ip_geo_detail` · `ip_asn` · `ip_isp` · `ip_domain` · `ip_connection_type` · `ip_network` · `ip_geo_confidence` · `ip_eu_check` · `ip_company` · `ip_vpn_check` · `ip_proxy_check` · `ip_hosting_check` · `ip_tor_check` · `ip_anonymous` · `ip_risk_score` · `ip_region_policy` · `ip_bot_likelihood` · `threat_ip_check` · `threat_wallet_check` · `threat_phone_check` · `ip_geo_batch` · `ip_threat` · `ip_threat_bulk` · `ip_threat_feed` · `threat_ip_list`

Convert`stt` · `tts_jobs_create` · `tts_gemini_create` · `tts_gemini_voices` · `tts_openai_create` · `tts_openai_voices` · `tts_options` · `tts_quote` · `tts_jobs_status` · `tts_jobs_cancel` · `tts_jobs_result` · `tts_jobs_subtitles` · `voice_change` · `face_blur` · `pdf_to_docx` · `pdf_to_image` · `pdf_merge` · `html_to_pdf` · `docx_to_pdf` · `hwp_to_pdf` · `file_convert` · `file_to_markdown` · `json_to_excel` · `base64_to_image` · `set_watermark` · `get_watermark` · `draw_watermark_pdf` · `draw_watermark_image` · `remove_watermark_image` · `remove_watermark_pdf` · `remove_watermark_video` · `form_document` · `form_list` · `form_fields` · `form_preview` · `form_bundle` · `form_ai_fill` · `document_create` · `document_list` · `document_get` · `document_update` · `document_delete` · `document_ai_write` · `document_quote` · `document_download` · `document_quota` · `document_template` · `document_templates` · `document_assist` · `document_review` · `document_attachment_list` · `document_attachment_add` · `document_attachment_remove` · `document_download_bundle` · `document_download_pdf` · `document_workflow_quote` · `document_workflow_start` · `document_workflow_get` · `document_workflow_answer` · `document_workflow_apply` · `document_workflow_cancel` · `document_verify` · `document_finalize`

Vision`nsfw_detection` · `image_similarity` · `video_to_mp3` · `extract_video_thumbnail` · `word_cloud` · `face_detection` · `face_similarity` · `kyc_verify`

AI`llm_models` · `llm_chat` · `text_summary` · `text_polish` · `image_generate` · `image_edit` · `image_quote` · `image_batch_create` · `image_batch_status` · `image_batch_result` · `seedance_jobs_create` · `seedance_jobs_status` · `veo_jobs_create` · `veo_jobs_status` · `kling_jobs_create` · `kling_jobs_status` · `gemini_jobs_create` · `gemini_jobs_status` · `wan_jobs_create` · `wan_jobs_status` · `minimax_jobs_create` · `minimax_jobs_status` · `grok_jobs_create` · `grok_jobs_status` · `vidu_jobs_create` · `vidu_jobs_status` · `magi_jobs_create` · `magi_jobs_status` · `happywan_jobs_create` · `happywan_jobs_status` · `happyhorse_jobs_create` · `happyhorse_jobs_status` · `llm_sessions` · `text_pronunciation` · `doc_struct`

All only 통합 서버 전용`find_tools`

</details>

---

<a id="image-generate"></a>

### `image_generate` — 이미지 한 장 생성

텍스트만 사용하거나 참고 이미지와 텍스트를 함께 사용해 이미지 한 장을 생성합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며, 같은 요청을 다시 보내도 매번 새로 생성하고 과금합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `prompt` | `string` | **필수 / required** | 생성 프롬프트, 최대 28,000자 |
| `size` | `string` (1024x1024 / 1536x1024 / 1024x1536 / 1152x864 / 864x1152) | 선택 / optional | 표준 이미지 크기, 기본 1024x1024 |
| `output_format` | `string` (png / jpeg / webp) | 선택 / optional | 출력 포맷 |
| `background` | `string` (auto / opaque / transparent) | 선택 / optional | 배경 방식 |
| `quality` | `string` (basic / advanced / premium) | 선택 / optional | 이미지 품질. basic(기본) 40P, advanced(고급) 350P, premium(최고급) 1,400P(장당). 기본 basic |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"image_generate","arguments":{"prompt":"<prompt>"}}}
```

<a id="image-edit"></a>

### `image_edit` — 이미지 한 장 편집

원본 이미지와 편집 지시로 이미지 한 장을 편집합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며, 같은 요청을 다시 보내도 매번 새로 편집하고 과금합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `prompt` | `string` | **필수 / required** | 편집 지시, 최대 28,000자 |
| `size` | `string` (1024x1024 / 1536x1024 / 1024x1536 / 1152x864 / 864x1152) | 선택 / optional | 표준 출력 크기, 기본 1024x1024 |
| `output_format` | `string` (png / jpeg / webp) | 선택 / optional | 출력 포맷 |
| `background` | `string` (auto / opaque / transparent) | 선택 / optional | 배경 방식 |
| `quality` | `string` (basic / advanced / premium) | 선택 / optional | 이미지 품질. basic(기본) 40P, advanced(고급) 350P, premium(최고급) 1,400P(장당). 기본 basic |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"image_edit","arguments":{"prompt":"<prompt>"}}}
```

<a id="image-batch-create"></a>

### `image_batch_create` — 이미지 대량 작업 생성

이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며 장수만큼 선차감하고 실패한 장은 환급합니다. 같은 요청도 매번 새 작업으로 접수하며, 접수 후에는 취소할 수 없습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `mode` | `string` (generate / edit) | **필수 / required** | 작업 방식 |
| `prompt` | `string` | **필수 / required** | 생성 또는 편집 지시, 최대 28,000자 |
| `image_count` | `integer` | **필수 / required** | 만들 이미지 장수, 1~50 |
| `size` | `string` (1024x1024 / 1536x1024 / 1024x1536 / 1152x864 / 864x1152) | 선택 / optional | 표준 출력 크기, 기본 1024x1024 |
| `output_format` | `string` (png / jpeg / webp) | 선택 / optional | 출력 포맷 |
| `background` | `string` (auto / opaque / transparent) | 선택 / optional | 배경 방식 |
| `quality` | `string` (basic / advanced / premium) | 선택 / optional | 이미지 품질. basic(기본) 40P, advanced(고급) 350P, premium(최고급) 1,400P(장당). 기본 basic |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"image_batch_create","arguments":{"mode":"<mode>","prompt":"<prompt>","image_count":"<image_count>"}}}
```

<a id="image-batch-status"></a>

### `image_batch_status` — 이미지 대량 작업 상태

대량 이미지 작업의 진행 상태, 선차감·환급·현재 차감 포인트를 조회합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 작업 ID |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"image_batch_status","arguments":{"job_id":"<job_id>"}}}
```

<a id="image-batch-result"></a>

### `image_batch_result` — 이미지 대량 작업 결과

완료된 대량 작업 결과 중 지정한 한 장을 이미지 콘텐츠로 반환합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 작업 ID |
| `index` | `integer` | **필수 / required** | 0부터 시작하는 이미지 번호 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"image_batch_result","arguments":{"job_id":"<job_id>","index":"<index>"}}}
```

<a id="all-only"></a>

## All server only · 통합 서버 전용

`https://apick.app/mcp/all` — 1 tool in addition to the 331 domain tools

Tools that exist only on the combined `all` server. Domain servers keep their own tool counts.

분야별 Tool 331개에 더해 통합 서버 `all`에만 있는 Tool입니다. 분야별 서버의 Tool 수는 바뀌지 않습니다.

<a id="find-tools"></a>

### `find_tools` — APICK 도구 찾기

Recommend the APICK tools that best fit a task described in natural language (Korean or English), with a relevance label for each match.

자연어(한국어·영어)로 설명한 작업에 가장 알맞은 에이픽 Tool을 추천합니다. Tool이 많은 `all` 서버에서 호출할 Tool을 고르기 전에 사용하세요. 무료이며 인증키 없이 호출할 수 있습니다.

> 읽기 전용 / read-only · 무료·인증키 불필요 / free, no key needed · server `all`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `task` | `string` | **필수 / required** | 하려는 작업 설명, 2~500자 (예: "사업자등록번호로 폐업 여부 확인", "Merge two PDF files") |
| `limit` | `integer` | 선택 / optional | 돌려받을 Tool 수, 1~10 (기본 5) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"find_tools","arguments":{"task":"Merge two PDF files","limit":3}}}
```

Response / 응답 (`structuredContent`, same JSON in text content / 텍스트 콘텐츠에도 같은 JSON):

| Field | Type | Description 설명 |
| --- | --- | --- |
| `task` | `string` | 요청한 작업 설명 (앞뒤 공백 제거) / the task you sent, trimmed |
| `tools` | `array` | 추천 Tool 목록, 관련도 높은 순 / recommended tools, best match first |
| `tools[].name` | `string` | 호출할 Tool 이름 / tool name to call |
| `tools[].title` | `string` | Tool 제목 / tool title |
| `tools[].description` | `string` | Tool 설명 요약 / short tool description |
| `tools[].relevance` | `string` | 관련도 `high` · `medium` · `low` / relevance label |
| `message` | `string` | 맞는 Tool이 없을 때만 포함되며 `tools`는 빈 배열 / present only when nothing matches and `tools` is empty |

Call the recommended tool afterwards with your API key as usual. 추천받은 Tool은 평소처럼 인증키로 호출하세요.

---

<a id="business"></a>

## Business & Commerce · 사업자 · 커머스

`https://apick.app/mcp/business` — 729 tools

Korean business registry, corporate credit, parcel tracking, real-estate prices, vehicle history, and input validation.

사업자·법인 조회, 택배 배송조회, 부동산 실거래가, 차량 이력, 유효성 검사.

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`biz_detail`](#biz-detail) | 사업자 정보 조회 | `biz_no` |
| [`venture_biz_info`](#venture-biz-info) | 벤처기업 정보조회 | `biz_no` |
| [`ecommerce_registration`](#ecommerce-registration) | 통신판매업 신고 조회 | `biz_no` |
| [`land_rt_price`](#land-rt-price) | 부동산 실거래가 조회 | `addr1`, `addr2`, `type`, `year` |
| [`land_info`](#land-info) | 토지 종합 분석 | — |
| [`req_pccc`](#req-pccc) | 개인통관고유부호 인증 요청 | `name`, `birthday`, `phone`, `provider` |
| [`get_pccc`](#get-pccc) | 개인통관고유부호 조회 | `tx_id` |
| [`get_car_flooding`](#get-car-flooding) | 차량 침수차 여부 조회 | `type`, `value` |
| [`get_car_scrap`](#get-car-scrap) | 차량 폐차사고처리 여부 조회 | `type`, `value` |
| [`vehicle_model_info`](#vehicle-model-info) | 차종별 차량정보 조회 | — |
| [`vehicle_catalog`](#vehicle-catalog) | 차량목록 조회 (무료) | — |
| [`vehicle_emission`](#vehicle-emission) | 배출가스 인증정보 조회 | `cert_no` |
| [`vehicle_recall`](#vehicle-recall) | 자동차 리콜 대상 조회 | — |
| [`hipass_unpaid`](#hipass-unpaid) | 하이패스 미납 여부 조회 | `car_no` |
| [`vehicle_tax_calc`](#vehicle-tax-calc) | 자동차세 계산 | `cc` |
| [`parcel_tracking`](#parcel-tracking) | 택배 배송조회 | `carrier`, `trackingNumber` |
| [`parcel_tracking_auto`](#parcel-tracking-auto) | 택배 배송조회(자동) | `trackingNumber` |
| [`check_email_valid`](#check-email-valid) | 이메일 유효성 검사 | `email` |
| [`check_phone_valid`](#check-phone-valid) | 전화번호 유효성 검사 | `number` |
| [`check_spam_number`](#check-spam-number) | 스팸/광고/범죄 전화번호 조회 | `number` |
| [`holiday_info`](#holiday-info) | 공휴일 조회 | `year`, `month` |
| [`search_juso`](#search-juso) | 도로명주소 조회 | `juso` |
| [`info`](#info) | 계정 정보 조회 | — |
| [`bid_notice`](#bid-notice) | 입찰 기회 분석 | — |
| [`bid_award`](#bid-award) | 낙찰 경쟁 분석 | — |
| [`dart_disclosure`](#dart-disclosure) | 공시 이벤트 분석 | — |
| [`dart_company`](#dart-company) | 기업 스냅샷 | `corpCode` |
| [`dart_financials`](#dart-financials) | 재무 건전성 분석 | `corpCode`, `bsnsYear` |
| [`corp_finance`](#corp-finance) | 기업 재무정보 | `crno` |
| [`rtms_trade`](#rtms-trade) | 매매 시장 분석 | `lawdCd`, `dealYmd` |
| [`rtms_rent`](#rtms-rent) | 전월세 시장 분석 | `lawdCd`, `dealYmd` |
| [`bldrgst`](#bldrgst) | 건축물대장 조회 | — |
| [`req_building_register`](#req-building-register) | 건축물대장 등본 발급 접수 | `address`, `ledgerSe` |
| [`get_building_register`](#get-building-register) | 건축물대장 등본 발급 결과 | `transactionId` |
| [`court_auction`](#court-auction) | 법원 경매 사건 조회 | `case_no`, `court` |
| [`court_auction_search`](#court-auction-search) | 법원 경매 목록 검색 | — |
| [`court_auction_changes`](#court-auction-changes) | 법원 경매 신규·변경 피드 | — |
| [`registry_doc_verify`](#registry-doc-verify) | 등기·증명서 발급확인 | `issue_no` |
| [`registry_pdf_parse`](#registry-pdf-parse) | 등기부등본 PDF 분석 | `pdf_url` |
| [`app_reviews`](#app-reviews) | 앱 리뷰 조회 | `appId` |
| [`email_risk_batch`](#email-risk-batch) | 이메일 위험도 일괄 검사 | `emails` |
| [`geo_standardize`](#geo-standardize) | 주소 표준화·코드 변환 | — |
| [`geo_batch_geocode`](#geo-batch-geocode) | 대량 주소 좌표 변환 | `addresses` |
| [`geo_reverse`](#geo-reverse) | 좌표→주소·행정구역 | — |
| [`geo_address_search`](#geo-address-search) | 주소 검색·정규화 | `query` |
| [`geo_place_search`](#geo-place-search) | 장소 검색·거리 정렬 | `query` |
| [`geo_admin_code`](#geo-admin-code) | 행정구역 코드 조회 | — |
| [`geo_compare_address`](#geo-compare-address) | 주소 동일성 판정 | `addressA`, `addressB` |
| [`geo_measure`](#geo-measure) | 좌표 거리·면적 측량 | `coordinates` |
| [`geo_geojson_analyze`](#geo-geojson-analyze) | GeoJSON 면적·포함 분석 | `geojson` |
| [`geo_address_quality`](#geo-address-quality) | 주소 품질 진단 | `addresses` |
| [`geo_address_autocomplete`](#geo-address-autocomplete) | 주소 자동완성 | `query` |
| [`geo_district_boundary`](#geo-district-boundary) | 행정구역 경계·면적 분석 | `query` |
| [`geo_neighborhood`](#geo-neighborhood) | 주변 생활시설 분석 | — |
| [`geo_site_score`](#geo-site-score) | 입지 종합 점수 | — |
| [`geo_address_cleanup`](#geo-address-cleanup) | 주소록 중복·권역 정비 | `addresses` |
| [`req_cash_receipt_deduction`](#req-cash-receipt-deduction) | 현금영수증 소득공제 내역 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_cash_receipt_deduction`](#get-cash-receipt-deduction) | 현금영수증 소득공제 내역 결과 | `transactionId` |
| [`req_tax_return_history`](#req-tax-return-history) | 국세 신고내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_tax_return_history`](#get-tax-return-history) | 국세 신고내역 조회 결과 | `transactionId` |
| [`req_employment`](#req-employment) | 재직·보험료 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_employment`](#get-employment) | 재직·보험료 확인 결과 | `transactionId` |
| [`req_personal_income`](#req-personal-income) | 금융소득(이자·배당) 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_personal_income`](#get-personal-income) | 금융소득(이자·배당) 조회 결과 | `transactionId` |
| [`req_nps_join_history`](#req-nps-join-history) | 국민연금 가입내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_join_history`](#get-nps-join-history) | 국민연금 가입내역 조회 결과 | `transactionId` |
| [`req_nps_deduction_cert`](#req-nps-deduction-cert) | 국민연금 소득공제용 납부확인서 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_deduction_cert`](#get-nps-deduction-cert) | 국민연금 소득공제용 납부확인서 결과 | `transactionId` |
| [`req_nps_career_history`](#req-nps-career-history) | 국민연금 경력 이력 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_career_history`](#get-nps-career-history) | 국민연금 경력 이력 조회 결과 | `transactionId` |
| [`req_nps_join_cert`](#req-nps-join-cert) | 국민연금 가입자 가입증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_join_cert`](#get-nps-join-cert) | 국민연금 가입자 가입증명 발급 결과 | `transactionId` |
| [`req_nps_career_cert`](#req-nps-career-cert) | 국민연금 연금산정용 가입내역 확인서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_career_cert`](#get-nps-career-cert) | 국민연금 연금산정용 가입내역 확인서 발급 결과 | `transactionId` |
| [`req_nps_lump_sum_cert`](#req-nps-lump-sum-cert) | 국민연금 일시금 지급내역 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_lump_sum_cert`](#get-nps-lump-sum-cert) | 국민연금 일시금 지급내역 발급 결과 | `transactionId` |
| [`req_nps_rehabilitation_cert`](#req-nps-rehabilitation-cert) | 국민연금 개인회생 신청용 확인서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_rehabilitation_cert`](#get-nps-rehabilitation-cert) | 국민연금 개인회생 신청용 확인서 발급 결과 | `transactionId` |
| [`req_nps_pension_tax_cert`](#req-nps-pension-tax-cert) | 국민연금 연금소득 원천징수영수증 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_pension_tax_cert`](#get-nps-pension-tax-cert) | 국민연금 연금소득 원천징수영수증 발급 결과 | `transactionId` |
| [`req_nps_pension_payment_cert`](#req-nps-pension-payment-cert) | 국민연금 수급증명서 재발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_pension_payment_cert`](#get-nps-pension-payment-cert) | 국민연금 수급증명서 재발급 결과 | `transactionId` |
| [`req_nps_member_cert`](#req-nps-member-cert) | 국민연금 가입자증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_member_cert`](#get-nps-member-cert) | 국민연금 가입자증명서 발급 결과 | `transactionId` |
| [`req_nps_paid_cert`](#req-nps-paid-cert) | 국민연금보험료 납부확인서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_paid_cert`](#get-nps-paid-cert) | 국민연금보험료 납부확인서 발급 결과 | `transactionId` |
| [`req_nps_contribution_unpaid_cert`](#req-nps-contribution-unpaid-cert) | 국민연금보험료 미납증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_contribution_unpaid_cert`](#get-nps-contribution-unpaid-cert) | 국민연금보험료 미납증명 발급 결과 | `transactionId` |
| [`req_driving_license`](#req-driving-license) | 운전면허 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_driving_license`](#get-driving-license) | 운전면허 조회 결과 | `transactionId` |
| [`req_driving_license_valid`](#req-driving-license-valid) | 운전면허 유효 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_driving_license_valid`](#get-driving-license-valid) | 운전면허 유효 확인 결과 | `transactionId` |
| [`req_health_checkup`](#req-health-checkup) | 국가 건강검진 결과 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_health_checkup`](#get-health-checkup) | 국가 건강검진 결과 조회 결과 | `transactionId` |
| [`req_income_cert_bundle`](#req-income-cert-bundle) | 소득 증빙서류 통합발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year`, `use_purpose`, `submit_to`, `delivery` |
| [`get_income_cert_bundle`](#get-income-cert-bundle) | 소득 증빙서류 통합발급 결과 | `transactionId` |
| [`req_business_cert_bundle`](#req-business-cert-bundle) | 사업자 증빙서류 통합발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year`, `use_purpose`, `submit_to`, `delivery` |
| [`get_business_cert_bundle`](#get-business-cert-bundle) | 사업자 증빙서류 통합발급 결과 | `transactionId` |
| [`req_nps_bundle`](#req-nps-bundle) | 국민연금 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_bundle`](#get-nps-bundle) | 국민연금 통합조회 결과 | `transactionId` |
| [`req_hometax_bundle`](#req-hometax-bundle) | 개인 국세 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `products` |
| [`get_hometax_bundle`](#get-hometax-bundle) | 개인 국세 통합조회 결과 | `transactionId` |
| [`req_hometax_biz_bundle`](#req-hometax-biz-bundle) | 사업자 국세 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `products`, `business_no` |
| [`get_hometax_biz_bundle`](#get-hometax-biz-bundle) | 사업자 국세 통합조회 결과 | `transactionId` |
| [`req_efine_bundle`](#req-efine-bundle) | 교통민원 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `products`, `rrn` |
| [`get_efine_bundle`](#get-efine-bundle) | 교통민원 통합조회 결과 | `transactionId` |
| [`registry_realestate_search`](#registry-realestate-search) | 부동산 등기 검색 | `query` |
| [`registry_corporate_search`](#registry-corporate-search) | 법인 등기 검색 | — |
| [`registry_realestate_jobs_create`](#registry-realestate-jobs-create) | 부동산 등기 열람·발급 접수 | — |
| [`registry_corporate_jobs_create` · `email_risk_batch`](#registry-corporate-jobs-create) | 법인 등기 열람·발급 | — |
| [`debarred_company`](#debarred-company) | 부정당제재 업체 조회 | `bizno` |
| [`building_use_check`](#building-use-check) | 건물 용도 확인(주거용·근생 여부) | — |
| [`registry_owner_match`](#registry-owner-match) | 등기부 현재 소유자 일치 확인 | `job_id`, `owner_name` |
| [`registry_secured_rights`](#registry-secured-rights) | 근저당·전세권 잔존 확인(금액 합계) | `job_id` |
| [`registry_restrictions`](#registry-restrictions) | 압류·가압류·경매 잔존 확인 | `job_id` |
| [`pkg_jeonse_registry_check`](#pkg-jeonse-registry-check) | 전세 계약 전 등기부 점검 묶음 | `job_id`, `owner_name` |
| [`pkg_sale_registry_check`](#pkg-sale-registry-check) | 매매 계약 전 등기부 점검 묶음 | `job_id`, `owner_name` |
| [`debarred_check`](#debarred-check) | 부정당 제재 여부 확인(예/아니오) | `bizno` |
| [`registry_trust_check`](#registry-trust-check) | 신탁 등기 여부 확인 | `job_id` |
| [`registry_shared_ownership`](#registry-shared-ownership) | 공유(지분) 소유 여부 확인 | `job_id` |
| [`building_age_check`](#building-age-check) | 건물 노후 여부 확인(사용승인 경과 연수) | — |
| [`biz_active_check`](#biz-active-check) | 사업자 정상 영업 확인(예/아니오) | `bizno` |
| [`biz_ceo_match`](#biz-ceo-match) | 사업자 대표자 일치 확인(예/아니오) | `bizno`, `ceo_name` |
| [`pkg_partner_onboarding`](#pkg-partner-onboarding) | 거래처 온보딩 점검 묶음(영업·대표자·제재) | `bizno`, `ceo_name` |
| [`vehicle_flood_check`](#vehicle-flood-check) | 침수 이력 확인(예/아니오) | — |
| [`vehicle_recall_check`](#vehicle-recall-check) | 리콜·무상점검 대상 확인(예/아니오) | — |
| [`pkg_used_car_check`](#pkg-used-car-check) | 중고차 매입 점검 묶음(침수·리콜) | — |
| [`pkg_vehicle_total_check`](#pkg-vehicle-total-check) | 자동차 종합 조회 패키지 | `car_no` |
| [`pkg_realestate_total_check`](#pkg-realestate-total-check) | 부동산 통합 조회 패키지 | — |
| [`tax_cert_verify`](#tax-cert-verify) | 국세 증명서 원본 확인 | `cert_no`, `txpr_no` |
| [`tax_invoice_third_party_check`](#tax-invoice-third-party-check) | 전자세금계산서 발급사실 확인 | `splr_no`, `dmnr_no`, `etan`, `wrt_dt`, `sum_amt` |
| [`std_price_commercial`](#std-price-commercial) | 상가·오피스텔 기준시가 | — |
| [`building_std_value`](#building-std-value) | 건축물 시가표준액 조회 | — |
| [`house_market_value`](#house-market-value) | 주택 시가인정액 조회 | `base_date` |
| [`property_trade_cases`](#property-trade-cases) | 부동산 거래사례 조회 | `property_type` |
| [`vehicle_vin`](#vehicle-vin) | 차대번호(VIN) 해석 | `vin` |
| [`vehicle_maintenance_kit`](#vehicle-maintenance-kit) | 정비 소모품 키트 조회 | `model` |
| [`court_auction_ai`](#court-auction-ai) | 법원 경매 AI 분석 | — |
| [`court_auction_bid_calc`](#court-auction-bid-calc) | 법원 경매 입찰가 계산 | `acquisition_price` |
| [`court_auction_batch`](#court-auction-batch) | 법원 경매 대량 일괄 분석 | `items` |
| [`court_auction_brief`](#court-auction-brief) | 법원 경매 고객 브리핑 | — |
| [`court_auction_recommend`](#court-auction-recommend) | 법원 경매 조건 맞춤 추천 | — |
| [`court_auction_compare`](#court-auction-compare) | 법원 경매 물건 비교 분석 | `items` |
| [`court_auction_investment`](#court-auction-investment) | 법원 경매 수익형 투자·대출 분석 | `acquisition_price` |
| [`court_auction_market_report`](#court-auction-market-report) | 법원 경매 시장 리포트 | — |
| [`lease_safety_check`](#lease-safety-check) | 전세·임대차 안전 점검 | — |
| [`counterparty_compliance_report`](#counterparty-compliance-report) | 거래처 컴플라이언스 리포트 | — |
| [`req_efine_penalty_points`](#req-efine-penalty-points) | 운전면허 벌점 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_penalty_points`](#get-efine-penalty-points) | 운전면허 벌점 조회 결과 | `transactionId` |
| [`req_efine_muin_list`](#req-efine-muin-list) | 무인단속내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_muin_list`](#get-efine-muin-list) | 무인단속내역 조회 결과 | `transactionId` |
| [`req_family_cert_basic`](#req-family-cert-basic) | 기본증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_basic`](#get-family-cert-basic) | 기본증명서 발급 결과 | `transactionId` |
| [`req_family_cert_family`](#req-family-cert-family) | 가족관계증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_family`](#get-family-cert-family) | 가족관계증명서 발급 결과 | `transactionId` |
| [`req_family_cert_marriage`](#req-family-cert-marriage) | 혼인관계증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_marriage`](#get-family-cert-marriage) | 혼인관계증명서 발급 결과 | `transactionId` |
| [`req_family_cert_basic_detail`](#req-family-cert-basic-detail) | 기본증명서 상세 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_basic_detail`](#get-family-cert-basic-detail) | 기본증명서 상세 발급 결과 | `transactionId` |
| [`req_family_cert_family_detail`](#req-family-cert-family-detail) | 가족관계증명서 상세 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_family_detail`](#get-family-cert-family-detail) | 가족관계증명서 상세 발급 결과 | `transactionId` |
| [`req_family_cert_marriage_detail`](#req-family-cert-marriage-detail) | 혼인관계증명서 상세 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_marriage_detail`](#get-family-cert-marriage-detail) | 혼인관계증명서 상세 발급 결과 | `transactionId` |
| [`req_family_cert_adoption`](#req-family-cert-adoption) | 입양관계증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_adoption`](#get-family-cert-adoption) | 입양관계증명서 발급 결과 | `transactionId` |
| [`req_family_cert_adoption_detail`](#req-family-cert-adoption-detail) | 입양관계증명서 상세 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_adoption_detail`](#get-family-cert-adoption-detail) | 입양관계증명서 상세 발급 결과 | `transactionId` |
| [`req_family_cert_full_adoption`](#req-family-cert-full-adoption) | 친양자입양관계증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_full_adoption`](#get-family-cert-full-adoption) | 친양자입양관계증명서 발급 결과 | `transactionId` |
| [`req_family_cert_full_adoption_detail`](#req-family-cert-full-adoption-detail) | 친양자입양관계증명서 상세 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_full_adoption_detail`](#get-family-cert-full-adoption-detail) | 친양자입양관계증명서 상세 발급 결과 | `transactionId` |
| [`req_nhis_payment_certificate`](#req-nhis-payment-certificate) | 건강보험료 납부확인서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nhis_payment_certificate`](#get-nhis-payment-certificate) | 건강보험료 납부확인서 발급 결과 | `transactionId` |
| [`req_efine_license_info`](#req-efine-license-info) | 운전면허 보유·상태 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_license_info`](#get-efine-license-info) | 운전면허 보유·상태 조회 결과 | `transactionId` |
| [`req_efine_license_suspension`](#req-efine-license-suspension) | 운전면허 정지기간 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_license_suspension`](#get-efine-license-suspension) | 운전면허 정지기간 조회 결과 | `transactionId` |
| [`req_efine_license_incapacity`](#req-efine-license-incapacity) | 운전면허 결격기간 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_license_incapacity`](#get-efine-license-incapacity) | 운전면허 결격기간 조회 결과 | `transactionId` |
| [`req_efine_international_license`](#req-efine-international-license) | 국제운전면허 발급 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_international_license`](#get-efine-international-license) | 국제운전면허 발급 조회 결과 | `transactionId` |
| [`req_efine_fine_unpaid`](#req-efine-fine-unpaid) | 교통 미납과태료 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_fine_unpaid`](#get-efine-fine-unpaid) | 교통 미납과태료 조회 결과 | `transactionId` |
| [`req_efine_fine_paid`](#req-efine-fine-paid) | 교통 기납과태료 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_fine_paid`](#get-efine-fine-paid) | 교통 기납과태료 조회 결과 | `transactionId` |
| [`req_efine_penalty_unpaid`](#req-efine-penalty-unpaid) | 교통 미납범칙금 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_penalty_unpaid`](#get-efine-penalty-unpaid) | 교통 미납범칙금 조회 결과 | `transactionId` |
| [`req_efine_penalty_paid`](#req-efine-penalty-paid) | 교통 기납범칙금 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_penalty_paid`](#get-efine-penalty-paid) | 교통 기납범칙금 조회 결과 | `transactionId` |
| [`req_efine_violation_check`](#req-efine-violation-check) | 교통법규 위반 사실확인 요청 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_violation_check`](#get-efine-violation-check) | 교통법규 위반 사실확인 요청 조회 결과 | `transactionId` |
| [`req_efine_accident_confirm`](#req-efine-accident-confirm) | 교통사고 사실확인원 대상 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_efine_accident_confirm`](#get-efine-accident-confirm) | 교통사고 사실확인원 대상 조회 결과 | `transactionId` |
| [`req_cash_receipt_issue`](#req-cash-receipt-issue) | 현금영수증 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `receipt_no`, `amount`, `idempotency_key` |
| [`get_cash_receipt_issue`](#get-cash-receipt-issue) | 현금영수증 발급 결과 | `transactionId` |
| [`req_cash_receipt_cancel`](#req-cash-receipt-cancel) | 현금영수증 취소 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `approval_no`, `receipt_no` |
| [`get_cash_receipt_cancel`](#get-cash-receipt-cancel) | 현금영수증 취소 결과 | `transactionId` |
| [`req_cash_receipt_amend`](#req-cash-receipt-amend) | 현금영수증 정정 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `approval_no`, `receipt_no`, `amount` |
| [`get_cash_receipt_amend`](#get-cash-receipt-amend) | 현금영수증 정정 결과 | `transactionId` |
| [`req_cash_receipt_list`](#req-cash-receipt-list) | 현금영수증 발급내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_cash_receipt_list`](#get-cash-receipt-list) | 현금영수증 발급내역 조회 결과 | `transactionId` |
| [`req_income_by_payer`](#req-income-by-payer) | 일용·간이·용역 소득내역 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_income_by_payer`](#get-income-by-payer) | 일용·간이·용역 소득내역 결과 | `transactionId` |
| [`req_income_data_check`](#req-income-data-check) | 소득자료 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_income_data_check`](#get-income-data-check) | 소득자료 확인 결과 | `transactionId` |
| [`req_withholding_submit_history`](#req-withholding-submit-history) | 지급명세서 제출내역조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_withholding_submit_history`](#get-withholding-submit-history) | 지급명세서 제출내역조회 결과 | `transactionId` |
| [`req_wage_income_statement`](#req-wage-income-statement) | 근로소득지급명세서 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_wage_income_statement`](#get-wage-income-statement) | 근로소득지급명세서 조회 결과 | `transactionId` |
| [`req_tax_payment_history`](#req-tax-payment-history) | 국세 납부·환급·체납조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_tax_payment_history`](#get-tax-payment-history) | 국세 납부·환급·체납조회 결과 | `transactionId` |
| [`req_local_tax_payment`](#req-local-tax-payment) | 지방세 납부·환급조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_local_tax_payment`](#get-local-tax-payment) | 지방세 납부·환급조회 결과 | `transactionId` |
| [`req_police_penalty`](#req-police-penalty) | 기납 과태료·범칙금 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_police_penalty`](#get-police-penalty) | 기납 과태료·범칙금 조회 결과 | `transactionId` |
| [`req_mortgage_loan`](#req-mortgage-loan) | 주택담보대출 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_mortgage_loan`](#get-mortgage-loan) | 주택담보대출 조회 결과 | `transactionId` |
| [`req_housing_refund_balance`](#req-housing-refund-balance) | 주택자금대출 보증료 미환급금 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_housing_refund_balance`](#get-housing-refund-balance) | 주택자금대출 보증료 미환급금 조회 결과 | `transactionId` |
| [`req_housing_pension_balance`](#req-housing-pension-balance) | 주택연금 보증잔액 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_housing_pension_balance`](#get-housing-pension-balance) | 주택연금 보증잔액 조회 결과 | `transactionId` |
| [`req_housing_loan_stage`](#req-housing-loan-stage) | 주택금융 대출진행단계 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_housing_loan_stage`](#get-housing-loan-stage) | 주택금융 대출진행단계 조회 결과 | `transactionId` |
| [`req_mortgage_application`](#req-mortgage-application) | 모기지론 신청결과 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_mortgage_application`](#get-mortgage-application) | 모기지론 신청결과 조회 결과 | `transactionId` |
| [`req_parking_fine_target`](#req-parking-fine-target) | 주정차 과태료 납부 대상 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_parking_fine_target`](#get-parking-fine-target) | 주정차 과태료 납부 대상 확인 결과 | `transactionId` |
| [`req_confirm_verify`](#req-confirm-verify) | 자격 확인서 진위확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `docNo` |
| [`get_confirm_verify`](#get-confirm-verify) | 자격 확인서 진위확인 결과 | `transactionId` |
| [`req_power_bill`](#req-power-bill) | 전기요금 납부내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `customerNo` |
| [`get_power_bill`](#get-power-bill) | 전기요금 납부내역 조회 결과 | `transactionId` |
| [`req_employment_insurance_burden`](#req-employment-insurance-burden) | 고용·산재보험 사업장 부과내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `bizRegNo` |
| [`get_employment_insurance_burden`](#get-employment-insurance-burden) | 고용·산재보험 사업장 부과내역 조회 결과 | `transactionId` |
| [`req_gwangju_water_bill`](#req-gwangju-water-bill) | 광주 상수도요금 전자고지 신청 결과 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `receiptNo` |
| [`get_gwangju_water_bill`](#get-gwangju-water-bill) | 광주 상수도요금 전자고지 신청 결과 조회 결과 | `transactionId` |
| [`req_tech_cert_verify`](#req-tech-cert-verify) | 국가기술자격증 진위확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `certNo` |
| [`get_tech_cert_verify`](#get-tech-cert-verify) | 국가기술자격증 진위확인 결과 | `transactionId` |
| [`req_social_insurance_workplace`](#req-social-insurance-workplace) | 사업장 4대 사회보험료 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `unifiedNo` |
| [`get_social_insurance_workplace`](#get-social-insurance-workplace) | 사업장 4대 사회보험료 조회 결과 | `transactionId` |
| [`req_nhis_premium_status`](#req-nhis-premium-status) | 건강·연금보험료 납부 현황 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nhis_premium_status`](#get-nhis-premium-status) | 건강·연금보험료 납부 현황 조회 결과 | `transactionId` |
| [`req_accident_free_7y`](#req-accident-free-7y) | 7년 무사고 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_accident_free_7y`](#get-accident-free-7y) | 7년 무사고 조회 결과 | `transactionId` |
| [`req_franchise_sales_total`](#req-franchise-sales-total) | 가맹점 매출내역 누계 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `bizNo` |
| [`get_franchise_sales_total`](#get-franchise-sales-total) | 가맹점 매출내역 누계 조회 결과 | `transactionId` |
| [`req_biz_purchase_total`](#req-biz-purchase-total) | 사업자 매입내역 누계 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `bizNo` |
| [`get_biz_purchase_total`](#get-biz-purchase-total) | 사업자 매입내역 누계 조회 결과 | `transactionId` |
| [`req_consumer_usage_total`](#req-consumer-usage-total) | 소비자 사용내역 누계 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_consumer_usage_total`](#get-consumer-usage-total) | 소비자 사용내역 누계 조회 결과 | `transactionId` |
| [`req_standard_pay_history`](#req-standard-pay-history) | 중소기업사업주 기준보수이력 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `workplaceName`, `ownerName`, `ownerRrno` |
| [`get_standard_pay_history`](#get-standard-pay-history) | 중소기업사업주 기준보수이력 조회 결과 | `transactionId` |
| [`req_passport_status`](#req-passport-status) | 여권 발급 상태 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `unityRcptNo` |
| [`get_passport_status`](#get-passport-status) | 여권 발급 상태 조회 결과 | `transactionId` |
| [`req_passport_history`](#req-passport-history) | 여권 발급 이력 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_passport_history`](#get-passport-history) | 여권 발급 이력 조회 결과 | `transactionId` |
| [`req_military_service_cert`](#req-military-service-cert) | 병적증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `sido`, `sigungu` |
| [`get_military_service_cert`](#get-military-service-cert) | 병적증명서 발급 결과 | `transactionId` |
| [`req_vehicle_register_doc`](#req-vehicle-register-doc) | 자동차등록원부 조회 접수 | `carNumber`, `ownerName` |
| [`get_vehicle_register_doc`](#get-vehicle-register-doc) | 자동차등록원부 조회 결과 | `transactionId` |
| [`req_vehicle_owner_verify`](#req-vehicle-owner-verify) | 차량 소유자 확인 접수 | `carNumber`, `ownerName` |
| [`get_vehicle_owner_verify`](#get-vehicle-owner-verify) | 차량 소유자 확인 결과 | `transactionId` |
| [`req_driver_career_cert`](#req-driver-career-cert) | 운전경력증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `licenseNo` |
| [`get_driver_career_cert`](#get-driver-career-cert) | 운전경력증명서 발급 결과 | `transactionId` |
| [`req_local_tax_clearance_cert`](#req-local-tax-clearance-cert) | 지방세 납세증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `address` |
| [`get_local_tax_clearance_cert`](#get-local-tax-clearance-cert) | 지방세 납세증명서 발급 결과 | `transactionId` |
| [`req_immigration_fact_cert`](#req-immigration-fact-cert) | 출입국에 관한 사실증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `period_start`, `period_end` |
| [`get_immigration_fact_cert`](#get-immigration-fact-cert) | 출입국에 관한 사실증명 발급 결과 | `transactionId` |
| [`req_building_register_cho`](#req-building-register-cho) | 건축물대장 초본 발급 접수 | `address`, `ledgerSe` |
| [`get_building_register_cho`](#get-building-register-cho) | 건축물대장 초본 발급 결과 | `transactionId` |
| [`req_land_register`](#req-land-register) | 토지(임야)대장 등본 발급 접수 | `address` |
| [`get_land_register`](#get-land-register) | 토지(임야)대장 등본 발급 결과 | `transactionId` |
| [`req_cadastral_map`](#req-cadastral-map) | 지적도 등본 발급 접수 | — |
| [`get_cadastral_map`](#get-cadastral-map) | 지적도 등본 발급 결과 | `transactionId` |
| [`req_forest_map`](#req-forest-map) | 임야도 등본 발급 접수 | — |
| [`get_forest_map`](#get-forest-map) | 임야도 등본 발급 결과 | `transactionId` |
| [`req_tax_return_pdf`](#req-tax-return-pdf) | 국세 신고서 원본 PDF 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `docs` |
| [`get_tax_return_pdf`](#get-tax-return-pdf) | 국세 신고서 원본 PDF 결과 | `transactionId` |
| [`req_income_amount_cert`](#req-income-amount-cert) | 소득금액증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| [`get_income_amount_cert`](#get-income-amount-cert) | 소득금액증명 발급 결과 | `transactionId` |
| [`req_pension_credit_cert`](#req-pension-credit-cert) | 연금보험료등 소득세액 공제확인서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| [`get_pension_credit_cert`](#get-pension-credit-cert) | 연금보험료등 소득세액 공제확인서 발급 결과 | `transactionId` |
| [`req_business_registration_cert`](#req-business-registration-cert) | 사업자등록증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no` |
| [`get_business_registration_cert`](#get-business-registration-cert) | 사업자등록증명 발급 결과 | `transactionId` |
| [`req_vat_tax_base_cert`](#req-vat-tax-base-cert) | 부가가치세 과세표준증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| [`get_vat_tax_base_cert`](#get-vat-tax-base-cert) | 부가가치세 과세표준증명 발급 결과 | `transactionId` |
| [`req_financial_statement_cert`](#req-financial-statement-cert) | 표준재무제표증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| [`get_financial_statement_cert`](#get-financial-statement-cert) | 표준재무제표증명 발급 결과 | `transactionId` |
| [`req_fact_cert`](#req-fact-cert) | 납부내역증명(납세사실증명) 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| [`get_fact_cert`](#get-fact-cert) | 납부내역증명(납세사실증명) 발급 결과 | `transactionId` |
| [`req_tax_clearance_cert`](#req-tax-clearance-cert) | 납세증명서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| [`get_tax_clearance_cert`](#get-tax-clearance-cert) | 납세증명서 발급 결과 | `transactionId` |
| [`req_closure_cert`](#req-closure-cert) | 폐업사실증명 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no` |
| [`get_closure_cert`](#get-closure-cert) | 폐업사실증명 발급 결과 | `transactionId` |
| [`req_resident_registration`](#req-resident-registration) | 주민등록표등본 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `sido`, `sigungu` |
| [`get_resident_registration`](#get-resident-registration) | 주민등록표등본 발급 결과 | `transactionId` |
| [`req_resident_registration_cho`](#req-resident-registration-cho) | 주민등록표초본 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `sido`, `sigungu` |
| [`get_resident_registration_cho`](#get-resident-registration-cho) | 주민등록표초본 발급 결과 | `transactionId` |
| [`req_business_sales`](#req-business-sales) | 사업자 매출조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_business_sales`](#get-business-sales) | 사업자 매출조회 결과 | `transactionId` |
| [`req_business_purchase`](#req-business-purchase) | 사업자 매입조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_business_purchase`](#get-business-purchase) | 사업자 매입조회 결과 | `transactionId` |
| [`req_etax_sales_list`](#req-etax-sales-list) | 전자세금계산서 매출내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_etax_sales_list`](#get-etax-sales-list) | 전자세금계산서 매출내역 조회 결과 | `transactionId` |
| [`req_etax_purchase_list`](#req-etax-purchase-list) | 전자세금계산서 매입내역 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_etax_purchase_list`](#get-etax-purchase-list) | 전자세금계산서 매입내역 조회 결과 | `transactionId` |
| [`req_etax_sales_summary`](#req-etax-sales-summary) | 전자세금계산서 매출 합계표 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_etax_sales_summary`](#get-etax-sales-summary) | 전자세금계산서 매출 합계표 조회 결과 | `transactionId` |
| [`req_etax_purchase_summary`](#req-etax-purchase-summary) | 전자세금계산서 매입 합계표 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_etax_purchase_summary`](#get-etax-purchase-summary) | 전자세금계산서 매입 합계표 조회 결과 | `transactionId` |
| [`req_etax_stats`](#req-etax-stats) | 전자세금계산서 매입·매출 통계 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_etax_stats`](#get-etax-stats) | 전자세금계산서 매입·매출 통계 조회 결과 | `transactionId` |
| [`req_etax_client_list`](#req-etax-client-list) | 전자세금계산서 거래처 목록 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_etax_client_list`](#get-etax-client-list) | 전자세금계산서 거래처 목록 조회 결과 | `transactionId` |
| [`req_etax_item_list`](#req-etax-item-list) | 전자세금계산서 내품목 목록 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| [`get_etax_item_list`](#get-etax-item-list) | 전자세금계산서 내품목 목록 조회 결과 | `transactionId` |
| [`req_etax_issue`](#req-etax-issue) | 전자세금계산서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo`, `idempotency_key`, `buyerNo`, `buyerName`, `items` |
| [`get_etax_issue`](#get-etax-issue) | 전자세금계산서 발급 결과 | `transactionId` |
| [`req_etax_amend`](#req-etax-amend) | 수정세금계산서 발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo`, `idempotency_key`, `originApprovalNo`, `amendCode`, `buyerNo`, `buyerName`, `items` |
| [`get_etax_amend`](#get-etax-amend) | 수정세금계산서 발급 결과 | `transactionId` |
| [`req_etax_status`](#req-etax-status) | 전자세금계산서 전송 상태 조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `businessNo`, `approval_nos` |
| [`get_etax_status`](#get-etax-status) | 전자세금계산서 전송 상태 조회 결과 | `transactionId` |
| [`req_vehicle_history`](#req-vehicle-history) | 차량 통합이력조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_vehicle_history`](#get-vehicle-history) | 차량 통합이력조회 결과 | `transactionId` |
| [`req_income_bundle`](#req-income-bundle) | 소득 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_income_bundle`](#get-income-bundle) | 소득 통합조회 결과 | `transactionId` |
| [`req_tax_bundle`](#req-tax-bundle) | 국세 신고·납부 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_tax_bundle`](#get-tax-bundle) | 국세 신고·납부 통합조회 결과 | `transactionId` |
| [`req_housing_bundle`](#req-housing-bundle) | 주택금융 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_housing_bundle`](#get-housing-bundle) | 주택금융 통합조회 결과 | `transactionId` |
| [`req_license_bundle`](#req-license-bundle) | 운전·차량 행정 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_license_bundle`](#get-license-bundle) | 운전·차량 행정 통합조회 결과 | `transactionId` |
| [`req_nhis_bundle`](#req-nhis-bundle) | 건강보험 통합조회·발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nhis_bundle`](#get-nhis-bundle) | 건강보험 통합조회·발급 결과 | `transactionId` |
| [`req_family_cert_bundle`](#req-family-cert-bundle) | 가족관계 증명서 통합발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| [`get_family_cert_bundle`](#get-family-cert-bundle) | 가족관계 증명서 통합발급 결과 | `transactionId` |
| [`req_nps_cert_bundle`](#req-nps-cert-bundle) | 국민연금 증명서 통합발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_cert_bundle`](#get-nps-cert-bundle) | 국민연금 증명서 통합발급 결과 | `transactionId` |
| [`req_nps_insolvency_bundle`](#req-nps-insolvency-bundle) | 개인회생 국민연금 증빙 통합발급 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_nps_insolvency_bundle`](#get-nps-insolvency-bundle) | 개인회생 국민연금 증빙 통합발급 결과 | `transactionId` |
| [`req_gov24_bundle`](#req-gov24-bundle) | 민원서류 통합조회 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_gov24_bundle`](#get-gov24-bundle) | 민원서류 통합조회 결과 | `transactionId` |
| [`req_pkg_driver_hiring_check`](#req-pkg-driver-hiring-check) | 운전직 채용 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `licenseNo` |
| [`get_pkg_driver_hiring_check`](#get-pkg-driver-hiring-check) | 운전직 채용 패키지 결과 | `transactionId` |
| [`req_pkg_career_verification`](#req-pkg-career-verification) | 경력 검증 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| [`get_pkg_career_verification`](#get-pkg-career-verification) | 경력 검증 패키지 결과 | `transactionId` |
| [`req_pkg_year_end_tax_check`](#req-pkg-year-end-tax-check) | 연말정산·종소세 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year`, `sido`, `sigungu` |
| [`get_pkg_year_end_tax_check`](#get-pkg-year-end-tax-check) | 연말정산·종소세 패키지 결과 | `transactionId` |
| [`req_pkg_personal_rehabilitation_check`](#req-pkg-personal-rehabilitation-check) | 개인회생·파산 신청 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `year`, `address`, `sido`, `sigungu`, `carNumber`, `ownerName`, `rrn`, `add_info` |
| [`get_pkg_personal_rehabilitation_check`](#get-pkg-personal-rehabilitation-check) | 개인회생·파산 신청 패키지 결과 | `transactionId` |
| [`req_pkg_business_loan_check`](#req-pkg-business-loan-check) | 사업자 대출·정책자금 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year`, `address`, `unifiedNo`, `businessNo` |
| [`get_pkg_business_loan_check`](#get-pkg-business-loan-check) | 사업자 대출·정책자금 패키지 결과 | `transactionId` |
| [`req_pkg_business_closure_check`](#req-pkg-business-closure-check) | 폐업 정리 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year`, `unifiedNo`, `businessNo` |
| [`get_pkg_business_closure_check`](#get-pkg-business-closure-check) | 폐업 정리 패키지 결과 | `transactionId` |
| [`req_pkg_rental_eligibility_check`](#req-pkg-rental-eligibility-check) | 대여 자격 확인 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| [`get_pkg_rental_eligibility_check`](#get-pkg-rental-eligibility-check) | 대여 자격 확인 패키지 결과 | `transactionId` |
| [`req_pkg_traffic_accident_check`](#req-pkg-traffic-accident-check) | 교통사고 처리 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `carNumber`, `ownerName`, `licenseNo` |
| [`get_pkg_traffic_accident_check`](#get-pkg-traffic-accident-check) | 교통사고 처리 패키지 결과 | `transactionId` |
| [`req_pkg_healthcare_check`](#req-pkg-healthcare-check) | 헬스케어 조회 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| [`get_pkg_healthcare_check`](#get-pkg-healthcare-check) | 헬스케어 조회 패키지 결과 | `transactionId` |
| [`req_pkg_vat_filing_check`](#req-pkg-vat-filing-check) | 부가가치세 통합 조회 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| [`get_pkg_vat_filing_check`](#get-pkg-vat-filing-check) | 부가가치세 통합 조회 패키지 결과 | `transactionId` |
| [`req_pkg_franchise_sales_check`](#req-pkg-franchise-sales-check) | 가맹점 매출 정산 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no` |
| [`get_pkg_franchise_sales_check`](#get-pkg-franchise-sales-check) | 가맹점 매출 정산 패키지 결과 | `transactionId` |
| [`req_pkg_counterparty_docs_check`](#req-pkg-counterparty-docs-check) | 거래처 검증 서류 패키지 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| [`get_pkg_counterparty_docs_check`](#get-pkg-counterparty-docs-check) | 거래처 검증 서류 패키지 결과 | `transactionId` |
| [`registry_risk`](#registry-risk) | 등기부등본 위험 분석 | — |
| [`registry_ai_analysis`](#registry-ai-analysis) | 등기부등본 AI 권리분석 | — |
| [`registry_realestate_ai`](#registry-realestate-ai) | 부동산 등기 열람 + AI 권리분석 | — |
| [`iros_monitor_register`](#iros-monitor-register) | 등기 변동 모니터링 등록 | `target_type` |
| [`iros_monitor_status`](#iros-monitor-status) | 등기 변동 모니터링 상태 | `target_id` |
| [`iros_monitor_changed`](#iros-monitor-changed) | 등기 변동 감지 대상 목록 | — |
| [`iros_monitor_list`](#iros-monitor-list) | 등기 변동 모니터링 목록 | — |
| [`req_kb_account_list`](#req-kb-account-list) | 국민은행 계좌목록 인증 요청 | — |
| [`get_kb_account_list`](#get-kb-account-list) | 국민은행 계좌목록 결과 | `transactionId` |
| [`req_kb_transaction_history`](#req-kb-transaction-history) | 국민은행 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_kb_transaction_history`](#get-kb-transaction-history) | 국민은행 계좌 거래내역 결과 | `transactionId` |
| [`req_kb_biz_account_list`](#req-kb-biz-account-list) | 국민은행 기업 계좌목록 인증 요청 | — |
| [`get_kb_biz_account_list`](#get-kb-biz-account-list) | 국민은행 기업 계좌목록 결과 | `transactionId` |
| [`req_kb_biz_transaction_history`](#req-kb-biz-transaction-history) | 국민은행 기업 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_kb_biz_transaction_history`](#get-kb-biz-transaction-history) | 국민은행 기업 계좌 거래내역 결과 | `transactionId` |
| [`req_ibk_account_list`](#req-ibk-account-list) | IBK기업은행 계좌목록 인증 요청 | — |
| [`get_ibk_account_list`](#get-ibk-account-list) | IBK기업은행 계좌목록 결과 | `transactionId` |
| [`req_ibk_transaction_history`](#req-ibk-transaction-history) | IBK기업은행 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_ibk_transaction_history`](#get-ibk-transaction-history) | IBK기업은행 계좌 거래내역 결과 | `transactionId` |
| [`req_ibk_biz_account_list`](#req-ibk-biz-account-list) | IBK기업은행 기업 계좌목록 인증 요청 | — |
| [`get_ibk_biz_account_list`](#get-ibk-biz-account-list) | IBK기업은행 기업 계좌목록 결과 | `transactionId` |
| [`req_ibk_biz_transaction_history`](#req-ibk-biz-transaction-history) | IBK기업은행 기업 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_ibk_biz_transaction_history`](#get-ibk-biz-transaction-history) | IBK기업은행 기업 계좌 거래내역 결과 | `transactionId` |
| [`req_hana_account_list`](#req-hana-account-list) | 하나은행 계좌목록 인증 요청 | — |
| [`get_hana_account_list`](#get-hana-account-list) | 하나은행 계좌목록 결과 | `transactionId` |
| [`req_hana_transaction_history`](#req-hana-transaction-history) | 하나은행 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_hana_transaction_history`](#get-hana-transaction-history) | 하나은행 계좌 거래내역 결과 | `transactionId` |
| [`req_hana_biz_account_list`](#req-hana-biz-account-list) | 하나은행 기업 계좌목록 인증 요청 | — |
| [`get_hana_biz_account_list`](#get-hana-biz-account-list) | 하나은행 기업 계좌목록 결과 | `transactionId` |
| [`req_hana_biz_transaction_history`](#req-hana-biz-transaction-history) | 하나은행 기업 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_hana_biz_transaction_history`](#get-hana-biz-transaction-history) | 하나은행 기업 계좌 거래내역 결과 | `transactionId` |
| [`req_nh_account_list`](#req-nh-account-list) | NH농협은행 계좌목록 인증 요청 | — |
| [`get_nh_account_list`](#get-nh-account-list) | NH농협은행 계좌목록 결과 | `transactionId` |
| [`req_nh_transaction_history`](#req-nh-transaction-history) | NH농협은행 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_nh_transaction_history`](#get-nh-transaction-history) | NH농협은행 계좌 거래내역 결과 | `transactionId` |
| [`req_kb_account_detail`](#req-kb-account-detail) | KB국민은행 계좌 상세정보 인증 요청 | `accountNumber` |
| [`get_kb_account_detail`](#get-kb-account-detail) | KB국민은행 계좌 상세정보 결과 | `transactionId` |
| [`req_kb_biz_account_detail`](#req-kb-biz-account-detail) | KB국민은행 기업 계좌 상세정보 인증 요청 | `accountNumber` |
| [`get_kb_biz_account_detail`](#get-kb-biz-account-detail) | KB국민은행 기업 계좌 상세정보 결과 | `transactionId` |
| [`req_ibk_account_detail`](#req-ibk-account-detail) | IBK기업은행 계좌 상세내역 인증 요청 | `accountNumber` |
| [`get_ibk_account_detail`](#get-ibk-account-detail) | IBK기업은행 계좌 상세내역 결과 | `transactionId` |
| [`req_ibk_biz_account_detail`](#req-ibk-biz-account-detail) | IBK기업은행 기업 계좌 상세내역 인증 요청 | `accountNumber` |
| [`get_ibk_biz_account_detail`](#get-ibk-biz-account-detail) | IBK기업은행 기업 계좌 상세내역 결과 | `transactionId` |
| [`req_hana_account_detail`](#req-hana-account-detail) | 하나은행 계좌 상세정보 인증 요청 | `accountNumber` |
| [`get_hana_account_detail`](#get-hana-account-detail) | 하나은행 계좌 상세정보 결과 | `transactionId` |
| [`req_hana_biz_account_detail`](#req-hana-biz-account-detail) | 하나은행 기업 계좌 상세정보 인증 요청 | `accountNumber` |
| [`get_hana_biz_account_detail`](#get-hana-biz-account-detail) | 하나은행 기업 계좌 상세정보 결과 | `transactionId` |
| [`req_nh_account_detail`](#req-nh-account-detail) | NH농협은행 계좌 상세정보 인증 요청 | `accountNumber` |
| [`get_nh_account_detail`](#get-nh-account-detail) | NH농협은행 계좌 상세정보 결과 | `transactionId` |
| [`req_kb_transfer_limit`](#req-kb-transfer-limit) | KB국민은행 이체한도 인증 요청 | — |
| [`get_kb_transfer_limit`](#get-kb-transfer-limit) | KB국민은행 이체한도 결과 | `transactionId` |
| [`req_kb_biz_transfer_limit`](#req-kb-biz-transfer-limit) | KB국민은행 기업 이체한도 인증 요청 | — |
| [`get_kb_biz_transfer_limit`](#get-kb-biz-transfer-limit) | KB국민은행 기업 이체한도 결과 | `transactionId` |
| [`req_ibk_transfer_limit`](#req-ibk-transfer-limit) | IBK기업은행 이체한도 인증 요청 | — |
| [`get_ibk_transfer_limit`](#get-ibk-transfer-limit) | IBK기업은행 이체한도 결과 | `transactionId` |
| [`req_ibk_biz_transfer_limit`](#req-ibk-biz-transfer-limit) | IBK기업은행 기업 이체한도 인증 요청 | — |
| [`get_ibk_biz_transfer_limit`](#get-ibk-biz-transfer-limit) | IBK기업은행 기업 이체한도 결과 | `transactionId` |
| [`req_hana_transfer_limit`](#req-hana-transfer-limit) | 하나은행 출금가능금액·이체한도 인증 요청 | — |
| [`get_hana_transfer_limit`](#get-hana-transfer-limit) | 하나은행 출금가능금액·이체한도 결과 | `transactionId` |
| [`req_hana_biz_transfer_limit`](#req-hana-biz-transfer-limit) | 하나은행 기업 출금가능금액·이체한도 인증 요청 | — |
| [`get_hana_biz_transfer_limit`](#get-hana-biz-transfer-limit) | 하나은행 기업 출금가능금액·이체한도 결과 | `transactionId` |
| [`req_nh_transfer_limit`](#req-nh-transfer-limit) | NH농협은행 이체한도 인증 요청 | — |
| [`get_nh_transfer_limit`](#get-nh-transfer-limit) | NH농협은행 이체한도 결과 | `transactionId` |
| [`req_kb_passbook_copy`](#req-kb-passbook-copy) | KB국민은행 통장사본 인증 요청 | `accountNumber` |
| [`get_kb_passbook_copy`](#get-kb-passbook-copy) | KB국민은행 통장사본 결과 | `transactionId` |
| [`req_kb_biz_passbook_copy`](#req-kb-biz-passbook-copy) | KB국민은행 기업 통장사본 인증 요청 | `accountNumber` |
| [`get_kb_biz_passbook_copy`](#get-kb-biz-passbook-copy) | KB국민은행 기업 통장사본 결과 | `transactionId` |
| [`req_ibk_passbook_copy`](#req-ibk-passbook-copy) | IBK기업은행 통장사본 인증 요청 | `accountNumber` |
| [`get_ibk_passbook_copy`](#get-ibk-passbook-copy) | IBK기업은행 통장사본 결과 | `transactionId` |
| [`req_ibk_biz_passbook_copy`](#req-ibk-biz-passbook-copy) | IBK기업은행 기업 통장사본 인증 요청 | `accountNumber` |
| [`get_ibk_biz_passbook_copy`](#get-ibk-biz-passbook-copy) | IBK기업은행 기업 통장사본 결과 | `transactionId` |
| [`req_hana_passbook_copy`](#req-hana-passbook-copy) | 하나은행 통장사본 인증 요청 | `accountNumber` |
| [`get_hana_passbook_copy`](#get-hana-passbook-copy) | 하나은행 통장사본 결과 | `transactionId` |
| [`req_hana_biz_passbook_copy`](#req-hana-biz-passbook-copy) | 하나은행 기업 통장사본 인증 요청 | `accountNumber` |
| [`get_hana_biz_passbook_copy`](#get-hana-biz-passbook-copy) | 하나은행 기업 통장사본 결과 | `transactionId` |
| [`req_nh_passbook_copy`](#req-nh-passbook-copy) | NH농협은행 통장사본 인증 요청 | `accountNumber` |
| [`get_nh_passbook_copy`](#get-nh-passbook-copy) | NH농협은행 통장사본 결과 | `transactionId` |
| [`req_kb_bank_bundle`](#req-kb-bank-bundle) | KB국민은행 계좌·거래내역 통합 인증 요청 | — |
| [`get_kb_bank_bundle`](#get-kb-bank-bundle) | KB국민은행 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_kb_biz_bank_bundle`](#req-kb-biz-bank-bundle) | KB국민은행 기업 계좌·거래내역 통합 인증 요청 | — |
| [`get_kb_biz_bank_bundle`](#get-kb-biz-bank-bundle) | KB국민은행 기업 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_ibk_bank_bundle`](#req-ibk-bank-bundle) | IBK기업은행 계좌·거래내역 통합 인증 요청 | — |
| [`get_ibk_bank_bundle`](#get-ibk-bank-bundle) | IBK기업은행 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_ibk_biz_bank_bundle`](#req-ibk-biz-bank-bundle) | IBK기업은행 기업 계좌·거래내역 통합 인증 요청 | — |
| [`get_ibk_biz_bank_bundle`](#get-ibk-biz-bank-bundle) | IBK기업은행 기업 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_hana_bank_bundle`](#req-hana-bank-bundle) | 하나은행 계좌·거래내역 통합 인증 요청 | — |
| [`get_hana_bank_bundle`](#get-hana-bank-bundle) | 하나은행 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_hana_biz_bank_bundle`](#req-hana-biz-bank-bundle) | 하나은행 기업 계좌·거래내역 통합 인증 요청 | — |
| [`get_hana_biz_bank_bundle`](#get-hana-biz-bank-bundle) | 하나은행 기업 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_shinhan_biz_account_list`](#req-shinhan-biz-account-list) | 신한은행 기업 계좌목록 인증 요청 | — |
| [`get_shinhan_biz_account_list`](#get-shinhan-biz-account-list) | 신한은행 기업 계좌목록 결과 | `transactionId` |
| [`req_shinhan_biz_transaction_history`](#req-shinhan-biz-transaction-history) | 신한은행 기업 계좌 거래내역 인증 요청 | `accountNumber` |
| [`get_shinhan_biz_transaction_history`](#get-shinhan-biz-transaction-history) | 신한은행 기업 계좌 거래내역 결과 | `transactionId` |
| [`req_shinhan_biz_account_detail`](#req-shinhan-biz-account-detail) | 신한은행 기업 계좌 상세내역 인증 요청 | `accountNumber` |
| [`get_shinhan_biz_account_detail`](#get-shinhan-biz-account-detail) | 신한은행 기업 계좌 상세내역 결과 | `transactionId` |
| [`req_shinhan_biz_passbook_copy`](#req-shinhan-biz-passbook-copy) | 신한은행 기업 통장사본 인증 요청 | `accountNumber` |
| [`get_shinhan_biz_passbook_copy`](#get-shinhan-biz-passbook-copy) | 신한은행 기업 통장사본 결과 | `transactionId` |
| [`req_shinhan_biz_bank_bundle`](#req-shinhan-biz-bank-bundle) | 신한은행 기업 계좌·거래내역 통합 인증 요청 | — |
| [`get_shinhan_biz_bank_bundle`](#get-shinhan-biz-bank-bundle) | 신한은행 기업 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_nh_bank_bundle`](#req-nh-bank-bundle) | NH농협은행 계좌·거래내역 통합 인증 요청 | — |
| [`get_nh_bank_bundle`](#get-nh-bank-bundle) | NH농협은행 계좌·거래내역 통합 결과 | `transactionId` |
| [`req_shinhan_biz_transfer_limit`](#req-shinhan-biz-transfer-limit) | 신한은행 기업 이체한도 조회 인증 요청 | — |
| [`get_shinhan_biz_transfer_limit`](#get-shinhan-biz-transfer-limit) | 신한은행 기업 이체한도 조회 결과 | `transactionId` |
| [`req_woori_biz_transfer_limit`](#req-woori-biz-transfer-limit) | 우리은행 기업 이체한도 조회 인증 요청 | — |
| [`get_woori_biz_transfer_limit`](#get-woori-biz-transfer-limit) | 우리은행 기업 이체한도 조회 결과 | `transactionId` |
| [`req_nh_biz_transfer_limit`](#req-nh-biz-transfer-limit) | NH농협은행 기업 이체한도 조회 인증 요청 | — |
| [`get_nh_biz_transfer_limit`](#get-nh-biz-transfer-limit) | NH농협은행 기업 이체한도 조회 결과 | `transactionId` |
| [`req_bccard_biz_card_limit`](#req-bccard-biz-card-limit) | BC카드 법인카드 한도조회 인증 요청 | — |
| [`get_bccard_biz_card_limit`](#get-bccard-biz-card-limit) | BC카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_shinhancard_biz_card_limit`](#req-shinhancard-biz-card-limit) | 신한카드 법인카드 한도조회 인증 요청 | — |
| [`get_shinhancard_biz_card_limit`](#get-shinhancard-biz-card-limit) | 신한카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_hanacard_biz_card_limit`](#req-hanacard-biz-card-limit) | 하나카드 법인카드 한도조회 인증 요청 | — |
| [`get_hanacard_biz_card_limit`](#get-hanacard-biz-card-limit) | 하나카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_hana_biz_card_limit`](#req-hana-biz-card-limit) | 하나은행 기업 법인카드 한도조회 인증 요청 | — |
| [`get_hana_biz_card_limit`](#get-hana-biz-card-limit) | 하나은행 기업 법인카드 한도조회 결과 | `transactionId` |
| [`req_woori_biz_card_limit`](#req-woori-biz-card-limit) | 우리은행 기업 법인카드 한도조회 인증 요청 | — |
| [`get_woori_biz_card_limit`](#get-woori-biz-card-limit) | 우리은행 기업 법인카드 한도조회 결과 | `transactionId` |
| [`req_shinhan_biz_card_limit`](#req-shinhan-biz-card-limit) | 신한은행 기업 법인카드 한도조회 인증 요청 | — |
| [`get_shinhan_biz_card_limit`](#get-shinhan-biz-card-limit) | 신한은행 기업 법인카드 한도조회 결과 | `transactionId` |
| [`req_lottecard_biz_card_list`](#req-lottecard-biz-card-list) | 롯데카드 법인카드 목록조회 인증 요청 | — |
| [`get_lottecard_biz_card_list`](#get-lottecard-biz-card-list) | 롯데카드 법인카드 목록조회 결과 | `transactionId` |
| [`req_lottecard_biz_transaction_history`](#req-lottecard-biz-transaction-history) | 롯데카드 법인카드 이용내역조회 인증 요청 | — |
| [`get_lottecard_biz_transaction_history`](#get-lottecard-biz-transaction-history) | 롯데카드 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_lottecard_biz_card_limit`](#req-lottecard-biz-card-limit) | 롯데카드 법인카드 한도조회 인증 요청 | — |
| [`get_lottecard_biz_card_limit`](#get-lottecard-biz-card-limit) | 롯데카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_samsungcard_biz_card_list`](#req-samsungcard-biz-card-list) | 삼성카드 법인카드 목록조회 인증 요청 | — |
| [`get_samsungcard_biz_card_list`](#get-samsungcard-biz-card-list) | 삼성카드 법인카드 목록조회 결과 | `transactionId` |
| [`req_samsungcard_biz_transaction_history`](#req-samsungcard-biz-transaction-history) | 삼성카드 법인카드 이용내역조회 인증 요청 | — |
| [`get_samsungcard_biz_transaction_history`](#get-samsungcard-biz-transaction-history) | 삼성카드 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_samsungcard_biz_card_limit`](#req-samsungcard-biz-card-limit) | 삼성카드 법인카드 한도조회 인증 요청 | — |
| [`get_samsungcard_biz_card_limit`](#get-samsungcard-biz-card-limit) | 삼성카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_wooricard_biz_card_list`](#req-wooricard-biz-card-list) | 우리카드 법인카드 목록조회 인증 요청 | — |
| [`get_wooricard_biz_card_list`](#get-wooricard-biz-card-list) | 우리카드 법인카드 목록조회 결과 | `transactionId` |
| [`req_wooricard_biz_transaction_history`](#req-wooricard-biz-transaction-history) | 우리카드 법인카드 이용내역조회 인증 요청 | — |
| [`get_wooricard_biz_transaction_history`](#get-wooricard-biz-transaction-history) | 우리카드 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_wooricard_biz_card_limit`](#req-wooricard-biz-card-limit) | 우리카드 법인카드 한도조회 인증 요청 | — |
| [`get_wooricard_biz_card_limit`](#get-wooricard-biz-card-limit) | 우리카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_nhcard_biz_card_list`](#req-nhcard-biz-card-list) | NH농협카드 법인카드 목록조회 인증 요청 | — |
| [`get_nhcard_biz_card_list`](#get-nhcard-biz-card-list) | NH농협카드 법인카드 목록조회 결과 | `transactionId` |
| [`req_nhcard_biz_transaction_history`](#req-nhcard-biz-transaction-history) | NH농협카드 법인카드 이용내역조회 인증 요청 | — |
| [`get_nhcard_biz_transaction_history`](#get-nhcard-biz-transaction-history) | NH농협카드 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_nhcard_biz_card_limit`](#req-nhcard-biz-card-limit) | NH농협카드 법인카드 한도조회 인증 요청 | — |
| [`get_nhcard_biz_card_limit`](#get-nhcard-biz-card-limit) | NH농협카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_hyundaicard_biz_card_list`](#req-hyundaicard-biz-card-list) | 현대카드 법인카드 목록조회 인증 요청 | — |
| [`get_hyundaicard_biz_card_list`](#get-hyundaicard-biz-card-list) | 현대카드 법인카드 목록조회 결과 | `transactionId` |
| [`req_hyundaicard_biz_transaction_history`](#req-hyundaicard-biz-transaction-history) | 현대카드 법인카드 이용내역조회 인증 요청 | — |
| [`get_hyundaicard_biz_transaction_history`](#get-hyundaicard-biz-transaction-history) | 현대카드 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_hyundaicard_biz_card_limit`](#req-hyundaicard-biz-card-limit) | 현대카드 법인카드 한도조회 인증 요청 | — |
| [`get_hyundaicard_biz_card_limit`](#get-hyundaicard-biz-card-limit) | 현대카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_woori_biz_account_list`](#req-woori-biz-account-list) | 우리은행 기업 계좌목록 조회 인증 요청 | — |
| [`get_woori_biz_account_list`](#get-woori-biz-account-list) | 우리은행 기업 계좌목록 조회 결과 | `transactionId` |
| [`req_woori_biz_transaction_history`](#req-woori-biz-transaction-history) | 우리은행 기업 계좌 거래내역 조회 인증 요청 | `accountNumber` |
| [`get_woori_biz_transaction_history`](#get-woori-biz-transaction-history) | 우리은행 기업 계좌 거래내역 조회 결과 | `transactionId` |
| [`req_woori_biz_account_detail`](#req-woori-biz-account-detail) | 우리은행 기업 계좌상세 조회 인증 요청 | `accountNumber` |
| [`get_woori_biz_account_detail`](#get-woori-biz-account-detail) | 우리은행 기업 계좌상세 조회 결과 | `transactionId` |
| [`req_nh_biz_account_list`](#req-nh-biz-account-list) | NH농협은행 기업 계좌목록 조회 인증 요청 | — |
| [`get_nh_biz_account_list`](#get-nh-biz-account-list) | NH농협은행 기업 계좌목록 조회 결과 | `transactionId` |
| [`req_nh_biz_transaction_history`](#req-nh-biz-transaction-history) | NH농협은행 기업 계좌 거래내역 조회 인증 요청 | `accountNumber` |
| [`get_nh_biz_transaction_history`](#get-nh-biz-transaction-history) | NH농협은행 기업 계좌 거래내역 조회 결과 | `transactionId` |
| [`req_kbcard_biz_card_list`](#req-kbcard-biz-card-list) | KB국민카드 법인카드 목록조회 인증 요청 | — |
| [`get_kbcard_biz_card_list`](#get-kbcard-biz-card-list) | KB국민카드 법인카드 목록조회 결과 | `transactionId` |
| [`req_kbcard_biz_card_limit`](#req-kbcard-biz-card-limit) | KB국민카드 법인카드 한도조회 인증 요청 | — |
| [`get_kbcard_biz_card_limit`](#get-kbcard-biz-card-limit) | KB국민카드 법인카드 한도조회 결과 | `transactionId` |
| [`req_kbcard_biz_card_detail`](#req-kbcard-biz-card-detail) | KB국민카드 법인카드 카드상세조회 인증 요청 | — |
| [`get_kbcard_biz_card_detail`](#get-kbcard-biz-card-detail) | KB국민카드 법인카드 카드상세조회 결과 | `transactionId` |
| [`req_kbcard_biz_transaction_history`](#req-kbcard-biz-transaction-history) | KB국민카드 법인카드 이용내역조회 인증 요청 | — |
| [`get_kbcard_biz_transaction_history`](#get-kbcard-biz-transaction-history) | KB국민카드 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_kbcard_biz_transaction_detail`](#req-kbcard-biz-transaction-detail) | KB국민카드 법인카드 이용내역상세조회 인증 요청 | `merchantNo` |
| [`get_kbcard_biz_transaction_detail`](#get-kbcard-biz-transaction-detail) | KB국민카드 법인카드 이용내역상세조회 결과 | `transactionId` |
| [`req_kbcard_biz_statement`](#req-kbcard-biz-statement) | KB국민카드 법인카드 이용대금명세서조회 인증 요청 | — |
| [`get_kbcard_biz_statement`](#get-kbcard-biz-statement) | KB국민카드 법인카드 이용대금명세서조회 결과 | `transactionId` |
| [`req_kbcard_biz_next_payment`](#req-kbcard-biz-next-payment) | KB국민카드 법인카드 결제예정내역조회 인증 요청 | — |
| [`get_kbcard_biz_next_payment`](#get-kbcard-biz-next-payment) | KB국민카드 법인카드 결제예정내역조회 결과 | `transactionId` |
| [`req_kbcard_biz_overdue`](#req-kbcard-biz-overdue) | KB국민카드 법인카드 연체현황조회 인증 요청 | — |
| [`get_kbcard_biz_overdue`](#get-kbcard-biz-overdue) | KB국민카드 법인카드 연체현황조회 결과 | `transactionId` |
| [`req_kbcard_biz_monthly_usage`](#req-kbcard-biz-monthly-usage) | KB국민카드 법인카드 월별사용액조회 인증 요청 | `cardNumber` |
| [`get_kbcard_biz_monthly_usage`](#get-kbcard-biz-monthly-usage) | KB국민카드 법인카드 월별사용액조회 결과 | `transactionId` |
| [`req_kbcard_biz_slip_history`](#req-kbcard-biz-slip-history) | KB국민카드 법인카드 매입전표조회 인증 요청 | `cardNumber` |
| [`get_kbcard_biz_slip_history`](#get-kbcard-biz-slip-history) | KB국민카드 법인카드 매입전표조회 결과 | `transactionId` |
| [`req_hana_biz_card_list`](#req-hana-biz-card-list) | 하나은행 기업 법인카드 목록·결제예정 조회 인증 요청 | — |
| [`get_hana_biz_card_list`](#get-hana-biz-card-list) | 하나은행 기업 법인카드 목록·결제예정 조회 결과 | `transactionId` |
| [`req_hana_biz_card_transaction_history`](#req-hana-biz-card-transaction-history) | 하나은행 기업 법인카드 승인내역조회 인증 요청 | — |
| [`get_hana_biz_card_transaction_history`](#get-hana-biz-card-transaction-history) | 하나은행 기업 법인카드 승인내역조회 결과 | `transactionId` |
| [`req_hanacard_biz_card_list`](#req-hanacard-biz-card-list) | 하나카드 법인카드 목록조회 인증 요청 | — |
| [`get_hanacard_biz_card_list`](#get-hanacard-biz-card-list) | 하나카드 법인카드 목록조회 결과 | `transactionId` |
| [`req_hanacard_biz_transaction_history`](#req-hanacard-biz-transaction-history) | 하나카드 법인카드 이용내역조회 인증 요청 | — |
| [`get_hanacard_biz_transaction_history`](#get-hanacard-biz-transaction-history) | 하나카드 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_shinhan_biz_card_list`](#req-shinhan-biz-card-list) | 신한은행 기업 법인카드 목록조회 인증 요청 | — |
| [`get_shinhan_biz_card_list`](#get-shinhan-biz-card-list) | 신한은행 기업 법인카드 목록조회 결과 | `transactionId` |
| [`req_shinhan_biz_card_transaction_history`](#req-shinhan-biz-card-transaction-history) | 신한은행 기업 법인카드 이용내역조회 인증 요청 | — |
| [`get_shinhan_biz_card_transaction_history`](#get-shinhan-biz-card-transaction-history) | 신한은행 기업 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_woori_biz_card_list`](#req-woori-biz-card-list) | 우리은행 기업 법인카드 목록조회 인증 요청 | — |
| [`get_woori_biz_card_list`](#get-woori-biz-card-list) | 우리은행 기업 법인카드 목록조회 결과 | `transactionId` |
| [`req_ibk_biz_card_list`](#req-ibk-biz-card-list) | IBK기업은행 법인카드 목록조회 인증 요청 | — |
| [`get_ibk_biz_card_list`](#get-ibk-biz-card-list) | IBK기업은행 법인카드 목록조회 결과 | `transactionId` |
| [`req_ibk_biz_card_limit`](#req-ibk-biz-card-limit) | IBK기업은행 법인카드 한도조회 인증 요청 | — |
| [`get_ibk_biz_card_limit`](#get-ibk-biz-card-limit) | IBK기업은행 법인카드 한도조회 결과 | `transactionId` |
| [`req_ibk_biz_card_transaction_history`](#req-ibk-biz-card-transaction-history) | IBK기업은행 법인카드 이용내역조회 인증 요청 | `cardNumber` |
| [`get_ibk_biz_card_transaction_history`](#get-ibk-biz-card-transaction-history) | IBK기업은행 법인카드 이용내역조회 결과 | `transactionId` |
| [`req_ibk_biz_card_transaction_detail`](#req-ibk-biz-card-transaction-detail) | IBK기업은행 법인카드 이용내역상세조회 인증 요청 | `cardNumber`, `approvalNo` |
| [`get_ibk_biz_card_transaction_detail`](#get-ibk-biz-card-transaction-detail) | IBK기업은행 법인카드 이용내역상세조회 결과 | `transactionId` |
| [`req_ibk_biz_monthly_usage`](#req-ibk-biz-monthly-usage) | IBK기업은행 법인카드 월별 결제금액조회 인증 요청 | `cardNumber` |
| [`get_ibk_biz_monthly_usage`](#get-ibk-biz-monthly-usage) | IBK기업은행 법인카드 월별 결제금액조회 결과 | `transactionId` |
| [`req_ibk_biz_next_payment`](#req-ibk-biz-next-payment) | IBK기업은행 법인카드 이번 결제예정금액조회 인증 요청 | — |
| [`get_ibk_biz_next_payment`](#get-ibk-biz-next-payment) | IBK기업은행 법인카드 이번 결제예정금액조회 결과 | `transactionId` |
| [`req_ibk_biz_statement`](#req-ibk-biz-statement) | IBK기업은행 법인카드 이용대금명세서조회 인증 요청 | — |
| [`get_ibk_biz_statement`](#get-ibk-biz-statement) | IBK기업은행 법인카드 이용대금명세서조회 결과 | `transactionId` |
| [`req_ibk_biz_overdue`](#req-ibk-biz-overdue) | IBK기업은행 법인카드 연체현황조회 인증 요청 | — |
| [`get_ibk_biz_overdue`](#get-ibk-biz-overdue) | IBK기업은행 법인카드 연체현황조회 결과 | `transactionId` |
| [`req_ibk_biz_slip_history`](#req-ibk-biz-slip-history) | IBK기업은행 법인카드 매출표매입내역조회 인증 요청 | `cardNumber` |
| [`get_ibk_biz_slip_history`](#get-ibk-biz-slip-history) | IBK기업은행 법인카드 매출표매입내역조회 결과 | `transactionId` |
| [`req_ibk_biz_transit_history`](#req-ibk-biz-transit-history) | IBK기업은행 법인카드 교통·하이패스 이용내역조회 인증 요청 | `cardNumber` |
| [`get_ibk_biz_transit_history`](#get-ibk-biz-transit-history) | IBK기업은행 법인카드 교통·하이패스 이용내역조회 결과 | `transactionId` |
| `vehicle_parts` | 차량 적용부품 조회 | `model` |
| `vehicle_part` | 부품 품번 조회 | `partNo` |
| `vehicle_part_fit` | 차량 부품 적용성 확인 | `partNo`, `model` |
| `dart_financial_trend` | 재무 추이 분석 | — |
| `dart_ownership` | 주주·임원·자사주 현황 | — |
| `dart_company_report` | 기업 종합 리포트 | — |
| `public_price` | 공시가격 추이 분석 | `pnu`, `stdrYear` |
| `court_auction_address` | 법원 경매 주소 역조회 | `address` |
| `court_auction_estimate` | 법원 경매 예상 낙찰가 | — |
| `court_auction_stats` | 법원 경매 지역·용도 통계 | — |
| `court_auction_market` | 법원 경매 시세 비교 | — |
| `court_auction_rights` | 법원 경매 권리관계 요약 | `court`, `case_no` |
| `court_auction_report` | 법원 경매 종합 보고서 | — |
| `geocode` | 주소·필지 입지 분석 | — |
| `req_nhis_premium_arrears_check` | 건강·연금보험료 체납 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nhis_premium_arrears_check` | 건강·연금보험료 체납 확인 결과 | `transactionId` |
| `req_vehicle_status_check` | 차량 말소·검사유효 여부 확인 접수 | `carNumber`, `ownerName` |
| `get_vehicle_status_check` | 차량 말소·검사유효 여부 확인 결과 | `transactionId` |
| `req_vehicle_commercial_check` | 차량 영업용 여부 확인 접수 | `carNumber`, `ownerName` |
| `get_vehicle_commercial_check` | 차량 영업용 여부 확인 결과 | `transactionId` |
| `req_vehicle_vin_match` | 차량 차대번호 일치 확인 접수 | `carNumber`, `ownerName`, `vin` |
| `get_vehicle_vin_match` | 차량 차대번호 일치 확인 결과 | `transactionId` |
| `req_vehicle_inspection_due` | 차량 정기검사 만료 확인 접수 | `carNumber`, `ownerName` |
| `get_vehicle_inspection_due` | 차량 정기검사 만료 확인 결과 | `transactionId` |
| `req_vehicle_lien_check` | 차량 압류·저당 여부 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_lien_check` | 차량 압류·저당 여부 확인 결과 | `transactionId` |
| `req_vehicle_tax_check` | 자동차세 체납 여부 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_tax_check` | 자동차세 체납 여부 확인 결과 | `transactionId` |
| `req_vehicle_insurance_check` | 의무보험 가입 여부 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_insurance_check` | 의무보험 가입 여부 확인 결과 | `transactionId` |
| `req_vehicle_tuning_check` | 튜닝 이력 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_tuning_check` | 튜닝 이력 확인 결과 | `transactionId` |
| `req_vehicle_total_loss_check` | 전손 처리 이력 확인 인증 요청 | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_total_loss_check` | 전손 처리 이력 확인 결과 | `transactionId` |
| `req_local_tax_arrears_check` | 지방세 체납 확인 접수 | `address` |
| `get_local_tax_arrears_check` | 지방세 체납 확인 결과 | `transactionId` |
| `req_landlord_tax_arrears_check` | 임대인 국세 체납 확인 접수 | `business_no`, `year` |
| `get_landlord_tax_arrears_check` | 임대인 국세 체납 확인 결과 | `transactionId` |
| `req_building_owner_match` | 건축물 소유자 일치 확인 접수 | `address`, `ledgerSe`, `owner_name` |
| `get_building_owner_match` | 건축물 소유자 일치 확인 결과 | `transactionId` |
| `kras_report_jobs_create` | 부동산종합보고서 접수 | `bjd_code`, `bonbun` |
| `kras_report_jobs_status` | 부동산종합보고서 결과 조회 | `job_id` |
| `kras_report_jobs_pdf` | 부동산종합보고서 PDF 다운로드 | `job_id` |
| `registry_case_status` | 등기신청사건 처리현황 | `target_type` |
| `sanctions_screening` | 제재명단 조회(AML 스크리닝) | `name` |
| `court_auction_rights_ai_request` | 경매 물건 권리분석 요청(등기 직접 입력) | `court`, `case_no`, `item_no` |
| `court_auction_rights_ai_result` | 경매 물건 권리분석 결과(등기 직접 입력) | `job_id` |
| `court_auction_total_ai_request` | 경매 물건 토탈 권리분석 요청(등기 발급 포함) | `court`, `case_no`, `item_no` |
| `court_auction_total_ai_result` | 경매 물건 토탈 권리분석 결과(등기 발급 포함) | `job_id` |
| `biz_search` | 사업자 통합 검색 | — |
| `biz_search_marketing` | 마케팅 채널 사업자 검색 | — |
| `biz_search_mobile` | 휴대폰 번호 보유 사업자 검색 | — |
| `biz_search_email` | 이메일 보유 사업자 검색 | — |
| `biz_search_seller` | 온라인 셀러·쇼핑몰 사업자 검색 | — |
| `biz_search_fresh` | 신설 사업자·법인 검색 | — |
| `biz_search_closed` | 휴·폐업 변동 사업자 검색 | — |
| `biz_search_food` | 외식·요식업 사업자 검색 | — |
| `biz_search_cafe` | 카페·디저트 사업자 검색 | — |
| `biz_search_medical` | 병원·약국·의료기관 검색 | — |
| `biz_search_beauty` | 뷰티·미용·헬스 사업자 검색 | — |
| `biz_search_academy` | 교육·학원·교습소 검색 | — |
| `biz_search_factory` | 전국 등록공장·제조업 검색 | — |
| `biz_search_it` | IT·소프트웨어·스타트업 검색 | — |
| `biz_search_construction` | 건설·건축·인테리어 사업자 검색 | — |
| `biz_search_realty` | 부동산·공인중개사 검색 | — |
| `biz_search_region` | 지역별 사업자 검색 | — |
| `biz_search_nearby` | 위치 반경 기반 사업자 검색 | — |
| `biz_search_scale` | 근로자수·기업 규모별 검색 | — |
| `biz_search_finance` | 기업 재무·상장사 검색 | — |
| `biz_search_venture` | 벤처기업·투자유치 기업 검색 | — |
| `biz_search_procurement` | 공공 입찰 참여 기업 검색 | — |
| `biz_search_stats` | 사업자 통계·시장 분석 | — |
| `biz_package_lead` | B2B 영업 리드 패키지 | — |
| `biz_package_company` | 기업 종합 분석 패키지 | — |
| `biz_package_region` | 상권·지역 분석 패키지 | — |
| `court_auction_photos` | 법원 경매 물건 사진 | `court`, `case_no` |
| `court_auction_docs` | 법원 경매 문서 | `court`, `case_no` |
| `court_auction_appraisal` | 법원 경매 감정평가서 | `court`, `case_no` |
| `court_auction_appraisal_status` | 법원 경매 감정평가서 작업 상태 | `job_id` |
| `court_auction_docs_status` | 법원 경매 문서 작업 상태 | `job_id` |
| `court_auction_jobs_status` | 법원 경매 사진 작업 상태 | `job_id` |
| `geo_intel_population` | 행정동 인구 통계 | `admCd` |
| `geo_intel_household` | 행정동 가구 통계 | `admCd` |
| `geo_intel_company` | 행정동 사업체 통계 | `admCd` |
| `geo_intel_boundary` | 행정동 경계 GeoJSON | `admCd` |
| `geo_intel_transcoord` | 좌표계 변환 (WGS84·UTM-K) | `src`, `dst`, `x`, `y` |
| `geo_intel_reverse` | 좌표 → 행정동·도로명 주소 | — |
| `geo_intel_living_pop` | 서울 생활인구 (행정동) | `admCd` |
| `geo_intel_living_pop_district` | 서울 생활인구 (자치구 일별) | — |
| `geo_intel_est_sales` | 서울 골목상권 추정매출 | `quarter` |
| `geo_intel_subway_flow` | 지하철역 승하차 유동 | `lineNum`, `station`, `startDate`, `endDate` |
| `biz_density` | 상권 사업체 밀도 | — |
| `biz_industry_mix` | 상권 업종 구성비 | — |
| `biz_open_close` | 상권 개폐업 추이 | — |
| `biz_competitors` | 상권 경쟁 사업체 목록 | — |
| `biz_vacancy_scan` | 상권 빈 점포·폐업 스캔 | — |
| `biz_status_lookup` | 사업체 영업상태 조회 | — |
| `biz_survival_stats` | 업종 생존 통계 | — |
| `biz_compare` | 두 상권 비교 | `a`, `b` |
| `biz_heat_grid` | 상권 밀도 격자 | — |
| `biz_new_stores` | 최근 신규 점포 스캔 | — |
| `auction_location_brief` | 경매 입지 브리핑 | — |
| `building_area_check` | 건물 전유면적 확인(기준 면적 이상 여부) | — |
| `land_zoning_check` | 지역지구 지정 확인(용도지역·지구·구역) | — |
| `building_seismic_check` | 건물 내진설계 적용 확인 | — |
| `building_parking_elevator_check` | 건물 주차·승강기 확인 | — |
| `account_holder_match` | 계좌 예금주 일치 확인 | `account_num`, `holder_name` |
| `building_profile_autofill` | 매물 정보 자동완성 | — |
| `biz_invoice_ready` | 세금계산서 발행 가능 판정 | `bizno` |
| `biz_registry_summary` | 법인등기 요약 | `job_id` |
| `biz_monthly_sales_estimate` | 상권 월매출 추정 | `quarter` |
| `web_page_diff_check` | 웹 페이지 변경 확인 | `previous_text` |
| `jeonse_ratio_check` | 전세가율 확인 | `lawdCd`, `dealYmd` |
| `biz_density_check` | 상권 밀도 확인 | — |
| `vin_decode_check` | 차대번호 해독 확인 | `vin` |
| `tire_size_match` | 타이어 규격 일치 확인 | `model`, `tire_size` |
| `webhook_signature_verify` | 웹훅 서명 확인 | `secret`, `timestamp`, `body`, `signature` |
| `business_doc_valid` | 사업자 서류 유효 확인 | `text` |
| `doc_struct_ready` | 문서 구조화 준비 확인 | `text` |
| `doc_schema_extract` | 문서 스키마 값 추출 | `text`, `fields` |
| `contract_clause_extract` | 계약 핵심 조항 추출 | `text` |
| `text_translate` | 텍스트 번역 | `text` |
| `text_embedding` | 텍스트 임베딩 벡터 | `texts` |
| `apt_price_trend` | 아파트 시세 추이 | `lawdCd`, `dealYmd` |
| `seoul_poptime_report` | 골목상권 피크타임 리포트 | `admCd` |
| `seoul_pop_compare` | 입지 A/B 비교 | `admCdA`, `admCdB` |
| `seoul_pop_trend` | 유동인구 시계열 | `admCd` |
| `geo_age_structure` | 연령구조·고령화 | `admCd` |
| `geo_extinction_index` | 소멸위험 진단 | `admCd` |
| `seoul_subway_crowd_check` | 지하철역 혼잡도 확인 | `lineNum`, `station`, `startDate`, `endDate` |
| `seoul_pop_evening_check` | 저녁 유동인구 확인 | `admCd` |
| `biz_open_close_check` | 개폐업 추이 확인 | — |
| `biz_survival_check` | 업종 생존율 확인 | `industry` |
| `biz_vacancy_check` | 공실 위험 확인 | — |
| `biz_status_check` | 가게 영업상태 확인 | `name` |
| `biz_area_compare` | 상권 A/B 비교 | `addressA`, `addressB` |
| `biz_new_stores_check` | 신규 개업 확인 | — |
| `toll_fare` | 고속도로 통행료 조회 | `from`, `to` |
| `charging_station` | 전기차 충전소 조회 | — |
| `fuel_price` | 유가 조회 | — |
| `corp_outline_lookup` | 기업 개황 조회 | — |
| `biz_license_lookup` | 사업자 인허가 조회 | `name` |
| `bid_contract_lookup` | 조달청 계약 현황 조회 | `institution`, `item`, `date_from`, `date_to` |

<a id="biz-detail"></a>

### `biz_detail` — 사업자 정보 조회

Look up general status information of a Korean business by its 10-digit business registration number.

사업자등록번호로 해당 사업자의 일반 현황 정보(대표자, 주소, 직원수, 설립일, 업종, 업태, 종목, 연락처, 사업자상태, 과세유형 등)를 조회합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `biz_no` | `string` | **필수 / required** | 사업자등록번호 (숫자 10자리, 하이픈 제외, 예: 4398700761) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"biz_detail","arguments":{"biz_no":"<biz_no>"}}}
```

<a id="venture-biz-info"></a>

### `venture_biz_info` — 벤처기업 정보조회

Look up venture company information of a Korean business, including financial statements and investment data.

벤처기업을 대상으로 사업자 정보, 대차대조표, 손익계산서, 투자정보, 벤처기업확인정보를 조회합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `biz_no` | `string` | **필수 / required** | 사업자등록번호 (숫자 10자리, 하이픈 제외) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"venture_biz_info","arguments":{"biz_no":"<biz_no>"}}}
```

<a id="ecommerce-registration"></a>

### `ecommerce_registration` — 통신판매업 신고 조회

Look up every e-commerce (mail-order) business registration filed by a Korean business: registration number, trade name, representative, operating status, filing date, filing office and address. Active registrations come first.

사업자등록번호로 통신판매업 신고 이력 전부(신고번호·상호·대표자·운영상태·신고일자·신고기관·소재지)를 조회합니다. 정상영업 신고가 앞에 오며, 이력이 없으면 `count` 0 이고 과금되지 않습니다(건당 10P, 결제 이력 필요).

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `biz_no` | `string` | **필수 / required** | 사업자등록번호 10자리 (하이픈 포함 가능, 예: 1234567890) |

Result fields: `biz_no`, `count`, `active`, `active_count`, `representative`, `items[]` (신고번호·상호·대표자명·운영상태·신고일자·신고기관·시도·소재지주소·도로명주소·법인등록번호·대표자이메일·담당부서·담당부서전화).

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ecommerce_registration","arguments":{"biz_no":"<biz_no>"}}}
```

<a id="land-rt-price"></a>

### `land_rt_price` — 부동산 실거래가 조회

Look up real estate transaction price records in Korea by region, property type, and year.

시/도·시/군/구, 부동산 유형, 년도를 지정해 부동산 실거래 이력을 조회합니다. addr1 값이 잘못되면 응답의 options 필드로 선택 가능한 지역 목록을 안내합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `addr1` | `string` | **필수 / required** | 도/광역시/특별시 정식 명칭 (예: 서울특별시, 경기도, 부산광역시) |
| `addr2` | `string` | **필수 / required** | 시/군/구 (예: 금천구) |
| `type` | `string` | **필수 / required** | 유형 코드 A~H 중 하나. A:아파트, B:연립/다세대, C:단독/다가구, D:오피스텔, E:분양/입주권, F:상업/업무용, G:토지, H:공장/창고등 |
| `year` | `string` | **필수 / required** | 조회 년도 (1950 ~ 현재 년도, 예: 2025) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"land_rt_price","arguments":{"addr1":"<addr1>","addr2":"<addr2>","type":"<type>","year":"<year>"}}}
```

<a id="land-info"></a>

### `land_info` — 토지 종합 분석

Analyze a Korean parcel: characteristics, land-use plan, official land price history with change rates and CAGR, regulation conflicts.

필지의 지목·면적·용도지역·공시지가 이력·토지이동이력을 모아 공시지가 변동률·연평균 변동률·추세·규제 저촉을 분석합니다. `pnu`(19자리) 또는 `address` 중 하나가 필요하며, 분석 블록에 변동률·추세가 담깁니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pnu` | `string` | 선택 / optional | 필지고유번호 (19자리) |
| `address` | `string` | 선택 / optional | 지번 또는 도로명 주소 (`pnu` 가 없을 때 사용) |
| `addrType` | `string` (parcel / road / auto) | 선택 / optional | 주소 유형 (기본 auto) |
| `year` | `string` | 선택 / optional | 토지특성·공시지가 기준연도 (기본 전년도) |
| `priceYears` | `integer` | 선택 / optional | 공시지가 이력 연수 (1~5, 기본 3) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"land_info","arguments":{"address":"서울특별시 구로구 구로동 1-1","priceYears":3}}}
```

<a id="bldrgst"></a>

### `bldrgst` — 건축물대장 조회

Look up a Korean building register by parcel number or lot address, across ten register types.

필지고유번호(PNU) 또는 시군구·법정동·번지로 건축물대장을 조회합니다. `type` 으로 표제부·총괄표제부·기본개요·층별개요·전유부·전유공용면적·주택가격·오수정화시설·부속지번·지역지구구역을 고르며, 그 종류가 받지 않는 항목을 보내면 빈 결과 대신 오류로 알려줍니다. 호출당 60 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pnu` | `string` | 선택 / optional | 필지고유번호 19자리. 주면 번지 항목은 무시합니다. |
| `sigunguCd` | `string` | 선택 / optional | 시군구코드 5자리 (pnu 가 없을 때) |
| `bjdongCd` | `string` | 선택 / optional | 법정동코드 5자리 (pnu 가 없을 때) |
| `platGbCd` | `string` (0 / 1) | 선택 / optional | 0 대지(기본), 1 산. 대지·산·임야 표기도 받습니다. |
| `bun` | `string` | 선택 / optional | 본번. 숫자만 보내면 4자리로 채웁니다. |
| `ji` | `string` | 선택 / optional | 부번 (기본 0000) |
| `type` | `string` (title / recap / basis / floor / expos / area / price / wclf / jibun / district) | 선택 / optional | 대장 종류 (기본 title) |
| `startDate` | `string` | 선택 / optional | 대장 생성일 범위 시작. title·recap 전용. 2024 / 2024-06 / 20240101 |
| `endDate` | `string` | 선택 / optional | 대장 생성일 범위 끝. title·recap 전용. 연·월만 보내면 그 달 마지막 날로 맞춥니다. |
| `dongNm` | `string` | 선택 / optional | 동 이름. floor·expos·area·price 전용 |
| `hoNm` | `string` | 선택 / optional | 호 이름. floor·expos·area·price 전용 (예: 2101호) |
| `flrNo` | `integer` | 선택 / optional | 층 번호. area 전용. 지하는 음수 |
| `pageNo` | `integer` | 선택 / optional | 쪽 번호 (기본 1) |
| `numOfRows` | `integer` | 선택 / optional | 한 쪽 건수 (기본 20, 최대 100) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"bldrgst","arguments":{"pnu":"<pnu>","type":"title","pageNo":1,"numOfRows":20}}}
```

<a id="req-building-register"></a>

### `req_building_register` — 건축물대장 등본 발급 접수

Request issuance of a certified copy of a Korean building register by address, without end-user authentication.

건축물대장 등본 발급을 접수합니다. 건물 소유자·면적·용도·사용승인일과 위반건축물 표기 여부를 등본 원문으로 확인할 때 씁니다. 이용자 본인인증 없이 발급 대상 주소로만 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. REST `POST /rest/req_building_register` 와 같습니다. 응답의 `transactionId` 를 저장하고 문서가 준비되는 1~2분 뒤 `get_building_register` 에 넣으세요. 같은 건물을 반복 접수하지 마세요. 접수 성공 시 결과까지 포함한 100P가 결제됩니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | **필수 / required** | 건물 소재지. 시도·시군구를 뺀 도로명과 건물번호(본번). 예: 세종대로 110 |
| `ledgerSe` | `string` (일반 / 집합) | **필수 / required** | 대장 구분. 일반(단독주택·다가구) 또는 집합(아파트·연립·다세대·오피스텔) |
| `kind` | `string` (총괄 / 일반 / 다가구) | 선택 / optional | 대장 종류(대장 구분이 일반일 때) |
| `part` | `string` (총괄 / 표제부 / 전유부 / 임대형기숙사) | 선택 / optional | 대장 종류(대장 구분이 집합일 때) |
| `addrSe` | `string` (01 / 02) | 선택 / optional | 주소 구분. 01 도로명(기본), 02 지번 |
| `ground` | `string` (지상 / 지하 / 공중) | 선택 / optional | 건축물 구분 (생략 시 지상) |
| `bubun` | `string` | 선택 / optional | 부번 (숫자만, 없으면 0 또는 생략) |
| `dngNm` | `string` | 선택 / optional | 동명 (집합 건물 전유부 발급 시). 예: 101동 |
| `hoNm` | `string` | 선택 / optional | 호명 (집합 건물 전유부 발급 시). 예: 1001호 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_building_register","arguments":{"address":"세종대로 110","ledgerSe":"일반","kind":"일반"}}}
```

<a id="get-building-register"></a>

### `get_building_register` — 건축물대장 등본 발급 결과

Get the issued Korean building register copy (document number, issue date, owner details and the PDF) by transaction ID.

`req_building_register` 의 `transactionId` 로 발급 결과를 조회합니다. REST `POST /rest/get_building_register` 와 같습니다. `COLLECTING` 이면 문서를 준비 중이니 5초→10초→20초→30초 간격으로 같은 ID 로 다시 조회하세요. 결과는 `result.buildingRegisterDoc` 에 있으며 문서확인번호·발급일자·소유자정보와 발급문서(PDF base64)가 담깁니다. 요금은 접수 때 결제되었고 준비 중 조회는 무료입니다. 결과는 1회 무료, 2회부터 회당 30P이므로 받은 결과를 저장하세요. `resultExpiresAt` 이 지나면 `RESULT_EXPIRED` 가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | `req_building_register` 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_building_register","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="court-auction"></a>

### `court_auction` — 법원 경매 사건 조회

Look up a Korean court auction case by case number and court.

법원 경매 사건번호와 법원(이름 또는 코드)으로 사건 기본정보·매각물건·매각기일·배당요구종기를 조회합니다. 사건번호는 법원별로 관리되므로 법원을 함께 넘깁니다. 입찰대행·입찰서 작성은 제공하지 않습니다. 호출당 60 포인트이며 사건이 없으면 `result` 0 으로 응답하고 과금하지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `case_no` | `string` | **필수 / required** | 사건번호 (예: 2024타경12345) — 연도·사건부호·번호 |
| `court` | `string` | **필수 / required** | 법원 이름 또는 법원 코드 (예: 서울중앙지방법원) |
| `detail` | `string` | 선택 / optional | true 이면 물건 하나의 상세(회차별 최저가·매각결정기일·목적물별 감정가·층별 구조·제시외 건물·감정평가 요점·최선순위 설정 등)를 items[].detail 로 함께 받음 |
| `item_no` | `integer` | 선택 / optional | detail 로 상세를 받을 물건 번호(1 이상, 생략하면 첫 물건) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction","arguments":{"case_no":"2024타경12345","court":"서울중앙지방법원"}}}
```

<a id="court-auction-search"></a>

### `court_auction_search` — 법원 경매 목록 검색

Search upcoming and past Korean court auction items by case number, court, property kind, region, sale date and minimum bid price.

법원·용도·지역·매각기일·최저매각가격 조건으로 전국 경매 물건 목록을 찾습니다. status 로 지난 물건도 찾습니다. 조건은 모두 선택이며 한 번에 최대 100건(page_size), 매각기일 순입니다. 조건에 맞는 물건이 없으면 total 0 으로 응답하며 과금되지 않습니다. 항목 address·propertyKind·failedCount 는 사건 단위 요약이고, 목적물 1개 물건은 detailAddress·partKinds 가 정확한 물건별 값이며 목적물 구성은 parts 에 있습니다. 사건 상세는 court_auction 으로 사건번호와 법원(courtCode)을 보내 받습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `court` | `string` | 선택 / optional | 법원 이름(앞부분 가능, 예: 서울중앙) 또는 법원 코드. 생략하면 전국 |
| `case_no` | `string` | 선택 / optional | 사건번호 (예: 2024타경12345). status 를 생략하면 지난 사건까지 찾음 |
| `kind` | `string` | 선택 / optional | 용도: 토지·건물·차량, 또는 용도 이름에 포함된 글자(아파트·오피스텔·다세대·전답·임야·상가 등) |
| `sido` | `string` | 선택 / optional | 시도 (예: 서울특별시, 서울, 경기도) |
| `sigungu` | `string` | 선택 / optional | 시군구 (예: 강남구, 평택시) |
| `sale_date_from` | `string` | 선택 / optional | 매각기일 시작일 YYYY-MM-DD. status 가 bidding 이고 둘 다 생략하면 오늘 이후 |
| `sale_date_to` | `string` | 선택 / optional | 매각기일 종료일 YYYY-MM-DD |
| `min_price_from` | `integer` | 선택 / optional | 최저매각가격 하한(원) |
| `min_price_to` | `integer` | 선택 / optional | 최저매각가격 상한(원) |
| `status` | `string` | 선택 / optional | bidding 입찰 예정(기본), all 지난 물건까지 전부, ended 지난 물건만, sold·failed 가장 최근 기일에 매각·유찰된 물건(결과는 매각기일 다음날부터 최대 7일 동안만 제공) |
| `page` | `integer` | 선택 / optional | 쪽 번호 (기본 1, 최대 200) |
| `page_size` | `integer` | 선택 / optional | 한 쪽 건수 (기본 50, 최대 100) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_search","arguments":{"sido":"서울특별시","kind":"아파트","min_price_to":300000000,"page_size":20}}}
```

<a id="court-auction-changes"></a>

### `court_auction_changes` — 법원 경매 신규·변경 피드

Get Korean court auction items that are new or changed since a given time, in change order, and continue with `next_cursor` without duplicates or gaps.

지정한 시각 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 경매 물건만 변경 순서로 받습니다. 응답의 `next_cursor` 를 다음 호출에 그대로 보내면 같은 변경을 두 번 받거나 빠뜨리지 않습니다. 변경이 없으면 빈 목록으로 정상 응답하며 과금됩니다. 매각·유찰 결과는 매각기일 다음날부터 최대 7일 동안만 제공되므로 하루에 한 번 이상 받는 것을 권합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `since` | `string` | 선택 / optional | 이 시각 이후의 변경 (ISO 시각, 예: 2026-12-01T00:00:00+09:00) |
| `next_cursor` | `string` | 선택 / optional | 이전 응답의 next_cursor. 이어서 받을 때 그대로 보냅니다 |
| `limit` | `integer` | 선택 / optional | 한 번에 받을 건수 (기본 100, 최대 500) |
| `court` | `string` | 선택 / optional | 법원 이름(앞부분 가능) 또는 법원 코드. 생략하면 전국 |
| `kind` | `string` | 선택 / optional | 용도: 토지·건물·차량, 또는 용도 이름에 포함된 글자(아파트·오피스텔 등) |
| `change_type` | `string` | 선택 / optional | `new` 신규, `changed` 값 변경, `sold` 매각, `failed` 유찰, `removed` 목록에서 빠짐 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_changes","arguments":{"since":"2026-12-01T00:00:00+09:00","limit":100}}}
```

<a id="registry-doc-verify"></a>

### `registry_doc_verify` — 등기·증명서 발급확인

Verify an issued Korean registration certificate by the verification number printed on it.

증명서에 인쇄된 발급확인번호(12자리)로 발급 사실과 증명서 종류·발급일·등기소를 확인합니다. `kind` 로 부동산(`realestate`, 기본)·법인(`corporate`)·동산채권담보(`movable`)를 고릅니다. 증명서 원문은 돌려주지 않으며 발급일로부터 3개월 이내 발급분만 확인됩니다. 호출당 60 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `issue_no` | `string` | **필수 / required** | 발급확인번호 12자리. 하이픈·공백 표기도 받습니다 (예: 2024-1234-5678) |
| `kind` | `string` (realestate / corporate / movable) | 선택 / optional | 문서 종류 (기본 realestate) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_doc_verify","arguments":{"issue_no":"2024-1234-5678","kind":"realestate"}}}
```

<a id="registry-pdf-parse"></a>

### `registry_pdf_parse` — 등기부등본 PDF 분석

Extract structured JSON from a Korean real estate or corporate registry certificate PDF.

부동산·법인 등기부등본 PDF의 기재 사항을 항목별 JSON으로 돌려줍니다. 부동산은 고유번호·소재지·표제부·갑구·을구·요약을, 법인은 등기번호·등록번호·상호·본점·자본금·목적·임원 등을 담습니다. 스캔본은 지원하지 않으며 실패는 과금하지 않습니다. 호출당 30 포인트입니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pdf_url` | `string` | **필수 / required** | 다운로드 가능한 https URL (PDF, 최대 25MB) |
| `type` | `string` (realestate / corporate) | 선택 / optional | 문서 종류. 생략하면 문서 내용으로 판별합니다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_pdf_parse","arguments":{"pdf_url":"https://example.com/registry.pdf","type":"realestate"}}}
```

<a id="req-pccc"></a>

### `req_pccc` — 개인통관고유부호 인증 요청

Request simple authentication (KakaoTalk, Toss, PASS, etc.) to retrieve a Korean Personal Customs Clearance Code (PCCC).

이름, 생년월일, 휴대전화번호, 간편인증 방식을 입력하면 해당 휴대폰으로 간편인증 요청을 보내고 결과 조회에 사용할 tx_id 를 즉시 반환합니다. 사용자가 휴대폰에서 직접 승인해야 하며, 승인 결과는 `get_pccc` 에 tx_id 를 넣어 확인합니다. 인증 요청이 실제 발송되면 결과까지 포함한 60P가 결제됩니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `name` | `string` | **필수 / required** | 이름 |
| `birthday` | `string` | **필수 / required** | 생년월일 8자리 (YYYYMMDD, 예: 19900101) |
| `phone` | `string` | **필수 / required** | 휴대전화 번호 (본인 명의, 숫자만) |
| `provider` | `string` | **필수 / required** | 간편인증 방식: `kakao`, `naver`, `toss`, `pass`, `samsung`, `kb`, `shinhan`, `hana`, `woori`, `ibk`, `nh`, `kakaobank`, `banksalad` |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pccc","arguments":{"name":"<name>","birthday":"19900101","phone":"<phone>","provider":"kakao"}}}
```

인증 요청이 실제 발송된 접수 시점에 과금됩니다. 이미 대기 중인 요청을 다시 보내면 인증을 재발송하지 않고 기존 tx_id 를 반환하며 과금되지 않습니다. 인증 유효시간은 5분입니다.

<a id="get-pccc"></a>

### `get_pccc` — 개인통관고유부호 조회

Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID.

req_pccc Tool 호출로 받은 tx_id 를 입력해 처리 상태를 확인합니다. 아직 승인 전이면 status 는 `pending`, message 는 "인증 대기중입니다." 이며 과금되지 않습니다. 승인이 끝나면 서버가 최종 정보를 조회해 개인통관고유부호와 주소, 조회 시각 `checked_at` 을 반환합니다. 요금은 `req_pccc` 때 결제되었습니다. 발급된 부호가 없으면 message 는 "조회된 개인통관고유부호가 없습니다." 이고 정상 조회로 처리되어 환급되지 않습니다. 결과는 24시간 동안 다시 받을 수 있고 2회부터 회당 30P가 차감됩니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `tx_id` | `string` | **필수 / required** | req_pccc(개인통관고유부호 인증 요청) 응답의 트랜잭션 ID |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pccc","arguments":{"tx_id":"<tx_id>"}}}
```

<a id="simple-auth-data"></a>

### 간편인증 데이터 조회 공통 계약 / Shared data-lookup contract

아래 11개 상품은 **접수 → 휴대폰 승인 → 결과 조회** 순서로 호출합니다. 접수 전에 알림 발송·과금과 조회 항목을 사용자에게 확인하고, 승인은 사용자가 휴대폰에서 직접 수행합니다. 승인 대기 중 접수를 반복하지 않습니다.

Use request → user approval on the phone → result lookup. Confirm the requested data and acceptance charge before submitting. Never approve on the user’s behalf or automatically repeat the authentication request.

| 접수 입력 | 형식 | 필수 |
| --- | --- | --- |
| `name` | 본인 이름, 2~40자 | 필수 |
| `birthDate` | 생년월일 숫자 8자리, YYYYMMDD | 필수 |
| `phone` | 본인 명의 휴대전화 번호, 숫자 10~11자리, 01로 시작 | 필수 |
| `authProvider` | `kakao`, `naver`, `toss`, `pass`, `samsung`, `kb`, `shinhan`, `hana`, `woori`, `ibk`, `nh`, `kakaobank`, `banksalad` | 필수 |
| `telco` | 통신사 코드 `S`(SKT), `K`(KT), `L`(LGU+), `SA`(알뜰폰 SKT), `KA`(알뜰폰 KT), `LA`(알뜰폰 LGU+) | 조건부: `authProvider=pass`일 때만 필수, 다른 인증수단은 보내지 않음 |

결과 Tool은 **같은 상품**의 접수 응답에서 받은 `transactionId`(소문자 16진수 32자리)만 받습니다. 접수·결과 Tool 모두 `readOnlyHint: false`입니다. 접수와 결과 조회 모두 `idempotentHint: false`입니다. 결과를 2회 이상 받으면 회당 30P가 차감되므로 첫 결과를 저장하세요.

Result tools require the `transactionId` from the same product. Both stages are non-read-only because they may trigger notifications, collection or billing. The first result delivery is free; each delivery from the second costs 20P, so store the first result.

| 상품 | 선택 입력 | 성공 결과 위치 |
| --- | --- | --- |
| 재직·보험료 확인 | insuranceYears: 정수 1~3 (선택, 기본 1) | `result.employment` |
| 금융소득(이자·배당) 조회 | incomeYears: 정수 1~5 (선택, 기본 1) | `result.personalIncome` |
| 국민연금 가입내역 | from, to: YYYY-MM (각각 선택) | `result.npsJoinHistory` |
| 국민연금 소득공제용 납부확인서 | years: 정수 1~5 (선택, 기본 1) | `result.npsDeductionCert` |
| 국민연금 경력 이력 | from, to: YYYY-MM (각각 선택) | `result.npsCareerHistory` |
| 운전면허 조회 | 없음 | `result.drivingLicense` |
| 국가 건강검진 결과 | 없음 | `result.healthCheckup` |
| 현금영수증 소득공제 내역 | incomeYears: 정수 1~3 (선택, 기본 1) | `result.cashReceiptDeduction` |
| 국세 신고내역 조회 | years: 정수 1~10 (선택, 기본 1) | `result.taxReturnHistory` |
| 소득 증빙서류 통합발급 | [발급 입력](#cert-bundle-inputs) 필수 | `result.incomeAmountCert`, `result.pensionCreditCert` |
| 사업자 증빙서류 통합발급 | `business_no`와 [발급 입력](#cert-bundle-inputs) 필수, `agreed`·`bind_id` | `result.businessRegistrationCert`, `result.vatTaxBaseCert`, `result.financialStatementCert` |

**응답:** MCP의 `structuredContent`와 JSON 텍스트에는 REST 응답의 `data`가 그대로 담깁니다. `schemaVersion`, `transactionId`, `product`, `status`, `resultAvailable`, `charged`, `sources`, `message`, `success`를 확인합니다. 접수에는 `expiresAt`와 선택적 `approvals`, 조회 중에는 `progress`, 결과에는 `checkedAt`, `resultExpiresAt`, `result`가 포함될 수 있습니다. 실제 차감 포인트는 `_meta["app.apick/cost"]`입니다.

**Response:** `structuredContent` and JSON text preserve the REST `data` envelope. Check `status`, `resultAvailable`, `charged`, and `errorCode`; transport success alone does not mean collection succeeded. Billing metadata is available under `_meta["app.apick/cost"]`.

| 상태 | 클라이언트 처리 |
| --- | --- |
| `AUTH_REQUESTED`, `AUTH_WAITING` | 사용자에게 휴대폰 승인을 안내하고 같은 ID 유지 |
| `AUTH_COMPLETED`, `COLLECTING`, `COLLECTED` | 완료 여부를 확인하며 간격을 두고 같은 결과 Tool 조회 |
| `SUCCESS`, `PARTIAL_SUCCESS` | `resultAvailable`과 `result` 확인; 부분 성공이면 누락 항목 확인 |
| `AUTH_REJECTED`, `AUTH_EXPIRED`, `FAILED` | `errorCode`와 `message` 확인; 자동 재접수 중단 |

`errorCode`는 `RESULT_EXPIRED`, `AUTH_EXPIRED`, `AUTH_REJECTED`, `COLLECT_FAILED`를 포함합니다. 만료된 결과는 다시 조회할 수 없으며 새로운 인증 접수가 필요합니다. 업무 상태 오류는 `isError: false`인 정상 MCP 응답에도 담길 수 있으므로 `status`와 `errorCode`를 함께 검사하세요.

요금은 접수할 때 한 번에 모두 결제됩니다(접수 20P + 조회 범위별 결과 단가). 현금영수증 소득공제 내역과 국세 신고내역의 결과 단가는 60P × (1 + 0.5 × (연수 - 1))입니다. 승인 대기·조회 중 확인은 무료이고, 결과는 1회 무료, `resultExpiresAt` 전 2회부터 회당 30P입니다. **PCCC는 별도 계약**으로 입력 이름이 `birthday`·`provider`·`tx_id`이며, 요금 방식은 같습니다(접수 때 60P 결제).

The full price (20P acceptance plus the result price for the requested scope) is paid once at submission. Waiting/collecting polls are free; the first result delivery is free and each delivery from the second, before `resultExpiresAt`, costs 20P. PCCC follows the same billing (60P at submission) but keeps its `birthday`/`provider`/`tx_id` input names.

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "req_employment",
    "arguments": {
      "name": "홍길동",
      "birthDate": "19900101",
      "phone": "01012345678",
      "authProvider": "kakao",
      "insuranceYears": 1
    }
  }
}
```

사용자가 휴대폰에서 승인한 뒤 접수 응답의 실제 `transactionId`로 조회합니다:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "get_employment",
    "arguments": {
      "transactionId": "0123456789abcdef0123456789abcdef"
    }
  }
}
```

<a id="req-employment"></a>

### `req_employment` — 재직·보험료 확인 인증 요청

REST: `POST /rest/req_employment` · SDK: `requestEmployment()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: insuranceYears: 정수 1~3 (선택, 기본 1).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-employment"></a>

### `get_employment` — 재직·보험료 확인 결과 조회

REST: `POST /rest/get_employment` · SDK: `getEmployment()`

필수: `transactionId`. 성공 결과: `result.employment`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-personal-income"></a>

### `req_personal_income` — 금융소득(이자·배당) 조회 인증 요청

REST: `POST /rest/req_personal_income` · SDK: `requestPersonalIncome()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: incomeYears: 정수 1~5 (선택, 기본 1).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-personal-income"></a>

### `get_personal_income` — 금융소득(이자·배당) 조회 결과 조회

REST: `POST /rest/get_personal_income` · SDK: `getPersonalIncome()`

필수: `transactionId`. 성공 결과: `result.personalIncome`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-join-history"></a>

### `req_nps_join_history` — 국민연금 가입내역 인증 요청

REST: `POST /rest/req_nps_join_history` · SDK: `requestNpsJoinHistory()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: from, to: YYYY-MM (각각 선택).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-join-history"></a>

### `get_nps_join_history` — 국민연금 가입내역 결과 조회

REST: `POST /rest/get_nps_join_history` · SDK: `getNpsJoinHistory()`

필수: `transactionId`. 성공 결과: `result.npsJoinHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-deduction-cert"></a>

### `req_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 인증 요청

REST: `POST /rest/req_nps_deduction_cert` · SDK: `requestNpsDeductionCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: years: 정수 1~5 (선택, 기본 1). 가입내역조회와 같은 국민연금 인증을 쓰므로 승인 1회를 공유합니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-deduction-cert"></a>

### `get_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 결과 조회

REST: `POST /rest/get_nps_deduction_cert` · SDK: `getNpsDeductionCert()`

필수: `transactionId`. 성공 결과: `result.npsDeductionCert` (`조회기간`, `신청인`, `생년월일`, `연도별내역[]`). 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-career-history"></a>

### `req_nps_career_history` — 국민연금 경력 이력 인증 요청

REST: `POST /rest/req_nps_career_history` · SDK: `requestNpsCareerHistory()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: from, to: YYYY-MM (각각 선택). 가입내역조회와 같은 국민연금 인증을 쓰므로 승인 1회를 공유합니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-career-history"></a>

### `get_nps_career_history` — 국민연금 경력 이력 결과 조회

REST: `POST /rest/get_nps_career_history` · SDK: `getNpsCareerHistory()`

필수: `transactionId`. 성공 결과: `result.npsCareerHistory` (`조회기간`, `합계`, `경력[]`, `사업장외가입[]`).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-join-cert"></a>

### `req_nps_join_cert` — 국민연금 가입자 가입증명 발급 인증 요청

REST: `POST /rest/req_nps_join_cert` · SDK: `requestNpsJoinCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json), `lang`(K 국문·E 영문, 기본 K). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-join-cert"></a>

### `get_nps_join_cert` — 국민연금 가입자 가입증명 발급 결과 조회

REST: `POST /rest/get_nps_join_cert` · SDK: `getNpsJoinCert()`

필수: `transactionId`. 성공 결과: `result.npsJoinCert`. PDF를 요청했으면 `result.npsJoinCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-career-cert"></a>

### `req_nps_career_cert` — 국민연금 연금산정용 가입내역 확인서 발급 인증 요청

REST: `POST /rest/req_nps_career_cert` · SDK: `requestNpsCareerCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json), `lang`(K 국문·E 영문, 기본 K). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-career-cert"></a>

### `get_nps_career_cert` — 국민연금 연금산정용 가입내역 확인서 발급 결과 조회

REST: `POST /rest/get_nps_career_cert` · SDK: `getNpsCareerCert()`

필수: `transactionId`. 성공 결과: `result.npsCareerCert`. PDF를 요청했으면 `result.npsCareerCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-lump-sum-cert"></a>

### `req_nps_lump_sum_cert` — 국민연금 일시금 지급내역 발급 인증 요청

REST: `POST /rest/req_nps_lump_sum_cert` · SDK: `requestNpsLumpSumCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json), `lang`(K 국문·E 영문, 기본 K). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-lump-sum-cert"></a>

### `get_nps_lump_sum_cert` — 국민연금 일시금 지급내역 발급 결과 조회

REST: `POST /rest/get_nps_lump_sum_cert` · SDK: `getNpsLumpSumCert()`

필수: `transactionId`. 성공 결과: `result.npsLumpSumCert`. PDF를 요청했으면 `result.npsLumpSumCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-rehabilitation-cert"></a>

### `req_nps_rehabilitation_cert` — 국민연금 개인회생 신청용 확인서 발급 인증 요청

REST: `POST /rest/req_nps_rehabilitation_cert` · SDK: `requestNpsRehabilitationCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-rehabilitation-cert"></a>

### `get_nps_rehabilitation_cert` — 국민연금 개인회생 신청용 확인서 발급 결과 조회

REST: `POST /rest/get_nps_rehabilitation_cert` · SDK: `getNpsRehabilitationCert()`

필수: `transactionId`. 성공 결과: `result.npsRehabilitationCert`. PDF를 요청했으면 `result.npsRehabilitationCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-pension-tax-cert"></a>

### `req_nps_pension_tax_cert` — 국민연금 연금소득 원천징수영수증 발급 인증 요청

REST: `POST /rest/req_nps_pension_tax_cert` · SDK: `requestNpsPensionTaxCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json), `year`(귀속연도 YYYY, 기본 작년). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-pension-tax-cert"></a>

### `get_nps_pension_tax_cert` — 국민연금 연금소득 원천징수영수증 발급 결과 조회

REST: `POST /rest/get_nps_pension_tax_cert` · SDK: `getNpsPensionTaxCert()`

필수: `transactionId`. 성공 결과: `result.npsPensionTaxCert`. PDF를 요청했으면 `result.npsPensionTaxCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-pension-payment-cert"></a>

### `req_nps_pension_payment_cert` — 국민연금 수급증명서 재발급 인증 요청

REST: `POST /rest/req_nps_pension_payment_cert` · SDK: `requestNpsPensionPaymentCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json), `lang`(K 국문·E 영문, 기본 K). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-pension-payment-cert"></a>

### `get_nps_pension_payment_cert` — 국민연금 수급증명서 재발급 결과 조회

REST: `POST /rest/get_nps_pension_payment_cert` · SDK: `getNpsPensionPaymentCert()`

필수: `transactionId`. 성공 결과: `result.npsPensionPaymentCert`. PDF를 요청했으면 `result.npsPensionPaymentCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-member-cert"></a>

### `req_nps_member_cert` — 국민연금 가입자증명서 발급 인증 요청

REST: `POST /rest/req_nps_member_cert` · SDK: `requestNpsMemberCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json), `maskRrn`(boolean, 주민등록번호 뒤 6자리 가림, 기본 true). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-member-cert"></a>

### `get_nps_member_cert` — 국민연금 가입자증명서 발급 결과 조회

REST: `POST /rest/get_nps_member_cert` · SDK: `getNpsMemberCert()`

필수: `transactionId`. 성공 결과: `result.npsMemberCert`. PDF를 요청했으면 `result.npsMemberCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-paid-cert"></a>

### `req_nps_paid_cert` — 국민연금보험료 납부확인서 발급 인증 요청

REST: `POST /rest/req_nps_paid_cert` · SDK: `requestNpsPaidCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json), `workplaceNo`(사업장관리번호, 기본 가장 최근 사업장)·`fromYear`·`toYear`(YYYY, 기본 1988~올해). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-paid-cert"></a>

### `get_nps_paid_cert` — 국민연금보험료 납부확인서 발급 결과 조회

REST: `POST /rest/get_nps_paid_cert` · SDK: `getNpsPaidCert()`

필수: `transactionId`. 성공 결과: `result.npsPaidCert`. PDF를 요청했으면 `result.npsPaidCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-contribution-unpaid-cert"></a>

### `req_nps_contribution_unpaid_cert` — 국민연금보험료 미납증명 발급 인증 요청

REST: `POST /rest/req_nps_contribution_unpaid_cert` · SDK: `requestNpsContributionUnpaidCert()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `purpose`(01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 기본 01), `pdf`(boolean), `format`(json·pdf·both, 기본 json). 기본은 조회값만 받고, `pdf: true` 또는 `format`이 pdf·both면 증명서 PDF를 발급합니다. 요금 80P는 접수할 때 한 번에 결제됩니다(PDF 발급 포함 같은 금액).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-contribution-unpaid-cert"></a>

### `get_nps_contribution_unpaid_cert` — 국민연금보험료 미납증명 발급 결과 조회

REST: `POST /rest/get_nps_contribution_unpaid_cert` · SDK: `getNpsContributionUnpaidCert()`

필수: `transactionId`. 성공 결과: `result.npsContributionUnpaidCert`. PDF를 요청했으면 `result.npsContributionUnpaidCert.발급`에 `발급번호`·`PDF`(발급됨/발급하지 못함)가 오고, `format`이 pdf·both면 `발급문서`(PDF base64)·`문서파일명`이 함께 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---
<a id="req-driving-license"></a>

### `req_driving_license` — 운전면허 조회 인증 요청

REST: `POST /rest/req_driving_license` · SDK: `requestDrivingLicense()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: 없음.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-driving-license"></a>

### `get_driving_license` — 운전면허 조회 결과 조회

REST: `POST /rest/get_driving_license` · SDK: `getDrivingLicense()`

필수: `transactionId`. 성공 결과: `result.drivingLicense`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-driving-license-valid"></a>

### `req_driving_license_valid` — 운전면허 유효 확인 인증 요청

REST: `POST /rest/req_driving_license_valid` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

운전면허 유효 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_driving_license_valid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `name` | `string` | **필수 / required** | 본인 이름 |
| `birthDate` | `string` | **필수 / required** | 생년월일 8자리 (YYYYMMDD) |
| `phone` | `string` | **필수 / required** | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | `string` | **필수 / required** | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | `string` | 선택 / optional | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_driving_license_valid","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}}}
```

<a id="get-driving-license-valid"></a>

### `get_driving_license_valid` — 운전면허 유효 확인 결과

REST: `POST /rest/get_driving_license_valid` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_driving_license_valid의 transactionId로 승인 상태와 운전면허 유효 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_driving_license_valid 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_driving_license_valid","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-health-checkup"></a>

### `req_health_checkup` — 국가 건강검진 결과 인증 요청

REST: `POST /rest/req_health_checkup` · SDK: `requestHealthCheckup()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: 없음.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-health-checkup"></a>

### `get_health_checkup` — 국가 건강검진 결과 결과 조회

REST: `POST /rest/get_health_checkup` · SDK: `getHealthCheckup()`

필수: `transactionId`. 성공 결과: `result.healthCheckup`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-cash-receipt-deduction"></a>

### `req_cash_receipt_deduction` — 현금영수증 소득공제 내역 인증 요청

REST: `POST /rest/req_cash_receipt_deduction` · SDK: `requestCashReceiptDeduction()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: incomeYears: 정수 1~3 (선택, 기본 1). 인증 발송 성공 시 20P + 결과 단가 60P × (1 + 0.5 × (연수 - 1))를 한 번에 결제합니다(1년 기준 80P).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-cash-receipt-deduction"></a>

### `get_cash_receipt_deduction` — 현금영수증 소득공제 내역 결과 조회

REST: `POST /rest/get_cash_receipt_deduction` · SDK: `getCashReceiptDeduction()`

필수: `transactionId`. 성공 결과: `result.cashReceiptDeduction` (`조회연도`, `전체합계`, `연도별[].사용내역`). 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-tax-return-history"></a>

### `req_tax_return_history` — 국세 신고내역 조회 인증 요청

REST: `POST /rest/req_tax_return_history` · SDK: `requestTaxReturnHistory()`

필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: years: 정수 1~10 (선택, 기본 1). 인증 발송 성공 시 20P + 결과 단가 60P × (1 + 0.5 × (연수 - 1))를 한 번에 결제합니다(1년 기준 80P).

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-tax-return-history"></a>

### `get_tax_return_history` — 국세 신고내역 조회 결과 조회

REST: `POST /rest/get_tax_return_history` · SDK: `getTaxReturnHistory()`

필수: `transactionId`. 성공 결과: `result.taxReturnHistory` (`조회기간`, `합계`, `신고내역`). 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="cert-bundle-inputs"></a>

### 증빙서류 통합발급 공통 발급 입력 / Shared certificate issue inputs

증빙서류 묶음 2종은 **승인 한 번으로 담긴 증명을 차례로 발급**합니다. 담긴 증명이 아래 입력을 같은 뜻으로 함께 씁니다. 공통 접수 입력(`name`, `birthDate`, `phone`, `authProvider`)에 더해 보냅니다.

Both certificate bundles issue every included certificate after a single phone approval. The inputs below are shared by all certificates in the bundle.

| 입력 | 형식 | 필수 |
| --- | --- | --- |
| `year` | 귀속연도 숫자 4자리, 최근 5년 (예: `2025`) | 필수 |
| `use_purpose` | 사용용도 코드 숫자 2자리 (예: `99` 기타) | 필수 |
| `submit_to` | 제출처 코드 숫자 2자리 (예: `99` 기타) | 필수 |
| `delivery` | 교부방법 `06` 프린터 · `10` 화면 · `04` 팩스 · `12` 전자문서지갑. 문서는 응답으로 받으므로 보통 `06` | 필수 |
| `format` | `pdf`(PDF base64만) · `json`(PDF를 읽은 값만) · `both`(둘 다, 기본). 대화형 사용은 응답이 작은 `json` 권장 | 선택 |
| `quantity` | 발급 희망 수량 정수 1~5 (기본 1) | 선택 |
| `email` | 수령 이메일 (생략 시 회원정보) | 선택 |
| `fax_no` | 팩스번호 숫자 9~11자리. `delivery=04`일 때 필수 | 조건부 |
| `wallet_address` | 전자문서지갑 주소. `delivery=12`일 때 필수 | 조건부 |

증명마다 결과 섹션이 따로 옵니다. 각 섹션에는 `문서확인번호`, `응답형식`과 증명별 항목, `format`에 따라 `발급문서`(PDF base64)·`문서파일명`·`문서해시`·`문서크기` 또는 `PDF데이터`가 담깁니다. 일부 증명만 발급되면 `status`가 `PARTIAL_SUCCESS`이고 결과 단가는 그대로 청구됩니다.

Each certificate has its own result section. With `PARTIAL_SUCCESS` some certificates were not issued; the bundle result price is still charged.

---

<a id="req-income-cert-bundle"></a>

### `req_income_cert_bundle` — 소득 증빙서류 통합발급 인증 요청

REST: `POST /rest/req_income_cert_bundle` · SDK: `requestIncomeCertBundle()`

소득금액증명과 연금보험료등 소득세액 공제확인서를 승인 한 번으로 함께 발급합니다. 필수: `name`, `birthDate`, `phone`, `authProvider`와 [발급 입력](#cert-bundle-inputs). 선택: `amount_open_yn`, `income_source_open_yn`, `withholding_all_print_yn`, `address_open_yn`, `resno_open_yn` (각 `Y`/`N`). 인증 발송 성공 시 104P(결과 포함 전액)가 결제됩니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_income_cert_bundle","arguments":{"name":"홍길동","birthDate":"19900101","phone":"01012345678","authProvider":"kakao","year":"2025","use_purpose":"99","submit_to":"99","delivery":"06","format":"json"}}}
```

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-income-cert-bundle"></a>

### `get_income_cert_bundle` — 소득 증빙서류 통합발급 결과 조회

REST: `POST /rest/get_income_cert_bundle` · SDK: `getIncomeCertBundle()`

필수: `transactionId`. 성공 결과: `result.incomeAmountCert` (`문서확인번호`, `귀속연도`, `소득금액` …), `result.pensionCreditCert` (`문서확인번호`, `귀속연도` …). 요금은 접수 때 결제되었고(결과 단가 84P, 개별 발급 합계 120P에서 30% 할인) 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-business-cert-bundle"></a>

### `req_business_cert_bundle` — 사업자 증빙서류 통합발급 인증 요청

REST: `POST /rest/req_business_cert_bundle` · SDK: `requestBusinessCertBundle()`

사업자등록증명·부가가치세 과세표준증명·표준재무제표증명을 승인 한 번으로 함께 발급합니다. 필수: `name`, `birthDate`, `phone`, `authProvider`, `business_no`(숫자 10자리)와 [발급 입력](#cert-bundle-inputs). 선택: `period`(`1` 1기 · `2` 2기 · `all` 연간, 과세표준증명 기간), `engl_yn`(`Y`/`N`, 기본 `N`). 인증 발송 성공 시 146P(결과 포함 전액)가 결제됩니다.

**대표자 확인:** `bind_id`가 없으면 `agreed: true`가 있어야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 `bind_id`를 90일 동안 같은 계정·같은 사업자등록번호 조회에 `agreed` 없이 다시 쓸 수 있습니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_business_cert_bundle","arguments":{"name":"홍길동","birthDate":"19900101","phone":"01012345678","authProvider":"kakao","business_no":"1234567890","year":"2025","period":"all","use_purpose":"99","submit_to":"99","delivery":"06","format":"json","agreed":true}}}
```

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-business-cert-bundle"></a>

### `get_business_cert_bundle` — 사업자 증빙서류 통합발급 결과 조회

REST: `POST /rest/get_business_cert_bundle` · SDK: `getBusinessCertBundle()`

필수: `transactionId`. 성공 결과: `result.businessRegistrationCert` (`문서확인번호`, `상호`, `사업자등록번호`, `개업일자`, `업태`, `종목` …), `result.vatTaxBaseCert` (`문서확인번호`, `귀속연도`, `과세기간`, `과세표준`, `매출세액` …), `result.financialStatementCert` (`문서확인번호`, `귀속연도`, `자산총계`, `부채총계`, `자본총계`, `매출액`, `영업이익`, `당기순이익` …). 요금은 접수 때 결제되었고(결과 단가 126P, 개별 발급 합계 180P에서 30% 할인) 결과는 1회 무료, 2회부터 회당 30P입니다. 성공 응답에 `bind_id`가 함께 올 수 있습니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nps-bundle"></a>

### `req_nps_bundle` — 국민연금 통합조회 인증 요청

REST: `POST /rest/req_nps_bundle` · SDK: `requestNpsBundle()`

국민연금 가입내역·소득공제용 납부확인서·경력이력을 승인 한 번으로 함께 조회합니다. 세 조회가 같은 인증 단위라 승인은 한 번이고, 담긴 조회를 고르는 `products` 입력은 없습니다. 필수: `name`, `birthDate`, `phone`, `authProvider`. 선택: `from`·`to`(`YYYY-MM`, 가입내역·경력 구간), `years`(1~5, 납부확인서 연수). 인증 발송 성공 시 146P(결과 포함 전액)가 결제됩니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_nps_bundle","arguments":{"name":"홍길동","birthDate":"19900101","phone":"01012345678","authProvider":"kakao","years":5}}}
```

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nps-bundle"></a>

### `get_nps_bundle` — 국민연금 통합조회 결과 조회

REST: `POST /rest/get_nps_bundle` · SDK: `getNpsBundle()`

필수: `transactionId`. 성공 결과는 `result.npsJoinHistory`(`조회기간`, `합계`, `가입내역`), `result.npsDeductionCert`(`조회기간`, `연도별내역`), `result.npsCareerHistory`(`조회기간`, `합계`, `경력`, `사업장외가입`)에 나뉘어 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hometax-bundle"></a>

### `req_hometax_bundle` — 개인 국세 통합조회 인증 요청

REST: `POST /rest/req_hometax_bundle` · SDK: `requestHometaxBundle()`

개인 국세 9종 중 `products` 로 고른 조회만 홈택스 간편인증 한 번으로 실행합니다. 필수: `name`, `birthDate`, `phone`, `authProvider`, `products`. 고를 수 있는 키: `personal_income`, `cash_receipt_deduction`, `income_by_payer`, `income_data_check`, `tax_return_history`, `tax_payment_history`, `income_amount_cert`, `pension_credit_cert`, `fact_cert`. 선택: `incomeYears`(1~5), `years`(1~10), 증명 발급 조건(`year`·`use_purpose`·`submit_to`·`delivery`·`format` 등). 과금은 고른 상품 단가의 합이고, 담지 않은 조회는 인증도 수집도 하지 않습니다. 인증 발송 성공 시 20P와 고른 상품 단가의 합을 한 번에 결제합니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_hometax_bundle","arguments":{"name":"홍길동","birthDate":"19900101","phone":"01012345678","authProvider":"kakao","products":["personal_income","tax_return_history"]}}}
```

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hometax-bundle"></a>

### `get_hometax_bundle` — 개인 국세 통합조회 결과 조회

REST: `POST /rest/get_hometax_bundle` · SDK: `getHometaxBundle()`

필수: `transactionId`. 결과는 `result.personalIncome`·`result.cashReceiptDeduction`·`result.incomeByPayer`·`result.incomeDataCheck`·`result.taxReturnHistory`·`result.taxPaymentHistory`·`result.incomeAmountCert`·`result.pensionCreditCert`·`result.taxPaymentHistoryCert` 중 접수 때 `products` 로 고른 상품의 섹션만 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hometax-biz-bundle"></a>

### `req_hometax_biz_bundle` — 사업자 국세 통합조회 인증 요청

REST: `POST /rest/req_hometax_biz_bundle` · SDK: `requestHometaxBizBundle()`

사업자 국세 15종 중 `products` 로 고른 조회만 홈택스 간편인증 한 번으로 실행합니다. 필수: `name`, `birthDate`, `phone`, `authProvider`, `products`, `business_no`(숫자 10자리). 고를 수 있는 키: `business_sales`, `business_purchase`, `business_registration_cert`, `vat_tax_base_cert`, `financial_statement_cert`, `closure_cert`, `tax_clearance_cert`, `etax_sales_list`, `etax_purchase_list`, `etax_sales_summary`, `etax_purchase_summary`, `etax_stats`, `etax_client_list`, `etax_item_list`, `etax_status`. 증명 발급 조건(`year`·`period`·`cert_type`·`use_purpose`·`submit_to`·`delivery`·`format` 등)과 전자세금계산서 조회 기간(`from`·`to`·`keyword`)을 함께 받습니다. 과금은 고른 상품 단가의 합입니다. 인증 발송 성공 시 20P와 고른 상품 단가의 합을 한 번에 결제합니다.

**대표자 확인:** 사업자 조회라 `bind_id` 가 없으면 `agreed: true` 가 있어야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_hometax_biz_bundle","arguments":{"name":"홍길동","birthDate":"19900101","phone":"01012345678","authProvider":"kakao","products":["business_sales","etax_status"],"business_no":"1234567890","agreed":true}}}
```

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hometax-biz-bundle"></a>

### `get_hometax_biz_bundle` — 사업자 국세 통합조회 결과 조회

REST: `POST /rest/get_hometax_biz_bundle` · SDK: `getHometaxBizBundle()`

필수: `transactionId`. 결과는 `result.businessSales`·`result.businessPurchase`·`result.businessRegistrationCert`·`result.vatTaxBaseCert`·`result.financialStatementCert`·`result.closureCert`·`result.taxClearanceCert`·`result.etaxSalesList`·`result.etaxPurchaseList`·`result.etaxSalesSummary`·`result.etaxPurchaseSummary`·`result.etaxStats`·`result.etaxClientList`·`result.etaxItemList`·`result.etaxStatus` 중 접수 때 `products` 로 고른 상품의 섹션만 옵니다. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P입니다. 성공 응답에 다음 조회에 쓸 `bind_id` 가 함께 올 수 있습니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-efine-bundle"></a>

### `req_efine_bundle` — 교통민원 통합조회 인증 요청

REST: `POST /rest/req_efine_bundle` · SDK: `requestEfineBundle()`

경찰청 교통민원 12종 중 `products` 로 고른 조회만 간편인증 한 번으로 실행합니다(상품당 60P). 필수: `name`, `birthDate`, `phone`, `authProvider`, `products`, `rrn`(본인 주민등록번호 13자리 또는 뒤 7자리, 숫자만). 서버는 `rrn` 을 암호화해 보관하고 응답에는 싣지 않습니다. 고를 수 있는 키: `efine_license_info`, `efine_penalty_points`, `efine_license_suspension`, `efine_license_incapacity`, `efine_international_license`, `efine_muin_list`, `efine_fine_unpaid`, `efine_fine_paid`, `efine_penalty_unpaid`, `efine_penalty_paid`, `efine_violation_check`, `efine_accident_confirm`.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_bundle","arguments":{"name":"홍길동","birthDate":"19900101","phone":"01012345678","authProvider":"kakao","rrn":"9001011234567","products":["efine_penalty_points","efine_fine_unpaid"]}}}
```

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-efine-bundle"></a>

### `get_efine_bundle` — 교통민원 통합조회 결과 조회

REST: `POST /rest/get_efine_bundle` · SDK: `getEfineBundle()`

필수: `transactionId`. 결과는 `result.licenseInfo`·`result.penaltyPoints`·`result.licenseSuspension`·`result.licenseIncapacity`·`result.internationalLicense`·`result.muinList`·`result.fineUnpaid`·`result.finePaid`·`result.penaltyUnpaid`·`result.penaltyPaid`·`result.violationCheck`·`result.accidentConfirm` 중 접수 때 `products` 로 고른 상품의 섹션만 옵니다. 목록 상품은 `총건수`·`내역`(과태료·단속은 `사업자차량` 포함)을, 운전면허 상품은 항목별 값을 담습니다. 성명·주민등록번호·주소는 싣지 않습니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-car-flooding"></a>

### `get_car_flooding` — 차량 침수차 여부 조회

Check whether a Korean vehicle has a flood damage record, by VIN or license plate number.

차대번호(VIN) 또는 차량번호로 자동차의 침수 이력 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `type` | `string` | **필수 / required** | 조회 종류. 1: 차대번호(VIN), 2: 차량번호 |
| `value` | `string` | **필수 / required** | 차대번호(type=1, 17자리) 또는 차량번호(type=2) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_car_flooding","arguments":{"type":"<type>","value":"<value>"}}}
```

<a id="get-car-scrap"></a>

### `get_car_scrap` — 차량 폐차사고처리 여부 조회

Check whether a Korean vehicle has a scrap/total-loss accident record, by VIN or license plate number.

차대번호(VIN) 또는 차량번호로 폐차사고처리 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `type` | `string` | **필수 / required** | 조회 종류. 1: 차대번호(VIN), 2: 차량번호 |
| `value` | `string` | **필수 / required** | 차대번호(type=1, 17자리) 또는 차량번호(type=2) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_car_scrap","arguments":{"type":"<type>","value":"<value>"}}}
```

<a id="vehicle-model-info"></a>

### `vehicle_model_info` — 차종별 차량정보 조회

Look up specifications of a Korean-market vehicle model (passenger cars and motorcycles/scooters) by brand, model name, model year, and trim. Similarity matching finds the closest model when the name is written differently. Put the model, trim, year and seat count in model (for example, PANAMERA GTS 19년). Matching prioritizes the supplied year and trim, and the seat count must be identifiable and consistent with the available specification. Check the returned year and notice when a nearby year is selected. Unmatched trims and low-confidence matches return suggestions without specifications or charges; no similar vehicle returns a no-result error without charging. Conflicting explicit and free-text constraints are rejected.

브랜드·차명·연식·등급으로 차종(승용차와 오토바이·스쿠터 같은 이륜차)의 제원(배기량·연비·치수·타이어·소모품 규격 등)과 사양·등급 후보를 조회합니다. 차명만 넣어도 되고, 차명을 비우면 브랜드·차종 목록을 무료로 돌려줍니다. 차명·등급 표기가 자료마다 달라도(`아반테`/`아반떼`, `K5 하이브리드`/`K5`, `520i`/`5시리즈`) 가장 비슷한 차종을 찾습니다. 확신이 높으면 그 차종의 제원과 함께 `추천`(`자동선택: true`)을, 확신이 낮으면 제원 없이 `추천.대안`만 돌려주며 이때는 과금되지 않습니다. 차명에 등급·연식·좌석을 함께 넣을 수 있습니다(`파나메라 gts 4인승 19년식`, `PANAMERA GTS 19년`). 입력한 연식·등급을 우선하며 좌석 수는 확인 가능한 차량 사양과 일치해야 합니다. 근접 연식을 선택하면 반환 연식과 안내를 확인하세요. 지정 등급을 찾지 못하거나 확신이 낮으면 제원 없이 무료 후보만 반환하며, 유사 차량이 전혀 없으면 없음 오류로 응답하고 과금하지 않습니다. 별도 연식·등급과 문장 조건이 충돌하면 입력 오류입니다. 값은 표준 표기로만 내려갑니다(차체형상: 세단·SUV·MPV 등과 스쿠터·언더본·네이키드·스포츠바이크·투어링바이크·크루저·어드벤처·오프로드·클래식바이크).

> 읽기 전용 / read-only · 외부 조회 없음 / no external fetch · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `maker` | `string` | 선택 / optional | 브랜드. 예: 현대, 기아, BMW, 렉서스 |
| `model` | `string` | 선택 / optional | 차명. 예: 아반떼, 더 뉴 K5, 그랜저 하이브리드, 520i. 비우면 목록 조회 |
| `modelYear` | `string` | 선택 / optional | 연식 2자리 또는 4자리. 예: 19, 2019. 차명에 넣은 연식과 같아야 합니다. |
| `trim` | `string` | 선택 / optional | 등급·트림. 예: 프레스티지 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_model_info","arguments":{"maker":"현대","model":"아반떼","modelYear":"2024"}}}
```

차명을 비운 목록 응답의 `차종목록[]` 에는 차종마다 `연식별등급`(연식 → 등급 배열)이 함께 나가 등급을 골라 다시 조회할 수 있습니다.

제원 응답에는 공식 이미지가 있으면 `data.이미지`(주소·보기 종류·연식·등급·색상)가, 없으면 `data.대표이미지`(모델 대표 이미지, AI 편집)가 들어갑니다. 제원이 없는 차종은 "해당 차종을 찾을 수 없습니다" 안내와 함께 `data.대표이미지`만 들어갈 수 있습니다. `대표이미지` 의 `출처`(원본·원본주소·저작자·라이선스)는 원본 이미지의 라이선스에 따라 함께 표시해야 합니다.
The response carries `data.이미지` (official images) when available, otherwise `data.대표이미지` (a representative model image, AI-edited). For a model with no spec data, `data.대표이미지` alone may accompany the not-found notice. Show its `출처` (original, source URL, author, license) as the original image license requires.

응답의 `제원` 은 값이 있는 항목만 담고, 항목 이름은 한글입니다(`제조사`, `차명`, `연식`, `등급`, `배기량`, `복합연비`, `전장`, `전륜타이어` 등). 표기 차이로 찾았거나 등급을 대신 골랐으면 `안내` 와 `추천`/`등급후보` 가 함께 나갑니다.

타이어는 등급에 따라 순정 규격이 갈릴 수 있어 한 규격을 확정처럼 주지 않고 `제원.추천타이어`(`{전륜, 후륜, 기준}`), `제원.등급별타이어`(`[{등급, 전륜, 후륜}]`, 규격이 갈릴 때만), `제원.타이어옵션`, `제원.타이어안내` 를 함께 줍니다. `추천타이어` 의 `기준` 이 `등급 확정` 이면 그 등급의 순정 규격이고, 등급이 없거나 부정확하면 같은 연식·엔진의 선택 규격 중 상위 사양(가장 큰 휠) 기준 추정값입니다. 같은 `제원` 이 `req_vehicle_register_doc`·`get_vehicle_register_doc` 결과에도 항상 함께 옵니다.

Tire sizes can differ by trim, so instead of presenting one size as certain the response also carries `제원.추천타이어` (`{전륜, 후륜, 기준}`), `제원.등급별타이어` (`[{등급, 전륜, 후륜}]`, only when sizes differ), `제원.타이어옵션` and `제원.타이어안내`. When `기준` is `등급 확정` the size is the factory size of that trim; otherwise it is an estimate from the top specification (largest wheel) among the sizes for the same year and engine. The same `제원` always accompanies the `req_vehicle_register_doc` / `get_vehicle_register_doc` result.

Responses include `차종` (brand, group, model), `제원` (only filled fields, Korean keys), and — when the input was matched by similarity or the trim was substituted — `안내`, `추천` (`{입력, 자동선택, 대안}`), and `제원.등급후보`.

차량정보는 공백·대소문자가 다른 동일 등급을 우선해 찾으며 연식·사양이 다른 차량은 구분합니다. 기존 `안내`에서 연식·사양 대체, 사양 충돌, 국내 출시 여부 확인 보류, 일부 제원의 추가 검증 상태를 확인할 수 있습니다. 국내 미출시가 확인된 차량은 해외 자료 기준이며 100% 정확성을 보장하지 않는다는 안내가 추가됩니다. 반환된 연식·등급과 안내를 확인하세요. 입력·응답 구조와 과금 방식은 유지됩니다.

Vehicle information prioritizes the same trim across spacing and case variations while distinguishing model years and specifications. The existing `안내` notice can describe year/specification substitutions, conflicting specifications, unverified Korean-market availability, or specifications still under review. Confirmed non-Korean-market vehicles receive an additional notice that overseas data does not guarantee 100% accuracy. Check the returned year, trim and notices. Request/response shapes and billing behavior remain unchanged.

<a id="vehicle-catalog"></a>

### `vehicle_catalog` — 차량목록 조회

List Korean-market vehicles as flat rows of brand, model, model year and trim (with front/rear tire and wheel size when known). Pass only `maker` to get that brand's full list, or nothing for every vehicle. Up to 10,000 rows per call; pass the response's `다음오프셋` as `offset` to continue. If no model name matches exactly, models containing the text are returned with a `안내` notice. Pass a row's `제원관리번호` as `specId` to get only that vehicle in `차량` (other filters are ignored). Free of charge: no points are deducted. Input errors (including unknown brands) and server errors are returned as errors.

제조사·차명·연식·등급 단위의 평면 차량 목록을 돌려줍니다(타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기 포함). 제조사만 넣으면 그 제조사의 전체 목록, 모두 비우면 전체 차량 목록입니다. 한 번에 최대 10,000건이며 응답의 `다음오프셋`을 `offset`으로 넘겨 이어 받습니다. 차명이 정확히 일치하지 않으면 그 글자가 들어간 차명으로 찾고 `안내`에 적습니다. 각 행의 `제원관리번호`를 `specId`로 넣으면 그 한 건만 `차량`으로 받습니다(다른 조건은 무시). 무료이며 포인트가 차감되지 않습니다. 입력 오류(알 수 없는 브랜드 포함)·서버 오류는 오류로 응답합니다.

> 읽기 전용 / read-only · 외부 조회 없음 / no external fetch · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `maker` | `string` | 선택 / optional | 브랜드. 예: 현대, 테슬라, BMW |
| `model` | `string` | 선택 / optional | 차명. 예: 그랜저, 모델 Y |
| `modelYear` | `string` | 선택 / optional | 연식. 예: 2026, 26 |
| `trim` | `string` | 선택 / optional | 등급 |
| `tireOnly` | `boolean` | 선택 / optional | true 면 타이어 규격이 있는 차량만 |
| `limit` | `integer` | 선택 / optional | 1~10,000, 기본 1,000 |
| `offset` | `integer` | 선택 / optional | 건너뛸 건수. 응답의 `다음오프셋` |
| `specId` | `integer` | 선택 / optional | 제원관리번호. 넣으면 그 한 건만 돌려줌(다른 조건 무시) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_catalog","arguments":{"maker":"테슬라","limit":10000}}}
```

응답: `차량목록[]`(`제원관리번호`·`제조사`·`차명`·`연식`·`등급`·`항목수`·`타이어있음`, 있으면 `전륜타이어`·`후륜타이어`·`휠크기`), `총건수`, 다음 페이지가 있으면 `다음오프셋`, 필요하면 `안내`. `specId`를 넣으면 같은 모양의 한 건이 `차량`으로 오고, 없는 번호면 `안내`만 옵니다.

Response: `차량목록[]` (spec ID, brand, model, year, trim, field count, tire flag, and tire/wheel sizes when present), `총건수` (total), `다음오프셋` when more rows exist, and `안내` when relevant. With `specId`, one row of the same shape comes back in `차량`; an unknown ID returns only `안내`.

<a id="parcel-tracking"></a>

### `parcel_tracking` — 택배 배송조회

Track a Korean parcel in real time by carrier code and tracking number.

택배사 코드와 운송장번호를 지정해 실시간 배송현황을 조회합니다. 결과는 저장하지 않고 매 호출마다 즉시 조회합니다. carrier 코드 예: cj(CJ대한통운), hanjin(한진택배), lotte(롯데택배), logen(로젠택배), epost-domestic(우체국택배) 등 — 전체 목록은 /rest/parcel_tracking_carriers(무료)에서 확인할 수 있고, 택배사를 모르면 parcel_tracking_auto Tool로 자동판별 조회하세요.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `carrier` | `string` | **필수 / required** | 택배사 코드 (예: cj, hanjin, lotte, logen, epost-domestic) |
| `trackingNumber` | `string` | **필수 / required** | 운송장번호 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"parcel_tracking","arguments":{"carrier":"<carrier>","trackingNumber":"<trackingNumber>"}}}
```

<a id="parcel-tracking-auto"></a>

### `parcel_tracking_auto` — 택배 배송조회(자동)

Track a Korean parcel in real time with automatic carrier detection from the tracking number alone.

택배사 지정 없이 운송장번호만으로 택배사를 자동 판별해 실시간 배송현황을 조회합니다. 택배사를 이미 아는 경우에는 parcel_tracking Tool이 더 정확합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `trackingNumber` | `string` | **필수 / required** | 운송장번호 (택배사 지정 없이 형식만으로 자동 판별) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"parcel_tracking_auto","arguments":{"trackingNumber":"<trackingNumber>"}}}
```

<a id="check-email-valid"></a>

### `check_email_valid` — 이메일 유효성 검사

Validate whether an email address is real and deliverable.

이메일 주소의 유효성 여부를 검사합니다. 회원가입 입력값 검증, 발송 전 리스트 정제 등에 사용합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `email` | `string` | **필수 / required** | 이메일 주소 (예: hong@example.com) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"check_email_valid","arguments":{"email":"<email>"}}}
```

<a id="check-phone-valid"></a>

### `check_phone_valid` — 전화번호 유효성 검사

Validate whether a phone number is in service.

전화번호의 유효성 여부를 검사합니다. 국내 번호는 0으로 시작하는 형식(예: 01012341234) 그대로 입력하면 되고, 해외 번호는 + 국가코드 형식으로 입력합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `number` | `string` | **필수 / required** | 전화번호 (예: 01012341234, 해외는 +국가코드 형식) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"check_phone_valid","arguments":{"number":"<number>"}}}
```

<a id="check-spam-number"></a>

### `check_spam_number` — 스팸/광고/범죄 전화번호 조회

Check whether a phone number has been reported for spam, advertising, or criminal use in Korea.

스팸/광고/범죄에 사용된 전화번호인지 조회합니다. 수신 전화 필터링, 이상 거래 탐지 등에 사용합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `number` | `string` | **필수 / required** | 전화번호 (예: 01012341234) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"check_spam_number","arguments":{"number":"<number>"}}}
```

<a id="holiday-info"></a>

### `holiday_info` — 공휴일 조회

Look up Korean public holidays for a given year and month.

해당 년월의 대한민국 공휴일 정보를 조회합니다. 영업일 계산, 일정 관리 등에 사용합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `year` | `string` | **필수 / required** | 조회 년도 (1900 ~ 2200, 예: 2024) |
| `month` | `string` | **필수 / required** | 조회 월 (1 ~ 12, 예: 02) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"holiday_info","arguments":{"year":"<year>","month":"<month>"}}}
```

<a id="search-juso"></a>

### `search_juso` — 도로명주소 조회

Search Korean road-name addresses by keyword.

지번 또는 도로명 키워드로 도로명 주소를 검색합니다. 페이지당 10건씩 반환되며 total_count 필드로 전체 검색결과 개수를 확인할 수 있습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `juso` | `string` | **필수 / required** | 검색할 주소 키워드 (지번, 도로명. 예: 디지털로) |
| `page` | `string` | 선택 / optional | 검색 결과 조회 페이지 (기본값 1, 페이지당 10건) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_juso","arguments":{"juso":"<juso>"}}}
```

<a id="info"></a>

### `info` — 계정 정보 조회

Check your APICK account balance and status. Paid tools run only on points topped up on apick.app; top up at https://apick.app/charge when the balance is low. With a registered card, APICK tops up automatically when the balance drops below your threshold.

현재 인증 키에 연결된 APICK 계정의 잔여 포인트와 계정 상태 정보를 조회합니다. 무료입니다. 유료 Tool은 apick.app에서 충전한 포인트로만 실행됩니다. 잔여가 부족하면 https://apick.app/charge 에서 충전하세요. 카드 자동결제를 등록하면 잔여가 기준 포인트 아래로 내려갈 때 자동 충전됩니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

_No parameters. 파라미터 없음._

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"info","arguments":{}}}
```

---

<a id="bid-notice"></a>

### `bid_notice` — 입찰 공고 분석

Analyze Korean public-sector bid notices: budget bands, agencies, industries, closing urgency and largest opportunities.

공공기관 입찰공고를 모아 예산구간·발주기관·업종 분포, 마감 임박 공고, 규모 상위 공고를 분석합니다. bizType 미지정 시 용역(Servc)이며, bidNtceNo만 주면 공고번호로 조회합니다. startDate·endDate는 YYYYMMDD 또는 YYYYMMDDHHMM 입니다. 응답은 summary·distribution·deadlines·largest·insights 이며 공고 원문 목록은 제공하지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizType` | `string` (물품 / 공사 / 용역 / 외자) | 선택 / optional | 업무구분 (물품·공사·용역·외자, 기본 용역) |
| `startDate` | `string` | 선택 / optional | 조회 시작일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `endDate` | `string` | 선택 / optional | 조회 종료일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `bidNtceNo` | `string` | 선택 / optional | 입찰공고번호 (지정 시 공고번호로 조회) |
| `indstrytyCd` | `string` | 선택 / optional | 업종코드 (선택) |
| `pageNo` | `integer` | 선택 / optional | 페이지 번호 (기본 1) |
| `numOfRows` | `integer` | 선택 / optional | 페이지당 결과 수 (기본 10, 최대 999) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"bid_notice","arguments":{"bizType":"<bizType>","startDate":"<startDate>","endDate":"<endDate>","bidNtceNo":"<bidNtceNo>","indstrytyCd":"<indstrytyCd>","pageNo":1,"numOfRows":1}}}
```

<a id="bid-award"></a>

### `bid_award` — 낙찰 경쟁 분석

Analyze Korean public-sector award results: success-rate distribution and averages, winner concentration, low-rate notices.

공공기관 낙찰 결과를 모아 평균·중위 낙찰률, 낙찰률 분포, 업체별 낙찰 점유와 집중도(HHI), 저가 낙찰 공고를 분석합니다. 응답은 summary·distribution·competitors·low_rate·insights 이며 원문 목록은 제공하지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizType` | `string` (물품 / 공사 / 용역 / 외자) | 선택 / optional | 업무구분 (물품·공사·용역·외자, 기본 용역) |
| `startDate` | `string` | 선택 / optional | 조회 시작일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `endDate` | `string` | 선택 / optional | 조회 종료일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `bidNtceNo` | `string` | 선택 / optional | 입찰공고번호 (지정 시 공고번호로 조회) |
| `indstrytyCd` | `string` | 선택 / optional | 업종코드 (선택) |
| `pageNo` | `integer` | 선택 / optional | 페이지 번호 (기본 1) |
| `numOfRows` | `integer` | 선택 / optional | 페이지당 결과 수 (기본 10, 최대 999) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"bid_award","arguments":{"bizType":"<bizType>","startDate":"<startDate>","endDate":"<endDate>","bidNtceNo":"<bidNtceNo>","indstrytyCd":"<indstrytyCd>","pageNo":1,"numOfRows":1}}}
```

<a id="rtms-trade"></a>

### `rtms_trade` — 매매 시장 분석

Analyze Korean apartment sale transactions into per-complex and per-area price statistics, direct-deal and cancellation shares, and price outliers.

지역·월별 매매 실거래를 단지·면적대·가격대·층별로 집계해 ㎡당 중위가, 거래량, 직거래·해제 비중, 시세 이탈 거래를 분석합니다. propertyType: apt 아파트, rh 연립다세대, sh 단독다가구, offi 오피스텔. 응답은 summary·distribution·complexes·anomalies·insights 이며 거래 원문 목록은 제공하지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `lawdCd` | `string` | **필수 / required** | 지역코드 (법정동코드 앞 5자리, 예: 11110) |
| `dealYmd` | `string` | **필수 / required** | 계약년월 (YYYYMM, 예: 202601) |
| `propertyType` | `string` (apt / rh / sh / offi) | 선택 / optional | 부동산 유형 (기본 apt) |
| `pageNo` | `integer` | 선택 / optional | 페이지 번호 (기본 1) |
| `numOfRows` | `integer` | 선택 / optional | 페이지당 결과 수 (기본 10, 최대 1000) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"rtms_trade","arguments":{"lawdCd":"<lawdCd>","dealYmd":"<dealYmd>","propertyType":"<propertyType>","pageNo":1,"numOfRows":1}}}
```

<a id="rtms-rent"></a>

### `rtms_rent` — 전월세 시장 분석

Analyze Korean rent transactions into jeonse share, deposit and monthly-rent bands, annual-rent-to-deposit ratio, renewal share, and jeonse ratio against same-complex sale prices.

지역·월별 전월세 실거래를 집계해 전세 비중, 보증금·월세 분포, 보증금 대비 연월세 비율, 갱신 계약 비중을 분석하고 같은 단지 매매가로 전세가율을 계산합니다. 응답은 summary·distribution·complexes·jeonse_ratio·insights 입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `lawdCd` | `string` | **필수 / required** | 지역코드 (법정동코드 앞 5자리, 예: 11110) |
| `dealYmd` | `string` | **필수 / required** | 계약년월 (YYYYMM, 예: 202601) |
| `propertyType` | `string` (apt / rh / sh / offi) | 선택 / optional | 부동산 유형 (기본 apt) |
| `pageNo` | `integer` | 선택 / optional | 페이지 번호 (기본 1) |
| `numOfRows` | `integer` | 선택 / optional | 페이지당 결과 수 (기본 10, 최대 1000) |
| `includeTrade` | `boolean` | 선택 / optional | 같은 단지 매매가와 비교한 전세가율(jeonse_ratio) 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"rtms_rent","arguments":{"lawdCd":"<lawdCd>","dealYmd":"<dealYmd>","propertyType":"<propertyType>","pageNo":1,"numOfRows":1}}}
```

<a id="app-reviews"></a>

### `app_reviews` — 앱 리뷰 조회

Get App Store app metadata and customer reviews (Apple iTunes) by numeric app id.

앱스토어 앱 정보(평점·가격·장르)와 고객 리뷰를 함께 돌려줍니다. country 기본 kr, page 로 리뷰 페이지를 넘깁니다(최대 10).

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `appId` | `string` | **필수 / required** | 앱스토어 앱 ID (숫자) |
| `country` | `string` | 선택 / optional | 국가 코드 (기본 kr) |
| `page` | `integer` | 선택 / optional | 리뷰 페이지 (기본 1, 최대 10) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"app_reviews","arguments":{"appId":"<appId>","country":"<country>","page":1}}}
```

<a id="email-risk-batch"></a>

### `email_risk_batch` — 이메일 위험도 일괄 검사

Check up to 100 email addresses at once and return syntax, disposable, free and role-account flags with a risk level.

이메일 주소 목록을 한 번에 100건까지 받아 형식·일회용 메일·무료 메일·공용 주소 여부와 위험 등급(high·medium·low)을 돌려줍니다. 도메인 목록으로 판정하며 메일 서버 조회는 하지 않습니다. 호출당 20P, 실패하면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `emails` | `string` | **필수 / required** | 이메일 주소를 줄바꿈 또는 쉼표로 구분해 최대 100건 (예: a@example.com, b@example.com) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"email_risk_batch","arguments":{"emails":"a@example.com, b@example.com"}}}
```

<a id="vehicle-emission"></a>

### `vehicle_emission` — 배출가스 인증정보 조회

Look up Korean vehicle emission certification details by emission certification number.

배출가스인증번호로 인증일·차명·제조사·제작국가·연료·배출가스차종·배기량·엔진출력·변속기·공차중량·총중량과 인증 이력을 조회합니다. 입력은 차량번호가 아니라 배출가스인증번호이며, 배출가스 등급은 제공하지 않습니다. 호출당 60 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `cert_no` | `string` | **필수 / required** | 배출가스인증번호. 예: KMY-SY-13-24 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_emission","arguments":{"cert_no":"<cert_no>"}}}
```

<a id="vehicle-recall"></a>

### `vehicle_recall` — 자동차 리콜 대상 조회

Check whether a Korean vehicle is subject to recalls or free repair campaigns by plate number or VIN.

차량번호 또는 차대번호(VIN) 중 하나로 리콜·무상점검수리 대상 여부와 건수, 리콜별 내용·시정 기간을 조회합니다. 리콜 대상이 아니면(recall_target=false) 과금되지 않습니다. car_no 와 vin 은 둘 중 하나만 보냅니다. 호출당 60 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `car_no` | `string` | 선택 / optional | 차량번호. 예: 12가3456, 서울12가3456 (vin 과 함께 보내지 않는다) |
| `vin` | `string` | 선택 / optional | 차대번호 17자리. 예: KMHXX00XXXX000000 (car_no 와 함께 보내지 않는다) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_recall","arguments":{"car_no":"<car_no>"}}}
```

<a id="hipass-unpaid"></a>

### `hipass_unpaid` — 하이패스 미납 여부 조회

Check whether a Korean vehicle has unpaid expressway (Hi-pass) tolls by plate number.

차량번호로 고속도로 통행료 미납 대상 여부와 미납 건수를 조회합니다. 미납이 없으면(unpaid_target=false) 과금되지 않습니다. 미납 금액·통행 내역은 제공하지 않습니다. 호출당 60 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `car_no` | `string` | **필수 / required** | 차량번호. 예: 12가3456, 서울12가3456 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"hipass_unpaid","arguments":{"car_no":"<car_no>"}}}
```

<a id="vehicle-tax-calc"></a>

### `vehicle_tax_calc` — 자동차세 계산

Calculate the annual Korean automobile tax for a non-commercial passenger car from engine displacement and vehicle age.

비영업용 승용자동차의 배기량(cc)과 차령으로 연간 자동차세·지방교육세·합계를 계산합니다. 차령 3년차부터 매년 5%씩 최대 50%까지 경감합니다. 연납 공제·감면·영업용 차량은 계산하지 않습니다. 호출당 60 포인트입니다.

> 읽기 전용 / read-only · 외부 조회 없음 / no external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `cc` | `integer` | **필수 / required** | 배기량(cc), 50~10000 |
| `car_age_years` | `integer` | 선택 / optional | 차령(년), 0~40. 생략하면 0 |
| `year` | `integer` | 선택 / optional | 과세연도(YYYY). 생략하면 올해 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_tax_calc","arguments":{"cc":1998,"car_age_years":4}}}
```

<a id="dart-disclosure"></a>

### `dart_disclosure` — 공시 이벤트 분석

Analyze Korean corporate disclosures into event types, per-company density and high-risk timelines.

기업 공시를 유형별(자본변동·인수합병·소송·실적·정기공시 등)로 분류하고 기업별 공시 밀도와 위험 공시 타임라인을 분석합니다. 응답은 `summary`·`distribution`·`timeline`·`high_risk`·`insights` 이며 원문 목록은 제공하지 않습니다. 호출당 50 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `corpCode` | `string` | 선택 / optional | 기업 고유번호 (8자리) |
| `startDate` | `string` | 선택 / optional | 조회 시작일 (YYYYMMDD) |
| `endDate` | `string` | 선택 / optional | 조회 종료일 (YYYYMMDD) |
| `pageNo` | `integer` | 선택 / optional | 페이지 번호 (기본 1) |
| `numOfRows` | `integer` | 선택 / optional | 페이지당 결과 수 (기본 10, 최대 100) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"dart_disclosure","arguments":{"corpCode":"00126380","startDate":"20260101","endDate":"20260331"}}}
```

<a id="dart-company"></a>

### `dart_company` — 기업 스냅샷

Build a Korean company snapshot: profile with listing status and age, recent 90-day disclosure events and risk flags.

기업 개황에 최근 90일 공시 이벤트 요약과 위험 신호를 결합해 상장구분·업력·위험공시를 한 장으로 정리합니다. 응답은 `company`·`recent_events`·`risk_flags`·`insights` 이며 최근 공시 조회가 실패하면 `recent_events` 는 `null` 입니다. 호출당 30 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `corpCode` | `string` | **필수 / required** | 기업 고유번호 (8자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"dart_company","arguments":{"corpCode":"00126380"}}}
```

<a id="dart-financials"></a>

### `dart_financials` — 재무 건전성 분석

Compute Korean company financial health: margins, debt and current ratios, ROE/ROA, year-over-year growth and distress flags.

재무제표 계정에서 영업이익률·순이익률·부채비율·유동비율·ROE·ROA와 전기 대비 성장률을 계산하고 적자·과다부채 신호를 표시합니다. 응답은 `summary`·`metrics`·`distribution`·`flags`·`insights` 이며 계정 원문 목록은 제공하지 않습니다. 호출당 50 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `corpCode` | `string` | **필수 / required** | 기업 고유번호 (8자리) |
| `bsnsYear` | `string` | **필수 / required** | 사업연도 (YYYY, 2015년 이후) |
| `reprtCode` | `string` (11011 / 11012 / 11013 / 11014) | 선택 / optional | 보고서 코드 (11011 사업, 11012 반기, 11013 1분기, 11014 3분기 / 기본 사업) |
| `fsDiv` | `string` (CFS / OFS) | 선택 / optional | 연결(CFS)/개별(OFS) 구분 (기본 CFS) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"dart_financials","arguments":{"corpCode":"00126380","bsnsYear":"2024","reprtCode":"11011"}}}
```

<a id="corp-finance"></a>

### `corp_finance` — 기업 재무정보

Get a company financial package by corporate registration number and year.

요약재무제표·재무상태표·손익계산서를 한 번에 조회하고 부채비율·영업이익률·ROA·ROE·전년 대비 성장률을 계산해 돌려줍니다. 호출당 100 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `crno` | `string` | **필수 / required** | 법인등록번호 (13자리, 하이픈 없이) |
| `bizYear` | `string` | 선택 / optional | 사업연도 (YYYY, 생략하면 가장 최근 연도) |
| `type` | `string` (all / summary / balance / income) | 선택 / optional | 조회 항목 (기본 all=통합) |
| `scope` | `string` (all / consolidated / separate) | 선택 / optional | 연결·별도 구분 (기본 all) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"corp_finance","arguments":{"crno":"<crno>"}}}
```

<a id="geo-standardize"></a>

### `geo_standardize` — 주소 표준화·코드 변환

Normalize a Korean address into standard jibun/road text, administrative codes, coordinates and postal code in one response.

지번·도로명 주소를 표준 표기, 법정동·행정동·지역 코드, 좌표, 우편번호로 한 번에 분해합니다. 주소 대신 19자리 필지번호를 주면 좌표 조회 없이 코드만 만듭니다. 호출당 30 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 지번 또는 도로명 주소. pnu 와 둘 중 하나는 필요합니다. |
| `pnu` | `string` | 선택 / optional | 필지번호 19자리. 주면 좌표 조회 없이 코드와 지번만 만듭니다. |
| `addrType` | `string` (auto / parcel / road) | 선택 / optional | 주소 유형 (기본 auto) |
| `includeZipcode` | `boolean` | 선택 / optional | 우편번호 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_standardize","arguments":{}}}
```

<a id="geo-batch-geocode"></a>

### `geo_batch_geocode` — 대량 주소 좌표 변환

Geocode a list of Korean addresses at once, deduplicating repeats and summarizing successes and failures.

주소 목록을 중복 제거해 최대 50건까지 한 번에 좌표·필지번호·행정코드로 바꾸고 성공·실패를 요약합니다. 엑셀·DB에 쌓인 주소를 한 번에 정리할 때 씁니다. 호출당 40 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `addresses` | `array` | **필수 / required** | 주소 목록. 최대 50건 |
| `addrType` | `string` (auto / parcel / road) | 선택 / optional | 주소 유형 (기본 auto) |
| `dedupe` | `boolean` | 선택 / optional | 중복 주소를 한 번만 조회 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_batch_geocode","arguments":{"addresses":"<addresses>"}}}
```

<a id="geo-reverse"></a>

### `geo_reverse` — 좌표→주소·행정구역

Convert coordinates into jibun and road addresses, postal code and administrative codes.

경위도 좌표를 지번·도로명 주소, 우편번호, 법정동·행정동 코드로 바꿉니다. 지도에서 고른 지점의 주소와 행정구역을 바로 확인할 때 씁니다. 호출당 20 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `x` | `number` | 선택 / optional | 경도 (-180~180). point 를 쓰지 않을 때 필요합니다. |
| `y` | `number` | 선택 / optional | 위도 (-90~90). point 를 쓰지 않을 때 필요합니다. |
| `point` | `string` | 선택 / optional | 좌표 문자열 "경도,위도" (예: 127.025,37.504) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_reverse","arguments":{}}}
```

<a id="geo-address-search"></a>

### `geo_address_search` — 주소 검색·정규화

Search Korean road-name and jibun addresses and return standardized text, parcel number, region code and coordinates.

도로명·지번 주소를 검색해 표준 주소, 필지번호, 지역코드, 좌표로 정리합니다. 도로명과 지번 결과를 합쳐 중복을 제거합니다. 호출당 20 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `query` | `string` | **필수 / required** | 검색어 (예: 테헤란로 152) |
| `category` | `string` (auto / road / parcel) | 선택 / optional | 검색 범위 (기본 auto) |
| `page` | `integer` | 선택 / optional | 페이지 번호 (기본 1) |
| `size` | `integer` | 선택 / optional | 페이지당 결과 수 (기본 10, 최대 20) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_address_search","arguments":{"query":"<query>"}}}
```

<a id="geo-place-search"></a>

### `geo_place_search` — 장소 검색·거리 정렬

Search places by name and enrich each result with category hierarchy, addresses, distance and bearing from an origin.

장소명으로 검색해 분류·주소·좌표를 정리하고, 기준점이 있으면 각 결과의 거리와 방위를 계산해 가까운 순으로 정렬합니다. radius 로 반경 밖 결과를 제외합니다. 호출당 20 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `query` | `string` | **필수 / required** | 장소 검색어 |
| `origin` | `string` | 선택 / optional | 기준점 "경도,위도" (예: 127.025,37.504) |
| `x` | `number` | 선택 / optional | 기준점 경도. origin 대신 사용합니다. |
| `y` | `number` | 선택 / optional | 기준점 위도. origin 대신 사용합니다. |
| `radius` | `number` | 선택 / optional | 반경(m). 주면 반경 밖 결과를 제외합니다. |
| `sort` | `string` (distance / relevance) | 선택 / optional | 정렬 (기본 distance, 기준점이 있을 때만 적용) |
| `page` | `integer` | 선택 / optional | 페이지 번호 (기본 1) |
| `size` | `integer` | 선택 / optional | 페이지당 결과 수 (기본 10, 최대 20) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_place_search","arguments":{"query":"<query>"}}}
```

<a id="geo-admin-code"></a>

### `geo_admin_code` — 행정구역 코드 조회

Extract administrative names and codes (sido, sigungu, eupmyeondong, admin dong, lawd code) from an address or coordinates.

주소나 좌표에서 시도·시군구·읍면동·행정동 이름과 법정동코드·지역코드를 뽑습니다. lawdCd 는 실거래가 조회에 쓰는 지역코드입니다. 호출당 20 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 주소. 좌표와 둘 중 하나는 필요합니다. |
| `x` | `number` | 선택 / optional | 경도 |
| `y` | `number` | 선택 / optional | 위도 |
| `point` | `string` | 선택 / optional | 좌표 문자열 "경도,위도" |
| `addrType` | `string` (auto / parcel / road) | 선택 / optional | 주소 유형 (기본 auto) |
| `includeZipcode` | `boolean` | 선택 / optional | 우편번호 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_admin_code","arguments":{}}}
```

<a id="geo-compare-address"></a>

### `geo_compare_address` — 주소 동일성 판정

Decide whether two Korean addresses refer to the same parcel or building, with distance and text similarity.

두 주소를 각각 좌표로 바꿔 같은 필지·같은 건물인지, 거리와 유사도는 얼마인지 판정합니다. 고객·거래처 주소 중복 정리에 씁니다. 호출당 10 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `addressA` | `string` | **필수 / required** | 첫 번째 주소 |
| `addressB` | `string` | **필수 / required** | 두 번째 주소 |
| `addrType` | `string` (auto / parcel / road) | 선택 / optional | 주소 유형 (기본 auto) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_compare_address","arguments":{"addressA":"<addressA>","addressB":"<addressB>"}}}
```

<a id="geo-measure"></a>

### `geo_measure` — 좌표 거리·면적 측량

Measure segment distances, bearings, total length, polygon area, perimeter, centroid and bounding box from a coordinate list.

좌표 목록의 구간 거리·방위·총길이와 폐합 면적·중심점·경계 상자를 계산합니다. 지도에서 그린 경로나 필지 좌표를 바로 측량할 때 씁니다. 호출당 10 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `coordinates` | `array` | **필수 / required** | 좌표 목록 (최대 200개). ["127.025,37.504", ...] 또는 [[경도,위도], ...] |
| `mode` | `string` (path / polygon) | 선택 / optional | path 길이(기본), polygon 면적·둘레·중심점 |
| `unit` | `string` (m / km) | 선택 / optional | 거리 단위 (기본 m) |
| `matrix` | `boolean` | 선택 / optional | 지점 간 거리 행렬 포함 여부 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_measure","arguments":{"coordinates":"<coordinates>"}}}
```

<a id="geo-geojson-analyze"></a>

### `geo_geojson_analyze` — GeoJSON 면적·포함 분석

Compute area, perimeter, centroid and bounding box of GeoJSON, check whether a point is inside, and return a simplified boundary. GeoJSON

의 면적·둘레·중심점·경계 상자를 계산하고, 지정점 포함 여부와 단순화 경계를 돌려줍니다. 면적은 m²·평·km² 로 함께 제공합니다. 호출당 10 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `geojson` | `object` | **필수 / required** | GeoJSON 객체 (Polygon·MultiPolygon·Feature·FeatureCollection, 1MB 이하) |
| `simplify` | `number` | 선택 / optional | 단순화 허용 오차(m). 0 이면 단순화하지 않습니다. |
| `point` | `string` | 선택 / optional | 포함 여부를 확인할 점 "경도,위도" |
| `x` | `number` | 선택 / optional | 확인점 경도 |
| `y` | `number` | 선택 / optional | 확인점 위도 |
| `includeGeometry` | `boolean` | 선택 / optional | 단순화한 도형 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_geojson_analyze","arguments":{"geojson":"<geojson>"}}}
```

<a id="geo-address-quality"></a>

### `geo_address_quality` — 주소 품질 진단

Score a list of Korean addresses for validity and completeness, grade them, and suggest alternatives for addresses that fail.

주소 목록의 유효성·완성도를 점수와 등급으로 진단하고, 찾지 못한 주소에는 대안 후보를 최대 3건 제시합니다. 고객 주소 데이터 정제에 씁니다. 호출당 30 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `addresses` | `array` | **필수 / required** | 진단할 주소 목록 (최대 20건) |
| `addrType` | `string` (auto / parcel / road) | 선택 / optional | 주소 유형 (기본 auto) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_address_quality","arguments":{"addresses":"<addresses>"}}}
```

<a id="geo-address-autocomplete"></a>

### `geo_address_autocomplete` — 주소 자동완성

Return ranked Korean address candidates for a partial input, merging road-name and jibun results.

입력 중인 주소의 도로명·지번 후보를 합쳐 일치도 순으로 제안합니다. 주소 입력 화면의 자동완성에 씁니다. 호출당 10 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `query` | `string` | **필수 / required** | 입력 중인 주소 (예: 테헤란로) |
| `category` | `string` (auto / road / parcel) | 선택 / optional | 검색 범위 (기본 auto) |
| `size` | `integer` | 선택 / optional | 후보 수 (기본 5, 최대 10) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_address_autocomplete","arguments":{"query":"<query>"}}}
```

<a id="geo-district-boundary"></a>

### `geo_district_boundary` — 행정구역 경계·면적 분석

Look up an administrative district boundary and compute its area, perimeter, centroid and bounding box with an optional simplified GeoJSON.

시도·시군구·읍면동 경계를 받아 면적·둘레·중심점·경계 상자를 계산하고 단순화한 GeoJSON 을 돌려줍니다. 정점이 3000개를 넘으면 자동으로 단순화합니다. 호출당 20 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `query` | `string` | **필수 / required** | 행정구역 이름 또는 코드 (예: 강남구, 11680) |
| `level` | `string` (L1 / L2 / L3 / L4) | 선택 / optional | 행정구역 단계. 생략하면 이름으로 추정합니다. |
| `simplify` | `number` | 선택 / optional | 단순화 허용 오차(m) |
| `includeGeometry` | `boolean` | 선택 / optional | 단순화한 경계 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_district_boundary","arguments":{"query":"<query>"}}}
```

<a id="geo-neighborhood"></a>

### `geo_neighborhood` — 주변 생활시설 분석

Analyze daily-life facilities around an address or coordinate by category, with nearest lists and average distance within a radius.

기준 주소·좌표 반경 안의 편의점·지하철역·학교·병원·약국 등을 분류별로 찾아 가까운 순서와 평균 거리로 요약합니다. 상권·입지 분석에 씁니다. 호출당 40 포인트입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 기준 주소. 좌표와 둘 중 하나는 필요합니다. |
| `x` | `number` | 선택 / optional | 기준점 경도 |
| `y` | `number` | 선택 / optional | 기준점 위도 |
| `point` | `string` | 선택 / optional | 기준점 "경도,위도" |
| `radius` | `number` | 선택 / optional | 반경(m). 기본 500 |
| `categories` | `array` | 선택 / optional | 분류 이름 목록 (최대 6개). 생략하면 편의점·지하철역·학교·병원·약국 |
| `limit` | `integer` | 선택 / optional | 분류별 가까운 시설 수 (기본 5, 최대 10) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_neighborhood","arguments":{}}}
```

<a id="geo-site-score"></a>

### `geo_site_score` — 입지 종합 점수

Score an address or coordinate for site selection by combining daily-infrastructure accessibility, category diversity and address confidence into a 0-100 score with components and grade.

주소 또는 좌표를 생활 인프라 접근성·분류 다양성·주소 신뢰도로 점수화해 0~100 점수와 구성 항목·등급으로 돌려줍니다. 후보지 여러 곳을 같은 기준으로 비교할 때 씁니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 기준 주소. 좌표와 둘 중 하나는 필요합니다. |
| `x` | `number` | 선택 / optional | 기준점 경도 |
| `y` | `number` | 선택 / optional | 기준점 위도 |
| `point` | `string` | 선택 / optional | 기준점 "경도,위도" |
| `radius` | `number` | 선택 / optional | 반경(m). 기본 800 (100~2000) |
| `categories` | `array` | 선택 / optional | 분류 이름 목록 (최대 6개). 생략하면 편의점·지하철역·학교·병원·약국 |
| `limit` | `integer` | 선택 / optional | 분류별로 함께 돌려줄 가까운 시설 수 (기본 3, 0이면 생략) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_site_score","arguments":{"address":"서울특별시 구로구 디지털로 33길 12"}}}
```

<a id="geo-address-cleanup"></a>

### `geo_address_cleanup` — 주소록 중복·권역 정비

Group an address list into real sites and report duplicate rate, district distribution and unmatched addresses with alternatives.

여러 표기가 섞인 주소록을 실제 지점 단위로 묶고 중복률·권역 분포·찾지 못한 주소와 대안을 돌려줍니다. 지점·고객 주소록을 정리할 때 씁니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `addresses` | `array` | **필수 / required** | 정리할 주소 목록 (최대 50건). 줄바꿈 문자열 또는 JSON 배열 |
| `addrType` | `string` (auto / parcel / road) | 선택 / optional | 주소 유형. 기본 auto |
| `includeSuggestions` | `boolean` | 선택 / optional | 찾지 못한 주소의 대안 후보 포함 여부 (기본 true, 최대 10건 조회) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"geo_address_cleanup","arguments":{"addresses":["서울 구로구 디지털로33길 12","서울특별시 구로구 디지털로33길 12"]}}}
```

<a id="registry-realestate-search"></a>

### `registry_realestate_search` — 부동산 등기 검색

Find real estate registry targets in Korea by road/lot address or 14-digit property number.

주소 또는 부동산고유번호로 등기부등본 열람·발급 대상을 찾습니다. 특정 대상을 발급하려면 결과 targets의 pin(부동산고유번호)을 registry_realestate_jobs_create에 전달하세요. 결과가 없어도 검색이 정상으로 끝나면 40P가 차감되고, 실패하면 0P입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `query` | `string` | **필수 / required** | 주소(도로명·지번) 또는 부동산고유번호 14자리 |
| `page` | `integer` | 선택 / optional | 결과 쪽 번호(1~50, 쪽당 10건, 쪽마다 40P). 응답 `has_next`가 true면 다음 쪽 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_realestate_search","arguments":{"query":"<query>"}}}
```

<a id="registry-corporate-search"></a>

### `registry_corporate_search` — 법인 등기 검색

Find corporate registry targets in Korea by 13-digit corporate registration number, 10-digit business number, or company name.

법인등록번호·사업자등록번호 또는 상호(`corp_name`)와 관할 등기소로 법인 등기 대상을 찾습니다. 상호로 찾으면 `same_name_total`(같은 상호 등기 수)·`same_name_active`(그중 살아 있는 등기 수)로 설립 전 상호 중복을 확인할 수 있고, 이때는 `index` 대신 `targets` 의 `corp_reg_no` 로 접수합니다. 개인사업자·미등록이면 결과가 없으며, 검색이 정상으로 끝났으면 결과가 없어도 40P가 차감됩니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `corp_reg_no` | `string` | 선택 / optional | 법인등록번호 13자리(하이픈 제외) |
| `biz_no` | `string` | 선택 / optional | 사업자등록번호 10자리(하이픈 제외). corp_reg_no가 없을 때 사용 |
| `corp_name` | `string` | 선택 / optional | 찾을 상호(한글·숫자 1~50글자). 번호를 모를 때 보냅니다. 영문은 등기된 한글 표기로 바꿔 보내세요(예: LG전자 → 엘지전자). 3글자 이하는 상호가 같은 등기만, 4글자 이상은 그 상호로 시작하는 등기까지 찾습니다 |
| `registry_office` | `string` | 선택 / optional | 관할 등기소의 전체 이름이나 한 곳만 가리키는 이름(예: 서울중앙지방법원 등기국, 분당등기소). corp_name과 함께 보냅니다. 생략하면 전국에서 찾습니다 |
| `page` | `integer` | 선택 / optional | 쪽 번호(쪽당 10건). 번호 검색은 생략하면 전체를, 상호 검색은 생략하면 1쪽을 받습니다. 쪽마다 검색 1건으로 과금됩니다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_corporate_search","arguments":{"corp_name":"예시상사","registry_office":"분당등기소"}}}
```

<a id="registry-realestate-jobs-create"></a>

### `registry_realestate_jobs_create` — 부동산 등기 열람·발급

View and issue a real estate registry certificate in one call.

검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 조회를 하지 않으면 환급되지 않고, 접수 후 24시간이 지난 조회는 환급되지 않습니다. 이미 발급한 PDF는 응답 헤더 X-Apick-Job-Id 를 job_id 로 POST /rest/registry_jobs/:job_id/download 에 보내 다시 받을 수 있습니다(건당 30P, 횟수 제한 없음).

> 과금 / billable · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `query` | `string` | 선택 / optional | 검색에 사용한 주소 또는 부동산고유번호 |
| `pin` | `string` | 선택 / optional | 부동산고유번호 14자리. 특정 대상을 정확히 받으려면 권장 |
| `index` | `integer` | 선택 / optional | 주소(query) 접수 때 입력 주소와 맞는 결과 중 순번(1부터), 기본 1(맨 위) |
| `usage` | `string` (view / issue / transfer-gov24 / transfer-court) | 선택 / optional | 열람(view)·발급(issue) 등, 기본 view |
| `record_scope` | `string` (all / part) | 선택 / optional | 전부(all)·일부(part), 기본 all |
| `include_cancelled` | `boolean` | 선택 / optional | 말소사항 포함 여부, 기본 true. false면 현재 유효사항만 |
| `publish_resident_no` | `boolean` | 선택 / optional | 주민등록번호 공개 여부, 기본 false |
| `extras` | `object` | 선택 / optional | { joint_collateral: false }를 보내면 공동담보목록이 온라인 발급 한도를 넘을 때만 빼고 발급. 기본은 포함 |
| `idempotency_key` | `string` | 선택 / optional | 중복 결제 방지 키. 같은 키로 다시 호출하면 기존 작업의 PDF를 받습니다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_realestate_jobs_create","arguments":{}}}
```

<a id="registry-corporate-jobs-create"></a>

### `registry_corporate_jobs_create` · `email_risk_batch` — 법인 등기 열람·발급

View and issue a corporate registry certificate in one call.

법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 조회를 하지 않으면 환급되지 않고, 접수 후 24시간이 지난 조회는 환급되지 않습니다. 이미 발급한 PDF는 응답 헤더 X-Apick-Job-Id 를 job_id 로 POST /rest/registry_jobs/:job_id/download 에 보내 다시 받을 수 있습니다(건당 30P, 횟수 제한 없음).

> 과금 / billable · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `corp_reg_no` | `string` | 선택 / optional | 법인등록번호 13자리 |
| `biz_no` | `string` | 선택 / optional | 사업자등록번호 10자리(corp_reg_no가 없을 때) |
| `index` | `integer` | 선택 / optional | 검색 결과 행 번호(1부터), 기본 1 |
| `usage` | `string` (view / issue) | 선택 / optional | 열람(view)·발급(issue), 기본 view |
| `include_cancelled` | `boolean` | 선택 / optional | 말소사항 포함 여부, 기본 true. false면 현재 유효사항만 |
| `include_branches` | `boolean` | 선택 / optional | 지점/분사무소 포함 여부, 기본 true. 과다등기면 false로 빼고 다시 접수 |
| `include_managers` | `boolean` | 선택 / optional | 지배인/대리인 포함 여부, 기본 true. 과다등기면 false로 빼고 다시 접수 |
| `overload_fallback` | `boolean` | 선택 / optional | 지점/분사무소·지배인/대리인 중 하나만 선택할 수 있는 법인의 처리. 기본은 실패 처리, true면 가능한 항목만 남겨 발급 |
| `idempotency_key` | `string` | 선택 / optional | 중복 결제 방지 키. 같은 키로 다시 호출하면 기존 작업의 PDF를 받습니다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_corporate_jobs_create","arguments":{}}}
```

<a id="debarred-company"></a>

### `debarred_company` — 부정당제재 업체 조회

Check whether a Korean business registration number currently has active debarment sanctions in public procurement, with sanction details. 사업자등록번호로 조회 시점에 유효한 부정당제재 여부를 확인합니다. 만료·해제 이력은 제공하지 않으며, 제재가 없으면 no_active_sanctions 로 정상 응답합니다. 응답은 business_no·checked_at·status·count·sanctions(number·name·agency·start_date·end_date·basis) 입니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizno` | `string` | **필수 / required** | 사업자등록번호 10자리 (하이픈 허용) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"debarred_company","arguments":{"bizno":"<bizno>"}}}
```

<a id="building-use-check"></a>

### `building_use_check` — 건물 용도 확인(주거용·근생 여부)

Check from the Korean building register whether a building or unit is residential (house/apartment) or a neighborhood facility/officetel. 건축물대장의 주용도로 주거용(단독·공동주택)인지, 근린생활시설(근생)·오피스텔인지 판정합니다. 전세 계약·대출 심사 전에 '근생빌라'를 가려낼 때 씁니다. 동·호를 주면 그 호실의 전유 용도로, 주지 않으면 건물(동)별 주용도로 판정합니다. 주거용이 아니어도(근생·오피스텔) 조회가 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 용도가 비어 있으면 과금되지 않습니다. 한 필지에 주거동과 상가동이 함께 있는데 동을 지정하지 않으면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다. 보일러실·기계실 같은 부속건축물은 판정에서 뺍니다. 건축물대장 기재 용도 기준 판정이며 법률 판단이 아닙니다. 실제 사용 용도·대출·보증 가능 여부는 해당 기관에 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pnu` | `string` | 선택 / optional | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | `string` | 선택 / optional | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | `string` | 선택 / optional | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | `string` | 선택 / optional | 본번(PNU 대신 쓸 때) |
| `ji` | `string` | 선택 / optional | 부번. 없으면 0 |
| `dongNm` | `string` | 선택 / optional | 동 이름. 예: 101동. 주거동·상가동이 함께 있는 단지는 동을 지정해야 판정합니다. 호실 판정 때도 씁니다. |
| `hoNm` | `string` | 선택 / optional | 호 이름. 예: 301호. 주면 그 호실의 전유 용도로 판정합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"building_use_check","arguments":{"pnu":"<pnu>"}}}
```

<a id="registry-owner-match"></a>

### `registry_owner_match` — 등기부 현재 소유자 일치 확인

Check whether a given name is a current owner on an already-issued Korean real-estate registry document. 이미 발급받은 부동산 등기부로, 계약 상대방 이름이 현재 소유자(공유자 포함)와 일치하는지 판정합니다. 전세·매매 계약 전에 집주인 본인 여부를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 일치하지 않아도(아니오) 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약에서 소유자를 읽지 못하면 과금되지 않습니다. 응답에는 소유자 이름을 싣지 않고 일치 여부와 현재 소유자(공유자) 수만 싣습니다. 발급 시점 등기사항증명서의 '주요 등기사항 요약' 기재 기준 판정이며 법률 판단이 아닙니다. 계약 직전에는 최신 등기부로 다시 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |
| `owner_name` | `string` | **필수 / required** | 확인할 이름(개인 이름 또는 법인명). 공백·(주)·주식회사 표기 차이는 무시합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_owner_match","arguments":{"job_id":"<job_id>","owner_name":"<owner_name>"}}}
```

<a id="registry-secured-rights"></a>

### `registry_secured_rights` — 근저당·전세권 잔존 확인(금액 합계)

Check an already-issued Korean real-estate registry for un-cancelled mortgages, jeonse or lease rights and sum their registered amounts. 이미 발급받은 부동산 등기부로 말소되지 않은 근저당권·전세권·임차권이 있는지 판정하고 채권최고액·전세금 합계를 알려 줍니다. 전세 보증금 안전성·선순위 채권을 볼 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 금액은 등기부에 적힌 채권최고액·전세금이며 실제 남은 대출 잔액이 아닙니다. 발급 시점 등기사항증명서의 '주요 등기사항 요약' 기재 기준 판정이며 법률 판단이 아닙니다. 계약 직전에는 최신 등기부로 다시 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_secured_rights","arguments":{"job_id":"<job_id>"}}}
```

<a id="registry-restrictions"></a>

### `registry_restrictions` — 압류·가압류·경매 잔존 확인

Check an already-issued Korean real-estate registry for un-cancelled seizures, provisional seizures, injunctions, auction orders or provisional registrations. 이미 발급받은 부동산 등기부로 말소되지 않은 압류·가압류·가처분·경매개시결정·가등기가 있는지 판정합니다. 신탁 등기가 있으면 따로 알려 줍니다. 전세·매매 계약 전 위험 확인에 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 신탁 등기는 처분 제한 판정과 별도로 detail.trust 로 알려 줍니다. 발급 시점 등기사항증명서의 '주요 등기사항 요약' 기재 기준 판정이며 법률 판단이 아닙니다. 계약 직전에는 최신 등기부로 다시 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_restrictions","arguments":{"job_id":"<job_id>"}}}
```

<a id="pkg-sale-registry-check"></a>

### `pkg_sale_registry_check` — 매매 계약 전 등기부 점검 묶음

One-call pre-purchase check on an already-issued Korean real-estate registry: owner match, mortgages, seizures, trust registration and co-ownership. 이미 발급받은 부동산 등기부 하나로 현재 소유자 일치, 근저당·전세권 잔존(금액 합계), 압류·가압류·경매 잔존, 신탁 등기, 공유(지분) 소유를 한 번에 판정합니다. 등기부를 다시 발급하지 않습니다. 다섯 항목이 모두 판정되면 80P, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(소유자 불일치, 근저당·압류·신탁 잔존, 공유 소유). 등기부 발급은 이 묶음에 포함되지 않으며 정가로 따로 발급합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |
| `owner_name` | `string` | **필수 / required** | 매도인(현재 소유자로 알고 있는 사람) 이름. 공백·(주) 표기 차이는 무시합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pkg_sale_registry_check","arguments":{"job_id":"<job_id>","owner_name":"<owner_name>"}}}
```

<a id="pkg-jeonse-registry-check"></a>

### `pkg_jeonse_registry_check` — 전세 계약 전 등기부 점검 묶음

One-call pre-lease check on an already-issued Korean real-estate registry: owner match, mortgages/jeonse, seizures/auction. 이미 발급받은 부동산 등기부 하나로 현재 소유자 일치, 근저당·전세권 잔존(금액 합계), 압류·가압류·경매 잔존을 한 번에 판정합니다. 등기부를 다시 발급하지 않습니다. 세 항목이 모두 판정되면 50P, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(소유자 불일치, 근저당·압류 잔존). 등기부 발급은 이 묶음에 포함되지 않으며 정가로 따로 발급합니다. 발급 시점 등기사항증명서의 '주요 등기사항 요약' 기재 기준 판정이며 법률 판단이 아닙니다. 계약 직전에는 최신 등기부로 다시 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |
| `owner_name` | `string` | **필수 / required** | 계약 상대방(집주인) 이름. 공백·(주) 표기 차이는 무시합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pkg_jeonse_registry_check","arguments":{"job_id":"<job_id>","owner_name":"<owner_name>"}}}
```

<a id="debarred-check"></a>

### `debarred_check` — 부정당 제재 여부 확인(예/아니오)

Check whether a Korean business (by registration number) is under a public-procurement debarment sanction (yes/no). 사업자등록번호로 공공조달 부정당제재 대상인지 예/아니오로 판정하고 제재 건수를 알려 줍니다. 조달·구매 거래처 등록과 입찰 참가 자격 확인에 씁니다. 제재가 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 조회에 실패하면 과금되지 않습니다. 공공조달 부정당제재 정보 기준이며 법률 판단이 아닙니다. 계약 전에는 나라장터에서 제재 기간을 다시 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizno` | `string` | **필수 / required** | 사업자등록번호 10자리(하이픈 허용) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"debarred_check","arguments":{"bizno":"<bizno>"}}}
```

<a id="registry-trust-check"></a>

### `registry_trust_check` — 신탁 등기 여부 확인

Check an already-issued Korean real-estate registry for an un-cancelled trust registration (yes/no). 이미 발급받은 부동산 등기부로 말소되지 않은 신탁 등기가 있는지 판정합니다. 신탁된 집은 수탁자(신탁회사) 동의 없이 임대·처분할 수 없어, 전세 계약 전에 꼭 확인해야 합니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 발급 시점 등기사항증명서의 '주요 등기사항 요약' 기재 기준 판정이며 법률 판단이 아닙니다. 계약 직전에는 최신 등기부로 다시 확인하세요.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_trust_check","arguments":{"job_id":"<job_id>"}}}
```

<a id="registry-shared-ownership"></a>

### `registry_shared_ownership` — 공유(지분) 소유 여부 확인

Check from an already-issued Korean real-estate registry whether the property is co-owned in shares, and how many holders there are. 이미 발급받은 부동산 등기부로 소유자가 한 명(단독)인지, 여러 명이 지분으로 나눠 가진 공유인지 판정하고 공유자 수를 알려 줍니다. 공유 부동산은 계약에 공유자 동의가 필요합니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 단독(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 소유지분현황을 읽지 못하면 과금되지 않습니다. 명의인 이름은 응답에 싣지 않고 detail.holders 에 수만 알려 줍니다. 발급 시점 등기사항증명서의 '주요 등기사항 요약' 기재 기준 판정이며 법률 판단이 아닙니다. 계약 직전에는 최신 등기부로 다시 확인하세요.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_shared_ownership","arguments":{"job_id":"<job_id>"}}}
```

<a id="building-age-check"></a>

### `building_age_check` — 건물 노후 여부 확인(사용승인 경과 연수)

Check from the Korean building register whether a building is older than a given number of years since use approval (default 30). 건축물대장의 사용승인일로 건물이 기준 연수(기본 30년, years 로 바꿀 수 있음) 이상 지났는지 판정하고 경과 연수와 구조를 알려 줍니다. 매수·담보·보험 심사와 노후 건물 선별에 씁니다. 기준 연수 미만이어도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 사용승인일이 비어 있으면 과금되지 않습니다. 동이 여러 개인데 동마다 결과가 다르면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다. 건축물대장 사용승인일 기준 경과 연수이며 안전진단·재건축 가능 여부 판단이 아닙니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pnu` | `string` | 선택 / optional | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | `string` | 선택 / optional | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | `string` | 선택 / optional | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | `string` | 선택 / optional | 본번(PNU 대신 쓸 때) |
| `ji` | `string` | 선택 / optional | 부번. 없으면 0 |
| `dongNm` | `string` | 선택 / optional | 동 이름. 예: 101동. 동별 결과가 다를 때 지정합니다. |
| `years` | `integer` | 선택 / optional | 기준 연수(1~100). 없으면 30 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"building_age_check","arguments":{"pnu":"<pnu>"}}}
```

<a id="biz-active-check"></a>

### `biz_active_check` — 사업자 정상 영업 확인(예/아니오)

Check whether a Korean business (by registration number) is currently active rather than suspended or closed (yes/no). 사업자등록번호로 지금 정상 영업 중(계속사업자)인지, 휴업·폐업 상태인지 예/아니오로 판정합니다. 거래처 등록·대금 지급·입점 심사 전에 씁니다. 휴업·폐업이어도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 상태를 확인하지 못하면 과금되지 않습니다. 조회 시점의 사업자 상태 기준이며 거래 안전성 보증이 아닙니다. 휴·폐업 신고 직후에는 반영이 늦을 수 있습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizno` | `string` | **필수 / required** | 사업자등록번호 10자리(하이픈 허용) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"biz_active_check","arguments":{"bizno":"<bizno>"}}}
```

<a id="biz-ceo-match"></a>

### `biz_ceo_match` — 사업자 대표자 일치 확인(예/아니오)

Check whether a given name matches the registered representative of a Korean business (yes/no); the name on file is not returned. 사업자등록번호와 대표자 이름으로 등록된 대표자와 일치하는지 예/아니오로 판정합니다. 공동대표는 한 명만 맞아도 일치입니다. 계약 상대방·입점 신청자 확인에 씁니다. 대표자 이름은 응답에 싣지 않습니다. 이름이 달라도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 대표자명이 비어 있으면 과금되지 않습니다. 사업자 정보에 등록된 대표자명과의 대조이며 본인 확인이 아닙니다. 대표자 변경 신고 직후에는 반영이 늦을 수 있습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizno` | `string` | **필수 / required** | 사업자등록번호 10자리(하이픈 허용) |
| `ceo_name` | `string` | **필수 / required** | 확인할 대표자 이름. 띄어쓰기 차이는 무시합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"biz_ceo_match","arguments":{"bizno":"<bizno>","ceo_name":"<ceo_name>"}}}
```

<a id="pkg-partner-onboarding"></a>

### `pkg_partner_onboarding` — 거래처 온보딩 점검 묶음(영업·대표자·제재)

One-call Korean business partner onboarding check: active status, representative name match and public-procurement debarment. 사업자등록번호와 대표자 이름으로 정상 영업(휴·폐업 아님), 대표자 일치, 공공조달 부정당제재 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 세 항목이 모두 판정되면 묶음 가격, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(휴·폐업, 대표자 불일치, 제재 있음). 각 항목은 해당 원천 기록 기준 판정이며 거래 안전성 보증이나 법률 판단이 아닙니다. 항목별 면책 문구를 함께 확인하세요.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizno` | `string` | **필수 / required** | 사업자등록번호 10자리(하이픈 허용) |
| `ceo_name` | `string` | **필수 / required** | 확인할 대표자 이름. 띄어쓰기 차이는 무시합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pkg_partner_onboarding","arguments":{"bizno":"<bizno>","ceo_name":"<ceo_name>"}}}
```

<a id="vehicle-flood-check"></a>

### `vehicle_flood_check` — 침수 이력 확인(예/아니오)

Check whether a Korean vehicle has an insured flood-damage record (yes/no). 차량번호 또는 차대번호로 보험 처리된 침수 사고 이력이 있는지 예/아니오로 판정합니다. 중고차 매입·할부·보험 인수 전에 씁니다. 이력이 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 조회 결과를 받지 못하면 과금되지 않습니다. 보험으로 처리하지 않은 침수는 기록에 없으므로 '아니오'가 침수가 없었다는 보증은 아닙니다. 보험 처리된 침수 사고 기록 기준이며, 보험 처리하지 않은 침수는 나타나지 않습니다. 법률·기술 판단이 아닙니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `car_no` | `string` | 선택 / optional | 차량번호. 예: 12가3456. vin 과 둘 중 하나만 보냅니다. |
| `vin` | `string` | 선택 / optional | 차대번호 17자리. car_no 와 둘 중 하나만 보냅니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_flood_check","arguments":{"car_no":"<car_no>"}}}
```

<a id="vehicle-recall-check"></a>

### `vehicle_recall_check` — 리콜·무상점검 대상 확인(예/아니오)

Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with counts). 차량번호 또는 차대번호로 이 차량이 리콜·무상점검 공지 대상인지 예/아니오로 판정하고 건수와 공지 제목을 알려 줍니다. 중고차 매입·정비 안내에 씁니다. 대상이 아니어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 차량을 찾지 못했거나 조회에 실패하면 과금되지 않습니다. 수리(시정) 완료 여부는 알 수 없습니다. 대상이면 제작사 서비스센터에서 조치 여부를 확인하세요. 자동차리콜센터의 차량별 리콜·무상점검 공지 기준이며, 실제 수리(시정) 완료 여부는 포함하지 않습니다. 제작사 서비스센터에서 조치 여부를 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `car_no` | `string` | 선택 / optional | 차량번호. 예: 12가3456. vin 과 둘 중 하나만 보냅니다. |
| `vin` | `string` | 선택 / optional | 차대번호 17자리. car_no 와 둘 중 하나만 보냅니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_recall_check","arguments":{"car_no":"<car_no>"}}}
```

<a id="pkg-used-car-check"></a>

### `pkg_used_car_check` — 중고차 매입 점검 묶음(침수·리콜)

One-call used-car check for a Korean vehicle: insured flood-damage record and recall/free-inspection notices. 차량번호 또는 차대번호 하나로 침수 이력과 리콜·무상점검 대상 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 두 항목이 모두 판정되면 90P, 한 항목만 판정되면 그 항목만큼만 과금됩니다. 둘 다 실패하면 과금되지 않습니다. summary.flagged 에 '예'(위험)로 나온 항목 키가 들어 있습니다. 각 항목은 해당 원천 기록 기준 판정이며 차량 상태 보증이나 법률 판단이 아닙니다. 항목별 면책 문구를 함께 확인하세요.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `car_no` | `string` | 선택 / optional | 차량번호. 예: 12가3456. vin 과 둘 중 하나만 보냅니다. |
| `vin` | `string` | 선택 / optional | 차대번호 17자리. car_no 와 둘 중 하나만 보냅니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pkg_used_car_check","arguments":{"car_no":"<car_no>"}}}
```

<a id="pkg-vehicle-total-check"></a>

### `pkg_vehicle_total_check` — 자동차 종합 조회 패키지

REST: `POST /rest/pkg_vehicle_total_check` · 요금: 전체 조회 시 180P, 조회된 항목만 과금

One-call Korean vehicle check by plate number: flood record, scrap record, recall notices and unpaid expressway tolls. 차량번호 하나로 침수 이력, 폐차 사고 처리 이력, 리콜·무상점검 대상, 하이패스 미납을 한 번에 조회합니다. 본인 인증 없이 바로 결과를 받고, 조회하지 못한 항목은 과금하지 않습니다. 네 항목이 모두 조회되면 180P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 이력이나 미납이 없어도 조회가 정상으로 끝난 항목은 과금됩니다. summary.flagged 에 확인이 필요한 항목 키가 들어 있습니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `car_no` | `string` | **필수 / required** | 차량번호. 예: 12가3456 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pkg_vehicle_total_check","arguments":{"car_no":"<car_no>"}}}
```

<a id="pkg-realestate-total-check"></a>

### `pkg_realestate_total_check` — 부동산 통합 조회 패키지

REST: `POST /rest/pkg_realestate_total_check` · 요금: 전체 조회 시 230P, 조회된 항목만 과금

One-call Korean property report by address: building profile, seismic design, zoning, land and official price, area sale-price trend and jeonse ratio. 주소 하나로 건물 기본 정보, 내진설계, 지역지구 지정, 토지·공시지가, 지역 매매 시세 추이, 전세가율을 한 번에 조회합니다. 필지번호나 지역코드를 따로 찾을 필요가 없고, 조회하지 못한 항목은 과금하지 않습니다. 여섯 항목이 모두 조회되면 230P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 매매 시세와 전세가율은 해당 시군구의 실거래 신고를 기준으로 계산합니다. 건물이 없는 토지나 거래가 없는 달은 그 항목만 error 로 표시되고 과금되지 않습니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 지번 또는 도로명 주소(최대 200자). pnu 가 없으면 필요합니다. |
| `pnu` | `string` | 선택 / optional | 필지고유번호 19자리. 넣으면 address 대신 씁니다. |
| `dealYmd` | `string` | 선택 / optional | 시세 기준월 YYYYMM. 생략하면 지난달입니다. |
| `complex` | `string` | 선택 / optional | 아파트 단지명 일부. 넣으면 매매 시세를 그 단지로 좁힙니다. |
| `dongNm` | `string` | 선택 / optional | 동 이름. 예: 101동. 동이 여럿인 건물에서 씁니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pkg_realestate_total_check","arguments":{}}}
```

<a id="tax-cert-verify"></a>

### `tax_cert_verify` — 국세 증명서 원본 확인

Verify a Korean tax certificate by the issuance number printed on it. 증명서에 인쇄된 발급번호(14자리)와 등록번호(주민 앞 6자리·사업자 10자리)로 납세증명서·소득금액증명·사업자등록증명 등 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 증명서 원문은 돌려주지 않습니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `cert_no` | `string` | **필수 / required** | 증명서의 발급번호 14자리. 연계문서는 첫 자리 T (예: 20260101123456) |
| `txpr_no` | `string` | **필수 / required** | 등록번호 — 주민등록번호 앞 6자리(개인) 또는 사업자등록번호 10자리 |
| `txpr_clsf` | `string` (01 / 02) | 선택 / optional | 납세자 구분. 01 개인 02 사업자 (기본: 등록번호 길이로 자동 판정) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"tax_cert_verify","arguments":{"cert_no":"<cert_no>","txpr_no":"<txpr_no>"}}}
```

<a id="tax-invoice-third-party-check"></a>

### `tax_invoice_third_party_check` — 전자세금계산서 발급사실 확인

Verify the issuance of a Korean electronic tax invoice or e-statement (제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `splr_no` | `string` | **필수 / required** | 공급자 사업자등록번호 10자리 |
| `dmnr_no` | `string` | **필수 / required** | 공급받는자 등록번호 — 사업자 10자리 또는 주민 13자리 |
| `etan` | `string` | **필수 / required** | 승인번호(24자리 이상, 공백·하이픈 제거 후 사용) |
| `wrt_dt` | `string` | **필수 / required** | 작성일자 YYYYMMDD |
| `sum_amt` | `string` | **필수 / required** | 공급가액(원, 숫자만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"tax_invoice_third_party_check","arguments":{"splr_no":"<splr_no>","dmnr_no":"<dmnr_no>","etan":"<etan>","wrt_dt":"<wrt_dt>","sum_amt":"<sum_amt>"}}}
```

<a id="std-price-commercial"></a>

### `std_price_commercial` — 상가·오피스텔 기준시가

Look up the official standard price of a commercial building unit or officetel in Korea by address. 주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 않은 지역은 count 0으로 응답합니다.

> 읽기 전용 / read-only · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 지번 또는 도로명 주소 (예: 서울특별시 동대문구 장안동 123) — dong·ji를 주지 않으면 필수 |
| `dong` | `string` | 선택 / optional | 법정동코드 10자리. address 대신 ji와 함께 직접 보낼 수 있습니다. |
| `ji` | `string` | 선택 / optional | 번지 (예: 431). address 대신 dong과 함께 직접 보낼 수 있습니다. |
| `ho` | `string` | 선택 / optional | 지번의 호(부번지). 건물을 특정할 때 씁니다. |
| `unit_no` | `string` | 선택 / optional | 호실 번호 (예: 101). 보내면 해당 호실만 돌려줍니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"std_price_commercial","arguments":{}}}
```

<a id="building-std-value"></a>

### `building_std_value` — 건축물 시가표준액 조회

REST: `POST /rest/building_std_value` · 요금: 조회 1회 50P(자료 없음 포함), 입력 오류·실패 0P

Look up the local-tax standard market price of a building unit (officetel, commercial unit, office) in Korea by address or PNU.

주소 또는 PNU(19자리)로 기준연도별 건축물 시가표준액과 연면적을 조회합니다. value_status가 confirmed이면 고시된 금액, calculated이면 빠진 줄을 같은 건물의 고시된 금액으로 계산한 것, provisional이면 고시 전 열람 금액, partial이면 둘이 섞인 것, unchecked이면 빠진 줄이 있는지 확인하지 못한 것, yearly_list이면 서울 지난 연도의 공개 금액입니다. 한 호실이 여러 줄이면 줄별 금액과 합계를 돌려주며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 결과가 없는 경우도 정상 검색으로 과금합니다(입력 오류만 무과금). land_area(대지권 ㎡)를 보내면 개별공시지가 기준 토지분과 합계도 계산합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 도로명 또는 지번 주소 (pnu를 주지 않으면 필수) |
| `pnu` | `string` | 선택 / optional | 필지번호 19자리 (address 대신 사용) |
| `dong` | `string` | 선택 / optional | 건물 동 또는 층 (예: 101동, A동, 7층, 8001) |
| `ho` | `string` | 선택 / optional | 호수 (예: 1401, B-87호, 지하101호) |
| `year` | `integer` | 선택 / optional | 기준연도 4자리 (기본 올해) |
| `land_area` | `number` | 선택 / optional | 대지권 면적 ㎡. 주면 토지분 시가표준액과 합계를 함께 계산합니다. |
| `page` | `integer` | 선택 / optional | items 쪽 번호 (기본 1) |
| `page_size` | `integer` | 선택 / optional | 한 쪽의 items 수 1~5000 (기본 200). 합계는 늘 전체 기준입니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"building_std_value","arguments":{"address":"<address>","ho":"<ho>"}}}
```

<a id="house-market-value"></a>

### `house_market_value` — 주택 시가인정액 조회

REST: `POST /rest/house_market_value` · 요금: 성공 1회 50P, 자료 없음·실패 0P

Look up the recognized market value of a Korean house unit by address or PNU and base date.

주소 또는 PNU(19자리)와 기준일자(취득일자)로 시가인정액을 조회합니다. 취득물건(소재지·전용면적·공동주택가격·고시일자)과 평가기간 내 당해·유사물건, 평가기간 외 내역을 구분해 돌려주며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 과금하지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 선택 / optional | 도로명 또는 지번 주소 (pnu를 주지 않으면 필수). 끝에 동·호를 붙여 보낼 수 있습니다. |
| `pnu` | `string` | 선택 / optional | 필지번호 19자리 (address 대신 사용) |
| `dong` | `string` | 선택 / optional | 건물 동 (예: 101동 또는 101) |
| `ho` | `string` | 선택 / optional | 호수 (예: 101호 또는 101) |
| `base_date` | `string` | **필수 / required** | 기준일자(취득일자) YYYY-MM-DD |
| `area_within_5pct` | `string` (true / false / Y / N) | 선택 / optional | 전용면적 5% 이내만 검색 (기본 true) |
| `price_within_5pct` | `string` (true / false / Y / N) | 선택 / optional | 공동주택가격 5% 이내만 검색 (기본 true) |
| `outside_period` | `string` (true / false / Y / N) | 선택 / optional | 평가기간 외 개별 조회 (기본 false) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"house_market_value","arguments":{"address":"<address>","base_date":"2026-12-01"}}}
```

<a id="property-trade-cases"></a>

### `property_trade_cases` — 부동산 거래사례 조회

REST: `POST /rest/property_trade_cases` · SDK: `propertyTradeCases()` · 요금: 성공 1회 50P, 거래 없음·실패 0P

Look up Korean real-estate sale cases by address or PNU and property type.

주소 또는 PNU와 부동산 유형(아파트·연립다세대·단독다가구·오피스텔·분양권·상업업무·토지·공장·지식산업센터)으로 기준일자 주변의 매매 거래를 같은 필지와 같은 법정동으로 나눠 돌려줍니다. 거래가 없으면 found=false 이고 과금하지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `property_type` | `string` (apartment / rowhouse / detached / officetel / presale / commercial / land / factory) | **필수 / required** | 부동산 유형 (지식산업센터는 factory) |
| `address` | `string` | 선택 / optional | 도로명 또는 지번 주소 (pnu를 주지 않으면 필수) |
| `pnu` | `string` | 선택 / optional | 필지번호 19자리 (address 대신 사용) |
| `base_date` | `string` | 선택 / optional | 기준일자 YYYY-MM-DD (생략하면 오늘) |
| `period_months` | `integer` | 선택 / optional | 기준일자 이전 조회 개월 수 1~36 (기본 12) |
| `area_sqm` | `number` | 선택 / optional | 면적(㎡). 주면 5% 이내 거래만 |
| `limit` | `integer` | 선택 / optional | 묶음별 최대 건수 1~200 (기본 100) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"property_trade_cases","arguments":{"property_type":"factory","address":"<address>"}}}
```

<a id="business-more"></a>

### 추가 조회·발급 Tool (5.25.0) / More lookup & issuance tools

간편인증 조회·발급 상품(가족관계증명서, 주민등록표 등·초본, 교통민원, 국세 증명, 전자세금계산서, 현금영수증, 주택금융, 사회보험, 통합 묶음·패키지)과 운영자 발급 상품(건축물대장 초본, 토지·임야대장 등본, 자동차등록원부, 차량 소유자 확인), 등기부 AI 권리분석·등기 변동 모니터링, 경매·임대차·거래처 점검 Tool 입니다. 간편인증 상품은 모두 `req_*` 로 접수하고 휴대폰 승인 뒤 같은 상품의 `get_*` 에 `transactionId` 를 넘겨 결과를 받습니다. 운영자 발급 상품은 이용자 인증 없이 접수합니다.

Simple-auth lookups and certificate issuance follow request → phone approval → result. Operator-issued documents (building register abstract, land register, vehicle register) need no end-user authentication. Every request and result tool here is non-read-only because it sends notifications, issues documents or charges points.

<a id="vehicle-vin"></a>

### `vehicle_vin` — 차대번호(VIN) 해석

REST: `POST /rest/vehicle_vin`

Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17자리 차대번호(VIN)의 제조사·제조국·연식과 제원의 후보 차량을 로컬 규칙으로 해석합니다. 후보 차량의 model·maker·modelYear 를 vehicle_parts 나 vehicle_maintenance_kit 에 그대로 넣어 이어서 조회할 수 있습니다. 결과가 0건이거나 입력이 잘못되면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `vin` | `string` | **필수 / required** | 17자리 차대번호. 예: KMHDN41DBEU123456 |
| `limit` | `integer` | 선택 / optional | 후보 차량 최대 건수. 기본 10, 최대 20 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_vin","arguments":{"vin":"<vin>"}}}
```

<a id="vehicle-maintenance-kit"></a>

### `vehicle_maintenance_kit` — 정비 소모품 키트 조회

REST: `POST /rest/vehicle_maintenance_kit`

Look up a maintenance consumable parts kit for a Korean-market vehicle in one call. 제조사·차명·연식(또는 차대번호)으로 오일·에어·에어컨·연료 필터, 점화, 브레이크 패드·디스크, 와이퍼, 벨트를 묶어 조회합니다. 세부분류마다 최대 5개, 전체는 limit 범위에서 돌려주며 결과가 0건이거나 입력이 잘못되면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `model` | `string` | **필수 / required** | 차명. 예: 아반떼, 그랜저, K5 |
| `maker` | `string` | 선택 / optional | 제조사. 예: 현대, 기아, 제네시스 |
| `modelYear` | `integer` | 선택 / optional | 연식. 예: 2022 |
| `vin` | `string` | 선택 / optional | 17자리 차대번호. 비어 있는 제조사·연식을 해석할 때 함께 사용 |
| `limit` | `integer` | 선택 / optional | 전체 최대 건수. 기본 30, 최대 100 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"vehicle_maintenance_kit","arguments":{"model":"<model>"}}}
```

<a id="court-auction-ai"></a>

### `court_auction_ai` — 법원 경매 AI 분석

REST: `POST /rest/court_auction_ai`

AI analysis of one court auction item: summary, points to note, risk factors and things to check, built from the item data and rights summary. 한 경매 물건의 요약·주목할 점·위험 요인·확인할 일을 구조화해 돌려줍니다. 참고 정보이며 투자 권유가 아닙니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `court` | `string` | 선택 / optional | 법원 이름 또는 법원 코드 |
| `case_no` | `string` | 선택 / optional | 사건번호 |
| `item_no` | `integer` | 선택 / optional | 물건 번호 |
| `address` | `string` | 선택 / optional | 주소로 찾을 때 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_ai","arguments":{}}}
```

<a id="court-auction-bid-calc"></a>

### `court_auction_bid_calc` — 법원 경매 입찰가 계산

REST: `POST /rest/court_auction_bid_calc`

Calculate break-even bid price and expected gain for a Korean court auction item from your cost assumptions. 희망 수익률과 취득·보유 비용 가정을 넣어 시나리오별 손익분기 입찰가와 예상 차익을 계산합니다. 물건을 찾지 못해도 입력 금액으로 바로 계산합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `acquisition_price` | `integer` | **필수 / required** | 입찰가·취득가 (원). 별칭 bid_price |
| `expected_price` | `integer` | 선택 / optional | 예상 낙찰가(원). 주면 목표 수익률을 만족하는 최대 입찰가를 계산합니다 |
| `market_price` | `integer` | 선택 / optional | 시세 중위금액(원). 주면 as_market 손익을 함께 돌려줍니다 |
| `target_return_pct` | `number` | 선택 / optional | 목표 수익률 % (기본 10) |
| `acquisition_tax_pct` | `number` | 선택 / optional | 취득세율 % (기본 4.6) |
| `repair_cost` | `integer` | 선택 / optional | 수리비(원, 기본 0) |
| `movein_cost` | `integer` | 선택 / optional | 명도비(원, 기본 0) |
| `financing_cost` | `integer` | 선택 / optional | 금융비용(원, 기본 0) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_bid_calc","arguments":{"acquisition_price":"<acquisition_price>"}}}
```

<a id="court-auction-batch"></a>

### `court_auction_batch` — 법원 경매 대량 일괄 분석

REST: `POST /rest/court_auction_batch`

Batch-analyze up to 100 Korean court auction items by address or case numbers. 주소·사건 목록을 한 번에 보내 물건별로 예상 낙찰가 구간과 권리 위험 플래그를 받습니다. CSV 원문을 함께 돌려줘 표로 바로 가져갈 수 있습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `items` | `array` | **필수 / required** | 주소 문자열 또는 {court, case_no, item_no, address} 객체 최대 100건. 줄바꿈 텍스트도 받습니다 |
| `include` | `array` | 선택 / optional | 포함할 항목: estimate, rights, summary (기본 전부) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_batch","arguments":{"items":"<items>"}}}
```

<a id="court-auction-brief"></a>

### `court_auction_brief` — 법원 경매 고객 브리핑

REST: `POST /rest/court_auction_brief`

Build a one-page client brief from a Korean court auction report in JSON, text or HTML. 종합 보고서를 고객에게 그대로 전달할 1장 요약으로 만듭니다. 원문 서류·사진 본문은 넣지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `court` | `string` | 선택 / optional | 법원 이름 또는 법원 코드 |
| `case_no` | `string` | 선택 / optional | 사건번호 |
| `item_no` | `integer` | 선택 / optional | 물건 번호 |
| `address` | `string` | 선택 / optional | 주소로 찾을 때 |
| `format` | `string` (text / json / html) | 선택 / optional | 출력 형식 (기본 text) |
| `title` | `string` | 선택 / optional | 브리핑 제목 (최대 80자) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_brief","arguments":{}}}
```

<a id="court-auction-recommend"></a>

### `court_auction_recommend` — 법원 경매 조건 맞춤 추천

REST: `POST /rest/court_auction_recommend`

Score Korean court auction items by strategy and refine the top five with expected price and bid calculation. 지역·용도·가격대·기일 조건과 투자 성향(안정·균형·공격)을 넣으면 후보를 점수화해 추천하고, 상위 5건의 예상 낙찰가와 입찰가 수익성을 함께 계산합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `sido` | `string` | 선택 / optional | 시도. 예: 서울특별시, 서울, 경기도 |
| `sigungu` | `string` | 선택 / optional | 시군구. 예: 강남구 |
| `kind` | `string` | 선택 / optional | 용도. 예: 아파트, 오피스텔, 상가 |
| `strategy` | `string` (stable / balanced / aggressive) | 선택 / optional | 투자 성향 (기본 balanced) |
| `min_price` | `integer` | 선택 / optional | 최저매각가격 하한(원) |
| `max_price` | `integer` | 선택 / optional | 최저매각가격 상한(원) |
| `max_days_to_sale` | `integer` | 선택 / optional | 매각기일까지 최대 일수 (기본 60, 1~365) |
| `limit` | `integer` | 선택 / optional | 추천 개수 (기본 10, 1~20) |
| `target_return_pct` | `number` | 선택 / optional | 목표 수익률 % (기본 10) |
| `repair_cost` | `integer` | 선택 / optional | 수리비(원, 기본 0) |
| `movein_cost` | `integer` | 선택 / optional | 명도비(원, 기본 0) |
| `include_ai` | `boolean` | 선택 / optional | AI 요약 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_recommend","arguments":{}}}
```

<a id="court-auction-compare"></a>

### `court_auction_compare` — 법원 경매 물건 비교 분석

REST: `POST /rest/court_auction_compare`

Compare two to five Korean court auction items side by side with estimates, market references, bid calculations and optional rights. 예상 낙찰가·시세·입찰가 수익성·권리관계를 같은 기준으로 비교해 순위·차이·CSV를 돌려줍니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `items` | `array` | **필수 / required** | 주소 문자열, {court, case_no, item_no, address} 객체, 또는 줄바꿈 텍스트 2~5건 |
| `include` | `array` | 선택 / optional | estimate, market, calc, rights 중 선택 (기본 estimate, market, calc) |
| `include_rights` | `boolean` | 선택 / optional | 권리관계 비교 포함 여부 |
| `include_ai` | `boolean` | 선택 / optional | AI 요약 포함 여부 (기본 true) |
| `target_return_pct` | `number` | 선택 / optional | 목표 수익률 % (기본 10) |
| `repair_cost` | `integer` | 선택 / optional | 수리비(원, 기본 0) |
| `movein_cost` | `integer` | 선택 / optional | 명도비(원, 기본 0) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_compare","arguments":{"items":"<items>"}}}
```

<a id="court-auction-investment"></a>

### `court_auction_investment` — 법원 경매 수익형 투자·대출 분석

REST: `POST /rest/court_auction_investment`

Calculate LTV, loan amortization, NOI, cap rate, DSCR, IRR, break-even and sensitivity for a Korean court auction investment. 취득가·임대료·대출 조건으로 수익형 투자 지표와 출구 시나리오를 계산합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `acquisition_price` | `integer` | **필수 / required** | 취득가·입찰가(원) |
| `monthly_rent` | `integer` | 선택 / optional | 월 임대료(원). annual_rent와 둘 중 하나 필수 |
| `annual_rent` | `integer` | 선택 / optional | 연 임대료(원) |
| `acquisition_tax_pct` | `number` | 선택 / optional | 취득세율 % (기본 4.6) |
| `brokerage_pct` | `number` | 선택 / optional | 중개보수율 % (기본 0.9) |
| `repair_cost` | `integer` | 선택 / optional | 수리비(원) |
| `movein_cost` | `integer` | 선택 / optional | 명도비(원) |
| `financing_cost` | `integer` | 선택 / optional | 금융비용(원) |
| `ltv_pct` | `number` | 선택 / optional | LTV % (기본 60) |
| `loan_amount` | `integer` | 선택 / optional | 대출액(원). 주면 ltv_pct보다 우선 |
| `annual_interest_rate_pct` | `number` | 선택 / optional | 연 금리 % (기본 4.5) |
| `loan_term_years` | `integer` | 선택 / optional | 대출 기간(년, 기본 20) |
| `repayment_type` | `string` (amortizing / equal_principal / interest_only) | 선택 / optional | 상환 방식 (기본 amortizing) |
| `vacancy_rate_pct` | `number` | 선택 / optional | 공실률 % (기본 5) |
| `operating_expense_pct` | `number` | 선택 / optional | 운영비율 % (기본 25) |
| `holding_years` | `integer` | 선택 / optional | 보유 기간(년, 기본 5) |
| `annual_appreciation_pct` | `number` | 선택 / optional | 연 상승률 % (기본 0) |
| `exit_cap_rate_pct` | `number` | 선택 / optional | 출구 Cap Rate % |
| `exit_price` | `integer` | 선택 / optional | 출구 매도가(원). 주면 우선 적용 |
| `selling_cost_pct` | `number` | 선택 / optional | 매도 비용률 % (기본 1.5) |
| `include_ai` | `boolean` | 선택 / optional | AI 요약 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_investment","arguments":{"acquisition_price":"<acquisition_price>"}}}
```

<a id="court-auction-market-report"></a>

### `court_auction_market_report` — 법원 경매 시장 리포트

REST: `POST /rest/court_auction_market_report`

Build a Korean court auction market report by region, property kind and period with period-over-period change, monthly trend and highlights. 지역·용도·기간별 매각률·낙찰가율·유찰 추이를 JSON·텍스트·HTML 리포트로 만듭니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `sido` | `string` | 선택 / optional | 시도. 예: 서울특별시, 서울, 경기도 |
| `sigungu` | `string` | 선택 / optional | 시군구. 예: 강남구 |
| `kind` | `string` | 선택 / optional | 용도. 예: 아파트, 오피스텔, 상가 |
| `period` | `integer` | 선택 / optional | 최근 며칠 (기본 90, 7~365) |
| `limit` | `integer` | 선택 / optional | 상위 시군구·용도 개수 (기본 10, 1~20) |
| `format` | `string` (json / text / html) | 선택 / optional | 출력 형식 (기본 text) |
| `title` | `string` | 선택 / optional | 리포트 제목 (최대 80자) |
| `compare_previous` | `boolean` | 선택 / optional | 직전 동일 기간 비교 포함 여부 (기본 true) |
| `include_ai` | `boolean` | 선택 / optional | AI 요약 포함 여부 (기본 true) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"court_auction_market_report","arguments":{}}}
```

<a id="lease-safety-check"></a>

### `lease_safety_check` — 전세·임대차 안전 점검

REST: `POST /rest/lease_safety_check`

Check lease safety in Korea by combining registry risk with official price, market trades and building register. 등기부등본 텍스트와 보증금으로 안전 등급을 냅니다. pnu(19자리)를 넣으면 공시가격·건축물대장, lawd_cd(5자리)를 넣으면 최근 3개월 실거래가도 함께 조회합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `text` | `string` | 선택 / optional | 등기부등본 텍스트 |
| `deposit` | `integer` | 선택 / optional | 임차보증금(원) |
| `pnu` | `string` | 선택 / optional | 토지·건물 고유번호 19자리 |
| `lawd_cd` | `string` | 선택 / optional | 법정동코드 앞 5자리 |
| `property_type` | `string` (apt / villa / house / officetel) | 선택 / optional | 부동산 유형, 기본 apt |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"lease_safety_check","arguments":{}}}
```

<a id="counterparty-compliance-report"></a>

### `counterparty_compliance_report` — 거래처 컴플라이언스 리포트

REST: `POST /rest/counterparty_compliance_report`

Build a counterparty compliance report for a Korean company. 사업자등록번호(bizno)·기업 고유번호(corp_code)·기업명(name) 중 하나로 사업자 상태, 제재 명단 대조, 기업 개황을 한 번에 조회해 위험 등급과 근거를 돌려줍니다. 확인하지 못한 항목은 warnings에 표시합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `bizno` | `string` | 선택 / optional | 사업자등록번호 10자리 |
| `corp_code` | `string` | 선택 / optional | 기업 고유번호 8자리 |
| `name` | `string` | 선택 / optional | 기업명 |
| `country` | `string` | 선택 / optional | 제재 명단 기준 국가 코드, 기본 KR |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"counterparty_compliance_report","arguments":{}}}
```

<a id="req-efine-penalty-points"></a>

### `req_efine_penalty_points` — 운전면허 벌점 조회 인증 요청

REST: `POST /rest/req_efine_penalty_points` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

운전면허 벌점 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_penalty_points에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_penalty_points","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-penalty-points"></a>

### `get_efine_penalty_points` — 운전면허 벌점 조회 결과

REST: `POST /rest/get_efine_penalty_points` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_penalty_points의 transactionId로 승인 상태와 운전면허 벌점 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_penalty_points 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_penalty_points","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-muin-list"></a>

### `req_efine_muin_list` — 무인단속내역 조회 인증 요청

REST: `POST /rest/req_efine_muin_list` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

무인단속내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_muin_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_muin_list","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-muin-list"></a>

### `get_efine_muin_list` — 무인단속내역 조회 결과

REST: `POST /rest/get_efine_muin_list` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_muin_list의 transactionId로 승인 상태와 무인단속내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_muin_list 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_muin_list","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-basic"></a>

### `req_family_cert_basic` — 기본증명서 발급 인증 요청

REST: `POST /rest/req_family_cert_basic` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

기본증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_basic에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_basic","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-basic"></a>

### `get_family_cert_basic` — 기본증명서 발급 결과

REST: `POST /rest/get_family_cert_basic` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_basic의 transactionId로 승인 상태와 기본증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_basic 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_basic","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-family"></a>

### `req_family_cert_family` — 가족관계증명서 발급 인증 요청

REST: `POST /rest/req_family_cert_family` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

가족관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_family에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_family","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-family"></a>

### `get_family_cert_family` — 가족관계증명서 발급 결과

REST: `POST /rest/get_family_cert_family` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_family의 transactionId로 승인 상태와 가족관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_family 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_family","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-marriage"></a>

### `req_family_cert_marriage` — 혼인관계증명서 발급 인증 요청

REST: `POST /rest/req_family_cert_marriage` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

혼인관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_marriage에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_marriage","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-marriage"></a>

### `get_family_cert_marriage` — 혼인관계증명서 발급 결과

REST: `POST /rest/get_family_cert_marriage` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_marriage의 transactionId로 승인 상태와 혼인관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_marriage 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_marriage","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-basic-detail"></a>

### `req_family_cert_basic_detail` — 기본증명서 상세 발급 인증 요청

REST: `POST /rest/req_family_cert_basic_detail` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

기본증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_basic_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_basic_detail","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-basic-detail"></a>

### `get_family_cert_basic_detail` — 기본증명서 상세 발급 결과

REST: `POST /rest/get_family_cert_basic_detail` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_basic_detail의 transactionId로 승인 상태와 기본증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_basic_detail 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_basic_detail","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-family-detail"></a>

### `req_family_cert_family_detail` — 가족관계증명서 상세 발급 인증 요청

REST: `POST /rest/req_family_cert_family_detail` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

가족관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_family_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_family_detail","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-family-detail"></a>

### `get_family_cert_family_detail` — 가족관계증명서 상세 발급 결과

REST: `POST /rest/get_family_cert_family_detail` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_family_detail의 transactionId로 승인 상태와 가족관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_family_detail 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_family_detail","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-marriage-detail"></a>

### `req_family_cert_marriage_detail` — 혼인관계증명서 상세 발급 인증 요청

REST: `POST /rest/req_family_cert_marriage_detail` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

혼인관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_marriage_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_marriage_detail","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-marriage-detail"></a>

### `get_family_cert_marriage_detail` — 혼인관계증명서 상세 발급 결과

REST: `POST /rest/get_family_cert_marriage_detail` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_marriage_detail의 transactionId로 승인 상태와 혼인관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_marriage_detail 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_marriage_detail","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-adoption"></a>

### `req_family_cert_adoption` — 입양관계증명서 발급 인증 요청

REST: `POST /rest/req_family_cert_adoption` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

입양관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_adoption에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_adoption","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-adoption"></a>

### `get_family_cert_adoption` — 입양관계증명서 발급 결과

REST: `POST /rest/get_family_cert_adoption` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_adoption의 transactionId로 승인 상태와 입양관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_adoption 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_adoption","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-adoption-detail"></a>

### `req_family_cert_adoption_detail` — 입양관계증명서 상세 발급 인증 요청

REST: `POST /rest/req_family_cert_adoption_detail` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

입양관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_adoption_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_adoption_detail","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-adoption-detail"></a>

### `get_family_cert_adoption_detail` — 입양관계증명서 상세 발급 결과

REST: `POST /rest/get_family_cert_adoption_detail` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_adoption_detail의 transactionId로 승인 상태와 입양관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_adoption_detail 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_adoption_detail","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-full-adoption"></a>

### `req_family_cert_full_adoption` — 친양자입양관계증명서 발급 인증 요청

REST: `POST /rest/req_family_cert_full_adoption` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

친양자입양관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_full_adoption에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_full_adoption","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-full-adoption"></a>

### `get_family_cert_full_adoption` — 친양자입양관계증명서 발급 결과

REST: `POST /rest/get_family_cert_full_adoption` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_full_adoption의 transactionId로 승인 상태와 친양자입양관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_full_adoption 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_full_adoption","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-full-adoption-detail"></a>

### `req_family_cert_full_adoption_detail` — 친양자입양관계증명서 상세 발급 인증 요청

REST: `POST /rest/req_family_cert_full_adoption_detail` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

친양자입양관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_full_adoption_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_full_adoption_detail","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-full-adoption-detail"></a>

### `get_family_cert_full_adoption_detail` — 친양자입양관계증명서 상세 발급 결과

REST: `POST /rest/get_family_cert_full_adoption_detail` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_full_adoption_detail의 transactionId로 승인 상태와 친양자입양관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_full_adoption_detail 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_full_adoption_detail","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-nhis-payment-certificate"></a>

### `req_nhis_payment_certificate` — 건강보험료 납부확인서 발급 인증 요청

REST: `POST /rest/req_nhis_payment_certificate` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

건강보험료 납부확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_payment_certificate에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_no` | `string` | 선택 / optional | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | `string` | 선택 / optional | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | `string` | 선택 / optional | 조회 시작 연도 4자리 |
| `yearTo` | `string` | 선택 / optional | 조회 종료 연도 4자리 |
| `monthFrom` | `string` | 선택 / optional | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | `string` | 선택 / optional | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | `string` | 선택 / optional | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)·school(학교제출용)·income_tax(종합소득세신고용) |
| `language` | `string` | 선택 / optional | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | `string` | 선택 / optional | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | `string` | 선택 / optional | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | `string` | 선택 / optional | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_nhis_payment_certificate","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-nhis-payment-certificate"></a>

### `get_nhis_payment_certificate` — 건강보험료 납부확인서 발급 결과

REST: `POST /rest/get_nhis_payment_certificate` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_nhis_payment_certificate의 transactionId로 승인 상태와 건강보험료 납부확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_nhis_payment_certificate 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_nhis_payment_certificate","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-license-info"></a>

### `req_efine_license_info` — 운전면허 보유·상태 조회 인증 요청

REST: `POST /rest/req_efine_license_info` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

운전면허 보유·상태 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_license_info에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_license_info","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-license-info"></a>

### `get_efine_license_info` — 운전면허 보유·상태 조회 결과

REST: `POST /rest/get_efine_license_info` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_license_info의 transactionId로 승인 상태와 운전면허 보유·상태 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_license_info 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_license_info","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-license-suspension"></a>

### `req_efine_license_suspension` — 운전면허 정지기간 조회 인증 요청

REST: `POST /rest/req_efine_license_suspension` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

운전면허 정지기간 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_license_suspension에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_license_suspension","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-license-suspension"></a>

### `get_efine_license_suspension` — 운전면허 정지기간 조회 결과

REST: `POST /rest/get_efine_license_suspension` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_license_suspension의 transactionId로 승인 상태와 운전면허 정지기간 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_license_suspension 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_license_suspension","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-license-incapacity"></a>

### `req_efine_license_incapacity` — 운전면허 결격기간 조회 인증 요청

REST: `POST /rest/req_efine_license_incapacity` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

운전면허 결격기간 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_license_incapacity에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_license_incapacity","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-license-incapacity"></a>

### `get_efine_license_incapacity` — 운전면허 결격기간 조회 결과

REST: `POST /rest/get_efine_license_incapacity` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_license_incapacity의 transactionId로 승인 상태와 운전면허 결격기간 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_license_incapacity 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_license_incapacity","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-international-license"></a>

### `req_efine_international_license` — 국제운전면허 발급 조회 인증 요청

REST: `POST /rest/req_efine_international_license` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

국제운전면허 발급 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_international_license에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_international_license","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-international-license"></a>

### `get_efine_international_license` — 국제운전면허 발급 조회 결과

REST: `POST /rest/get_efine_international_license` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_international_license의 transactionId로 승인 상태와 국제운전면허 발급 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_international_license 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_international_license","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-fine-unpaid"></a>

### `req_efine_fine_unpaid` — 교통 미납과태료 조회 인증 요청

REST: `POST /rest/req_efine_fine_unpaid` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

교통 미납과태료 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_fine_unpaid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_fine_unpaid","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-fine-unpaid"></a>

### `get_efine_fine_unpaid` — 교통 미납과태료 조회 결과

REST: `POST /rest/get_efine_fine_unpaid` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_fine_unpaid의 transactionId로 승인 상태와 교통 미납과태료 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_fine_unpaid 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_fine_unpaid","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-fine-paid"></a>

### `req_efine_fine_paid` — 교통 기납과태료 조회 인증 요청

REST: `POST /rest/req_efine_fine_paid` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

교통 기납과태료 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_fine_paid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_fine_paid","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-fine-paid"></a>

### `get_efine_fine_paid` — 교통 기납과태료 조회 결과

REST: `POST /rest/get_efine_fine_paid` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_fine_paid의 transactionId로 승인 상태와 교통 기납과태료 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_fine_paid 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_fine_paid","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-penalty-unpaid"></a>

### `req_efine_penalty_unpaid` — 교통 미납범칙금 조회 인증 요청

REST: `POST /rest/req_efine_penalty_unpaid` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

교통 미납범칙금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_penalty_unpaid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_penalty_unpaid","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-penalty-unpaid"></a>

### `get_efine_penalty_unpaid` — 교통 미납범칙금 조회 결과

REST: `POST /rest/get_efine_penalty_unpaid` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_penalty_unpaid의 transactionId로 승인 상태와 교통 미납범칙금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_penalty_unpaid 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_penalty_unpaid","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-penalty-paid"></a>

### `req_efine_penalty_paid` — 교통 기납범칙금 조회 인증 요청

REST: `POST /rest/req_efine_penalty_paid` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

교통 기납범칙금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_penalty_paid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_penalty_paid","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-penalty-paid"></a>

### `get_efine_penalty_paid` — 교통 기납범칙금 조회 결과

REST: `POST /rest/get_efine_penalty_paid` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_penalty_paid의 transactionId로 승인 상태와 교통 기납범칙금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_penalty_paid 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_penalty_paid","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-violation-check"></a>

### `req_efine_violation_check` — 교통법규 위반 사실확인 요청 조회 인증 요청

REST: `POST /rest/req_efine_violation_check` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

교통법규 위반 사실확인 요청 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_violation_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_violation_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-violation-check"></a>

### `get_efine_violation_check` — 교통법규 위반 사실확인 요청 조회 결과

REST: `POST /rest/get_efine_violation_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_violation_check의 transactionId로 승인 상태와 교통법규 위반 사실확인 요청 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_violation_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_violation_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-efine-accident-confirm"></a>

### `req_efine_accident_confirm` — 교통사고 사실확인원 대상 조회 인증 요청

REST: `POST /rest/req_efine_accident_confirm` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

교통사고 사실확인원 대상 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_accident_confirm에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_efine_accident_confirm","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-efine-accident-confirm"></a>

### `get_efine_accident_confirm` — 교통사고 사실확인원 대상 조회 결과

REST: `POST /rest/get_efine_accident_confirm` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_efine_accident_confirm의 transactionId로 승인 상태와 교통사고 사실확인원 대상 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_efine_accident_confirm 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_efine_accident_confirm","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-cash-receipt-issue"></a>

### `req_cash_receipt_issue` — 현금영수증 발급 인증 요청

REST: `POST /rest/req_cash_receipt_issue` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

현금영수증 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_issue에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `receipt_no` | `string` | **필수 / required** | 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | `number` | **필수 / required** | 총 거래금액(원) |
| `idempotency_key` | `string` | **필수 / required** | 같은 발급을 두 번 처리하지 않게 하는 요청 키 |
| `purpose` | `string` | 선택 / optional | 용도구분 0 소득공제 · 1 지출증빙. 기본 0 |
| `transaction_type` | `string` | 선택 / optional | 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 |
| `transaction_date` | `string` | 선택 / optional | 거래일자 8자리. 없으면 오늘 |
| `memo` | `string` | 선택 / optional | 거래 메모 |
| `tin` | `string` | 선택 / optional | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_cash_receipt_issue","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","receipt_no":"<receipt_no>","amount":"<amount>","idempotency_key":"<idempotency_key>"}}}
```

<a id="get-cash-receipt-issue"></a>

### `get_cash_receipt_issue` — 현금영수증 발급 결과

REST: `POST /rest/get_cash_receipt_issue` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_cash_receipt_issue의 transactionId로 승인 상태와 현금영수증 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_cash_receipt_issue 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_cash_receipt_issue","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-cash-receipt-cancel"></a>

### `req_cash_receipt_cancel` — 현금영수증 취소 인증 요청

REST: `POST /rest/req_cash_receipt_cancel` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

현금영수증 취소를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_cancel에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `approval_no` | `string` | **필수 / required** | 당초 발급 승인번호 |
| `cancel_reason` | `string` | 선택 / optional | 취소사유 1 거래취소 · 2 발급오류 · 3 기타. 기본 1 |
| `origin_transaction_date` | `string` | 선택 / optional | 당초 거래일자 8자리. 없으면 발급내역에서 찾는다 |
| `receipt_no` | `string` | **필수 / required** | 당초 발급 때 쓴 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | `number` | 선택 / optional | 당초 총 거래금액. 없으면 발급내역 값 |
| `purpose` | `string` | 선택 / optional | 용도구분 0 소득공제 · 1 지출증빙. 없으면 발급내역 값 |
| `lookup_from` | `string` | 선택 / optional | 당초 거래를 찾을 조회 시작일 8자리. 없으면 최근 31일을 최신부터 찾는다 |
| `lookup_to` | `string` | 선택 / optional | 당초 거래를 찾을 조회 종료일 8자리. 없으면 조회 시작일까지 |
| `tin` | `string` | 선택 / optional | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_cash_receipt_cancel","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","approval_no":"<approval_no>","receipt_no":"<receipt_no>"}}}
```

<a id="get-cash-receipt-cancel"></a>

### `get_cash_receipt_cancel` — 현금영수증 취소 결과

REST: `POST /rest/get_cash_receipt_cancel` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_cash_receipt_cancel의 transactionId로 승인 상태와 현금영수증 취소 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_cash_receipt_cancel 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_cash_receipt_cancel","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-cash-receipt-amend"></a>

### `req_cash_receipt_amend` — 현금영수증 정정 인증 요청

REST: `POST /rest/req_cash_receipt_amend` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

현금영수증 정정을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_amend에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `approval_no` | `string` | **필수 / required** | 당초 발급 승인번호 |
| `receipt_no` | `string` | **필수 / required** | 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | `number` | **필수 / required** | 정정할 총 거래금액(원) |
| `purpose` | `string` | 선택 / optional | 용도구분 0 소득공제 · 1 지출증빙. 기본 0 |
| `transaction_type` | `string` | 선택 / optional | 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 |
| `tin` | `string` | 선택 / optional | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_cash_receipt_amend","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","approval_no":"<approval_no>","receipt_no":"<receipt_no>","amount":"<amount>"}}}
```

<a id="get-cash-receipt-amend"></a>

### `get_cash_receipt_amend` — 현금영수증 정정 결과

REST: `POST /rest/get_cash_receipt_amend` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_cash_receipt_amend의 transactionId로 승인 상태와 현금영수증 정정 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_cash_receipt_amend 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_cash_receipt_amend","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-cash-receipt-list"></a>

### `req_cash_receipt_list` — 현금영수증 발급내역 조회 인증 요청

REST: `POST /rest/req_cash_receipt_list` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

현금영수증 발급내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리. 없으면 오늘 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리. 없으면 오늘 |
| `approval_no` | `string` | 선택 / optional | 승인번호로 한 건만 조회 |
| `receipt_no` | `string` | 선택 / optional | 발급수단번호로 조회 |
| `transaction_class` | `string` | 선택 / optional | 거래구분 0 승인 · 1 취소 |
| `transaction_type` | `string` | 선택 / optional | 거래유형 01 과세 · 02 면세 · 03 간이 |
| `tin` | `string` | 선택 / optional | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_cash_receipt_list","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-cash-receipt-list"></a>

### `get_cash_receipt_list` — 현금영수증 발급내역 조회 결과

REST: `POST /rest/get_cash_receipt_list` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_cash_receipt_list의 transactionId로 승인 상태와 현금영수증 발급내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_cash_receipt_list 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_cash_receipt_list","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-income-by-payer"></a>

### `req_income_by_payer` — 일용·간이·용역 소득내역 인증 요청

REST: `POST /rest/req_income_by_payer` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

일용·간이·용역 소득내역을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_by_payer에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `incomeYears` | `integer` | 선택 / optional | 소득 조회 연수(1~3). 기본 1 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_income_by_payer","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-income-by-payer"></a>

### `get_income_by_payer` — 일용·간이·용역 소득내역 결과

REST: `POST /rest/get_income_by_payer` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_income_by_payer의 transactionId로 승인 상태와 일용·간이·용역 소득내역 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_income_by_payer 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_income_by_payer","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-income-data-check"></a>

### `req_income_data_check` — 소득자료 확인 인증 요청

REST: `POST /rest/req_income_data_check` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

소득자료 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_data_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `incomeYears` | `integer` | 선택 / optional | 소득자료 조회 연수(1~3). 기본 1 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_income_data_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-income-data-check"></a>

### `get_income_data_check` — 소득자료 확인 결과

REST: `POST /rest/get_income_data_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_income_data_check의 transactionId로 승인 상태와 소득자료 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_income_data_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_income_data_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-withholding-submit-history"></a>

### `req_withholding_submit_history` — 지급명세서 제출내역조회 인증 요청

REST: `POST /rest/req_withholding_submit_history` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

지급명세서 제출내역조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_withholding_submit_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `year` | `number` | 선택 / optional | 귀속연도 4자리. 없으면 올해 |
| `kind` | `string` | 선택 / optional | 지급명세서 종류 코드. 없으면 전체 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_withholding_submit_history","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-withholding-submit-history"></a>

### `get_withholding_submit_history` — 지급명세서 제출내역조회 결과

REST: `POST /rest/get_withholding_submit_history` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_withholding_submit_history의 transactionId로 승인 상태와 지급명세서 제출내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_withholding_submit_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_withholding_submit_history","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-wage-income-statement"></a>

### `req_wage_income_statement` — 근로소득지급명세서 조회 인증 요청

REST: `POST /rest/req_wage_income_statement` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

근로소득지급명세서 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_wage_income_statement에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `year` | `string` | 선택 / optional | 귀속연도 4자리. 없으면 전체 |
| `kind` | `string` | 선택 / optional | 지급명세서 종류 코드(예: A0051). 없으면 전체 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_wage_income_statement","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-wage-income-statement"></a>

### `get_wage_income_statement` — 근로소득지급명세서 조회 결과

REST: `POST /rest/get_wage_income_statement` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_wage_income_statement의 transactionId로 승인 상태와 근로소득지급명세서 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_wage_income_statement 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_wage_income_statement","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-tax-payment-history"></a>

### `req_tax_payment_history` — 국세 납부·환급·체납조회 인증 요청

REST: `POST /rest/req_tax_payment_history` · 요금: 인증 발송 성공 시 260P(결과 포함 전액)

국세 납부·환급·체납조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_payment_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `years` | `integer` | 선택 / optional | 조회 연수(1~10). 기본 1 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_tax_payment_history","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-tax-payment-history"></a>

### `get_tax_payment_history` — 국세 납부·환급·체납조회 결과

REST: `POST /rest/get_tax_payment_history` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_tax_payment_history의 transactionId로 승인 상태와 국세 납부·환급·체납조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_tax_payment_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_tax_payment_history","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-local-tax-payment"></a>

### `req_local_tax_payment` — 지방세 납부·환급조회 인증 요청

REST: `POST /rest/req_local_tax_payment` · 요금: 인증 발송 성공 시 260P(결과 포함 전액)

지방세 납부·환급조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_local_tax_payment에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `months` | `integer` | 선택 / optional | 조회 기간 개월 수(1~24). 기본 12 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_local_tax_payment","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-local-tax-payment"></a>

### `get_local_tax_payment` — 지방세 납부·환급조회 결과

REST: `POST /rest/get_local_tax_payment` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_local_tax_payment의 transactionId로 승인 상태와 지방세 납부·환급조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_local_tax_payment 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_local_tax_payment","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-police-penalty"></a>

### `req_police_penalty` — 기납 과태료·범칙금 조회 인증 요청

REST: `POST /rest/req_police_penalty` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

기납 과태료·범칙금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_police_penalty에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_police_penalty","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-police-penalty"></a>

### `get_police_penalty` — 기납 과태료·범칙금 조회 결과

REST: `POST /rest/get_police_penalty` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_police_penalty의 transactionId로 승인 상태와 기납 과태료·범칙금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_police_penalty 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_police_penalty","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-mortgage-loan"></a>

### `req_mortgage_loan` — 주택담보대출 조회 인증 요청

REST: `POST /rest/req_mortgage_loan` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

주택담보대출 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_mortgage_loan에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_mortgage_loan","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-mortgage-loan"></a>

### `get_mortgage_loan` — 주택담보대출 조회 결과

REST: `POST /rest/get_mortgage_loan` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_mortgage_loan의 transactionId로 승인 상태와 주택담보대출 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_mortgage_loan 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_mortgage_loan","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-housing-refund-balance"></a>

### `req_housing_refund_balance` — 주택자금대출 보증료 미환급금 조회 인증 요청

REST: `POST /rest/req_housing_refund_balance` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

주택자금대출 보증료 미환급금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_refund_balance에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_housing_refund_balance","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-housing-refund-balance"></a>

### `get_housing_refund_balance` — 주택자금대출 보증료 미환급금 조회 결과

REST: `POST /rest/get_housing_refund_balance` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_housing_refund_balance의 transactionId로 승인 상태와 주택자금대출 보증료 미환급금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_housing_refund_balance 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_housing_refund_balance","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-housing-pension-balance"></a>

### `req_housing_pension_balance` — 주택연금 보증잔액 조회 인증 요청

REST: `POST /rest/req_housing_pension_balance` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

주택연금 보증잔액 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_pension_balance에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_housing_pension_balance","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-housing-pension-balance"></a>

### `get_housing_pension_balance` — 주택연금 보증잔액 조회 결과

REST: `POST /rest/get_housing_pension_balance` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_housing_pension_balance의 transactionId로 승인 상태와 주택연금 보증잔액 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_housing_pension_balance 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_housing_pension_balance","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-housing-loan-stage"></a>

### `req_housing_loan_stage` — 주택금융 대출진행단계 조회 인증 요청

REST: `POST /rest/req_housing_loan_stage` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

주택금융 대출진행단계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_loan_stage에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_housing_loan_stage","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-housing-loan-stage"></a>

### `get_housing_loan_stage` — 주택금융 대출진행단계 조회 결과

REST: `POST /rest/get_housing_loan_stage` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_housing_loan_stage의 transactionId로 승인 상태와 주택금융 대출진행단계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_housing_loan_stage 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_housing_loan_stage","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-mortgage-application"></a>

### `req_mortgage_application` — 모기지론 신청결과 조회 인증 요청

REST: `POST /rest/req_mortgage_application` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

모기지론 신청결과 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_mortgage_application에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_mortgage_application","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-mortgage-application"></a>

### `get_mortgage_application` — 모기지론 신청결과 조회 결과

REST: `POST /rest/get_mortgage_application` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_mortgage_application의 transactionId로 승인 상태와 모기지론 신청결과 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_mortgage_application 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_mortgage_application","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-parking-fine-target"></a>

### `req_parking_fine_target` — 주정차 과태료 납부 대상 확인 인증 요청

REST: `POST /rest/req_parking_fine_target` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

주정차 과태료 납부 대상 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_parking_fine_target에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_parking_fine_target","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-parking-fine-target"></a>

### `get_parking_fine_target` — 주정차 과태료 납부 대상 확인 결과

REST: `POST /rest/get_parking_fine_target` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_parking_fine_target의 transactionId로 승인 상태와 주정차 과태료 납부 대상 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_parking_fine_target 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_parking_fine_target","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-confirm-verify"></a>

### `req_confirm_verify` — 자격 확인서 진위확인 인증 요청

REST: `POST /rest/req_confirm_verify` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

자격 확인서 진위확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_confirm_verify에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `docNo` | `string` | **필수 / required** | 확인서 문서번호(예: HRD-0000-0000) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_confirm_verify","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","docNo":"<docNo>"}}}
```

<a id="get-confirm-verify"></a>

### `get_confirm_verify` — 자격 확인서 진위확인 결과

REST: `POST /rest/get_confirm_verify` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_confirm_verify의 transactionId로 승인 상태와 자격 확인서 진위확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_confirm_verify 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_confirm_verify","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-power-bill"></a>

### `req_power_bill` — 전기요금 납부내역 조회 인증 요청

REST: `POST /rest/req_power_bill` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전기요금 납부내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_power_bill에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `customerNo` | `string` | **필수 / required** | 전기요금 고객번호 10자리 |
| `billYm` | `string` | 선택 / optional | 청구년월 YYYYMM. 기본 이번 달 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_power_bill","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","customerNo":"<customerNo>"}}}
```

<a id="get-power-bill"></a>

### `get_power_bill` — 전기요금 납부내역 조회 결과

REST: `POST /rest/get_power_bill` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_power_bill의 transactionId로 승인 상태와 전기요금 납부내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_power_bill 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_power_bill","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-employment-insurance-burden"></a>

### `req_employment_insurance_burden` — 고용·산재보험 사업장 부과내역 조회 인증 요청

REST: `POST /rest/req_employment_insurance_burden` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

고용·산재보험 사업장 부과내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_employment_insurance_burden에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `bizRegNo` | `string` | **필수 / required** | 사업자관리번호(사업장의 고용·산재보험 사업자관리번호) |
| `insuranceYear` | `string` | 선택 / optional | 보험연도 4자리. 기본 올해 |
| `rounding` | `string` | 선택 / optional | 단수처리 여부. Y 또는 N. 기본 빈 값(화면 기본) |
| `repRrno` | `string` | 선택 / optional | 대표자 주민등록번호 앞자리 6자리. 개인 사업장이면 생략(로그인 세션 값 사용) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_employment_insurance_burden","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","bizRegNo":"<bizRegNo>"}}}
```

<a id="get-employment-insurance-burden"></a>

### `get_employment_insurance_burden` — 고용·산재보험 사업장 부과내역 조회 결과

REST: `POST /rest/get_employment_insurance_burden` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_employment_insurance_burden의 transactionId로 승인 상태와 고용·산재보험 사업장 부과내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_employment_insurance_burden 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_employment_insurance_burden","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-gwangju-water-bill"></a>

### `req_gwangju_water_bill` — 광주 상수도요금 전자고지 신청 결과 조회 인증 요청

REST: `POST /rest/req_gwangju_water_bill` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

광주 상수도요금 전자고지 신청 결과 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_gwangju_water_bill에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `receiptNo` | `string` | **필수 / required** | 민원접수번호 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_gwangju_water_bill","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","receiptNo":"<receiptNo>"}}}
```

<a id="get-gwangju-water-bill"></a>

### `get_gwangju_water_bill` — 광주 상수도요금 전자고지 신청 결과 조회 결과

REST: `POST /rest/get_gwangju_water_bill` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_gwangju_water_bill의 transactionId로 승인 상태와 광주 상수도요금 전자고지 신청 결과 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_gwangju_water_bill 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_gwangju_water_bill","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-tech-cert-verify"></a>

### `req_tech_cert_verify` — 국가기술자격증 진위확인 인증 요청

REST: `POST /rest/req_tech_cert_verify` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

국가기술자격증 진위확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tech_cert_verify에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `certNo` | `string` | **필수 / required** | 자격증번호 |
| `instCd` | `string` | 선택 / optional | 요청기관코드. 생략 가능 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_tech_cert_verify","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","certNo":"<certNo>"}}}
```

<a id="get-tech-cert-verify"></a>

### `get_tech_cert_verify` — 국가기술자격증 진위확인 결과

REST: `POST /rest/get_tech_cert_verify` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_tech_cert_verify의 transactionId로 승인 상태와 국가기술자격증 진위확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_tech_cert_verify 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_tech_cert_verify","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-social-insurance-workplace"></a>

### `req_social_insurance_workplace` — 사업장 4대 사회보험료 조회 인증 요청

REST: `POST /rest/req_social_insurance_workplace` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

사업장 4대 사회보험료 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_social_insurance_workplace에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `unifiedNo` | `string` | **필수 / required** | 통합납부번호 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_social_insurance_workplace","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","unifiedNo":"<unifiedNo>"}}}
```

<a id="get-social-insurance-workplace"></a>

### `get_social_insurance_workplace` — 사업장 4대 사회보험료 조회 결과

REST: `POST /rest/get_social_insurance_workplace` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_social_insurance_workplace의 transactionId로 승인 상태와 사업장 4대 사회보험료 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_social_insurance_workplace 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_social_insurance_workplace","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-nhis-premium-status"></a>

### `req_nhis_premium_status` — 건강·연금보험료 납부 현황 조회 인증 요청

REST: `POST /rest/req_nhis_premium_status` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

건강·연금보험료 납부 현황 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_premium_status에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `se` | `string` | 선택 / optional | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | `string` | 선택 / optional | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | `string` | 선택 / optional | 조회종료년월 YYYYMM. 기본 이번 달 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_nhis_premium_status","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-nhis-premium-status"></a>

### `get_nhis_premium_status` — 건강·연금보험료 납부 현황 조회 결과

REST: `POST /rest/get_nhis_premium_status` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_nhis_premium_status의 transactionId로 승인 상태와 건강·연금보험료 납부 현황 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_nhis_premium_status 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_nhis_premium_status","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-accident-free-7y"></a>

### `req_accident_free_7y` — 7년 무사고 조회 인증 요청

REST: `POST /rest/req_accident_free_7y` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

7년 무사고 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_accident_free_7y에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_accident_free_7y","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-accident-free-7y"></a>

### `get_accident_free_7y` — 7년 무사고 조회 결과

REST: `POST /rest/get_accident_free_7y` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_accident_free_7y의 transactionId로 승인 상태와 7년 무사고 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_accident_free_7y 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_accident_free_7y","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-franchise-sales-total"></a>

### `req_franchise_sales_total` — 가맹점 매출내역 누계 조회 인증 요청

REST: `POST /rest/req_franchise_sales_total` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

가맹점 매출내역 누계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_franchise_sales_total에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `bizNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `year` | `string` | 선택 / optional | 조회연도 4자리. 기본 올해 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_franchise_sales_total","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","bizNo":"<bizNo>"}}}
```

<a id="get-franchise-sales-total"></a>

### `get_franchise_sales_total` — 가맹점 매출내역 누계 조회 결과

REST: `POST /rest/get_franchise_sales_total` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_franchise_sales_total의 transactionId로 승인 상태와 가맹점 매출내역 누계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_franchise_sales_total 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_franchise_sales_total","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-biz-purchase-total"></a>

### `req_biz_purchase_total` — 사업자 매입내역 누계 조회 인증 요청

REST: `POST /rest/req_biz_purchase_total` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

사업자 매입내역 누계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_biz_purchase_total에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `bizNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `year` | `string` | 선택 / optional | 조회연도 4자리. 기본 올해 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_biz_purchase_total","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","bizNo":"<bizNo>"}}}
```

<a id="get-biz-purchase-total"></a>

### `get_biz_purchase_total` — 사업자 매입내역 누계 조회 결과

REST: `POST /rest/get_biz_purchase_total` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_biz_purchase_total의 transactionId로 승인 상태와 사업자 매입내역 누계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_biz_purchase_total 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_biz_purchase_total","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-consumer-usage-total"></a>

### `req_consumer_usage_total` — 소비자 사용내역 누계 조회 인증 요청

REST: `POST /rest/req_consumer_usage_total` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

소비자 사용내역 누계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_consumer_usage_total에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `year` | `string` | 선택 / optional | 조회연도 4자리. 기본 올해 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_consumer_usage_total","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-consumer-usage-total"></a>

### `get_consumer_usage_total` — 소비자 사용내역 누계 조회 결과

REST: `POST /rest/get_consumer_usage_total` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_consumer_usage_total의 transactionId로 승인 상태와 소비자 사용내역 누계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_consumer_usage_total 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_consumer_usage_total","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-standard-pay-history"></a>

### `req_standard_pay_history` — 중소기업사업주 기준보수이력 조회 인증 요청

REST: `POST /rest/req_standard_pay_history` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

중소기업사업주 기준보수이력 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_standard_pay_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `insrncSe` | `string` | 선택 / optional | 보험구분 코드. 실측에서 확정한다. 생략 가능 |
| `workplaceName` | `string` | **필수 / required** | 사업장명 |
| `ownerName` | `string` | **필수 / required** | 대표자명 |
| `ownerRrno` | `string` | **필수 / required** | 대표자 주민등록번호 13자리 |
| `insuranceYear` | `string` | 선택 / optional | 보험연도 4자리. 기본 올해 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_standard_pay_history","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","workplaceName":"<workplaceName>","ownerName":"<ownerName>","ownerRrno":"<ownerRrno>"}}}
```

<a id="get-standard-pay-history"></a>

### `get_standard_pay_history` — 중소기업사업주 기준보수이력 조회 결과

REST: `POST /rest/get_standard_pay_history` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_standard_pay_history의 transactionId로 승인 상태와 중소기업사업주 기준보수이력 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_standard_pay_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_standard_pay_history","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-passport-status"></a>

### `req_passport_status` — 여권 발급 상태 조회 인증 요청

REST: `POST /rest/req_passport_status` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

여권 발급 상태 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_passport_status에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `unityRcptNo` | `string` | **필수 / required** | 통합접수번호 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_passport_status","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","unityRcptNo":"<unityRcptNo>"}}}
```

<a id="get-passport-status"></a>

### `get_passport_status` — 여권 발급 상태 조회 결과

REST: `POST /rest/get_passport_status` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_passport_status의 transactionId로 승인 상태와 여권 발급 상태 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_passport_status 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_passport_status","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-passport-history"></a>

### `req_passport_history` — 여권 발급 이력 조회 인증 요청

REST: `POST /rest/req_passport_history` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

여권 발급 이력 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_passport_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_passport_history","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-passport-history"></a>

### `get_passport_history` — 여권 발급 이력 조회 결과

REST: `POST /rest/get_passport_history` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_passport_history의 transactionId로 승인 상태와 여권 발급 이력 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_passport_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_passport_history","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-military-service-cert"></a>

### `req_military_service_cert` — 병적증명서 발급 인증 요청

REST: `POST /rest/req_military_service_cert` · 요금: 인증 발송 성공 시 100P(결과 포함 전액)

병적증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_military_service_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `sido` | `string` | **필수 / required** | 본거지(주민등록상 주소)의 시도. 예: 서울특별시 |
| `sigungu` | `string` | **필수 / required** | 본거지(주민등록상 주소)의 시군구. 시도까지 함께 보내야 법정동 코드를 찾습니다. 예: 구로구 |
| `address` | `string` | 선택 / optional | 본거지의 도로명주소. 시도·시군구를 뺀 도로명과 건물번호를 넣습니다. 예: 경인로 123. 넣으면 신청서의 번지·상세주소를 주소검색 결과로 채웁니다. |
| `bungi` | `string` | 선택 / optional | 본거지의 지번(본번-부번). address 를 넣지 않을 때 대신 씁니다. 예: 123-4 |
| `serviceStatus` | `string` | 선택 / optional | 복무 상태. '복무 마침' 또는 '복무 안마침'(최근 1개월 이내 전역자 포함) 중 하나입니다. 생략하면 복무 안마침(미필)으로 발급합니다. 군필자는 '복무 마침'을 넣습니다. |
| `language` | `string` | 선택 / optional | 언어구분. 국문(한글)만 지원합니다. 영문은 사람이 직접 승인해야 해서 즉시 발급되지 않으므로 영문을 넣으면 접수 전에 거절합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_military_service_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","sido":"<sido>","sigungu":"<sigungu>"}}}
```

<a id="get-military-service-cert"></a>

### `get_military_service_cert` — 병적증명서 발급 결과

REST: `POST /rest/get_military_service_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_military_service_cert의 transactionId로 승인 상태와 병적증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_military_service_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_military_service_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-vehicle-register-doc"></a>

### `req_vehicle_register_doc` — 자동차등록원부 조회 접수

REST: `POST /rest/req_vehicle_register_doc` · 요금: 접수 성공 시 80P(결과 포함 전액)

자동차등록원부 조회를 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_register_doc에 전달하세요. 같은 대상을 반복 접수하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `carNumber` | `string` | **필수 / required** | 자동차 등록번호. 예: 12가1234 |
| `ownerName` | `string` | **필수 / required** | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 |
| `privacy` | `string` | 선택 / optional | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | `string` | 선택 / optional | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | `string` | 선택 / optional | 사용본거지 법정동코드. 생략 가능 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_vehicle_register_doc","arguments":{"carNumber":"<carNumber>","ownerName":"<ownerName>"}}}
```

<a id="get-vehicle-register-doc"></a>

### `get_vehicle_register_doc` — 자동차등록원부 조회 결과

REST: `POST /rest/get_vehicle_register_doc` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_vehicle_register_doc의 transactionId로 자동차등록원부 조회 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_vehicle_register_doc 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_vehicle_register_doc","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-vehicle-owner-verify"></a>

### `req_vehicle_owner_verify` — 차량 소유자 확인 접수

REST: `POST /rest/req_vehicle_owner_verify` · 요금: 접수 성공 시 80P(결과 포함 전액)

차량 소유자 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_owner_verify에 전달하세요. 같은 대상을 반복 접수하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `carNumber` | `string` | **필수 / required** | 자동차 등록번호. 예: 12가1234 |
| `ownerName` | `string` | **필수 / required** | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_vehicle_owner_verify","arguments":{"carNumber":"<carNumber>","ownerName":"<ownerName>"}}}
```

<a id="get-vehicle-owner-verify"></a>

### `get_vehicle_owner_verify` — 차량 소유자 확인 결과

REST: `POST /rest/get_vehicle_owner_verify` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_vehicle_owner_verify의 transactionId로 차량 소유자 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_vehicle_owner_verify 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_vehicle_owner_verify","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-driver-career-cert"></a>

### `req_driver_career_cert` — 운전경력증명서 발급 인증 요청

REST: `POST /rest/req_driver_career_cert` · 요금: 인증 발송 성공 시 100P(결과 포함 전액)

운전경력증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_driver_career_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `licenseNo` | `string` | **필수 / required** | 운전면허번호 12자리. 예: 111465276810 |
| `reason` | `string` | 선택 / optional | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_driver_career_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","licenseNo":"<licenseNo>"}}}
```

<a id="get-driver-career-cert"></a>

### `get_driver_career_cert` — 운전경력증명서 발급 결과

REST: `POST /rest/get_driver_career_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_driver_career_cert의 transactionId로 승인 상태와 운전경력증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_driver_career_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_driver_career_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-local-tax-clearance-cert"></a>

### `req_local_tax_clearance_cert` — 지방세 납세증명서 발급 인증 요청

REST: `POST /rest/req_local_tax_clearance_cert` · 요금: 인증 발송 성공 시 100P(결과 포함 전액)

지방세 납세증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_local_tax_clearance_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `address` | `string` | **필수 / required** | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 |
| `zipcode` | `string` | 선택 / optional | 우편번호 5자리. 생략 가능 |
| `addressDetail` | `string` | 선택 / optional | 상세주소. 예: 101동 1001호 |
| `purpose` | `string` | 선택 / optional | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | `string` | 선택 / optional | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | `string` | 선택 / optional | 납세자명. 생략하면 신청인 성명 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_local_tax_clearance_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","address":"<address>"}}}
```

<a id="get-local-tax-clearance-cert"></a>

### `get_local_tax_clearance_cert` — 지방세 납세증명서 발급 결과

REST: `POST /rest/get_local_tax_clearance_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_local_tax_clearance_cert의 transactionId로 승인 상태와 지방세 납세증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_local_tax_clearance_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_local_tax_clearance_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-immigration-fact-cert"></a>

### `req_immigration_fact_cert` — 출입국에 관한 사실증명 발급 인증 요청

REST: `POST /rest/req_immigration_fact_cert` · 요금: 인증 발송 성공 시 100P(결과 포함 전액)

출입국에 관한 사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_immigration_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `period_start` | `string` | **필수 / required** | 기록 대조 시작일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2020-10-10 |
| `period_end` | `string` | **필수 / required** | 기록 대조 종료일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2023-01-01 |
| `english_name` | `string` | 선택 / optional | 영문명 병기 여부 Y/N. 기본 N |
| `show_rrno_back` | `string` | 선택 / optional | 주민등록번호 뒷자리 표시 여부 Y/N. 기본 Y |
| `sailor_record` | `string` | 선택 / optional | 선원기록 포함 여부 Y/N. 기본 N |
| `north_korea_visit` | `string` | 선택 / optional | 남북왕래 기록 포함 여부 Y/N. 기본 N |
| `immigration_record` | `string` | 선택 / optional | 출입국 기록 포함 여부 Y/N. 기본 Y |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_immigration_fact_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","period_start":"<period_start>","period_end":"<period_end>"}}}
```

<a id="get-immigration-fact-cert"></a>

### `get_immigration_fact_cert` — 출입국에 관한 사실증명 발급 결과

REST: `POST /rest/get_immigration_fact_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_immigration_fact_cert의 transactionId로 승인 상태와 출입국에 관한 사실증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_immigration_fact_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_immigration_fact_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-building-register-cho"></a>

### `req_building_register_cho` — 건축물대장 초본 발급 접수

REST: `POST /rest/req_building_register_cho` · 요금: 접수 성공 시 100P(결과 포함 전액)

건축물대장 초본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_building_register_cho에 전달하세요. 같은 대상을 반복 접수하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | **필수 / required** | 건물 소재지. 시도·시군구를 뺀 도로명과 건물번호(본번). 예: 세종대로 110 |
| `addrSe` | `string` (01 / 02) | 선택 / optional | 주소 구분. 01 도로명, 02 지번. 기본 도로명 |
| `ground` | `string` (지상 / 지하 / 공중) | 선택 / optional | 건축물 구분. 지상(0)·지하(1)·공중(2). 기본 지상 |
| `bubun` | `string` | 선택 / optional | 부번. 없으면 0 |
| `dngNo` | `string` | 선택 / optional | 동 코드(동 목록 조회 결과). 예: 01 |
| `dngNm` | `string` | 선택 / optional | 동명. 예: 101동 |
| `hoNm` | `string` | 선택 / optional | 호명. 예: 1001호 |
| `ledgerSe` | `string` (일반 / 집합) | **필수 / required** | 대장 구분. 일반(단독주택·다가구) 또는 집합(아파트·연립·다세대·오피스텔) |
| `kind` | `string` (총괄 / 일반 / 다가구) | 선택 / optional | 대장 종류(대장 구분이 일반일 때). 총괄·일반·다가구 |
| `part` | `string` (총괄 / 표제부 / 전유부 / 임대형기숙사) | 선택 / optional | 대장 종류(대장 구분이 집합일 때). 총괄·표제부·전유부·임대형기숙사 |
| `receive` | `string` | 선택 / optional | 수령방법. 예: 0533\|온라인발급(본인출력) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_building_register_cho","arguments":{"address":"<address>","ledgerSe":"일반"}}}
```

<a id="get-building-register-cho"></a>

### `get_building_register_cho` — 건축물대장 초본 발급 결과

REST: `POST /rest/get_building_register_cho` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_building_register_cho의 transactionId로 건축물대장 초본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_building_register_cho 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_building_register_cho","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-land-register"></a>

### `req_land_register` — 토지(임야)대장 등본 발급 접수

REST: `POST /rest/req_land_register` · 요금: 접수 성공 시 100P(결과 포함 전액)

토지(임야)대장 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_land_register에 전달하세요. 같은 대상을 반복 접수하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | **필수 / required** | 토지 소재지 주소. 예: 서울특별시 구로구 구로동 1-1 |
| `bungi` | `string` | 선택 / optional | 지번(본번-부번). 생략하면 주소검색 결과의 지번을 쓴다. 예: 1-1 |
| `san` | `string` (0 / 1) | 선택 / optional | 대지 여부. '1' 이면 산(임야), 기본 0 |
| `ledger` | `string` (토지 / 임야) | 선택 / optional | 대장 구분. 토지 또는 임야. 기본 토지 |
| `zipcode` | `string` | 선택 / optional | 우편번호 5자리. 생략 가능 |
| `admdstCd` | `string` | 선택 / optional | 법정동코드. 주소검색 결과값이 있으면 넘긴다 |
| `lctnCd` | `string` | 선택 / optional | 위치코드. 주소검색 결과값이 있으면 넘긴다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_land_register","arguments":{"address":"<address>"}}}
```

<a id="get-land-register"></a>

### `get_land_register` — 토지(임야)대장 등본 발급 결과

REST: `POST /rest/get_land_register` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_land_register의 transactionId로 토지(임야)대장 등본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_land_register 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_land_register","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-cadastral-map"></a>

### `req_cadastral_map` — 지적도 등본 발급 접수

REST: `POST /rest/req_cadastral_map` · 요금: 접수 성공 시 120P(결과 포함 전액)

지적도 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_cadastral_map에 전달하세요. 같은 대상을 반복 접수하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pnu` | `string` | 선택 / optional | 필지고유번호 19자리(법정동 10 + 토지/임야 1 + 본번 4 + 부번 4). 주면 주소 대신 이 값으로 발급한다. 토지 필지는 11번째 자리가 1 |
| `address` | `string` | 선택 / optional | 토지 소재지 주소. 예: 서울특별시 구로구 구로동 1-1 (address 또는 pnu 중 하나 필수) |
| `bungi` | `string` | 선택 / optional | 지번(본번-부번). 생략하면 주소검색 결과의 지번을 쓴다. 예: 1-1 |
| `san` | `string` (0 / 1) | 선택 / optional | 산(임야) 여부. '1' 이면 산, 기본 0 |
| `ledger` | `string` (토지 / 임야) | 선택 / optional | 대장 구분. 토지 또는 임야. 기본 토지 |
| `scale` | `string` | 선택 / optional | 축척. 예: 500, 1000, 1200, 2400, 3000, 6000. 생략하면 기본 축척 |
| `zipcode` | `string` | 선택 / optional | 우편번호 5자리. 생략 가능 |
| `admdstCd` | `string` | 선택 / optional | 법정동코드. 주소검색 결과값이 있으면 넘긴다 |
| `lctnCd` | `string` | 선택 / optional | 위치코드. 주소검색 결과값이 있으면 넘긴다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_cadastral_map","arguments":{"address":"<address>"}}}
```

<a id="get-cadastral-map"></a>

### `get_cadastral_map` — 지적도 등본 발급 결과

REST: `POST /rest/get_cadastral_map` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_cadastral_map의 transactionId로 지적도 등본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_cadastral_map 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_cadastral_map","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-forest-map"></a>

### `req_forest_map` — 임야도 등본 발급 접수

REST: `POST /rest/req_forest_map` · 요금: 접수 성공 시 120P(결과 포함 전액)

임야도 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_forest_map에 전달하세요. 같은 대상을 반복 접수하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pnu` | `string` | 선택 / optional | 필지고유번호 19자리(법정동 10 + 임야 2 + 본번 4 + 부번 4). 주면 주소 대신 이 값으로 발급한다. 임야 필지는 11번째 자리가 2 |
| `address` | `string` | 선택 / optional | 임야 소재지 주소. 예: 전라남도 나주시 산포면 산 1-1 (address 또는 pnu 중 하나 필수) |
| `bungi` | `string` | 선택 / optional | 지번(본번-부번). 생략하면 주소검색 결과의 지번을 쓴다. 예: 1-1 |
| `san` | `string` (0 / 1) | 선택 / optional | 산(임야) 여부. 임야도는 기본 1 |
| `ledger` | `string` (토지 / 임야) | 선택 / optional | 대장 구분. 임야도는 기본 임야 |
| `scale` | `string` | 선택 / optional | 축척. 예: 500, 1000, 1200, 2400, 3000, 6000. 생략하면 기본 축척 |
| `zipcode` | `string` | 선택 / optional | 우편번호 5자리. 생략 가능 |
| `admdstCd` | `string` | 선택 / optional | 법정동코드. 주소검색 결과값이 있으면 넘긴다 |
| `lctnCd` | `string` | 선택 / optional | 위치코드. 주소검색 결과값이 있으면 넘긴다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_forest_map","arguments":{"address":"<address>"}}}
```

<a id="get-forest-map"></a>

### `get_forest_map` — 임야도 등본 발급 결과

REST: `POST /rest/get_forest_map` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_forest_map의 transactionId로 임야도 등본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_forest_map 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_forest_map","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-tax-return-pdf"></a>

### `req_tax_return_pdf` — 국세 신고서 원본 PDF 인증 요청

REST: `POST /rest/req_tax_return_pdf` · 요금: 인증 발송 성공 시 100P(결과 포함 전액)

국세 신고서 원본 PDF를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_return_pdf에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `docs` | `array` | **필수 / required** | 받을 신고서 선택(최대 10건). 항목: year(연도 4자리)·taxType(세목명). 같은 연도·세목 신고가 여러 건이면 formName(신고서명)·reportDate(신고일)를 함께 주세요. 예: [{"year":"2023","taxType":"부가가치세"}] |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_tax_return_pdf","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","docs":"<docs>"}}}
```

<a id="get-tax-return-pdf"></a>

### `get_tax_return_pdf` — 국세 신고서 원본 PDF 결과

REST: `POST /rest/get_tax_return_pdf` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_tax_return_pdf의 transactionId로 승인 상태와 국세 신고서 원본 PDF 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_tax_return_pdf 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_tax_return_pdf","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-income-amount-cert"></a>

### `req_income_amount_cert` — 소득금액증명 발급 인증 요청

REST: `POST /rest/req_income_amount_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

소득금액증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_amount_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `amount_open_yn` | `string` | 선택 / optional | 금액 공개 여부 Y/N(생략 시 N) |
| `income_source_open_yn` | `string` | 선택 / optional | 소득발생처 공개 여부 Y/N(생략 시 Y) |
| `withholding_all_print_yn` | `string` | 선택 / optional | 원천징수의무자 전체 표시 Y/N(생략 시 N) |
| `address_open_yn` | `string` | 선택 / optional | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | `string` | 선택 / optional | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_income_amount_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","year":"<year>"}}}
```

<a id="get-income-amount-cert"></a>

### `get_income_amount_cert` — 소득금액증명 발급 결과

REST: `POST /rest/get_income_amount_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_income_amount_cert의 transactionId로 승인 상태와 소득금액증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_income_amount_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_income_amount_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pension-credit-cert"></a>

### `req_pension_credit_cert` — 연금보험료등 소득세액 공제확인서 발급 인증 요청

REST: `POST /rest/req_pension_credit_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

연금보험료등 소득세액 공제확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pension_credit_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `address_open_yn` | `string` | 선택 / optional | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | `string` | 선택 / optional | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pension_credit_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","year":"<year>"}}}
```

<a id="get-pension-credit-cert"></a>

### `get_pension_credit_cert` — 연금보험료등 소득세액 공제확인서 발급 결과

REST: `POST /rest/get_pension_credit_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pension_credit_cert의 transactionId로 승인 상태와 연금보험료등 소득세액 공제확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pension_credit_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pension_credit_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-business-registration-cert"></a>

### `req_business_registration_cert` — 사업자등록증명 발급 인증 요청

REST: `POST /rest/req_business_registration_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

사업자등록증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_registration_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_business_registration_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>"}}}
```

<a id="get-business-registration-cert"></a>

### `get_business_registration_cert` — 사업자등록증명 발급 결과

REST: `POST /rest/get_business_registration_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_business_registration_cert의 transactionId로 승인 상태와 사업자등록증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_business_registration_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_business_registration_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-vat-tax-base-cert"></a>

### `req_vat_tax_base_cert` — 부가가치세 과세표준증명 발급 인증 요청

REST: `POST /rest/req_vat_tax_base_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

부가가치세 과세표준증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vat_tax_base_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `period` | `string` | 선택 / optional | 과세기간(1=1기, 2=2기, all=연간) |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_vat_tax_base_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>","year":"<year>"}}}
```

<a id="get-vat-tax-base-cert"></a>

### `get_vat_tax_base_cert` — 부가가치세 과세표준증명 발급 결과

REST: `POST /rest/get_vat_tax_base_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_vat_tax_base_cert의 transactionId로 승인 상태와 부가가치세 과세표준증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_vat_tax_base_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_vat_tax_base_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-financial-statement-cert"></a>

### `req_financial_statement_cert` — 표준재무제표증명 발급 인증 요청

REST: `POST /rest/req_financial_statement_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

표준재무제표증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_financial_statement_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_financial_statement_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>","year":"<year>"}}}
```

<a id="get-financial-statement-cert"></a>

### `get_financial_statement_cert` — 표준재무제표증명 발급 결과

REST: `POST /rest/get_financial_statement_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_financial_statement_cert의 transactionId로 승인 상태와 표준재무제표증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_financial_statement_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_financial_statement_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-fact-cert"></a>

### `req_fact_cert` — 납부내역증명(납세사실증명) 발급 인증 요청

REST: `POST /rest/req_fact_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

납부내역증명(납세사실증명) 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `start_month` | `string` | 선택 / optional | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | `string` | 선택 / optional | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | `string` | 선택 / optional | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | `string` | 선택 / optional | 발급유형(1 한글·2 영문, 생략 시 1) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_fact_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","year":"<year>"}}}
```

<a id="get-fact-cert"></a>

### `get_fact_cert` — 납부내역증명(납세사실증명) 발급 결과

REST: `POST /rest/get_fact_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_fact_cert의 transactionId로 승인 상태와 납부내역증명(납세사실증명) 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_fact_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_fact_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-tax-clearance-cert"></a>

### `req_tax_clearance_cert` — 납세증명서 발급 인증 요청

REST: `POST /rest/req_tax_clearance_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

납세증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_clearance_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `cert_type` | `string` | 선택 / optional | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `start_month` | `string` | 선택 / optional | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | `string` | 선택 / optional | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | `string` | 선택 / optional | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | `string` | 선택 / optional | 발급유형(1 한글·2 영문, 생략 시 1) |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_tax_clearance_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","year":"<year>"}}}
```

<a id="get-tax-clearance-cert"></a>

### `get_tax_clearance_cert` — 납세증명서 발급 결과

REST: `POST /rest/get_tax_clearance_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_tax_clearance_cert의 transactionId로 승인 상태와 납세증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_tax_clearance_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_tax_clearance_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-closure-cert"></a>

### `req_closure_cert` — 폐업사실증명 발급 인증 요청

REST: `POST /rest/req_closure_cert` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

폐업사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_closure_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_closure_cert","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>"}}}
```

<a id="get-closure-cert"></a>

### `get_closure_cert` — 폐업사실증명 발급 결과

REST: `POST /rest/get_closure_cert` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_closure_cert의 transactionId로 승인 상태와 폐업사실증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_closure_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_closure_cert","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-resident-registration"></a>

### `req_resident_registration` — 주민등록표등본 발급 인증 요청

REST: `POST /rest/req_resident_registration` · 요금: 인증 발송 성공 시 100P(결과 포함 전액)

주민등록표등본 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_resident_registration에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `purposeCd` | `string` | 선택 / optional | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | `string` | 선택 / optional | 제출할 기관명. 기본 공란 |
| `sido` | `string` | **필수 / required** | 주민등록 주소지의 시도(예: 서울특별시) |
| `sigungu` | `string` | **필수 / required** | 주민등록 주소지의 시군구(예: 구로구) |
| `includeAddressHistory` | `string` | 선택 / optional | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | `string` | 선택 / optional | Y 이면 세대원 전체를 포함한다. 기본 Y |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_resident_registration","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","sido":"<sido>","sigungu":"<sigungu>"}}}
```

<a id="get-resident-registration"></a>

### `get_resident_registration` — 주민등록표등본 발급 결과

REST: `POST /rest/get_resident_registration` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_resident_registration의 transactionId로 승인 상태와 주민등록표등본 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_resident_registration 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_resident_registration","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-resident-registration-cho"></a>

### `req_resident_registration_cho` — 주민등록표초본 발급 인증 요청

REST: `POST /rest/req_resident_registration_cho` · 요금: 인증 발송 성공 시 100P(결과 포함 전액)

주민등록표초본 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_resident_registration_cho에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `purposeCd` | `string` | 선택 / optional | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | `string` | 선택 / optional | 제출할 기관명. 기본 공란 |
| `sido` | `string` | **필수 / required** | 주민등록 주소지의 시도(예: 서울특별시) |
| `sigungu` | `string` | **필수 / required** | 주민등록 주소지의 시군구(예: 구로구) |
| `includeAddressHistory` | `string` | 선택 / optional | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includePersonalHistory` | `string` | 선택 / optional | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_resident_registration_cho","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","sido":"<sido>","sigungu":"<sigungu>"}}}
```

<a id="get-resident-registration-cho"></a>

### `get_resident_registration_cho` — 주민등록표초본 발급 결과

REST: `POST /rest/get_resident_registration_cho` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_resident_registration_cho의 transactionId로 승인 상태와 주민등록표초본 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_resident_registration_cho 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_resident_registration_cho","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-business-sales"></a>

### `req_business_sales` — 사업자 매출조회 인증 요청

REST: `POST /rest/req_business_sales` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

사업자 매출조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_sales에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `businessYear` | `string` | 선택 / optional | 귀속연도 4자리. 없으면 지난해 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |
| `businessMonths` | `integer` | 선택 / optional | 조회 반기 기준 개월 수(1~12). 6 이하면 상반기, 7 이상이면 하반기입니다. 기본 12 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_business_sales","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-business-sales"></a>

### `get_business_sales` — 사업자 매출조회 결과

REST: `POST /rest/get_business_sales` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_business_sales의 transactionId로 승인 상태와 사업자 매출조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_business_sales 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_business_sales","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-business-purchase"></a>

### `req_business_purchase` — 사업자 매입조회 인증 요청

REST: `POST /rest/req_business_purchase` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

사업자 매입조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_purchase에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `businessYear` | `string` | 선택 / optional | 귀속연도 4자리. 없으면 지난해 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |
| `businessMonths` | `integer` | 선택 / optional | 조회 반기 기준 개월 수(1~12). 6 이하면 상반기, 7 이상이면 하반기입니다. 기본 12 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_business_purchase","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-business-purchase"></a>

### `get_business_purchase` — 사업자 매입조회 결과

REST: `POST /rest/get_business_purchase` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_business_purchase의 transactionId로 승인 상태와 사업자 매입조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_business_purchase 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_business_purchase","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-sales-list"></a>

### `req_etax_sales_list` — 전자세금계산서 매출내역 조회 인증 요청

REST: `POST /rest/req_etax_sales_list` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 매출내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_sales_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_sales_list","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-etax-sales-list"></a>

### `get_etax_sales_list` — 전자세금계산서 매출내역 조회 결과

REST: `POST /rest/get_etax_sales_list` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_sales_list의 transactionId로 승인 상태와 전자세금계산서 매출내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_sales_list 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_sales_list","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-purchase-list"></a>

### `req_etax_purchase_list` — 전자세금계산서 매입내역 조회 인증 요청

REST: `POST /rest/req_etax_purchase_list` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 매입내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_purchase_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_purchase_list","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-etax-purchase-list"></a>

### `get_etax_purchase_list` — 전자세금계산서 매입내역 조회 결과

REST: `POST /rest/get_etax_purchase_list` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_purchase_list의 transactionId로 승인 상태와 전자세금계산서 매입내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_purchase_list 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_purchase_list","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-sales-summary"></a>

### `req_etax_sales_summary` — 전자세금계산서 매출 합계표 조회 인증 요청

REST: `POST /rest/req_etax_sales_summary` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 매출 합계표 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_sales_summary에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_sales_summary","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-etax-sales-summary"></a>

### `get_etax_sales_summary` — 전자세금계산서 매출 합계표 조회 결과

REST: `POST /rest/get_etax_sales_summary` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_sales_summary의 transactionId로 승인 상태와 전자세금계산서 매출 합계표 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_sales_summary 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_sales_summary","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-purchase-summary"></a>

### `req_etax_purchase_summary` — 전자세금계산서 매입 합계표 조회 인증 요청

REST: `POST /rest/req_etax_purchase_summary` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 매입 합계표 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_purchase_summary에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_purchase_summary","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-etax-purchase-summary"></a>

### `get_etax_purchase_summary` — 전자세금계산서 매입 합계표 조회 결과

REST: `POST /rest/get_etax_purchase_summary` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_purchase_summary의 transactionId로 승인 상태와 전자세금계산서 매입 합계표 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_purchase_summary 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_purchase_summary","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-stats"></a>

### `req_etax_stats` — 전자세금계산서 매입·매출 통계 조회 인증 요청

REST: `POST /rest/req_etax_stats` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 매입·매출 통계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_stats에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `from` | `string` | 선택 / optional | 조회 시작 연월 6자리(YYYYMM). 없으면 올해 1월 |
| `to` | `string` | 선택 / optional | 조회 종료 연월 6자리(YYYYMM). 없으면 이번 달 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_stats","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-etax-stats"></a>

### `get_etax_stats` — 전자세금계산서 매입·매출 통계 조회 결과

REST: `POST /rest/get_etax_stats` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_stats의 transactionId로 승인 상태와 전자세금계산서 매입·매출 통계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_stats 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_stats","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-client-list"></a>

### `req_etax_client_list` — 전자세금계산서 거래처 목록 조회 인증 요청

REST: `POST /rest/req_etax_client_list` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 거래처 목록 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_client_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `keyword` | `string` | 선택 / optional | 거래처 이름 일부로 걸러 볼 때 쓴다(40자 이내) |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_client_list","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-etax-client-list"></a>

### `get_etax_client_list` — 전자세금계산서 거래처 목록 조회 결과

REST: `POST /rest/get_etax_client_list` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_client_list의 transactionId로 승인 상태와 전자세금계산서 거래처 목록 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_client_list 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_client_list","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-item-list"></a>

### `req_etax_item_list` — 전자세금계산서 내품목 목록 조회 인증 요청

REST: `POST /rest/req_etax_item_list` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 내품목 목록 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_item_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `keyword` | `string` | 선택 / optional | 품목 이름 일부로 걸러 볼 때 쓴다(40자 이내) |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_item_list","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>"}}}
```

<a id="get-etax-item-list"></a>

### `get_etax_item_list` — 전자세금계산서 내품목 목록 조회 결과

REST: `POST /rest/get_etax_item_list` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_item_list의 transactionId로 승인 상태와 전자세금계산서 내품목 목록 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_item_list 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_item_list","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-issue"></a>

### `req_etax_issue` — 전자세금계산서 발급 인증 요청

REST: `POST /rest/req_etax_issue` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_issue에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 발행자 사업자등록번호 10자리 |
| `idempotency_key` | `string` | **필수 / required** | 같은 발급을 두 번 처리하지 않게 하는 요청 키 |
| `buyerNo` | `string` | **필수 / required** | 공급받는자 사업자등록번호 10자리 |
| `buyerName` | `string` | **필수 / required** | 공급받는자 상호 |
| `writtenDate` | `string` | 선택 / optional | 작성일자 8자리(YYYYMMDD). 없으면 오늘 |
| `purpose` | `string` | 선택 / optional | 영수/청구 구분. 영수(01) 또는 청구(02, 기본) |
| `remark` | `string` | 선택 / optional | 비고(200자 이내, 넘으면 ETAX_ISSUE_REMARK_TOO_LONG 으로 거절) |
| `items` | `array` | **필수 / required** | 품목 목록(itemName·quantity·unitPrice·supplyAmount·taxAmount) |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_issue","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>","idempotency_key":"<idempotency_key>","buyerNo":"<buyerNo>","buyerName":"<buyerName>","items":"<items>"}}}
```

<a id="get-etax-issue"></a>

### `get_etax_issue` — 전자세금계산서 발급 결과

REST: `POST /rest/get_etax_issue` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_issue의 transactionId로 승인 상태와 전자세금계산서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_issue 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_issue","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-amend"></a>

### `req_etax_amend` — 수정세금계산서 발급 인증 요청

REST: `POST /rest/req_etax_amend` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

수정세금계산서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_amend에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 발행자 사업자등록번호 10자리 |
| `idempotency_key` | `string` | **필수 / required** | 같은 발급을 두 번 처리하지 않게 하는 요청 키 |
| `originApprovalNo` | `string` | **필수 / required** | 수정 대상 원본 승인번호 |
| `amendCode` | `string` | **필수 / required** | 수정사유 코드 1~6 |
| `amendReason` | `string` | 선택 / optional | 수정사유 설명 |
| `buyerNo` | `string` | **필수 / required** | 공급받는자 사업자등록번호 10자리 |
| `buyerName` | `string` | **필수 / required** | 공급받는자 상호 |
| `writtenDate` | `string` | 선택 / optional | 작성일자 8자리(YYYYMMDD). 없으면 오늘 |
| `items` | `array` | **필수 / required** | 품목 목록(itemName·quantity·unitPrice·supplyAmount·taxAmount) |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_amend","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>","idempotency_key":"<idempotency_key>","originApprovalNo":"<originApprovalNo>","amendCode":"<amendCode>","buyerNo":"<buyerNo>","buyerName":"<buyerName>","items":"<items>"}}}
```

<a id="get-etax-amend"></a>

### `get_etax_amend` — 수정세금계산서 발급 결과

REST: `POST /rest/get_etax_amend` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_amend의 transactionId로 승인 상태와 수정세금계산서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_amend 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_amend","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-etax-status"></a>

### `req_etax_status` — 전자세금계산서 전송 상태 조회 인증 요청

REST: `POST /rest/req_etax_status` · 요금: 인증 발송 성공 시 80P(결과 포함 전액)

전자세금계산서 전송 상태 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_status에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `approval_nos` | `array` | **필수 / required** | 확인할 승인번호 목록(최대 100건) |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_etax_status","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","businessNo":"<businessNo>","approval_nos":"<approval_nos>"}}}
```

<a id="get-etax-status"></a>

### `get_etax_status` — 전자세금계산서 전송 상태 조회 결과

REST: `POST /rest/get_etax_status` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_etax_status의 transactionId로 승인 상태와 전자세금계산서 전송 상태 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_etax_status 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_etax_status","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-vehicle-history"></a>

### `req_vehicle_history` — 차량 통합이력조회 인증 요청

REST: `POST /rest/req_vehicle_history` · 요금: 인증 발송 성공 시 488P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

차량 통합이력조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `products` | `array` | 선택 / optional | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `carNumber` | `string` | 선택 / optional | 자동차등록번호 ('차량 통합이력조회'를 고를 때 필요) |
| `rrn` | `string` | 선택 / optional | 조회자 본인의 주민등록번호 뒤 7자리 또는 전체 13자리. 타인차량을 조회할 때도 조회자 본인의 값을 입력합니다. ('차량 통합이력조회'를 고를 때 필요) |
| `ownerName` | `string` | 선택 / optional | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. ('gov24_vehicle_register_doc'를 고를 때 필요) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 |
| `privacy` | `string` | 선택 / optional | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | `string` | 선택 / optional | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | `string` | 선택 / optional | 사용본거지 법정동코드. 생략 가능 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_vehicle_history","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-vehicle-history"></a>

### `get_vehicle_history` — 차량 통합이력조회 결과

REST: `POST /rest/get_vehicle_history` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_vehicle_history의 transactionId로 승인 상태와 차량 통합이력조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_vehicle_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_vehicle_history","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-income-bundle"></a>

### `req_income_bundle` — 소득 통합조회 인증 요청

REST: `POST /rest/req_income_bundle` · 요금: 인증 발송 성공 시 188P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

소득 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `incomeYears` | `integer` | 선택 / optional | 소득 조회 연수(1~5). 기본 1 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_income_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-income-bundle"></a>

### `get_income_bundle` — 소득 통합조회 결과

REST: `POST /rest/get_income_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_income_bundle의 transactionId로 승인 상태와 소득 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_income_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_income_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-tax-bundle"></a>

### `req_tax_bundle` — 국세 신고·납부 통합조회 인증 요청

REST: `POST /rest/req_tax_bundle` · 요금: 인증 발송 성공 시 230P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

국세 신고·납부 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `years` | `integer` | 선택 / optional | 조회 연수(1~10). 기본 1 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_tax_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-tax-bundle"></a>

### `get_tax_bundle` — 국세 신고·납부 통합조회 결과

REST: `POST /rest/get_tax_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_tax_bundle의 transactionId로 승인 상태와 국세 신고·납부 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_tax_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_tax_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-housing-bundle"></a>

### `req_housing_bundle` — 주택금융 통합조회 인증 요청

REST: `POST /rest/req_housing_bundle` · 요금: 인증 발송 성공 시 230P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

주택금융 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_housing_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-housing-bundle"></a>

### `get_housing_bundle` — 주택금융 통합조회 결과

REST: `POST /rest/get_housing_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_housing_bundle의 transactionId로 승인 상태와 주택금융 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_housing_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_housing_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-license-bundle"></a>

### `req_license_bundle` — 운전·차량 행정 통합조회 인증 요청

REST: `POST /rest/req_license_bundle` · 요금: 인증 발송 성공 시 146P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

운전·차량 행정 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_license_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_license_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-license-bundle"></a>

### `get_license_bundle` — 운전·차량 행정 통합조회 결과

REST: `POST /rest/get_license_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_license_bundle의 transactionId로 승인 상태와 운전·차량 행정 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_license_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_license_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-nhis-bundle"></a>

### `req_nhis_bundle` — 건강보험 통합조회·발급 인증 요청

REST: `POST /rest/req_nhis_bundle` · 요금: 인증 발송 성공 시 200P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

건강보험 통합조회·발급을 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `products` | `array` | 선택 / optional | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `insuranceYears` | `number` | 선택 / optional | 보험료 조회 연수(1~3). 기본 1 |
| `business_no` | `string` | 선택 / optional | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | `string` | 선택 / optional | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | `string` | 선택 / optional | 조회 시작 연도 4자리 |
| `yearTo` | `string` | 선택 / optional | 조회 종료 연도 4자리 |
| `monthFrom` | `string` | 선택 / optional | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | `string` | 선택 / optional | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | `string` | 선택 / optional | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)·school(학교제출용)·income_tax(종합소득세신고용) |
| `language` | `string` | 선택 / optional | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | `string` | 선택 / optional | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | `string` | 선택 / optional | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | `string` | 선택 / optional | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_nhis_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-nhis-bundle"></a>

### `get_nhis_bundle` — 건강보험 통합조회·발급 결과

REST: `POST /rest/get_nhis_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_nhis_bundle의 transactionId로 승인 상태와 건강보험 통합조회·발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_nhis_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_nhis_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-family-cert-bundle"></a>

### `req_family_cert_bundle` — 가족관계 증명서 통합발급 인증 요청

REST: `POST /rest/req_family_cert_bundle` · 요금: 인증 발송 성공 시 146P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

가족관계 증명서 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |
| `auth_type` | `string` | 선택 / optional | 인증 방식. simple(간편인증, 기본)·certificate(공동인증서) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_family_cert_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-family-cert-bundle"></a>

### `get_family_cert_bundle` — 가족관계 증명서 통합발급 결과

REST: `POST /rest/get_family_cert_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_family_cert_bundle의 transactionId로 승인 상태와 가족관계 증명서 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_family_cert_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_family_cert_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-nps-cert-bundle"></a>

### `req_nps_cert_bundle` — 국민연금 증명서 통합발급 인증 요청

REST: `POST /rest/req_nps_cert_bundle` · 요금: 인증 발송 성공 시 146P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

국민연금 증명서 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `lang` | `string` | 선택 / optional | 발급 언어. K 국문(기본) · E 영문 |
| `purpose` | `string` | 선택 / optional | 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 |
| `pdf` | `boolean` | 선택 / optional | true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 발급 형식. json 조회값만(기본) · pdf PDF만 · both 둘 다 |
| `maskRrn` | `boolean` | 선택 / optional | 주민등록번호 뒤 6자리 가림. 기본 true(부분표출) |
| `workplaceNo` | `string` | 선택 / optional | 사업장관리번호. 생략하면 가장 최근 사업장으로 발급합니다. |
| `fromYear` | `string` | 선택 / optional | 조회 시작 연도 4자리. 기본 1988 |
| `toYear` | `string` | 선택 / optional | 조회 끝 연도 4자리. 기본 올해 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_nps_cert_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-nps-cert-bundle"></a>

### `get_nps_cert_bundle` — 국민연금 증명서 통합발급 결과

REST: `POST /rest/get_nps_cert_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_nps_cert_bundle의 transactionId로 승인 상태와 국민연금 증명서 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_nps_cert_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_nps_cert_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-nps-insolvency-bundle"></a>

### `req_nps_insolvency_bundle` — 개인회생 국민연금 증빙 통합발급 인증 요청

REST: `POST /rest/req_nps_insolvency_bundle` · 요금: 인증 발송 성공 시 146P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

개인회생 국민연금 증빙 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_insolvency_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `purpose` | `string` | 선택 / optional | 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 |
| `pdf` | `boolean` | 선택 / optional | true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 발급 형식. json 조회값만(기본) · pdf PDF만 · both 둘 다 |
| `lang` | `string` | 선택 / optional | 발급 언어. K 국문(기본) · E 영문 |
| `maskRrn` | `boolean` | 선택 / optional | 주민등록번호 뒤 6자리 가림. 기본 true(부분표출) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_nps_insolvency_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-nps-insolvency-bundle"></a>

### `get_nps_insolvency_bundle` — 개인회생 국민연금 증빙 통합발급 결과

REST: `POST /rest/get_nps_insolvency_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_nps_insolvency_bundle의 transactionId로 승인 상태와 개인회생 국민연금 증빙 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_nps_insolvency_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_nps_insolvency_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-gov24-bundle"></a>

### `req_gov24_bundle` — 민원서류 통합조회 인증 요청

REST: `POST /rest/req_gov24_bundle` · 요금: 인증 발송 성공 시 1140P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

민원서류 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_gov24_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `products` | `array` | 선택 / optional | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `sido` | `string` | 선택 / optional | 주민등록 주소지의 시도(예: 서울특별시) ('gov24_resident_registration'를 고를 때 필요) |
| `sigungu` | `string` | 선택 / optional | 주민등록 주소지의 시군구(예: 구로구) ('gov24_resident_registration'를 고를 때 필요) |
| `docNo` | `string` | 선택 / optional | 확인서 문서번호(예: HRD-0000-0000) ('gov24_confirm_verify'를 고를 때 필요) |
| `customerNo` | `string` | 선택 / optional | 한전 고객번호 10자리 ('gov24_power_bill'를 고를 때 필요) |
| `carNumber` | `string` | 선택 / optional | 자동차 등록번호. 예: 12가1234 ('gov24_vehicle_register_doc'를 고를 때 필요) |
| `ownerName` | `string` | 선택 / optional | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. ('gov24_vehicle_register_doc'를 고를 때 필요) |
| `licenseNo` | `string` | 선택 / optional | 운전면허번호 12자리. 예: 111465276810 ('gov24_driver_career_cert'를 고를 때 필요) |
| `address` | `string` | 선택 / optional | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 ('gov24_local_tax_clearance_cert'를 고를 때 필요) |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `purposeCd` | `string` | 선택 / optional | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | `string` | 선택 / optional | 제출할 기관명. 기본 공란 |
| `includeAddressHistory` | `string` | 선택 / optional | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | `string` | 선택 / optional | Y 이면 세대원 전체를 포함한다. 기본 Y |
| `includePersonalHistory` | `string` | 선택 / optional | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N |
| `billYm` | `string` | 선택 / optional | 청구년월 YYYYMM. 기본 이번 달 |
| `bungi` | `string` | 선택 / optional | 본거지의 지번(본번-부번). address 를 넣지 않을 때 대신 씁니다. 예: 123-4 |
| `serviceStatus` | `string` | 선택 / optional | 복무 상태. '복무 마침' 또는 '복무 안마침'(최근 1개월 이내 전역자 포함) 중 하나입니다. 생략하면 복무 안마침(미필)으로 발급합니다. 군필자는 '복무 마침'을 넣습니다. |
| `language` | `string` | 선택 / optional | 언어구분. 국문(한글)만 지원합니다. 영문은 사람이 직접 승인해야 해서 즉시 발급되지 않으므로 영문을 넣으면 접수 전에 거절합니다. |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 |
| `privacy` | `string` | 선택 / optional | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | `string` | 선택 / optional | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | `string` | 선택 / optional | 사용본거지 법정동코드. 생략 가능 |
| `reason` | `string` | 선택 / optional | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' |
| `zipcode` | `string` | 선택 / optional | 우편번호 5자리. 생략 가능 |
| `addressDetail` | `string` | 선택 / optional | 상세주소. 예: 101동 1001호 |
| `purpose` | `string` | 선택 / optional | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | `string` | 선택 / optional | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | `string` | 선택 / optional | 납세자명. 생략하면 신청인 성명 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_gov24_bundle","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-gov24-bundle"></a>

### `get_gov24_bundle` — 민원서류 통합조회 결과

REST: `POST /rest/get_gov24_bundle` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_gov24_bundle의 transactionId로 승인 상태와 민원서류 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_gov24_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_gov24_bundle","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-driver-hiring-check"></a>

### `req_pkg_driver_hiring_check` — 운전직 채용 패키지 인증 요청

REST: `POST /rest/req_pkg_driver_hiring_check` · 요금: 인증 발송 성공 시 454P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

운전직 채용 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_driver_hiring_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `licenseNo` | `string` | **필수 / required** | 운전면허번호 12자리. 예: 111465276810 |
| `reason` | `string` | 선택 / optional | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_driver_hiring_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","licenseNo":"<licenseNo>"}}}
```

<a id="get-pkg-driver-hiring-check"></a>

### `get_pkg_driver_hiring_check` — 운전직 채용 패키지 결과

REST: `POST /rest/get_pkg_driver_hiring_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_driver_hiring_check의 transactionId로 승인 상태와 운전직 채용 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_driver_hiring_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_driver_hiring_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-career-verification"></a>

### `req_pkg_career_verification` — 경력 검증 패키지 인증 요청

REST: `POST /rest/req_pkg_career_verification` · 요금: 인증 발송 성공 시 230P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

경력 검증 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_career_verification에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `from` | `string` | 선택 / optional | 조회 시작 연월(YYYY-MM). 기본 1988-01 |
| `to` | `string` | 선택 / optional | 조회 종료 연월(YYYY-MM). 기본 이번 달 |
| `insuranceYears` | `number` | 선택 / optional | 보험료 조회 연수(1~3). 기본 1 |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `se` | `string` | 선택 / optional | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | `string` | 선택 / optional | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | `string` | 선택 / optional | 조회종료년월 YYYYMM. 기본 이번 달 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `amount_open_yn` | `string` | 선택 / optional | 금액 공개 여부 Y/N(생략 시 N) |
| `income_source_open_yn` | `string` | 선택 / optional | 소득발생처 공개 여부 Y/N(생략 시 Y) |
| `withholding_all_print_yn` | `string` | 선택 / optional | 원천징수의무자 전체 표시 Y/N(생략 시 N) |
| `address_open_yn` | `string` | 선택 / optional | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | `string` | 선택 / optional | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_career_verification","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","year":"<year>"}}}
```

<a id="get-pkg-career-verification"></a>

### `get_pkg_career_verification` — 경력 검증 패키지 결과

REST: `POST /rest/get_pkg_career_verification` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_career_verification의 transactionId로 승인 상태와 경력 검증 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_career_verification 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_career_verification","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-year-end-tax-check"></a>

### `req_pkg_year_end_tax_check` — 연말정산·종소세 패키지 인증 요청

REST: `POST /rest/req_pkg_year_end_tax_check` · 요금: 인증 발송 성공 시 328P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

연말정산·종소세 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_year_end_tax_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `incomeYears` | `number` | 선택 / optional | 조회 연수(1~5). 기본 1 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `years` | `number` | 선택 / optional | 조회 연수(1~5). 기본 1 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `address_open_yn` | `string` | 선택 / optional | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | `string` | 선택 / optional | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `purposeCd` | `string` | 선택 / optional | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | `string` | 선택 / optional | 제출할 기관명. 기본 공란 |
| `sido` | `string` | **필수 / required** | 주민등록 주소지의 시도(예: 서울특별시) |
| `sigungu` | `string` | **필수 / required** | 주민등록 주소지의 시군구(예: 구로구) |
| `includeAddressHistory` | `string` | 선택 / optional | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | `string` | 선택 / optional | Y 이면 세대원 전체를 포함한다. 기본 Y |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_year_end_tax_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","year":"<year>","sido":"<sido>","sigungu":"<sigungu>"}}}
```

<a id="get-pkg-year-end-tax-check"></a>

### `get_pkg_year_end_tax_check` — 연말정산·종소세 패키지 결과

REST: `POST /rest/get_pkg_year_end_tax_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_year_end_tax_check의 transactionId로 승인 상태와 연말정산·종소세 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_year_end_tax_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_year_end_tax_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-personal-rehabilitation-check"></a>

### `req_pkg_personal_rehabilitation_check` — 개인회생·파산 신청 패키지 인증 요청

REST: `POST /rest/req_pkg_personal_rehabilitation_check` · 요금: 인증 발송 성공 시 650P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

개인회생·파산 신청 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_personal_rehabilitation_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `amount_open_yn` | `string` | 선택 / optional | 금액 공개 여부 Y/N(생략 시 N) |
| `income_source_open_yn` | `string` | 선택 / optional | 소득발생처 공개 여부 Y/N(생략 시 Y) |
| `withholding_all_print_yn` | `string` | 선택 / optional | 원천징수의무자 전체 표시 Y/N(생략 시 N) |
| `address_open_yn` | `string` | 선택 / optional | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | `string` | 선택 / optional | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `cert_type` | `string` | 선택 / optional | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. |
| `start_month` | `string` | 선택 / optional | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | `string` | 선택 / optional | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | `string` | 선택 / optional | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | `string` | 선택 / optional | 발급유형(1 한글·2 영문, 생략 시 1) |
| `address` | `string` | **필수 / required** | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 |
| `zipcode` | `string` | 선택 / optional | 우편번호 5자리. 생략 가능 |
| `addressDetail` | `string` | 선택 / optional | 상세주소. 예: 101동 1001호 |
| `purpose` | `string` | 선택 / optional | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | `string` | 선택 / optional | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | `string` | 선택 / optional | 납세자명. 생략하면 신청인 성명 |
| `years` | `number` | 선택 / optional | 납부내역 조회 연수(1~10). 기본 1 |
| `pdf` | `boolean` | 선택 / optional | true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) |
| `purposeCd` | `string` | 선택 / optional | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | `string` | 선택 / optional | 제출할 기관명. 기본 공란 |
| `sido` | `string` | **필수 / required** | 주민등록 주소지의 시도(예: 서울특별시) |
| `sigungu` | `string` | **필수 / required** | 주민등록 주소지의 시군구(예: 구로구) |
| `includeAddressHistory` | `string` | 선택 / optional | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | `string` | 선택 / optional | Y 이면 세대원 전체를 포함한다. 기본 Y |
| `includePersonalHistory` | `string` | 선택 / optional | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N |
| `incomeYears` | `number` | 선택 / optional | 조회 연수(1~5). 기본 1 |
| `carNumber` | `string` | **필수 / required** | 자동차 등록번호. 예: 12가1234 |
| `ownerName` | `string` | **필수 / required** | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. |
| `privacy` | `string` | 선택 / optional | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | `string` | 선택 / optional | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | `string` | 선택 / optional | 사용본거지 법정동코드. 생략 가능 |
| `rrn` | `string` | **필수 / required** | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | `string` | **필수 / required** | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | `string` | 선택 / optional | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | `string` | 선택 / optional | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | `string` | 선택 / optional | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_personal_rehabilitation_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","year":"<year>","address":"<address>","sido":"<sido>","sigungu":"<sigungu>","carNumber":"<carNumber>","ownerName":"<ownerName>","rrn":"<rrn>","add_info":"<add_info>"}}}
```

<a id="get-pkg-personal-rehabilitation-check"></a>

### `get_pkg_personal_rehabilitation_check` — 개인회생·파산 신청 패키지 결과

REST: `POST /rest/get_pkg_personal_rehabilitation_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_personal_rehabilitation_check의 transactionId로 승인 상태와 개인회생·파산 신청 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_personal_rehabilitation_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_personal_rehabilitation_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-business-loan-check"></a>

### `req_pkg_business_loan_check` — 사업자 대출·정책자금 패키지 인증 요청

REST: `POST /rest/req_pkg_business_loan_check` · 요금: 인증 발송 성공 시 454P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

사업자 대출·정책자금 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_business_loan_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `period` | `string` | 선택 / optional | 과세기간(1=1기, 2=2기, all=연간) |
| `cert_type` | `string` | 선택 / optional | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. |
| `start_month` | `string` | 선택 / optional | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | `string` | 선택 / optional | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | `string` | 선택 / optional | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | `string` | 선택 / optional | 발급유형(1 한글·2 영문, 생략 시 1) |
| `address` | `string` | **필수 / required** | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 |
| `zipcode` | `string` | 선택 / optional | 우편번호 5자리. 생략 가능 |
| `addressDetail` | `string` | 선택 / optional | 상세주소. 예: 101동 1001호 |
| `purpose` | `string` | 선택 / optional | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | `string` | 선택 / optional | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | `string` | 선택 / optional | 납세자명. 생략하면 신청인 성명 |
| `unifiedNo` | `string` | **필수 / required** | 통합납부번호 |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `businessYear` | `string` | 선택 / optional | 귀속연도 4자리. 없으면 지난해 |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_business_loan_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>","year":"<year>","address":"<address>","unifiedNo":"<unifiedNo>","businessNo":"<businessNo>"}}}
```

<a id="get-pkg-business-loan-check"></a>

### `get_pkg_business_loan_check` — 사업자 대출·정책자금 패키지 결과

REST: `POST /rest/get_pkg_business_loan_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_business_loan_check의 transactionId로 승인 상태와 사업자 대출·정책자금 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_business_loan_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_business_loan_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-business-closure-check"></a>

### `req_pkg_business_closure_check` — 폐업 정리 패키지 인증 요청

REST: `POST /rest/req_pkg_business_closure_check` · 요금: 인증 발송 성공 시 314P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

폐업 정리 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_business_closure_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `years` | `number` | 선택 / optional | 조회 연수(1~10). 기본 1 |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `period` | `string` | 선택 / optional | 과세기간(1=1기, 2=2기, all=연간) |
| `cert_type` | `string` | 선택 / optional | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. |
| `start_month` | `string` | 선택 / optional | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | `string` | 선택 / optional | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | `string` | 선택 / optional | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | `string` | 선택 / optional | 발급유형(1 한글·2 영문, 생략 시 1) |
| `unifiedNo` | `string` | **필수 / required** | 통합납부번호 |
| `businessNo` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_business_closure_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>","year":"<year>","unifiedNo":"<unifiedNo>","businessNo":"<businessNo>"}}}
```

<a id="get-pkg-business-closure-check"></a>

### `get_pkg_business_closure_check` — 폐업 정리 패키지 결과

REST: `POST /rest/get_pkg_business_closure_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_business_closure_check의 transactionId로 승인 상태와 폐업 정리 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_business_closure_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_business_closure_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-rental-eligibility-check"></a>

### `req_pkg_rental_eligibility_check` — 대여 자격 확인 패키지 인증 요청

REST: `POST /rest/req_pkg_rental_eligibility_check` · 요금: 인증 발송 성공 시 188P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

대여 자격 확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_eligibility_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_rental_eligibility_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>"}}}
```

<a id="get-pkg-rental-eligibility-check"></a>

### `get_pkg_rental_eligibility_check` — 대여 자격 확인 패키지 결과

REST: `POST /rest/get_pkg_rental_eligibility_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_rental_eligibility_check의 transactionId로 승인 상태와 대여 자격 확인 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_rental_eligibility_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_rental_eligibility_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-traffic-accident-check"></a>

### `req_pkg_traffic_accident_check` — 교통사고 처리 패키지 인증 요청

REST: `POST /rest/req_pkg_traffic_accident_check` · 요금: 인증 발송 성공 시 244P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

교통사고 처리 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_traffic_accident_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |
| `carNumber` | `string` | **필수 / required** | 자동차 등록번호. 예: 12가1234 |
| `ownerName` | `string` | **필수 / required** | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 |
| `privacy` | `string` | 선택 / optional | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | `string` | 선택 / optional | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | `string` | 선택 / optional | 사용본거지 법정동코드. 생략 가능 |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `licenseNo` | `string` | **필수 / required** | 운전면허번호 12자리. 예: 111465276810 |
| `reason` | `string` | 선택 / optional | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_traffic_accident_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","rrn":"<rrn>","carNumber":"<carNumber>","ownerName":"<ownerName>","licenseNo":"<licenseNo>"}}}
```

<a id="get-pkg-traffic-accident-check"></a>

### `get_pkg_traffic_accident_check` — 교통사고 처리 패키지 결과

REST: `POST /rest/get_pkg_traffic_accident_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_traffic_accident_check의 transactionId로 승인 상태와 교통사고 처리 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_traffic_accident_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_traffic_accident_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-healthcare-check"></a>

### `req_pkg_healthcare_check` — 헬스케어 조회 패키지 인증 요청

REST: `POST /rest/req_pkg_healthcare_check` · 요금: 인증 발송 성공 시 188P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

헬스케어 조회 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_healthcare_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `se` | `string` | 선택 / optional | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | `string` | 선택 / optional | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | `string` | 선택 / optional | 조회종료년월 YYYYMM. 기본 이번 달 |
| `business_no` | `string` | 선택 / optional | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | `string` | 선택 / optional | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | `string` | 선택 / optional | 조회 시작 연도 4자리 |
| `yearTo` | `string` | 선택 / optional | 조회 종료 연도 4자리 |
| `monthFrom` | `string` | 선택 / optional | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | `string` | 선택 / optional | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | `string` | 선택 / optional | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)·school(학교제출용)·income_tax(종합소득세신고용) |
| `language` | `string` | 선택 / optional | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | `string` | 선택 / optional | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | `string` | 선택 / optional | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | `string` | 선택 / optional | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_healthcare_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao"}}}
```

<a id="get-pkg-healthcare-check"></a>

### `get_pkg_healthcare_check` — 헬스케어 조회 패키지 결과

REST: `POST /rest/get_pkg_healthcare_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_healthcare_check의 transactionId로 승인 상태와 헬스케어 조회 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_healthcare_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_healthcare_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-vat-filing-check"></a>

### `req_pkg_vat_filing_check` — 부가가치세 통합 조회 패키지 인증 요청

REST: `POST /rest/req_pkg_vat_filing_check` · 요금: 인증 발송 성공 시 230P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

부가가치세 통합 조회 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_vat_filing_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `period` | `string` | 선택 / optional | 과세기간(1=1기, 2=2기, all=연간) |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `years` | `number` | 선택 / optional | 조회 연수(1~10). 기본 1 |
| `start_month` | `string` | 선택 / optional | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | `string` | 선택 / optional | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | `string` | 선택 / optional | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | `string` | 선택 / optional | 발급유형(1 한글·2 영문, 생략 시 1) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_vat_filing_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>","year":"<year>"}}}
```

<a id="get-pkg-vat-filing-check"></a>

### `get_pkg_vat_filing_check` — 부가가치세 통합 조회 패키지 결과

REST: `POST /rest/get_pkg_vat_filing_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_vat_filing_check의 transactionId로 승인 상태와 부가가치세 통합 조회 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_vat_filing_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_vat_filing_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-franchise-sales-check"></a>

### `req_pkg_franchise_sales_check` — 가맹점 매출 정산 패키지 인증 요청

REST: `POST /rest/req_pkg_franchise_sales_check` · 요금: 인증 발송 성공 시 146P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

가맹점 매출 정산 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_franchise_sales_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `year` | `string` | 선택 / optional | 조회연도 4자리. 기본 올해 |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `from` | `string` | 선택 / optional | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | `string` | 선택 / optional | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `bind_id` | `string` | 선택 / optional | 이미 확인한 사업자 바인딩 ID |
| `agreed` | `boolean` | 선택 / optional | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `period` | `string` | 선택 / optional | 과세기간(1=1기, 2=2기, all=연간) |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_franchise_sales_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>"}}}
```

<a id="get-pkg-franchise-sales-check"></a>

### `get_pkg_franchise_sales_check` — 가맹점 매출 정산 패키지 결과

REST: `POST /rest/get_pkg_franchise_sales_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_franchise_sales_check의 transactionId로 승인 상태와 가맹점 매출 정산 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_franchise_sales_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_franchise_sales_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="req-pkg-counterparty-docs-check"></a>

### `req_pkg_counterparty_docs_check` — 거래처 검증 서류 패키지 인증 요청

REST: `POST /rest/req_pkg_counterparty_docs_check` · 요금: 인증 발송 성공 시 230P(결과 포함 전액, 고른 항목·조회 범위에 따라 달라짐)

거래처 검증 서류 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_counterparty_docs_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

공통 입력 `name`·`birthDate`·`phone`·`authProvider`·`telco` 와 응답·과금은 [간편인증 데이터 조회 공통 계약](#simple-auth-data)을 따릅니다.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `business_type` | `string` | 선택 / optional | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | `string` | 선택 / optional | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | `string` | 선택 / optional | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | `string` | **필수 / required** | 사업자등록번호 10자리 |
| `engl_yn` | `string` | 선택 / optional | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | `string` | 선택 / optional | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | `string` | 선택 / optional | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | `string` | 선택 / optional | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `quantity` | `string` | 선택 / optional | 발급희망수량 1~5(생략 시 1) |
| `email` | `string` | 선택 / optional | 이메일(미입력 시 회원정보) |
| `fax_no` | `string` | 선택 / optional | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | `string` | 선택 / optional | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | `string` (json / pdf / both) | 선택 / optional | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `year` | `string` | **필수 / required** | 귀속연도 4자리(최근 5년) |
| `period` | `string` | 선택 / optional | 과세기간(1=1기, 2=2기, all=연간) |
| `cert_type` | `string` | 선택 / optional | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. |
| `start_month` | `string` | 선택 / optional | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | `string` | 선택 / optional | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | `string` | 선택 / optional | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | `string` | 선택 / optional | 발급유형(1 한글·2 영문, 생략 시 1) |
| `agreed` | `boolean` | 선택 / optional | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |
| `bind_id` | `string` | 선택 / optional | 이전 사업자 조회 결과에서 받은 bind_id. 같은 계정·같은 사업자등록번호이고 유효기간(90일) 안이면 agreed 없이 접수합니다. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"req_pkg_counterparty_docs_check","arguments":{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"kakao","business_no":"<business_no>","year":"<year>"}}}
```

<a id="get-pkg-counterparty-docs-check"></a>

### `get_pkg_counterparty_docs_check` — 거래처 검증 서류 패키지 결과

REST: `POST /rest/get_pkg_counterparty_docs_check` · 요금: 접수 때 결제 완료; 결과 1회 무료, 2회부터 회당 30P

req_pkg_counterparty_docs_check의 transactionId로 승인 상태와 거래처 검증 서류 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `transactionId` | `string` | **필수 / required** | 동일 상품의 req_pkg_counterparty_docs_check 응답에서 받은 transactionId (소문자 16진수 32자리) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pkg_counterparty_docs_check","arguments":{"transactionId":"<transactionId>"}}}
```

<a id="registry-risk"></a>

### `registry_risk` — 등기부등본 위험 분석

REST: `POST /rest/registry_risk`

Analyze a Korean real estate registry certificate text for risk. 등기부등본 텍스트 또는 파싱 결과를 입력하면 권리 목록·위험 점수(0~100)·위험 사유와 체크리스트를 돌려줍니다. claim_amount(보증금)와 estimated_value(추정 시세)를 넣으면 담보비율과 회수 여력도 계산합니다. 법적 판단이 아닌 참고 분석입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `text` | `string` | 선택 / optional | 등기부등본 텍스트 |
| `claim_amount` | `integer` | 선택 / optional | 임차보증금 등 채권액(원) |
| `estimated_value` | `integer` | 선택 / optional | 추정 시세(원) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_risk","arguments":{}}}
```

<a id="registry-ai-analysis"></a>

### `registry_ai_analysis` — 등기부등본 AI 권리분석

REST: `POST /rest/registry_ai_analysis` · 요금: 분석 성공 시 150P, 경매 진행 정보 결합(auction_lookup) 성공 시 190P (입력 오류·판독 실패·분석 실패는 0P)

Analyze a Korean real estate registry certificate for auction rights. 등기부등본 원문(text)·PDF(base64)·등기 열람 작업 ID(job_id) 중 하나를 주면 말소기준권리, 인수·소멸 권리, 대항력 있는 임차인, 배당 예상을 정리합니다. 여러 등기부(최대 4)와 매각물건명세서(1)는 documents 로 함께 보내 종합 분석합니다. auction_lookup 을 켜면 법원 경매 진행 정보를 결합하고, 결과가 갈릴 수 있는 가정(보증기관 승계분 최우선변제, 신청채권자 청구액 기준)은 반대 가정의 배당표를 alternatives 로 함께 돌려줍니다. 분석이 성공했을 때만 150P(결합 성공 시 190P)가 차감됩니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `text` | `string` | 선택 / optional | 등기사항증명서 원문 텍스트. text·pdf·job_id·documents 중 하나가 필요 |
| `pdf` | `string` | 선택 / optional | 등기사항증명서 PDF 파일의 base64 문자열 (최대 약 10MB) |
| `job_id` | `string` | 선택 / optional | registry_realestate_jobs_create 로 열람한 작업 ID. 열람이 끝나지 않았으면 무과금으로 준비 중을 알려준다 |
| `documents` | `array` | 선택 / optional | 여러 문서를 함께 분석할 때 쓴다. 각 항목은 { text } 또는 { pdf(base64) } 이며 등기부 최대 4개·매각물건명세서 1개 |
| `expected_price` | `number` | 선택 / optional | 예상 낙찰가(원). 주면 배당 시뮬레이션에 쓴다(선택) |
| `auction_cost` | `number` | 선택 / optional | 경매 집행비용(원, 선택) |
| `price_round` | `integer` | 선택 / optional | 매각물건명세서의 몇 회차 최저가를 기준으로 할지(1~20, 선택) |
| `tenants` | `array` | 선택 / optional | 알고 있는 임차인 정보 배열(최대 20건, 선택). 각 항목은 unit(호실)·deposit(보증금)·move_in(전입일)·fixed_date(확정일자) 등을 담는다 |
| `format` | `string` (json / both) | 선택 / optional | 응답 형식. json(기본)·both(JSON 에 보고서 PDF base64 포함). 형식은 요금에 영향 없음 |
| `auction_lookup` | `boolean` | 선택 / optional | true 면 법원 경매 진행 정보(회차별 유찰·다음 매각기일·청구금액)를 결합한다. 조회에 성공하면 40P가 더해진다(선택) |
| `case_no` | `string` | 선택 / optional | 결합할 경매 사건번호(예: 2024타경50731). 생략하면 매각물건명세서의 사건번호(선택) |
| `court` | `string` | 선택 / optional | 관할 법원 이름(예: 수원지방법원). 생략하면 매각물건명세서의 법원(선택) |
| `item_no` | `integer` | 선택 / optional | 경매 물건번호(1~999, 선택) |
| `subrogee_small_tenant` | `string` (deny / allow) | 선택 / optional | 보증기관이 승계한 보증금에 소액임차인 최우선변제를 인정할지. deny(기본)·allow. 반대 가정 결과는 응답 alternatives 에 함께 담긴다(선택) |
| `claim_basis` | `string` (max / claim) | 선택 / optional | 경매 신청채권자 근저당권 청구액 기준. max(기본, 채권최고액)·claim(경매 청구금액, auction_lookup 으로 확인된 경우). 반대 기준 결과는 alternatives 에 담긴다(선택) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_ai_analysis","arguments":{}}}
```

<a id="registry-realestate-ai"></a>

### `registry_realestate_ai` — 부동산 등기 열람 + AI 권리분석

REST: `POST /rest/registry_realestate_ai` · 요금: 접수 때 1450P(열람 1300P + 분석 150P), 결과 1회 무료, 2회부터 회당 30P

View a Korean real estate registry and analyze its rights in two steps. 1단계: pin(부동산고유번호) 또는 query(주소)로 호출하면 등기 열람과 분석을 접수하고 전액 1450P 를 결제한 뒤 job_id 를 돌려줍니다. 2단계: 같은 Tool 에 job_id 를 넣어 다시 호출하면 열람이 끝난 등기부의 AI 분석 결과를 돌려줍니다(1회 무료, 2회부터 회당 30P). 아직 열람 중이면 무과금으로 준비 중을 알려주니 잠시 뒤 다시 호출하세요. 열람 과금이 크므로 사용자 확인 후 호출하세요.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pin` | `string` | 선택 / optional | 부동산고유번호 14자리. 특정 대상을 정확히 열람하려면 권장(1단계) |
| `query` | `string` | 선택 / optional | 주소 또는 부동산고유번호(1단계). 주소면 맞는 결과 중 맨 위 대상을 열람 |
| `job_id` | `string` | 선택 / optional | 1단계 응답의 job_id (2단계 분석) |
| `idempotency_key` | `string` | 선택 / optional | 중복 열람 방지 키(1단계, 권장) |
| `expected_price` | `number` | 선택 / optional | 예상 낙찰가(원). 주면 배당 시뮬레이션에 쓴다(선택) |
| `auction_cost` | `number` | 선택 / optional | 경매 집행비용(원, 선택) |
| `price_round` | `integer` | 선택 / optional | 매각물건명세서의 몇 회차 최저가를 기준으로 할지(1~20, 선택) |
| `tenants` | `array` | 선택 / optional | 알고 있는 임차인 정보 배열(최대 20건, 선택). 각 항목은 unit(호실)·deposit(보증금)·move_in(전입일)·fixed_date(확정일자) 등을 담는다 |
| `format` | `string` (json / both) | 선택 / optional | 응답 형식. json(기본)·both(JSON 에 보고서 PDF base64 포함). 형식은 요금에 영향 없음 |
| `auction_lookup` | `boolean` | 선택 / optional | true 면 법원 경매 진행 정보(회차별 유찰·다음 매각기일·청구금액)를 결합한다. 조회에 성공하면 40P가 더해진다(선택) |
| `case_no` | `string` | 선택 / optional | 결합할 경매 사건번호(예: 2024타경50731). 생략하면 매각물건명세서의 사건번호(선택) |
| `court` | `string` | 선택 / optional | 관할 법원 이름(예: 수원지방법원). 생략하면 매각물건명세서의 법원(선택) |
| `item_no` | `integer` | 선택 / optional | 경매 물건번호(1~999, 선택) |
| `subrogee_small_tenant` | `string` (deny / allow) | 선택 / optional | 보증기관이 승계한 보증금에 소액임차인 최우선변제를 인정할지. deny(기본)·allow. 반대 가정 결과는 응답 alternatives 에 함께 담긴다(선택) |
| `claim_basis` | `string` (max / claim) | 선택 / optional | 경매 신청채권자 근저당권 청구액 기준. max(기본, 채권최고액)·claim(경매 청구금액, auction_lookup 으로 확인된 경우). 반대 기준 결과는 alternatives 에 담긴다(선택) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"registry_realestate_ai","arguments":{}}}
```

<a id="iros-monitor-register"></a>

### `iros_monitor_register` — 등기 변동 모니터링 등록

REST: `POST /rest/iros_monitor` · 요금: 등록 50P + 60P × duration_days 를 등록 때 한 번에 차감 (중도 해지·환불 없음)

Register a Korean real estate or corporate registry for daily change monitoring. 부동산(target_type=realestate: lot_no 부동산고유번호 + owner_name 소유자명) 또는 법인(target_type=corporation: corp_reg_no 법인등록번호 또는 corp_biz_no 사업자등록번호)을 등록하면 매일 등기 변동을 확인하고 변동 시 알립니다. 기간(duration_days, 2~1000일) 이용료를 등록 때 한 번에 결제하며 중도에 멈출 수 없으므로 반드시 사용자에게 기간과 금액을 확인한 뒤 호출하세요. 결과는 iros_monitor_status·iros_monitor_changed 로 확인합니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `target_type` | `string` (realestate / corporation) | **필수 / required** | 대상 종류. realestate(부동산) 또는 corporation(법인) |
| `lot_no` | `string` | 선택 / optional | 등기 부동산 고유번호 19자리(하이픈 허용, realestate 필수) |
| `owner_name` | `string` | 선택 / optional | 등기상 소유자(또는 신청인) 이름 (realestate 필수) |
| `name_type` | `string` (owner / applicant) | 선택 / optional | owner_name 이 소유자(owner, 기본)인지 신청인(applicant)인지 |
| `corp_reg_no` | `string` | 선택 / optional | 법인등록번호 13자리(예: 110111-1234567, corporation, corp_biz_no 와 둘 중 하나) |
| `corp_biz_no` | `string` | 선택 / optional | 사업자등록번호 10자리 (corporation, corp_reg_no 와 둘 중 하나) |
| `duration_days` | `integer` | 선택 / optional | 모니터링 기간(일, 2~1000, 생략 시 30). 기간 이용료를 한 번에 차감 |
| `notify_channel` | `string` (Y / N / S / B) | 선택 / optional | 변동 알림 채널. Y 메일(기본)·S 문자·B 메일과 문자·N 받지 않음. 휴대폰 미인증 회원은 메일로 바뀜 |
| `idempotency_key` | `string` | 선택 / optional | 중복 등록 방지 키(권장). 같은 키로 다시 호출하면 기존 등록을 돌려준다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"iros_monitor_register","arguments":{"target_type":"realestate"}}}
```

<a id="iros-monitor-status"></a>

### `iros_monitor_status` — 등기 변동 모니터링 상태

REST: `POST /rest/iros_monitor/status` · 요금: 무료

Get the status and detected changes of one Korean registry monitoring target. iros_monitor_register 가 돌려준 target_id 로 대상 1건의 상태·기간·최근 확인 결과와 감지된 변동을 조회합니다. 무료입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `target_id` | `string` | **필수 / required** | iros_monitor_register 응답의 target_id |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"iros_monitor_status","arguments":{"target_id":"<target_id>"}}}
```

<a id="iros-monitor-changed"></a>

### `iros_monitor_changed` — 등기 변동 감지 대상 목록

REST: `POST /rest/iros_monitor/changed` · 요금: 무료

List Korean registry monitoring targets with detected changes. 내 모니터링 대상 중 등기 변동이 감지된 대상만 묶어서 돌려줍니다. 무료입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

입력 없음 / no input.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"iros_monitor_changed","arguments":{}}}
```

<a id="iros-monitor-list"></a>

### `iros_monitor_list` — 등기 변동 모니터링 목록

REST: `POST /rest/iros_monitor/list` · 요금: 무료

List all of my Korean registry monitoring targets. 등록한 모니터링 대상 전체의 상태·기간을 돌려줍니다(변동 내용은 iros_monitor_status·iros_monitor_changed 로 확인). 무료입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `business`

입력 없음 / no input.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"iros_monitor_list","arguments":{}}}
```

### `business_basic_bundle` — 사업자 기본 확인 묶음

Vendor basics in one call: business status, e-commerce registration and debarment check. 사업자 상태·통신판매업 신고·부정당제재를 한 번에 확인합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | `string` | 조건부 | 사업자등록번호 10자리입니다. 사업자정보·통신판매업 신고 조회에 씁니다. |
| `bizno` | `string` | 조건부 | 사업자등록번호 10자리입니다(부정당제재 조회가 쓰는 이름). 세 조회를 모두 받으려면 biz_no와 함께 보냅니다. |

### `company_bid_bundle` — 기업·입찰 확인 묶음

Company and public bid check in one call. 사업자 확인 3종과 입찰공고·낙찰 결과를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | `string` | 조건부 | 사업자등록번호 10자리입니다. 사업자정보·통신판매업 신고 조회에 씁니다. |
| `bizno` | `string` | 조건부 | 사업자등록번호 10자리입니다(부정당제재 조회가 쓰는 이름). |
| `startDate` | `string` | 조건부 | 입찰공고·낙찰 조회 시작 일시입니다(YYYYMMDD·YYYYMMDDHHMM). bidNtceNo가 없으면 endDate와 함께 필요합니다. |
| `endDate` | `string` | 조건부 | 입찰공고·낙찰 조회 종료 일시입니다. 시작일과의 차이는 31일 이하입니다. |
| `bidNtceNo` | `string` | 조건부 | 입찰공고번호입니다. 보내면 그 공고만 조회합니다. |
| `bizType` | `string` | 조건부 | 업무구분입니다(물품·공사·용역·외자). 낙찰 조회에 쓰며 기본 용역입니다. |
| `indstrytyCd` | `string` | 조건부 | 업종코드(숫자)입니다. 낙찰 조회에 씁니다. |
| `pageNo` | `integer` | 조건부 | 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | `integer` | 조건부 | 한 페이지 결과 수입니다. 기본 10입니다. |

### `corporate_disclosure_bundle` — 공시·재무 묶음

Corporate disclosures, company profile and financial statements in one call. 공시 목록·기업 개황·재무제표를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | `string` | 조건부 | 고유번호 8자리입니다. 회사·재무제표 조회에는 필수입니다. |
| `bsnsYear` | `string` | 조건부 | 사업연도 YYYY(2015년 이후)입니다. 재무제표 조회에 필요합니다. |
| `startDate` | `string` | 조건부 | 공시 조회 시작일 YYYYMMDD입니다. |
| `endDate` | `string` | 조건부 | 공시 조회 종료일 YYYYMMDD입니다. |
| `pblntfTy` | `string` | 조건부 | 공시유형입니다(A 정기·B 주요사항 등). |
| `pageNo` | `integer` | 조건부 | 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | `integer` | 조건부 | 결과 수입니다. 기본 10입니다. |

### `doc_verify_bundle` — 증빙 문서 진위 묶음

Verify registry documents and tax certificates in one call. 등기 발급확인번호와 납세증명서 진위를 한 번에 확인합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `issue_no` | `string` | 조건부 | 발급확인번호 12자리입니다. 등기 문서 확인 조회에 씁니다. |
| `kind` | `string` | 조건부 | 문서 종류입니다. 기본 realestate입니다. |
| `cert_no` | `string` | 조건부 | 증명서 발급번호 14자리입니다. 납세증명서 확인 조회에 씁니다. |
| `txpr_no` | `string` | 조건부 | 등록번호입니다(주민 앞 6자리 또는 사업자등록번호 10자리). 납세증명서 확인 조회에 씁니다. |
| `txpr_clsf` | `string` | 조건부 | 납세자 구분(01 개인·02 사업자)입니다. 생략하면 자동 판정합니다. |

### `address_geo_bundle` — 주소·좌표 정리 묶음

Address standardisation, reverse geocoding and address comparison in one call. 주소 표준화·좌표→주소·두 주소 비교를 한 번에 처리합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 조건부 | 주소(최대 200자)입니다. 주소 표준화 조회에 씁니다. |
| `pnu` | `string` | 조건부 | 필지번호 19자리입니다. 표준화 조회에서 address보다 우선합니다. |
| `addrType` | `string` | 조건부 | 주소 유형(auto·parcel·road)입니다. 기본 auto입니다. |
| `includeZipcode` | `boolean` | 조건부 | 우편번호 포함 여부입니다. 기본 true입니다. |
| `x` | `number` | 조건부 | 경도(-180~180)입니다. 좌표→주소 조회에 y와 함께 씁니다. |
| `y` | `number` | 조건부 | 위도(-90~90)입니다. |
| `point` | `string` | 조건부 | 경도,위도 문자열입니다. x·y 대신 쓸 수 있습니다. |
| `addressA` | `string` | 조건부 | 주소 비교 조회의 첫 번째 주소(최대 200자)입니다. |
| `addressB` | `string` | 조건부 | 주소 비교 조회의 두 번째 주소(최대 200자)입니다. |

### `address_realestate_bundle` — 주소·실거래가 묶음

Address cleanup plus real estate trade and rent prices in one call. 주소 정리 3종과 매매·전월세 실거래가를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | `string` | 조건부 | 주소(최대 200자)입니다. 주소 표준화 조회에 씁니다. |
| `pnu` | `string` | 조건부 | 필지번호 19자리입니다. 표준화 조회에서 address보다 우선합니다. |
| `addrType` | `string` | 조건부 | 주소 유형입니다. 기본 auto입니다. |
| `includeZipcode` | `boolean` | 조건부 | 우편번호 포함 여부입니다. 기본 true입니다. |
| `x` | `number` | 조건부 | 경도입니다. 좌표→주소 조회에 y와 함께 씁니다. |
| `y` | `number` | 조건부 | 위도입니다. |
| `point` | `string` | 조건부 | 경도,위도 문자열입니다. |
| `addressA` | `string` | 조건부 | 주소 비교 조회의 첫 번째 주소입니다. |
| `addressB` | `string` | 조건부 | 주소 비교 조회의 두 번째 주소입니다. |
| `lawdCd` | `string` | 조건부 | 지역코드 5자리입니다. 실거래가 조회에 씁니다. 예: 11110 |
| `dealYmd` | `string` | 조건부 | 계약년월 YYYYMM입니다. 실거래가 조회에 씁니다. |
| `propertyType` | `string` | 조건부 | 부동산 유형(apt·sh·offi)입니다. 기본 apt입니다. |
| `pageNo` | `integer` | 조건부 | 실거래가 조회 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | `integer` | 조건부 | 실거래가 조회 결과 수입니다. 기본 10입니다. |

### `realestate_bundle` — 매매·전월세 실거래가 묶음

Real estate trade and rent prices for a district and month in one call. 지역·계약월의 매매와 전월세 실거래가를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | `string` | 조건부 | 지역코드 5자리입니다. 예: 11110 |
| `dealYmd` | `string` | 조건부 | 계약년월 YYYYMM입니다. 200601부터 이번 달까지 받습니다. |
| `propertyType` | `string` | 조건부 | 부동산 유형입니다. 기본 apt입니다. |
| `pageNo` | `integer` | 조건부 | 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | `integer` | 조건부 | 한 페이지 결과 수입니다. 기본 10입니다. |

### `vehicle_identity_bundle` — 차량 공적 확인 묶음

Vehicle checks in one call: recall, unpaid toll and vehicle tax estimate. 리콜·하이패스 미납·자동차세 계산을 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | `string` | 조건부 | 차량번호입니다. 리콜·하이패스 미납 조회에 씁니다. 예: 12가3456 |
| `vin` | `string` | 조건부 | 차대번호 17자입니다. 리콜 조회에 쓰며 car_no와 함께 보내지 않습니다. |
| `cc` | `integer` | 조건부 | 배기량(cc, 50~10000)입니다. 자동차세 계산에 씁니다. |
| `car_age_years` | `integer` | 조건부 | 차령(년, 0~40)입니다. 자동차세 계산에 씁니다. 생략하면 0으로 계산합니다. |

---

<a id="req-kb-account-list"></a>

### `req_kb_account_list` — 국민은행 계좌목록 인증 요청

REST: `POST /rest/req_kb_account_list` · SDK: `requestKbAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-account-list"></a>

### `get_kb_account_list` — 국민은행 계좌목록 결과

REST: `POST /rest/get_kb_account_list` · SDK: `getKbAccountList()`

필수: `transactionId`. 성공 결과: `result.kbAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-transaction-history"></a>

### `req_kb_transaction_history` — 국민은행 계좌 거래내역 인증 요청

REST: `POST /rest/req_kb_transaction_history` · SDK: `requestKbTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-transaction-history"></a>

### `get_kb_transaction_history` — 국민은행 계좌 거래내역 결과

REST: `POST /rest/get_kb_transaction_history` · SDK: `getKbTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.kbTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-biz-account-list"></a>

### `req_kb_biz_account_list` — 국민은행 기업 계좌목록 인증 요청

REST: `POST /rest/req_kb_biz_account_list` · SDK: `requestKbBizAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-biz-account-list"></a>

### `get_kb_biz_account_list` — 국민은행 기업 계좌목록 결과

REST: `POST /rest/get_kb_biz_account_list` · SDK: `getKbBizAccountList()`

필수: `transactionId`. 성공 결과: `result.kbBizAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-biz-transaction-history"></a>

### `req_kb_biz_transaction_history` — 국민은행 기업 계좌 거래내역 인증 요청

REST: `POST /rest/req_kb_biz_transaction_history` · SDK: `requestKbBizTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-biz-transaction-history"></a>

### `get_kb_biz_transaction_history` — 국민은행 기업 계좌 거래내역 결과

REST: `POST /rest/get_kb_biz_transaction_history` · SDK: `getKbBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.kbBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-account-list"></a>

### `req_ibk_account_list` — IBK기업은행 계좌목록 인증 요청

REST: `POST /rest/req_ibk_account_list` · SDK: `requestIbkAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-account-list"></a>

### `get_ibk_account_list` — IBK기업은행 계좌목록 결과

REST: `POST /rest/get_ibk_account_list` · SDK: `getIbkAccountList()`

필수: `transactionId`. 성공 결과: `result.ibkAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-transaction-history"></a>

### `req_ibk_transaction_history` — IBK기업은행 계좌 거래내역 인증 요청

REST: `POST /rest/req_ibk_transaction_history` · SDK: `requestIbkTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-transaction-history"></a>

### `get_ibk_transaction_history` — IBK기업은행 계좌 거래내역 결과

REST: `POST /rest/get_ibk_transaction_history` · SDK: `getIbkTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.ibkTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-account-list"></a>

### `req_ibk_biz_account_list` — IBK기업은행 기업 계좌목록 인증 요청

REST: `POST /rest/req_ibk_biz_account_list` · SDK: `requestIbkBizAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-account-list"></a>

### `get_ibk_biz_account_list` — IBK기업은행 기업 계좌목록 결과

REST: `POST /rest/get_ibk_biz_account_list` · SDK: `getIbkBizAccountList()`

필수: `transactionId`. 성공 결과: `result.ibkBizAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-transaction-history"></a>

### `req_ibk_biz_transaction_history` — IBK기업은행 기업 계좌 거래내역 인증 요청

REST: `POST /rest/req_ibk_biz_transaction_history` · SDK: `requestIbkBizTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-transaction-history"></a>

### `get_ibk_biz_transaction_history` — IBK기업은행 기업 계좌 거래내역 결과

REST: `POST /rest/get_ibk_biz_transaction_history` · SDK: `getIbkBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.ibkBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-account-list"></a>

### `req_hana_account_list` — 하나은행 계좌목록 인증 요청

REST: `POST /rest/req_hana_account_list` · SDK: `requestHanaAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-account-list"></a>

### `get_hana_account_list` — 하나은행 계좌목록 결과

REST: `POST /rest/get_hana_account_list` · SDK: `getHanaAccountList()`

필수: `transactionId`. 성공 결과: `result.hanaAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-transaction-history"></a>

### `req_hana_transaction_history` — 하나은행 계좌 거래내역 인증 요청

REST: `POST /rest/req_hana_transaction_history` · SDK: `requestHanaTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-transaction-history"></a>

### `get_hana_transaction_history` — 하나은행 계좌 거래내역 결과

REST: `POST /rest/get_hana_transaction_history` · SDK: `getHanaTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.hanaTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-account-list"></a>

### `req_hana_biz_account_list` — 하나은행 기업 계좌목록 인증 요청

REST: `POST /rest/req_hana_biz_account_list` · SDK: `requestHanaBizAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-account-list"></a>

### `get_hana_biz_account_list` — 하나은행 기업 계좌목록 결과

REST: `POST /rest/get_hana_biz_account_list` · SDK: `getHanaBizAccountList()`

필수: `transactionId`. 성공 결과: `result.hanaBizAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-transaction-history"></a>

### `req_hana_biz_transaction_history` — 하나은행 기업 계좌 거래내역 인증 요청

REST: `POST /rest/req_hana_biz_transaction_history` · SDK: `requestHanaBizTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-transaction-history"></a>

### `get_hana_biz_transaction_history` — 하나은행 기업 계좌 거래내역 결과

REST: `POST /rest/get_hana_biz_transaction_history` · SDK: `getHanaBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.hanaBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-account-list"></a>

### `req_nh_account_list` — NH농협은행 계좌목록 인증 요청

REST: `POST /rest/req_nh_account_list` · SDK: `requestNhAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-account-list"></a>

### `get_nh_account_list` — NH농협은행 계좌목록 결과

REST: `POST /rest/get_nh_account_list` · SDK: `getNhAccountList()`

필수: `transactionId`. 성공 결과: `result.nhAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-transaction-history"></a>

### `req_nh_transaction_history` — NH농협은행 계좌 거래내역 인증 요청

REST: `POST /rest/req_nh_transaction_history` · SDK: `requestNhTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-transaction-history"></a>

### `get_nh_transaction_history` — NH농협은행 계좌 거래내역 결과

REST: `POST /rest/get_nh_transaction_history` · SDK: `getNhTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.nhTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-account-detail"></a>

### `req_kb_account_detail` — KB국민은행 계좌 상세정보 인증 요청

REST: `POST /rest/req_kb_account_detail` · SDK: `requestKbAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-account-detail"></a>

### `get_kb_account_detail` — KB국민은행 계좌 상세정보 결과

REST: `POST /rest/get_kb_account_detail` · SDK: `getKbAccountDetail()`

필수: `transactionId`. 성공 결과: `result.kbAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-biz-account-detail"></a>

### `req_kb_biz_account_detail` — KB국민은행 기업 계좌 상세정보 인증 요청

REST: `POST /rest/req_kb_biz_account_detail` · SDK: `requestKbBizAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-biz-account-detail"></a>

### `get_kb_biz_account_detail` — KB국민은행 기업 계좌 상세정보 결과

REST: `POST /rest/get_kb_biz_account_detail` · SDK: `getKbBizAccountDetail()`

필수: `transactionId`. 성공 결과: `result.kbBizAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-account-detail"></a>

### `req_ibk_account_detail` — IBK기업은행 계좌 상세내역 인증 요청

REST: `POST /rest/req_ibk_account_detail` · SDK: `requestIbkAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-account-detail"></a>

### `get_ibk_account_detail` — IBK기업은행 계좌 상세내역 결과

REST: `POST /rest/get_ibk_account_detail` · SDK: `getIbkAccountDetail()`

필수: `transactionId`. 성공 결과: `result.ibkAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-account-detail"></a>

### `req_ibk_biz_account_detail` — IBK기업은행 기업 계좌 상세내역 인증 요청

REST: `POST /rest/req_ibk_biz_account_detail` · SDK: `requestIbkBizAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-account-detail"></a>

### `get_ibk_biz_account_detail` — IBK기업은행 기업 계좌 상세내역 결과

REST: `POST /rest/get_ibk_biz_account_detail` · SDK: `getIbkBizAccountDetail()`

필수: `transactionId`. 성공 결과: `result.ibkBizAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-account-detail"></a>

### `req_hana_account_detail` — 하나은행 계좌 상세정보 인증 요청

REST: `POST /rest/req_hana_account_detail` · SDK: `requestHanaAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-account-detail"></a>

### `get_hana_account_detail` — 하나은행 계좌 상세정보 결과

REST: `POST /rest/get_hana_account_detail` · SDK: `getHanaAccountDetail()`

필수: `transactionId`. 성공 결과: `result.hanaAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-account-detail"></a>

### `req_hana_biz_account_detail` — 하나은행 기업 계좌 상세정보 인증 요청

REST: `POST /rest/req_hana_biz_account_detail` · SDK: `requestHanaBizAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-account-detail"></a>

### `get_hana_biz_account_detail` — 하나은행 기업 계좌 상세정보 결과

REST: `POST /rest/get_hana_biz_account_detail` · SDK: `getHanaBizAccountDetail()`

필수: `transactionId`. 성공 결과: `result.hanaBizAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-account-detail"></a>

### `req_nh_account_detail` — NH농협은행 계좌 상세정보 인증 요청

REST: `POST /rest/req_nh_account_detail` · SDK: `requestNhAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-account-detail"></a>

### `get_nh_account_detail` — NH농협은행 계좌 상세정보 결과

REST: `POST /rest/get_nh_account_detail` · SDK: `getNhAccountDetail()`

필수: `transactionId`. 성공 결과: `result.nhAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-transfer-limit"></a>

### `req_kb_transfer_limit` — KB국민은행 이체한도 인증 요청

REST: `POST /rest/req_kb_transfer_limit` · SDK: `requestKbTransferLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-transfer-limit"></a>

### `get_kb_transfer_limit` — KB국민은행 이체한도 결과

REST: `POST /rest/get_kb_transfer_limit` · SDK: `getKbTransferLimit()`

필수: `transactionId`. 성공 결과: `result.kbTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-biz-transfer-limit"></a>

### `req_kb_biz_transfer_limit` — KB국민은행 기업 이체한도 인증 요청

REST: `POST /rest/req_kb_biz_transfer_limit` · SDK: `requestKbBizTransferLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-biz-transfer-limit"></a>

### `get_kb_biz_transfer_limit` — KB국민은행 기업 이체한도 결과

REST: `POST /rest/get_kb_biz_transfer_limit` · SDK: `getKbBizTransferLimit()`

필수: `transactionId`. 성공 결과: `result.kbBizTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-transfer-limit"></a>

### `req_ibk_transfer_limit` — IBK기업은행 이체한도 인증 요청

REST: `POST /rest/req_ibk_transfer_limit` · SDK: `requestIbkTransferLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-transfer-limit"></a>

### `get_ibk_transfer_limit` — IBK기업은행 이체한도 결과

REST: `POST /rest/get_ibk_transfer_limit` · SDK: `getIbkTransferLimit()`

필수: `transactionId`. 성공 결과: `result.ibkTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-transfer-limit"></a>

### `req_ibk_biz_transfer_limit` — IBK기업은행 기업 이체한도 인증 요청

REST: `POST /rest/req_ibk_biz_transfer_limit` · SDK: `requestIbkBizTransferLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-transfer-limit"></a>

### `get_ibk_biz_transfer_limit` — IBK기업은행 기업 이체한도 결과

REST: `POST /rest/get_ibk_biz_transfer_limit` · SDK: `getIbkBizTransferLimit()`

필수: `transactionId`. 성공 결과: `result.ibkBizTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-transfer-limit"></a>

### `req_hana_transfer_limit` — 하나은행 출금가능금액·이체한도 인증 요청

REST: `POST /rest/req_hana_transfer_limit` · SDK: `requestHanaTransferLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-transfer-limit"></a>

### `get_hana_transfer_limit` — 하나은행 출금가능금액·이체한도 결과

REST: `POST /rest/get_hana_transfer_limit` · SDK: `getHanaTransferLimit()`

필수: `transactionId`. 성공 결과: `result.hanaTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-transfer-limit"></a>

### `req_hana_biz_transfer_limit` — 하나은행 기업 출금가능금액·이체한도 인증 요청

REST: `POST /rest/req_hana_biz_transfer_limit` · SDK: `requestHanaBizTransferLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-transfer-limit"></a>

### `get_hana_biz_transfer_limit` — 하나은행 기업 출금가능금액·이체한도 결과

REST: `POST /rest/get_hana_biz_transfer_limit` · SDK: `getHanaBizTransferLimit()`

필수: `transactionId`. 성공 결과: `result.hanaBizTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-transfer-limit"></a>

### `req_nh_transfer_limit` — NH농협은행 이체한도 인증 요청

REST: `POST /rest/req_nh_transfer_limit` · SDK: `requestNhTransferLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-transfer-limit"></a>

### `get_nh_transfer_limit` — NH농협은행 이체한도 결과

REST: `POST /rest/get_nh_transfer_limit` · SDK: `getNhTransferLimit()`

필수: `transactionId`. 성공 결과: `result.nhTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-passbook-copy"></a>

### `req_kb_passbook_copy` — KB국민은행 통장사본 인증 요청

REST: `POST /rest/req_kb_passbook_copy` · SDK: `requestKbPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-passbook-copy"></a>

### `get_kb_passbook_copy` — KB국민은행 통장사본 결과

REST: `POST /rest/get_kb_passbook_copy` · SDK: `getKbPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.kbPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-biz-passbook-copy"></a>

### `req_kb_biz_passbook_copy` — KB국민은행 기업 통장사본 인증 요청

REST: `POST /rest/req_kb_biz_passbook_copy` · SDK: `requestKbBizPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-biz-passbook-copy"></a>

### `get_kb_biz_passbook_copy` — KB국민은행 기업 통장사본 결과

REST: `POST /rest/get_kb_biz_passbook_copy` · SDK: `getKbBizPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.kbBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-passbook-copy"></a>

### `req_ibk_passbook_copy` — IBK기업은행 통장사본 인증 요청

REST: `POST /rest/req_ibk_passbook_copy` · SDK: `requestIbkPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-passbook-copy"></a>

### `get_ibk_passbook_copy` — IBK기업은행 통장사본 결과

REST: `POST /rest/get_ibk_passbook_copy` · SDK: `getIbkPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.ibkPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-passbook-copy"></a>

### `req_ibk_biz_passbook_copy` — IBK기업은행 기업 통장사본 인증 요청

REST: `POST /rest/req_ibk_biz_passbook_copy` · SDK: `requestIbkBizPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-passbook-copy"></a>

### `get_ibk_biz_passbook_copy` — IBK기업은행 기업 통장사본 결과

REST: `POST /rest/get_ibk_biz_passbook_copy` · SDK: `getIbkBizPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.ibkBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-passbook-copy"></a>

### `req_hana_passbook_copy` — 하나은행 통장사본 인증 요청

REST: `POST /rest/req_hana_passbook_copy` · SDK: `requestHanaPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-passbook-copy"></a>

### `get_hana_passbook_copy` — 하나은행 통장사본 결과

REST: `POST /rest/get_hana_passbook_copy` · SDK: `getHanaPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.hanaPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-passbook-copy"></a>

### `req_hana_biz_passbook_copy` — 하나은행 기업 통장사본 인증 요청

REST: `POST /rest/req_hana_biz_passbook_copy` · SDK: `requestHanaBizPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-passbook-copy"></a>

### `get_hana_biz_passbook_copy` — 하나은행 기업 통장사본 결과

REST: `POST /rest/get_hana_biz_passbook_copy` · SDK: `getHanaBizPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.hanaBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-passbook-copy"></a>

### `req_nh_passbook_copy` — NH농협은행 통장사본 인증 요청

REST: `POST /rest/req_nh_passbook_copy` · SDK: `requestNhPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-passbook-copy"></a>

### `get_nh_passbook_copy` — NH농협은행 통장사본 결과

REST: `POST /rest/get_nh_passbook_copy` · SDK: `getNhPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.nhPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-bank-bundle"></a>

### `req_kb_bank_bundle` — KB국민은행 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_kb_bank_bundle` · SDK: `requestKbBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-bank-bundle"></a>

### `get_kb_bank_bundle` — KB국민은행 계좌·거래내역 통합 결과

REST: `POST /rest/get_kb_bank_bundle` · SDK: `getKbBankBundle()`

필수: `transactionId`. 성공 결과: `result.kbAccountList`, `result.kbAccountDetail`, `result.kbTransactionHistory`, `result.kbTransferLimit`, `result.kbPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kb-biz-bank-bundle"></a>

### `req_kb_biz_bank_bundle` — KB국민은행 기업 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_kb_biz_bank_bundle` · SDK: `requestKbBizBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kb-biz-bank-bundle"></a>

### `get_kb_biz_bank_bundle` — KB국민은행 기업 계좌·거래내역 통합 결과

REST: `POST /rest/get_kb_biz_bank_bundle` · SDK: `getKbBizBankBundle()`

필수: `transactionId`. 성공 결과: `result.kbBizAccountList`, `result.kbBizAccountDetail`, `result.kbBizTransactionHistory`, `result.kbBizTransferLimit`, `result.kbBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-bank-bundle"></a>

### `req_ibk_bank_bundle` — IBK기업은행 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_ibk_bank_bundle` · SDK: `requestIbkBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-bank-bundle"></a>

### `get_ibk_bank_bundle` — IBK기업은행 계좌·거래내역 통합 결과

REST: `POST /rest/get_ibk_bank_bundle` · SDK: `getIbkBankBundle()`

필수: `transactionId`. 성공 결과: `result.ibkAccountList`, `result.ibkAccountDetail`, `result.ibkTransactionHistory`, `result.ibkTransferLimit`, `result.ibkPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-bank-bundle"></a>

### `req_ibk_biz_bank_bundle` — IBK기업은행 기업 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_ibk_biz_bank_bundle` · SDK: `requestIbkBizBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-bank-bundle"></a>

### `get_ibk_biz_bank_bundle` — IBK기업은행 기업 계좌·거래내역 통합 결과

REST: `POST /rest/get_ibk_biz_bank_bundle` · SDK: `getIbkBizBankBundle()`

필수: `transactionId`. 성공 결과: `result.ibkBizAccountList`, `result.ibkBizAccountDetail`, `result.ibkBizTransactionHistory`, `result.ibkBizTransferLimit`, `result.ibkBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-bank-bundle"></a>

### `req_hana_bank_bundle` — 하나은행 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_hana_bank_bundle` · SDK: `requestHanaBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-bank-bundle"></a>

### `get_hana_bank_bundle` — 하나은행 계좌·거래내역 통합 결과

REST: `POST /rest/get_hana_bank_bundle` · SDK: `getHanaBankBundle()`

필수: `transactionId`. 성공 결과: `result.hanaAccountList`, `result.hanaAccountDetail`, `result.hanaTransactionHistory`, `result.hanaTransferLimit`, `result.hanaPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-bank-bundle"></a>

### `req_hana_biz_bank_bundle` — 하나은행 기업 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_hana_biz_bank_bundle` · SDK: `requestHanaBizBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-bank-bundle"></a>

### `get_hana_biz_bank_bundle` — 하나은행 기업 계좌·거래내역 통합 결과

REST: `POST /rest/get_hana_biz_bank_bundle` · SDK: `getHanaBizBankBundle()`

필수: `transactionId`. 성공 결과: `result.hanaBizAccountList`, `result.hanaBizAccountDetail`, `result.hanaBizTransactionHistory`, `result.hanaBizTransferLimit`, `result.hanaBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-account-list"></a>

### `req_shinhan_biz_account_list` — 신한은행 기업 계좌목록 인증 요청

REST: `POST /rest/req_shinhan_biz_account_list` · SDK: `requestShinhanBizAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-account-list"></a>

### `get_shinhan_biz_account_list` — 신한은행 기업 계좌목록 결과

REST: `POST /rest/get_shinhan_biz_account_list` · SDK: `getShinhanBizAccountList()`

필수: `transactionId`. 성공 결과: `result.shinhanBizAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-transaction-history"></a>

### `req_shinhan_biz_transaction_history` — 신한은행 기업 계좌 거래내역 인증 요청

REST: `POST /rest/req_shinhan_biz_transaction_history` · SDK: `requestShinhanBizTransactionHistory()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-transaction-history"></a>

### `get_shinhan_biz_transaction_history` — 신한은행 기업 계좌 거래내역 결과

REST: `POST /rest/get_shinhan_biz_transaction_history` · SDK: `getShinhanBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.shinhanBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-account-detail"></a>

### `req_shinhan_biz_account_detail` — 신한은행 기업 계좌 상세내역 인증 요청

REST: `POST /rest/req_shinhan_biz_account_detail` · SDK: `requestShinhanBizAccountDetail()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-account-detail"></a>

### `get_shinhan_biz_account_detail` — 신한은행 기업 계좌 상세내역 결과

REST: `POST /rest/get_shinhan_biz_account_detail` · SDK: `getShinhanBizAccountDetail()`

필수: `transactionId`. 성공 결과: `result.shinhanBizAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-passbook-copy"></a>

### `req_shinhan_biz_passbook_copy` — 신한은행 기업 통장사본 인증 요청

REST: `POST /rest/req_shinhan_biz_passbook_copy` · SDK: `requestShinhanBizPassbookCopy()`

필수: `accountNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-passbook-copy"></a>

### `get_shinhan_biz_passbook_copy` — 신한은행 기업 통장사본 결과

REST: `POST /rest/get_shinhan_biz_passbook_copy` · SDK: `getShinhanBizPassbookCopy()`

필수: `transactionId`. 성공 결과: `result.shinhanBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-bank-bundle"></a>

### `req_shinhan_biz_bank_bundle` — 신한은행 기업 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_shinhan_biz_bank_bundle` · SDK: `requestShinhanBizBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-bank-bundle"></a>

### `get_shinhan_biz_bank_bundle` — 신한은행 기업 계좌·거래내역 통합 결과

REST: `POST /rest/get_shinhan_biz_bank_bundle` · SDK: `getShinhanBizBankBundle()`

필수: `transactionId`. 성공 결과: `result.shinhanBizAccountList`, `result.shinhanBizAccountDetail`, `result.shinhanBizTransactionHistory`, `result.shinhanBizPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-bank-bundle"></a>

### `req_nh_bank_bundle` — NH농협은행 계좌·거래내역 통합 인증 요청

REST: `POST /rest/req_nh_bank_bundle` · SDK: `requestNhBankBundle()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-bank-bundle"></a>

### `get_nh_bank_bundle` — NH농협은행 계좌·거래내역 통합 결과

REST: `POST /rest/get_nh_bank_bundle` · SDK: `getNhBankBundle()`

필수: `transactionId`. 성공 결과: `result.nhAccountList`, `result.nhAccountDetail`, `result.nhTransactionHistory`, `result.nhTransferLimit`, `result.nhPassbookCopy`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-transfer-limit"></a>

### `req_shinhan_biz_transfer_limit` — 신한은행 기업 이체한도 조회 인증 요청

REST: `POST /rest/req_shinhan_biz_transfer_limit` · SDK: `requestShinhanBizTransferLimit()`

선택: `accountNumber`, `productCode`, `accountSeqNo`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-transfer-limit"></a>

### `get_shinhan_biz_transfer_limit` — 신한은행 기업 이체한도 조회 결과

REST: `POST /rest/get_shinhan_biz_transfer_limit` · SDK: `getShinhanBizTransferLimit()`

필수: `transactionId`. 성공 결과: `result.shinhanBizTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-woori-biz-transfer-limit"></a>

### `req_woori_biz_transfer_limit` — 우리은행 기업 이체한도 조회 인증 요청

REST: `POST /rest/req_woori_biz_transfer_limit` · SDK: `requestWooriBizTransferLimit()`

선택: `accountNumber`, `productCode`, `accountSeqNo`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-woori-biz-transfer-limit"></a>

### `get_woori_biz_transfer_limit` — 우리은행 기업 이체한도 조회 결과

REST: `POST /rest/get_woori_biz_transfer_limit` · SDK: `getWooriBizTransferLimit()`

필수: `transactionId`. 성공 결과: `result.wooriBizTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-biz-transfer-limit"></a>

### `req_nh_biz_transfer_limit` — NH농협은행 기업 이체한도 조회 인증 요청

REST: `POST /rest/req_nh_biz_transfer_limit` · SDK: `requestNhBizTransferLimit()`

선택: `accountNumber`, `productCode`, `accountSeqNo`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-biz-transfer-limit"></a>

### `get_nh_biz_transfer_limit` — NH농협은행 기업 이체한도 조회 결과

REST: `POST /rest/get_nh_biz_transfer_limit` · SDK: `getNhBizTransferLimit()`

필수: `transactionId`. 성공 결과: `result.nhBizTransferLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-bccard-biz-card-limit"></a>

### `req_bccard_biz_card_limit` — BC카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_bccard_biz_card_limit` · SDK: `requestBccardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-bccard-biz-card-limit"></a>

### `get_bccard_biz_card_limit` — BC카드 법인카드 한도조회 결과

REST: `POST /rest/get_bccard_biz_card_limit` · SDK: `getBccardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.bccardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhancard-biz-card-limit"></a>

### `req_shinhancard_biz_card_limit` — 신한카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_shinhancard_biz_card_limit` · SDK: `requestShinhancardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhancard-biz-card-limit"></a>

### `get_shinhancard_biz_card_limit` — 신한카드 법인카드 한도조회 결과

REST: `POST /rest/get_shinhancard_biz_card_limit` · SDK: `getShinhancardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.shinhancardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hanacard-biz-card-limit"></a>

### `req_hanacard_biz_card_limit` — 하나카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_hanacard_biz_card_limit` · SDK: `requestHanacardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hanacard-biz-card-limit"></a>

### `get_hanacard_biz_card_limit` — 하나카드 법인카드 한도조회 결과

REST: `POST /rest/get_hanacard_biz_card_limit` · SDK: `getHanacardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.hanacardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-card-limit"></a>

### `req_hana_biz_card_limit` — 하나은행 기업 법인카드 한도조회 인증 요청

REST: `POST /rest/req_hana_biz_card_limit` · SDK: `requestHanaBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-card-limit"></a>

### `get_hana_biz_card_limit` — 하나은행 기업 법인카드 한도조회 결과

REST: `POST /rest/get_hana_biz_card_limit` · SDK: `getHanaBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.hanaBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-woori-biz-card-limit"></a>

### `req_woori_biz_card_limit` — 우리은행 기업 법인카드 한도조회 인증 요청

REST: `POST /rest/req_woori_biz_card_limit` · SDK: `requestWooriBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-woori-biz-card-limit"></a>

### `get_woori_biz_card_limit` — 우리은행 기업 법인카드 한도조회 결과

REST: `POST /rest/get_woori_biz_card_limit` · SDK: `getWooriBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.wooriBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-card-limit"></a>

### `req_shinhan_biz_card_limit` — 신한은행 기업 법인카드 한도조회 인증 요청

REST: `POST /rest/req_shinhan_biz_card_limit` · SDK: `requestShinhanBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-card-limit"></a>

### `get_shinhan_biz_card_limit` — 신한은행 기업 법인카드 한도조회 결과

REST: `POST /rest/get_shinhan_biz_card_limit` · SDK: `getShinhanBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.shinhanBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-lottecard-biz-card-list"></a>

### `req_lottecard_biz_card_list` — 롯데카드 법인카드 목록조회 인증 요청

REST: `POST /rest/req_lottecard_biz_card_list` · SDK: `requestLottecardBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-lottecard-biz-card-list"></a>

### `get_lottecard_biz_card_list` — 롯데카드 법인카드 목록조회 결과

REST: `POST /rest/get_lottecard_biz_card_list` · SDK: `getLottecardBizCardList()`

필수: `transactionId`. 성공 결과: `result.lottecardBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-lottecard-biz-transaction-history"></a>

### `req_lottecard_biz_transaction_history` — 롯데카드 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_lottecard_biz_transaction_history` · SDK: `requestLottecardBizTransactionHistory()`

선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-lottecard-biz-transaction-history"></a>

### `get_lottecard_biz_transaction_history` — 롯데카드 법인카드 이용내역조회 결과

REST: `POST /rest/get_lottecard_biz_transaction_history` · SDK: `getLottecardBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.lottecardBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-lottecard-biz-card-limit"></a>

### `req_lottecard_biz_card_limit` — 롯데카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_lottecard_biz_card_limit` · SDK: `requestLottecardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-lottecard-biz-card-limit"></a>

### `get_lottecard_biz_card_limit` — 롯데카드 법인카드 한도조회 결과

REST: `POST /rest/get_lottecard_biz_card_limit` · SDK: `getLottecardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.lottecardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-samsungcard-biz-card-list"></a>

### `req_samsungcard_biz_card_list` — 삼성카드 법인카드 목록조회 인증 요청

REST: `POST /rest/req_samsungcard_biz_card_list` · SDK: `requestSamsungcardBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-samsungcard-biz-card-list"></a>

### `get_samsungcard_biz_card_list` — 삼성카드 법인카드 목록조회 결과

REST: `POST /rest/get_samsungcard_biz_card_list` · SDK: `getSamsungcardBizCardList()`

필수: `transactionId`. 성공 결과: `result.samsungcardBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-samsungcard-biz-transaction-history"></a>

### `req_samsungcard_biz_transaction_history` — 삼성카드 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_samsungcard_biz_transaction_history` · SDK: `requestSamsungcardBizTransactionHistory()`

선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-samsungcard-biz-transaction-history"></a>

### `get_samsungcard_biz_transaction_history` — 삼성카드 법인카드 이용내역조회 결과

REST: `POST /rest/get_samsungcard_biz_transaction_history` · SDK: `getSamsungcardBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.samsungcardBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-samsungcard-biz-card-limit"></a>

### `req_samsungcard_biz_card_limit` — 삼성카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_samsungcard_biz_card_limit` · SDK: `requestSamsungcardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-samsungcard-biz-card-limit"></a>

### `get_samsungcard_biz_card_limit` — 삼성카드 법인카드 한도조회 결과

REST: `POST /rest/get_samsungcard_biz_card_limit` · SDK: `getSamsungcardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.samsungcardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-wooricard-biz-card-list"></a>

### `req_wooricard_biz_card_list` — 우리카드 법인카드 목록조회 인증 요청

REST: `POST /rest/req_wooricard_biz_card_list` · SDK: `requestWooricardBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-wooricard-biz-card-list"></a>

### `get_wooricard_biz_card_list` — 우리카드 법인카드 목록조회 결과

REST: `POST /rest/get_wooricard_biz_card_list` · SDK: `getWooricardBizCardList()`

필수: `transactionId`. 성공 결과: `result.wooricardBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-wooricard-biz-transaction-history"></a>

### `req_wooricard_biz_transaction_history` — 우리카드 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_wooricard_biz_transaction_history` · SDK: `requestWooricardBizTransactionHistory()`

선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-wooricard-biz-transaction-history"></a>

### `get_wooricard_biz_transaction_history` — 우리카드 법인카드 이용내역조회 결과

REST: `POST /rest/get_wooricard_biz_transaction_history` · SDK: `getWooricardBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.wooricardBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-wooricard-biz-card-limit"></a>

### `req_wooricard_biz_card_limit` — 우리카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_wooricard_biz_card_limit` · SDK: `requestWooricardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-wooricard-biz-card-limit"></a>

### `get_wooricard_biz_card_limit` — 우리카드 법인카드 한도조회 결과

REST: `POST /rest/get_wooricard_biz_card_limit` · SDK: `getWooricardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.wooricardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nhcard-biz-card-list"></a>

### `req_nhcard_biz_card_list` — NH농협카드 법인카드 목록조회 인증 요청

REST: `POST /rest/req_nhcard_biz_card_list` · SDK: `requestNhcardBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nhcard-biz-card-list"></a>

### `get_nhcard_biz_card_list` — NH농협카드 법인카드 목록조회 결과

REST: `POST /rest/get_nhcard_biz_card_list` · SDK: `getNhcardBizCardList()`

필수: `transactionId`. 성공 결과: `result.nhcardBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nhcard-biz-transaction-history"></a>

### `req_nhcard_biz_transaction_history` — NH농협카드 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_nhcard_biz_transaction_history` · SDK: `requestNhcardBizTransactionHistory()`

선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nhcard-biz-transaction-history"></a>

### `get_nhcard_biz_transaction_history` — NH농협카드 법인카드 이용내역조회 결과

REST: `POST /rest/get_nhcard_biz_transaction_history` · SDK: `getNhcardBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.nhcardBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nhcard-biz-card-limit"></a>

### `req_nhcard_biz_card_limit` — NH농협카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_nhcard_biz_card_limit` · SDK: `requestNhcardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nhcard-biz-card-limit"></a>

### `get_nhcard_biz_card_limit` — NH농협카드 법인카드 한도조회 결과

REST: `POST /rest/get_nhcard_biz_card_limit` · SDK: `getNhcardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.nhcardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hyundaicard-biz-card-list"></a>

### `req_hyundaicard_biz_card_list` — 현대카드 법인카드 목록조회 인증 요청

REST: `POST /rest/req_hyundaicard_biz_card_list` · SDK: `requestHyundaicardBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hyundaicard-biz-card-list"></a>

### `get_hyundaicard_biz_card_list` — 현대카드 법인카드 목록조회 결과

REST: `POST /rest/get_hyundaicard_biz_card_list` · SDK: `getHyundaicardBizCardList()`

필수: `transactionId`. 성공 결과: `result.hyundaicardBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hyundaicard-biz-transaction-history"></a>

### `req_hyundaicard_biz_transaction_history` — 현대카드 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_hyundaicard_biz_transaction_history` · SDK: `requestHyundaicardBizTransactionHistory()`

선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hyundaicard-biz-transaction-history"></a>

### `get_hyundaicard_biz_transaction_history` — 현대카드 법인카드 이용내역조회 결과

REST: `POST /rest/get_hyundaicard_biz_transaction_history` · SDK: `getHyundaicardBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.hyundaicardBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hyundaicard-biz-card-limit"></a>

### `req_hyundaicard_biz_card_limit` — 현대카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_hyundaicard_biz_card_limit` · SDK: `requestHyundaicardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hyundaicard-biz-card-limit"></a>

### `get_hyundaicard_biz_card_limit` — 현대카드 법인카드 한도조회 결과

REST: `POST /rest/get_hyundaicard_biz_card_limit` · SDK: `getHyundaicardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.hyundaicardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-woori-biz-account-list"></a>

### `req_woori_biz_account_list` — 우리은행 기업 계좌목록 조회 인증 요청

REST: `POST /rest/req_woori_biz_account_list` · SDK: `requestWooriBizAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-woori-biz-account-list"></a>

### `get_woori_biz_account_list` — 우리은행 기업 계좌목록 조회 결과

REST: `POST /rest/get_woori_biz_account_list` · SDK: `getWooriBizAccountList()`

필수: `transactionId`. 성공 결과: `result.wooriBizAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-woori-biz-transaction-history"></a>

### `req_woori_biz_transaction_history` — 우리은행 기업 계좌 거래내역 조회 인증 요청

REST: `POST /rest/req_woori_biz_transaction_history` · SDK: `requestWooriBizTransactionHistory()`

필수: `accountNumber`. 선택: `startDate`, `endDate`, `productCode`, `accountSeqNo`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-woori-biz-transaction-history"></a>

### `get_woori_biz_transaction_history` — 우리은행 기업 계좌 거래내역 조회 결과

REST: `POST /rest/get_woori_biz_transaction_history` · SDK: `getWooriBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.wooriBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-woori-biz-account-detail"></a>

### `req_woori_biz_account_detail` — 우리은행 기업 계좌상세 조회 인증 요청

REST: `POST /rest/req_woori_biz_account_detail` · SDK: `requestWooriBizAccountDetail()`

필수: `accountNumber`. 선택: `productCode`, `accountSeqNo`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-woori-biz-account-detail"></a>

### `get_woori_biz_account_detail` — 우리은행 기업 계좌상세 조회 결과

REST: `POST /rest/get_woori_biz_account_detail` · SDK: `getWooriBizAccountDetail()`

필수: `transactionId`. 성공 결과: `result.wooriBizAccountDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-biz-account-list"></a>

### `req_nh_biz_account_list` — NH농협은행 기업 계좌목록 조회 인증 요청

REST: `POST /rest/req_nh_biz_account_list` · SDK: `requestNhBizAccountList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-biz-account-list"></a>

### `get_nh_biz_account_list` — NH농협은행 기업 계좌목록 조회 결과

REST: `POST /rest/get_nh_biz_account_list` · SDK: `getNhBizAccountList()`

필수: `transactionId`. 성공 결과: `result.nhBizAccountList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-nh-biz-transaction-history"></a>

### `req_nh_biz_transaction_history` — NH농협은행 기업 계좌 거래내역 조회 인증 요청

REST: `POST /rest/req_nh_biz_transaction_history` · SDK: `requestNhBizTransactionHistory()`

필수: `accountNumber`. 선택: `startDate`, `endDate`, `productCode`, `accountSeqNo`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-nh-biz-transaction-history"></a>

### `get_nh_biz_transaction_history` — NH농협은행 기업 계좌 거래내역 조회 결과

REST: `POST /rest/get_nh_biz_transaction_history` · SDK: `getNhBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.nhBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-card-list"></a>

### `req_kbcard_biz_card_list` — KB국민카드 법인카드 목록조회 인증 요청

REST: `POST /rest/req_kbcard_biz_card_list` · SDK: `requestKbcardBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-card-list"></a>

### `get_kbcard_biz_card_list` — KB국민카드 법인카드 목록조회 결과

REST: `POST /rest/get_kbcard_biz_card_list` · SDK: `getKbcardBizCardList()`

필수: `transactionId`. 성공 결과: `result.kbcardBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-card-limit"></a>

### `req_kbcard_biz_card_limit` — KB국민카드 법인카드 한도조회 인증 요청

REST: `POST /rest/req_kbcard_biz_card_limit` · SDK: `requestKbcardBizCardLimit()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-card-limit"></a>

### `get_kbcard_biz_card_limit` — KB국민카드 법인카드 한도조회 결과

REST: `POST /rest/get_kbcard_biz_card_limit` · SDK: `getKbcardBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.kbcardBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-card-detail"></a>

### `req_kbcard_biz_card_detail` — KB국민카드 법인카드 카드상세조회 인증 요청

REST: `POST /rest/req_kbcard_biz_card_detail` · SDK: `requestKbcardBizCardDetail()`

선택: `cardNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-card-detail"></a>

### `get_kbcard_biz_card_detail` — KB국민카드 법인카드 카드상세조회 결과

REST: `POST /rest/get_kbcard_biz_card_detail` · SDK: `getKbcardBizCardDetail()`

필수: `transactionId`. 성공 결과: `result.kbcardBizCardDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-transaction-history"></a>

### `req_kbcard_biz_transaction_history` — KB국민카드 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_kbcard_biz_transaction_history` · SDK: `requestKbcardBizTransactionHistory()`

선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-transaction-history"></a>

### `get_kbcard_biz_transaction_history` — KB국민카드 법인카드 이용내역조회 결과

REST: `POST /rest/get_kbcard_biz_transaction_history` · SDK: `getKbcardBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.kbcardBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-transaction-detail"></a>

### `req_kbcard_biz_transaction_detail` — KB국민카드 법인카드 이용내역상세조회 인증 요청

REST: `POST /rest/req_kbcard_biz_transaction_detail` · SDK: `requestKbcardBizTransactionDetail()`

필수: `merchantNo`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-transaction-detail"></a>

### `get_kbcard_biz_transaction_detail` — KB국민카드 법인카드 이용내역상세조회 결과

REST: `POST /rest/get_kbcard_biz_transaction_detail` · SDK: `getKbcardBizTransactionDetail()`

필수: `transactionId`. 성공 결과: `result.kbcardBizTransactionDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-statement"></a>

### `req_kbcard_biz_statement` — KB국민카드 법인카드 이용대금명세서조회 인증 요청

REST: `POST /rest/req_kbcard_biz_statement` · SDK: `requestKbcardBizStatement()`

선택: `month`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-statement"></a>

### `get_kbcard_biz_statement` — KB국민카드 법인카드 이용대금명세서조회 결과

REST: `POST /rest/get_kbcard_biz_statement` · SDK: `getKbcardBizStatement()`

필수: `transactionId`. 성공 결과: `result.kbcardBizStatement`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-next-payment"></a>

### `req_kbcard_biz_next_payment` — KB국민카드 법인카드 결제예정내역조회 인증 요청

REST: `POST /rest/req_kbcard_biz_next_payment` · SDK: `requestKbcardBizNextPayment()`

선택: `cardNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-next-payment"></a>

### `get_kbcard_biz_next_payment` — KB국민카드 법인카드 결제예정내역조회 결과

REST: `POST /rest/get_kbcard_biz_next_payment` · SDK: `getKbcardBizNextPayment()`

필수: `transactionId`. 성공 결과: `result.kbcardBizNextPayment`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-overdue"></a>

### `req_kbcard_biz_overdue` — KB국민카드 법인카드 연체현황조회 인증 요청

REST: `POST /rest/req_kbcard_biz_overdue` · SDK: `requestKbcardBizOverdue()`

선택: `cardNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-overdue"></a>

### `get_kbcard_biz_overdue` — KB국민카드 법인카드 연체현황조회 결과

REST: `POST /rest/get_kbcard_biz_overdue` · SDK: `getKbcardBizOverdue()`

필수: `transactionId`. 성공 결과: `result.kbcardBizOverdue`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-monthly-usage"></a>

### `req_kbcard_biz_monthly_usage` — KB국민카드 법인카드 월별사용액조회 인증 요청

REST: `POST /rest/req_kbcard_biz_monthly_usage` · SDK: `requestKbcardBizMonthlyUsage()`

필수: `cardNumber`. 선택: `month`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-monthly-usage"></a>

### `get_kbcard_biz_monthly_usage` — KB국민카드 법인카드 월별사용액조회 결과

REST: `POST /rest/get_kbcard_biz_monthly_usage` · SDK: `getKbcardBizMonthlyUsage()`

필수: `transactionId`. 성공 결과: `result.kbcardBizMonthlyUsage`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-kbcard-biz-slip-history"></a>

### `req_kbcard_biz_slip_history` — KB국민카드 법인카드 매입전표조회 인증 요청

REST: `POST /rest/req_kbcard_biz_slip_history` · SDK: `requestKbcardBizSlipHistory()`

필수: `cardNumber`. 선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-kbcard-biz-slip-history"></a>

### `get_kbcard_biz_slip_history` — KB국민카드 법인카드 매입전표조회 결과

REST: `POST /rest/get_kbcard_biz_slip_history` · SDK: `getKbcardBizSlipHistory()`

필수: `transactionId`. 성공 결과: `result.kbcardBizSlipHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-card-list"></a>

### `req_hana_biz_card_list` — 하나은행 기업 법인카드 목록·결제예정 조회 인증 요청

REST: `POST /rest/req_hana_biz_card_list` · SDK: `requestHanaBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-card-list"></a>

### `get_hana_biz_card_list` — 하나은행 기업 법인카드 목록·결제예정 조회 결과

REST: `POST /rest/get_hana_biz_card_list` · SDK: `getHanaBizCardList()`

필수: `transactionId`. 성공 결과: `result.hanaBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hana-biz-card-transaction-history"></a>

### `req_hana_biz_card_transaction_history` — 하나은행 기업 법인카드 승인내역조회 인증 요청

REST: `POST /rest/req_hana_biz_card_transaction_history` · SDK: `requestHanaBizCardTransactionHistory()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hana-biz-card-transaction-history"></a>

### `get_hana_biz_card_transaction_history` — 하나은행 기업 법인카드 승인내역조회 결과

REST: `POST /rest/get_hana_biz_card_transaction_history` · SDK: `getHanaBizCardTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.hanaBizCardTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hanacard-biz-card-list"></a>

### `req_hanacard_biz_card_list` — 하나카드 법인카드 목록조회 인증 요청

REST: `POST /rest/req_hanacard_biz_card_list` · SDK: `requestHanacardBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hanacard-biz-card-list"></a>

### `get_hanacard_biz_card_list` — 하나카드 법인카드 목록조회 결과

REST: `POST /rest/get_hanacard_biz_card_list` · SDK: `getHanacardBizCardList()`

필수: `transactionId`. 성공 결과: `result.hanacardBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-hanacard-biz-transaction-history"></a>

### `req_hanacard_biz_transaction_history` — 하나카드 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_hanacard_biz_transaction_history` · SDK: `requestHanacardBizTransactionHistory()`

선택: `cardNumber`, `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-hanacard-biz-transaction-history"></a>

### `get_hanacard_biz_transaction_history` — 하나카드 법인카드 이용내역조회 결과

REST: `POST /rest/get_hanacard_biz_transaction_history` · SDK: `getHanacardBizTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.hanacardBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-card-list"></a>

### `req_shinhan_biz_card_list` — 신한은행 기업 법인카드 목록조회 인증 요청

REST: `POST /rest/req_shinhan_biz_card_list` · SDK: `requestShinhanBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-card-list"></a>

### `get_shinhan_biz_card_list` — 신한은행 기업 법인카드 목록조회 결과

REST: `POST /rest/get_shinhan_biz_card_list` · SDK: `getShinhanBizCardList()`

필수: `transactionId`. 성공 결과: `result.shinhanBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-shinhan-biz-card-transaction-history"></a>

### `req_shinhan_biz_card_transaction_history` — 신한은행 기업 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_shinhan_biz_card_transaction_history` · SDK: `requestShinhanBizCardTransactionHistory()`

선택: `cardNumber`, `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-shinhan-biz-card-transaction-history"></a>

### `get_shinhan_biz_card_transaction_history` — 신한은행 기업 법인카드 이용내역조회 결과

REST: `POST /rest/get_shinhan_biz_card_transaction_history` · SDK: `getShinhanBizCardTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.shinhanBizCardTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-woori-biz-card-list"></a>

### `req_woori_biz_card_list` — 우리은행 기업 법인카드 목록조회 인증 요청

REST: `POST /rest/req_woori_biz_card_list` · SDK: `requestWooriBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-woori-biz-card-list"></a>

### `get_woori_biz_card_list` — 우리은행 기업 법인카드 목록조회 결과

REST: `POST /rest/get_woori_biz_card_list` · SDK: `getWooriBizCardList()`

필수: `transactionId`. 성공 결과: `result.wooriBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-card-list"></a>

### `req_ibk_biz_card_list` — IBK기업은행 법인카드 목록조회 인증 요청

REST: `POST /rest/req_ibk_biz_card_list` · SDK: `requestIbkBizCardList()`

인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-card-list"></a>

### `get_ibk_biz_card_list` — IBK기업은행 법인카드 목록조회 결과

REST: `POST /rest/get_ibk_biz_card_list` · SDK: `getIbkBizCardList()`

필수: `transactionId`. 성공 결과: `result.ibkBizCardList`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-card-limit"></a>

### `req_ibk_biz_card_limit` — IBK기업은행 법인카드 한도조회 인증 요청

REST: `POST /rest/req_ibk_biz_card_limit` · SDK: `requestIbkBizCardLimit()`

선택: `cardNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-card-limit"></a>

### `get_ibk_biz_card_limit` — IBK기업은행 법인카드 한도조회 결과

REST: `POST /rest/get_ibk_biz_card_limit` · SDK: `getIbkBizCardLimit()`

필수: `transactionId`. 성공 결과: `result.ibkBizCardLimit`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-card-transaction-history"></a>

### `req_ibk_biz_card_transaction_history` — IBK기업은행 법인카드 이용내역조회 인증 요청

REST: `POST /rest/req_ibk_biz_card_transaction_history` · SDK: `requestIbkBizCardTransactionHistory()`

필수: `cardNumber`. 선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-card-transaction-history"></a>

### `get_ibk_biz_card_transaction_history` — IBK기업은행 법인카드 이용내역조회 결과

REST: `POST /rest/get_ibk_biz_card_transaction_history` · SDK: `getIbkBizCardTransactionHistory()`

필수: `transactionId`. 성공 결과: `result.ibkBizTransactionHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-card-transaction-detail"></a>

### `req_ibk_biz_card_transaction_detail` — IBK기업은행 법인카드 이용내역상세조회 인증 요청

REST: `POST /rest/req_ibk_biz_card_transaction_detail` · SDK: `requestIbkBizCardTransactionDetail()`

필수: `cardNumber`, `approvalNo`. 선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-card-transaction-detail"></a>

### `get_ibk_biz_card_transaction_detail` — IBK기업은행 법인카드 이용내역상세조회 결과

REST: `POST /rest/get_ibk_biz_card_transaction_detail` · SDK: `getIbkBizCardTransactionDetail()`

필수: `transactionId`. 성공 결과: `result.ibkBizTransactionDetail`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-monthly-usage"></a>

### `req_ibk_biz_monthly_usage` — IBK기업은행 법인카드 월별 결제금액조회 인증 요청

REST: `POST /rest/req_ibk_biz_monthly_usage` · SDK: `requestIbkBizMonthlyUsage()`

필수: `cardNumber`. 선택: `month`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-monthly-usage"></a>

### `get_ibk_biz_monthly_usage` — IBK기업은행 법인카드 월별 결제금액조회 결과

REST: `POST /rest/get_ibk_biz_monthly_usage` · SDK: `getIbkBizMonthlyUsage()`

필수: `transactionId`. 성공 결과: `result.ibkBizMonthlyUsage`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-next-payment"></a>

### `req_ibk_biz_next_payment` — IBK기업은행 법인카드 이번 결제예정금액조회 인증 요청

REST: `POST /rest/req_ibk_biz_next_payment` · SDK: `requestIbkBizNextPayment()`

선택: `cardNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-next-payment"></a>

### `get_ibk_biz_next_payment` — IBK기업은행 법인카드 이번 결제예정금액조회 결과

REST: `POST /rest/get_ibk_biz_next_payment` · SDK: `getIbkBizNextPayment()`

필수: `transactionId`. 성공 결과: `result.ibkBizNextPayment`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-statement"></a>

### `req_ibk_biz_statement` — IBK기업은행 법인카드 이용대금명세서조회 인증 요청

REST: `POST /rest/req_ibk_biz_statement` · SDK: `requestIbkBizStatement()`

선택: `month`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-statement"></a>

### `get_ibk_biz_statement` — IBK기업은행 법인카드 이용대금명세서조회 결과

REST: `POST /rest/get_ibk_biz_statement` · SDK: `getIbkBizStatement()`

필수: `transactionId`. 성공 결과: `result.ibkBizStatement`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-overdue"></a>

### `req_ibk_biz_overdue` — IBK기업은행 법인카드 연체현황조회 인증 요청

REST: `POST /rest/req_ibk_biz_overdue` · SDK: `requestIbkBizOverdue()`

선택: `cardNumber`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-overdue"></a>

### `get_ibk_biz_overdue` — IBK기업은행 법인카드 연체현황조회 결과

REST: `POST /rest/get_ibk_biz_overdue` · SDK: `getIbkBizOverdue()`

필수: `transactionId`. 성공 결과: `result.ibkBizOverdue`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-slip-history"></a>

### `req_ibk_biz_slip_history` — IBK기업은행 법인카드 매출표매입내역조회 인증 요청

REST: `POST /rest/req_ibk_biz_slip_history` · SDK: `requestIbkBizSlipHistory()`

필수: `cardNumber`. 선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-slip-history"></a>

### `get_ibk_biz_slip_history` — IBK기업은행 법인카드 매출표매입내역조회 결과

REST: `POST /rest/get_ibk_biz_slip_history` · SDK: `getIbkBizSlipHistory()`

필수: `transactionId`. 성공 결과: `result.ibkBizSlipHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="req-ibk-biz-transit-history"></a>

### `req_ibk_biz_transit_history` — IBK기업은행 법인카드 교통·하이패스 이용내역조회 인증 요청

REST: `POST /rest/req_ibk_biz_transit_history` · SDK: `requestIbkBizTransitHistory()`

필수: `cardNumber`. 선택: `startDate`, `endDate`. 인증은 간편인증(`name`, `birthDate`, `phone`, `authProvider`) 또는 공동인증서(`certificate_id`, `auth_type`) 중 하나를 씁니다.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="get-ibk-biz-transit-history"></a>

### `get_ibk_biz_transit_history` — IBK기업은행 법인카드 교통·하이패스 이용내역조회 결과

REST: `POST /rest/get_ibk_biz_transit_history` · SDK: `getIbkBizTransitHistory()`

필수: `transactionId`. 성공 결과: `result.ibkBizTransitHistory`.

[공통 입력·응답·과금 계약](#simple-auth-data)을 따릅니다.

---

<a id="identity"></a>

## Identity Verification · 신분증 진위확인 · 마스킹

`https://apick.app/mcp/identity` — 16 tools

Authenticity checks for Korean ID documents against government registries, real-name verification, and PII masking.

주민등록증·운전면허증·여권·외국인등록증 진위확인, 실명확인, 개인정보 마스킹.

마스킹 5종의 실패 결과는 기존 텍스트 오류와 함께 `structuredContent.error_code` 및 `structuredContent.error`를 제공합니다. 오류 코드는 `IDENTITY_TEXT_UNREADABLE`, `IDENTITY_DOCUMENT_MISMATCH`, `IDENTITY_PROCESSING_FAILED`입니다. 과금 없이 실패하며 브리지는 서버 결과를 그대로 전달합니다.

The five masking tools preserve the text error and also return `structuredContent.error_code` and `structuredContent.error`. The service codes are `IDENTITY_TEXT_UNREADABLE`, `IDENTITY_DOCUMENT_MISMATCH`, and `IDENTITY_PROCESSING_FAILED`; failed calls are not charged and the bridge forwards the server result unchanged.

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`identi_card1`](#identi-card1) | [Text] 주민등록증 진위 확인 | `name`, `rrn1`, `rrn2`, `date` |
| [`identi_card2`](#identi-card2) | [Text] 운전면허증 진위 확인 | `birth_y`, `birth_m`, `birth_d`, `name`, `licen_no0`, `licen_no1`, `licen_no2`, `licen_no3` |
| [`identi_card3`](#identi-card3) | [Text] 여권 진위 확인 | `name`, `pass_num`, `made_date`, `exp_date`, `birth_date` |
| [`identi_card4`](#identi-card4) | [Text] 주민등록등본 진위 확인 | `doc_num1`, `doc_num2`, `doc_num3`, `doc_num4`, `type` |
| [`identi_card5`](#identi-card5) | [Text] 외국인등록증 진위 확인 | `rrn`, `made_date` |
| [`identi_card_image1`](#identi-card-image1) | [Image/PDF] 주민등록증 진위 확인 | `image_url` |
| [`identi_card_image2`](#identi-card-image2) | [Image/PDF] 운전면허증 진위 확인 | `image_url` |
| [`identi_card_image3`](#identi-card-image3) | [Image/PDF] 여권 진위 확인 | `image_url` |
| [`identi_card_image4`](#identi-card-image4) | [Image/PDF] 주민등록등본 진위 확인 | `image_url` |
| [`identi_card_image5`](#identi-card-image5) | [Image/PDF] 외국인등록증 진위 확인 | `image_url` |
| [`name_rrn_auth`](#name-rrn-auth) | 성명/주민등록번호 실명확인 | `name`, `rrn1`, `rrn2` |
| [`hide_rrn`](#hide-rrn) | 개인정보 마스킹(주민등록번호) | `type`, `image_url` |
| [`identity_document_residence_card`](#identity-document-residence-card) | 외국인등록증 개인정보 마스킹 | `image_url` |
| [`identity_document_passport`](#identity-document-passport) | 여권 개인정보 마스킹 | `image_url` |
| [`identity_document_id_card`](#identity-document-id-card) | 주민등록증 개인정보 마스킹 | `image_url` |
| [`identity_document_driver_license`](#identity-document-driver-license) | 운전면허증 개인정보 마스킹 | `image_url` |

<a id="identi-card1"></a>

### `identi_card1` — [Text] 주민등록증 진위 확인

Verify the authenticity of a Korean resident registration card (jumin-deungnokjeung) using text input.

주민등록증의 기재 정보를 입력해 진위 여부를 확인합니다. name, rrn1, rrn2, date 네 항목을 모두 입력해야 하며, date는 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `name` | `string` | **필수 / required** | 성명 |
| `rrn1` | `string` | **필수 / required** | 주민등록번호 앞 6자리 |
| `rrn2` | `string` | **필수 / required** | 주민등록번호 뒤 7자리 |
| `date` | `string` | **필수 / required** | 발급일자 (숫자만, 예: 20230101) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card1","arguments":{"name":"<name>","rrn1":"<rrn1>","rrn2":"<rrn2>","date":"<date>"}}}
```

<a id="identi-card2"></a>

### `identi_card2` — [Text] 운전면허증 진위 확인

Check Korean driver license number and personal details. `ghost_num` is optional: omit it, send an empty string, or send any string. Its content is not used in the match decision. This tool does not verify the serial number itself or the physical document's authenticity.

운전면허번호와 인적사항의 일치 여부를 조회합니다. birth_y, birth_m, birth_d, name과 면허번호 4구획(licen_no0~licen_no3)은 필수입니다. ghost_num(식별번호)은 생략·빈값·임의 문자열 모두 허용하며 전달값은 판정에 사용하지 않습니다. rrn1, rrn2도 선택 입력입니다. 암호일련번호 자체나 실물 면허증의 위·변조 여부는 검증하지 않습니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

`result=0` means a mismatch and `result=1` means a match. An unconfirmed result returns HTTP 424 (`result=2`); a timeout returns HTTP 408 (`result=3`). These processing failures are not charged. Responses contain short public messages, never source-page HTML.

`result=0`은 불일치, `result=1`은 일치입니다. 판정 확인 실패는 HTTP 424(`result=2`), 시간 초과는 HTTP 408(`result=3`)이며 과금되지 않습니다. 응답에는 짧은 안내 문구만 포함되고 조회 페이지 HTML은 포함되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `birth_y` | `string` | **필수 / required** | 생년월일 - 년 (예: 2000) |
| `birth_m` | `string` | **필수 / required** | 생년월일 - 월 (예: 01) |
| `birth_d` | `string` | **필수 / required** | 생년월일 - 일 (예: 01) |
| `name` | `string` | **필수 / required** | 성명 |
| `licen_no0` | `string` | **필수 / required** | 면허번호 1구획 (예: 21) |
| `licen_no1` | `string` | **필수 / required** | 면허번호 2구획 (예: 19) |
| `licen_no2` | `string` | **필수 / required** | 면허번호 3구획 (예: 174133) |
| `licen_no3` | `string` | **필수 / required** | 면허번호 4구획 (예: 01) |
| `ghost_num` | `string` | 선택 / optional | 생략·빈값 허용, 전달값은 판정에 사용하지 않음 / May be omitted or empty; not used in the match decision |
| `rrn1` | `string` | 선택 / optional | 주민등록번호 앞 6자리 (선택) |
| `rrn2` | `string` | 선택 / optional | 주민등록번호 뒤 7자리 (선택) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card2","arguments":{"birth_y":"<birth_y>","birth_m":"<birth_m>","birth_d":"<birth_d>","name":"<name>","licen_no0":"<licen_no0>","licen_no1":"<licen_no1>","licen_no2":"<licen_no2>","licen_no3":"<licen_no3>"}}}
```

<a id="identi-card3"></a>

### `identi_card3` — [Text] 여권 진위 확인

Verify the authenticity of a Korean passport using text input.

여권의 기재 정보를 입력해 진위 여부를 확인합니다. name, pass_num, made_date, exp_date, birth_date 다섯 항목을 모두 입력해야 하며, 일자 세 항목은 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `name` | `string` | **필수 / required** | 성명 |
| `pass_num` | `string` | **필수 / required** | 여권번호 (예: M00000000) |
| `made_date` | `string` | **필수 / required** | 발급일자 (숫자만, 예: 20230101) |
| `exp_date` | `string` | **필수 / required** | 만료일자 (숫자만, 예: 20330101) |
| `birth_date` | `string` | **필수 / required** | 생년월일 (숫자만, 예: 20000101) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card3","arguments":{"name":"<name>","pass_num":"<pass_num>","made_date":"<made_date>","exp_date":"<exp_date>","birth_date":"<birth_date>"}}}
```

<a id="identi-card4"></a>

### `identi_card4` — [Text] 주민등록등본 진위 확인

Verify the authenticity of a Korean resident registration certificate (jumin-deungnok-deungbon) using text input.

주민등록등본·초본의 문서확인번호로 진위 여부를 확인합니다. 문서확인번호를 네 구획으로 나눈 doc_num1~doc_num4(마지막 구획은 4~5자리)와 발급 종류 type(1: 온라인 발급, 2: 기타 발급)을 보냅니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `doc_num1` | `string` | **필수 / required** | 문서확인번호 1구획 (4자리) |
| `doc_num2` | `string` | **필수 / required** | 문서확인번호 2구획 (4자리) |
| `doc_num3` | `string` | **필수 / required** | 문서확인번호 3구획 (4자리) |
| `doc_num4` | `string` | **필수 / required** | 문서확인번호 4구획 (4~5자리) |
| `type` | `string` | **필수 / required** | 발급 경로 구분 (1: 인터넷으로 발급한 등본, 2: 그 밖의 경로로 발급한 등본) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card4","arguments":{"doc_num1":"<doc_num1>","doc_num2":"<doc_num2>","doc_num3":"<doc_num3>","doc_num4":"<doc_num4>","type":"<type>"}}}
```

<a id="identi-card5"></a>

### `identi_card5` — [Text] 외국인등록증 진위 확인

Verify the authenticity of a Korean alien registration card (residence card) using text input.

외국인등록증의 기재 정보를 입력해 진위 여부를 확인합니다. rrn(외국인등록번호 13자리)과 made_date(발급일자 10자리, 예: 2020-01-01)는 필수이며, card_sn(뒷면 일련번호)은 입력 시 11자리여야 하고 2011-01-01 이후 발급된 등록증은 필수입니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rrn` | `string` | **필수 / required** | 외국인등록번호 (숫자 13자리) |
| `made_date` | `string` | **필수 / required** | 발급일자 (10자리, 예: 2020-01-01) |
| `card_sn` | `string` | 선택 / optional | 뒷면 일련번호 (11자리). 2011-01-01 이후 발급분은 필수 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card5","arguments":{"rrn":"<rrn>","made_date":"<made_date>"}}}
```

<a id="identi-card-image1"></a>

### `identi_card_image1` — [Image/PDF] 주민등록증 진위 확인

Verify the authenticity of a Korean resident registration card from an image or PDF file.

주민등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card_image1","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="identi-card-image2"></a>

### `identi_card_image2` — [Image/PDF] 운전면허증 진위 확인

Verify the authenticity of a Korean driver license from an image or PDF file.

운전면허증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card_image2","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="identi-card-image3"></a>

### `identi_card_image3` — [Image/PDF] 여권 진위 확인

Verify the authenticity of a Korean passport from an image or PDF file.

여권 인적사항면 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card_image3","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="identi-card-image4"></a>

### `identi_card_image4` — [Image/PDF] 주민등록등본 진위 확인

Verify the authenticity of a Korean resident registration certificate from an image or PDF file.

주민등록등본 이미지 또는 PDF 파일을 업로드하면 문서확인번호 등 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card_image4","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="identi-card-image5"></a>

### `identi_card_image5` — [Image/PDF] 외국인등록증 진위 확인

Verify the authenticity of a Korean alien registration card (residence card) from an image or PDF file.

외국인등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. card_sn(뒷면 일련번호 11자리)은 선택 입력이며, 2011-01-01 이후 발급된 등록증은 필수입니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `card_sn` | `string` | 선택 / optional | 뒷면 일련번호 (11자리). 2011-01-01 이후 발급분은 필수 |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identi_card_image5","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="name-rrn-auth"></a>

### `name_rrn_auth` — 성명/주민등록번호 실명확인

Verify that a Korean name and resident registration number (RRN) match a real registered person.

성명과 주민등록번호의 일치 여부(실명 존재 여부)를 확인합니다. name, rrn1(앞 6자리), rrn2(뒤 7자리)를 모두 입력해야 합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `name` | `string` | **필수 / required** | 한글 성명 |
| `rrn1` | `string` | **필수 / required** | 주민등록번호 앞 6자리 숫자 |
| `rrn2` | `string` | **필수 / required** | 주민등록번호 뒤 7자리 숫자 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"name_rrn_auth","arguments":{"name":"<name>","rrn1":"<rrn1>","rrn2":"<rrn2>"}}}
```

<a id="hide-rrn"></a>

### `hide_rrn` — 개인정보 마스킹(주민등록번호)

Mask resident registration numbers found in an image and return the masked image.

이미지에서 주민등록번호를 인식해 지정한 방식으로 가린 이미지를 반환합니다. 이미지 파일과 type(1: 주민등록번호 전체 가림, 2: 뒷자리 전체 가림, 3: 뒷자리 첫 숫자 제외 가림, 4: 주민등록번호와 주소 가림)을 모두 입력해야 합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `type` | `string` | **필수 / required** | 가림 처리 타입 (1: 주민등록번호 전체, 2: 뒷자리 전체, 3: 뒷자리 첫 숫자 제외, 4: 주민등록번호+주소) |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"hide_rrn","arguments":{"type":"<type>","image_url":"https://example.com/file"}}}
```

<a id="identity-document-residence-card"></a>

### `identity_document_residence_card` — 외국인등록증 개인정보 마스킹

Extract key fields from a Korean residence card, permanent resident card, or overseas Korean resident card image and mask the last 6 digits of the registration or domestic residence report number.

외국인등록증·영주증·외국국적동포 국내거소신고증 이미지에서 지정 정보를 추출하고 등록번호 또는 거소신고번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. 한 번에 신분증 한 장이 포함된 PNG 또는 JPEG 이미지만 전달해야 하며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 영주증과 외국국적동포 국내거소신고증은 마스킹만 지원하며 진위확인 Tool의 범위에는 포함되지 않습니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, 최대 20MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identity_document_residence_card","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="identity-document-passport"></a>

### `identity_document_passport` — 여권 개인정보 마스킹

Extract key fields from a passport image and mask the passport number and MRZ area.

여권 인적사항면 이미지에서 지정 정보를 추출하고 여권번호 및 MRZ 영역을 마스킹한 이미지를 함께 반환합니다. MRZ 2줄이 포함되도록 촬영한 PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, 최대 20MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identity_document_passport","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="identity-document-id-card"></a>

### `identity_document_id_card` — 주민등록증 개인정보 마스킹

Extract key fields from a Korean resident registration card image and mask the last 6 digits of the RRN.

주민등록증 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, 최대 20MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identity_document_id_card","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="identity-document-driver-license"></a>

### `identity_document_driver_license` — 운전면허증 개인정보 마스킹

Extract key fields from a Korean driver license image and mask the last 6 digits of the RRN.

운전면허증(주민등록번호 표기형) 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `identity`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, 최대 20MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identity_document_driver_license","arguments":{"image_url":"https://example.com/file"}}}
```

---

<a id="ocr"></a>

## OCR · OCR 문자인식

`https://apick.app/mcp/ocr` — 8 tools

Text extraction from images, structured field extraction from Korean ID documents, and business registration document reading.

이미지 텍스트 추출, 신분증 항목 추출, 사업자 서류 판독.

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`ocr`](#ocr) | 이미지 텍스트 추출(OCR) | `image_url` |
| [`business_doc_ocr`](#business-doc-ocr) | 사업자 서류 판독(OCR) | `image_url` |
| [`ocr_identi1`](#ocr-identi1) | 주민등록증 텍스트 추출(OCR) | `image_url` |
| [`ocr_identi2`](#ocr-identi2) | 운전면허증 텍스트 추출(OCR) | `image_url` |
| [`ocr_identi3`](#ocr-identi3) | 여권 텍스트 추출(OCR) | `image_url` |
| [`ocr_identi4`](#ocr-identi4) | 주민등록등본 텍스트 추출(OCR) | `image_url` |
| [`ocr_identi5`](#ocr-identi5) | 외국인등록증 텍스트 추출(OCR) | `image_url` |
| `payment_card_ocr` | 결제카드 판독(OCR) | `image_url` |

<a id="ocr"></a>

### `ocr` — 이미지 텍스트 추출(OCR)

Extract text from an image file (OCR).

이미지 파일에서 텍스트를 추출해 전체 텍스트(full_text)를 반환합니다. 문서 사진, 스캔 이미지, 캡처 화면 등 범용 이미지에 사용합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ocr`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ocr","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="ocr-identi1"></a>

### `ocr_identi1` — 주민등록증 텍스트 추출(OCR)

Extract key fields from a Korean resident registration card (jumin card) image via OCR.

주민등록증 사진에서 이름, 주민등록번호, 주소, 발급일자 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ocr`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ocr_identi1","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="ocr-identi2"></a>

### `ocr_identi2` — 운전면허증 텍스트 추출(OCR)

Extract key fields from a Korean driver license image via OCR.

운전면허증 사진에서 이름, 면허번호, 생년월일 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ocr`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ocr_identi2","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="ocr-identi3"></a>

### `ocr_identi3` — 여권 텍스트 추출(OCR)

Extract key fields from a passport image via OCR.

여권 사진에서 이름, 여권번호, 발급일자, 만료일자, 생년월일 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ocr`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ocr_identi3","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="ocr-identi4"></a>

### `ocr_identi4` — 주민등록등본 텍스트 추출(OCR)

Extract key fields from a Korean certified copy of resident registration (deungbon) image via OCR.

주민등록등본 사진에서 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ocr`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ocr_identi4","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="ocr-identi5"></a>

### `ocr_identi5` — 외국인등록증 텍스트 추출(OCR)

Extract key fields from a Korean alien registration card (residence card) image via OCR.

외국인등록증 사진에서 이름, 외국인등록번호, 발급일자 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ocr`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ocr_identi5","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="business-doc-ocr"></a>

### `business_doc_ocr` — 사업자 서류 판독(OCR)

Read a Korean business registration certificate, e-commerce (mail-order) business registration certificate, corporate registry certificate or seal certificate image and return each field. Resident registration numbers are masked. Optionally checks the current business status.

사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서 사진에서 등록번호·상호·대표자·주소·발급일을 항목별로 읽고, 등록번호 검증 결과와 읽지 못한 필수 항목(`missing`)을 돌려줍니다. 등기부는 자본금·목적·임원(직위·성명)까지, 인감증명서는 개인·법인을 나눠(`seal_kind`) 읽으며 주민등록번호는 뒤 6자리를 가립니다. `check_status=1`이면 현재 사업자 상태(계속·휴업·폐업)와 과세유형을 함께 확인합니다(추가 요금 없음, 등기부·인감증명서는 조회 안 함). 글자를 읽지 못했거나 사업자 서류가 아니면 과금되지 않습니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ocr`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `doc_type` | `string` | 선택 / optional | 문서 종류: auto(기본, 자동 판별) · business_registration(사업자등록증) · ecommerce_registration(통신판매업 신고증) · corporate_registry(법인 등기사항증명서) · seal_certificate(인감증명서) |
| `check_status` | `string` | 선택 / optional | 1 이면 사업자등록번호로 현재 사업자 상태(계속·휴업·폐업)와 과세유형을 함께 확인 (추가 요금 없음, 등기부·인감증명서는 조회 안 함) |
| `include_text` | `string` | 선택 / optional | 1 이면 판독한 전체 글자(text)도 함께 반환 |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, 최대 25MB |

Result fields: `doc_type`, `business_kind` (개인/법인), `seal_kind` (seal certificate: 개인/법인), `fields` (사업자등록번호·상호·대표자·개업연월일·사업장소재지·업태·종목·발급일자, corporate registry: 법인등록번호·본점·자본금·목적·임원 …), `checks`, `missing`, `status` (when `check_status=1`).
결과: `doc_type`·`business_kind`·`seal_kind`·`fields`·`checks`(사업자등록번호 또는 법인등록번호 형식·검증 숫자, 문서 종류 일치)·`missing`·`status`. 읽지 못한 항목은 빈 문자열이며 추측해 채우지 않습니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"business_doc_ocr","arguments":{"image_url":"https://example.com/business_registration.jpg","check_status":"1"}}}
```

---

<a id="finance"></a>

## Finance · 금융 · 계좌확인

`https://apick.app/mcp/finance` — 7 tools

Korean bank account holder lookup and 1 KRW deposit verification.

계좌 예금주 실명조회와 1원 인증.

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`transfer_1won`](#transfer-1won) | 1원 인증 | `account_num` |
| [`account_realname`](#account-realname) | 계좌 예금주 실명 조회 | `account_num` |
| [`bank_code`](#bank-code) | 은행코드 조회 | — |
| [`crypto_market`](#crypto-market) | 암호화폐 통합 시세·김치프리미엄 | `symbols` |
| [`exchange_rate`](#exchange-rate) | 월평균·연평균 환율 조회 | — |
| [`loan_interest_rate`](#loan-interest-rate) | 대출금리 조회 | — |
| [`intl_interest_rate`](#intl-interest-rate) | 국제금리 조회 | — |

<a id="transfer-1won"></a>

### `transfer_1won` — 1원 인증

Send a 1 KRW verification deposit to a Korean bank account and return the 4-character verification code printed on the transaction.

대한민국 은행 계좌로 1원을 입금해 적요에 표시되는 인증코드를 반환합니다. 계좌 실소유 확인(1원 인증) 절차에 사용합니다. bank_code 또는 bank_name 중 하나는 입력해야 합니다. 입금통장메모는 자동 생성되며 응답의 입금통장메모 값으로 인증합니다. 응답을 받지 못해 다시 호출할 때는 같은 idempotency_key 를 넣으면 1원을 다시 보내지 않고 처음 결과를 요금 없이 돌려줍니다.

> **부작용 있음 / has side effects** · 외부 데이터 조회 / external lookup · server `finance`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `account_num` | `string` | **필수 / required** | 계좌번호 (숫자만, 하이픈 제외) |
| `bank_code` | `string` | 선택 / optional | 은행 코드 (bank_code Tool로 조회 가능, 예: 004) |
| `bank_name` | `string` | 선택 / optional | 은행명 (예: 국민). bank_code 대신 입력 가능 |
| `idempotency_key` | `string` | 선택 / optional | 같은 송금을 두 번 하지 않게 하는 요청 키(영문·숫자와 - _ . :, 1~80자). 인증 1건마다 새 값, 재시도 때는 같은 값 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"transfer_1won","arguments":{"account_num":"<account_num>","bank_name":"국민","idempotency_key":"verify-20261119-0001"}}}
```

A 1 KRW deposit cannot be undone, so retry a timed-out call with the **same** `idempotency_key`: a key that already succeeded returns the first result without sending again or charging (`api.idempotent_replay: true`). Use a new key for each new verification. Errors: `INVALID_IDEMPOTENCY_KEY` (400), `IDEMPOTENCY_KEY_CONFLICT` (409, same key for another account), `IDEMPOTENCY_IN_PROGRESS` (409, retry after a few seconds), `IDEMPOTENCY_OUTCOME_UNKNOWN` (409, check the account's transactions; use a new key to send again).

1원 입금은 되돌릴 수 없으므로 응답을 받지 못했다면 **같은** `idempotency_key` 로 다시 호출하세요. 이미 성공한 키는 다시 보내거나 차감하지 않고 처음 결과를 돌려줍니다(`api.idempotent_replay: true`). 인증 1건마다 새 키를 씁니다. 오류: `INVALID_IDEMPOTENCY_KEY`(400), `IDEMPOTENCY_KEY_CONFLICT`(409, 같은 키로 다른 계좌), `IDEMPOTENCY_IN_PROGRESS`(409, 몇 초 뒤 다시), `IDEMPOTENCY_OUTCOME_UNKNOWN`(409, 계좌 거래내역 확인 후 다시 보내려면 새 키).

<a id="account-realname"></a>

### `account_realname` — 계좌 예금주 실명 조회

Look up the account holder name of a Korean bank account.

대한민국 은행 계좌의 예금주명을 조회합니다. 송금 전 예금주 확인 등에 사용합니다. bank_code 또는 bank_name 중 하나는 입력해야 합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `finance`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `account_num` | `string` | **필수 / required** | 계좌번호 (숫자만, 하이픈 제외) |
| `bank_code` | `string` | 선택 / optional | 은행 코드 (bank_code Tool로 조회 가능, 예: 004) |
| `bank_name` | `string` | 선택 / optional | 은행명 (예: 국민). bank_code 대신 입력 가능 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"account_realname","arguments":{"account_num":"<account_num>"}}}
```

<a id="bank-code"></a>

### `bank_code` — 은행코드 조회

List Korean bank codes and names.

대한민국 은행 코드·은행명 전체 목록을 반환합니다. transfer_1won, account_realname Tool의 bank_code 입력값을 찾을 때 사용합니다. 무료입니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `finance`

_No parameters. 파라미터 없음._

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"bank_code","arguments":{}}}
```

---

<a id="crypto-market"></a>

### `crypto_market` — 암호화폐 통합 시세·김치프리미엄

Compare Korean-won crypto prices with global USDT prices and return the Korea premium (kimchi premium) per coin.

국내외 주요 거래소의 실시간 시세를 모아 원화 환산 기준가와 한국 시장 프리미엄을 함께 계산합니다. 일부 거래소가 응답하지 않으면 partial=true 로 나머지 시세만 돌려줍니다. 호출당 30P, 실패하면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `finance`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `symbols` | `string` | 선택 / optional | 심볼을 쉼표로 구분 (예: BTC,ETH,XRP). 생략하면 BTC,ETH,XRP,SOL,DOGE |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"crypto_market","arguments":{"symbols":"BTC,ETH"}}}
```

---

<a id="exchange-rate"></a>

### `exchange_rate` — 월평균·연평균 환율 조회

Monthly average and yearly average (year-to-date for the current year) exchange rates against the Korean won (KRW) for about 50 major currencies.

원화 기준 주요 통화의 월평균·연평균 환율을 월 단위로 조회합니다. `month`를 생략하면 지난달이고, 이번 달과 이후 달은 조회할 수 없습니다. JPY·IDR·VND 는 100단위(`unit`=100) 값입니다. 원화 환산은 `외화 금액 ÷ unit × monthly_average`입니다. 호출당 5P, 실패하면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `finance`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `month` | `string` | 선택 / optional | 조회 월 YYYYMM (예: 202609). 생략하면 지난달. 이번 달 이후는 조회 불가 |
| `currency` | `string` | 선택 / optional | 통화 코드를 쉼표로 구분 (예: USD,JPY,EUR, 최대 60개). 생략하면 전체 통화 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"exchange_rate","arguments":{"month":"202609","currency":"USD,JPY"}}}
```

<a id="loan-interest-rate"></a>

### `loan_interest_rate` — 대출금리 조회

Daily fixed base rates and yields by loan term for the requested business day. 대출기간별 고정기준금리와 유통수익률을 일자별로 조회합니다. date(YYYYMMDD)를 생략하면 오늘이고, 영업일 기준이며 비영업일이면 직전 영업일 고시를 돌려주고 as_of_date 로 실제 고시일을 알립니다. 응답은 date·as_of_date·count·rates(term·rate) 입니다.

> 읽기 전용 / read-only · server `finance`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `date` | `string` | 선택 / optional | 조회 일자 YYYYMMDD (예: 20261114). 생략하면 오늘 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"loan_interest_rate","arguments":{}}}
```

<a id="intl-interest-rate"></a>

### `intl_interest_rate` — 국제금리 조회

Daily international interest rates (overnight RFRs such as SOFR and ESTR, term rates and CIRR) by currency and term. SOFR·ESTR·TONA 등 국제금리와 통화별 중장기 고시 금리를 일자별로 조회합니다. date(YYYYMMDD)를 생략하면 오늘이고, 영업일 기준이며 비영업일이면 직전 영업일 고시를 돌려주고 as_of_date 로 실제 고시일을 알립니다. 응답은 date·as_of_date·count·rates(currency·term·rate) 입니다.

> 읽기 전용 / read-only · server `finance`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `date` | `string` | 선택 / optional | 조회 일자 YYYYMMDD (예: 20261114). 생략하면 오늘 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"intl_interest_rate","arguments":{}}}
```

<a id="web"></a>

## Web Data · 웹 데이터

Jina Reader·Firecrawl 과 비슷한 입력으로 한국어 페이지를 읽습니다. `web_scrape` 는 `url` 대신 `html` 을 받을 수 있고 `block_ads`(기본 켬)·`with_iframe`·`remove_selector`·`headers` 옵션을 씁니다. 도구마다 단독 서버(`https://apick.app/mcp/web-llmstxt` 처럼 도구 이름의 `_` 를 `-` 로)도 있습니다.

 모든 도구가 호출 안에서 결과를 돌려주며, `web_search`·`web_crawl`·`web_batch_scrape` 도 동기 응답입니다(성공 결과만 과금, 빈 결과·실패 0P). 요청 본문은 JSON 이고 `formats`·`only_main_content`·`max_age_ms`·`actions`·`mobile` 같은 필드를 씁니다.

| Tool | 하는 일 |
| --- | --- |
| [`web_scrape`](#web-data) | 한 URL의 본문을 Markdown·텍스트·링크·메타로. |
| [`web_reader`](#web-data) | URL 하나를 본문 Markdown 으로. `r.jina.ai` 대체. |
| [`web_map`](#web-data) · [`web_sitemap`](#web-data) | robots.txt·sitemap 을 따라 사이트 URL 목록. |
| [`web_links`](#web-data) · [`web_metadata`](#web-data) | 페이지 링크·제목·OG·canonical·JSON-LD. |
| [`web_parse_pdf`](#web-data) | PDF URL 의 글자를 텍스트·Markdown 으로. |
| [`web_diff`](#web-data) · [`price_watch`](#web-data) | 이전 텍스트·가격과 현재 페이지 비교. |
| [`web_extract`](#web-data) | 선택자(schema) 또는 프롬프트로 원하는 값만. |
| [`web_site_search`](#web-data) | 사이트 안에서 검색어가 든 URL 과 본문. |
| [`web_search`](#web-data) · [`web_crawl`](#web-data) · [`web_batch_scrape`](#web-data) | 검색·크롤(최대 100페이지)·최대 50 URL 배치를 요청 안에서 수집. `web_search` 는 `with_content: true` 로 결과 페이지 본문도 받는다(본문 1건당 추가 차감, `scrape_limit` 최대 10). |
| [`web_llmstxt`](#web-data) | 사이트를 llms.txt(선택 시 llms-full.txt) 형식으로 요약. 읽은 페이지당 과금, `max_urls` 1~50. |
| [`web_research`](#web-data) | 질문 하나로 검색·읽기·종합한 답변(`finalAnalysis`)과 근거(`sources`). `max_urls` 1~10, `max_depth` 1~3, 근거를 하나도 못 읽으면 0P. |
| [`job_postings`](#web-data) · [`hiring_signal`](#web-data) | 국내 채용공고·기업 채용 신호. |
| [`subsidy_program`](#web-data) · [`company_news`](#web-data) · [`realestate_news`](#web-data) | 지원사업·기업 뉴스·부동산 뉴스 피드. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"web_reader","arguments":{"url":"https://example.com","format":"markdown"}}}
```

## Web & Search · 웹 · 검색

`https://apick.app/mcp/web` — 89 tools

Domain and IP intelligence, WHOIS, page capture, Google search (web, images, news, shopping, maps, rank check), YouTube (search, channels, playlists, comments, subtitles), Instagram and X (profiles, posts), and Amazon (products).

도메인·IP 조회, WHOIS, 웹페이지 조회, 구글 검색(웹·이미지·뉴스·쇼핑·지도·장소 상세·순위), 유튜브(검색·채널·재생목록·댓글·자막), 인스타그램·X(프로필·게시물), 아마존(상품).

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`nslookup`](#nslookup) | 도메인으로 IP 조회 | `domain` |
| [`reverse_ip`](#reverse-ip) | IP로 도메인 조회 | `ip` |
| [`location`](#location) | 도메인/IP 위치 조회 | `address` |
| [`ip_history`](#ip-history) | IP 변경 이력 조회 | `domain` |
| [`whois`](#whois) | WHOIS 조회 | `address` |
| [`url_html`](#url-html) | URL HTML 추출 | `url` |
| [`url_screenshot`](#url-screenshot) | URL 화면캡처 | `url` |
| [`url_similarity`](#url-similarity) | URL 유사도 비교 | `url1`, `url2` |
| [`url_to_markdown`](#url-to-markdown) | URL을 Markdown·JSON으로 변환 | `url` |
| [`web_capture_extract`](#web-capture-extract) | 웹페이지 캡처+텍스트 좌표 | `url` |
| [`google_search`](#google-search) | 구글 키워드 검색 | `keyword` |
| [`google_image_search`](#google-image-search) | 구글 이미지 검색(키워드로 검색) | `keyword` |
| [`google_news_search`](#google-news-search) | 구글 뉴스 검색 | `keyword` |
| [`google_shopping_search`](#google-shopping-search) | 구글 쇼핑 검색 | `keyword` |
| [`google_maps_search`](#google-maps-search) | 구글 지도 장소 검색 | `keyword` |
| [`google_rank_check`](#google-rank-check) | 구글 검색 순위 확인 | `keyword`, `domain` |
| [`google_lens_search`](#google-lens-search) | 구글 렌즈 검색(이미지로 검색) | `image_url` |
| [`crawl_youtube`](#crawl-youtube) | 유튜브 계정 정보 조회 | `user_id` |
| [`youtube_metadata`](#youtube-metadata) | 유튜브 영상 정보 조회 | `url` |
| [`youtube_thumbnail`](#youtube-thumbnail) | 유튜브 썸네일 다운로드 | `url` |
| [`youtube_subtitle_list`](#youtube-subtitle-list) | 유튜브 자막 목록 조회 | `url` |
| [`youtube_subtitle`](#youtube-subtitle) | 유튜브 자막 다운로드 | `url`, `lang` |
| [`youtube_search`](#youtube-search) | 유튜브 검색 | undefined |
| [`youtube_channel`](#youtube-channel) | 유튜브 채널 조회 | undefined |
| [`youtube_playlist`](#youtube-playlist) | 유튜브 재생목록 조회 | undefined |
| [`youtube_hashtag`](#youtube-hashtag) | 유튜브 해시태그 영상 조회 | undefined |
| [`youtube_comments`](#youtube-comments) | 유튜브 댓글 조회 | undefined |
| [`instagram_profile`](#instagram-profile) | 인스타그램 프로필 조회 | `username` 또는 `url` |
| [`instagram_post`](#instagram-post) | 인스타그램 게시물·릴스 조회 | `url` |
| [`amazon_product`](#amazon-product) | 아마존 상품 정보 조회 | `url` 또는 `asin` |
| [`coupang_product`](#coupang-product) | 쿠팡 상품 정보 조회 | `url` 또는 `product_id` |
| [`x_profile`](#x-profile) | X 프로필 조회 | `username` 또는 `url` |
| [`x_post`](#x-post) | X 게시물 조회 | `url` |
| [`linkedin_company`](#linkedin-company) | 링크드인 회사 조회 | `url` |
| [`linkedin_job`](#linkedin-job) | 링크드인 채용공고 조회 | `url` |
| `ip_intel` | IP 평판 조회 | `ip` |
| `web_scrape` | 웹페이지 본문 추출(Markdown·JSON) | `url` |
| `web_reader` | URL 리더(Jina 호환) | `url` |
| `web_map` | 사이트 URL 지도 | `url` |
| `web_links` | 페이지 링크 추출 | `url` |
| `web_metadata` | 페이지 메타데이터 | `url` |
| `web_sitemap` | 사이트맵 URL 목록 | `url` |
| `web_parse_pdf` | PDF 텍스트 추출 | `url` |
| `web_diff` | 페이지 변경 감지 | `url` |
| `web_extract` | 구조화 데이터 추출 | `url` |
| `web_site_search` | 사이트 내 검색 | `url`, `search` |
| `web_search` | 한국형 웹 검색 | `query` |
| `web_crawl` | 사이트 전체 페이지 탐색 | `url` |
| `web_batch_scrape` | 여러 URL 한 번에 | `urls` |
| `web_llmstxt` | llms.txt 생성 | `url` |
| `web_research` | 딥 리서치(근거 링크 포함 종합 답변) | `query` |
| `price_watch` | 가격 변동 감지 | `url` |
| `naver_rank` | 네이버 검색 순위 | `keyword` |
| `job_postings` | 채용공고 검색 | `keyword` |
| `hiring_signal` | 채용 증가 신호 | `keyword` |
| `subsidy_program` | 정부 지원사업 공고 | `keyword` |
| `company_news` | 기업 뉴스 조회 | `keyword` |
| `used_car_price` | 중고차 시세 | `keyword` |
| `car_market_trend` | 차종별 시세 추이 | `keyword` |
| `apt_school` | 학교 기본정보·위치 조회 | `keyword` |
| `commercial_zone` | 상권 업종 분석 | `keyword` |
| `auction_insight` | 경매 수익성 분석 | `keyword` |
| `realestate_news` | 지역 부동산 뉴스 | `keyword` |
| `ip_geo_basic` | IP 위치 기본 조회 | `ip` |
| `ip_geo_detail` | IP 위치·네트워크 상세 조회 | `ip` |
| `ip_asn` | IP ASN 조회 | `ip` |
| `ip_isp` | IP ISP 조회 | `ip` |
| `ip_domain` | IP 도메인 조회 | `ip` |
| `ip_connection_type` | IP 연결 유형 조회 | `ip` |
| `ip_network` | IP 네트워크 대역 조회 | `ip` |
| `ip_geo_confidence` | IP 위치 정확도 조회 | `ip` |
| `ip_eu_check` | IP EU 국가 여부 조회 | `ip` |
| `ip_company` | IP 기업·조직 정보 조회 | `ip` |
| `ip_vpn_check` | IP VPN 여부 판정 | `ip` |
| `ip_proxy_check` | IP 프록시 여부 판정 | `ip` |
| `ip_hosting_check` | IP 호스팅 여부 판정 | `ip` |
| `ip_tor_check` | IP Tor 출구 여부 판정 | `ip` |
| `ip_anonymous` | IP 익명 네트워크 종합 판정 | `ip` |
| `ip_risk_score` | IP 위험도 점수 | `ip` |
| `ip_region_policy` | IP 지역 정책 판정 | `ip` |
| `ip_bot_likelihood` | IP 봇 가능성 점수 | `ip` |
| `threat_ip_check` | IP 위협 이력 조회 | `ip` |
| `threat_wallet_check` | 가상자산 지갑 위협 이력 조회 | `address` |
| `threat_phone_check` | 해외 발신번호 신고 이력 조회 | `phone` |
| `ip_threat` | IP 위협·악성 행위 조회 | `ip` |
| `ip_threat_bulk` | IP 대량 위협 조회 | `ips` |
| `ip_threat_feed` | IP 위협 피드 | — |
| `threat_ip_list` | 악성 해킹 IP 목록 조회 | — |
| `ip_geo_batch` | IP 위치·위험 일괄 조회 | `ips` |

<a id="nslookup"></a>

### `nslookup` — 도메인으로 IP 조회

Resolve a domain name to its currently registered IP addresses (DNS lookup).

도메인에 현재 등록된 IP 주소 목록을 조회합니다. 도메인 형식이 아닌 값은 오류로 응답합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `domain` | `string` | **필수 / required** | 검색할 도메인 (예: apick.app) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"nslookup","arguments":{"domain":"<domain>"}}}
```

<a id="reverse-ip"></a>

### `reverse_ip` — IP로 도메인 조회

Reverse IP lookup: list domains that have been hosted on a given IP address.

특정 IP에 등록된 도메인 이력 정보를 조회합니다. IP 주소 형식만 허용됩니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `ip` | `string` | **필수 / required** | 검색할 IP 주소 (예: 121.140.146.38) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"reverse_ip","arguments":{"ip":"<ip>"}}}
```

<a id="location"></a>

### `location` — 도메인/IP 위치 조회

Look up the geographic location of a domain or IP address.

도메인 또는 IP의 위치(지리 정보)를 조회합니다. 도메인을 입력하면 해당 도메인의 IP를 찾아 위치를 반환합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | **필수 / required** | 검색할 도메인 또는 IP (예: apick.app) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"location","arguments":{"address":"<address>"}}}
```

<a id="ip-history"></a>

### `ip_history` — IP 변경 이력 조회

Look up the historical IP address changes of a domain.

도메인에 대한 IP 주소 변경 이력 정보를 조회합니다. 최상위 도메인 기준으로 조회되며 하위 도메인은 추적되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `domain` | `string` | **필수 / required** | 검색할 도메인 (예: apick.app) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"ip_history","arguments":{"domain":"<domain>"}}}
```

<a id="whois"></a>

### `whois` — WHOIS 조회

WHOIS lookup for a domain or IP address, returning registration and ownership information.

특정 도메인 또는 IP의 WHOIS(등록·소유) 정보를 조회합니다. .kr/.한국 도메인, 국내 IP, AS번호(예: AS9318)는 KISA/KRNIC 원본 정보로 조회됩니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `address` | `string` | **필수 / required** | 검색할 도메인 또는 IP (예: apick.app) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"whois","arguments":{"address":"<address>"}}}
```

<a id="url-html"></a>

### `url_html` — URL HTML 추출

Fetch a web page and return its rendered HTML source.

입력한 URL의 페이지를 열어 HTML을 추출해 반환합니다. 자바스크립트 렌더링이 필요한 페이지도 처리됩니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 페이지 URL (예: https://apick.app) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"url_html","arguments":{"url":"<url>"}}}
```

<a id="url-screenshot"></a>

### `url_screenshot` — URL 화면캡처

Capture a screenshot of a web page and return it as a JPEG image.

입력한 URL의 화면을 캡처해 JPEG 이미지로 반환합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 페이지 URL (예: https://www.naver.com/) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"url_screenshot","arguments":{"url":"<url>"}}}
```

<a id="url-similarity"></a>

### `url_similarity` — URL 유사도 비교

Compare two web pages and judge how similar they are.

입력한 두 사이트 페이지의 유사 여부를 분석해 유사도 결과를 반환합니다. 피싱·복제 사이트 판별 등에 활용할 수 있습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url1` | `string` | **필수 / required** | 비교할 첫 번째 페이지 URL |
| `url2` | `string` | **필수 / required** | 비교할 두 번째 페이지 URL |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"url_similarity","arguments":{"url1":"<url1>","url2":"<url2>"}}}
```

<a id="google-search"></a>

### `google_search` — 구글 키워드 검색

Google keyword search: return web search results (link, title, snippet) for a keyword.

특정 키워드의 구글 검색 결과(링크·제목·요약)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `keyword` | `string` | **필수 / required** | 검색할 키워드 |
| `page` | `string` | 선택 / optional | 검색 결과 조회 페이지 (기본값 1) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"google_search","arguments":{"keyword":"<keyword>"}}}
```

<a id="google-image-search"></a>

### `google_image_search` — 구글 이미지 검색(키워드로 검색)

Google image search by keyword: return image results (image URL, source link, title).

특정 키워드의 구글 이미지 검색 결과(이미지 URL·출처 링크·제목)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `keyword` | `string` | **필수 / required** | 검색할 키워드 |
| `page` | `string` | 선택 / optional | 검색 결과 조회 페이지 1~5 (기본값 1, 페이지당 20건) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"google_image_search","arguments":{"keyword":"<keyword>"}}}
```

<a id="google-news-search"></a>

### `google_news_search` — 구글 뉴스 검색

Google News search: return news results (title, publisher, published time, link) for a keyword.

키워드의 구글 뉴스 검색 결과(제목·언론사·게시 시각·링크)를 조회합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `keyword` | `string` | **필수 / required** | 검색어 (1~200자) |
| `page` | `string` | 선택 / optional | 결과 페이지 1~10 (기본값 1) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"google_news_search","arguments":{"keyword":"<keyword>"}}}
```

<a id="google-shopping-search"></a>

### `google_shopping_search` — 구글 쇼핑 검색

Google Shopping search: return product results (title, price, shop, rating, link) for a keyword.

키워드의 구글 쇼핑 검색 결과(상품명·가격·판매처·평점·링크)를 조회합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `keyword` | `string` | **필수 / required** | 검색어 (1~200자) |
| `page` | `string` | 선택 / optional | 결과 페이지 1~10 (기본값 1) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"google_shopping_search","arguments":{"keyword":"<keyword>"}}}
```

<a id="google-maps-search"></a>

### `google_maps_search` — 구글 지도 장소 검색

Google Maps place search: return up to 20 places (name, address, phone, rating, reviews, hours, coordinates) for a keyword.

키워드의 구글 지도 장소(상호·주소·전화·평점·리뷰 수·영업시간·좌표)를 최대 20곳 조회합니다. 처리에 보통 30~60초가 걸립니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `keyword` | `string` | **필수 / required** | 장소 검색어 (예: 강남역 카페, 1~200자) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"google_maps_search","arguments":{"keyword":"<keyword>"}}}
```

<a id="google-rank-check"></a>

### `google_rank_check` — 구글 검색 순위 확인

Google rank check: find where a domain ranks (1-100) in Google results for a keyword.

키워드로 구글을 검색했을 때 지정한 도메인이 1~100위 중 몇 위에 노출되는지 확인합니다. 순위를 정하는 데 필요한 구간을 모두 확인하지 못하면 결과 없이 실패로 끝나며 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `keyword` | `string` | **필수 / required** | 검색어 (1~200자) |
| `domain` | `string` | **필수 / required** | 순위를 확인할 도메인 (예: apick.app). 하위 도메인도 함께 찾습니다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"google_rank_check","arguments":{"keyword":"<keyword>","domain":"<domain>"}}}
```

<a id="google-lens-search"></a>

### `google_lens_search` — 구글 렌즈 검색(이미지로 검색)

Reverse image search: upload an image and get visually matching web pages and labels.

이미지 파일을 업로드해 해당 이미지와 관련된 웹 페이지(링크·이미지·텍스트)와 라벨을 조회합니다. 이미지 형식 파일만 허용됩니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, image/webp, image/gif, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"google_lens_search","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="crawl-youtube"></a>

### `crawl_youtube` — 유튜브 계정 정보 조회

Collect a YouTube channel profile and its latest uploaded videos.

유튜브 계정(채널) 정보와 최근 게시한 동영상 정보를 조회해 반환합니다.

채널 정보(이름·핸들·구독자 수·설명·인증 여부)와 최근 업로드 영상 최대 60개(제목·주소·조회수·길이·썸네일)를 `user.posts` 로 돌려줍니다. / Returns the channel profile and up to 60 latest uploads in `user.posts`.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `user_id` | `string` | **필수 / required** | 조회할 유튜브 채널 아이디(예: CNN)·핸들(@CNN)·채널 ID(UC…) 또는 채널 URL |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"crawl_youtube","arguments":{"user_id":"<user_id>"}}}
```

<a id="youtube-metadata"></a>

### `youtube_metadata` — 유튜브 영상 정보 조회

Look up metadata of a public YouTube video: title, channel, duration, views, likes, upload date, description, tags, chapters and thumbnails. 20 points per call.

유튜브 공개 영상의 제목·채널·길이·조회수·좋아요·업로드일·설명·태그·챕터·썸네일 목록을 조회합니다. 호출당 20포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 유튜브 영상 URL 또는 11자리 영상 ID (watch·youtu.be·shorts 주소 지원) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_metadata","arguments":{"url":"<url>"}}}
```

---

<a id="youtube-thumbnail"></a>

### `youtube_thumbnail` — 유튜브 썸네일 다운로드

Download the largest thumbnail of a public YouTube video as a JPG image. 20 points per call.

유튜브 공개 영상의 가장 큰 썸네일을 JPG 이미지로 내려받습니다. 호출당 20포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 유튜브 영상 URL 또는 11자리 영상 ID (watch·youtu.be·shorts 주소 지원) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_thumbnail","arguments":{"url":"<url>"}}}
```

---

<a id="youtube-subtitle-list"></a>

### `youtube_subtitle_list` — 유튜브 자막 목록 조회

List the manual and auto-generated subtitle languages available for a public YouTube video. 20 points per call.

유튜브 공개 영상의 수동 자막과 자동 생성 자막 언어 목록을 조회합니다. 자동 번역 자막은 `translated: true`로 표시됩니다. 호출당 20포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 유튜브 영상 URL 또는 11자리 영상 ID (watch·youtu.be·shorts 주소 지원) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_subtitle_list","arguments":{"url":"<url>"}}}
```

---

<a id="youtube-subtitle"></a>

### `youtube_subtitle` — 유튜브 자막 다운로드

Download the subtitles of a public YouTube video in one language as VTT, SRT or plain text. Check available languages with `youtube_subtitle_list` first. 30 points per call.

유튜브 공개 영상의 자막을 언어별로 VTT·SRT·텍스트 파일로 내려받습니다. 제공 언어는 `youtube_subtitle_list`로 먼저 확인하고, 영상 원어 자막 사용을 권장합니다. 호출당 30포인트.

> 자동 번역 자막(목록의 `translated: true`)은 유튜브 제한으로 받지 못할 수 있습니다. 이때는 원어 자막을 쓰라는 안내와 함께 실패로 응답하며 과금되지 않습니다. / Auto-translated captions (`translated: true`) may be refused by YouTube; the call then fails with guidance to use an original-language track and is not charged.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 유튜브 영상 URL 또는 11자리 영상 ID (watch·youtu.be·shorts 주소 지원) |
| `lang` | `string` | **필수 / required** | 자막 언어 코드 (예: ko, en, en-US, en-orig). 자막 목록 조회 결과의 lang 값 |
| `format` | `string` | 선택 / optional | `vtt`(기본)·`srt`·`txt`. `txt`는 시간 정보를 뺀 본문만 반환 |
| `type` | `string` | 선택 / optional | `any`(기본: 수동 자막 우선)·`manual`·`auto` |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_subtitle","arguments":{"url":"<url>","lang":"en","format":"srt"}}}
```

---

<a id="youtube-search"></a>

### `youtube_search` — 유튜브 검색

Search YouTube by keyword and list videos, shorts, channels or playlists with title, channel, duration, views and thumbnail. Supports sort (relevance, date, views, rating) and filters (upload date, type, duration). 20 points per call.

키워드로 유튜브 영상·쇼츠·채널·재생목록을 검색합니다. 정렬(관련도·업로드일·조회수·평점)과 업로드 시기·종류·길이 조건을 지정할 수 있습니다. 호출당 20포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `query` | `string` | **필수 / required** | 검색어 (1~200자) |
| `count` | `integer` | 선택 / optional | 결과 수 1~50 (기본 10) |
| `sort` | `string` | 선택 / optional | `relevance`(기본)·`date`·`views`·`rating` |
| `type` | `string` | 선택 / optional | `any`(기본)·`video`·`channel`·`playlist`·`movie` |
| `upload_date` | `string` | 선택 / optional | `any`(기본)·`hour`·`today`·`week`·`month`·`year` |
| `duration` | `string` | 선택 / optional | `any`(기본)·`short`(4분 미만)·`medium`(4~20분)·`long`(20분 초과) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_search","arguments":{"query":"파이썬 기초 강좌","count":5,"type":"video"}}}
```

---

<a id="youtube-channel"></a>

### `youtube_channel` — 유튜브 채널 조회

Look up a YouTube channel (name, handle, subscribers, description) and list items of its videos, shorts, live or playlists tab. 20 points per call.

유튜브 채널의 이름·핸들·구독자 수·소개와 영상·쇼츠·라이브·재생목록 탭의 목록을 조회합니다. 호출당 20포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `channel` | `string` | **필수 / required** | 채널 URL, 핸들(@이름) 또는 채널 ID(UC…) |
| `tab` | `string` | 선택 / optional | `videos`(기본)·`shorts`·`streams`·`playlists` |
| `count` | `integer` | 선택 / optional | 가져올 항목 수 1~100 (기본 30) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_channel","arguments":{"channel":"@jocoding","tab":"videos","count":10}}}
```

---

<a id="youtube-playlist"></a>

### `youtube_playlist` — 유튜브 재생목록 조회

Look up a public YouTube playlist: title, channel, video count and the list of videos in it. 20 points per call.

유튜브 공개 재생목록의 제목·채널·영상 수와 수록 영상 목록을 조회합니다. 호출당 20포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 재생목록 URL(list= 포함) 또는 재생목록 ID(PL…) |
| `count` | `integer` | 선택 / optional | 가져올 영상 수 1~200 (기본 50) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_playlist","arguments":{"url":"https://www.youtube.com/playlist?list=<playlist_id>","count":50}}}
```

---

<a id="youtube-hashtag"></a>

### `youtube_hashtag` — 유튜브 해시태그 영상 조회

List videos on a YouTube hashtag page. 20 points per call.

유튜브 해시태그 페이지에 올라온 영상 목록을 조회합니다. 호출당 20포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `hashtag` | `string` | **필수 / required** | 해시태그 (# 생략 가능, 예: kpop) |
| `count` | `integer` | 선택 / optional | 가져올 영상 수 1~100 (기본 30) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_hashtag","arguments":{"hashtag":"kpop","count":20}}}
```

---

<a id="youtube-comments"></a>

### `youtube_comments` — 유튜브 댓글 조회

List comments of a public YouTube video sorted by top or newest, with author, text, likes, pinned/hearted flags and optional replies. 30 points per call.

유튜브 공개 영상의 댓글을 인기순 또는 최신순으로 조회합니다. 작성자·내용·좋아요·고정·하트 여부와 답글을 함께 받을 수 있습니다. 호출당 30포인트.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 유튜브 영상 URL 또는 11자리 영상 ID (watch·youtu.be·shorts 주소 지원) |
| `count` | `integer` | 선택 / optional | 가져올 댓글 수 1~200 (기본 20, 답글 포함) |
| `sort` | `string` | 선택 / optional | `top`(기본, 인기순)·`new`(최신순) |
| `replies` | `boolean` | 선택 / optional | `true`면 댓글마다 답글을 최대 5개까지 함께 가져옵니다 (기본 `false`) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"youtube_comments","arguments":{"url":"<url>","count":20,"sort":"top"}}}
```

---

<a id="instagram-profile"></a>

### `instagram_profile` — 인스타그램 프로필 조회

Instagram public profile: followers, following, posts count, bio, verification and the 12 latest posts.

인스타그램 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 12개를 조회합니다. 처리에 보통 40~60초가 걸립니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `username` | `string` | 선택 / optional | 인스타그램 사용자명 (username 또는 url 중 하나 필수) |
| `url` | `string` | 선택 / optional | 인스타그램 프로필 주소 (예: https://www.instagram.com/natgeo/) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"instagram_profile","arguments":{"username":"<username>"}}}
```

<a id="instagram-post"></a>

### `instagram_post` — 인스타그램 게시물·릴스 조회

Instagram post or reel by URL: likes, comments count, views, caption, hashtags and media URLs.

인스타그램 게시물·릴스 주소로 좋아요·댓글 수·조회수·캡션·해시태그·미디어 주소를 조회합니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 인스타그램 게시물·릴스 주소 (예: https://www.instagram.com/p/코드/ 또는 /reel/코드/) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"instagram_post","arguments":{"url":"<url>"}}}
```

<a id="amazon-product"></a>

### `amazon_product` — 아마존 상품 정보 조회

Amazon product by URL or ASIN: title, price, rating, reviews count, availability, seller, features and images. 20 points per call; failed calls are free.

아마존 상품 주소 또는 ASIN 으로 상품명·가격·평점·리뷰 수·재고·판매자·특징·이미지를 조회합니다. 호출당 20P, 실패하면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | 선택 / optional | 아마존 상품 주소 (/dp/ASIN 형식, url 또는 asin 중 하나 필수) |
| `asin` | `string` | 선택 / optional | ASIN 10자리 (미국 아마존 기준) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"amazon_product","arguments":{"asin":"B0BDHWDR12"}}}
```

<a id="coupang-product"></a>

### `coupang_product` — 쿠팡 상품 정보 조회

Coupang product by URL or product id: title, prices, discount, rating, reviews, stock, seller, options, categories and images. 30 points per call; failed calls are free. Sold-out items are returned and billed (is_in_stock false, price may be empty).

쿠팡 상품 주소 또는 상품번호로 상품명·정가·판매가·할인율·평점·리뷰 수·재고·판매자·옵션·카테고리·이미지를 조회합니다. 호출당 30P, 실패하면 과금되지 않습니다. 보통 15~30초, 최대 40초 걸립니다. 품절 상품도 정상 응답이며 과금됩니다(is_in_stock false, 판매가 빈 값 가능).

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | 선택 / optional | 쿠팡 상품 주소 (/vp/products/ 형식, url 또는 product_id 중 하나 필수) |
| `product_id` | `string` | 선택 / optional | 쿠팡 상품번호 (숫자) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"coupang_product","arguments":{"product_id":"8314992021"}}}
```

<a id="x-profile"></a>

### `x_profile` — X 프로필 조회

X (Twitter) public profile: followers, following, posts count, bio, verification and recent posts with engagement. 20 points per call.

X 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 반응 지표를 조회합니다. 호출당 20P.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `username` | `string` | 선택 / optional | X 사용자명 (@ 없이도 가능, username 또는 url 중 하나 필수) |
| `url` | `string` | 선택 / optional | X 프로필 주소 (예: https://x.com/NASA) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"x_profile","arguments":{"username":"NASA"}}}
```

<a id="x-post"></a>

### `x_post` — X 게시물 조회

X (Twitter) post by URL: text, time, likes, reposts, replies, views, hashtags and media URLs. 10 points per call.

X 게시물 주소로 본문·작성 시각·좋아요·리포스트·답글·조회수·해시태그·미디어 주소를 조회합니다. 호출당 10P.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | X 게시물 주소 (예: https://x.com/NASA/status/1234567890) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"x_post","arguments":{"url":"https://x.com/NASA/status/<id>"}}}
```

<a id="linkedin-company"></a>

### `linkedin_company` — 링크드인 회사 조회

LinkedIn company page by URL: name, about, website, industries, company size, founded year, followers, headquarters and specialties. 30 points per call; failed calls are free.

링크드인 회사 주소로 회사명·소개·홈페이지·업종·규모·설립 연도·팔로워·본사·특기를 조회합니다. 호출당 30P, 실패하면 과금되지 않습니다. 보통 5~15초 걸립니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 링크드인 회사 주소 (예: `https://www.linkedin.com/company/{아이디}`) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"linkedin_company","arguments":{"url":"https://www.linkedin.com/company/microsoft"}}}
```

<a id="linkedin-job"></a>

### `linkedin_job` — 링크드인 채용공고 조회

LinkedIn job posting by URL: title, company, location, employment type, seniority, industries, summary, description, posted date and applicants. 30 points per call; failed calls are free.

링크드인 채용공고 주소로 직무·회사·근무지·고용형태·경력수준·산업·요약·공고 본문·게시일·지원자 수를 조회합니다. 호출당 30P, 실패하면 과금되지 않습니다. 보통 5~15초 걸립니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 링크드인 채용공고 주소 (예: `https://www.linkedin.com/jobs/view/{번호}`) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"linkedin_job","arguments":{"url":"https://www.linkedin.com/jobs/view/4445916652"}}}
```

<a id="url-to-markdown"></a>

### `url_to_markdown` — URL을 Markdown·JSON으로 변환

Return the main content of a web page as clean Markdown and structured JSON (headings, links, images, plain text).

임의의 웹페이지에서 메뉴·광고·각주를 걷어 낸 본문을 Markdown 또는 JSON 으로 정리합니다. 문서 정리·요약 입력 만들기에 사용합니다. 호출당 15P, 실패하면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 변환할 페이지 주소 (http·https) |
| `format` | `string` | 선택 / optional | `markdown` · `json` · `both` (기본 `both`) |
| `max_chars` | `integer` | 선택 / optional | 본문 최대 글자 수 (기본 100000) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"url_to_markdown","arguments":{"url":"https://example.com","format":"both"}}}
```

<a id="web-capture-extract"></a>

### `web_capture_extract` — 웹페이지 캡처+텍스트 좌표

Capture a full-page screenshot and return the on-screen text blocks with their x/y/width/height coordinates.

웹페이지 전체 화면 이미지와 화면에 보이는 제목·문단·목록·표의 글자와 위치를 함께 반환합니다. 이미지 위에 글자 위치를 표시하거나 화면 구성을 분석할 때 사용합니다. 호출당 20P, 실패하면 과금되지 않습니다.

> 읽기 전용 / read-only · 외부 데이터 조회 / external lookup · server `web`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `url` | `string` | **필수 / required** | 캡처할 페이지 주소 (http·https) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"web_capture_extract","arguments":{"url":"https://example.com"}}}
```

<a id="convert"></a>

## File Conversion · 파일 변환 · 워터마크

`https://apick.app/mcp/convert` — 63 tools

PDF, DOCX, Excel, speech-to-text, asynchronous TTS jobs, and watermarking.

PDF·DOCX·엑셀 변환, 음성인식(STT), 비동기 TTS, 워터마크.

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`stt`](#stt) | 오디오 텍스트 변환(STT) | `audio_url` |
| [`tts_jobs_create`](#tts-jobs-create) | TTS 작업 접수 | `voice_id`, `text` |
| [`tts_jobs_status`](#tts-jobs-status) | TTS 작업 상태 조회 | `job_id` |
| [`tts_jobs_cancel`](#tts-jobs-cancel) | TTS 대기·생성 중 작업 취소 | `job_id` |
| [`tts_jobs_result`](#tts-jobs-result) | TTS 결과 1회 다운로드 | `job_id` |
| [`tts_jobs_subtitles`](#tts-jobs-subtitles) | TTS ASS 자막 1회 다운로드 | `job_id` |
| [`voice_change`](#voice-change) | 음성 변조 | `type`, `media_url` |
| [`face_blur`](#face-blur) | 얼굴 모자이크 처리 | `image_url` |
| [`pdf_to_docx`](#pdf-to-docx) | PDF 파일 DOCX 변환 | `pdf_url` |
| [`pdf_to_image`](#pdf-to-image) | PDF 파일 이미지 변환 | `pdf_url` |
| [`pdf_merge`](#pdf-merge) | PDF 파일 합치기 | `pdf_url_1`, `pdf_url_2` |
| [`html_to_pdf`](#html-to-pdf) | HTML PDF 변환 | `html` |
| [`docx_to_pdf`](#docx-to-pdf) | DOCX 파일을 PDF 파일로 변환 | `docx_url` |
| [`hwp_to_pdf`](#hwp-to-pdf) | 한글(HWP) 파일을 PDF로 변환 | `file_url` |
| [`file_convert`](#file-convert) | 파일 형식 변환 | `to`, `file_url` |
| [`file_to_markdown`](#file-to-markdown) | 파일을 Markdown으로 변환 | `file_url` |
| [`json_to_excel`](#json-to-excel) | JSON 데이터 EXCEL 파일 변환 | `data_list` |
| [`form_document`](#form-document) | 서식 자동작성(계약서·증명서·신고서 338종) | `form`, `text`, `data`, `format` |
| [`form_list`](#form-list) | 서식 목록(무료) | `category`, `keyword` |
| [`form_fields`](#form-fields) | 서식 필드 정의(무료) | `form` |
| [`form_preview`](#form-preview) | 서식 인식 미리보기(무료) | `form`, `text`, `data` |
| [`form_bundle`](#form-bundle) | 서식 묶음 ZIP(최대 10건) | `forms` |
| [`form_ai_fill`](#form-ai-fill) | 서식 AI 채우기(상황 설명 → 항목 값) | `form`, `text` |
| [`base64_to_image`](#base64-to-image) | base64 이미지 변환 | `base64` |
| [`set_watermark`](#set-watermark) | 비가시성 워터마크 삽입 | `code`, `image_url` |
| [`get_watermark`](#get-watermark) | 비가시성 워터마크 조회 | `image_url` |
| [`draw_watermark_pdf`](#draw-watermark-pdf) | PDF 워터마크 삽입 | `wm`, `pdf_url` |
| [`draw_watermark_image`](#draw-watermark-image) | Image 워터마크 삽입 | `wm`, `image_url` |
| [`remove_watermark_image`](#remove-watermark-image) | 이미지 워터마크 제거 | `rights_confirmed`, `image_url` |
| [`remove_watermark_pdf`](#remove-watermark-pdf) | PDF 워터마크 제거 | `rights_confirmed`, `pdf_url` |
| [`remove_watermark_video`](#remove-watermark-video) | 동영상 워터마크 제거 | `rights_confirmed`, `regions`, `video_url` |
| `tts_gemini_create` | Gemini TTS 작업 접수 | — |
| `tts_gemini_voices` | Gemini TTS 목소리 목록 | — |
| `tts_openai_create` | ChatGPT TTS 작업 접수 | — |
| `tts_openai_voices` | ChatGPT TTS 목소리 목록 | — |
| `tts_options` | TTS 표현·화자 옵션 | — |
| `tts_quote` | TTS 예상 요금 | — |
| `document_create` | 문서 만들기 | `request_id` |
| `document_list` | 내 문서 목록 | — |
| `document_get` | 내 문서 열기 | `document_id` |
| `document_update` | 문서 수정 | `document_id`, `version`, `request_id` |
| `document_delete` | 문서 삭제 | `document_id` |
| `document_ai_write` | AI 문서 작성 | `text`, `request_id` |
| `document_quote` | 문서 다운로드 견적 | `document_id`, `version` |
| `document_download` | 문서 DOCX 다운로드 | `document_id`, `version`, `content_hash`, `request_id` |
| `document_quota` | 문서 AI 이용 기준 | — |
| `document_template` | 서식·판본 불러오기 | `form` |
| `document_templates` | 핵심 문서 작성 기준 | — |
| `document_assist` | 문서 작성 보조 | `text`, `request_id` |
| `document_review` | 문서 검토 | `document`, `request_id` |
| `document_attachment_list` | 문서 첨부 목록 | `document_id` |
| `document_attachment_add` | 문서 첨부 추가 | `document_id`, `name`, `base64`, `request_id` |
| `document_attachment_remove` | 문서 첨부 삭제 | `document_id`, `attachment_id` |
| `document_download_bundle` | 문서·첨부 ZIP 다운로드 | `document_id`, `version`, `content_hash`, `request_id` |
| `document_download_pdf` | 문서 PDF 다운로드 | `document_id`, `version`, `content_hash`, `request_id` |
| `document_workflow_quote` | 문서 작성 단계 견적 | — |
| `document_workflow_start` | 대화 문서 작성 시작 | `max_points`, `request_id` |
| `document_workflow_get` | 문서 작성 상태 | `job_id` |
| `document_workflow_answer` | 문서 작성 추가 답변 | `job_id`, `text`, `max_points`, `request_id` |
| `document_workflow_apply` | 문서 초안 저장 | `job_id`, `request_id` |
| `document_workflow_cancel` | 문서 작성 취소 | `job_id` |
| `document_verify` | 문서 자료·규칙 검증 | `document_id`, `version` |
| `document_finalize` | 문서 완성본 확정 | `document_id`, `version`, `verification_hash` |

<a id="stt"></a>

### `stt` — 오디오 텍스트 변환(STT)

Convert a speech audio file to text (STT).

음성 파일을 텍스트로 변환합니다. MP3, WAV, M4A, AAC, OGG, FLAC, WEBM 등 일반적인 오디오 포맷을 지원하며, 변환된 텍스트를 JSON으로 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `language` | `string` | 선택 / optional | 추출 언어 코드 (예: ko, en, ja). 기본값 ko |
| `artifact_filter` | `string` | 선택 / optional | 무음·잡음 구간에서 생긴 비음성 문구 처리: `flag`=구간에 `suspect` 표시, `remove`=제거 후 `text` 재구성. 생략 시 기존과 동일. `flag`, `remove` |
| `audio_url` | `string` (file) | **필수 / required** | https URL, audio/mpeg, audio/mp3, audio/wav, audio/x-wav, audio/mp4, audio/aac, audio/ogg, audio/flac, audio/webm, 최대 200MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"stt","arguments":{"audio_url":"https://example.com/file"}}}
```

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"stt","arguments":{"audio_url":"https://example.com/file","language":"ko","artifact_filter":"flag"}}}
```

**Non-speech phrases / 비음성 문구 처리 (`artifact_filter`)**

Silence, music or background noise can produce phrases nobody actually said (for example sign-off greetings, subscribe requests, caption credits, repeated lines or sound-effect labels). `artifact_filter` finds these segments and either marks or removes them. Context around each segment is considered, so a speaker who really greets or asks to subscribe is kept. `remove` drops only clear cases; `flag` marks suspected segments a little more broadly. No extra charge.

무음·음악·잡음 구간에서 실제로 말하지 않은 문구(예: 시청 인사, 구독 요청, 자막 제작 안내, 같은 말의 반복, 효과음 표기)가 결과에 섞이는 경우를 찾아 표시하거나 제거합니다. 앞뒤 문맥을 함께 보므로 화자가 실제로 인사하거나 구독을 요청한 구간은 유지됩니다. `remove`는 비음성으로 판단이 확실한 구간만 제거하고, `flag`는 의심 구간을 조금 더 넓게 표시합니다. 추가 요금은 없습니다.

Response additions when `artifact_filter` is sent / `artifact_filter` 요청 시 추가되는 응답 필드:

| Field | Type | Description 설명 |
| --- | --- | --- |
| `segments[].suspect` | `boolean` | 비음성 문구로 추정되는 구간 여부. `flag` 요청 시에만 포함 / suspected non-speech segment, `flag` only |
| `artifact_filter.mode` | `string` | `flag` 또는 `remove` / the requested mode |
| `artifact_filter.applied` | `boolean` | 처리 적용 여부. `false`면 처리 없이 원래 결과를 그대로 반환 / `false` means the original result is returned unchanged |
| `artifact_filter.suspect_count` | `integer` | 표시된 구간 수 (`flag`) / number of flagged segments |
| `artifact_filter.removed` | `integer` | 제거된 구간 수 (`remove`). 남은 구간의 `id`는 그대로이며 `text`는 남은 구간으로 다시 구성 / removed segments; remaining segment ids are kept and `text` is rebuilt from them |

<a id="tts-jobs-create"></a>

### `tts_jobs_create` — Gemini 기본 접수

`text` 또는 `utterances`를 전달합니다. `voice_id`는 선택이며 기본 Kore입니다. 정규화 기본 사용·추가 과금, 최대 2,000자(정규화 없이 8,000자)입니다. 같은 입력과 `idempotency_key`로 중복 접수를 방지합니다. `style` 및 공통 표현·화자 옵션을 받습니다.

Default Gemini submission accepts text or utterances and an optional voice ID. See the Gemini·ChatGPT TTS section for shared options, pricing and downloads.

### `tts_jobs_status` — TTS 작업 상태 조회

작업의 `waiting`, `processing`, `completed`, `cancelled`, `failed` 공개 상태와 결과 준비 여부를 조회합니다. 추가 과금은 없습니다.

> 읽기 전용 / read-only · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 작업 접수에서 받은 32자리 ID |

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"tts_jobs_status","arguments":{"job_id":"<job_id>"}}}
```

<a id="tts-jobs-cancel"></a>

### `tts_jobs_cancel` — TTS 대기·생성 중 작업 취소

`waiting` 또는 `processing` 상태에서 취소를 요청할 수 있습니다. 이미 수행한 유료 처리분만 정산하고 미사용 예약금은 해제합니다. / Already performed paid work is settled; unused reservations are released.

> **부작용 있음 / has side effects** · 수행분 정산 / settles performed work · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 취소할 32자리 ID |

```json
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"tts_jobs_cancel","arguments":{"job_id":"<job_id>"}}}
```

<a id="tts-jobs-result"></a>

### `tts_jobs_result` — TTS 결과 1회 다운로드

완료된 MP3(`audio/mpeg`) 결과를 base64로 반환합니다. 완료된 다운로드는 파일별 1회이며 완료 후 재다운로드할 수 없습니다. 전송 중단은 24시간 안에 복구할 수 있습니다. 결과를 받을 준비가 된 클라이언트에서 한 번만 호출하세요.

> **파괴적 부작용 / destructive side effect** · 재실행 불가 / not idempotent · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | `completed` 상태인 32자리 ID |

```json
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"tts_jobs_result","arguments":{"job_id":"<job_id>"}}}
```

<a id="tts-jobs-subtitles"></a>

### `tts_jobs_subtitles` — TTS ASS 자막 1회 다운로드

완료된 ASS 타이밍 자막(`text/x-ass`)을 base64로 반환합니다. MP3와 별도의 1회용 원본이므로 MP3를 먼저 다운로드해도 자막을 한 번 받을 수 있습니다. 완료된 자막 다운로드는 1회이며 완료 후 재다운로드할 수 없습니다. 전송 중단은 24시간 안에 복구할 수 있습니다.

자막은 보낸 원문 표기로 제공됩니다. / Subtitles keep the text as you sent it.

> **파괴적 부작용 / destructive side effect** · 재실행 불가 / not idempotent · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | `completed` 상태인 32자리 ID |

```json
{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"tts_jobs_subtitles","arguments":{"job_id":"<job_id>"}}}
```

### `tts_gemini_create` — Gemini 음성 제작 / Gemini speech

`voice_id`, `style`, `text` 또는 `utterances`, `normalize_text`(기본 true), `idempotency_key`를 받습니다. 정규화 사용 시 합계 2,000자, 끄면 8,000자입니다. / Accepts a voice, style, text or utterances; normalization defaults on. Limits are 2,000 characters with normalization and 8,000 without it.

> 부작용 있음 / has side effects · 최대 요금 예약 후 실제 정산 / reserves then settles usage · server `convert`

### `tts_gemini_voices` — 모든 공개 목소리 / All public voices

기본·확장 라이브러리 목소리와 공식 성별·음색, 연령 검증 여부를 반환합니다. / Lists all basic and extended voices with official gender/tone and age verification status.

> 읽기 전용 / read-only · server `convert`

### `tts_openai_create` — ChatGPT 음성 제작 / ChatGPT speech

`voice_id`, `style`, `text` 또는 `utterances`, `normalize_text`(기본 true), `idempotency_key`를 받습니다. 목소리는 `alloy`, `ash`, `ballad`, `coral`, `echo`, `fable`, `onyx`, `nova`, `sage`, `shimmer`, `verse` 중 하나이며 기본값은 `alloy`입니다. / Accepts a voice, style, text or utterances; normalization defaults on. Voices are alloy, ash, ballad, coral, echo, fable, onyx, nova, sage, shimmer and verse, with alloy as the default.

> 부작용 있음 / has side effects · 최대 요금 예약 후 실제 정산 / reserves then settles usage · server `convert`

### `tts_openai_voices` — ChatGPT 목소리 목록 / ChatGPT voices

ChatGPT TTS 목소리와 음색 특성을 반환합니다. / Lists the ChatGPT TTS voices and their tone.

> 읽기 전용 / read-only · server `convert`

### `tts_options` — 표현 옵션 조회 / Expression options

무료 GET 조회이며 입력은 없습니다. Gemini·ChatGPT의 표현 옵션과 화자 수 제한을 반환합니다. No input; returns supported expression options and speaker limits.

### `tts_quote` — 예상 요금 / Price estimate

제작 입력과 `engine: apick | gemini`를 받아 합성·정규화 예상 금액과 최대 예약금을 반환합니다. 실제 호출은 하지 않습니다. / Accepts synthesis input plus the engine and returns estimates and the maximum reservation without generating audio.

> 읽기 전용 / read-only · server `convert`

## Gemini·ChatGPT TTS

`tts_jobs_create`와 `tts_gemini_create`는 Gemini(기본 Kore), `tts_openai_create`는 ChatGPT(기본 alloy)를 사용합니다. `tts_gemini_voices`, `tts_openai_voices`, `tts_options`, `tts_quote`로 목소리·옵션·요금을 조회합니다. 합성 요금은 실제 사용량 기준이며, 작업당 기본요금 5P를 최소액으로 받습니다.

Use `tts_jobs_create` or `tts_gemini_create` for Gemini (default Kore), and `tts_openai_create` for ChatGPT (default alloy). Query voices, options and estimates with the corresponding tools. Synthesis is billed by actual usage with a 5-point base fee per job. Legacy APICK voices and automatic fallback have retired.

`style`, `emotion`, `tone`, `accent`, `pace`(0.5–2), `pitch`(-12–12), `volume_gain_db`(-12–12)는 최상위·화자·발화에 지정할 수 있습니다. `speakers`는 화자 이름별 설정이고 `multi_speaker: true`는 Gemini 최대 2명, ChatGPT 최대 8명입니다. 엔진에 따라 표현 효과가 달라지며 정확한 속도 배율·반음·dB 적용을 보장하지 않습니다. 특히 ChatGPT는 수치의 방향을 낭독 지시로 전달합니다.

Style, emotion, tone, accent, pace, pitch and volume options can be set per request, speaker or utterance. Gemini supports up to two native speakers; ChatGPT supports up to eight speakers across utterances. Numeric acoustic adjustments are not guaranteed: ChatGPT receives directional instructions rather than precise rate, semitone or decibel controls.

정규화는 기본 켜짐이며 추가 스킬 요금이 합산됩니다. `normalize_text: false`(SDK 문자열 호출은 `normalizeText: false`)로 끌 수 있습니다. 정규화 입력은 발화 사이 줄바꿈을 포함해 최대 2,000자, 정규화 없이 최대 8,000자입니다. 견적은 `tts_quote`, 현재 목소리는 엔진별 목록, 옵션은 `tts_options`로 조회합니다.

Normalization is enabled by default and costs extra. Disable it with `normalize_text: false` (`normalizeText: false` for the string SDK helper). Input limits are 2,000 characters including utterance separators with normalization, or 8,000 without it. Query a quote, engine-specific voices and supported options before submitting.

실제 사용량에 정규화 요금을 더해 정산합니다. 엔진별 요금이 다르며, 예상 금액은 `tts_quote`로 미리 확인할 수 있습니다.

AI usage is charged by actual usage, plus normalization. Rates differ by engine; check the estimate with `tts_quote` first.

두 엔진은 같은 작업 조회·취소·MP3·원문 ASS 계약을 사용합니다. `billing`의 예약·해제·확정·환불을 확인하세요. MP3는 24kHz 모노 48kbps, 결과는 완료 후 24시간 보관합니다. MP3와 ASS는 각각 완료된 다운로드 1회만 허용하며 전송 중단은 재시도할 수 있습니다. 접수 응답 유실 시 같은 입력과 멱등 키를 재사용하세요. 서버 최종 실패는 정규화까지 환불하며, 연결 종료는 작업 취소가 아닙니다. 취소 시 이미 수행된 작업분을 정산합니다.

Both engines share job status, cancellation, MP3 and original-text ASS downloads. Check reserved, released, captured and refunded amounts in `billing`. MP3 is 24 kHz mono at 48 kbps. Files are kept for 24 hours; each permits one completed download, and interrupted transfers can be retried. Reuse the same input and idempotency key after a lost response. Final server/provider failures refund synthesis and normalization; disconnecting does not cancel work. Explicit cancellation settles work already performed.

### `voice_change` — 음성 변조

Modulate the voice in a video or audio file to a lower or higher pitch.

동영상 또는 오디오 파일의 음성을 저음 또는 고음으로 변조합니다. MP3, WAV 등 오디오와 MP4, MOV 등 동영상 포맷을 지원하며, 변조된 파일을 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `type` | `string` | **필수 / required** | 변조음 타입 (1: 저음, 2: 고음) |
| `media_url` | `string` (file) | **필수 / required** | https URL, audio/mpeg, audio/mp3, audio/wav, audio/x-wav, audio/mp4, audio/aac, audio/ogg, video/mp4, video/quicktime, video/x-msvideo, video/x-matroska, video/webm, 최대 200MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"voice_change","arguments":{"type":"<type>","media_url":"https://example.com/file"}}}
```

<a id="face-blur"></a>

### `face_blur` — 얼굴 모자이크 처리

Detect faces in an image and blur (mosaic) them.

이미지 파일에서 얼굴을 인식해 해당 영역을 모자이크 처리한 이미지(JPEG)를 반환합니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `threshold` | `number` | 선택 / optional | 얼굴 추출 민감도 (0 ~ 0.9, 기본값 0.5, 작을수록 민감하게 추출) |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, image/webp, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"face_blur","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="pdf-to-docx"></a>

### `pdf_to_docx` — PDF 파일 DOCX 변환

Convert a PDF file to a DOCX (Word) file.

PDF 파일을 DOCX 파일로 변환해 반환합니다. PDF 형식의 파일만 허용됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pdf_url` | `string` (file) | **필수 / required** | https URL, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pdf_to_docx","arguments":{"pdf_url":"https://example.com/file"}}}
```

<a id="pdf-to-image"></a>

### `pdf_to_image` — PDF 파일 이미지 변환

Convert each page of a PDF file to PNG images, returned as a ZIP archive.

PDF 파일의 각 페이지를 PNG 이미지로 변환하고 ZIP 파일로 묶어 반환합니다. PDF 형식의 파일만 허용됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pdf_url` | `string` (file) | **필수 / required** | https URL, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pdf_to_image","arguments":{"pdf_url":"https://example.com/file"}}}
```

<a id="pdf-merge"></a>

### `pdf_merge` — PDF 파일 합치기

Merge two PDF files into one.

두 개의 PDF 파일을 순서대로 하나의 PDF 파일로 합쳐 반환합니다. PDF 형식의 파일만 허용됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `pdf_url_1` | `string` (file) | **필수 / required** | https URL, application/pdf, 최대 25MB |
| `pdf_url_2` | `string` (file) | **필수 / required** | https URL, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pdf_merge","arguments":{"pdf_url_1":"https://example.com/file","pdf_url_2":"https://example.com/file"}}}
```

<a id="html-to-pdf"></a>

### `html_to_pdf` — HTML PDF 변환

Render HTML code into a PDF file.

HTML 코드를 렌더링해 PDF 파일로 변환합니다. HTML 문자열을 입력하면 변환된 PDF 파일을 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `html` | `string` | **필수 / required** | 변환할 HTML 코드 |
| `pagination` | `integer` | 선택 / optional | 페이지 번호 표시 여부 (0: 없음(기본값), 1: 표시) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"html_to_pdf","arguments":{"html":"<html>"}}}
```

<a id="docx-to-pdf"></a>

### `docx_to_pdf` — DOCX 파일을 PDF 파일로 변환

Convert a DOCX (Word) file to a PDF file.

DOCX 파일을 PDF 파일로 변환해 반환합니다. DOC, XLSX, PPTX, HWP, HWPX 파일도 주소의 확장자가 맞으면 받습니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `docx_url` | `string` (file) | **필수 / required** | https URL, 최대 25MB. DOCX·DOC·XLSX·PPTX·HWP·HWPX |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"docx_to_pdf","arguments":{"docx_url":"https://example.com/file"}}}
```

<a id="hwp-to-pdf"></a>

### `hwp_to_pdf` — 한글(HWP) 파일을 PDF로 변환

REST: `POST /rest/hwp_to_pdf` · 요금: 성공 1회 80P, 실패 0P

Convert a Hangul document (HWP, HWPX) to PDF.

한글 문서를 PDF 파일로 변환해 반환합니다. 실패는 과금하지 않습니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `filename` | `string` | 선택 / optional | 원본 파일 이름. 파일 주소에 확장자가 없을 때 넣습니다. 예: 공문.hwp |
| `file_url` | `string` (file) | **필수 / required** | https URL, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"hwp_to_pdf","arguments":{"file_url":"https://example.com/file.hwp"}}}
```

<a id="file-convert"></a>

### `file_convert` — 파일 형식 변환

REST: `POST /rest/file_convert` · 요금: 성공 1회 80P, 실패 0P

Convert a file to another format.

한글(HWP·HWPX), 워드, 엑셀, PPT, PDF, 이메일(EML·MSG), 전자책, 이미지(HEIC·PSD·SVG 등), 자막, 지도 데이터, 도면, 글꼴, 3D 파일을 to 에 적은 형식으로 바꿉니다. 결과가 여러 개면 ZIP 으로 돌려줍니다. PDF 를 DOCX·이미지로 바꿀 때는 pdf_to_docx·pdf_to_image 를 씁니다. 실패는 과금하지 않습니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `to` | `string` | **필수 / required** | 바꿀 형식의 확장자. 예: pdf, docx, hwpx, xlsx, csv, md, jpg, png |
| `filename` | `string` | 선택 / optional | 원본 파일 이름. 파일 주소에 확장자가 없을 때 넣습니다. 예: 계약서.hwp |
| `file_url` | `string` (file) | **필수 / required** | https URL, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"file_convert","arguments":{"to":"pdf","file_url":"https://example.com/file.hwp"}}}
```

<a id="file-to-markdown"></a>

### `file_to_markdown` — 파일을 Markdown으로 변환

REST: `POST /rest/file_to_markdown` · 요금: 성공 1회 40P, 실패 0P

Convert a document file to Markdown text.

한글·워드·엑셀·PPT·PDF·이메일·전자책 파일의 글과 표를 Markdown 으로 돌려줍니다. 스캔 문서는 OCR 상품을 씁니다. 실패는 과금하지 않습니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `filename` | `string` | 선택 / optional | 원본 파일 이름. 파일 주소에 확장자가 없을 때 넣습니다. 예: 보고서.hwpx |
| `file_url` | `string` (file) | **필수 / required** | https URL, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"file_to_markdown","arguments":{"file_url":"https://example.com/file.hwpx"}}}
```

<a id="json-to-excel"></a>

### `json_to_excel` — JSON 데이터 EXCEL 파일 변환

Convert JSON data into an Excel (XLSX) file.

JSON 데이터를 EXCEL(XLSX) 파일로 변환해 반환합니다. data_list 는 객체 배열([{"컬럼":"값", ...}, ...]) 또는 2차원 배열([[...], ...]) 형식을 지원합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `data_list` | `array` | **필수 / required** | 변환할 데이터 목록. 객체 배열 또는 2차원 배열 (2차원 배열은 모든 행의 열 개수가 같아야 함) |
| `sheet_name` | `string` | 선택 / optional | 엑셀 시트 이름 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"json_to_excel","arguments":{"data_list":"<data_list>"}}}
```

<a id="form-document"></a>

### `form_document` — 서식 자동작성

Generate a Korean business form from free-form text or explicit fields and return it as PDF, DOCX, HWPX, RTF, HTML, Markdown, TXT, JSON, or XLSX.

자유 문장 또는 정형 필드로 계약서·증명서·신고서 등 338종 서식을 만들어 파일로 돌려줍니다. `data` 가 `text` 보다 우선하며, 입력하지 않은 항목은 오류가 아니라 빈칸으로 출력됩니다. 서식 키·필드 정의는 `form_list`·`form_fields`(무료)에서 확인합니다. 실제 통용 양식을 확인 중인 준비중 서식(`form_list` 의 `available: false`)은 만들지 않고 `FORM_PREPARING` 오류로 답하며 차감하지 않습니다. 문서(PDF·DOCX·HWPX·RTF) 100P, 값·미리보기 포맷 30P.

Forms still in preparation (`available: false` in `form_list`) are not generated; the call returns `FORM_PREPARING` and nothing is charged.

읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `form` | `string` | **필수 / required** | 서식 키 (예: labor_contract_standard, biz_estimate). 전체 목록은 /rest/form_list(무료) |
| `text` | `string` | 선택 / optional | 자유 문장. 라벨 없이도 전화·주소·금액·날짜를 형식으로 인식합니다 |
| `data` | `object` | 선택 / optional | 정형 필드. 서식별 키는 /rest/form_fields(무료)로 확인하며, 같은 키는 text 보다 우선합니다 |
| `format` | `string` | 선택 / optional | pdf(기본)·docx·hwpx·rtf·html·md·txt·json·xlsx |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"form_document","arguments":{"form":"labor_contract_standard","text":"근로자 성명: 김철수\n임금액: 3백만원","format":"docx"}}}
```

<a id="form-list"></a>

### `form_list` — 서식 목록

List the Korean form documents that `form_document` can generate, with category, purpose, field counts, and availability (`status`, `available`).

`form_document` 로 만들 수 있는 338종 서식의 키·이름·분류·필드 수와 제공 상태(`status`: 서비스·준비중, `available`)를 돌려줍니다. 무료이며 과금되지 않습니다. 문서를 만들기 전에 `available` 이 `true` 인 `form` 키를 고를 때 씁니다. 준비중 서식은 `form_document` 가 `FORM_PREPARING` 으로 거절하고(무과금), `form_bundle` 은 ZIP 의 `_index.txt` 에 실패로 적습니다.

읽기 전용 / read-only · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `category` | `string` | 선택 / optional | 분류 이름 (예: 노무, 부동산, 사업). 생략하면 전체 |
| `keyword` | `string` | 선택 / optional | 서식 이름·키·용도 검색어 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"form_list","arguments":{"category":"노무","keyword":"근로"}}}
```

<a id="form-fields"></a>

### `form_fields` — 서식 필드 정의

Show the input fields of one Korean form document: key, label, type, required, example.

서식 1종의 입력 항목과 필수 여부·형식·예시 값을 돌려줍니다. 무료이며 과금되지 않습니다. `form_document` 의 `data` 에 넣을 키를 확인할 때 씁니다.

읽기 전용 / read-only · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `form` | `string` | **필수 / required** | 서식 키 (예: labor_contract_standard). 전체 목록은 `form_list` |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"form_fields","arguments":{"form":"labor_contract_standard"}}}
```

<a id="form-preview"></a>

### `form_preview` — 서식 인식 미리보기

Preview how a Korean form would be filled from free-form text or explicit fields without generating a file.

자유 문장과 정형 필드를 서식에 맞춰 해석한 결과, 비어 있는 필수 항목, 잘못된 형식을 파일 생성 없이 돌려줍니다. 무료이며 과금되지 않습니다. 값을 고친 뒤 `form_document` 로 문서를 만듭니다.

읽기 전용 / read-only · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `form` | `string` | **필수 / required** | 서식 키 (예: re_lease_housing). 전체 목록은 `form_list` |
| `text` | `string` | 선택 / optional | 자유 문장. 라벨 없이도 전화·주소·금액·날짜를 형식으로 인식합니다 |
| `data` | `object` | 선택 / optional | 정형 필드. 같은 키는 `text` 보다 우선합니다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"form_preview","arguments":{"form":"re_lease_housing","text":"임대인: 홍길동\n보증금: 1억원"}}}
```

<a id="form-bundle"></a>

### `form_bundle` — 서식 묶음 ZIP

Generate up to 10 Korean forms in one call and return a single ZIP.

서식 여러 건을 한 번에 만들어 ZIP 하나로 돌려줍니다. 각 항목은 `form_document` 와 같은 입력(`form`·`text`·`data`·`format`·`signature_image`·`stamp_image`)을 쓰고, 최대 10건입니다. 성공한 건만 합계 과금하며, 실패한 항목의 사유는 ZIP 안 `_index.txt` 에 남습니다. 문서(PDF·DOCX·HWPX·RTF) 100P, 값·미리보기 포맷 30P.

읽기 전용 / read-only · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `forms` | `array` | **필수 / required** | 최대 10건. 각 항목은 `{form, text, data, format, signature_image, stamp_image}` |
| `forms[].form` | `string` | **필수 / required** | 서식 키. 전체 목록은 `form_list`(무료) |
| `forms[].format` | `string` | 선택 / optional | `pdf`·`docx`·`hwpx`·`rtf`·`html`·`md`·`txt`·`json`·`xlsx`, 기본 `pdf` |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"form_bundle","arguments":{"forms":[{"form":"labor_contract_standard","format":"docx","data":{"emp_name":"김철수"}},{"form":"biz_estimate","format":"pdf","text":"사업체명: (주)에이픽"}]}}}
```

<a id="form-ai-fill"></a>

### `form_ai_fill` — 서식 AI 채우기

Read a plain-language description of a situation and fill the fields of one Korean form, returning the values only (no file). Facts that are not in the text stay blank.

상황을 문장으로 적으면 서식 항목에 맞는 값을 골라 돌려줍니다. 경위·사유 같은 서술 항목은 적은 사실만으로 문장을 다듬고, 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 둡니다. `data` 로 준 값은 바꾸지 않습니다. 결과 `values` 를 `form_document` 의 `data` 로 넘기면 문서가 만들어집니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다.

읽기 전용 / read-only · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `form` | `string` | **필수 / required** | 서식 키 (예: hr_written_explanation). 전체 목록은 `form_list`(무료) |
| `text` | `string` | **필수 / required** | 상황 설명, 최대 3,000자 |
| `data` | `object` | 선택 / optional | 이미 아는 값. 그대로 두고 나머지 항목만 채웁니다 |

응답 `values` 는 항목 키별 값, `ai_filled` 는 글에서 채운 항목 키, `missing` 은 아직 비어 있는 필수 항목입니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"form_ai_fill","arguments":{"form":"hr_written_explanation","text":"영업팀 김철수 대리가 11월 2일 거래처에 견적 자료를 잘못 보냈습니다.","data":{"company_name":"(주)에이픽"}}}}
```

<a id="base64-to-image"></a>

### `base64_to_image` — base64 이미지 변환

Decode a base64-encoded image string back into an image file.

base64 로 인코딩된 이미지 문자열을 원본 이미지 파일로 디코딩해 반환합니다. "data:image/타입;base64," 접두어가 붙은 문자열도 허용됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `base64` | `string` | **필수 / required** | 이미지 base64 문자열 (data:image/타입;base64, 접두어 허용) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"base64_to_image","arguments":{"base64":"<base64>"}}}
```

<a id="set-watermark"></a>

### `set_watermark` — 비가시성 워터마크 삽입

Embed an invisible watermark code into an image.

원본 이미지에 보이지 않는 워터마크 코드를 삽입한 PNG 이미지를 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `code` | `integer` | **필수 / required** | 삽입할 워터마크 코드 (1 ~ 21,767,823,359 사이의 숫자) |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, image/webp, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"set_watermark","arguments":{"code":1,"image_url":"https://example.com/file"}}}
```

<a id="get-watermark"></a>

### `get_watermark` — 비가시성 워터마크 조회

Read the invisible watermark code embedded in an image.

이미지에 삽입된 비가시성 워터마크 코드를 조회해 JSON 으로 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, image/webp, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_watermark","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="draw-watermark-pdf"></a>

### `draw_watermark_pdf` — PDF 워터마크 삽입

Draw a visible text watermark across every page of a PDF file.

PDF 파일 전체 페이지에 텍스트 워터마크를 삽입한 PDF 를 반환합니다. 글자 크기·색상·투명도·각도·밀집도·적용 영역을 조절할 수 있으며, PDF 형식의 파일만 허용됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `wm` | `string` | **필수 / required** | 워터마크 문자열 (최대 30자) |
| `font_size` | `integer` | 선택 / optional | 워터마크 글자 크기 (8 ~ 30, 기본값 10) |
| `color` | `string` | 선택 / optional | 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) |
| `opacity` | `number` | 선택 / optional | 워터마크 투명도 (0 ~ 1, 기본값 0.05) |
| `angle` | `integer` | 선택 / optional | 워터마크 각도 (0 ~ 360, 기본값 35) |
| `density` | `integer` | 선택 / optional | 워터마크 글자 밀집도 (100 ~ 200, 기본값 150) |
| `width` | `integer` | 선택 / optional | 워터마크 적용 너비 (0 ~ 2000, 기본값 550, A4 기준) |
| `height` | `integer` | 선택 / optional | 워터마크 적용 높이 (0 ~ 2000, 기본값 800, A4 기준) |
| `pdf_url` | `string` (file) | **필수 / required** | https URL, application/pdf, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"draw_watermark_pdf","arguments":{"wm":"<wm>","pdf_url":"https://example.com/file"}}}
```

<a id="draw-watermark-image"></a>

### `draw_watermark_image` — Image 워터마크 삽입

Draw a visible text watermark across an image.

이미지 파일에 텍스트 워터마크를 삽입한 PNG 이미지를 반환합니다. 글자 크기·색상·투명도·밀집도를 조절할 수 있으며, PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `wm` | `string` | **필수 / required** | 워터마크 문자열 (최대 30자) |
| `font_size` | `integer` | 선택 / optional | 워터마크 글자 크기 (10 ~ 100, 기본값 10) |
| `color` | `string` | 선택 / optional | 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) |
| `opacity` | `number` | 선택 / optional | 워터마크 투명도 (0 ~ 1, 기본값 0.5) |
| `density` | `integer` | 선택 / optional | 워터마크 글자 밀집도 (5 ~ 15, 기본값 10) |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/png, image/jpeg, image/webp, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"draw_watermark_image","arguments":{"wm":"<wm>","image_url":"https://example.com/file"}}}
```

<a id="remove-watermark-image"></a>

### `remove_watermark_image` — 이미지 워터마크 제거

REST: `POST /rest/remove_watermark_image` · 요금: 성공 1회 30P, 실패 0P

Remove a visible logo or text watermark from an image the user owns or may edit.

사용자가 권리를 가진 이미지에서 글자·로고 워터마크를 지웁니다. region(영역 안 글자만), box(영역 전체), logo(투명 PNG 로고 원본과 대조), mask(흰색=제거), document(문서 바탕 글자) 방식을 지원합니다. AI 생성 표시나 콘텐츠 인증 정보(C2PA)가 든 파일은 처리하지 않습니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rights_confirmed` | `string` (1) | **필수 / required** | 직접 만들었거나 편집 권한이 있는 파일임을 확인한 값. 사용자가 확인한 경우에만 1 |
| `mode` | `string` (region / box / mask / logo / document) | 선택 / optional | 제거 방식. 기본값 region |
| `regions` | `string` | 선택 / optional | 워터마크 영역 x,y,너비,높이 (픽셀 또는 %). 여러 곳은 ; 로 구분, 최대 8곳 |
| `sensitivity` | `number` | 선택 / optional | 글자를 찾는 민감도 0.5~2, 기본값 1 |
| `image_url` | `string` (file) | **필수 / required** | https URL (허용 형식: image/png, image/jpeg, image/webp, image/bmp) (최대 50MB) |
| `logo_url` | `string` (file) | 선택 / optional | https URL (허용 형식: image/png) (최대 50MB) |
| `mask_url` | `string` (file) | 선택 / optional | https URL (허용 형식: image/png) (최대 50MB) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"remove_watermark_image","arguments":{"rights_confirmed":"1","regions":"70%,85%,28%,12%","image_url":"https://example.com/file.png"}}}
```

<a id="remove-watermark-pdf"></a>

### `remove_watermark_pdf` — PDF 워터마크 제거

REST: `POST /rest/remove_watermark_pdf` · 요금: 성공 1회 30P, 실패 0P

Remove background text or stamp watermarks from a PDF the user owns or may edit, keeping body text selectable.

사용자가 권리를 가진 PDF에서 배경 글자·도장 워터마크만 지웁니다. 본문 글자 검색과 복사는 그대로 됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rights_confirmed` | `string` (1) | **필수 / required** | 직접 만들었거나 편집 권한이 있는 파일임을 확인한 값. 사용자가 확인한 경우에만 1 |
| `text` | `string` | 선택 / optional | 지울 워터마크 글자. 자동으로 찾지 못할 때 지정 |
| `scan` | `string` (0 / 1) | 선택 / optional | 스캔 이미지로 된 PDF면 1. 기본값 0 |
| `pdf_url` | `string` (file) | **필수 / required** | https URL (허용 형식: application/pdf) (최대 25MB) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"remove_watermark_pdf","arguments":{"rights_confirmed":"1","pdf_url":"https://example.com/file.pdf"}}}
```

<a id="remove-watermark-video"></a>

### `remove_watermark_video` — 동영상 워터마크 제거

REST: `POST /rest/remove_watermark_video` · 요금: 성공 시 30초당 100P, 실패 0P

Remove a fixed logo or text watermark from a video the user owns or may edit.

사용자가 권리를 가진 동영상에서 고정된 로고·글자 워터마크를 지운 MP4를 반환합니다. 2분, 1920×1080 이하를 지원하며 30초당 과금합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `convert`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `rights_confirmed` | `string` (1) | **필수 / required** | 직접 만들었거나 편집 권한이 있는 파일임을 확인한 값. 사용자가 확인한 경우에만 1 |
| `regions` | `string` | **필수 / required** | 워터마크 영역 x,y,너비,높이 (픽셀 또는 %). 여러 곳은 ; 로 구분, 최대 8곳 |
| `mode` | `string` (region / box) | 선택 / optional | region은 글자·로고 모양만, box는 영역 전체. 기본값 region |
| `video_url` | `string` (file) | **필수 / required** | https URL (허용 형식: video/mp4, video/quicktime, video/webm, video/x-matroska) (최대 200MB) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"remove_watermark_video","arguments":{"rights_confirmed":"1","regions":"10,10,200,60","video_url":"https://example.com/file.mp4"}}}
```

---

<a id="vision"></a>

## Vision · 이미지 · 영상 분석

`https://apick.app/mcp/vision` — 8 tools

Face detection, face similarity, image similarity, NSFW detection, and video extraction.

얼굴 검출, 얼굴 유사도 비교, 이미지 유사도, 유해이미지 판별, 영상 추출.

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`nsfw_detection`](#nsfw-detection) | 선정적인 컨텐츠(NSFW) 탐지 | `image_url` |
| [`image_similarity`](#image-similarity) | 이미지 유사도 비교 | `image_url`, `compare_image_url` |
| [`video_to_mp3`](#video-to-mp3) | 동영상 MP3 추출 | `video_url` |
| [`extract_video_thumbnail`](#extract-video-thumbnail) | 동영상 미리보기 이미지 추출 | `video_url` |
| [`word_cloud`](#word-cloud) | 워드클라우드 생성 | `text` |
| [`face_detection`](#face-detection) | 이미지 얼굴 인식 | `image_url` |
| [`face_similarity`](#face-similarity) | 얼굴 유사도 비교 | `image_url`, `compare_image_url` |
| [`kyc_verify`](#kyc-verify) | eKYC 본인확인 | `session` |

<a id="nsfw-detection"></a>

### `nsfw_detection` — 선정적인 컨텐츠(NSFW) 탐지

Detect whether an image contains NSFW (violent or sexually explicit) content and return an nsfw_score.

이미지가 NSFW(폭력적·선정적) 콘텐츠인지 탐지해 nsfw_score 를 반환합니다. detail=1 입력 시 세부 판정 결과를 함께 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `detail` | `string` | 선택 / optional | 세부 판정 결과 포함 여부 (포함: 1, 미포함: 0, 기본값 0) |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, image/webp, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"nsfw_detection","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="image-similarity"></a>

### `image_similarity` — 이미지 유사도 비교

Compare a base image with another image and return a similarity score.

기준 이미지와 비교 대상 이미지의 유사도를 분석해 점수를 반환합니다. 원본 검증, 중복 이미지 탐지 등에 사용합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, image/webp, image/bmp, 최대 25MB |
| `compare_image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, image/webp, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"image_similarity","arguments":{"image_url":"https://example.com/file","compare_image_url":"https://example.com/file"}}}
```

<a id="video-to-mp3"></a>

### `video_to_mp3` — 동영상 MP3 추출

Extract the audio track of a video file as an MP3 file.

동영상 파일에서 오디오를 추출해 MP3 파일로 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `video_url` | `string` (file) | **필수 / required** | https URL, video/mp4, video/quicktime, video/x-msvideo, video/webm, video/x-matroska, 최대 200MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"video_to_mp3","arguments":{"video_url":"https://example.com/file"}}}
```

<a id="extract-video-thumbnail"></a>

### `extract_video_thumbnail` — 동영상 미리보기 이미지 추출

Extract preview thumbnail images from a video at regular intervals and return them as a ZIP file.

동영상에서 일정 구간마다 미리보기 이미지를 추출해 ZIP 파일로 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `width` | `string` | 선택 / optional | 이미지 가로 길이 (범위: 100 ~ 2000, 기본값 480). 세로 길이는 가로 비율에 따라 자동 계산 |
| `count` | `string` | 선택 / optional | 추출할 이미지 개수 (범위: 0 ~ 200, 기본값 100) |
| `video_url` | `string` (file) | **필수 / required** | https URL, video/mp4, video/quicktime, video/x-msvideo, video/webm, video/x-matroska, 최대 200MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"extract_video_thumbnail","arguments":{"video_url":"https://example.com/file"}}}
```

<a id="word-cloud"></a>

### `word_cloud` — 워드클라우드 생성

Generate a word cloud image (JPEG) from input text, sizing each word by frequency.

입력 텍스트를 구성하는 단어의 중요도(빈도수)에 따라 서로 다른 크기의 단어로 이루어진 워드클라우드 이미지(JPEG)를 생성해 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `text` | `string` | **필수 / required** | 워드클라우드를 생성할 텍스트 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"word_cloud","arguments":{"text":"<text>"}}}
```

<a id="face-detection"></a>

### `face_detection` — 이미지 얼굴 인식

Detect faces in an image and return their coordinates.

이미지 파일에서 얼굴을 인식해 해당 좌표를 반환합니다. use_feature=1 입력 시 얼굴 특징 정보를 함께 반환합니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `threshold` | `string` | 선택 / optional | 얼굴 추출 민감도 (범위: 0 ~ 0.9, 기본값 0.5, 높을수록 정확한 얼굴만 추출) |
| `use_feature` | `string` | 선택 / optional | 얼굴 특징 정보 포함 여부 (포함: 1, 미포함: 0, 기본값 0) |
| `image_url` | `string` (file) | **필수 / required** | https URL, image/jpeg, image/png, image/webp, image/bmp, 최대 25MB |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"face_detection","arguments":{"image_url":"https://example.com/file"}}}
```

<a id="face-similarity"></a>

### `face_similarity` — 얼굴 유사도 비교

Compare the main face in a reference image with the face in another image and return a 0-1 similarity score, a match decision and a level (high/medium/low). Use it to check an ID card photo against a selfie.

기준 사진과 비교 사진의 대표 얼굴이 같은 사람인지 0~1 점수와 판정(is_match)으로 알려줍니다. 신분증 사진과 셀피 대조에 씁니다. 얼굴을 찾지 못하면 과금되지 않습니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `threshold` | `string` | 선택 / optional | 같은 사람으로 판정할 기준 점수 (범위: 0.2 ~ 0.8, 기본값 0.4, 높을수록 엄격) |
| `image_url` | `string` (file) | **필수 / required** | 기준 사진. https URL, image/jpeg, image/png, image/webp, image/bmp, 최대 25MB |
| `compare_image_url` | `string` (file) | **필수 / required** | 비교 사진. https URL, image/jpeg, image/png, image/webp, image/bmp, 최대 25MB |

Result fields: `similarity` (0-1), `is_match`, `level` (`높음` ≥ 0.5, `보통` 0.3-0.5, `낮음` < 0.3), `threshold`, `best_index`, `base_face`, `results[]`. Face feature vectors are never returned.
결과: `similarity`(0~1)·`is_match`·`level`(높음·보통·낮음)·`threshold`·`best_index`·`base_face`·`results[]`. 얼굴 특징값은 응답에 담지 않습니다. 여러 장 비교(최대 10장)는 REST `POST /rest/face_similarity`의 `compare_image1`~`compare_image10`으로 보냅니다.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"face_similarity","arguments":{"image_url":"https://example.com/id_card.jpg","compare_image_url":"https://example.com/selfie.jpg"}}}
```

---

<a id="kyc-verify"></a>

### `kyc_verify` — eKYC 본인확인

Verify identity with an ID photo and a short selfie video or photo: ID screen-capture/editor detection, real-person liveness (turning the head left and right), and face match against the ID. Requires a single-use capture session from /rest/kyc_session. 신분증 사진과 좌우로 고개를 돌린 짧은 촬영 영상(또는 사진)으로 신분증 위조·화면 캡처, 실제 사람의 움직임, 신분증 얼굴과의 일치를 한 번에 판정합니다. 촬영 세션(/rest/kyc_session) 서명이 필요합니다.

> 읽기 전용 / read-only · server `vision`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `session` | `string` | **필수 / required** | 촬영 세션 서명(/rest/kyc_session 발급 → /rest/kyc_seal 서명) |
| `threshold` | `number` | 선택 / optional | 얼굴 일치 기준 점수 (범위: 0.2 ~ 0.8, 기본값 0.4) |
| `document_image_url` | `string` (URL) | 선택 / optional | 파일 URL (image/jpeg, image/png) |
| `face_video_url` | `string` (URL) | 선택 / optional | 파일 URL (video/mp4, video/quicktime, video/webm, video/3gpp) |
| `face_image_url` | `string` (URL) | 선택 / optional | 파일 URL (image/jpeg, image/png) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"kyc_verify","arguments":{"session":"<session>"}}}
```

<a id="ai"></a>

## AI & LLM · AI · LLM

`https://apick.app/mcp/ai` — 35 tools

LLM chat across multiple models, text summarization and polishing, and asynchronous AI video generation.

LLM 챗(다중 모델), 텍스트 요약·교정, 비동기 AI 영상 생성.

| Tool | 기능 | Required 필수 |
| --- | --- | --- |
| [`llm_models`](#llm-models) | LLM 모델 카탈로그 | — |
| [`llm_chat`](#llm-chat) | LLM 채팅 | `model` |
| [`text_summary`](#text-summary) | 텍스트 요약 AI | `text` |
| [`text_polish`](#text-polish) | 텍스트 다듬기 AI | `text` |
| `image_generate` | 텍스트 또는 참고 이미지와 텍스트로 이미지 한 장 생성 | `prompt`, `reference_image_url?`, `quality?`, `size?`, `output_format?`, `background?` |
| `image_edit` | 이미지 한 장 편집 | `image_url`, `prompt`, `quality?` 및 출력 옵션 |
| `image_batch_create` | 이미지 대량 작업 생성 | `mode`, `prompt`, `image_count`, `quality?`, 참고·편집 파일 및 출력 옵션 |
| `image_batch_status` | 대량 작업 상태 조회 | `job_id` |
| `image_batch_result` | 대량 작업 개별 결과 | `job_id`, `index` |
| [`seedance_jobs_create`](#seedance-jobs-create) | Seedance 영상 작업 접수 | `prompt` |
| [`seedance_jobs_status`](#seedance-jobs-status) | Seedance 영상 작업 상태 | `job_id` |
| [`veo_jobs_create`](#veo-jobs-create) | Veo 영상 작업 접수 | `prompt` |
| [`veo_jobs_status`](#veo-jobs-status) | Veo 영상 작업 상태 | `job_id` |
| [`kling_jobs_create`](#kling-jobs-create) | Kling 영상 작업 접수 | `prompt` |
| [`kling_jobs_status`](#kling-jobs-status) | Kling 영상 작업 상태 | `job_id` |
| `image_quote` | 이미지 견적 조회 | `model` |
| `gemini_jobs_create` | Gemini 영상 작업 접수 | `prompt` |
| `gemini_jobs_status` | Gemini 영상 작업 상태 | `job_id` |
| `wan_jobs_create` | Wan 3.0 영상 작업 접수 | `prompt` |
| `wan_jobs_status` | Wan 3.0 영상 작업 상태 | `job_id` |
| `minimax_jobs_create` | MiniMax H3 영상 작업 접수 | `prompt` |
| `minimax_jobs_status` | MiniMax H3 영상 작업 상태 | `job_id` |
| `grok_jobs_create` | Grok Imagine Video 영상 작업 접수 | `prompt` |
| `grok_jobs_status` | Grok Imagine Video 영상 작업 상태 | `job_id` |
| `vidu_jobs_create` | Vidu Q4 Preview 영상 작업 접수 | `prompt` |
| `vidu_jobs_status` | Vidu Q4 Preview 영상 작업 상태 | `job_id` |
| `magi_jobs_create` | Magi 2 영상 작업 접수 | `prompt` |
| `magi_jobs_status` | Magi 2 영상 작업 상태 | `job_id` |
| `happywan_jobs_create` | HappyWan 영상 작업 접수 | `prompt` |
| `happywan_jobs_status` | HappyWan 영상 작업 상태 | `job_id` |
| `happyhorse_jobs_create` | HappyHorse 영상 작업 접수 | `prompt` |
| `happyhorse_jobs_status` | HappyHorse 영상 작업 상태 | `job_id` |
| `llm_sessions` | LLM 대화 세션 관리 | `action` |
| `text_pronunciation` | 한글 표기 정규화 | `text` |
| `doc_struct` | 문서 정형화 추출 | — |

이미지 생성·편집 요금은 `quality`별 장당 고정가입니다. `basic`(기본) 40P, `advanced`(고급) 350P, `premium`(최고급) 1,400P이며 크기와 관계없이 같습니다. 접수 시 장수만큼 먼저 차감하고 실패한 장은 환급합니다. 같은 요청을 다시 보내도 결과를 재사용하지 않고 매번 새로 생성·과금합니다. 접수된 작업은 취소할 수 없습니다. `image_generate`에 `reference_image_url`을 더하면 참고 이미지의 구도·색감·제품 형태와 프롬프트를 함께 반영할 수 있습니다. 편집은 원본 이미지 한 장과 프롬프트만 받으며 마스크 파일은 지원하지 않습니다. 동기 Tool은 응답 크기를 위해 한 장만 반환하며, 대량 작업은 `image_count`에 1~50을 지정한 뒤 `image_batch_result`로 한 장씩 가져옵니다. 크기는 `1024x1024`, `1536x1024`, `1024x1536`, `1152x864`, `864x1152` 중에서 고릅니다. PNG·JPEG·WebP와 PNG/WebP 투명 배경 미리보기를 지원합니다. 프롬프트는 최대 28,000자이고 완료 결과는 24시간 동안 반복 조회할 수 있습니다.

Image generation and editing use a fixed per-image price by `quality`: `basic` (default) 40 points, `advanced` 350 points and `premium` 1,400 points, regardless of size. The total is deducted on acceptance and failed images are refunded. Repeated requests are never reused; each request is generated and charged again.

예: `흰색 대리석 테이블 위의 무광 검정 텀블러, 부드러운 아침 자연광, 제품 전체가 프레임 안에 보이게, 이미지 안 글자 없음`처럼 피사체·배경·조명·구도·금지 요소를 구체적으로 적습니다. 글자를 넣을 때는 `상단 중앙에 '가을 산책'을 또렷한 짙은 남색 한글로, 다른 글자 없음`처럼 실제 문구와 위치를 함께 지정합니다.

<a id="llm-models"></a>

### `llm_models` — LLM 모델 카탈로그

List available text-generation LLM models with per-token pricing and max context.

텍스트 생성 모델 카탈로그를 반환합니다. 각 모델의 1M 토큰당 input/output 단가(포인트), 계열·크기·멀티모달 여부·태그·추천 용도(use_cases)·max_context 를 한 응답에 포함합니다. llm_chat Tool의 model 입력값을 찾을 때 사용합니다. 무료입니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `family` | `string` | 선택 / optional | 모델 계열 필터 (deepseek, qwen, glm, google, nvidia, llama, mistral, gpt-oss, moonshot, seed, mimo, phi) |
| `tag` | `string` | 선택 / optional | 특수 태그 필터 — 'reasoning'(추론 특화) \| 'coder'(코딩 특화) |
| `use_case` | `string` | 선택 / optional | 추천 용도 필터 — 'general' \| 'reasoning' \| 'coding' \| 'multimodal' \| 'economy' |
| `multimodal` | `boolean` | 선택 / optional | 멀티모달(이미지 이해) 지원 여부 필터 (true/false) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"llm_models","arguments":{}}}
```

<a id="llm-chat"></a>

### `llm_chat` — LLM 채팅

Send a chat request to a selected LLM model and receive the assistant reply.

선택한 LLM 모델에 대화를 보내고 assistant 응답을 받습니다. 서버는 대화 히스토리를 보관하지 않는 stateless 방식 — 매 호출마다 전체 히스토리를 messages 로 전송하고, 응답의 compacted_messages 를 다음 턴의 messages 로 그대로 재사용합니다. 사용 가능한 모델은 llm_models Tool로 조회합니다. 한 요청 안에서 쓰인 토큰 사용량(긴 대화의 이전 내용을 정리하는 처리 포함)에 비례해 포인트가 차감됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ai`

요금: 모델별 토큰 단가 × 사용량. 한 요청 안에서 쓰인 사용량(긴 대화의 이전 내용을 정리하는 처리 포함)을 합산합니다. 요청당 기본요금 5P를 최소액으로 받습니다. / Billing: per-model token rates × usage, summed over all usage within the request (including trimming earlier turns of long conversations), with a 5-point base fee per request.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `model` | `string` | **필수 / required** | 모델 id (`llm_models` Tool로 조회) |
| `messages` | `array` | 선택 / optional | 채팅 메시지 [{role, content}] 배열. role 은 'system'\|'user'\|'assistant'. content 와 둘 중 하나는 필수, 동시 지정 시 messages 우선. 멀티턴 대화는 응답의 compacted_messages 를 다음 턴에 그대로 전송 |
| `content` | `string` | 선택 / optional | 단발 입력 — 사용자 메시지 한 건만 보내는 간편 형태. messages 와 둘 중 하나는 필수 |
| `system` | `string` | 선택 / optional | system 프롬프트 (역할·페르소나·정책·배경지식). 미지정 시 기본 한국어 어시스턴트 프롬프트가 적용됩니다 |
| `compact` | `object` | 선택 / optional | 히스토리 압축 옵션 { strategy: 'none'(기본) \| 'sliding_window' \| 'relevance', window_pairs: 유지할 user/assistant 페어 수 (기본 10, 최소 1) }. relevance 는 최근 대화와 함께 최신 질문에 필요한 이전 대화를 골라 남긴다. 긴 대화의 input 토큰 누적 방지 |
| `temperature` | `number` | 선택 / optional | 출력 다양성 0.0~2.0. 낮을수록 재현성, 높을수록 창의성 (미지정 시 모델 기본값) |
| `max_tokens` | `integer` | 선택 / optional | 응답 최대 토큰. 미지정 시 모델 컨텍스트 기반 안전 상한으로 자동 설정, 상한 초과 지정 시 자동 조정 |
| `speed` | `string` | 선택 / optional | 응답 속도/추론 깊이 — 'fast'(얕게, 빠름) \| 'medium' \| 'slow'(깊게, 느림). 한글 '빠름'\|'중간'\|'느림' 허용. 추론 특화 모델에서 효과가 큽니다 |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"llm_chat","arguments":{"model":"<model>"}}}
```

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"llm_chat","arguments":{"model":"<model>","messages":[{"role":"user","content":"<question>"}],"compact":{"strategy":"relevance","window_pairs":6}}}}
```

**History compaction / 히스토리 압축 (`compact.strategy`)**

- `sliding_window` keeps only the most recent `window_pairs` user/assistant pairs. `sliding_window`는 최근 N 페어만 모델에 보냅니다.
- `relevance` sends the 2 most recent pairs plus earlier pairs needed to answer the latest question, `window_pairs` in total. Pairs that are not needed are left out, so input tokens go down. `compacted_messages` keeps up to the last 50 pairs so the next turn can select again.
- `relevance`는 최근 2페어와, 마지막 질문에 답하는 데 필요한 이전 페어를 골라 모두 `window_pairs` 페어 이내로 모델에 보냅니다. 필요 없는 페어는 보내지 않아 input 토큰이 줄어듭니다. `compacted_messages`에는 다음 질문에서 다시 고를 수 있도록 최근 50페어까지 남습니다.

<a id="text-summary"></a>

### `text_summary` — 텍스트 요약 AI

Summarize a long text (up to 100,000 characters) into a concise Korean summary.

입력 텍스트(최대 10만 자)의 핵심 내용을 간결하고 정확하게 요약합니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ai`

요금: 요청당 기본 100P. 사용량 금액(모델별 단가 기준)이 더 크면 그 금액을 받습니다. / Billing: 100 points per request as the base fee; if the usage amount (per-model rates) is higher, that amount is charged.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `text` | `string` | **필수 / required** | 요약할 원문 텍스트 (최대 100,000자) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"text_summary","arguments":{"text":"<text>"}}}
```

<a id="text-polish"></a>

### `text_polish` — 텍스트 다듬기 AI

Polish a text (up to 100,000 characters) by fixing grammar, spelling, and awkward phrasing.

입력 텍스트(최대 10만 자)의 문법 오류, 맞춤법·오타, 어색한 표현, 문장 순서를 의미를 유지한 채 자연스럽게 다듬습니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ai`

요금: 요청당 기본 100P. 사용량 금액(모델별 단가 기준)이 더 크면 그 금액을 받습니다. / Billing: 100 points per request as the base fee; if the usage amount (per-model rates) is higher, that amount is charged.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `text` | `string` | **필수 / required** | 다듬을 원문 텍스트 (최대 100,000자) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"text_polish","arguments":{"text":"<text>"}}}
```

영상 생성 3종(`seedance_jobs_create`, `veo_jobs_create`, `kling_jobs_create`)은 모두 **비동기**입니다 — 접수하면 `job_id`와 함께 `waiting` 상태를 받고, 각 `*_jobs_status` Tool로 폴링하다가 `completed`가 되면 응답의 `result_url`(REST 다운로드 주소, 완료 후 7일 이내 유효)로 내려받습니다. 영상 파일 자체는 Tool 응답 크기 제한 때문에 MCP로 직접 전달하지 않습니다. 과금은 `duration × 초당 포인트`가 접수 시 예약 차감되고 완료 시 그대로 확정되며, 실패하거나 처리 시간이 초과되면 전액 환불됩니다. Seedance는 기본적으로 오디오를 함께 생성하는데(`audio: true`), 생성된 오디오가 저작권 등 정책 검수에서 거부되면 작업이 실패로 끝나고 예약 포인트가 전액 환불됩니다 — 이 거부를 피하려면 `audio: false`로 접수하세요.

<a id="seedance-jobs-create"></a>

### `seedance_jobs_create` — Seedance 영상 작업 접수

Submit an asynchronous Seedance video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Seedance 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, seedance_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 포인트(해상도별로 다름, resolution 참고)가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

기본 버전 기준: 초당 480p 560P·720p 1,250P·1080p 2,810P × duration(초). 다른 버전은 개발가이드의 버전별 요금표 참고.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `version` | `string` | 선택 / optional | 영상 모델 버전. 생략 시 2.5. 등급·해상도·길이·오디오·파일 제약과 요금은 선택 버전별 개발가이드 표를 확인하세요. `2.5`, `2.0`, `1.5`, `1.0` |
| `prompt` | `string` | 필수 / required | 영상 생성 프롬프트, 최대 2,000자 |
| `mode` | `string` | 선택 / optional | 입력 방식 — 'text'(텍스트만) \| 'image'(첫 프레임 이미지 지정) \| 'reference'(참조 이미지·영상으로 주체 지정). 기본 text `text`, `image`, `reference` |
| `duration` | `integer` | 선택 / optional | 영상 길이(초), 전체 버전 범위 2~30. 허용 값과 기본값은 버전·등급별로 다릅니다. |
| `aspect_ratio` | `string` | 선택 / optional | 출력 화면 비율. 선택 버전·등급·모드에서 허용하는 값만 사용하세요. `16:9`, `4:3`, `1:1`, `3:4`, `9:16`, `21:9`, `adaptive` |
| `resolution` | `string` | 선택 / optional | 출력 해상도. 전체 버전의 값 목록이며 허용 조합·기본값·요금은 버전별 개발가이드를 따릅니다. `480p`, `720p`, `1080p` |
| `audio` | `boolean` | 선택 / optional | 오디오 생성 여부. 선택 가능한 버전은 기본 true, 무음 전용 버전은 false, 오디오 필수 버전은 true만 허용합니다. |
| `tier` | `string` | 선택 / optional | 품질·속도 등급. 지원 등급과 생략 시 기본값은 version과 mode에 따라 다릅니다. `standard`, `fast`, `mini`, `pro` |
| `seed` | `integer` | 선택 / optional | 재현성을 위한 시드 값 |
| `idempotency_key` | `string` | 선택 / optional | 같은 요청의 재전송으로 인한 중복 접수·과금을 막는 고유 키 |
| `image_url` | `string (file)` | 선택 / optional | image 모드에서 사용할 첫 프레임 이미지 URL |
| `last_image_url` | `string (file)` | 선택 / optional | image 모드에서 사용할 마지막 프레임 이미지 URL(선택) |
| `reference_image_url` | `string (file)` | 선택 / optional | reference 모드에서 주체를 지정할 참조 이미지 URL |
| `reference_image_url_2` | `string (file)` | 선택 / optional | reference 모드 참조 이미지 URL(2번째) |
| `reference_image_url_3` | `string (file)` | 선택 / optional | reference 모드 참조 이미지 URL(3번째) |
| `reference_video_url` | `string (file)` | 선택 / optional | reference 모드에서 동작을 참조할 영상 URL |
| `reference_image_url_4` | `string (file)` | 선택 / optional | 참조 이미지 URL(4번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_5` | `string (file)` | 선택 / optional | 참조 이미지 URL(5번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_6` | `string (file)` | 선택 / optional | 참조 이미지 URL(6번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_7` | `string (file)` | 선택 / optional | 참조 이미지 URL(7번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_8` | `string (file)` | 선택 / optional | 참조 이미지 URL(8번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_9` | `string (file)` | 선택 / optional | 참조 이미지 URL(9번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_10` | `string (file)` | 선택 / optional | 참조 이미지 URL(10번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_11` | `string (file)` | 선택 / optional | 참조 이미지 URL(11번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_12` | `string (file)` | 선택 / optional | 참조 이미지 URL(12번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_13` | `string (file)` | 선택 / optional | 참조 이미지 URL(13번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_14` | `string (file)` | 선택 / optional | 참조 이미지 URL(14번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_15` | `string (file)` | 선택 / optional | 참조 이미지 URL(15번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_16` | `string (file)` | 선택 / optional | 참조 이미지 URL(16번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_17` | `string (file)` | 선택 / optional | 참조 이미지 URL(17번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_18` | `string (file)` | 선택 / optional | 참조 이미지 URL(18번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_19` | `string (file)` | 선택 / optional | 참조 이미지 URL(19번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_20` | `string (file)` | 선택 / optional | 참조 이미지 URL(20번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_21` | `string (file)` | 선택 / optional | 참조 이미지 URL(21번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_22` | `string (file)` | 선택 / optional | 참조 이미지 URL(22번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_23` | `string (file)` | 선택 / optional | 참조 이미지 URL(23번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_24` | `string (file)` | 선택 / optional | 참조 이미지 URL(24번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_25` | `string (file)` | 선택 / optional | 참조 이미지 URL(25번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_26` | `string (file)` | 선택 / optional | 참조 이미지 URL(26번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_27` | `string (file)` | 선택 / optional | 참조 이미지 URL(27번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_28` | `string (file)` | 선택 / optional | 참조 이미지 URL(28번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_29` | `string (file)` | 선택 / optional | 참조 이미지 URL(29번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_30` | `string (file)` | 선택 / optional | 참조 이미지 URL(30번째). 버전별 최대 개수를 확인하세요. |
| `reference_video_url_2` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_3` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_4` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_5` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_6` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_7` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_8` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_9` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_10` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_2` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_3` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_4` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_5` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_6` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_7` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_8` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_9` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_audio_url_10` | `string (file)` | 선택 / optional | 참조 오디오 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"seedance_jobs_create","arguments":{"prompt":"A red sports car racing through a rainy city","version":"2.0","tier":"mini","duration":4,"resolution":"480p"}}}
```

<a id="seedance-jobs-status"></a>

### `seedance_jobs_status` — Seedance 영상 작업 상태

Check the status of a Seedance video generation job submitted via `seedance_jobs_create`.

Seedance 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 `result_url`(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 작업 ID |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"seedance_jobs_status","arguments":{"job_id":"<job_id>"}}}
```

<a id="veo-jobs-create"></a>

### `veo_jobs_create` — Veo 영상 작업 접수

Submit an asynchronous Veo video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Veo 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, veo_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 900포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

기본 버전 기준: 초당 900포인트 × duration(초). 다른 버전은 개발가이드의 버전별 요금표 참고.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `version` | `string` | 선택 / optional | 영상 모델 버전. 생략 시 3.1. 등급·해상도·길이·오디오·파일 제약과 요금은 선택 버전별 개발가이드 표를 확인하세요. `3.1` |
| `prompt` | `string` | 필수 / required | 영상 생성 프롬프트, 최대 2,000자 |
| `mode` | `string` | 선택 / optional | 입력 방식 — 'text'(텍스트만) \| 'image'(첫 프레임 이미지 지정) \| 'reference'(참조 이미지·영상으로 주체 지정). 기본 text `text`, `image`, `reference` |
| `duration` | `integer` | 선택 / optional | 영상 길이(초), 전체 버전 범위 4~8. 허용 값과 기본값은 버전·등급별로 다릅니다. |
| `aspect_ratio` | `string` | 선택 / optional | 출력 화면 비율. 선택 버전·등급·모드에서 허용하는 값만 사용하세요. `16:9`, `9:16` |
| `resolution` | `string` | 선택 / optional | 출력 해상도. 전체 버전의 값 목록이며 허용 조합·기본값·요금은 버전별 개발가이드를 따릅니다. `720p`, `1080p`, `4k` |
| `audio` | `boolean` | 선택 / optional | 오디오 생성 여부. 선택 가능한 버전은 기본 true, 무음 전용 버전은 false, 오디오 필수 버전은 true만 허용합니다. |
| `tier` | `string` | 선택 / optional | 품질·속도 등급. 지원 등급과 생략 시 기본값은 version과 mode에 따라 다릅니다. `standard`, `fast`, `lite` |
| `negative_prompt` | `string` | 선택 / optional | 제외할 요소를 설명하는 텍스트 |
| `seed` | `integer` | 선택 / optional | 재현성을 위한 시드 값 |
| `idempotency_key` | `string` | 선택 / optional | 같은 요청의 재전송으로 인한 중복 접수·과금을 막는 고유 키 |
| `image_url` | `string (file)` | 선택 / optional | image 모드에서 사용할 첫 프레임 이미지 URL |
| `last_image_url` | `string (file)` | 선택 / optional | image 모드에서 사용할 마지막 프레임 이미지 URL(선택) |
| `reference_image_url` | `string (file)` | 선택 / optional | reference 모드에서 주체를 지정할 참조 이미지 URL |
| `reference_image_url_2` | `string (file)` | 선택 / optional | reference 모드 참조 이미지 URL(2번째) |
| `reference_image_url_3` | `string (file)` | 선택 / optional | reference 모드 참조 이미지 URL(3번째) |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"veo_jobs_create","arguments":{"prompt":"A boat crossing the sea","version":"3.1"}}}
```

<a id="veo-jobs-status"></a>

### `veo_jobs_status` — Veo 영상 작업 상태

Check the status of a Veo video generation job submitted via `veo_jobs_create`.

Veo 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 `result_url`(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 작업 ID |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"veo_jobs_status","arguments":{"job_id":"<job_id>"}}}
```

<a id="kling-jobs-create"></a>

### `kling_jobs_create` — Kling 영상 작업 접수

Submit an asynchronous Kling video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Kling 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, kling_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 410포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

기본 버전 기준: 초당 410포인트 × duration(초). 다른 버전은 개발가이드의 버전별 요금표 참고.

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `version` | `string` | 선택 / optional | 영상 모델 버전. 생략 시 3.0. 등급·해상도·길이·오디오·파일 제약과 요금은 선택 버전별 개발가이드 표를 확인하세요. `3.0`, `o3`, `o1`, `2.6`, `2.5`, `2.1`, `2.0`, `1.6` |
| `prompt` | `string` | 필수 / required | 영상 생성 프롬프트, 최대 2,000자 |
| `mode` | `string` | 선택 / optional | 입력 방식 — 'text'(텍스트만) \| 'image'(첫 프레임 이미지 지정) \| 'reference'(참조 이미지·영상으로 주체 지정). 기본 text `text`, `image`, `reference` |
| `duration` | `integer` | 선택 / optional | 영상 길이(초), 전체 버전 범위 3~15. 허용 값과 기본값은 버전·등급별로 다릅니다. |
| `aspect_ratio` | `string` | 선택 / optional | 출력 화면 비율. 선택 버전·등급·모드에서 허용하는 값만 사용하세요. `16:9`, `9:16`, `1:1` |
| `resolution` | `string` | 선택 / optional | 출력 해상도. 전체 버전의 값 목록이며 허용 조합·기본값·요금은 버전별 개발가이드를 따릅니다. `720p`, `1080p`, `720P`, `1080P-SR`, `1440P-SR`, `1080P` |
| `audio` | `boolean` | 선택 / optional | 오디오 생성 여부. 선택 가능한 버전은 기본 true, 무음 전용 버전은 false, 오디오 필수 버전은 true만 허용합니다. |
| `tier` | `string` | 선택 / optional | 품질·속도 등급. 지원 등급과 생략 시 기본값은 version과 mode에 따라 다릅니다. `std`, `pro`, `turbo`, `4k`, `standard`, `master` |
| `negative_prompt` | `string` | 선택 / optional | 제외할 요소를 설명하는 텍스트 |
| `cfg_scale` | `number` | 선택 / optional | 프롬프트 반영 강도(0~1), 기본 0.5 |
| `idempotency_key` | `string` | 선택 / optional | 같은 요청의 재전송으로 인한 중복 접수·과금을 막는 고유 키 |
| `image_url` | `string (file)` | 선택 / optional | image 모드에서 사용할 첫 프레임 이미지 URL |
| `last_image_url` | `string (file)` | 선택 / optional | image 모드에서 사용할 마지막 프레임 이미지 URL(선택) |
| `reference_image_url` | `string (file)` | 선택 / optional | reference 모드에서 주체를 지정할 참조 이미지 URL |
| `reference_image_url_2` | `string (file)` | 선택 / optional | reference 모드 참조 이미지 URL(2번째) |
| `reference_image_url_3` | `string (file)` | 선택 / optional | reference 모드 참조 이미지 URL(3번째) |
| `reference_image_url_4` | `string (file)` | 선택 / optional | 참조 이미지 URL(4번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_5` | `string (file)` | 선택 / optional | 참조 이미지 URL(5번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_6` | `string (file)` | 선택 / optional | 참조 이미지 URL(6번째). 버전별 최대 개수를 확인하세요. |
| `reference_image_url_7` | `string (file)` | 선택 / optional | 참조 이미지 URL(7번째). 버전별 최대 개수를 확인하세요. |
| `reference_video_url` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_2` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_3` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |
| `reference_video_url_4` | `string (file)` | 선택 / optional | 참조 영상 URL. 지원 버전과 개수 제한은 개발가이드를 확인하세요. |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"kling_jobs_create","arguments":{"prompt":"A boat crossing the sea","version":"3.0"}}}
```

<a id="kling-jobs-status"></a>

### `kling_jobs_status` — Kling 영상 작업 상태

Check the status of a Kling video generation job submitted via `kling_jobs_create`.

Kling 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 `result_url`(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다.

> 읽기 전용 / read-only · 입력 변환 / transforms your input · server `ai`

| Parameter | Type | Required | Description 설명 |
| --- | --- | --- | --- |
| `job_id` | `string` | **필수 / required** | 작업 ID |

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"kling_jobs_status","arguments":{"job_id":"<job_id>"}}}
```

---

## Pricing / 요금

Prepaid points, charged per call, identical to the APICK REST API rate. No subscription, no per-seat fee. **Failed calls are not charged.** Each tool's live price is appended to its description in `tools/list`, so an agent sees the current cost before it calls.

포인트 선불, 호출당 차감이며 단가는 에이픽 REST API와 동일합니다. 구독료·좌석당 요금 없음. **실패한 호출은 과금되지 않습니다.** 각 Tool의 현재 단가는 `tools/list` 응답의 설명에 자동으로 붙으므로 AI가 호출 전에 비용을 보고 판단합니다.

Current rates 단가표: <https://apick.app/dev_guide/mcp> · Sign up for 1,000 free points 가입 시 1,000포인트 무료: <https://apick.app>

`tools/list`는 API Key와 허용 IP를 검사하지 않으며 실제 검증은 `tools/call`에서 수행됩니다. 마이페이지의 허용 IP 목록이 공란이면 IP 제한이 없고, 제한하려면 APICK에 도착하는 공인 IPv4를 단일 주소 또는 CIDR(`/32` 등)로 등록하세요. 저장 즉시 반영되며 별도 동기화나 대기시간은 없습니다.


Video generation is billed per second of output (`duration × per-second points`), not per call — the rate above is per second, not per video.
영상 생성은 호출당이 아니라 초당 과금입니다(`duration × 초당 포인트`) — 아래 단가는 1초당 포인트입니다.

| Model 모델 | Tier·Resolution 등급·해상도 | Points/sec 초당 포인트 |
| --- | --- | --- |
| Seedance | standard · 480p | 560P |
| Seedance | standard · 720p | 1,250P |
| Seedance | standard · 1080p | 2,810P |
| Veo | standard | 900P |
| Veo | fast | 360P |
| Kling | std | 410P |
| Kling | pro | 550P |

## TTS 폐기 기능 / Retired TTS features

Legacy quality, retry and candidate-audio tools are no longer supported. 기존 품질 검수·발화 재개·후보 음원 도구는 지원하지 않습니다.

## Video model versions

Omitting `version` preserves Seedance 2.5, Veo 3.1 and Kling 3.0. Set `version` and `tier` explicitly to select a generation; jobs are never silently switched to another version. Submission and status responses include `version`.

Available generations: Seedance 1.0/1.5/2.0/2.5, including Seedance 2.0 Standard/Fast/Mini; Veo 3.1 (Standard/Fast/Lite); Kling 1.6/2.0/2.1/2.5/2.6/3.0/O1/O3. Veo 3.0 is unavailable. Seedance 2.0 Mini supports 480p/720p and 4–15 seconds. Modes, tiers, resolutions, durations, audio, file limits and prices vary by combination. See the [Seedance](https://apick.app/dev_guide/seedancejobs), [Veo](https://apick.app/dev_guide/veojobs) and [Kling](https://apick.app/dev_guide/klingjobs) version tables. Unsupported combinations are rejected before submission.

## 영상 모델 버전 선택

`version`을 생략하면 Seedance 2.5, Veo 3.1, Kling 3.0을 사용합니다. 버전과 등급을 명시하면 해당 조합으로 생성하며 다른 모델로 자동 대체하지 않습니다. 생성과 상태 응답의 `version`으로 확인할 수 있습니다.

| 제품 | 제공 버전 | 제약과 요금 |
|---|---|---|
| Seedance | 2.5, 2.0(Standard·Fast·Mini), 1.5, 1.0 | [버전별 지원표](https://apick.app/dev_guide/seedancejobs) |
| Veo | 3.1 (Standard, Fast, Lite) | [버전별 지원표](https://apick.app/dev_guide/veojobs) |
| Kling | 3.0, O3, O1, 2.6, 2.5, 2.1, 2.0, 1.6 | [버전별 지원표](https://apick.app/dev_guide/klingjobs) |

등급·해상도·길이·오디오·파일 개수와 초당 포인트는 선택 조합별로 다릅니다. Seedance 2.0은 Standard·Fast·Mini를 제공하며 Mini는 480p·720p와 4~15초를 지원합니다. 무음 전용 모델은 `audio=false`, 오디오 필수 모델은 `audio=true`만 허용합니다. Veo 3.0은 현재 제공하지 않습니다. 지원하지 않는 조합은 접수 전에 거절됩니다.

---

## 상품별 조회 가이드

상품별 간편인증 조회 가이드에는 조회 데이터, 활용 사례와 자주 묻는 질문이 있습니다. 인증 요청은 해당 상품의 자료를 조회하기 위한 단계이며 결과 조회용 transactionId를 반환합니다. 요청·응답 계약과 인증 방식은 동일합니다. [공통 인증 흐름](https://apick.app/dev_guide/data)에서 절차와 오류 처리를 확인하세요.

Product-specific authenticated-data guides describe returned fields, source institutions, use cases, and FAQs. An authentication request starts access to the selected product and returns a transactionId for result polling. Request and response contracts and authentication are unchanged. See the [shared authentication guide](https://apick.app/dev_guide/data) for the flow and error handling.

## 서브에이전트 / Subagent (`subagent`)

| 도구 / Tool | 기능 / Purpose |
|---|---|
| apick_status | 상태·잔액과 업무 종류별 쓰임새·위임 기준 / Status, balance, kind guide and delegation policy |
| apick_dispatch | 멱등 접수. kind: outline·locate·answer·extract·triage·scan·changes·summarize·compare·inventory / Idempotent submission with ten job kinds |
| apick_collect | 결과 페이지 / Result pages |
| apick_evidence | 인용·해시 / Quotes and hashes |
| apick_review | 검수 기록 / Record review |
| apick_cancel | 취소 / Cancel |
| apick_usage | 사용량·비용 / Usage and cost |

Bearer 인증이 필요합니다. Requires Bearer authentication. 업로드·REST 계약은 [가이드](https://apick.app/dev_guide/subagent)를 확인하세요. See the guide for upload and REST contracts.


## 리퀘오 이전 / Move to REQEO

스킬 판매·실행은 [리퀘오 REQEO](https://reqeo.com/dev_guide/skills)로 이전했습니다. 원격 MCP 주소는 `https://reqeo.com/mcp/skills`입니다. 리퀘오 계정에서 발급한 인증키로 연결하세요. 두 서비스의 계정과 포인트는 별개이며 에이픽 인증키는 전달하지 않습니다. `--server skills`는 이전 안내와 함께 종료합니다. 일반 API·TTS·설치형 에이전트는 계속 지원합니다.

Skill sales and execution have moved to [REQEO](https://reqeo.com/dev_guide/skills). Connect directly to `https://reqeo.com/mcp/skills` with a key from your REQEO account. Accounts and points are separate; APICK credentials are not forwarded. `--server skills` exits with a migration notice. General APIs, TTS and the installed agent remain supported.




## 문서함과 DOCX / Saved documents

웹과 같은 문서함과 구매 이력을 사용합니다. Storage and purchase history are shared with the website.

### `document_create`

빈 문서 또는 양식으로 새 문서를 만들고 문서함에 저장합니다. 무료.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | 선택 / optional | 문서에 표시할 제목, 최대 120자 |
| `form` | `string` | 선택 / optional | 서식 키. 자유 문서는 빈 문자열 |
| `content` | `object` | 선택 / optional | 문서 JSON. type=doc, content에 문단·표·텍스트·서명·도장 이미지(inlineImage)를 넣습니다. 스키마 버전 1 |
| `request_id` | `string` | 필수 / required | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

### `document_list`

보관 중인 내 문서 목록과 보관기한을 확인합니다. 무료.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |


### `document_get`

저장한 문서의 제목·본문·버전을 확인합니다. 무료.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `document_id` | `string` | 필수 / required | 내 문서 ID |

### `document_update`

편집한 문서를 저장합니다. 다른 곳에서 수정되었다면 충돌을 알려 줍니다. 무료.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `document_id` | `string` | 필수 / required | 내 문서 ID |
| `version` | `integer` | 필수 / required | 마지막으로 읽은 문서 버전 |
| `title` | `string` | 선택 / optional | 문서에 표시할 제목, 최대 120자 |
| `form` | `string` | 선택 / optional | 서식 키. 자유 문서는 빈 문자열 |
| `content` | `object` | 선택 / optional | 문서 JSON. type=doc, content에 문단·표·텍스트·서명·도장 이미지(inlineImage)를 넣습니다. 스키마 버전 1 |
| `request_id` | `string` | 필수 / required | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

### `document_delete`

내 문서와 다운로드 파일을 삭제합니다. 삭제한 문서는 복구할 수 없습니다. 무료.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `document_id` | `string` | 필수 / required | 내 문서 ID |

### `document_ai_write`

에이픽에이전트로 문서 초안·양식 채우기·선택 문장 수정을 제안받습니다. 성공한 요청당 20P.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `action` | `string` | 선택 / optional | draft·fill·polish·summarize·expand 중 하나. 기본 draft |
| `text` | `string` | 필수 / required | 작성할 내용 또는 수정 지시, 최대 3,000자 |
| `document` | `object` | 선택 / optional | title·form·content를 포함한 현재 문서 |
| `selection` | `string` | 선택 / optional | 다듬기·요약·확장할 선택 문장 |
| `request_id` | `string` | 필수 / required | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

### `document_quote`

현재 내용의 DOCX 다운로드 가격과 무료 재다운로드 여부를 확인합니다. 무료.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `document_id` | `string` | 필수 / required | 내 문서 ID |
| `version` | `integer` | 필수 / required | 마지막으로 읽은 문서 버전 |

### `document_download`

편집한 문서를 DOCX로 받습니다. 같은 문서의 구매한 내용은 보관기간 내 재다운로드가 무료입니다. 최초 100P, 같은 내용 재다운로드 무료.

Server: `convert` / `all`.

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `document_id` | `string` | 필수 / required | 내 문서 ID |
| `version` | `integer` | 필수 / required | 마지막으로 읽은 문서 버전 |
| `content_hash` | `string` | 필수 / required | 견적 응답의 내용 해시 |
| `request_id` | `string` | 필수 / required | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

AI writing costs 20P per successful public API request. DOCX costs 100P for new output; the same document’s previously purchased content can be downloaded free during retention. Documents expire 14 days after creation, the last actual edit or successful download. Reuse request IDs on retries; send the last read version for updates and the quote’s version and content hash for downloads. AI returns a proposal; apply it with document_update after review.

## 핵심 문서 작성·검증 / Core document workflows

공통 작성·첨부·검증·출력 작업을 웹과 같은 문서에 적용합니다. 작성 단계당 20P, 첨부 대조는 별도 견적의 파일당 20P입니다. 작성 흐름의 총 한도는 최초 `total_max_points`이며 추가 단계가 상속합니다. 문서가 수정되면 다시 검증해야 합니다. 읽지 못한 첨부는 검증 완료로 표시하지 않으며, 검증은 법적 효력이나 개인 사실의 실재를 보증하지 않습니다.

The same document operations are available through REST and MCP. Writing costs 20P per step; attachment review has a separate quote at 20P per file. The initial `total_max_points` caps the writing workflow and is inherited by child steps. Changes invalidate verification. Unread attachments remain unverified; verification does not guarantee legal effect or real-world personal facts.

### `document_quota`

웹 무료 체험과 공개 API의 AI 이용 기준을 확인합니다. 무료.

Check web trial and public API AI usage terms. Free.

입력 없음. / No parameters.

### `document_template`

서식과 선택한 판본의 편집 문서를 불러옵니다. 무료.

Load an editable template and selected edition. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `form` | `string` | 필수 / Yes | 서식 키 / Template key |
| `edition` | `string` | 선택 / No | 판본 ID / Edition ID |

### `document_templates`

핵심 서식의 목적·말투·필수 항목·작성 기준을 검색합니다. 무료.

Search core profiles, purposes, tone, required inputs and writing guidance. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `query` | `string` | 선택 / No | 제목·목적 검색어 / Search by title or purpose |

### `document_assist`

입력 근거에 따른 항목 채우기·선택 문장 수정·서식 추천을 제안받습니다. 성공한 요청당 20P.

Suggest field values, selected-text edits or templates from the supplied material. 20P per successful request.

`history`에 같은 대화의 앞선 말을 넣으면 앞에서 말한 값을 다시 묻지 않고 채웁니다. `document.form`과 다른 서식을 이름으로 요청하면 값을 채우기 전에 `kind: "recommendations"`, `switch: true` 응답으로 전환 여부를 먼저 묻고, 이 확인 응답은 차감하지 않습니다.

Pass earlier turns in `history` so values already given are filled without asking again. If the request names a template different from `document.form`, the tool first asks whether to switch (`kind: "recommendations"`, `switch: true`) without filling values; this confirmation is not charged.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `text` | `string` | 필수 / Yes | 작성 요청, 최대 3,000자 / Writing request, up to 3,000 characters |
| `document` | `object` | 선택 / No | 현재 문서 / Current document object |
| `selection` | `string` | 선택 / No | 수정할 선택 문장 / Selected text to revise |
| `history` | `array` | 선택 / No | 같은 대화의 앞선 말 `[{role, text}]`. `role`은 `user`·`assistant`, 최근 8개·한 말당 1,500자. 근거는 `user` 말만 씁니다 / Earlier turns `[{role, text}]` (`user` or `assistant`), last 8, 1,500 characters each; only `user` turns count as evidence |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_review`

문서의 입력 오류와 확인할 문장을 검토합니다. 외부 사실을 검증했다고 보장하지 않습니다. 성공한 요청당 20P.

Review input errors and claims needing confirmation. This does not guarantee external factual verification. 20P per successful request.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document` | `object` | 필수 / Yes | 검토할 문서 / Current document object |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_attachment_list`

내 문서의 첨부 목록을 확인합니다. 무료.

List attachments belonging to your document. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document_id` | `string` | 필수 / Yes | 내 문서 ID / Your document ID |

### `document_attachment_add`

내 문서에 파일을 추가합니다. 문서당 5개, 파일당 10MB입니다. 무료.

Add an attachment: up to five per document and 10MB per file. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document_id` | `string` | 필수 / Yes | 내 문서 ID / Your document ID |
| `name` | `string` | 필수 / Yes | 확장자를 포함한 파일 이름 / File name including extension |
| `base64` | `string` | 필수 / Yes | 파일의 base64, 최대 10MB / Base64-encoded file, up to 10MB |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_attachment_remove`

내 문서의 지정 첨부를 삭제합니다. 무료.

Remove the selected attachment from your document. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document_id` | `string` | 필수 / Yes | 내 문서 ID / Your document ID |
| `attachment_id` | `string` | 필수 / Yes | 삭제할 첨부 ID / Attachment ID to remove |

### `document_download_bundle`

DOCX와 첨부를 ZIP으로 받습니다. 기존 문서 구매 권리를 사용합니다. 최초 100P, 같은 내용 재다운로드 무료.

Download DOCX and attachments as ZIP using existing document purchase rights. First output costs 100P; repeat downloads of purchased content are free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document_id` | `string` | 필수 / Yes | 내 문서 ID / Your document ID |
| `version` | `integer` | 필수 / Yes | 마지막으로 읽은 문서 버전 / Last read document version |
| `content_hash` | `string` | 필수 / Yes | 견적 응답의 내용 해시 / Content hash from the download quote |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_download_pdf`

현재 문서를 PDF로 받습니다. 기존 문서 구매 권리를 사용합니다. 최초 100P, 같은 내용 재다운로드 무료.

Download PDF using existing document purchase rights. First output costs 100P; repeat downloads of purchased content are free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document_id` | `string` | 필수 / Yes | 내 문서 ID / Your document ID |
| `version` | `integer` | 필수 / Yes | 마지막으로 읽은 문서 버전 / Last read document version |
| `content_hash` | `string` | 필수 / Yes | 견적 응답의 내용 해시 / Content hash from the download quote |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_workflow_quote`

문서 분석 한 단계의 총 견적을 확인합니다. 추가 단계와 다운로드는 별도입니다. 무료.

Quote one writing step or all attachments. Later steps and downloads are separate. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `action` | `string` | 선택 / No | attachment_review이면 첨부 수에 따른 총 견적 / Omit for writing; attachment_review compares every attachment with the saved document |
| `document_id` | `string` | 선택 / No | 첨부 대조 대상 문서 ID / Your document ID; required for attachment review |
| `version` | `integer` | 선택 / No | 첨부 대조 대상 문서 버전 / Last read document version; required for attachment review |

### `document_workflow_start`

최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P.

Submit a job within the approved per-step and total budgets; use the job ID to read its result. Writing costs 20P; attachment review costs 20P per file.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `action` | `string` | 선택 / No | 기본 작성, attachment_review는 저장 문서의 첨부 전체 대조 / Omit for writing; attachment_review compares every attachment with the saved document |
| `document_id` | `string` | 선택 / No | 첨부 대조할 내 문서 ID / Your document ID; required for attachment review |
| `version` | `integer` | 선택 / No | 첨부 대조할 문서 버전 / Last read document version; required for attachment review |
| `text` | `string` | 선택 / No | 작성 요청 또는 추가 답변에는 필수, 최대 20,000자 / Writing request or additional answer; required for writing, up to 20,000 characters |
| `form` | `string` | 선택 / No | 선택한 핵심 서식 키 / Template key |
| `edition` | `string` | 선택 / No | 선택한 판본 ID / Edition ID |
| `max_points` | `integer` | 필수 / Yes | 이 단계의 최대 허용 포인트 / Maximum approved points for this step |
| `total_max_points` | `integer` | 선택 / No | 최초 접수에서 정하는 전체 작성 흐름의 최대 포인트. 생략하면 이 단계 한도와 같으며 후속 단계가 상속합니다. / Initial total workflow cap; defaults to the step cap and is inherited by later steps without increase |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_workflow_get`

내 문서 작업의 상태·확인 질문·초안·검증 결과를 조회합니다. 무료.

Read your job status, questions, draft and verification results. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `job_id` | `string` | 필수 / Yes | 내 문서 작업 ID / Your workflow job ID |

### `document_workflow_answer`

확인 질문에 답변하여 다음 단계를 접수합니다. 새 견적과 최대 포인트가 필요합니다. 견적 승인 후 작성 20P.

Answer questions to submit the next writing step with a new request ID and per-step budget. The original total cap is inherited. 20P after quote approval. Attachment review is accepted only by workflow_start.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `job_id` | `string` | 필수 / Yes | 내 문서 작업 ID / Your workflow job ID |
| `text` | `string` | 필수 / Yes | 작성 요청 또는 추가 답변에는 필수, 최대 20,000자 / Writing request or additional answer; required for writing, up to 20,000 characters |
| `form` | `string` | 선택 / No | 선택한 핵심 서식 키 / Template key |
| `edition` | `string` | 선택 / No | 선택한 판본 ID / Edition ID |
| `max_points` | `integer` | 필수 / Yes | 이 단계의 최대 허용 포인트 / Maximum approved points for this step |
| `total_max_points` | `integer` | 선택 / No | 최초 접수에서 정하는 전체 작성 흐름의 최대 포인트. 생략하면 이 단계 한도와 같으며 후속 단계가 상속합니다. / Initial total workflow cap; defaults to the step cap and is inherited by later steps without increase |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_workflow_apply`

작업에서 제안한 초안을 내 문서함에 저장합니다. 무료.

Save the proposed writing draft to your document library. Attachment-review jobs cannot be applied as drafts. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `job_id` | `string` | 필수 / Yes | 내 문서 작업 ID / Your workflow job ID |
| `request_id` | `string` | 필수 / Yes | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 / Idempotency key; UUID recommended. Reuse the identical value and body on retry |

### `document_workflow_cancel`

미완료 작업을 취소하고 예약 포인트를 반환합니다. 무료.

Cancel unfinished work and return reserved points. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `job_id` | `string` | 필수 / Yes | 내 문서 작업 ID / Your workflow job ID |

### `document_verify`

저장된 문서를 입력 근거 및 필수 항목·계산 규칙과 대조합니다. 확인 불가를 구분합니다. 무료.

Compare the current document with supplied evidence and required-field/calculation rules. Unverifiable items remain distinct. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document_id` | `string` | 필수 / Yes | 내 문서 ID / Your document ID |
| `version` | `integer` | 필수 / Yes | 마지막으로 읽은 문서 버전 / Last read document version |

### `document_finalize`

현재 버전의 검증에서 차단 항목이 없을 때만 완성본으로 확정합니다. 무료.

Finalize only if verification for the current version contains no blocking issues. Free.

| 입력 / Parameter | 형식 / Type | 필수 / Required | 설명 / Description |
|---|---|---|---|
| `document_id` | `string` | 필수 / Yes | 내 문서 ID / Your document ID |
| `version` | `integer` | 필수 / Yes | 마지막으로 읽은 문서 버전 / Last read document version |
| `verification_hash` | `string` | 필수 / Yes | 직전 검증 응답의 검증 해시 / Verification hash returned for this document version |

<!-- inventory:start (generated from live tools/list, 2026-12-25) -->

## Complete inventory / 전체 Tool 목록 (956)

Every tool exposed by `https://apick.app/mcp/all`, grouped by domain server. Required inputs are listed; see `tools/list` for the full JSON Schema of each tool.
`https://apick.app/mcp/all` 이 제공하는 모든 Tool 을 분야 서버별로 정리했습니다. 필수 입력만 적었으며, 전체 입력 스키마는 `tools/list` 로 확인합니다.

### Business & Commerce · 사업자 · 커머스 (`/mcp/business`, 729)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `biz_detail` | 사업자 정보 조회 | Look up general status information of a Korean business by its 10-digit business registration number. | `biz_no` |
| `venture_biz_info` | 벤처기업 정보조회 | Look up venture company information of a Korean business, including financial statements and investment data. | `biz_no` |
| `ecommerce_registration` | 통신판매업 신고 조회 | Look up every e-commerce (mail-order) business registration filed by a Korean business: registration number, trade name, representative, operating status, filing date, filing office and address. Active registrations come first. | `biz_no` |
| `land_rt_price` | 부동산 실거래가 조회 | Look up real estate transaction price records in Korea by region, property type, and year. | `addr1`, `addr2`, `type`, `year` |
| `req_pccc` | 개인통관고유부호 인증 요청 | Request simple authentication (KakaoTalk, Toss, PASS, etc.) to retrieve a Korean Personal Customs Clearance Code (PCCC). | `name`, `birthday`, `phone`, `provider` |
| `get_pccc` | 개인통관고유부호 조회 | Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc 로 받은 tx_id 를 입력하면 처리 상태를 확인합니다. | `tx_id` |
| `get_car_flooding` | 차량 침수차 여부 조회 | Check whether a Korean vehicle has a flood damage record, by VIN or license plate number. | `type`, `value` |
| `get_car_scrap` | 차량 폐차사고처리 여부 조회 | Check whether a Korean vehicle has a scrap/total-loss accident record, by VIN or license plate number. | `type`, `value` |
| `vehicle_model_info` | 차종별 차량정보 조회 | Look up specifications of a Korean-market vehicle model (passenger cars and motorcycles/scooters) by brand, model name, model year and trim. | — |
| `vehicle_catalog` | 차량목록 조회 | List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes when known. | — |
| `vehicle_parts` | 차량 적용부품 조회 | Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year. | `model` |
| `vehicle_part` | 부품 품번 조회 | Look up a vehicle part and the vehicles it fits by OEM part number. OEM 품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건), 구조화된 적용성(연식 범위·엔진·바디·트림)을 조회합니다. | `partNo` |
| `vehicle_vin` | 차대번호(VIN) 해석 | Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17자리 차대번호(VIN)의 제조사·제조국·연식과 제원의 후보 차량을 로컬 규칙으로 해석합니다. | `vin` |
| `vehicle_maintenance_kit` | 정비 소모품 키트 조회 | Look up a maintenance consumable parts kit for a Korean-market vehicle in one call. | `model` |
| `vehicle_part_fit` | 차량 부품 적용성 확인 | Check whether an OEM part number fits a specific vehicle using structured fitment data. | `partNo`, `model` |
| `vehicle_emission` | 배출가스 인증정보 조회 | Look up Korean vehicle emission certification details by emission certification number. | `cert_no` |
| `vehicle_recall` | 자동차 리콜 대상 조회 | Check whether a Korean vehicle is subject to recalls or free repair campaigns by plate number or VIN. | — |
| `hipass_unpaid` | 하이패스 미납 여부 조회 | Check whether a Korean vehicle has unpaid expressway (Hi-pass) tolls by plate number. | `car_no` |
| `vehicle_tax_calc` | 자동차세 계산 | Calculate the annual Korean automobile tax from vehicle type, displacement, age and business use. | — |
| `parcel_tracking` | 택배 배송조회 | Track a Korean parcel in real time by carrier code and tracking number. | `carrier`, `trackingNumber` |
| `parcel_tracking_auto` | 택배 배송조회(자동) | Track a Korean parcel in real time with automatic carrier detection from the tracking number alone. | `trackingNumber` |
| `check_email_valid` | 이메일 유효성 검사 | Validate email syntax, MX availability, and free or disposable domain status. | `email` |
| `email_risk_batch` | 이메일 위험도 일괄 검사 | Check up to 100 emails at once and return syntax, disposable, free, role-account flags and a risk level for each. | `emails` |
| `check_phone_valid` | 전화번호 유효성 검사 | Validate and format a phone number and check the carrier and line type. | `number` |
| `check_spam_number` | 스팸/광고/범죄 전화번호 조회 | Check whether a phone number has been reported for spam, advertising, or criminal use in Korea. | `number` |
| `holiday_info` | 공휴일 조회 | Look up Korean public holidays for a given year and month. | `year`, `month` |
| `search_juso` | 도로명주소 조회 | Search Korean road-name addresses by keyword. | `juso` |
| `info` | 계정 정보 조회 | Check your APICK account balance and status. | — |
| `bid_notice` | 입찰 기회 분석 | Analyze Korean public-sector bid notices: budget bands, agencies, industries, closing urgency and largest opportunities. | — |
| `bid_award` | 낙찰 경쟁 분석 | Analyze Korean public-sector award results: success-rate distribution and averages, winner concentration, low-rate notices. | — |
| `debarred_company` | 부정당제재 업체 조회 | Check whether a Korean business registration number currently has active debarment sanctions in public procurement, with sanction details. | `bizno` |
| `dart_disclosure` | 공시 이벤트 분석 | Analyze Korean corporate disclosures into event types, per-company density and high-risk timelines. | — |
| `dart_company` | 기업 스냅샷 | Build a Korean company snapshot: profile with listing status and age, recent 90-day disclosure events and risk flags. | — |
| `dart_financials` | 재무 건전성 분석 | Compute Korean company financial health: margins, debt and current ratios, ROE/ROA, year-over-year growth and distress flags. | `bsnsYear` |
| `dart_financial_trend` | 재무 추이 분석 | Analyze multi-year Korean company financial trends: yearly revenue, profit, assets, debt and equity, ratios, revenue CAGR and consecutive loss signals. | — |
| `dart_ownership` | 주주·임원·자사주 현황 | Summarize Korean company ownership and governance: largest shareholder and related-party stakes, executive composition, share totals and treasury stock movements. | — |
| `dart_company_report` | 기업 종합 리포트 | Build a Korean company due-diligence report: profile, recent 90-day disclosures, multi-year financial trend, ownership and governance, risk signals, checklist and supporting references. | — |
| `corp_finance` | 기업 재무정보 | Get a company financial package by corporate registration number and year. | `crno` |
| `rtms_trade` | 매매 시장 분석 | Analyze Korean apartment sale transactions into per-complex and per-area price statistics, direct-deal and cancellation shares, and price outliers. | `lawdCd`, `dealYmd` |
| `rtms_rent` | 전월세 시장 분석 | Analyze Korean rent transactions into jeonse share, deposit and monthly-rent bands, annual-rent-to-deposit ratio, renewal share, and jeonse ratio against same-complex sale prices. | `lawdCd`, `dealYmd` |
| `public_price` | 공시가격 추이 분석 | Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU의 공시가격을 여러 연도로 모아 연도별 변동률·연평균 변동률(CAGR)·추세·최고/최저를 분석합니다. | `pnu`, `stdrYear` |
| `land_info` | 토지 종합 분석 | Analyze a Korean parcel: characteristics, land-use plan, official land price history with change rates and CAGR, regulation conflicts. | — |
| `bldrgst` | 건축물대장 조회 | Look up a Korean building register by parcel number or lot address. | — |
| `court_auction` | 법원 경매 사건 조회 | Look up a Korean court auction case by case number and court. | `case_no`, `court` |
| `court_auction_search` | 법원 경매 목록 검색 | Search upcoming Korean court auction items by court, property kind, region, sale date and minimum bid price. | — |
| `court_auction_changes` | 법원 경매 신규·변경 피드 | Get Korean court auction items that are new or changed since a given time, in change order. | — |
| `court_auction_address` | 법원 경매 주소 역조회 | Find Korean court auction items by address. | `address` |
| `court_auction_estimate` | 법원 경매 예상 낙찰가 | Estimate the likely winning bid range from appraisal price, failed count and comparable court auction sales. | — |
| `court_auction_stats` | 법원 경매 지역·용도 통계 | Aggregate Korean court auction sale rate, failed rate and bid ratio by region, property kind and period. | — |
| `court_auction_market` | 법원 경매 시세 비교 | Compare a court auction appraisal and minimum price with recent real transaction medians in the same district and property type. | — |
| `court_auction_rights` | 법원 경매 권리관계 요약 | Summarize Korean court auction distribution claims, interested persons, related cases and risk signals. | `court`, `case_no` |
| `court_auction_report` | 법원 경매 종합 보고서 | One court auction report combining estimated winning bid, regional stats, market comparison and rights summary. | — |
| `court_auction_ai` | 법원 경매 AI 분석 | AI analysis of one court auction item: summary, points to note, risk factors and things to check, built from the item data and rights summary. | — |
| `court_auction_bid_calc` | 법원 경매 입찰가 계산 | Calculate break-even bid price and expected gain for a Korean court auction item from your cost assumptions. | `acquisition_price` |
| `court_auction_batch` | 법원 경매 대량 일괄 분석 | Batch-analyze up to 100 Korean court auction items by address or case numbers. | `items` |
| `court_auction_brief` | 법원 경매 고객 브리핑 | Build a one-page client brief from a Korean court auction report in JSON, text or HTML. | — |
| `court_auction_recommend` | 법원 경매 조건 맞춤 추천 | Score Korean court auction items by strategy and refine the top five with expected price and bid calculation. | — |
| `court_auction_compare` | 법원 경매 물건 비교 분석 | Compare two to five Korean court auction items side by side with estimates, market references, bid calculations and optional rights. | `items` |
| `court_auction_investment` | 법원 경매 수익형 투자·대출 분석 | Calculate LTV, loan amortization, NOI, cap rate, DSCR, IRR, break-even and sensitivity for a Korean court auction investment. | `acquisition_price` |
| `court_auction_market_report` | 법원 경매 시장 리포트 | Build a Korean court auction market report by region, property kind and period with period-over-period change, monthly trend and highlights. | — |
| `registry_doc_verify` | 등기·증명서 발급확인 | Verify an issued Korean registration certificate by the verification number printed on it. | `issue_no` |
| `registry_pdf_parse` | 등기부등본 PDF 분석 | Extract structured JSON from a Korean real estate or corporate registry certificate PDF. | `pdf_url` |
| `geocode` | 주소·필지 입지 분석 | Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative codes, official land price per square meter and coordinate. | — |
| `tax_cert_verify` | 국세 증명서 원본 확인 | Verify a Korean tax certificate by the issuance number printed on it. | `cert_no`, `txpr_no` |
| `tax_invoice_third_party_check` | 전자세금계산서 발급사실 확인 | Verify the issuance of a Korean electronic tax invoice or e-statement (제3자 발급사실 조회). | `splr_no`, `dmnr_no`, `etan`, `wrt_dt`, `sum_amt` |
| `std_price_commercial` | 상가·오피스텔 기준시가 | Look up the official standard price of a commercial building unit or officetel in Korea by address. | — |
| `building_std_value` | 건축물 시가표준액 조회 | Look up the local-tax standard market price of a building unit (officetel, commercial unit, office) in Korea by address or PNU. | — |
| `house_market_value` | 주택 시가인정액 조회 | Look up the recognized market value of a Korean house unit by address or PNU and base date. | `base_date` |
| `property_trade_cases` | 부동산 거래사례 조회 | Look up Korean real-estate sale cases by address or PNU and property type. | `property_type` |
| `app_reviews` | 앱 리뷰 조회 | Get iOS app metadata and customer reviews by numeric app id. | `appId` |
| `geo_standardize` | 주소 표준화·코드 변환 | Normalize a Korean address into standard jibun/road text, administrative codes, coordinates and postal code in one response. | — |
| `geo_batch_geocode` | 대량 주소 좌표 변환 | Geocode a list of Korean addresses at once, deduplicating repeats and summarizing successes and failures. | `addresses` |
| `geo_reverse` | 좌표→주소·행정구역 | Convert coordinates into jibun and road addresses, postal code and administrative codes. | — |
| `geo_address_search` | 주소 검색·정규화 | Search Korean road-name and jibun addresses and return standardized text, parcel number, region code and coordinates. | `query` |
| `geo_place_search` | 장소 검색·거리 정렬 | Search places by name and enrich each result with category hierarchy, addresses, distance and bearing from an origin. | `query` |
| `geo_admin_code` | 행정구역 코드 조회 | Extract administrative names and codes (sido, sigungu, eupmyeondong, admin dong, lawd code) from an address or coordinates. | — |
| `geo_compare_address` | 주소 동일성 판정 | Decide whether two Korean addresses refer to the same parcel or building, with distance and text similarity. | `addressA`, `addressB` |
| `geo_measure` | 좌표 거리·면적 측량 | Measure segment distances, bearings, total length, polygon area, perimeter, centroid and bounding box from a coordinate list. | `coordinates` |
| `geo_geojson_analyze` | GeoJSON 면적·포함 분석 | Compute area, perimeter, centroid and bounding box of GeoJSON, check whether a point is inside, and return a simplified boundary. GeoJSON 의 면적·둘레·중심점·경계 상자를 계산하고, 지정점 포함 여부와 단순화 경계를 돌려줍니다. | `geojson` |
| `geo_address_quality` | 주소 품질 진단 | Score a list of Korean addresses for validity and completeness, grade them, and suggest alternatives for addresses that fail. | `addresses` |
| `geo_address_autocomplete` | 주소 자동완성 | Return ranked Korean address candidates for a partial input, merging road-name and jibun results. | `query` |
| `geo_district_boundary` | 행정구역 경계·면적 분석 | Look up an administrative district boundary and compute its area, perimeter, centroid and bounding box with an optional simplified GeoJSON. | `query` |
| `geo_neighborhood` | 주변 생활시설 분석 | Analyze daily-life facilities around an address or coordinate by category, with nearest lists and average distance within a radius. | — |
| `geo_site_score` | 입지 종합 점수 | Score an address or coordinate for site selection by combining daily-infrastructure accessibility, category diversity and address confidence into a 0-100 score with components and grade. | — |
| `geo_address_cleanup` | 주소록 중복·권역 정비 | Group an address list into real sites and report duplicate rate, district distribution and unmatched addresses with alternatives. | `addresses` |
| `lease_safety_check` | 전세·임대차 안전 점검 | Check lease safety in Korea by combining registry risk with official price, market trades and building register. | — |
| `counterparty_compliance_report` | 거래처 컴플라이언스 리포트 | Build a counterparty compliance report for a Korean company. | — |
| `req_cash_receipt_deduction` | 현금영수증 소득공제 내역 인증 요청 | 현금영수증 소득공제 내역을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_cash_receipt_deduction` | 현금영수증 소득공제 내역 결과 | req_cash_receipt_deduction의 transactionId로 승인 상태와 현금영수증 소득공제 내역 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_tax_return_history` | 국세 신고내역 조회 인증 요청 | 국세 신고내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_tax_return_history` | 국세 신고내역 조회 결과 | req_tax_return_history의 transactionId로 승인 상태와 국세 신고내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_employment` | 재직·보험료 확인 인증 요청 | 재직·보험료 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_employment` | 재직·보험료 확인 결과 | req_employment의 transactionId로 승인 상태와 재직·보험료 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_personal_income` | 금융소득(이자·배당) 조회 인증 요청 | 금융소득(이자·배당) 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_personal_income` | 금융소득(이자·배당) 조회 결과 | req_personal_income의 transactionId로 승인 상태와 금융소득(이자·배당) 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_join_history` | 국민연금 가입내역 조회 인증 요청 | 국민연금 가입내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_join_history` | 국민연금 가입내역 조회 결과 | req_nps_join_history의 transactionId로 승인 상태와 국민연금 가입내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_deduction_cert` | 국민연금 소득공제용 납부확인서 인증 요청 | 국민연금 소득공제용 납부확인서를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_deduction_cert` | 국민연금 소득공제용 납부확인서 결과 | req_nps_deduction_cert의 transactionId로 승인 상태와 국민연금 소득공제용 납부확인서 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_career_history` | 국민연금 경력 이력 조회 인증 요청 | 국민연금 경력 이력 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_career_history` | 국민연금 경력 이력 조회 결과 | req_nps_career_history의 transactionId로 승인 상태와 국민연금 경력 이력 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_join_cert` | 국민연금 가입자 가입증명 발급 인증 요청 | 국민연금 가입자 가입증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_join_cert` | 국민연금 가입자 가입증명 발급 결과 | req_nps_join_cert의 transactionId로 승인 상태와 국민연금 가입자 가입증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_career_cert` | 국민연금 연금산정용 가입내역 확인서 발급 인증 요청 | 국민연금 연금산정용 가입내역 확인서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_career_cert` | 국민연금 연금산정용 가입내역 확인서 발급 결과 | req_nps_career_cert의 transactionId로 승인 상태와 국민연금 연금산정용 가입내역 확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_lump_sum_cert` | 국민연금 일시금 지급내역 발급 인증 요청 | 국민연금 일시금 지급내역 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_lump_sum_cert` | 국민연금 일시금 지급내역 발급 결과 | req_nps_lump_sum_cert의 transactionId로 승인 상태와 국민연금 일시금 지급내역 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_rehabilitation_cert` | 국민연금 개인회생 신청용 확인서 발급 인증 요청 | 국민연금 개인회생 신청용 확인서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_rehabilitation_cert` | 국민연금 개인회생 신청용 확인서 발급 결과 | req_nps_rehabilitation_cert의 transactionId로 승인 상태와 국민연금 개인회생 신청용 확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_pension_tax_cert` | 국민연금 연금소득 원천징수영수증 발급 인증 요청 | 국민연금 연금소득 원천징수영수증 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_pension_tax_cert` | 국민연금 연금소득 원천징수영수증 발급 결과 | req_nps_pension_tax_cert의 transactionId로 승인 상태와 국민연금 연금소득 원천징수영수증 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_pension_payment_cert` | 국민연금 수급증명서 재발급 인증 요청 | 국민연금 수급증명서 재발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_pension_payment_cert` | 국민연금 수급증명서 재발급 결과 | req_nps_pension_payment_cert의 transactionId로 승인 상태와 국민연금 수급증명서 재발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_member_cert` | 국민연금 가입자증명서 발급 인증 요청 | 국민연금 가입자증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_member_cert` | 국민연금 가입자증명서 발급 결과 | req_nps_member_cert의 transactionId로 승인 상태와 국민연금 가입자증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_paid_cert` | 국민연금보험료 납부확인서 발급 인증 요청 | 국민연금보험료 납부확인서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_paid_cert` | 국민연금보험료 납부확인서 발급 결과 | req_nps_paid_cert의 transactionId로 승인 상태와 국민연금보험료 납부확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_contribution_unpaid_cert` | 국민연금보험료 미납증명 발급 인증 요청 | 국민연금보험료 미납증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_contribution_unpaid_cert` | 국민연금보험료 미납증명 발급 결과 | req_nps_contribution_unpaid_cert의 transactionId로 승인 상태와 국민연금보험료 미납증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_driving_license` | 운전면허 조회 인증 요청 | 운전면허 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_driving_license` | 운전면허 조회 결과 | req_driving_license의 transactionId로 승인 상태와 운전면허 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_health_checkup` | 국가 건강검진 결과 조회 인증 요청 | 국가 건강검진 결과 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_health_checkup` | 국가 건강검진 결과 조회 결과 | req_health_checkup의 transactionId로 승인 상태와 국가 건강검진 결과 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_income_cert_bundle` | 소득 증빙서류 통합발급 인증 요청 | 소득 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `year`, `use_purpose`, `submit_to`, `delivery` |
| `get_income_cert_bundle` | 소득 증빙서류 통합발급 결과 | req_income_cert_bundle의 transactionId로 승인 상태와 소득 증빙서류 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_business_cert_bundle` | 사업자 증빙서류 통합발급 인증 요청 | 사업자 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year`, `use_purpose`, `submit_to`, `delivery` |
| `get_business_cert_bundle` | 사업자 증빙서류 통합발급 결과 | req_business_cert_bundle의 transactionId로 승인 상태와 사업자 증빙서류 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_nps_bundle` | 국민연금 통합조회 인증 요청 | 국민연금 통합조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_bundle` | 국민연금 통합조회 결과 | req_nps_bundle의 transactionId로 승인 상태와 국민연금 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_hometax_bundle` | 개인 국세 통합조회 인증 요청 | 개인 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. | `name`, `birthDate`, `phone`, `authProvider`, `products` |
| `get_hometax_bundle` | 개인 국세 통합조회 결과 | req_hometax_bundle의 transactionId로 승인 상태와 개인 국세 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_hometax_biz_bundle` | 사업자 국세 통합조회 인증 요청 | 사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. | `name`, `birthDate`, `phone`, `authProvider`, `products`, `business_no` |
| `get_hometax_biz_bundle` | 사업자 국세 통합조회 결과 | req_hometax_biz_bundle의 transactionId로 승인 상태와 사업자 국세 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_efine_bundle` | 교통민원 통합조회 인증 요청 | 교통민원 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. | `name`, `birthDate`, `phone`, `authProvider`, `products`, `rrn` |
| `get_efine_bundle` | 교통민원 통합조회 결과 | req_efine_bundle의 transactionId로 승인 상태와 교통민원 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. | `transactionId` |
| `req_building_register` | 건축물대장 등본 발급 접수 | 건축물대장 등본 발급을 접수합니다. | `address`, `ledgerSe` |
| `get_building_register` | 건축물대장 등본 발급 결과 | req_building_register의 transactionId 로 건축물대장 등본 발급 결과를 조회합니다. COLLECTING 이면 문서를 준비 중이니 잠시 뒤 같은 ID 로 다시 조회하세요(5초→10초→20초→30초 간격). | `transactionId` |
| `req_efine_penalty_points` | 운전면허 벌점 조회 인증 요청 | 운전면허 벌점 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_penalty_points` | 운전면허 벌점 조회 결과 | req_efine_penalty_points의 transactionId로 승인 상태와 운전면허 벌점 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_muin_list` | 무인단속내역 조회 인증 요청 | 무인단속내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_muin_list` | 무인단속내역 조회 결과 | req_efine_muin_list의 transactionId로 승인 상태와 무인단속내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_basic` | 기본증명서 발급 인증 요청 | 기본증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_basic` | 기본증명서 발급 결과 | req_family_cert_basic의 transactionId로 승인 상태와 기본증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_family` | 가족관계증명서 발급 인증 요청 | 가족관계증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_family` | 가족관계증명서 발급 결과 | req_family_cert_family의 transactionId로 승인 상태와 가족관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_marriage` | 혼인관계증명서 발급 인증 요청 | 혼인관계증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_marriage` | 혼인관계증명서 발급 결과 | req_family_cert_marriage의 transactionId로 승인 상태와 혼인관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_basic_detail` | 기본증명서 상세 발급 인증 요청 | 기본증명서 상세 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_basic_detail` | 기본증명서 상세 발급 결과 | req_family_cert_basic_detail의 transactionId로 승인 상태와 기본증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_family_detail` | 가족관계증명서 상세 발급 인증 요청 | 가족관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_family_detail` | 가족관계증명서 상세 발급 결과 | req_family_cert_family_detail의 transactionId로 승인 상태와 가족관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_marriage_detail` | 혼인관계증명서 상세 발급 인증 요청 | 혼인관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_marriage_detail` | 혼인관계증명서 상세 발급 결과 | req_family_cert_marriage_detail의 transactionId로 승인 상태와 혼인관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_adoption` | 입양관계증명서 발급 인증 요청 | 입양관계증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_adoption` | 입양관계증명서 발급 결과 | req_family_cert_adoption의 transactionId로 승인 상태와 입양관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_adoption_detail` | 입양관계증명서 상세 발급 인증 요청 | 입양관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_adoption_detail` | 입양관계증명서 상세 발급 결과 | req_family_cert_adoption_detail의 transactionId로 승인 상태와 입양관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_full_adoption` | 친양자입양관계증명서 발급 인증 요청 | 친양자입양관계증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_full_adoption` | 친양자입양관계증명서 발급 결과 | req_family_cert_full_adoption의 transactionId로 승인 상태와 친양자입양관계증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_full_adoption_detail` | 친양자입양관계증명서 상세 발급 인증 요청 | 친양자입양관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_full_adoption_detail` | 친양자입양관계증명서 상세 발급 결과 | req_family_cert_full_adoption_detail의 transactionId로 승인 상태와 친양자입양관계증명서 상세 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_nhis_payment_certificate` | 건강보험료 납부확인서 발급 인증 요청 | 건강보험료 납부확인서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nhis_payment_certificate` | 건강보험료 납부확인서 발급 결과 | req_nhis_payment_certificate의 transactionId로 승인 상태와 건강보험료 납부확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_license_info` | 운전면허 보유·상태 조회 인증 요청 | 운전면허 보유·상태 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_license_info` | 운전면허 보유·상태 조회 결과 | req_efine_license_info의 transactionId로 승인 상태와 운전면허 보유·상태 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_license_suspension` | 운전면허 정지기간 조회 인증 요청 | 운전면허 정지기간 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_license_suspension` | 운전면허 정지기간 조회 결과 | req_efine_license_suspension의 transactionId로 승인 상태와 운전면허 정지기간 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_license_incapacity` | 운전면허 결격기간 조회 인증 요청 | 운전면허 결격기간 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_license_incapacity` | 운전면허 결격기간 조회 결과 | req_efine_license_incapacity의 transactionId로 승인 상태와 운전면허 결격기간 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_international_license` | 국제운전면허 발급 조회 인증 요청 | 국제운전면허 발급 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_international_license` | 국제운전면허 발급 조회 결과 | req_efine_international_license의 transactionId로 승인 상태와 국제운전면허 발급 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_fine_unpaid` | 교통 미납과태료 조회 인증 요청 | 교통 미납과태료 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_fine_unpaid` | 교통 미납과태료 조회 결과 | req_efine_fine_unpaid의 transactionId로 승인 상태와 교통 미납과태료 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_fine_paid` | 교통 기납과태료 조회 인증 요청 | 교통 기납과태료 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_fine_paid` | 교통 기납과태료 조회 결과 | req_efine_fine_paid의 transactionId로 승인 상태와 교통 기납과태료 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_penalty_unpaid` | 교통 미납범칙금 조회 인증 요청 | 교통 미납범칙금 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_penalty_unpaid` | 교통 미납범칙금 조회 결과 | req_efine_penalty_unpaid의 transactionId로 승인 상태와 교통 미납범칙금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_penalty_paid` | 교통 기납범칙금 조회 인증 요청 | 교통 기납범칙금 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_penalty_paid` | 교통 기납범칙금 조회 결과 | req_efine_penalty_paid의 transactionId로 승인 상태와 교통 기납범칙금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_violation_check` | 교통법규 위반 사실확인 요청 조회 인증 요청 | 교통법규 위반 사실확인 요청 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_violation_check` | 교통법규 위반 사실확인 요청 조회 결과 | req_efine_violation_check의 transactionId로 승인 상태와 교통법규 위반 사실확인 요청 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_efine_accident_confirm` | 교통사고 사실확인원 대상 조회 인증 요청 | 교통사고 사실확인원 대상 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_efine_accident_confirm` | 교통사고 사실확인원 대상 조회 결과 | req_efine_accident_confirm의 transactionId로 승인 상태와 교통사고 사실확인원 대상 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_cash_receipt_issue` | 현금영수증 발급 인증 요청 | 현금영수증 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `receipt_no`, `amount`, `idempotency_key` |
| `get_cash_receipt_issue` | 현금영수증 발급 결과 | req_cash_receipt_issue의 transactionId로 승인 상태와 현금영수증 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_cash_receipt_cancel` | 현금영수증 취소 인증 요청 | 현금영수증 취소를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `approval_no`, `receipt_no` |
| `get_cash_receipt_cancel` | 현금영수증 취소 결과 | req_cash_receipt_cancel의 transactionId로 승인 상태와 현금영수증 취소 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_cash_receipt_amend` | 현금영수증 정정 인증 요청 | 현금영수증 정정을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `approval_no`, `receipt_no`, `amount` |
| `get_cash_receipt_amend` | 현금영수증 정정 결과 | req_cash_receipt_amend의 transactionId로 승인 상태와 현금영수증 정정 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_cash_receipt_list` | 현금영수증 발급내역 조회 인증 요청 | 현금영수증 발급내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_cash_receipt_list` | 현금영수증 발급내역 조회 결과 | req_cash_receipt_list의 transactionId로 승인 상태와 현금영수증 발급내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_income_by_payer` | 일용·간이·용역 소득내역 인증 요청 | 일용·간이·용역 소득내역을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_income_by_payer` | 일용·간이·용역 소득내역 결과 | req_income_by_payer의 transactionId로 승인 상태와 일용·간이·용역 소득내역 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_income_data_check` | 소득자료 확인 인증 요청 | 소득자료 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_income_data_check` | 소득자료 확인 결과 | req_income_data_check의 transactionId로 승인 상태와 소득자료 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_withholding_submit_history` | 지급명세서 제출내역조회 인증 요청 | 지급명세서 제출내역조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_withholding_submit_history` | 지급명세서 제출내역조회 결과 | req_withholding_submit_history의 transactionId로 승인 상태와 지급명세서 제출내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_wage_income_statement` | 근로소득지급명세서 조회 인증 요청 | 근로소득지급명세서 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_wage_income_statement` | 근로소득지급명세서 조회 결과 | req_wage_income_statement의 transactionId로 승인 상태와 근로소득지급명세서 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_tax_payment_history` | 국세 납부·환급·체납조회 인증 요청 | 국세 납부·환급·체납조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_tax_payment_history` | 국세 납부·환급·체납조회 결과 | req_tax_payment_history의 transactionId로 승인 상태와 국세 납부·환급·체납조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_local_tax_payment` | 지방세 납부·환급조회 인증 요청 | 지방세 납부·환급조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_local_tax_payment` | 지방세 납부·환급조회 결과 | req_local_tax_payment의 transactionId로 승인 상태와 지방세 납부·환급조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_police_penalty` | 기납 과태료·범칙금 조회 인증 요청 | 기납 과태료·범칙금 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_police_penalty` | 기납 과태료·범칙금 조회 결과 | req_police_penalty의 transactionId로 승인 상태와 기납 과태료·범칙금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_mortgage_loan` | 주택담보대출 조회 인증 요청 | 주택담보대출 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_mortgage_loan` | 주택담보대출 조회 결과 | req_mortgage_loan의 transactionId로 승인 상태와 주택담보대출 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_housing_refund_balance` | 주택자금대출 보증료 미환급금 조회 인증 요청 | 주택자금대출 보증료 미환급금 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_housing_refund_balance` | 주택자금대출 보증료 미환급금 조회 결과 | req_housing_refund_balance의 transactionId로 승인 상태와 주택자금대출 보증료 미환급금 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_housing_pension_balance` | 주택연금 보증잔액 조회 인증 요청 | 주택연금 보증잔액 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_housing_pension_balance` | 주택연금 보증잔액 조회 결과 | req_housing_pension_balance의 transactionId로 승인 상태와 주택연금 보증잔액 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_housing_loan_stage` | 주택금융 대출진행단계 조회 인증 요청 | 주택금융 대출진행단계 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_housing_loan_stage` | 주택금융 대출진행단계 조회 결과 | req_housing_loan_stage의 transactionId로 승인 상태와 주택금융 대출진행단계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_mortgage_application` | 모기지론 신청결과 조회 인증 요청 | 모기지론 신청결과 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_mortgage_application` | 모기지론 신청결과 조회 결과 | req_mortgage_application의 transactionId로 승인 상태와 모기지론 신청결과 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_parking_fine_target` | 주정차 과태료 납부 대상 확인 인증 요청 | 주정차 과태료 납부 대상 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_parking_fine_target` | 주정차 과태료 납부 대상 확인 결과 | req_parking_fine_target의 transactionId로 승인 상태와 주정차 과태료 납부 대상 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_confirm_verify` | 자격 확인서 진위확인 인증 요청 | 자격 확인서 진위확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `docNo` |
| `get_confirm_verify` | 자격 확인서 진위확인 결과 | req_confirm_verify의 transactionId로 승인 상태와 자격 확인서 진위확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_power_bill` | 전기요금 납부내역 조회 인증 요청 | 전기요금 납부내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `customerNo` |
| `get_power_bill` | 전기요금 납부내역 조회 결과 | req_power_bill의 transactionId로 승인 상태와 전기요금 납부내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_employment_insurance_burden` | 고용·산재보험 사업장 부과내역 조회 인증 요청 | 고용·산재보험 사업장 부과내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `bizRegNo` |
| `get_employment_insurance_burden` | 고용·산재보험 사업장 부과내역 조회 결과 | req_employment_insurance_burden의 transactionId로 승인 상태와 고용·산재보험 사업장 부과내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_gwangju_water_bill` | 광주 상수도요금 전자고지 신청 결과 조회 인증 요청 | 광주 상수도요금 전자고지 신청 결과 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `receiptNo` |
| `get_gwangju_water_bill` | 광주 상수도요금 전자고지 신청 결과 조회 결과 | req_gwangju_water_bill의 transactionId로 승인 상태와 광주 상수도요금 전자고지 신청 결과 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_tech_cert_verify` | 국가기술자격증 진위확인 인증 요청 | 국가기술자격증 진위확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `certNo` |
| `get_tech_cert_verify` | 국가기술자격증 진위확인 결과 | req_tech_cert_verify의 transactionId로 승인 상태와 국가기술자격증 진위확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_social_insurance_workplace` | 사업장 4대 사회보험료 조회 인증 요청 | 사업장 4대 사회보험료 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `unifiedNo` |
| `get_social_insurance_workplace` | 사업장 4대 사회보험료 조회 결과 | req_social_insurance_workplace의 transactionId로 승인 상태와 사업장 4대 사회보험료 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_nhis_premium_status` | 건강·연금보험료 납부 현황 조회 인증 요청 | 건강·연금보험료 납부 현황 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nhis_premium_status` | 건강·연금보험료 납부 현황 조회 결과 | req_nhis_premium_status의 transactionId로 승인 상태와 건강·연금보험료 납부 현황 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_nhis_premium_arrears_check` | 건강·연금보험료 체납 확인 인증 요청 | 건강·연금보험료 체납 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nhis_premium_arrears_check` | 건강·연금보험료 체납 확인 결과 | req_nhis_premium_arrears_check의 transactionId로 승인 상태와 건강·연금보험료 체납 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_accident_free_7y` | 7년 무사고 조회 인증 요청 | 7년 무사고 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_accident_free_7y` | 7년 무사고 조회 결과 | req_accident_free_7y의 transactionId로 승인 상태와 7년 무사고 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_franchise_sales_total` | 가맹점 매출내역 누계 조회 인증 요청 | 가맹점 매출내역 누계 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `bizNo` |
| `get_franchise_sales_total` | 가맹점 매출내역 누계 조회 결과 | req_franchise_sales_total의 transactionId로 승인 상태와 가맹점 매출내역 누계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_biz_purchase_total` | 사업자 매입내역 누계 조회 인증 요청 | 사업자 매입내역 누계 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `bizNo` |
| `get_biz_purchase_total` | 사업자 매입내역 누계 조회 결과 | req_biz_purchase_total의 transactionId로 승인 상태와 사업자 매입내역 누계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_consumer_usage_total` | 소비자 사용내역 누계 조회 인증 요청 | 소비자 사용내역 누계 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_consumer_usage_total` | 소비자 사용내역 누계 조회 결과 | req_consumer_usage_total의 transactionId로 승인 상태와 소비자 사용내역 누계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_standard_pay_history` | 중소기업사업주 기준보수이력 조회 인증 요청 | 중소기업사업주 기준보수이력 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `workplaceName`, `ownerName`, `ownerRrno` |
| `get_standard_pay_history` | 중소기업사업주 기준보수이력 조회 결과 | req_standard_pay_history의 transactionId로 승인 상태와 중소기업사업주 기준보수이력 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_passport_status` | 여권 발급 상태 조회 인증 요청 | 여권 발급 상태 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `unityRcptNo` |
| `get_passport_status` | 여권 발급 상태 조회 결과 | req_passport_status의 transactionId로 승인 상태와 여권 발급 상태 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_passport_history` | 여권 발급 이력 조회 인증 요청 | 여권 발급 이력 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_passport_history` | 여권 발급 이력 조회 결과 | req_passport_history의 transactionId로 승인 상태와 여권 발급 이력 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_military_service_cert` | 병적증명서 발급 인증 요청 | 병적증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `sido`, `sigungu` |
| `get_military_service_cert` | 병적증명서 발급 결과 | req_military_service_cert의 transactionId로 승인 상태와 병적증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_register_doc` | 자동차등록원부 조회 접수 | 자동차등록원부 조회를 접수합니다. | `carNumber`, `ownerName` |
| `get_vehicle_register_doc` | 자동차등록원부 조회 결과 | req_vehicle_register_doc의 transactionId로 자동차등록원부 조회 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_owner_verify` | 차량 소유자 확인 접수 | 차량 소유자 확인을 접수합니다. | `carNumber`, `ownerName` |
| `get_vehicle_owner_verify` | 차량 소유자 확인 결과 | req_vehicle_owner_verify의 transactionId로 차량 소유자 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_driving_license_valid` | 운전면허 유효 확인 인증 요청 | 운전면허 유효 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_driving_license_valid` | 운전면허 유효 확인 결과 | req_driving_license_valid의 transactionId로 승인 상태와 운전면허 유효 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_status_check` | 차량 말소·검사유효 여부 확인 접수 | 차량 말소·검사유효 여부 확인을 접수합니다. | `carNumber`, `ownerName` |
| `get_vehicle_status_check` | 차량 말소·검사유효 여부 확인 결과 | req_vehicle_status_check의 transactionId로 차량 말소·검사유효 여부 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_commercial_check` | 차량 영업용 여부 확인 접수 | 차량 영업용 여부 확인을 접수합니다. | `carNumber`, `ownerName` |
| `get_vehicle_commercial_check` | 차량 영업용 여부 확인 결과 | req_vehicle_commercial_check의 transactionId로 차량 영업용 여부 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_vin_match` | 차량 차대번호 일치 확인 접수 | 차량 차대번호 일치 확인을 접수합니다. | `carNumber`, `ownerName`, `vin` |
| `get_vehicle_vin_match` | 차량 차대번호 일치 확인 결과 | req_vehicle_vin_match의 transactionId로 차량 차대번호 일치 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_inspection_due` | 차량 정기검사 만료 확인 접수 | 차량 정기검사 만료 확인을 접수합니다. | `carNumber`, `ownerName` |
| `get_vehicle_inspection_due` | 차량 정기검사 만료 확인 결과 | req_vehicle_inspection_due의 transactionId로 차량 정기검사 만료 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_lien_check` | 차량 압류·저당 여부 확인 인증 요청 | 차량 압류·저당 여부 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_lien_check` | 차량 압류·저당 여부 확인 결과 | req_vehicle_lien_check의 transactionId로 승인 상태와 차량 압류·저당 여부 확인 결과를 조회합니다. | `transactionId` |
| `req_vehicle_tax_check` | 자동차세 체납 여부 확인 인증 요청 | 자동차세 체납 여부 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_tax_check` | 자동차세 체납 여부 확인 결과 | req_vehicle_tax_check의 transactionId로 승인 상태와 자동차세 체납 여부 확인 결과를 조회합니다. | `transactionId` |
| `req_vehicle_insurance_check` | 의무보험 가입 여부 확인 인증 요청 | 의무보험 가입 여부 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_insurance_check` | 의무보험 가입 여부 확인 결과 | req_vehicle_insurance_check의 transactionId로 승인 상태와 의무보험 가입 여부 확인 결과를 조회합니다. | `transactionId` |
| `req_vehicle_tuning_check` | 튜닝 이력 확인 인증 요청 | 튜닝 이력 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_tuning_check` | 튜닝 이력 확인 결과 | req_vehicle_tuning_check의 transactionId로 승인 상태와 튜닝 이력 확인 결과를 조회합니다. | `transactionId` |
| `req_vehicle_total_loss_check` | 전손 처리 이력 확인 인증 요청 | 전손 처리 이력 확인을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `carNumber`, `rrn` |
| `get_vehicle_total_loss_check` | 전손 처리 이력 확인 결과 | req_vehicle_total_loss_check의 transactionId로 승인 상태와 전손 처리 이력 확인 결과를 조회합니다. | `transactionId` |
| `req_local_tax_arrears_check` | 지방세 체납 확인 접수 | 지방세 체납 확인을 접수합니다. | `address` |
| `get_local_tax_arrears_check` | 지방세 체납 확인 결과 | req_local_tax_arrears_check의 transactionId로 지방세 체납 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_landlord_tax_arrears_check` | 임대인 국세 체납 확인 접수 | 임대인 국세 체납 확인을 접수합니다. | `business_no`, `year` |
| `get_landlord_tax_arrears_check` | 임대인 국세 체납 확인 결과 | req_landlord_tax_arrears_check의 transactionId로 임대인 국세 체납 확인 결과를 조회합니다. | `transactionId` |
| `req_building_owner_match` | 건축물 소유자 일치 확인 접수 | 건축물 소유자 일치 확인을 접수합니다. | `address`, `ledgerSe`, `owner_name` |
| `get_building_owner_match` | 건축물 소유자 일치 확인 결과 | req_building_owner_match의 transactionId로 건축물 소유자 일치 확인 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_driver_career_cert` | 운전경력증명서 발급 인증 요청 | 운전경력증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `licenseNo` |
| `get_driver_career_cert` | 운전경력증명서 발급 결과 | req_driver_career_cert의 transactionId로 승인 상태와 운전경력증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_local_tax_clearance_cert` | 지방세 납세증명서 발급 인증 요청 | 지방세 납세증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `address` |
| `get_local_tax_clearance_cert` | 지방세 납세증명서 발급 결과 | req_local_tax_clearance_cert의 transactionId로 승인 상태와 지방세 납세증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_immigration_fact_cert` | 출입국에 관한 사실증명 발급 인증 요청 | 출입국에 관한 사실증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `period_start`, `period_end` |
| `get_immigration_fact_cert` | 출입국에 관한 사실증명 발급 결과 | req_immigration_fact_cert의 transactionId로 승인 상태와 출입국에 관한 사실증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_building_register_cho` | 건축물대장 초본 발급 접수 | 건축물대장 초본 발급을 접수합니다. | `address`, `ledgerSe` |
| `get_building_register_cho` | 건축물대장 초본 발급 결과 | req_building_register_cho의 transactionId로 건축물대장 초본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_land_register` | 토지(임야)대장 등본 발급 접수 | 토지(임야)대장 등본 발급을 접수합니다. | `address` |
| `get_land_register` | 토지(임야)대장 등본 발급 결과 | req_land_register의 transactionId로 토지(임야)대장 등본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_cadastral_map` | 지적도 등본 발급 접수 | 지적도 등본 발급을 접수합니다. | — |
| `get_cadastral_map` | 지적도 등본 발급 결과 | req_cadastral_map의 transactionId로 지적도 등본 발급 결과를 조회합니다. | `transactionId` |
| `req_forest_map` | 임야도 등본 발급 접수 | 임야도 등본 발급을 접수합니다. | — |
| `get_forest_map` | 임야도 등본 발급 결과 | req_forest_map의 transactionId로 임야도 등본 발급 결과를 조회합니다. | `transactionId` |
| `req_tax_return_pdf` | 국세 신고서 원본 PDF 인증 요청 | 국세 신고서 원본 PDF를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `docs` |
| `get_tax_return_pdf` | 국세 신고서 원본 PDF 결과 | req_tax_return_pdf의 transactionId로 승인 상태와 국세 신고서 원본 PDF 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_income_amount_cert` | 소득금액증명 발급 인증 요청 | 소득금액증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| `get_income_amount_cert` | 소득금액증명 발급 결과 | req_income_amount_cert의 transactionId로 승인 상태와 소득금액증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pension_credit_cert` | 연금보험료등 소득세액 공제확인서 발급 인증 요청 | 연금보험료등 소득세액 공제확인서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| `get_pension_credit_cert` | 연금보험료등 소득세액 공제확인서 발급 결과 | req_pension_credit_cert의 transactionId로 승인 상태와 연금보험료등 소득세액 공제확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_business_registration_cert` | 사업자등록증명 발급 인증 요청 | 사업자등록증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no` |
| `get_business_registration_cert` | 사업자등록증명 발급 결과 | req_business_registration_cert의 transactionId로 승인 상태와 사업자등록증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vat_tax_base_cert` | 부가가치세 과세표준증명 발급 인증 요청 | 부가가치세 과세표준증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| `get_vat_tax_base_cert` | 부가가치세 과세표준증명 발급 결과 | req_vat_tax_base_cert의 transactionId로 승인 상태와 부가가치세 과세표준증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_financial_statement_cert` | 표준재무제표증명 발급 인증 요청 | 표준재무제표증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| `get_financial_statement_cert` | 표준재무제표증명 발급 결과 | req_financial_statement_cert의 transactionId로 승인 상태와 표준재무제표증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_fact_cert` | 납부내역증명(납세사실증명) 발급 인증 요청 | 납부내역증명(납세사실증명) 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| `get_fact_cert` | 납부내역증명(납세사실증명) 발급 결과 | req_fact_cert의 transactionId로 승인 상태와 납부내역증명(납세사실증명) 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_tax_clearance_cert` | 납세증명서 발급 인증 요청 | 납세증명서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| `get_tax_clearance_cert` | 납세증명서 발급 결과 | req_tax_clearance_cert의 transactionId로 승인 상태와 납세증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_closure_cert` | 폐업사실증명 발급 인증 요청 | 폐업사실증명 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no` |
| `get_closure_cert` | 폐업사실증명 발급 결과 | req_closure_cert의 transactionId로 승인 상태와 폐업사실증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_resident_registration` | 주민등록표등본 발급 인증 요청 | 주민등록표등본 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `sido`, `sigungu` |
| `get_resident_registration` | 주민등록표등본 발급 결과 | req_resident_registration의 transactionId로 승인 상태와 주민등록표등본 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_resident_registration_cho` | 주민등록표초본 발급 인증 요청 | 주민등록표초본 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `sido`, `sigungu` |
| `get_resident_registration_cho` | 주민등록표초본 발급 결과 | req_resident_registration_cho의 transactionId로 승인 상태와 주민등록표초본 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_business_sales` | 사업자 매출조회 인증 요청 | 사업자 매출조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_business_sales` | 사업자 매출조회 결과 | req_business_sales의 transactionId로 승인 상태와 사업자 매출조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_business_purchase` | 사업자 매입조회 인증 요청 | 사업자 매입조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_business_purchase` | 사업자 매입조회 결과 | req_business_purchase의 transactionId로 승인 상태와 사업자 매입조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_sales_list` | 전자세금계산서 매출내역 조회 인증 요청 | 전자세금계산서 매출내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_etax_sales_list` | 전자세금계산서 매출내역 조회 결과 | req_etax_sales_list의 transactionId로 승인 상태와 전자세금계산서 매출내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_purchase_list` | 전자세금계산서 매입내역 조회 인증 요청 | 전자세금계산서 매입내역 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_etax_purchase_list` | 전자세금계산서 매입내역 조회 결과 | req_etax_purchase_list의 transactionId로 승인 상태와 전자세금계산서 매입내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_sales_summary` | 전자세금계산서 매출 합계표 조회 인증 요청 | 전자세금계산서 매출 합계표 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_etax_sales_summary` | 전자세금계산서 매출 합계표 조회 결과 | req_etax_sales_summary의 transactionId로 승인 상태와 전자세금계산서 매출 합계표 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_purchase_summary` | 전자세금계산서 매입 합계표 조회 인증 요청 | 전자세금계산서 매입 합계표 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_etax_purchase_summary` | 전자세금계산서 매입 합계표 조회 결과 | req_etax_purchase_summary의 transactionId로 승인 상태와 전자세금계산서 매입 합계표 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_stats` | 전자세금계산서 매입·매출 통계 조회 인증 요청 | 전자세금계산서 매입·매출 통계 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_etax_stats` | 전자세금계산서 매입·매출 통계 조회 결과 | req_etax_stats의 transactionId로 승인 상태와 전자세금계산서 매입·매출 통계 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_client_list` | 전자세금계산서 거래처 목록 조회 인증 요청 | 전자세금계산서 거래처 목록 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_etax_client_list` | 전자세금계산서 거래처 목록 조회 결과 | req_etax_client_list의 transactionId로 승인 상태와 전자세금계산서 거래처 목록 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_item_list` | 전자세금계산서 내품목 목록 조회 인증 요청 | 전자세금계산서 내품목 목록 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo` |
| `get_etax_item_list` | 전자세금계산서 내품목 목록 조회 결과 | req_etax_item_list의 transactionId로 승인 상태와 전자세금계산서 내품목 목록 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_issue` | 전자세금계산서 발급 인증 요청 | 전자세금계산서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo`, `idempotency_key`, `buyerNo`, `buyerName`, `items` |
| `get_etax_issue` | 전자세금계산서 발급 결과 | req_etax_issue의 transactionId로 승인 상태와 전자세금계산서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_amend` | 수정세금계산서 발급 인증 요청 | 수정세금계산서 발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo`, `idempotency_key`, `originApprovalNo`, `amendCode`, `buyerNo`, `buyerName`, `items` |
| `get_etax_amend` | 수정세금계산서 발급 결과 | req_etax_amend의 transactionId로 승인 상태와 수정세금계산서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_etax_status` | 전자세금계산서 전송 상태 조회 인증 요청 | 전자세금계산서 전송 상태 조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `businessNo`, `approval_nos` |
| `get_etax_status` | 전자세금계산서 전송 상태 조회 결과 | req_etax_status의 transactionId로 승인 상태와 전자세금계산서 전송 상태 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_vehicle_history` | 차량 통합이력조회 인증 요청 | 차량 통합이력조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_vehicle_history` | 차량 통합이력조회 결과 | req_vehicle_history의 transactionId로 승인 상태와 차량 통합이력조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_income_bundle` | 소득 통합조회 인증 요청 | 소득 통합조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_income_bundle` | 소득 통합조회 결과 | req_income_bundle의 transactionId로 승인 상태와 소득 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_tax_bundle` | 국세 신고·납부 통합조회 인증 요청 | 국세 신고·납부 통합조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_tax_bundle` | 국세 신고·납부 통합조회 결과 | req_tax_bundle의 transactionId로 승인 상태와 국세 신고·납부 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_housing_bundle` | 주택금융 통합조회 인증 요청 | 주택금융 통합조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_housing_bundle` | 주택금융 통합조회 결과 | req_housing_bundle의 transactionId로 승인 상태와 주택금융 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_license_bundle` | 운전·차량 행정 통합조회 인증 요청 | 운전·차량 행정 통합조회를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_license_bundle` | 운전·차량 행정 통합조회 결과 | req_license_bundle의 transactionId로 승인 상태와 운전·차량 행정 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_nhis_bundle` | 건강보험 통합조회·발급 인증 요청 | 건강보험 통합조회·발급을 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nhis_bundle` | 건강보험 통합조회·발급 결과 | req_nhis_bundle의 transactionId로 승인 상태와 건강보험 통합조회·발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_family_cert_bundle` | 가족관계 증명서 통합발급 인증 요청 | 가족관계 증명서 통합발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `add_info` |
| `get_family_cert_bundle` | 가족관계 증명서 통합발급 결과 | req_family_cert_bundle의 transactionId로 승인 상태와 가족관계 증명서 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_nps_cert_bundle` | 국민연금 증명서 통합발급 인증 요청 | 국민연금 증명서 통합발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_cert_bundle` | 국민연금 증명서 통합발급 결과 | req_nps_cert_bundle의 transactionId로 승인 상태와 국민연금 증명서 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_nps_insolvency_bundle` | 개인회생 국민연금 증빙 통합발급 인증 요청 | 개인회생 국민연금 증빙 통합발급을 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_nps_insolvency_bundle` | 개인회생 국민연금 증빙 통합발급 결과 | req_nps_insolvency_bundle의 transactionId로 승인 상태와 개인회생 국민연금 증빙 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_gov24_bundle` | 민원서류 통합조회 인증 요청 | 민원서류 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_gov24_bundle` | 민원서류 통합조회 결과 | req_gov24_bundle의 transactionId로 승인 상태와 민원서류 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_driver_hiring_check` | 운전직 채용 패키지 인증 요청 | 운전직 채용 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `licenseNo` |
| `get_pkg_driver_hiring_check` | 운전직 채용 패키지 결과 | req_pkg_driver_hiring_check의 transactionId로 승인 상태와 운전직 채용 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_career_verification` | 경력 검증 패키지 인증 요청 | 경력 검증 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `year` |
| `get_pkg_career_verification` | 경력 검증 패키지 결과 | req_pkg_career_verification의 transactionId로 승인 상태와 경력 검증 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_year_end_tax_check` | 연말정산·종소세 패키지 인증 요청 | 연말정산·종소세 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `year`, `sido`, `sigungu` |
| `get_pkg_year_end_tax_check` | 연말정산·종소세 패키지 결과 | req_pkg_year_end_tax_check의 transactionId로 승인 상태와 연말정산·종소세 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_personal_rehabilitation_check` | 개인회생·파산 신청 패키지 인증 요청 | 개인회생·파산 신청 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `year`, `business_no`, `address`, `sido`, `sigungu`, `carNumber`, `ownerName`, `rrn`, `add_info` |
| `get_pkg_personal_rehabilitation_check` | 개인회생·파산 신청 패키지 결과 | req_pkg_personal_rehabilitation_check의 transactionId로 승인 상태와 개인회생·파산 신청 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_business_loan_check` | 사업자 대출·정책자금 패키지 인증 요청 | 사업자 대출·정책자금 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year`, `address`, `unifiedNo`, `businessNo` |
| `get_pkg_business_loan_check` | 사업자 대출·정책자금 패키지 결과 | req_pkg_business_loan_check의 transactionId로 승인 상태와 사업자 대출·정책자금 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_business_closure_check` | 폐업 정리 패키지 인증 요청 | 폐업 정리 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year`, `unifiedNo`, `businessNo` |
| `get_pkg_business_closure_check` | 폐업 정리 패키지 결과 | req_pkg_business_closure_check의 transactionId로 승인 상태와 폐업 정리 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_rental_eligibility_check` | 대여 자격 확인 패키지 인증 요청 | 대여 자격 확인 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn` |
| `get_pkg_rental_eligibility_check` | 대여 자격 확인 패키지 결과 | req_pkg_rental_eligibility_check의 transactionId로 승인 상태와 대여 자격 확인 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_traffic_accident_check` | 교통사고 처리 패키지 인증 요청 | 교통사고 처리 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `rrn`, `carNumber`, `ownerName`, `licenseNo` |
| `get_pkg_traffic_accident_check` | 교통사고 처리 패키지 결과 | req_pkg_traffic_accident_check의 transactionId로 승인 상태와 교통사고 처리 패키지 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. | `transactionId` |
| `req_pkg_healthcare_check` | 헬스케어 조회 패키지 인증 요청 | 헬스케어 조회 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider` |
| `get_pkg_healthcare_check` | 헬스케어 조회 패키지 결과 | req_pkg_healthcare_check의 transactionId로 승인 상태와 헬스케어 조회 패키지 결과를 조회합니다. | `transactionId` |
| `req_pkg_vat_filing_check` | 부가가치세 통합 조회 패키지 인증 요청 | 부가가치세 통합 조회 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| `get_pkg_vat_filing_check` | 부가가치세 통합 조회 패키지 결과 | req_pkg_vat_filing_check의 transactionId로 승인 상태와 부가가치세 통합 조회 패키지 결과를 조회합니다. | `transactionId` |
| `req_pkg_franchise_sales_check` | 가맹점 매출 정산 패키지 인증 요청 | 가맹점 매출 정산 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no` |
| `get_pkg_franchise_sales_check` | 가맹점 매출 정산 패키지 결과 | req_pkg_franchise_sales_check의 transactionId로 승인 상태와 가맹점 매출 정산 패키지 결과를 조회합니다. | `transactionId` |
| `req_pkg_counterparty_docs_check` | 거래처 검증 서류 패키지 인증 요청 | 거래처 검증 서류 패키지를 위한 본인 간편인증을 요청합니다. | `name`, `birthDate`, `phone`, `authProvider`, `business_no`, `year` |
| `get_pkg_counterparty_docs_check` | 거래처 검증 서류 패키지 결과 | req_pkg_counterparty_docs_check의 transactionId로 승인 상태와 거래처 검증 서류 패키지 결과를 조회합니다. | `transactionId` |
| `registry_realestate_search` | 부동산 등기 검색 | Find real estate registry targets in Korea by road/lot address or 14-digit property number. | `query` |
| `registry_corporate_search` | 법인 등기 검색 | Find corporate registry targets in Korea by 13-digit corporate registration number, 10-digit business number, or company name. | — |
| `registry_realestate_jobs_create` | 부동산 등기 열람·발급 | View and issue a real estate registry certificate in one call. | — |
| `registry_corporate_jobs_create` | 법인 등기 열람·발급 | View and issue a corporate registry certificate in one call. | — |
| `kras_report_jobs_create` | 부동산종합보고서 접수 | Submit a real estate comprehensive report (부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. | `bjd_code`, `bonbun` |
| `kras_report_jobs_status` | 부동산종합보고서 결과 조회 | Get the result of a real estate comprehensive report (부동산종합보고서) job. | `job_id` |
| `registry_risk` | 등기부등본 위험 분석 | Analyze a Korean real estate registry certificate text for risk. | — |
| `kras_report_jobs_pdf` | 부동산종합보고서 PDF 다운로드 | Download the PDF of a completed real estate comprehensive report (부동산종합보고서) job. | `job_id` |
| `registry_case_status` | 등기신청사건 처리현황 | Check the processing status of a real estate or corporate registration application in Korea once, without a receipt number. | `target_type` |
| `sanctions_screening` | 제재명단 조회(AML 스크리닝) | Screen a name against public sanctions lists for AML / counterparty due diligence. | `name` |
| `registry_ai_analysis` | 등기부등본 AI 권리분석 | Analyze a Korean real estate registry certificate for auction rights. | — |
| `registry_realestate_ai` | 부동산 등기 열람 + AI 권리분석 | View a Korean real estate registry and analyze its rights in two steps. 1단계: pin(부동산고유번호) 또는 query(주소)로 호출하면 등기 열람과 분석을 접수하고 전액 1450P 를 결제한 뒤 job_id 를 돌려줍니다. 2단계: 같은 Tool 에 job_id 를 넣어 다시 호출하면 열람이 끝난 등기부의 AI 분석 결과를 돌려줍니다(1회 무료, 2회부터 회당 30P). 아직 열람 중이면 무과금으로 준비 중을 알려주니 잠시 뒤 다시 호출하세요. 열람 과금이 크므로 사용자 확인 후 호출하세요. | — |
| `court_auction_rights_ai_request` | 경매 물건 권리분석 요청(등기 직접 입력) | Start an AI rights analysis of a Korean court auction item using registries the user already has. | `court`, `case_no`, `item_no` |
| `court_auction_rights_ai_result` | 경매 물건 권리분석 결과(등기 직접 입력) | Get the result of court_auction_rights_ai_request. | `job_id` |
| `court_auction_total_ai_request` | 경매 물건 토탈 권리분석 요청(등기 발급 포함) | Start a full AI rights analysis of a Korean court auction item, including registry retrieval. | `court`, `case_no`, `item_no` |
| `court_auction_total_ai_result` | 경매 물건 토탈 권리분석 결과(등기 발급 포함) | Get the result of court_auction_total_ai_request. | `job_id` |
| `iros_monitor_register` | 등기 변동 모니터링 등록 | Register a Korean real estate or corporate registry for daily change monitoring. | `target_type` |
| `iros_monitor_status` | 등기 변동 모니터링 상태 | Get the status and detected changes of one Korean registry monitoring target. iros_monitor_register 가 돌려준 target_id 로 대상 1건의 상태·기간·최근 확인 결과와 감지된 변동을 조회합니다. | `target_id` |
| `iros_monitor_changed` | 등기 변동 감지 대상 목록 | List Korean registry monitoring targets with detected changes. | — |
| `iros_monitor_list` | 등기 변동 모니터링 목록 | List all of my Korean registry monitoring targets. | — |
| `biz_search` | 사업자 통합 검색 | Search Korean businesses by name, CEO, address, industry, phone, email, status, founding date, size and contact type. | — |
| `biz_search_marketing` | 마케팅 채널 사업자 검색 | Search Korean businesses that have at least one marketing contact channel (mobile, email, landline or website). | — |
| `biz_search_mobile` | 휴대폰 번호 보유 사업자 검색 | Search Korean businesses whose owner or contact person has a mobile (010) number. | — |
| `biz_search_email` | 이메일 보유 사업자 검색 | Search Korean businesses with a verified business email address. | — |
| `biz_search_seller` | 온라인 셀러·쇼핑몰 사업자 검색 | Search Korean online sellers and e-commerce (mail-order) businesses. | — |
| `biz_search_fresh` | 신설 사업자·법인 검색 | Search newly founded Korean businesses and corporations (today, 7, 30, 90 days or 1 year). | — |
| `biz_search_closed` | 휴·폐업 변동 사업자 검색 | Search Korean businesses that recently changed to suspended or closed status. | — |
| `biz_search_food` | 외식·요식업 사업자 검색 | Search Korean restaurant and food-service businesses. | — |
| `biz_search_cafe` | 카페·디저트 사업자 검색 | Search Korean cafes, bakeries and dessert shops. | — |
| `biz_search_medical` | 병원·약국·의료기관 검색 | Search Korean clinics, hospitals, dental and oriental medicine clinics and pharmacies. | — |
| `biz_search_beauty` | 뷰티·미용·헬스 사업자 검색 | Search Korean beauty, hair, nail, skin care and fitness businesses. | — |
| `biz_search_academy` | 교육·학원·교습소 검색 | Search Korean private academies, language schools and tutoring centers. | — |
| `biz_search_factory` | 전국 등록공장·제조업 검색 | Search registered Korean factories and manufacturers with their products. | — |
| `biz_search_it` | IT·소프트웨어·스타트업 검색 | Search Korean IT, software, system integration, app and SaaS companies. | — |
| `biz_search_construction` | 건설·건축·인테리어 사업자 검색 | Search Korean general and specialty construction, architecture and interior businesses. | — |
| `biz_search_realty` | 부동산·공인중개사 검색 | Search Korean real estate agencies, brokerage firms and property businesses. | — |
| `biz_search_region` | 지역별 사업자 검색 | Search Korean businesses inside an administrative region (province, city/district). | — |
| `biz_search_nearby` | 위치 반경 기반 사업자 검색 | Search Korean businesses within a radius (km) of a latitude/longitude point. | — |
| `biz_search_scale` | 근로자수·기업 규모별 검색 | Search Korean businesses by number of employees (1-4, 5-9, 10-49, 50-299, 300+). | — |
| `biz_search_finance` | 기업 재무·상장사 검색 | Search Korean companies by revenue, operating income, capital and listing market. | — |
| `biz_search_venture` | 벤처기업·투자유치 기업 검색 | Search certified Korean venture companies and companies with investment history. | — |
| `biz_search_procurement` | 공공 입찰 참여 기업 검색 | Search Korean companies with public procurement bidding and award history. | — |
| `biz_search_stats` | 사업자 통계·시장 분석 | Aggregate Korean business statistics by region, industry, size, status and contact-channel coverage. | — |
| `biz_package_lead` | B2B 영업 리드 패키지 | B2B sales lead package: matching Korean businesses with mobile, landline, email, fax, website and full road address in one call. | — |
| `biz_package_company` | 기업 종합 분석 패키지 | Company analysis package: business status, summary financials, employee count, certifications, listing and public procurement history for one company. | — |
| `biz_package_region` | 상권·지역 분석 패키지 | Commercial area package: store counts by industry, new openings and closures, average business age and representative stores for a region or radius. | — |
| `court_auction_photos` | 법원 경매 물건 사진 | Get all original-resolution photos of a Korean court auction item. | `court`, `case_no` |
| `court_auction_docs` | 법원 경매 문서 | Get Korean court auction documents: the sale item specification (page images, image PDF and structured JSON) and the site survey report (structured JSON). | `court`, `case_no` |
| `court_auction_appraisal` | 법원 경매 감정평가서 | Get the Korean court auction appraisal report (original PDF) and the appraisal breakdown (land, building and extra-building amounts, ratios, price date, appraisal points). | `court`, `case_no` |
| `court_auction_appraisal_status` | 법원 경매 감정평가서 작업 상태 | Check a Korean court auction appraisal job. court_auction_appraisal 접수 응답의 job_id 로 상태를 조회합니다. | `job_id` |
| `court_auction_docs_status` | 법원 경매 문서 작업 상태 | Check a Korean court auction documents job. court_auction_docs 접수 응답의 job_id 로 상태를 조회합니다. | `job_id` |
| `court_auction_jobs_status` | 법원 경매 사진 작업 상태 | Check a Korean court auction photo job. court_auction_photos 접수 응답의 job_id 로 상태를 조회합니다. | `job_id` |
| `geo_intel_population` | 행정동 인구 통계 | Fetch Korean administrative dong population statistics: total population, households, average age, aging index, businesses and workers. | `admCd` |
| `geo_intel_household` | 행정동 가구 통계 | Fetch Korean administrative dong household statistics: household count, household population and average household size. | `admCd` |
| `geo_intel_company` | 행정동 사업체 통계 | Fetch Korean administrative dong business statistics: business count and worker count, optionally by industry theme code. | `admCd` |
| `geo_intel_boundary` | 행정동 경계 GeoJSON | Fetch the administrative dong boundary as GeoJSON for a given year and dong code. | `admCd` |
| `geo_intel_transcoord` | 좌표계 변환 (WGS84·UTM-K) | Convert coordinates between WGS84 (EPSG:4326) and UTM-K (EPSG:5179). | `src`, `dst`, `x`, `y` |
| `geo_intel_reverse` | 좌표 → 행정동·도로명 주소 | Reverse geocode a WGS84 coordinate to the nearest Korean administrative dong code and road address. | — |
| `geo_intel_living_pop` | 서울 생활인구 (행정동) | Fetch Seoul living population by administrative dong and hour: total, male/female and age composition. | `admCd` |
| `geo_intel_living_pop_district` | 서울 생활인구 (자치구 일별) | Fetch Seoul living population daily summary by autonomous district (gu). | — |
| `geo_intel_est_sales` | 서울 골목상권 추정매출 | Fetch Seoul commercial district estimated sales rows for a quarter. | `quarter` |
| `geo_intel_subway_flow` | 지하철역 승하차 유동 | Fetch daily subway boarding/alighting counts for a station and up to one month. | `lineNum`, `station`, `startDate`, `endDate` |
| `biz_density` | 상권 사업체 밀도 | Count businesses within a radius of an address or coordinate using Korea licensing data, with active/closed counts and top industries. | — |
| `biz_industry_mix` | 상권 업종 구성비 | Return business counts and percentage mix by industry within a radius of an address or coordinate. | — |
| `biz_open_close` | 상권 개폐업 추이 | Summarize cumulative business openings and closures within a radius over recent years. | — |
| `biz_competitors` | 상권 경쟁 사업체 목록 | List competitor businesses of a given industry near an address or coordinate sorted by distance. | — |
| `biz_vacancy_scan` | 상권 빈 점포·폐업 스캔 | Scan recently closed businesses within a radius and return closure rate and industry mix as vacancy candidates. | — |
| `biz_status_lookup` | 사업체 영업상태 조회 | Look up business status, opening and closing dates around an address or coordinate, optionally filtered by name and industry. | — |
| `biz_survival_stats` | 업종 생존 통계 | Estimate business survival indicators (active rate, openings and closures) for an industry near an address or coordinate. | — |
| `biz_compare` | 두 상권 비교 | Compare two locations side by side: business density, industry mix and recent closures within a radius. | `a`, `b` |
| `biz_heat_grid` | 상권 밀도 격자 | Return a 9-cell density grid (lat, lon, count) around an address or coordinate for heatmap visualization. | — |
| `biz_new_stores` | 최근 신규 점포 스캔 | List recently opened businesses within a radius of an address or coordinate. | — |
| `auction_location_brief` | 경매 입지 브리핑 | Build a location brief for a court auction property: administrative dong population, Seoul living population (Seoul only), nearby business density and recent closures. | — |
| `building_use_check` | 건물 용도 확인(주거용·근생 여부) | Check from the Korean building register whether a building or unit is residential (house/apartment) or a neighborhood facility/officetel. | — |
| `registry_owner_match` | 등기부 현재 소유자 일치 확인 | Check whether a given name is a current owner on an already-issued Korean real-estate registry document. | `job_id`, `owner_name` |
| `registry_secured_rights` | 근저당·전세권 잔존 확인(금액 합계) | Check an already-issued Korean real-estate registry for un-cancelled mortgages, jeonse or lease rights and sum their registered amounts. | `job_id` |
| `registry_restrictions` | 압류·가압류·경매 잔존 확인 | Check an already-issued Korean real-estate registry for un-cancelled seizures, provisional seizures, injunctions, auction orders or provisional registrations. | `job_id` |
| `vehicle_flood_check` | 침수 이력 확인(예/아니오) | Check whether a Korean vehicle has an insured flood-damage record (yes/no). | — |
| `vehicle_recall_check` | 리콜·무상점검 대상 확인(예/아니오) | Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with counts). | — |
| `debarred_check` | 부정당 제재 여부 확인(예/아니오) | Check whether a Korean business (by registration number) is under a public-procurement debarment sanction (yes/no). | `bizno` |
| `pkg_used_car_check` | 중고차 매입 점검 묶음(침수·리콜) | One-call used-car check for a Korean vehicle: insured flood-damage record and recall/free-inspection notices. | — |
| `pkg_vehicle_total_check` | 자동차 종합 조회 패키지 | One-call Korean vehicle check by plate number: flood record, scrap record, recall notices and unpaid expressway tolls. | `car_no` |
| `pkg_realestate_total_check` | 부동산 통합 조회 패키지 | One-call Korean property report by address: building profile, seismic design, zoning, land and official price, area sale-price trend and jeonse ratio. | — |
| `pkg_jeonse_registry_check` | 전세 계약 전 등기부 점검 묶음 | One-call pre-lease check on an already-issued Korean real-estate registry: owner match, mortgages/jeonse, seizures/auction. | `job_id`, `owner_name` |
| `registry_trust_check` | 신탁 등기 여부 확인 | Check an already-issued Korean real-estate registry for an un-cancelled trust registration (yes/no). | `job_id` |
| `registry_shared_ownership` | 공유(지분) 소유 여부 확인 | Check from an already-issued Korean real-estate registry whether the property is co-owned in shares, and how many holders there are. | `job_id` |
| `building_age_check` | 건물 노후 여부 확인(사용승인 경과 연수) | Check from the Korean building register whether a building is older than a given number of years since use approval (default 30). | — |
| `biz_active_check` | 사업자 정상 영업 확인(예/아니오) | Check whether a Korean business (by registration number) is currently active rather than suspended or closed (yes/no). | `bizno` |
| `biz_ceo_match` | 사업자 대표자 일치 확인(예/아니오) | Check whether a given name matches the registered representative of a Korean business (yes/no); the name on file is not returned. | `bizno`, `ceo_name` |
| `pkg_partner_onboarding` | 거래처 온보딩 점검 묶음(영업·대표자·제재) | One-call Korean business partner onboarding check: active status, representative name match and public-procurement debarment. | `bizno`, `ceo_name` |
| `pkg_sale_registry_check` | 매매 계약 전 등기부 점검 묶음 | One-call pre-purchase check on an already-issued Korean real-estate registry: owner match, mortgages, seizures, trust registration and co-ownership. | `job_id`, `owner_name` |
| `building_area_check` | 건물 전유면적 확인(기준 면적 이상 여부) | Check from the Korean building register whether a building or unit's exclusive area meets a threshold (default 60 square meters). | — |
| `land_zoning_check` | 지역지구 지정 확인(용도지역·지구·구역) | Check from the Korean building register whether a land parcel has any designated zoning district or zone. | — |
| `building_seismic_check` | 건물 내진설계 적용 확인 | Check from the Korean building register whether a building is recorded as having seismic design applied. | — |
| `building_parking_elevator_check` | 건물 주차·승강기 확인 | Check from the Korean building register whether a building has both parking and elevators. | — |
| `account_holder_match` | 계좌 예금주 일치 확인 | Check whether a given name matches the account holder name returned by Korean bank real-name verification. | `account_num`, `holder_name` |
| `building_profile_autofill` | 매물 정보 자동완성 | Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU 하나로 건축물대장 표제부와 기본개요를 조회해 매물 등록에 필요한 층수·세대·가구수·주차·승강기·구조·사용승인일을 한 묶음으로 채워 줍니다. | — |
| `biz_invoice_ready` | 세금계산서 발행 가능 판정 | Check whether a Korean business (by registration number) can receive a tax invoice based on its tax type (yes/no). | `bizno` |
| `biz_registry_summary` | 법인등기 요약 | Summarize an already-issued Korean corporate registry document (name, head office, capital, officer count) without re-issuing it. | `job_id` |
| `biz_monthly_sales_estimate` | 상권 월매출 추정 | Estimate average monthly sales for a Seoul alley commercial district from quarterly estimated sales data. | `quarter` |
| `web_page_diff_check` | 웹 페이지 변경 확인 | Check whether a web page changed compared with a previously seen text snapshot. | `previous_text` |
| `jeonse_ratio_check` | 전세가율 확인 | Calculate jeonse-to-sale price ratios for an area from rent and trade transactions. | `lawdCd`, `dealYmd` |
| `biz_density_check` | 상권 밀도 확인 | Check business density near an address or coordinate within a radius. | — |
| `vin_decode_check` | 차대번호 해독 확인 | Decode a 17-character VIN into maker, country and model-year code. 17자리 차대번호를 해독해 제조사·국가·연식 코드를 예/아니오 봉투로 돌려줍니다. | `vin` |
| `tire_size_match` | 타이어 규격 일치 확인 | Check whether a tire size matches the vehicle specification for a model. | `model`, `tire_size` |
| `webhook_signature_verify` | 웹훅 서명 확인 | Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body. | `secret`, `timestamp`, `body`, `signature` |
| `business_doc_valid` | 사업자 서류 유효 확인 | Check a business document OCR text parses and passes registration-number checks. | `text` |
| `doc_struct_ready` | 문서 구조화 준비 확인 | Check whether a document text can be structured into a JSON schema. | `text` |
| `doc_schema_extract` | 문서 스키마 값 추출 | Extract specified fields from document text as JSON. | `text`, `fields` |
| `contract_clause_extract` | 계약 핵심 조항 추출 | Extract key contract clauses with quotes and summaries from contract text. | `text` |
| `text_translate` | 텍스트 번역 | Translate text between Korean, English, Japanese, Chinese, and Vietnamese. | `text` |
| `text_embedding` | 텍스트 임베딩 벡터 | Create embedding vectors for up to 32 texts for search and similarity. | `texts` |
| `apt_price_trend` | 아파트 시세 추이 | Summarize apartment sale price trend over recent months by area or complex. | `lawdCd`, `dealYmd` |
| `seoul_poptime_report` | 골목상권 피크타임 리포트 | Report peak-hour living population for a Seoul administrative district. | `admCd` |
| `seoul_pop_compare` | 입지 A/B 비교 | Compare living population between two Seoul administrative districts. | `admCdA`, `admCdB` |
| `seoul_pop_trend` | 유동인구 시계열 | Summarize a short daily living-population trend for a Seoul administrative district. | `admCd` |
| `geo_age_structure` | 연령구조·고령화 | Assess aging structure of a district from public population statistics. | `admCd` |
| `geo_extinction_index` | 소멸위험 진단 | Estimate a local extinction-risk proxy grade from public population statistics. | `admCd` |
| `seoul_subway_crowd_check` | 지하철역 혼잡도 확인 | Check whether a Seoul subway station averages at least 50,000 daily boardings and alightings in a period. | `lineNum`, `station`, `startDate`, `endDate` |
| `seoul_pop_evening_check` | 저녁 유동인구 확인 | Determine whether an administrative district has higher evening (18-22h) than daytime (9-17h) living population from Seoul public data. | `admCd` |
| `biz_open_close_check` | 개폐업 추이 확인 | Judge whether closures outnumber openings in a radius over the past years from business registration data. | — |
| `biz_survival_check` | 업종 생존율 확인 | Judge whether at least half of businesses in an industry around a location are still active. | `industry` |
| `biz_vacancy_check` | 공실 위험 확인 | Judge whether recent business closures around a location exceed 10% of registered businesses. | — |
| `biz_status_check` | 가게 영업상태 확인 | Look up whether a named business near an address or point is still marked active. | `name` |
| `biz_area_compare` | 상권 A/B 비교 | Compare registered business counts of two areas at the same radius and judge whether A has more than B. | `addressA`, `addressB` |
| `biz_new_stores_check` | 신규 개업 확인 | Judge whether any business opened recently within a radius from business registration data. | — |
| `toll_fare` | 고속도로 통행료 조회 | Look up Korea Expressway Corporation toll fares between two toll gates for vehicle class 1-5. | `from`, `to` |
| `charging_station` | 전기차 충전소 조회 | Find nearby electric vehicle charging stations by address or coordinates with radius, speed filter, charger counts and status. | — |
| `fuel_price` | 유가 조회 | Look up Opinet average fuel prices in Korea by fuel type, nationwide or by region. | — |
| `corp_outline_lookup` | 기업 개황 조회 | Look up Korean corporation outline information by name, business number, or corporation number. | — |
| `biz_license_lookup` | 사업자 인허가 조회 | Look up Korean local government licenses (general restaurants or e-commerce registrations) by business name and region. | `name` |
| `bid_contract_lookup` | 조달청 계약 현황 조회 | Look up Korean public procurement contracts (goods, services, construction, foreign) by agency name or item and a date range of up to 7 days. | `institution`, `item`, `date_from`, `date_to` |
| `business_basic_bundle` | 사업자 기본 확인 묶음 | Vendor basics in one call: business status, e-commerce registration and debarment check. | — |
| `company_bid_bundle` | 기업·입찰 확인 묶음 | Company and public bid check in one call. | — |
| `corporate_disclosure_bundle` | 공시·재무 묶음 | Corporate disclosures, company profile and financial statements in one call. | — |
| `doc_verify_bundle` | 증빙 문서 진위 묶음 | Verify registry documents and tax certificates in one call. | — |
| `address_geo_bundle` | 주소·좌표 정리 묶음 | Address standardisation, reverse geocoding and address comparison in one call. | — |
| `address_realestate_bundle` | 주소·실거래가 묶음 | Address cleanup plus real estate trade and rent prices in one call. | — |
| `realestate_bundle` | 매매·전월세 실거래가 묶음 | Real estate trade and rent prices for a district and month in one call. | — |
| `vehicle_identity_bundle` | 차량 공적 확인 묶음 | Vehicle checks in one call: recall, unpaid toll and vehicle tax estimate. | — |
| `req_kb_account_list` | 국민은행 계좌목록 인증 요청 | Request consent for KB Kookmin Bank account list lookup. | — |
| `get_kb_account_list` | 국민은행 계좌목록 결과 | Get the result of KB Kookmin Bank account list lookup. | `transactionId` |
| `req_kb_transaction_history` | 국민은행 계좌 거래내역 인증 요청 | Request consent for KB Kookmin Bank transaction history lookup. | `accountNumber` |
| `get_kb_transaction_history` | 국민은행 계좌 거래내역 결과 | Get the result of KB Kookmin Bank transaction history lookup. | `transactionId` |
| `req_kb_biz_account_list` | 국민은행 기업 계좌목록 인증 요청 | Request consent for KB Kookmin Bank business account list lookup. | — |
| `get_kb_biz_account_list` | 국민은행 기업 계좌목록 결과 | Get the result of KB Kookmin Bank business account list lookup. | `transactionId` |
| `req_kb_biz_transaction_history` | 국민은행 기업 계좌 거래내역 인증 요청 | Request consent for KB Kookmin Bank business transaction history lookup. | `accountNumber` |
| `get_kb_biz_transaction_history` | 국민은행 기업 계좌 거래내역 결과 | Get the result of KB Kookmin Bank business transaction history lookup. | `transactionId` |
| `req_ibk_account_list` | IBK기업은행 계좌목록 인증 요청 | Request consent for IBK account list lookup. | — |
| `get_ibk_account_list` | IBK기업은행 계좌목록 결과 | Get the result of IBK account list lookup. | `transactionId` |
| `req_ibk_transaction_history` | IBK기업은행 계좌 거래내역 인증 요청 | Request consent for IBK transaction history lookup. | `accountNumber` |
| `get_ibk_transaction_history` | IBK기업은행 계좌 거래내역 결과 | Get the result of IBK transaction history lookup. | `transactionId` |
| `req_ibk_biz_account_list` | IBK기업은행 기업 계좌목록 인증 요청 | Request consent for IBK business account list lookup. | — |
| `get_ibk_biz_account_list` | IBK기업은행 기업 계좌목록 결과 | Get the result of IBK business account list lookup. | `transactionId` |
| `req_ibk_biz_transaction_history` | IBK기업은행 기업 계좌 거래내역 인증 요청 | Request consent for IBK business transaction history lookup. | `accountNumber` |
| `get_ibk_biz_transaction_history` | IBK기업은행 기업 계좌 거래내역 결과 | Get the result of IBK business transaction history lookup. | `transactionId` |
| `req_hana_account_list` | 하나은행 계좌목록 인증 요청 | Request consent for Hana Bank account list lookup. | — |
| `get_hana_account_list` | 하나은행 계좌목록 결과 | Get the result of Hana Bank account list lookup. | `transactionId` |
| `req_hana_transaction_history` | 하나은행 계좌 거래내역 인증 요청 | Request consent for Hana Bank transaction history lookup. | `accountNumber` |
| `get_hana_transaction_history` | 하나은행 계좌 거래내역 결과 | Get the result of Hana Bank transaction history lookup. | `transactionId` |
| `req_hana_biz_account_list` | 하나은행 기업 계좌목록 인증 요청 | Request consent for Hana Bank business account list lookup. | — |
| `get_hana_biz_account_list` | 하나은행 기업 계좌목록 결과 | Get the result of Hana Bank business account list lookup. | `transactionId` |
| `req_hana_biz_transaction_history` | 하나은행 기업 계좌 거래내역 인증 요청 | Request consent for Hana Bank business transaction history lookup. | `accountNumber` |
| `get_hana_biz_transaction_history` | 하나은행 기업 계좌 거래내역 결과 | Get the result of Hana Bank business transaction history lookup. | `transactionId` |
| `req_nh_account_list` | NH농협은행 계좌목록 인증 요청 | Request consent for NH Nonghyup Bank account list lookup. | — |
| `get_nh_account_list` | NH농협은행 계좌목록 결과 | Get the result of NH Nonghyup Bank account list lookup. | `transactionId` |
| `req_nh_transaction_history` | NH농협은행 계좌 거래내역 인증 요청 | Request consent for NH Nonghyup Bank transaction history lookup. | `accountNumber` |
| `get_nh_transaction_history` | NH농협은행 계좌 거래내역 결과 | Get the result of NH Nonghyup Bank transaction history lookup. | `transactionId` |
| `req_kb_account_detail` | KB국민은행 계좌 상세정보 인증 요청 | Request consent for KB Kookmin Bank account detail lookup. | `accountNumber` |
| `get_kb_account_detail` | KB국민은행 계좌 상세정보 결과 | Get the result of KB Kookmin Bank account detail lookup. | `transactionId` |
| `req_kb_biz_account_detail` | KB국민은행 기업 계좌 상세정보 인증 요청 | Request consent for KB Kookmin Bank business account detail lookup. | `accountNumber` |
| `get_kb_biz_account_detail` | KB국민은행 기업 계좌 상세정보 결과 | Get the result of KB Kookmin Bank business account detail lookup. | `transactionId` |
| `req_ibk_account_detail` | IBK기업은행 계좌 상세내역 인증 요청 | Request consent for IBK account detail lookup. | `accountNumber` |
| `get_ibk_account_detail` | IBK기업은행 계좌 상세내역 결과 | Get the result of IBK account detail lookup. | `transactionId` |
| `req_ibk_biz_account_detail` | IBK기업은행 기업 계좌 상세내역 인증 요청 | Request consent for IBK business account detail lookup. | `accountNumber` |
| `get_ibk_biz_account_detail` | IBK기업은행 기업 계좌 상세내역 결과 | Get the result of IBK business account detail lookup. | `transactionId` |
| `req_hana_account_detail` | 하나은행 계좌 상세정보 인증 요청 | Request consent for Hana Bank account detail lookup. | `accountNumber` |
| `get_hana_account_detail` | 하나은행 계좌 상세정보 결과 | Get the result of Hana Bank account detail lookup. | `transactionId` |
| `req_hana_biz_account_detail` | 하나은행 기업 계좌 상세정보 인증 요청 | Request consent for Hana Bank business account detail lookup. | `accountNumber` |
| `get_hana_biz_account_detail` | 하나은행 기업 계좌 상세정보 결과 | Get the result of Hana Bank business account detail lookup. | `transactionId` |
| `req_nh_account_detail` | NH농협은행 계좌 상세정보 인증 요청 | Request consent for NH Nonghyup Bank account detail lookup. | `accountNumber` |
| `get_nh_account_detail` | NH농협은행 계좌 상세정보 결과 | Get the result of NH Nonghyup Bank account detail lookup. | `transactionId` |
| `req_kb_transfer_limit` | KB국민은행 이체한도 인증 요청 | Request consent for KB Kookmin Bank transfer limit lookup. | — |
| `get_kb_transfer_limit` | KB국민은행 이체한도 결과 | Get the result of KB Kookmin Bank transfer limit lookup. | `transactionId` |
| `req_kb_biz_transfer_limit` | KB국민은행 기업 이체한도 인증 요청 | Request consent for KB Kookmin Bank business transfer limit lookup. | — |
| `get_kb_biz_transfer_limit` | KB국민은행 기업 이체한도 결과 | Get the result of KB Kookmin Bank business transfer limit lookup. | `transactionId` |
| `req_ibk_transfer_limit` | IBK기업은행 이체한도 인증 요청 | Request consent for IBK transfer limit lookup. | — |
| `get_ibk_transfer_limit` | IBK기업은행 이체한도 결과 | Get the result of IBK transfer limit lookup. | `transactionId` |
| `req_ibk_biz_transfer_limit` | IBK기업은행 기업 이체한도 인증 요청 | Request consent for IBK business transfer limit lookup. | — |
| `get_ibk_biz_transfer_limit` | IBK기업은행 기업 이체한도 결과 | Get the result of IBK business transfer limit lookup. | `transactionId` |
| `req_hana_transfer_limit` | 하나은행 출금가능금액·이체한도 인증 요청 | Request consent for Hana Bank transfer limit lookup. | — |
| `get_hana_transfer_limit` | 하나은행 출금가능금액·이체한도 결과 | Get the result of Hana Bank transfer limit lookup. | `transactionId` |
| `req_hana_biz_transfer_limit` | 하나은행 기업 출금가능금액·이체한도 인증 요청 | Request consent for Hana Bank business transfer limit lookup. | — |
| `get_hana_biz_transfer_limit` | 하나은행 기업 출금가능금액·이체한도 결과 | Get the result of Hana Bank business transfer limit lookup. | `transactionId` |
| `req_nh_transfer_limit` | NH농협은행 이체한도 인증 요청 | Request consent for NH Nonghyup Bank transfer limit lookup. | — |
| `get_nh_transfer_limit` | NH농협은행 이체한도 결과 | Get the result of NH Nonghyup Bank transfer limit lookup. | `transactionId` |
| `req_kb_passbook_copy` | KB국민은행 통장사본 인증 요청 | Request consent for KB Kookmin Bank passbook copy lookup. | `accountNumber` |
| `get_kb_passbook_copy` | KB국민은행 통장사본 결과 | Get the result of KB Kookmin Bank passbook copy lookup. | `transactionId` |
| `req_kb_biz_passbook_copy` | KB국민은행 기업 통장사본 인증 요청 | Request consent for KB Kookmin Bank business passbook copy lookup. | `accountNumber` |
| `get_kb_biz_passbook_copy` | KB국민은행 기업 통장사본 결과 | Get the result of KB Kookmin Bank business passbook copy lookup. | `transactionId` |
| `req_ibk_passbook_copy` | IBK기업은행 통장사본 인증 요청 | Request consent for IBK passbook copy lookup. | `accountNumber` |
| `get_ibk_passbook_copy` | IBK기업은행 통장사본 결과 | Get the result of IBK passbook copy lookup. | `transactionId` |
| `req_ibk_biz_passbook_copy` | IBK기업은행 기업 통장사본 인증 요청 | Request consent for IBK business passbook copy lookup. | `accountNumber` |
| `get_ibk_biz_passbook_copy` | IBK기업은행 기업 통장사본 결과 | Get the result of IBK business passbook copy lookup. | `transactionId` |
| `req_hana_passbook_copy` | 하나은행 통장사본 인증 요청 | Request consent for Hana Bank passbook copy lookup. | `accountNumber` |
| `get_hana_passbook_copy` | 하나은행 통장사본 결과 | Get the result of Hana Bank passbook copy lookup. | `transactionId` |
| `req_hana_biz_passbook_copy` | 하나은행 기업 통장사본 인증 요청 | Request consent for Hana Bank business passbook copy lookup. | `accountNumber` |
| `get_hana_biz_passbook_copy` | 하나은행 기업 통장사본 결과 | Get the result of Hana Bank business passbook copy lookup. | `transactionId` |
| `req_nh_passbook_copy` | NH농협은행 통장사본 인증 요청 | Request consent for NH Nonghyup Bank passbook copy lookup. | `accountNumber` |
| `get_nh_passbook_copy` | NH농협은행 통장사본 결과 | Get the result of NH Nonghyup Bank passbook copy lookup. | `transactionId` |
| `req_kb_bank_bundle` | KB국민은행 계좌·거래내역 통합 인증 요청 | Request consent for KB Kookmin Bank bank bundle lookup. | — |
| `get_kb_bank_bundle` | KB국민은행 계좌·거래내역 통합 결과 | Get the result of KB Kookmin Bank bank bundle lookup. | `transactionId` |
| `req_kb_biz_bank_bundle` | KB국민은행 기업 계좌·거래내역 통합 인증 요청 | Request consent for KB Kookmin Bank business bank bundle lookup. | — |
| `get_kb_biz_bank_bundle` | KB국민은행 기업 계좌·거래내역 통합 결과 | Get the result of KB Kookmin Bank business bank bundle lookup. | `transactionId` |
| `req_ibk_bank_bundle` | IBK기업은행 계좌·거래내역 통합 인증 요청 | Request consent for IBK bank bundle lookup. | — |
| `get_ibk_bank_bundle` | IBK기업은행 계좌·거래내역 통합 결과 | Get the result of IBK bank bundle lookup. | `transactionId` |
| `req_ibk_biz_bank_bundle` | IBK기업은행 기업 계좌·거래내역 통합 인증 요청 | Request consent for IBK business bank bundle lookup. | — |
| `get_ibk_biz_bank_bundle` | IBK기업은행 기업 계좌·거래내역 통합 결과 | Get the result of IBK business bank bundle lookup. | `transactionId` |
| `req_hana_bank_bundle` | 하나은행 계좌·거래내역 통합 인증 요청 | Request consent for Hana Bank bank bundle lookup. | — |
| `get_hana_bank_bundle` | 하나은행 계좌·거래내역 통합 결과 | Get the result of Hana Bank bank bundle lookup. | `transactionId` |
| `req_hana_biz_bank_bundle` | 하나은행 기업 계좌·거래내역 통합 인증 요청 | Request consent for Hana Bank business bank bundle lookup. | — |
| `get_hana_biz_bank_bundle` | 하나은행 기업 계좌·거래내역 통합 결과 | Get the result of Hana Bank business bank bundle lookup. | `transactionId` |
| `req_shinhan_biz_account_list` | 신한은행 기업 계좌목록 인증 요청 | Request consent for Shinhan Bank business account list lookup. | — |
| `get_shinhan_biz_account_list` | 신한은행 기업 계좌목록 결과 | Get the result of Shinhan Bank business account list lookup. | `transactionId` |
| `req_shinhan_biz_transaction_history` | 신한은행 기업 계좌 거래내역 인증 요청 | Request consent for Shinhan Bank business transaction history lookup. | `accountNumber` |
| `get_shinhan_biz_transaction_history` | 신한은행 기업 계좌 거래내역 결과 | Get the result of Shinhan Bank business transaction history lookup. | `transactionId` |
| `req_shinhan_biz_account_detail` | 신한은행 기업 계좌 상세내역 인증 요청 | Request consent for Shinhan Bank business account detail lookup. | `accountNumber` |
| `get_shinhan_biz_account_detail` | 신한은행 기업 계좌 상세내역 결과 | Get the result of Shinhan Bank business account detail lookup. | `transactionId` |
| `req_shinhan_biz_passbook_copy` | 신한은행 기업 통장사본 인증 요청 | Request consent for Shinhan Bank business passbook copy lookup. | `accountNumber` |
| `get_shinhan_biz_passbook_copy` | 신한은행 기업 통장사본 결과 | Get the result of Shinhan Bank business passbook copy lookup. | `transactionId` |
| `req_shinhan_biz_bank_bundle` | 신한은행 기업 계좌·거래내역 통합 인증 요청 | Request consent for Shinhan Bank business bank bundle lookup. | — |
| `get_shinhan_biz_bank_bundle` | 신한은행 기업 계좌·거래내역 통합 결과 | Get the result of Shinhan Bank business bank bundle lookup. | `transactionId` |
| `req_nh_bank_bundle` | NH농협은행 계좌·거래내역 통합 인증 요청 | Request consent for NH Nonghyup Bank bank bundle lookup. | — |
| `get_nh_bank_bundle` | NH농협은행 계좌·거래내역 통합 결과 | Get the result of NH Nonghyup Bank bank bundle lookup. | `transactionId` |
| `req_shinhan_biz_transfer_limit` | 신한은행 기업 이체한도 조회 인증 요청 | Request consent for a Shinhan Bank business account lookup: transfer limit. | — |
| `get_shinhan_biz_transfer_limit` | 신한은행 기업 이체한도 조회 결과 | Get the result of the Shinhan Bank business account lookup: transfer limit. | `transactionId` |
| `req_woori_biz_transfer_limit` | 우리은행 기업 이체한도 조회 인증 요청 | Request consent for a Woori Bank business account lookup: transfer limit. | — |
| `get_woori_biz_transfer_limit` | 우리은행 기업 이체한도 조회 결과 | Get the result of the Woori Bank business account lookup: transfer limit. | `transactionId` |
| `req_nh_biz_transfer_limit` | NH농협은행 기업 이체한도 조회 인증 요청 | Request consent for a NH Nonghyup Bank business account lookup: transfer limit. | — |
| `get_nh_biz_transfer_limit` | NH농협은행 기업 이체한도 조회 결과 | Get the result of the NH Nonghyup Bank business account lookup: transfer limit. | `transactionId` |
| `req_bccard_biz_card_limit` | BC카드 법인카드 한도조회 인증 요청 | Request consent for a BC Card corporate card lookup: card limit. | — |
| `get_bccard_biz_card_limit` | BC카드 법인카드 한도조회 결과 | Get the result of the BC Card corporate card lookup: card limit. | `transactionId` |
| `req_shinhancard_biz_card_limit` | 신한카드 법인카드 한도조회 인증 요청 | Request consent for a Shinhan Card corporate card lookup: card limit. | — |
| `get_shinhancard_biz_card_limit` | 신한카드 법인카드 한도조회 결과 | Get the result of the Shinhan Card corporate card lookup: card limit. | `transactionId` |
| `req_hanacard_biz_card_limit` | 하나카드 법인카드 한도조회 인증 요청 | Request consent for a Hana Card corporate card lookup: card limit. | — |
| `get_hanacard_biz_card_limit` | 하나카드 법인카드 한도조회 결과 | Get the result of the Hana Card corporate card lookup: card limit. | `transactionId` |
| `req_hana_biz_card_limit` | 하나은행 기업 법인카드 한도조회 인증 요청 | Request consent for a Hana Bank corporate card lookup: card limit. | — |
| `get_hana_biz_card_limit` | 하나은행 기업 법인카드 한도조회 결과 | Get the result of the Hana Bank corporate card lookup: card limit. | `transactionId` |
| `req_woori_biz_card_limit` | 우리은행 기업 법인카드 한도조회 인증 요청 | Request consent for a Woori Bank corporate card lookup: card limit. | — |
| `get_woori_biz_card_limit` | 우리은행 기업 법인카드 한도조회 결과 | Get the result of the Woori Bank corporate card lookup: card limit. | `transactionId` |
| `req_shinhan_biz_card_limit` | 신한은행 기업 법인카드 한도조회 인증 요청 | Request consent for a Shinhan Bank corporate card lookup: card limit. | — |
| `get_shinhan_biz_card_limit` | 신한은행 기업 법인카드 한도조회 결과 | Get the result of the Shinhan Bank corporate card lookup: card limit. | `transactionId` |
| `req_lottecard_biz_card_list` | 롯데카드 법인카드 목록조회 인증 요청 | Request consent for a Lotte Card corporate card lookup: card list. | — |
| `get_lottecard_biz_card_list` | 롯데카드 법인카드 목록조회 결과 | Get the result of the Lotte Card corporate card lookup: card list. | `transactionId` |
| `req_lottecard_biz_transaction_history` | 롯데카드 법인카드 이용내역조회 인증 요청 | Request consent for a Lotte Card corporate card lookup: transaction history. | — |
| `get_lottecard_biz_transaction_history` | 롯데카드 법인카드 이용내역조회 결과 | Get the result of the Lotte Card corporate card lookup: transaction history. | `transactionId` |
| `req_lottecard_biz_card_limit` | 롯데카드 법인카드 한도조회 인증 요청 | Request consent for a Lotte Card corporate card lookup: card limit. | — |
| `get_lottecard_biz_card_limit` | 롯데카드 법인카드 한도조회 결과 | Get the result of the Lotte Card corporate card lookup: card limit. | `transactionId` |
| `req_samsungcard_biz_card_list` | 삼성카드 법인카드 목록조회 인증 요청 | Request consent for a Samsung Card corporate card lookup: card list. | — |
| `get_samsungcard_biz_card_list` | 삼성카드 법인카드 목록조회 결과 | Get the result of the Samsung Card corporate card lookup: card list. | `transactionId` |
| `req_samsungcard_biz_transaction_history` | 삼성카드 법인카드 이용내역조회 인증 요청 | Request consent for a Samsung Card corporate card lookup: transaction history. | — |
| `get_samsungcard_biz_transaction_history` | 삼성카드 법인카드 이용내역조회 결과 | Get the result of the Samsung Card corporate card lookup: transaction history. | `transactionId` |
| `req_samsungcard_biz_card_limit` | 삼성카드 법인카드 한도조회 인증 요청 | Request consent for a Samsung Card corporate card lookup: card limit. | — |
| `get_samsungcard_biz_card_limit` | 삼성카드 법인카드 한도조회 결과 | Get the result of the Samsung Card corporate card lookup: card limit. | `transactionId` |
| `req_wooricard_biz_card_list` | 우리카드 법인카드 목록조회 인증 요청 | Request consent for a Woori Card corporate card lookup: card list. | — |
| `get_wooricard_biz_card_list` | 우리카드 법인카드 목록조회 결과 | Get the result of the Woori Card corporate card lookup: card list. | `transactionId` |
| `req_wooricard_biz_transaction_history` | 우리카드 법인카드 이용내역조회 인증 요청 | Request consent for a Woori Card corporate card lookup: transaction history. | — |
| `get_wooricard_biz_transaction_history` | 우리카드 법인카드 이용내역조회 결과 | Get the result of the Woori Card corporate card lookup: transaction history. | `transactionId` |
| `req_wooricard_biz_card_limit` | 우리카드 법인카드 한도조회 인증 요청 | Request consent for a Woori Card corporate card lookup: card limit. | — |
| `get_wooricard_biz_card_limit` | 우리카드 법인카드 한도조회 결과 | Get the result of the Woori Card corporate card lookup: card limit. | `transactionId` |
| `req_nhcard_biz_card_list` | NH농협카드 법인카드 목록조회 인증 요청 | Request consent for a NH Nonghyup Card corporate card lookup: card list. | — |
| `get_nhcard_biz_card_list` | NH농협카드 법인카드 목록조회 결과 | Get the result of the NH Nonghyup Card corporate card lookup: card list. | `transactionId` |
| `req_nhcard_biz_transaction_history` | NH농협카드 법인카드 이용내역조회 인증 요청 | Request consent for a NH Nonghyup Card corporate card lookup: transaction history. | — |
| `get_nhcard_biz_transaction_history` | NH농협카드 법인카드 이용내역조회 결과 | Get the result of the NH Nonghyup Card corporate card lookup: transaction history. | `transactionId` |
| `req_nhcard_biz_card_limit` | NH농협카드 법인카드 한도조회 인증 요청 | Request consent for a NH Nonghyup Card corporate card lookup: card limit. | — |
| `get_nhcard_biz_card_limit` | NH농협카드 법인카드 한도조회 결과 | Get the result of the NH Nonghyup Card corporate card lookup: card limit. | `transactionId` |
| `req_hyundaicard_biz_card_list` | 현대카드 법인카드 목록조회 인증 요청 | Request consent for a Hyundai Card corporate card lookup: card list. | — |
| `get_hyundaicard_biz_card_list` | 현대카드 법인카드 목록조회 결과 | Get the result of the Hyundai Card corporate card lookup: card list. | `transactionId` |
| `req_hyundaicard_biz_transaction_history` | 현대카드 법인카드 이용내역조회 인증 요청 | Request consent for a Hyundai Card corporate card lookup: transaction history. | — |
| `get_hyundaicard_biz_transaction_history` | 현대카드 법인카드 이용내역조회 결과 | Get the result of the Hyundai Card corporate card lookup: transaction history. | `transactionId` |
| `req_hyundaicard_biz_card_limit` | 현대카드 법인카드 한도조회 인증 요청 | Request consent for a Hyundai Card corporate card lookup: card limit. | — |
| `get_hyundaicard_biz_card_limit` | 현대카드 법인카드 한도조회 결과 | Get the result of the Hyundai Card corporate card lookup: card limit. | `transactionId` |
| `req_woori_biz_account_list` | 우리은행 기업 계좌목록 조회 인증 요청 | Request consent for a Woori Bank business account lookup: account list. | — |
| `get_woori_biz_account_list` | 우리은행 기업 계좌목록 조회 결과 | Get the result of the Woori Bank business account lookup: account list. | `transactionId` |
| `req_woori_biz_transaction_history` | 우리은행 기업 계좌 거래내역 조회 인증 요청 | Request consent for a Woori Bank business account lookup: transaction history. | `accountNumber` |
| `get_woori_biz_transaction_history` | 우리은행 기업 계좌 거래내역 조회 결과 | Get the result of the Woori Bank business account lookup: transaction history. | `transactionId` |
| `req_woori_biz_account_detail` | 우리은행 기업 계좌상세 조회 인증 요청 | Request consent for a Woori Bank business account lookup: account detail. | `accountNumber` |
| `get_woori_biz_account_detail` | 우리은행 기업 계좌상세 조회 결과 | Get the result of the Woori Bank business account lookup: account detail. | `transactionId` |
| `req_nh_biz_account_list` | NH농협은행 기업 계좌목록 조회 인증 요청 | Request consent for a NH Nonghyup Bank business account lookup: account list. | — |
| `get_nh_biz_account_list` | NH농협은행 기업 계좌목록 조회 결과 | Get the result of the NH Nonghyup Bank business account lookup: account list. | `transactionId` |
| `req_nh_biz_transaction_history` | NH농협은행 기업 계좌 거래내역 조회 인증 요청 | Request consent for a NH Nonghyup Bank business account lookup: transaction history. | `accountNumber` |
| `get_nh_biz_transaction_history` | NH농협은행 기업 계좌 거래내역 조회 결과 | Get the result of the NH Nonghyup Bank business account lookup: transaction history. | `transactionId` |
| `req_kbcard_biz_card_list` | KB국민카드 법인카드 목록조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: card list. | — |
| `get_kbcard_biz_card_list` | KB국민카드 법인카드 목록조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: card list. | `transactionId` |
| `req_kbcard_biz_card_limit` | KB국민카드 법인카드 한도조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: card limit. | — |
| `get_kbcard_biz_card_limit` | KB국민카드 법인카드 한도조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: card limit. | `transactionId` |
| `req_kbcard_biz_card_detail` | KB국민카드 법인카드 카드상세조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: card detail. | — |
| `get_kbcard_biz_card_detail` | KB국민카드 법인카드 카드상세조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: card detail. | `transactionId` |
| `req_kbcard_biz_transaction_history` | KB국민카드 법인카드 이용내역조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: transaction history. | — |
| `get_kbcard_biz_transaction_history` | KB국민카드 법인카드 이용내역조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: transaction history. | `transactionId` |
| `req_kbcard_biz_transaction_detail` | KB국민카드 법인카드 이용내역상세조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: transaction detail. | `merchantNo` |
| `get_kbcard_biz_transaction_detail` | KB국민카드 법인카드 이용내역상세조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: transaction detail. | `transactionId` |
| `req_kbcard_biz_statement` | KB국민카드 법인카드 이용대금명세서조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: statement. | — |
| `get_kbcard_biz_statement` | KB국민카드 법인카드 이용대금명세서조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: statement. | `transactionId` |
| `req_kbcard_biz_next_payment` | KB국민카드 법인카드 결제예정내역조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: next payment. | — |
| `get_kbcard_biz_next_payment` | KB국민카드 법인카드 결제예정내역조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: next payment. | `transactionId` |
| `req_kbcard_biz_overdue` | KB국민카드 법인카드 연체현황조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: overdue. | — |
| `get_kbcard_biz_overdue` | KB국민카드 법인카드 연체현황조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: overdue. | `transactionId` |
| `req_kbcard_biz_monthly_usage` | KB국민카드 법인카드 월별사용액조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: monthly usage. | `cardNumber` |
| `get_kbcard_biz_monthly_usage` | KB국민카드 법인카드 월별사용액조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: monthly usage. | `transactionId` |
| `req_kbcard_biz_slip_history` | KB국민카드 법인카드 매입전표조회 인증 요청 | Request consent for a KB Kookmin Card corporate card lookup: slip history. | `cardNumber` |
| `get_kbcard_biz_slip_history` | KB국민카드 법인카드 매입전표조회 결과 | Get the result of the KB Kookmin Card corporate card lookup: slip history. | `transactionId` |
| `req_hana_biz_card_list` | 하나은행 기업 법인카드 목록·결제예정 조회 인증 요청 | Request consent for a Hana Bank corporate card lookup: card list. | — |
| `get_hana_biz_card_list` | 하나은행 기업 법인카드 목록·결제예정 조회 결과 | Get the result of the Hana Bank corporate card lookup: card list. | `transactionId` |
| `req_hana_biz_card_transaction_history` | 하나은행 기업 법인카드 승인내역조회 인증 요청 | Request consent for a Hana Bank corporate card lookup: card transaction history. | — |
| `get_hana_biz_card_transaction_history` | 하나은행 기업 법인카드 승인내역조회 결과 | Get the result of the Hana Bank corporate card lookup: card transaction history. | `transactionId` |
| `req_hanacard_biz_card_list` | 하나카드 법인카드 목록조회 인증 요청 | Request consent for a Hana Card corporate card lookup: card list. | — |
| `get_hanacard_biz_card_list` | 하나카드 법인카드 목록조회 결과 | Get the result of the Hana Card corporate card lookup: card list. | `transactionId` |
| `req_hanacard_biz_transaction_history` | 하나카드 법인카드 이용내역조회 인증 요청 | Request consent for a Hana Card corporate card lookup: transaction history. | — |
| `get_hanacard_biz_transaction_history` | 하나카드 법인카드 이용내역조회 결과 | Get the result of the Hana Card corporate card lookup: transaction history. | `transactionId` |
| `req_shinhan_biz_card_list` | 신한은행 기업 법인카드 목록조회 인증 요청 | Request consent for a Shinhan Bank corporate card lookup: card list. | — |
| `get_shinhan_biz_card_list` | 신한은행 기업 법인카드 목록조회 결과 | Get the result of the Shinhan Bank corporate card lookup: card list. | `transactionId` |
| `req_shinhan_biz_card_transaction_history` | 신한은행 기업 법인카드 이용내역조회 인증 요청 | Request consent for a Shinhan Bank corporate card lookup: card transaction history. | — |
| `get_shinhan_biz_card_transaction_history` | 신한은행 기업 법인카드 이용내역조회 결과 | Get the result of the Shinhan Bank corporate card lookup: card transaction history. | `transactionId` |
| `req_woori_biz_card_list` | 우리은행 기업 법인카드 목록조회 인증 요청 | Request consent for a Woori Bank corporate card lookup: card list. | — |
| `get_woori_biz_card_list` | 우리은행 기업 법인카드 목록조회 결과 | Get the result of the Woori Bank corporate card lookup: card list. | `transactionId` |
| `req_ibk_biz_card_list` | IBK기업은행 법인카드 목록조회 인증 요청 | Request consent for a IBK corporate card lookup: card list. | — |
| `get_ibk_biz_card_list` | IBK기업은행 법인카드 목록조회 결과 | Get the result of the IBK corporate card lookup: card list. | `transactionId` |
| `req_ibk_biz_card_limit` | IBK기업은행 법인카드 한도조회 인증 요청 | Request consent for a IBK corporate card lookup: card limit. | — |
| `get_ibk_biz_card_limit` | IBK기업은행 법인카드 한도조회 결과 | Get the result of the IBK corporate card lookup: card limit. | `transactionId` |
| `req_ibk_biz_card_transaction_history` | IBK기업은행 법인카드 이용내역조회 인증 요청 | Request consent for a IBK corporate card lookup: card transaction history. | `cardNumber` |
| `get_ibk_biz_card_transaction_history` | IBK기업은행 법인카드 이용내역조회 결과 | Get the result of the IBK corporate card lookup: card transaction history. | `transactionId` |
| `req_ibk_biz_card_transaction_detail` | IBK기업은행 법인카드 이용내역상세조회 인증 요청 | Request consent for a IBK corporate card lookup: card transaction detail. | `cardNumber`, `approvalNo` |
| `get_ibk_biz_card_transaction_detail` | IBK기업은행 법인카드 이용내역상세조회 결과 | Get the result of the IBK corporate card lookup: card transaction detail. | `transactionId` |
| `req_ibk_biz_monthly_usage` | IBK기업은행 법인카드 월별 결제금액조회 인증 요청 | Request consent for a IBK corporate card lookup: monthly usage. | `cardNumber` |
| `get_ibk_biz_monthly_usage` | IBK기업은행 법인카드 월별 결제금액조회 결과 | Get the result of the IBK corporate card lookup: monthly usage. | `transactionId` |
| `req_ibk_biz_next_payment` | IBK기업은행 법인카드 이번 결제예정금액조회 인증 요청 | Request consent for a IBK corporate card lookup: next payment. | — |
| `get_ibk_biz_next_payment` | IBK기업은행 법인카드 이번 결제예정금액조회 결과 | Get the result of the IBK corporate card lookup: next payment. | `transactionId` |
| `req_ibk_biz_statement` | IBK기업은행 법인카드 이용대금명세서조회 인증 요청 | Request consent for a IBK corporate card lookup: statement. | — |
| `get_ibk_biz_statement` | IBK기업은행 법인카드 이용대금명세서조회 결과 | Get the result of the IBK corporate card lookup: statement. | `transactionId` |
| `req_ibk_biz_overdue` | IBK기업은행 법인카드 연체현황조회 인증 요청 | Request consent for a IBK corporate card lookup: overdue. | — |
| `get_ibk_biz_overdue` | IBK기업은행 법인카드 연체현황조회 결과 | Get the result of the IBK corporate card lookup: overdue. | `transactionId` |
| `req_ibk_biz_slip_history` | IBK기업은행 법인카드 매출표매입내역조회 인증 요청 | Request consent for a IBK corporate card lookup: slip history. | `cardNumber` |
| `get_ibk_biz_slip_history` | IBK기업은행 법인카드 매출표매입내역조회 결과 | Get the result of the IBK corporate card lookup: slip history. | `transactionId` |
| `req_ibk_biz_transit_history` | IBK기업은행 법인카드 교통·하이패스 이용내역조회 인증 요청 | Request consent for a IBK corporate card lookup: transit history. | `cardNumber` |
| `get_ibk_biz_transit_history` | IBK기업은행 법인카드 교통·하이패스 이용내역조회 결과 | Get the result of the IBK corporate card lookup: transit history. | `transactionId` |

### Identity · 신분증 (`/mcp/identity`, 16)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `identi_card1` | [Text] 주민등록증 진위 확인 | Verify the authenticity of a Korean resident registration card (jumin-deungnokjeung) using text input. | `name`, `rrn1`, `rrn2`, `date` |
| `identi_card2` | [Text] 운전면허증 진위 확인 | Check Korean driver license number and personal details. ghost_num is optional: when sent (6 letters/digits), the match decision also covers the printed ghost(serial) number. | `birth_y`, `birth_m`, `birth_d`, `name`, `licen_no0`, `licen_no1`, `licen_no2`, `licen_no3` |
| `identi_card3` | [Text] 여권 진위 확인 | Verify the authenticity of a Korean passport using text input. | `name`, `pass_num`, `made_date`, `exp_date`, `birth_date` |
| `identi_card4` | [Text] 주민등록등본 진위 확인 | Verify the authenticity of a Korean resident registration certificate (jumin-deungnok-deungbon) using text input. | `doc_num1`, `doc_num2`, `doc_num3`, `doc_num4`, `type` |
| `identi_card5` | [Text] 외국인등록증 진위 확인 | Verify the authenticity of a Korean alien registration card (residence card) using text input. | `rrn`, `made_date` |
| `identi_card_image1` | [Image/PDF] 주민등록증 진위 확인 | Verify the authenticity of a Korean resident registration card from an image or PDF file. | — |
| `identi_card_image2` | [Image/PDF] 운전면허증 진위 확인 | Verify the authenticity of a Korean driver license from an image or PDF file. The ghost(serial) number read from the card is also checked against the official record. | — |
| `identi_card_image3` | [Image/PDF] 여권 진위 확인 | Verify the authenticity of a Korean passport from an image or PDF file. | — |
| `identi_card_image4` | [Image/PDF] 주민등록등본 진위 확인 | Verify the authenticity of a Korean resident registration certificate from an image or PDF file. | — |
| `identi_card_image5` | [Image/PDF] 외국인등록증 진위 확인 | Verify the authenticity of a Korean alien registration card (residence card) from an image or PDF file. | — |
| `name_rrn_auth` | 성명/주민등록번호 실명확인 | Verify that a Korean name and resident registration number (RRN) match a real registered person. | `name`, `rrn1`, `rrn2` |
| `hide_rrn` | 개인정보 마스킹(주민등록번호) | Mask resident registration numbers found in an image and return the masked image. | `type` |
| `identity_document_residence_card` | 외국인등록증 개인정보 마스킹 | Extract key fields from a Korean residence card, permanent resident card, or overseas Korean resident card image and mask the last 6 digits of the registration or domestic residence report number. | — |
| `identity_document_passport` | 여권 개인정보 마스킹 | Extract key fields from a passport image and mask the passport number and MRZ area. | — |
| `identity_document_id_card` | 주민등록증 개인정보 마스킹 | Extract key fields from a Korean resident registration card image and mask the last 6 digits of the RRN. | — |
| `identity_document_driver_license` | 운전면허증 개인정보 마스킹 | Extract key fields from a Korean driver license image and mask the last 6 digits of the RRN. | — |

### OCR · 문자인식 (`/mcp/ocr`, 8)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `ocr` | 이미지 텍스트 추출(OCR) | Extract text from an image file (OCR). | — |
| `business_doc_ocr` | 사업자 서류 판독(OCR) | Read a Korean business registration certificate, e-commerce (mail-order) business registration certificate, corporate registry certificate or seal certificate image and return each field (registration number, business name, representative, address, issue date, officers). Resident registration numbers are masked. Optionally checks the current business status. | — |
| `payment_card_ocr` | 결제카드 판독(OCR) | Read a credit or debit card photo and return the masked card number (first 6 and last 4 digits only), expiry and cardholder name. The full card number is never returned or stored. | — |
| `ocr_identi1` | 주민등록증 텍스트 추출(OCR) | Extract key fields from a Korean resident registration card (jumin card) image via OCR. | — |
| `ocr_identi2` | 운전면허증 텍스트 추출(OCR) | Extract key fields from a Korean driver license image via OCR. | — |
| `ocr_identi3` | 여권 텍스트 추출(OCR) | Extract key fields from a passport image via OCR. | — |
| `ocr_identi4` | 주민등록등본 텍스트 추출(OCR) | Extract key fields from a Korean certified copy of resident registration (deungbon) image via OCR. | — |
| `ocr_identi5` | 외국인등록증 텍스트 추출(OCR) | Extract key fields from a Korean alien registration card (residence card) image via OCR. | — |

### Finance · 금융 (`/mcp/finance`, 7)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `transfer_1won` | 1원 인증 | Send a 1 KRW verification deposit to a Korean bank account and return the 4-character verification code printed on the transaction. | `account_num` |
| `account_realname` | 계좌 예금주 실명 조회 | Look up the account holder name of a Korean bank account. | `account_num` |
| `bank_code` | 은행코드 조회 | List Korean bank codes and names. | — |
| `crypto_market` | 암호화폐 통합 시세·김치프리미엄 | Compare Korean-won crypto prices with global USDT prices and return the Korea premium (kimchi premium) per coin. | — |
| `exchange_rate` | 환율 조회(월평균·연평균·일별) | Monthly and yearly average exchange rates, plus daily base rates, against the Korean won (KRW) for about 50 major currencies. | — |
| `loan_interest_rate` | 대출금리 조회 | Daily fixed base rates and yields by loan term for the requested business day. | — |
| `intl_interest_rate` | 국제금리 조회 | Daily international interest rates (overnight RFRs such as SOFR and ESTR, term rates and CIRR) by currency and term. SOFR·ESTR·TONA 등 국제금리와 통화별 중장기 고시 금리를 일자별로 조회합니다. date(YYYYMMDD)를 생략하면 오늘이고, 영업일 기준이며 비영업일이면 직전 영업일 고시를 돌려주고 as_of_date 로 실제 고시일을 알립니다. | — |

### Web & Web Data · 웹 · 검색 · 웹 데이터 (`/mcp/web`, 89)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `nslookup` | 도메인으로 IP 조회 | Resolve a domain name to its currently registered IP addresses (DNS lookup). | `domain` |
| `reverse_ip` | IP로 도메인 조회 | Reverse IP lookup: list domains that have been hosted on a given IP address. | `ip` |
| `location` | 도메인/IP 위치 조회 | Look up the geographic location of a domain or IP address. | `address` |
| `ip_intel` | IP 평판 조회 | Summarize IP reputation: country, ISP, ASN, and Tor/VPN/proxy/hosting signals. | `ip` |
| `ip_history` | IP 변경 이력 조회 | Look up the historical IP address changes of a domain. | `domain` |
| `whois` | WHOIS 조회 | WHOIS lookup for a domain or IP address, returning registration and ownership information. | `address` |
| `url_html` | URL HTML 추출 | Fetch a web page and return its rendered HTML source. | `url` |
| `url_screenshot` | URL 화면캡처 | Capture a screenshot of a web page and return it as a JPEG image. | `url` |
| `url_similarity` | URL 유사도 비교 | Compare two web pages and judge how similar they are. | `url1`, `url2` |
| `google_search` | 구글 키워드 검색 | Google keyword search: return web search results (link, title, snippet) for a keyword. | `keyword` |
| `google_image_search` | 구글 이미지 검색(키워드로 검색) | Google image search by keyword: return image results (image URL, source link, title). | `keyword` |
| `google_news_search` | 구글 뉴스 검색 | Google News search: return news results (title, publisher, published time, link) for a keyword. | `keyword` |
| `google_shopping_search` | 구글 쇼핑 검색 | Google Shopping search: return product results (title, price, shop, rating, link) for a keyword. | `keyword` |
| `google_maps_search` | 구글 지도 장소 검색 | Google Maps place search: return up to 20 places (name, address, phone, rating, reviews, hours, coordinates) for a keyword. | `keyword` |
| `google_rank_check` | 구글 검색 순위 확인 | Google rank check: find where a domain ranks (1-100) in Google results for a keyword. | `keyword`, `domain` |
| `google_lens_search` | 구글 렌즈 검색(이미지로 검색) | Reverse image search: upload an image and get visually matching web pages and labels. | — |
| `crawl_youtube` | 유튜브 계정 정보 조회 | Look up a YouTube channel profile and its latest uploaded videos. | `user_id` |
| `youtube_search` | 유튜브 검색 | Search YouTube by keyword and list videos, shorts, channels or playlists with title, channel, duration, views and thumbnail. Supports sort (relevance, date, views, rating) and filters (upload date, type, duration). | `query` |
| `youtube_playlist` | 유튜브 재생목록 조회 | Look up a public YouTube playlist: title, channel, video count and the list of videos in it. | `url` |
| `youtube_channel` | 유튜브 채널 조회 | Look up a YouTube channel (name, handle, subscribers, description) and list items of its videos, shorts, live or playlists tab. | `channel` |
| `youtube_hashtag` | 유튜브 해시태그 영상 조회 | List videos on a YouTube hashtag page. | `hashtag` |
| `youtube_comments` | 유튜브 댓글 조회 | List comments of a public YouTube video sorted by top or newest, with author, text, likes, pinned/hearted flags and optional replies. | `url` |
| `youtube_metadata` | 유튜브 영상 정보 조회 | Look up metadata of a public YouTube video: title, channel, duration, views, likes, upload date, description, tags, chapters and thumbnails. | `url` |
| `youtube_thumbnail` | 유튜브 썸네일 다운로드 | Download the largest thumbnail of a public YouTube video as a JPG image. | `url` |
| `youtube_subtitle_list` | 유튜브 자막 목록 조회 | List the manual and auto-generated subtitle languages available for a public YouTube video. | `url` |
| `youtube_subtitle` | 유튜브 자막 다운로드 | Download the subtitles of a public YouTube video in one language as VTT, SRT or plain text. | `url`, `lang` |
| `instagram_profile` | 인스타그램 프로필 조회 | Instagram public profile: followers, following, posts count, bio, verification and the 12 latest posts. | — |
| `instagram_post` | 인스타그램 게시물·릴스 조회 | Instagram post or reel by URL: likes, comments count, views, caption, hashtags and media URLs. | `url` |
| `amazon_product` | 아마존 상품 정보 조회 | Amazon product by URL or ASIN: title, price, rating, reviews count, availability, seller, features, images. | — |
| `x_profile` | X 프로필 조회 | X (Twitter) public profile: followers, following, posts count, bio, verification and recent posts with engagement. | — |
| `x_post` | X 게시물 조회 | X (Twitter) post by URL: text, time, likes, reposts, replies, views, hashtags and media URLs. | `url` |
| `coupang_product` | 쿠팡 상품 조회 | Coupang product by URL or product id: title, prices, discount, rating, reviews, stock, seller, options, categories, images, option pinning by item_id/vendor_item_id, observation time and cache flag. Sold-out items are returned and billed (is_in_stock false, price may be empty). | — |
| `linkedin_company` | 링크드인 회사 조회 | LinkedIn company page by URL: name, about, industries, company size, headquarters, followers, employees and updates. | `url` |
| `linkedin_job` | 링크드인 채용공고 조회 | LinkedIn job posting by URL: title, company, location, employment type, seniority, industries, description, posted date and applicants. | `url` |
| `url_to_markdown` | URL을 Markdown·JSON으로 변환 | Return the main content of a web page as clean Markdown and structured JSON (headings, links, images, plain text). | `url` |
| `web_capture_extract` | 웹페이지 캡처+텍스트 좌표 | Capture a full-page screenshot and return the on-screen text blocks with their x/y/width/height coordinates. | `url` |
| `web_scrape` | 웹페이지 본문 추출(Markdown·JSON) | 한 URL의 화면에 보이는 내용 전체를 Markdown·텍스트·링크·메타데이터·표·폼·섹션으로 돌려줍니다. | `url` |
| `web_reader` | URL 리더(Jina 호환) | URL 하나의 화면에 보이는 내용을 Markdown으로 바꿔 돌려줍니다. | `url` |
| `web_map` | 사이트 URL 지도 | robots.txt·sitemap을 따라 사이트의 URL 목록을 모읍니다. | `url` |
| `web_links` | 페이지 링크 추출 | 한 페이지의 링크를 절대 주소·표시 글자·rel·내부/외부·다음 페이지 여부와 함께 돌려줍니다. | `url` |
| `web_metadata` | 페이지 메타데이터 | 제목·설명·OG·Twitter·canonical·hreflang·RSS/Atom 피드·JSON-LD 요약·언어·응답 상태를 한 번에 돌려줍니다. | `url` |
| `web_sitemap` | 사이트맵 URL 목록 | robots.txt 의 Sitemap 지시와 sitemap index 를 따라 URL 만 빠르게 모읍니다. | `url` |
| `web_parse_pdf` | PDF 텍스트 추출 | PDF URL의 글자를 페이지별로 뽑아 텍스트·Markdown과 표 후보를 돌려줍니다. | `url` |
| `web_diff` | 페이지 변경 감지 | 이전 스냅샷과 현재 페이지를 비교해 바뀐 줄·섹션·이미지·링크를 돌려줍니다. | `url` |
| `web_extract` | 구조화 데이터 추출 | 선택자(schema) 또는 프롬프트·스키마 설명으로 페이지에서 원하는 값만 뽑습니다. URLs 여러 개와 웹검색 기반 추출도 요청 안에서 처리합니다. | `url` |
| `web_site_search` | 사이트 내 검색 | 사이트맵·링크에서 검색어가 들어간 URL을 찾아 상위 몇 건의 본문을 가져옵니다. | `url`, `search` |
| `web_search` | 한국형 웹 검색 | 네이버·다음·구글에서 검색해 제목·링크·스니펫을 요청 안에서 바로 돌려줍니다. | `query` |
| `web_crawl` | 사이트 전체 페이지 탐색 | 한 사이트를 깊이·페이지 수 조건으로 따라가며 본문을 요청 안에서 모읍니다. | `url` |
| `web_batch_scrape` | 여러 URL 한 번에 | 최대 50개 URL의 본문을 요청 안에서 한 번에 모읍니다. | `urls` |
| `web_llmstxt` | llms.txt 생성 | 사이트의 주요 페이지를 읽어 AI 에이전트용 llms.txt(목록)와 llms-full.txt(본문 전체)를 만들어 줍니다. | `url` |
| `web_research` | 딥 리서치(근거 링크 포함 종합 답변) | 질문 하나로 웹을 검색하고 상위 페이지를 읽은 뒤, 근거 번호를 단 종합 답변을 돌려줍니다. | `query` |
| `price_watch` | 가격 변동 감지 | 상품 페이지에서 가격을 뽑아 이전 값과 비교합니다. | `url` |
| `naver_rank` | 네이버 검색 순위 | 네이버 검색 결과 상위 노출(제목·링크·요약)을 돌려줍니다. | `keyword` |
| `job_postings` | 채용공고 검색 | 국내 채용공고를 검색해 기업·직무·지역·마감일을 돌려줍니다. | `keyword` |
| `hiring_signal` | 채용 증가 신호 | 기업별 채용공고 수와 직무 분포로 성장 신호를 계산합니다. | `keyword` |
| `subsidy_program` | 정부 지원사업 공고 | 키워드로 정부·지자체 지원사업 공고를 찾아 제목·기관·기간·링크를 돌려줍니다. | `keyword` |
| `company_news` | 기업 뉴스 조회 | 기업명으로 최근 뉴스를 모아 제목·날짜·언론사·링크를 돌려줍니다. | `keyword` |
| `used_car_price` | 중고차 시세 | 차종 이름으로 중고차 매물의 판매 희망가·연식·등급·주행거리와 평균·중앙값을 돌려줍니다. 국산차·수입차·승합차·화물차를 연식(`year_from`·`year_to`)·등급(`grade`)·주행거리·가격·연료·지역으로 좁힐 수 있습니다. | `keyword` |
| `car_market_trend` | 차종별 시세 추이 | 차종별로 매물의 판매 희망가를 가격대와 연식별로 나눠 분포와 최저·최고·평균·중앙값을 계산합니다. 연식·등급·주행거리·연료·지역으로 좁힐 수 있습니다. | `keyword` |
| `apt_school` | 학교 기본정보·위치 조회 | 학교명(최대 10개)으로 학교 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. | `keyword` |
| `commercial_zone` | 상권 업종 분석 | 반경 내 점포 수와 업종 밀집도, 단위 면적당 점포 밀도를 공개 상가업소 목록으로 계산합니다. | `keyword` |
| `auction_insight` | 경매 수익성 분석 | 경매 물건의 감정가·최저입찰가·유찰 횟수에 같은 지역 낙찰가율을 적용해 예상 낙찰가와 최저가 대비 격차를 계산합니다. | `keyword` |
| `realestate_news` | 지역 부동산 뉴스 | 지역·정책 키워드로 최근 부동산 뉴스를 모읍니다. | `keyword` |
| `ip_geo_basic` | IP 위치 기본 조회 | Basic IP geolocation (country, region, city, coordinates, timezone). | `ip` |
| `ip_geo_detail` | IP 위치·네트워크 상세 조회 | Detailed IP geolocation and network intelligence (ASN, ISP, organization, privacy flags). | `ip` |
| `ip_asn` | IP ASN 조회 | Look up the autonomous system number (ASN) and network of an IP address. | `ip` |
| `ip_isp` | IP ISP 조회 | Look up the ISP, organization and connection type of an IP address. | `ip` |
| `ip_domain` | IP 도메인 조회 | Look up the domain, organization and ASN associated with an IP address. | `ip` |
| `ip_connection_type` | IP 연결 유형 조회 | Look up the connection type, user type and mobile network of an IP address. | `ip` |
| `ip_network` | IP 네트워크 대역 조회 | Look up the CIDR network range, ASN and ISP of an IP address. | `ip` |
| `ip_geo_confidence` | IP 위치 정확도 조회 | Look up IP geolocation accuracy radius and confidence grades. | `ip` |
| `ip_eu_check` | IP EU 국가 여부 조회 | Check whether an IP address is located in a European Union member country. | `ip` |
| `ip_company` | IP 기업·조직 정보 조회 | Look up the company, organization, domain and ASN behind an IP address. | `ip` |
| `ip_vpn_check` | IP VPN 여부 판정 | Check whether an IP address is an anonymous VPN, with confidence and evidence. | `ip` |
| `ip_proxy_check` | IP 프록시 여부 판정 | Check whether an IP address is a public or residential proxy, with confidence and evidence. | `ip` |
| `ip_hosting_check` | IP 호스팅 여부 판정 | Check whether an IP address belongs to a hosting or data center network. | `ip` |
| `ip_tor_check` | IP Tor 출구 여부 판정 | Check whether an IP address is a Tor exit node using the official exit list and traits. | `ip` |
| `ip_anonymous` | IP 익명 네트워크 종합 판정 | Comprehensive check for VPN, proxy, Tor, hosting and anonymous relay signals. | `ip` |
| `ip_risk_score` | IP 위험도 점수 | Compute an IP risk score (0-100) with level, factors and recommended action. | `ip` |
| `ip_region_policy` | IP 지역 정책 판정 | Evaluate whether an IP address satisfies a country/subdivision allow-list policy. | `ip` |
| `ip_bot_likelihood` | IP 봇 가능성 점수 | Score how likely an IP address is automated or bot traffic, with factors. | `ip` |
| `threat_ip_check` | IP 위협 이력 조회 | Check whether an IP address is or was listed as an attack source, botnet command server or anonymity network exit, with a risk score. | `ip` |
| `threat_wallet_check` | 가상자산 지갑 위협 이력 조회 | Check whether a crypto wallet address is sanctioned or has been frozen by a stablecoin issuer. | `address` |
| `threat_phone_check` | 해외 발신번호 신고 이력 조회 | Check whether a North American phone number has been repeatedly reported for unwanted calls. | `phone` |
| `ip_threat` | IP 위협·악성 행위 조회 | Check whether an IP address has malicious-behaviour records, with a 0-99 score and behaviour codes. | `ip` |
| `ip_threat_bulk` | IP 대량 위협 조회 | Check up to 1,000 IP addresses for malicious-behaviour records in one call. | `ips` |
| `ip_threat_feed` | IP 위협 피드 | Download the malicious-IP feed as a full snapshot or the changes since a version, for firewall sync. | — |
| `threat_ip_list` | 악성 해킹 IP 목록 조회 | List malicious IP addresses seen in hacking and attack attempts, with pagination. | — |
| `ip_geo_batch` | IP 위치·위험 일괄 조회 | Bulk IP geolocation and risk summary for up to 1,000 IP addresses. | `ips` |

### File Conversion · 파일 변환 (`/mcp/convert`, 63)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `stt` | 오디오 텍스트 변환(STT) | Convert a speech audio file to text (STT). | — |
| `tts_jobs_create` | TTS 작업 접수 | 한국어 TTS를 접수합니다. | — |
| `tts_gemini_create` | Gemini TTS 작업 접수 | Gemini 음성에 목소리·낭독 스타일·본문 또는 화자별 발화를 전달합니다. | — |
| `tts_gemini_voices` | Gemini TTS 목소리 목록 | 공개 기본·확장 목소리, 성별·공식 음색, 검증 시각을 조회합니다. | — |
| `tts_openai_create` | ChatGPT TTS 작업 접수 | ChatGPT 음성으로 목소리·낭독 스타일·본문 또는 발화를 전달합니다. | — |
| `tts_openai_voices` | ChatGPT TTS 목소리 목록 | ChatGPT TTS에서 사용할 수 있는 목소리와 음색 특성을 조회합니다. | — |
| `tts_options` | TTS 표현·화자 옵션 | Gemini·ChatGPT의 표현 옵션과 화자 수 제한을 조회합니다. | — |
| `tts_quote` | TTS 예상 요금 | 합성·정규화 예상 요금과 최대 예약금을 조회합니다. | — |
| `tts_jobs_status` | TTS 작업 상태 조회 | Get the public status and result availability of a TTS job. | `job_id` |
| `tts_jobs_cancel` | TTS 작업 취소 | waiting 또는 processing TTS 작업에 취소를 요청합니다. | `job_id` |
| `tts_jobs_result` | TTS MP3 결과 다운로드 | Download the completed MP3 result once as base64. | `job_id` |
| `tts_jobs_subtitles` | TTS ASS 자막 다운로드 | Download the completed ASS subtitles once as base64. | `job_id` |
| `voice_change` | 음성 변조 | Modulate the voice in a video or audio file to a lower or higher pitch. | `type` |
| `face_blur` | 얼굴 모자이크 처리 | Detect faces in an image and blur (mosaic) them. | — |
| `pdf_to_docx` | PDF 파일 DOCX 변환 | Convert a PDF file to a DOCX (Word) file. | — |
| `pdf_to_image` | PDF 파일 이미지 변환 | Convert each page of a PDF file to PNG images, returned as a ZIP archive. | — |
| `pdf_merge` | PDF 파일 합치기 | Merge two PDF files into one. | — |
| `html_to_pdf` | HTML PDF 변환 | Render HTML code into a PDF file. | `html` |
| `docx_to_pdf` | DOCX 파일을 PDF 파일로 변환 | Convert a DOCX (Word) file to a PDF file. | — |
| `hwp_to_pdf` | 한글(HWP) 파일을 PDF로 변환 | Convert a Hangul document (HWP, HWPX) to PDF. | `file_url` |
| `file_convert` | 파일 형식 변환 | Convert a file to another format. | `to`, `file_url` |
| `file_to_markdown` | 파일을 Markdown으로 변환 | Convert a document file to Markdown text. | `file_url` |
| `json_to_excel` | JSON 데이터 EXCEL 파일 변환 | Convert JSON data into an Excel (XLSX) file. | `data_list` |
| `base64_to_image` | base64 이미지 변환 | Decode a base64-encoded image string back into an image file. | `base64` |
| `set_watermark` | 비가시성 워터마크 삽입 | Embed an invisible watermark code into an image. | `code` |
| `get_watermark` | 비가시성 워터마크 조회 | Read the invisible watermark code embedded in an image. | — |
| `draw_watermark_pdf` | PDF 워터마크 삽입 | Draw a visible text watermark across every page of a PDF file. PDF 파일 전체 페이지에 텍스트 워터마크를 삽입한 PDF 를 반환합니다. | `wm` |
| `draw_watermark_image` | Image 워터마크 삽입 | Draw a visible text watermark across an image. | `wm` |
| `remove_watermark_image` | 이미지 워터마크 제거 | Remove a visible logo or text watermark from an image the user owns or may edit. | `rights_confirmed`, `image_url` |
| `remove_watermark_pdf` | PDF 워터마크 제거 | Remove background text or stamp watermarks from a PDF the user owns or may edit, keeping body text selectable. | `rights_confirmed`, `pdf_url` |
| `remove_watermark_video` | 동영상 워터마크 제거 | Remove a fixed logo or text watermark from a video the user owns or may edit. | `rights_confirmed`, `regions`, `video_url` |
| `form_document` | 서식 자동작성 | Generate a Korean business form (contract, certificate, application) from free-form text or explicit fields and return it as PDF, DOCX, HWPX, RTF, HTML, Markdown, TXT, JSON, or XLSX. | `form` |
| `form_list` | 서식 목록 | List the Korean form documents that form_document can generate, with category, purpose, field counts, and availability status (free, no charge). | — |
| `form_fields` | 서식 필드 정의 | Show the input fields of one Korean form document: key, label, type, required, example (free, no charge). | `form` |
| `form_preview` | 서식 인식 미리보기 | Preview how a Korean form would be filled from free-form text or explicit fields without generating a file (free, no charge). | `form` |
| `form_bundle` | 서식 묶음 ZIP | Generate up to 10 Korean forms in one call and return a single ZIP with the documents and an index file. | `forms` |
| `form_ai_fill` | 서식 AI 채우기 | Read a plain-language description of a situation and fill the fields of one Korean form document, returning the values only (no file). | `form`, `text` |
| `document_create` | 문서 만들기 | 빈 문서 또는 양식으로 새 문서를 만들고 문서함에 저장합니다. | `request_id` |
| `document_list` | 내 문서 목록 | 보관 중인 내 문서 목록과 보관기한을 확인합니다. | — |
| `document_get` | 내 문서 열기 | 저장한 문서의 제목·본문·버전을 확인합니다. | `document_id` |
| `document_update` | 문서 수정 | 편집한 문서를 저장합니다. | `document_id`, `version`, `request_id` |
| `document_delete` | 문서 삭제 | 내 문서와 다운로드 파일을 삭제합니다. | `document_id` |
| `document_ai_write` | AI 문서 작성 | 에이픽에이전트로 문서 초안·양식 채우기·선택 문장 수정을 제안받습니다. | `text`, `request_id` |
| `document_quote` | 문서 다운로드 견적 | 현재 내용의 DOCX 다운로드 가격과 무료 재다운로드 여부를 확인합니다. | `document_id`, `version` |
| `document_download` | 문서 DOCX 다운로드 | 편집한 문서를 DOCX로 받습니다. | `document_id`, `version`, `content_hash`, `request_id` |
| `document_quota` | 문서 AI 이용 기준 | 웹 무료 체험과 공개 API의 AI 이용 기준을 확인합니다. | — |
| `document_template` | 서식·판본 불러오기 | 서식과 선택한 판본의 편집 문서를 불러옵니다. | `form` |
| `document_templates` | 핵심 문서 작성 기준 | 핵심 서식의 목적·말투·필수 항목·작성 기준을 검색합니다. | — |
| `document_assist` | 문서 작성 보조 | 입력 근거에 따른 항목 채우기·선택 문장 수정·서식 추천을 제안받습니다. | `text`, `request_id` |
| `document_review` | 문서 검토 | 문서의 입력 오류와 확인할 문장을 검토합니다. | `document`, `request_id` |
| `document_attachment_list` | 문서 첨부 목록 | 내 문서의 첨부 목록을 확인합니다. | `document_id` |
| `document_attachment_add` | 문서 첨부 추가 | 내 문서에 파일을 추가합니다. | `document_id`, `name`, `base64`, `request_id` |
| `document_attachment_remove` | 문서 첨부 삭제 | 내 문서의 지정 첨부를 삭제합니다. | `document_id`, `attachment_id` |
| `document_download_bundle` | 문서·첨부 ZIP 다운로드 | DOCX와 첨부를 ZIP으로 받습니다. | `document_id`, `version`, `content_hash`, `request_id` |
| `document_download_pdf` | 문서 PDF 다운로드 | 현재 문서를 PDF로 받습니다. | `document_id`, `version`, `content_hash`, `request_id` |
| `document_workflow_quote` | 문서 작성 단계 견적 | 문서 분석 한 단계의 총 견적을 확인합니다. | — |
| `document_workflow_start` | 대화 문서 작성 시작 | 최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. | `max_points`, `request_id` |
| `document_workflow_get` | 문서 작성 상태 | 내 문서 작업의 상태·확인 질문·초안·검증 결과를 조회합니다. | `job_id` |
| `document_workflow_answer` | 문서 작성 추가 답변 | 확인 질문에 답변하여 다음 단계를 접수합니다. | `job_id`, `text`, `max_points`, `request_id` |
| `document_workflow_apply` | 문서 초안 저장 | 작업에서 제안한 초안을 내 문서함에 저장합니다. | `job_id`, `request_id` |
| `document_workflow_cancel` | 문서 작성 취소 | 미완료 작업을 취소하고 예약 포인트를 반환합니다. | `job_id` |
| `document_verify` | 문서 자료·규칙 검증 | 저장된 문서를 입력 근거 및 필수 항목·계산 규칙과 대조합니다. | `document_id`, `version` |
| `document_finalize` | 문서 완성본 확정 | 현재 버전의 검증에서 차단 항목이 없을 때만 완성본으로 확정합니다. | `document_id`, `version`, `verification_hash` |

### Vision · 이미지·영상 분석 (`/mcp/vision`, 8)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `nsfw_detection` | 선정적인 컨텐츠(NSFW) 탐지 | Detect whether an image contains NSFW (violent or sexually explicit) content and return an nsfw_score. | — |
| `image_similarity` | 이미지 유사도 비교 | Compare a base image with another image and return a similarity score. | — |
| `video_to_mp3` | 동영상 MP3 추출 | Extract the audio track of a video file as an MP3 file. | — |
| `extract_video_thumbnail` | 동영상 미리보기 이미지 추출 | Extract preview thumbnail images from a video at regular intervals and return them as a ZIP file. | — |
| `word_cloud` | 워드클라우드 생성 | Generate a word cloud image (JPEG) from input text, sizing each word by frequency. | `text` |
| `face_detection` | 이미지 얼굴 인식 | Detect faces in an image and return their coordinates. | — |
| `face_similarity` | 얼굴 유사도 비교 | Compare the main face in a reference image with the face in another image and return a 0-1 similarity score, a match decision and a level (high/medium/low). Use it to check an ID card photo against a selfie. | — |
| `kyc_verify` | eKYC 본인확인 | Verify identity with an ID photo and a short selfie video or photo: ID screen-capture/editor detection, real-person liveness (turning the head left and right), and face match against the ID. Requires a single-use capture session from /rest/kyc_session. | `session` |

### AI & LLM (`/mcp/ai`, 35)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `llm_models` | LLM 모델 카탈로그 | List available text-generation LLM models with per-token pricing and max context. | — |
| `llm_chat` | LLM 채팅 | Send a chat request to a selected LLM model and receive the assistant reply. | `model` |
| `text_summary` | 텍스트 요약 AI | Summarize a long text (up to 100,000 characters) into a concise Korean summary. | `text` |
| `text_polish` | 텍스트 다듬기 AI | Polish a text (up to 100,000 characters) by fixing grammar, spelling, and awkward phrasing. | `text` |
| `image_generate` | 이미지 한 장 생성 | 텍스트만 사용하거나 참고 이미지와 텍스트를 함께 사용해 이미지 한 장을 생성합니다. | `prompt` |
| `image_edit` | 이미지 한 장 편집 | 원본 이미지와 편집 지시로 이미지 한 장을 편집합니다. | `prompt` |
| `image_quote` | 이미지 견적 조회 | 모델·방식·크기·품질 기준 이미지 장당 포인트를 미리 조회합니다. | `model` |
| `image_batch_create` | 이미지 대량 작업 생성 | 이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. | `mode`, `prompt`, `image_count` |
| `image_batch_status` | 이미지 대량 작업 상태 | 대량 이미지 작업의 진행 상태, 선차감·환급·현재 차감 포인트를 조회합니다. | `job_id` |
| `image_batch_result` | 이미지 대량 작업 결과 | 완료된 대량 작업 결과 중 지정한 한 장을 이미지 콘텐츠로 반환합니다. | `job_id`, `index` |
| `seedance_jobs_create` | Seedance 영상 작업 접수 | Submit an asynchronous Seedance video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Seedance 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, seedance_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. | `prompt` |
| `seedance_jobs_status` | Seedance 영상 작업 상태 | Check the status of a Seedance video generation job submitted via seedance_jobs_create. Seedance 영상 작업의 진행 상태를 조회합니다. | `job_id` |
| `veo_jobs_create` | Veo 영상 작업 접수 | Submit an asynchronous Veo video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Veo 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, veo_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. | `prompt` |
| `veo_jobs_status` | Veo 영상 작업 상태 | Check the status of a Veo video generation job submitted via veo_jobs_create. Veo 영상 작업의 진행 상태를 조회합니다. | `job_id` |
| `kling_jobs_create` | Kling 영상 작업 접수 | Submit an asynchronous Kling video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Kling 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, kling_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. | `prompt` |
| `kling_jobs_status` | Kling 영상 작업 상태 | Check the status of a Kling video generation job submitted via kling_jobs_create. Kling 영상 작업의 진행 상태를 조회합니다. | `job_id` |
| `gemini_jobs_create` | Gemini 영상 작업 접수 | Submit an asynchronous Gemini video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Gemini 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, gemini_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. | `prompt` |
| `gemini_jobs_status` | Gemini 영상 작업 상태 | Check the status of a Gemini video generation job submitted via gemini_jobs_create. Gemini 영상 작업의 진행 상태를 조회합니다. | `job_id` |
| `wan_jobs_create` | Wan 3.0 영상 작업 접수 | Submit an asynchronous Wan 3.0 video generation job. | `prompt` |
| `wan_jobs_status` | Wan 3.0 영상 작업 상태 | Check the status of a Wan 3.0 video generation job submitted via wan_jobs_create. | `job_id` |
| `minimax_jobs_create` | MiniMax H3 영상 작업 접수 | Submit an asynchronous MiniMax H3 video generation job. | `prompt` |
| `minimax_jobs_status` | MiniMax H3 영상 작업 상태 | Check the status of a MiniMax H3 video generation job submitted via minimax_jobs_create. | `job_id` |
| `grok_jobs_create` | Grok Imagine Video 영상 작업 접수 | Submit an asynchronous Grok Imagine Video video generation job. | `prompt` |
| `grok_jobs_status` | Grok Imagine Video 영상 작업 상태 | Check the status of a Grok Imagine Video video generation job submitted via grok_jobs_create. | `job_id` |
| `vidu_jobs_create` | Vidu Q4 Preview 영상 작업 접수 | Submit an asynchronous Vidu Q4 Preview video generation job. | `prompt` |
| `vidu_jobs_status` | Vidu Q4 Preview 영상 작업 상태 | Check the status of a Vidu Q4 Preview video generation job submitted via vidu_jobs_create. | `job_id` |
| `magi_jobs_create` | Magi 2 영상 작업 접수 | Submit an asynchronous Magi 2 video generation job. | `prompt` |
| `magi_jobs_status` | Magi 2 영상 작업 상태 | Check the status of a Magi 2 video generation job submitted via magi_jobs_create. | `job_id` |
| `happywan_jobs_create` | HappyWan 영상 작업 접수 | Submit an asynchronous HappyWan video generation job. | `prompt` |
| `happywan_jobs_status` | HappyWan 영상 작업 상태 | Check the status of a HappyWan video generation job submitted via happywan_jobs_create. | `job_id` |
| `happyhorse_jobs_create` | HappyHorse 영상 작업 접수 | Submit an asynchronous HappyHorse video generation job. | `prompt` |
| `happyhorse_jobs_status` | HappyHorse 영상 작업 상태 | Check the status of a HappyHorse video generation job submitted via happyhorse_jobs_create. | `job_id` |
| `llm_sessions` | LLM 대화 세션 관리 | Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can continue a conversation with only session_id and the new question. | `action` |
| `text_pronunciation` | 한글 표기 정규화 | Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5마리 → 다섯 마리, 400km → 사백 킬로미터). | `text` |
| `doc_struct` | 문서 정형화 추출 | Turn an unstructured document into structured data. | — |

### All server only · 통합 서버 전용 (`/mcp/all`, 1)

| Tool | 이름 | Summary | Required 필수 입력 |
| --- | --- | --- | --- |
| `find_tools` | APICK 도구 찾기 | Recommend the best-matching APICK tools for a task described in Korean or English. | `task` |

<!-- inventory:end -->
