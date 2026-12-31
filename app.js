
const TRANSLATIONS = {
  en: {
    nav_home: "Home", nav_mf: "MF & SIP", nav_ins: "Insurance", nav_fd: "Fixed Deposits", nav_comp: "Disclosures",
    mnav_mf: "Mutual Funds, SIP & SWP", mnav_ins: "Insurance (Life, Health, Motor)", mnav_fd: "Fixed Deposits", mnav_comp: "Disclosures & Contact",
    theme_to_light: "☀ Light", theme_to_dark: "☾ Liquid Dark",
    hero_kicker: "Bhavya Jayesh Ghunchala · AMFI-Registered Mutual Fund Distributor (ARN-334325)",
    hero_h1: 'Long-term investing, <span class="wb-word-wrap"><span class="serif-accent wb-word is-active">disciplined</span><span class="serif-accent wb-word">systematic</span><span class="serif-accent wb-word">transparent</span><span class="serif-accent wb-word">goal-aligned</span></span> for every stage of family life.',
    hero_lead: "<strong>AMFI-Registered Mutual Fund Distributor (ARN-334325)</strong> in Jamnagar serving clients pan-India with execution support for <strong>Regular Plan Mutual Funds (SIP &amp; SWP)</strong>, <strong>Life, Health &amp; Motor Insurance</strong>, and <strong>Fixed Deposits</strong>.",
    hero_cta1: "Request a callback", hero_cta2: "Explore MF & SIP Calculator",
    fw_title: "3-Pillar Distribution Framework", fw_1_k: "1. Invest", fw_1_v: "MF, SIP & SWP", fw_2_k: "2. Protect", fw_2_v: "Life, Health & Motor", fw_3_k: "3. Deposits", fw_3_v: "FDs & Debt",
    office_short: "117, Siddharth Shopping Centre, Jamnagar",
    prod_head: "Product Offerings", prod_sub: "Click any product to explore details, or request a callback directly below.", prod_cb: "Request a callback",
    sc_mf_t: "Mutual Funds", sc_mf_d: "Regular Plan Equity, Hybrid & Debt funds across AMCs; ELSS eligible u/s 80C (Old Tax Regime only).",
    sc_sip_t: "SIP & SWP", sc_sip_d: "Set up systematic monthly investments (subject to scheme minimums) or periodic SWP withdrawals.",
    sc_in_t: "Insurance", sc_in_d: "IRDAI PoSP-eligible Life, Health & Motor categories (informational enquiry only; insurer terms apply).",
    sc_fd_t: "Fixed Deposits", sc_fd_d: "Bank & Corporate FDs with cumulative or periodic payouts; subject to issuer terms and credit risk.",
    btn_details: "Details", btn_inquire: "Inquire", btn_calc: "Calculator", btn_start_sip: "Start SIP", btn_quote: "Inquire", btn_rates: "Check Rates",
    lead_tag: "Direct Enquiry • ARN-334325", lead_h2: "Request a Distributor Callback", lead_sub: "Share your product interest below to connect directly via WhatsApp or Email for execution support.", lead_calc_btn: "Open SIP Calculator →",
    f_name: "Full Name *", f_name_ph: "e.g. Rajesh Patel", f_phone: "Mobile / WhatsApp *", f_phone_ph: "e.g. 9876543210", f_email: "Email (Optional)", f_budget: "Approx. Amount / SIP", f_budget_ph: "e.g. ₹10,000/month or ₹2 Lakh",
    f_prods: "Product Interest", pp_mf: "Mutual Funds", pp_sip: "SIP", pp_swp: "SWP", pp_ins: "Life & Health Insurance", pp_motor: "Motor Insurance", pp_fd: "Fixed Deposits",
    f_note: "Enquiry / Message (Optional)", f_note_ph: "e.g. Enquiring about ELSS, term insurance, or starting an SIP", f_err: "Please enter your Name and Mobile Number first.", f_err_phone: "Please enter a valid 10-digit mobile number (digits only).",
    btn_wa: "Submit Enquiry →", btn_em: "Submit via Form (Email)", btn_call: "Call +91 9227 10 30 10",
    btn_submitting: "Submitting...", btn_audit_submit: "Request Callback →", btn_retry: "Retry Submission →",
    slot_label: "Preferred time slot:",
    f_ok_audit_title: "Callback Request Received!",
    f_ok_audit_body: "Thank you. Your callback request has been submitted and we will reach out shortly. Need to connect sooner?",
    f_ok_lead_title: "Enquiry Received!",
    f_ok_lead_body: "Thank you. Your enquiry has been submitted and we will respond shortly. Need to connect directly?",
    f_ok_wa_link: "Message on WhatsApp",
    f_ok_email_link: "Email info@bhavyaghunchala.in",
    f_ok_call_link: "Call +91 9227 10 30 10",
    f_err_submit: "We could not submit your enquiry right now (service error). Your entered details are preserved — please retry or contact us directly:",
    f_err_network: "Network error while submitting your enquiry. Your entered details are preserved — please check your connection and retry, or contact us directly:",
    f_err_api: "The form service could not accept this submission. Your entered details are preserved — please retry in a moment or contact us directly:",
    mf_h2: "Mutual Funds, SIP & SWP", mf_sub: "Industry insights, scheme categories, Regular Plan disclosures, and an illustrative SIP calculator.", mf_cta: "Start Enquiry →",
    kpi_1_l: "Industry Ending AUM", kpi_1_v: "₹88.89 Lakh Cr", kpi_1_s: "As of November 30, 2026 (AMFI)",
    kpi_2_l: "Monthly Average AUM", kpi_2_v: "₹88.83 Lakh Cr", kpi_2_s: "November 2026 average asset base",
    kpi_3_l: "Monthly SIP Inflow", kpi_3_v: "₹31,965 Cr", kpi_3_s: "Nov-26 (Oct-26: ₹32,160 Cr)",
    kpi_4_l: "SIP AUM & Accounts", kpi_4_v: "₹19.47 Lakh Cr", kpi_4_s: "9.99 Cr contributing SIP accounts",
    sip_kicker: "ILLUSTRATIVE SIP CALCULATOR", sip_h2: "Explore Systematic Investing", sip_sub: "Slide to view a mathematical compounding illustration (capped at 12% p.a. per AMFI guidelines).",
    sip_amt_lbl: "Monthly SIP Amount", sip_yrs_lbl: "Investment Period", sip_rate_lbl: "Assumed Annual Rate (Illustration)", sip_inv: "Invested", sip_gain: "Illustrative Gain", sip_tot: "Illustrative Value",
    sip_apply: "Use This SIP in Inquiry Form →", sip_disc: "*For illustration purposes only (capped at 12% p.a. in line with AMFI guidelines). This does not depict or guarantee the future performance of any mutual fund scheme. Mutual Fund investments are subject to market risks, read all scheme related documents carefully.",
    why_mf_h3: "About Mutual Funds, SIP & SWP", why_mf_sub: "SEBI-regulated, market-linked investment products distributed under Regular Plans (subject to market risks, exit loads & lock-in periods where applicable).",
    why_1_t: "SIP (Systematic Investment Plan)", why_1_d: "Allows periodic investing (subject to scheme minimums), helping build discipline over time without trying to time the market. Returns are market-linked and not assured.",
    why_2_t: "SWP (Systematic Withdrawal Plan)", why_2_d: "Allows withdrawing a chosen periodic amount from your holdings. Withdrawals are not fixed or guaranteed returns and can reduce your capital if market returns are lower than the withdrawal rate.",
    why_3_t: "Equity Funds", why_3_d: "Large Cap, Flexi Cap, Mid Cap, Small Cap & ELSS (Section 80C deduction applies under the Old Tax Regime only, with 3-year lock-in, subject to prevailing tax laws).",
    why_4_t: "Hybrid & Debt Funds", why_4_d: "Balanced Advantage, Multi-Asset Allocation, Liquid Funds & Corporate Bond Funds — subject to interest rate, credit, and market risks as stated in the SID/KIM.",
    ins_posp_notice: '<strong>Informational &amp; Callback Only (Non-ISNP):</strong> This website does not generate quotes, compare specific plans, collect premiums/KYC, or issue policies. It is strictly an informational overview. All insurance solicitation, quoting, and policy issuance occur exclusively through the sponsoring IRDAI-registered insurance broker&rsquo;s authorized platform and are limited to IRDAI-approved PoSP-eligible products.',
    ins_pill: "General Information • Life, Health & Motor",
    ins_h2: "Insurance Awareness — Life, Health & Motor", ins_sub: "General overview of IRDAI-approved PoSP-eligible protection categories, subject to respective insurer underwriting, product limits, and policy terms.", ins_cta: "Request Insurance Callback →", ins_btn_disc: "View Disclosures",
    ins_sum_h: "PoSP Scope Overview", ins_sum_badge: "Non-ISNP • Enquiry Only",
    ins_sum_1_l: "Website Role", ins_sum_1_v: "Info & Callback Only",
    ins_sum_2_l: "Eligible Products", ins_sum_2_v: "IRDAI PoSP Categories",
    ins_sum_3_l: "Policy Issuance", ins_sum_3_v: "Authorized Broker Platform",
    ins_1_t: "Life Insurance", ins_1_d: "General overview of IRDAI-approved PoSP-eligible individual life protection categories, subject to insurer non-medical underwriting and policy terms.", ins_1_a_t: "Term Life Category", ins_1_a_d: "Eligible non-linked pure term options, subject to insurer eligibility and underwriting.", ins_1_b_t: "Endowment & Micro-Insurance", ins_1_b_d: "Subject to IRDAI PoSP sum-assured limits and applicable policy conditions.", ins_1_cta: "Request Callback",
    ins_2_t: "Health Insurance", ins_2_d: "General overview of PoSP-eligible individual and family floater health cover categories, subject to IRDAI product limits, exclusions, and waiting periods.", ins_2_a_t: "Individual & Family Floater", ins_2_a_d: "Indemnity cover within IRDAI PoSP limits; cashless facility subject to insurer network & pre-authorization.", ins_2_b_t: "Fixed Benefit & Micro Covers", ins_2_b_d: "PoSP-eligible critical illness / hospital cash categories (subject to regulatory caps & waiting periods).", ins_2_cta: "Request Callback",
    ins_3_t: "Motor / Vehicle Insurance", ins_3_d: "General overview of PoSP-eligible private car, two-wheeler, and commercial motor categories, subject to policy terms and IRDAI limits.", ins_3_a_t: "Package & Third-Party (Act-Only)", ins_3_a_d: "Own-damage, theft, and statutory third-party liability options as filed by insurers.", ins_3_b_t: "Optional Insurer Add-ons", ins_3_b_d: "Add-on covers such as zero-depreciation or roadside assistance where offered in policy wordings.", ins_3_cta: "Request Callback",
    ins_band_h3: "Have questions about general policy terms or callback requests?", ins_band_p: "Share your contact details for a callback; official brochures and disclosures are provided through authorized channels.",
    ins_disc: '<strong>Insurance Disclosure:</strong> Insurance is the subject matter of solicitation and is governed strictly by the respective insurer&rsquo;s policy terms, conditions, exclusions, underwriting, product limits, and waiting periods. This page is strictly informational and callback-only (not an Insurance Self-Network Platform / ISNP). Distribution is restricted to IRDAI-approved PoSP-eligible products through the sponsoring IRDAI-registered insurance broker&rsquo;s authorized platform (no rebating permitted under Section 41 of the Insurance Act, 1938). No claim settlement or return guarantees are implied. Sponsoring broker registration details, PoSP code, and grievance contact will be displayed upon written compliance confirmation. For insurance grievances, escalate via <a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">IRDAI Bima Bharosa</a>.',
    fd_h2: "Fixed Deposits (Bank & Corporate FDs)", fd_sub: "Explore fixed-tenure Bank and Corporate deposit options with cumulative or periodic interest payout schedules.", fd_cta: "Check Latest FD Options →",
    fd_1_t: "Cumulative & Regular Payout FDs", fd_1_d: "Choose compounding at maturity or monthly/quarterly/annual interest payouts as offered by the issuer.",
    fd_2_t: "FD Laddering & Liquidity", fd_2_d: "Split deposits across 1-year, 2-year, and 3–5-year maturities so funds mature periodically (premature withdrawal rules apply).",
    fd_3_t: "Senior Citizen & Tax-Saver FDs", fd_3_d: "Explore senior-citizen rate benefits and 5-year tax-saving FDs eligible under Section 80C (Old Tax Regime only, subject to prevailing tax rules).",
    fd_disc: "<strong>Fixed Deposit Disclosure:</strong> Interest rates, credit ratings, premature withdrawal penalties, and terms are governed by the respective bank or corporate issuer. Scheduled bank deposits are insured by DICGC up to ₹5 lakh per depositor per bank (aggregate of principal and interest). <strong>Corporate FDs carry credit/default risk and are not covered by DICGC insurance.</strong> Always check the issuer's current credit rating and offer document before investing.",
    comp_h2: "Regulatory Disclosures, Compliance & Contact", comp_sub: "Structured in accordance with SEBI & AMFI guidelines for Mutual Fund Distributors.",
    comp_badge: "AMFI-Registered Mutual Fund Distributor", comp_arn: 'AMFI Registration Number: <strong style="color:var(--ink);">ARN-334325</strong> &bull; Valid till: <strong style="color:var(--ink);">09 July 2028</strong> &bull; KYD Compliant',
    comp_mob_l: "Mobile Number", comp_mob_s: "Call / Investor Support", comp_em_l: "Email Address", comp_em_s: "Official Correspondence", comp_addr_l: "Registered Office Address", comp_addr_v: "117, Siddharth Shopping Centre, Jamnagar, Gujarat - 361005", comp_btn_em: "Email Distributor",
    comp_stat_tag: "Statutory SEBI & AMFI Disclosures", comp_stat_h3: "Mandatory Investor Information", comp_quote: "“Mutual Fund investments are subject to market risks, read all scheme related documents carefully.”",
    disc_1: "<strong>Registration Status:</strong> Bhavya Jayesh Ghunchala is an <strong>AMFI-Registered Mutual Fund Distributor</strong> holding <strong>ARN-334325</strong> (valid till <strong>09 July 2028</strong>, KYD compliant). We are <strong>not</strong> a SEBI-Registered Investment Adviser (RIA) or Research Analyst (RA) and do not charge advisory fees or provide comprehensive financial planning.",
    disc_2: "<strong>Commission Disclosure (Regular Plans vs. Direct Plans):</strong> We distribute <strong>Regular Plans</strong> of Mutual Fund schemes and earn monetary trail commissions from Asset Management Companies (AMCs) out of the scheme's Total Expense Ratio (TER), under SEBI's full-trail model (no upfront commissions, gifts, or rebates). <strong>Direct Plans</strong> have a lower expense ratio with no distributor commission and can be purchased directly through AMCs or MF Central. AMC-wise and scheme-wise indicative trail commission disclosures (November 2026) are published below.",
    disc_4: "<strong>No Assured Returns:</strong> Past performance is not indicative of future results. Neither the distributor nor any AMC guarantees or assures any returns. Calculator illustrations are capped at 12% p.a. and are for conceptual illustration only.",
    disc_5: '<strong>Code of Conduct &amp; Grievance Redressal:</strong> Operations adhere to the AMFI Code of Conduct (suitability &amp; risk profiling). For Mutual Fund grievances, write to <a href="mailto:info@bhavyaghunchala.in" style="color:var(--ink);font-weight:600;">info@bhavyaghunchala.in</a> or escalate via <a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">SEBI SCORES</a> / <a href="https://smartodr.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">SMART ODR</a>. For insurance grievances, use <a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">IRDAI Bima Bharosa</a>.',
    foot_sub: "AMFI-Registered Mutual Fund Distributor • ARN-334325",
    foot_disc: '<strong>Statutory Disclaimer:</strong> Mutual Fund investments are subject to market risks, read all scheme related documents carefully. Bhavya Jayesh Ghunchala is an AMFI-Registered Mutual Fund Distributor (ARN-334325) dealing in Regular Plans (trail commission paid by AMCs), not a SEBI-Registered Investment Adviser. <a href="#compliance" style="color:var(--ink);font-weight:600;">View Full Disclosures</a>',
    yr_1: "Year", yr_n: "Years", pa_suf: "% p.a.", cr_unit: "Cr", l_unit: "L",
    tr_1_l: "AMFI-Registered Distributor", tr_1_s: "KYD compliant & NISM certified",
    tr_2_l: "Full Trail Commission Model", tr_2_s: "Disclosed in line with AMFI norms",
    tr_3_l: "Paperless Digital Onboarding", tr_3_s: "Jamnagar desk serving clients nationwide",
    tr_4_l: "Core Product Categories", tr_4_s: "Mutual Funds, Insurance & FDs",
    sticky_audit: "Request Callback",
    mod_h3: "Request a Distributor Callback",
    mod_sub: "Share your details for execution or servicing assistance across Regular Plan Mutual Funds, Insurance, or Fixed Deposits.",
    f_err_consent: "Please tick the consent checkbox to proceed.",
    consent_lead: 'I consent to be contacted by Bhavya Jayesh Ghunchala (AMFI-Registered Mutual Fund Distributor, ARN-334325) regarding my enquiry. Regular Plans carry AMC-paid trail commission; Direct Plans have lower expense ratios with no distributor commission. I have read the <button type="button" class="privacy-link-btn" onclick="openPrivacyModal()">Privacy Policy</button>.',
    consent_audit: 'I consent to be contacted by Bhavya Jayesh Ghunchala (ARN-334325) regarding my enquiry. Mutual Fund investments are subject to market risks; Regular Plans carry AMC-paid trail commission. I have read the <button type="button" class="privacy-link-btn" onclick="openPrivacyModal()">Privacy Policy</button>.',
    ins_chk_h2: "4 Policy Terms to Review in Official Brochures",
    ins_chk_sub: "Always read the insurer’s official policy wording, Customer Information Sheet (CIS), and exclusions before applying.",
    ins_chk_btn: "Request a Callback →",
    ins_chk_1_t: "<span>01.</span> Co-Payment Clauses",
    ins_chk_1_d: "Check whether a policy includes mandatory or optional co-payment percentages specifying the policyholder’s share of eligible claim bills.",
    ins_chk_2_t: "<span>02.</span> Room Rent & Sub-Limits",
    ins_chk_2_d: "Review room category eligibility, sub-limits, and any proportionate deduction terms stated in the insurer’s policy schedule.",
    ins_chk_3_t: "<span>03.</span> Waiting Periods & Exclusions",
    ins_chk_3_d: "Verify initial, specific-illness, and pre-existing disease (PED) waiting windows, along with permanent exclusions in the brochure.",
    ins_chk_4_t: "<span>04.</span> Sum Insured, Limits & Underwriting",
    ins_chk_4_d: "Review sum insured limits, eligibility criteria, nomination details, and official insurer disclosures before deciding.",
    ins_faq_1_q: "How is a personal health policy different from an employer group policy?",
    ins_faq_1_a: "Employer group policies apply only during active employment and carry employer-defined limits. Individual or family floater policies are separate contracts governed by their own insurer terms, waiting periods, and renewal conditions.",
    ins_faq_2_q: "What factors should be reviewed when considering life cover?",
    ins_faq_2_a: "Refer to official product brochures and evaluate factors such as dependents’ needs, existing liabilities, policy term, exclusions, and eligibility under the insurer’s non-medical underwriting rules for PoSP-eligible products.",
    ins_faq_3_q: "How are policy requests, renewals, and grievances handled?",
    ins_faq_3_a: "This website only accepts callback enquiries. All policy applications, premium payments, issuances, and renewals are processed directly on the sponsoring IRDAI-registered broker’s or insurer’s official platform. Service requests and grievances follow official escalation channels, including IRDAI Bima Bharosa."
  },
  hi: {
    nav_home: "होम", nav_mf: "MF व SIP", nav_ins: "बीमा", nav_fd: "फिक्स्ड डिपॉजिट", nav_comp: "डिस्क्लोजर",
    mnav_mf: "म्यूचुअल फंड, SIP और SWP", mnav_ins: "बीमा (जीवन, स्वास्थ्य, मोटर)", mnav_fd: "फिक्स्ड डिपॉजिट (FD)", mnav_comp: "डिस्क्लोजर और संपर्क",
    theme_to_light: "☀ लाइट", theme_to_dark: "☾ डार्क",
    hero_kicker: "भव्य जयेश घुंचाला · AMFI-पंजीकृत म्यूचुअल फंड वितरक (ARN-334325)",
    hero_h1: 'दीर्घकालिक निवेश, परिवार के हर पड़ाव पर <span class="serif-accent">अनुशासित</span>।',
    hero_lead: "जामनगर में <strong>AMFI-पंजीकृत म्यूचुअल फंड वितरक (ARN-334325)</strong> — <strong>रेगुलर प्लान म्यूचुअल फंड (SIP और SWP)</strong>, <strong>जीवन, स्वास्थ्य और मोटर बीमा</strong> तथा <strong>फिक्स्ड डिपॉजिट</strong> के लिए पैन-इंडिया डिजिटल निष्पादन सहायता।",
    hero_cta1: "कॉलबैक अनुरोध करें", hero_cta2: "MF और SIP कैलकुलेटर देखें",
    fw_title: "3-स्तंभ वितरण ढांचा", fw_1_k: "1. निवेश", fw_1_v: "MF, SIP और SWP", fw_2_k: "2. सुरक्षा", fw_2_v: "जीवन, स्वास्थ्य, मोटर", fw_3_k: "3. जमा", fw_3_v: "FD और डेट फंड",
    office_short: "117, सिद्धार्थ शॉपिंग सेंटर, जामनगर",
    prod_head: "उत्पाद श्रेणियां", prod_sub: "विवरण देखने के लिए किसी भी उत्पाद पर क्लिक करें, या नीचे कॉलबैक अनुरोध करें।", prod_cb: "कॉलबैक अनुरोध करें",
    sc_mf_t: "म्यूचुअल फंड", sc_mf_d: "रेगुलर प्लान इक्विटी, हाइब्रिड और डेट फंड; ELSS धारा 80C लाभ केवल पुरानी कर व्यवस्था में।",
    sc_sip_t: "SIP और SWP", sc_sip_d: "योजना की न्यूनतम राशि के अनुसार नियमित मासिक निवेश (SIP) या समयबद्ध निकासी (SWP)।",
    sc_in_t: "बीमा (इंश्योरेंस)", sc_in_d: "IRDAI PoSP-पात्र जीवन, स्वास्थ्य और मोटर श्रेणियाँ (केवल सामान्य जानकारी व कॉलबैक हेतु; बीमा कंपनी की शर्तें लागू)।",
    sc_fd_t: "फिक्स्ड डिपॉजिट", sc_fd_d: "बैंक व कॉर्पोरेट FD; कॉर्पोरेट FD में क्रेडिट/डिफ़ॉल्ट जोखिम लागू होता है।",
    btn_details: "विवरण", btn_inquire: "पूछताछ", btn_calc: "कैलकुलेटर", btn_start_sip: "SIP शुरू करें", btn_quote: "पूछताछ", btn_rates: "ब्याज दर देखें",
    lead_tag: "सीधी पूछताछ • ARN-334325", lead_h2: "वितरक कॉलबैक अनुरोध करें", lead_sub: "निष्पादन सहायता हेतु WhatsApp या ईमेल के माध्यम से जुड़ने के लिए अपनी जानकारी साझा करें।", lead_calc_btn: "SIP कैलकुलेटर खोलें →",
    f_name: "पूरा नाम *", f_name_ph: "उदा. राजेश पटेल", f_phone: "मोबाइल / WhatsApp *", f_phone_ph: "उदा. 9876543210", f_email: "ईमेल (वैकल्पिक)", f_budget: "अनुमानित राशि / SIP", f_budget_ph: "उदा. ₹10,000/माह या ₹2 लाख",
    f_prods: "इच्छुक उत्पाद चुनें", pp_mf: "म्यूचुअल फंड", pp_sip: "SIP", pp_swp: "SWP", pp_ins: "जीवन व स्वास्थ्य बीमा", pp_motor: "मोटर बीमा", pp_fd: "फिक्स्ड डिपॉजिट",
    f_note: "संदेश (वैकल्पिक)", f_note_ph: "उदा. ELSS, टर्म बीमा या SIP की जानकारी", f_err: "कृपया पहले अपना नाम और मोबाइल नंबर दर्ज करें।", f_err_phone: "कृपया केवल अंकों में 10-अंकीय मोबाइल नंबर दर्ज करें।",
    btn_wa: "पूछताछ भेजें →", btn_em: "ईमेल हेतु सबमिट करें", btn_call: "कॉल +91 9227 10 30 10",
    btn_submitting: "सबमिट हो रहा है...", btn_audit_submit: "कॉलबैक अनुरोध →", btn_retry: "पुनः प्रयास करें →",
    slot_label: "पसंदीदा समय:",
    f_ok_audit_title: "कॉलबैक अनुरोध प्राप्त हुआ!",
    f_ok_audit_body: "धन्यवाद। आपका कॉलबैक अनुरोध जमा हो गया है और हम शीघ्र संपर्क करेंगे। सीधे जुड़ना चाहें?",
    f_ok_lead_title: "पूछताछ प्राप्त हुई!",
    f_ok_lead_body: "धन्यवाद। आपकी पूछताछ जमा हो गई है और हम शीघ्र उत्तर देंगे। सीधे संपर्क करना चाहें?",
    f_ok_wa_link: "WhatsApp पर संदेश भेजें",
    f_ok_email_link: "ईमेल info@bhavyaghunchala.in",
    f_ok_call_link: "कॉल +91 9227 10 30 10",
    f_err_submit: "अभी आपकी पूछताछ जमा नहीं हो सकी (सर्वर त्रुटि)। आपकी जानकारी सुरक्षित है — कृपया पुनः प्रयास करें या सीधे संपर्क करें:",
    f_err_network: "नेटवर्क त्रुटि के कारण पूछताछ जमा नहीं हो सकी। आपकी जानकारी सुरक्षित है — कृपया इंटरनेट जांचकर पुनः प्रयास करें या सीधे संपर्क करें:",
    f_err_api: "फॉर्म सेवा ने यह अनुरोध स्वीकार नहीं किया। आपकी जानकारी सुरक्षित है — कृपया कुछ देर में पुनः प्रयास करें या सीधे संपर्क करें:",
    mf_h2: "म्यूचुअल फंड, SIP और SWP", mf_sub: "उद्योग की जानकारी, स्कीम श्रेणियां, रेगुलर प्लान डिस्क्लोजर और उदाहरणार्थ SIP कैलकुलेटर।", mf_cta: "पूछताछ शुरू करें →",
    kpi_1_l: "उद्योग की कुल AUM", kpi_1_v: "₹88.89 लाख करोड़", kpi_1_s: "30 नवंबर 2026 तक (AMFI)",
    kpi_2_l: "मासिक औसत AUM", kpi_2_v: "₹88.83 लाख करोड़", kpi_2_s: "नवंबर 2026 औसत संपत्ति आधार",
    kpi_3_l: "मासिक SIP निवेश", kpi_3_v: "₹31,965 करोड़", kpi_3_s: "नवंबर-26 (अक्टूबर-26: ₹32,160 Cr)",
    kpi_4_l: "SIP AUM और खाते", kpi_4_v: "₹19.47 लाख करोड़", kpi_4_s: "9.99 Cr सक्रिय SIP खाते",
    sip_kicker: "उदाहरणार्थ SIP कैलकुलेटर", sip_h2: "व्यवस्थित निवेश का उदाहरण देखें", sip_sub: "AMFI दिशानिर्देशों के अनुरूप अधिकतम 12% वार्षिक दर तक गणितीय कंपाउंडिंग उदाहरण।",
    sip_amt_lbl: "मासिक SIP राशि", sip_yrs_lbl: "निवेश अवधि", sip_rate_lbl: "मानित वार्षिक दर (उदाहरण हेतु)", sip_inv: "कुल निवेश", sip_gain: "उदाहरणार्थ अंतर", sip_tot: "उदाहरणार्थ मूल्य",
    sip_apply: "इस SIP को पूछताछ फॉर्म में भरें →", sip_disc: "*केवल उदाहरण हेतु (AMFI दिशानिर्देशों के अनुसार अधिकतम 12% वार्षिक तक)। यह किसी म्यूचुअल फंड योजना के भावी प्रदर्शन की गारंटी नहीं है। म्यूचुअल फंड निवेश बाजार जोखिमों के अधीन हैं, योजना से जुड़े सभी दस्तावेज ध्यान से पढ़ें।",
    why_mf_h3: "म्यूचुअल फंड, SIP और SWP के बारे में", why_mf_sub: "SEBI द्वारा विनियमित, बाजार से जुड़े निवेश उत्पाद जो रेगुलर प्लान के तहत वितरित किए जाते हैं।",
    why_1_t: "SIP (व्यवस्थित निवेश योजना)", why_1_d: "योजना की न्यूनतम शर्तों के अनुसार नियमित निवेश। रिटर्न बाजार से जुड़े होते हैं और निश्चित नहीं हैं।",
    why_2_t: "SWP (व्यवस्थित निकासी योजना)", why_2_d: "तय राशि की समयबद्ध निकासी की सुविधा। यह निश्चित या गारंटीड रिटर्न नहीं है; कम रिटर्न होने पर मूलधन घट सकता है।",
    why_3_t: "इक्विटी फंड", why_3_d: "लार्ज कैप, फ्लेक्सी कैप, मिड कैप, स्मॉल कैप और ELSS (धारा 80C लाभ केवल पुरानी कर व्यवस्था में, 3 वर्ष लॉक-इन)।",
    why_4_t: "हाइब्रिड और डेट फंड", why_4_d: "बैलेंस्ड एडवांटेज, मल्टी-एसेट एलोकेशन, लिक्विड फंड और कॉर्पोरेट बॉन्ड फंड — SID/KIM के अनुसार बाजार व क्रेडिट जोखिमों के अधीन।",
    ins_posp_notice: '<strong>केवल जानकारी व कॉलबैक हेतु (गैर-ISNP):</strong> यह वेबसाइट कोई कोट जनरेट नहीं करती, विशेष प्लान की तुलना नहीं करती, प्रीमियम/KYC नहीं लेती और पॉलिसी जारी नहीं करती। यह केवल सामान्य जानकारी के लिए है। बीमा आग्रह, कोट और पॉलिसी जारी करने की सभी प्रक्रियाएँ केवल प्रायोजक IRDAI-पंजीकृत बीमा ब्रोकर के अधिकृत प्लेटफॉर्म द्वारा और IRDAI-अनुमोदित PoSP-पात्र उत्पादों तक सीमित रहती हैं।',
    ins_pill: "सामान्य जानकारी • जीवन, स्वास्थ्य और मोटर",
    ins_h2: "बीमा जानकारी — जीवन, स्वास्थ्य और मोटर", ins_sub: "संबंधित बीमा कंपनी की अंडरराइटिंग, उत्पाद सीमा और पॉलिसी शर्तों के अधीन IRDAI-अनुमोदित PoSP-पात्र सुरक्षा श्रेणियों का सामान्य परिचय।", ins_cta: "बीमा कॉलबैक अनुरोध →", ins_btn_disc: "डिस्क्लोजर देखें",
    ins_sum_h: "PoSP दायरा अवलोकन", ins_sum_badge: "गैर-ISNP • केवल पूछताछ",
    ins_sum_1_l: "वेबसाइट की भूमिका", ins_sum_1_v: "केवल जानकारी व कॉलबैक",
    ins_sum_2_l: "पात्र उत्पाद", ins_sum_2_v: "IRDAI PoSP श्रेणियाँ",
    ins_sum_3_l: "पॉलिसी जारी होना", ins_sum_3_v: "अधिकृत ब्रोकर प्लेटफॉर्म",
    ins_1_t: "जीवन बीमा (Life Insurance)", ins_1_d: "बीमा कंपनी की नॉन-मेडिकल अंडरराइटिंग और पॉलिसी शर्तों के अधीन IRDAI-अनुमोदित PoSP-पात्र व्यक्तिगत जीवन सुरक्षा श्रेणियों की सामान्य जानकारी।", ins_1_a_t: "टर्म लाइफ श्रेणी", ins_1_a_d: "बीमा कंपनी की पात्रता और अंडरराइटिंग के अधीन पात्र नॉन-लिंक्ड प्योर टर्म विकल्प।", ins_1_b_t: "एंडोमेंट और माइक्रो-इंश्योरेंस", ins_1_b_d: "IRDAI PoSP बीमा राशि सीमा और लागू पॉलिसी शर्तों के अधीन।", ins_1_cta: "कॉलबैक अनुरोध",
    ins_2_t: "स्वास्थ्य बीमा (Health Insurance)", ins_2_d: "IRDAI उत्पाद सीमा, अपवादों और प्रतीक्षा अवधि के अधीन PoSP-पात्र व्यक्तिगत और फैमिली फ्लोटर स्वास्थ्य कवर श्रेणियों की सामान्य जानकारी।", ins_2_a_t: "इंडिविजुअल और फैमिली फ्लोटर", ins_2_a_d: "IRDAI PoSP सीमा के भीतर इंडेम्निटी कवर; कैशलेस सुविधा नेटवर्क और पूर्व-अनुमोदन के अधीन।", ins_2_b_t: "फिक्स्ड बेनिफिट व माइक्रो कवर", ins_2_b_d: "PoSP-पात्र क्रिटिकल इलनेस / हॉस्पिटल कैश श्रेणियाँ (नियामक सीमा व प्रतीक्षा अवधि लागू)।", ins_2_cta: "कॉलबैक अनुरोध",
    ins_3_t: "मोटर / वाहन बीमा", ins_3_d: "पॉलिसी शर्तों और IRDAI सीमा के अधीन PoSP-पात्र निजी कार, दोपहिया और वाणिज्यिक मोटर श्रेणियों की सामान्य जानकारी।", ins_3_a_t: "पैकेज और थर्ड-पार्टी (एक्ट-ओनली)", ins_3_a_d: "बीमा कंपनियों द्वारा दायर विकल्पों के अनुसार स्वयं-क्षति, चोरी और कानूनी दायित्व कवर।", ins_3_b_t: "वैकल्पिक बीमा कंपनी ऐड-ऑन", ins_3_b_d: "पॉलिसी शब्दों में जहाँ उपलब्ध हो वहाँ जीरो-डेप या रोडसाइड सहायता जैसे ऐड-ऑन।", ins_3_cta: "कॉलबैक अनुरोध",
    ins_band_h3: "क्या सामान्य पॉलिसी शर्तों या कॉलबैक के बारे में प्रश्न हैं?", ins_band_p: "कॉलबैक के लिए अपनी संपर्क जानकारी साझा करें; आधिकारिक ब्रोशर और डिस्क्लोजर अधिकृत माध्यमों से उपलब्ध कराए जाते हैं।",
    ins_disc: '<strong>बीमा डिस्क्लोजर:</strong> बीमा आग्रह का विषय है और संबंधित बीमा कंपनी की पॉलिसी शर्तों, अपवादों, अंडरराइटिंग, उत्पाद सीमा और प्रतीक्षा अवधि के अधीन है। यह पेज केवल जानकारी व कॉलबैक के लिए है (यह ISNP नहीं है)। वितरण केवल प्रायोजक IRDAI-पंजीकृत बीमा ब्रोकर के अधिकृत प्लेटफॉर्म के माध्यम से IRDAI-अनुमोदित PoSP-पात्र उत्पादों तक सीमित है (बीमा अधिनियम, 1938 की धारा 41 के तहत रिबेट देना प्रतिबंधित है)। किसी क्लेम निपटान या रिटर्न की गारंटी नहीं है। प्रायोजक ब्रोकर पंजीकरण विवरण, PoSP कोड और शिकायत संपर्क लिखित अनुपालन पुष्टि के बाद प्रदर्शित किए जाएंगे। बीमा शिकायत हेतु <a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">IRDAI बीमा भरोसा</a> पर जाएं।',
    fd_h2: "फिक्स्ड डिपॉजिट (बैंक और कॉर्पोरेट FD)", fd_sub: "संचयी या नियमित ब्याज भुगतान वाले बैंक और कॉर्पोरेट FD विकल्प देखें।", fd_cta: "FD विकल्प देखें →",
    fd_1_t: "संचयी और नियमित भुगतान FD", fd_1_d: "जारीकर्ता द्वारा प्रदत्त मैच्योरिटी कंपाउंडिंग या मासिक/तिमाही/वार्षिक ब्याज भुगतान विकल्प।",
    fd_2_t: "FD लैडरिंग और तरलता", fd_2_d: "जमा को 1, 2 और 3–5 वर्ष की अवधि में विभाजित करें (समय-पूर्व निकासी नियम लागू)।",
    fd_3_t: "वरिष्ठ नागरिक और टैक्स-सेवर FD", fd_3_d: "वरिष्ठ नागरिक ब्याज लाभ और धारा 80C के तहत 5-वर्षीय टैक्स-सेविंग FD (केवल पुरानी कर व्यवस्था में)।",
    fd_disc: "<strong>FD डिस्क्लोजर:</strong> ब्याज दरें, क्रेडिट रेटिंग और समय-पूर्व निकासी शुल्क संबंधित बैंक/कंपनी के अधीन हैं। अनुसूचित बैंक जमा DICGC द्वारा ₹5 लाख प्रति जमाकर्ता प्रति बैंक तक बीमित हैं। <strong>कॉर्पोरेट FD में क्रेडिट/डिफ़ॉल्ट जोखिम होता है और ये DICGC से बीमित नहीं हैं।</strong>",
    comp_h2: "नियामक डिस्क्लोजर, अनुपालन और संपर्क", comp_sub: "म्यूचुअल फंड वितरकों के लिए SEBI और AMFI दिशानिर्देशों के अनुरूप।",
    comp_badge: "AMFI-पंजीकृत म्यूचुअल फंड वितरक", comp_arn: 'AMFI पंजीकरण संख्या: <strong style="color:var(--ink);">ARN-334325</strong> &bull; वैधता: <strong style="color:var(--ink);">09 जुलाई 2028</strong> &bull; KYD अनुपालित',
    comp_mob_l: "मोबाइल नंबर", comp_mob_s: "कॉल / निवेशक सहायता", comp_em_l: "ईमेल पता", comp_em_s: "आधिकारिक पत्राचार", comp_addr_l: "पंजीकृत कार्यालय पता", comp_addr_v: "117, सिद्धार्थ शॉपिंग सेंटर, जामनगर, गुजरात - 361005", comp_btn_em: "ईमेल भेजें",
    comp_stat_tag: "वैधानिक SEBI और AMFI डिस्क्लोजर", comp_stat_h3: "अनिवार्य निवेशक जानकारी", comp_quote: "“म्यूचुअल फंड निवेश बाजार जोखिमों के अधीन हैं, योजना से संबंधित सभी दस्तावेजों को ध्यान से पढ़ें।”",
    disc_1: "<strong>पंजीकरण स्थिति:</strong> भव्य जयेश घुंचाला एक <strong>AMFI-पंजीकृत म्यूचुअल फंड वितरक</strong> हैं (<strong>ARN-334325</strong>, वैधता: <strong>09 जुलाई 2028</strong>, KYD अनुपालित)। हम <strong>SEBI-पंजीकृत निवेश सलाहकार (RIA) या रिसर्च एनालिस्ट (RA) नहीं</strong> हैं और सलाह शुल्क नहीं लेते या व्यापक वित्तीय नियोजन नहीं देते।",
    disc_2: "<strong>कमीशन डिस्क्लोजर (रेगुलर बनाम डायरेक्ट प्लान):</strong> हम <strong>रेगुलर प्लान</strong> वितरित करते हैं और SEBI के फुल-ट्रेल मॉडल के तहत AMC से योजना के कुल खर्च अनुपात (TER) से ट्रेल कमीशन प्राप्त करते हैं (कोई अपफ्रंट कमीशन, उपहार या रिबेट नहीं)। <strong>डायरेक्ट प्लान</strong> में कम खर्च अनुपात होता है व कोई वितरक कमीशन नहीं होता; इन्हें सीधे AMC या MF Central से खरीदा जा सकता है। नवंबर 2026 की AMC-वार और स्कीम-वार सांकेतिक ट्रेल कमीशन सूची नीचे प्रकाशित है।",
    disc_4: "<strong>कोई निश्चित रिटर्न नहीं:</strong> पिछला प्रदर्शन भविष्य के परिणामों का सूचक नहीं है। न तो वितरक और न ही कोई AMC किसी रिटर्न की गारंटी या आश्वासन देता है। कैलकुलेटर उदाहरण अधिकतम 12% वार्षिक तक सीमित हैं और केवल वैचारिक समझ हेतु हैं।",
    disc_5: '<strong>आचार संहिता व शिकायत निवारण:</strong> कार्यप्रणाली AMFI आचार संहिता (उपयुक्तता व जोखिम मूल्यांकन) के अनुरूप है। म्यूचुअल फंड शिकायत के लिए <a href="mailto:info@bhavyaghunchala.in" style="color:var(--ink);font-weight:600;">info@bhavyaghunchala.in</a> पर लिखें या <a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">SEBI SCORES</a> / <a href="https://smartodr.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">SMART ODR</a> पर जाएं। बीमा शिकायत के लिए <a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">IRDAI बीमा भरोसा</a> का उपयोग करें।',
    foot_sub: "AMFI-पंजीकृत म्यूचुअल फंड वितरक • ARN-334325",
    foot_disc: '<strong>वैधानिक अस्वीकरण:</strong> म्यूचुअल फंड निवेश बाजार जोखिमों के अधीन हैं, सभी योजना दस्तावेज ध्यान से पढ़ें। भव्य जयेश घुंचाला एक AMFI-पंजीकृत म्यूचुअल फंड वितरक (ARN-334325) हैं, SEBI-पंजीकृत निवेश सलाहकार नहीं। <a href="#compliance" style="color:var(--ink);font-weight:600;">पूर्ण डिस्क्लोजर देखें</a>',
    yr_1: "वर्ष", yr_n: "वर्ष", pa_suf: "% वार्षिक", cr_unit: "Cr", l_unit: "L",
    tr_1_l: "AMFI-पंजीकृत वितरक", tr_1_s: "KYD अनुपालित व NISM प्रमाणित",
    tr_2_l: "पूर्ण ट्रेल कमीशन मॉडल", tr_2_s: "AMFI मानदंडों के अनुरूप घोषित",
    tr_3_l: "पेपरलेस डिजिटल ऑनबोर्डिंग", tr_3_s: "देशभर में ऑनलाइन सेवाएं",
    tr_4_l: "मुख्य उत्पाद श्रेणियां", tr_4_s: "म्यूचुअल फंड, बीमा और FD",
    sticky_audit: "कॉलबैक अनुरोध",
    mod_h3: "वितरक कॉलबैक अनुरोध करें",
    mod_sub: "रेगुलर प्लान म्यूचुअल फंड, बीमा या फिक्स्ड डिपॉजिट निष्पादन सहायता के लिए अपनी जानकारी साझा करें।",
    f_err_consent: "कृपया आगे बढ़ने के लिए सहमति चेकबॉक्स पर टिक करें।",
    consent_lead: 'मैं अपनी पूछताछ के संबंध में भव्य जयेश घुंचाला (AMFI-पंजीकृत म्यूचुअल फंड वितरक, ARN-334325) द्वारा संपर्क किए जाने की सहमति देता/देती हूँ। रेगुलर प्लान पर AMC द्वारा ट्रेल कमीशन दिया जाता है; डायरेक्ट प्लान में कम खर्च अनुपात और शून्य वितरक कमीशन होता है। मैंने <button type="button" class="privacy-link-btn" onclick="openPrivacyModal()">गोपनीयता नीति</button> पढ़ ली है।',
    consent_audit: 'मैं अपनी पूछताछ के संबंध में भव्य जयेश घुंचाला (ARN-334325) द्वारा संपर्क किए जाने की सहमति देता/देती हूँ। म्यूचुअल फंड निवेश बाजार जोखिमों के अधीन हैं; रेगुलर प्लान पर AMC द्वारा ट्रेल कमीशन दिया जाता है। मैंने <button type="button" class="privacy-link-btn" onclick="openPrivacyModal()">गोपनीयता नीति</button> पढ़ ली है।',
    ins_chk_h2: "आधिकारिक ब्रोशर में देखने योग्य 4 पॉलिसी शर्तें",
    ins_chk_sub: "आवेदन से पहले हमेशा बीमा कंपनी के आधिकारिक पॉलिसी दस्तावेज, CIS (Customer Information Sheet) और अपवाद ध्यान से पढ़ें।",
    ins_chk_btn: "कॉलबैक अनुरोध करें →",
    ins_chk_1_t: "<span>01.</span> को-पेमेंट शर्तें",
    ins_chk_1_d: "जांचें कि पॉलिसी में अनिवार्य या वैकल्पिक को-पेमेंट प्रतिशत है या नहीं, जो पात्र क्लेम बिल में पॉलिसीधारक का हिस्सा तय करता है।",
    ins_chk_2_t: "<span>02.</span> रूम रेंट व उप-सीमाएँ",
    ins_chk_2_d: "पॉलिसी अनुसूची में उल्लिखित रूम श्रेणी पात्रता, उप-सीमाओं और आनुपातिक कटौती शर्तों की समीक्षा करें।",
    ins_chk_3_t: "<span>03.</span> प्रतीक्षा अवधि और अपवाद",
    ins_chk_3_d: "ब्रोशर में प्रारंभिक, विशिष्ट बीमारी और पूर्व-मौजूदा बीमारी (PED) प्रतीक्षा अवधि तथा स्थायी अपवादों की पुष्टि करें।",
    ins_chk_4_t: "<span>04.</span> बीमा राशि, सीमाएँ और अंडरराइटिंग",
    ins_chk_4_d: "निर्णय लेने से पहले बीमा राशि सीमा, पात्रता मानदंड, नॉमिनी विवरण और आधिकारिक डिस्क्लोजर की समीक्षा करें।",
    ins_faq_1_q: "व्यक्तिगत स्वास्थ्य पॉलिसी कंपनी के ग्रुप कवर से कैसे अलग होती है?",
    ins_faq_1_a: "कंपनी की ग्रुप पॉलिसी केवल सक्रिय रोजगार के दौरान लागू रहती है और उसकी सीमाएँ नियोक्ता तय करता है। व्यक्तिगत या फैमिली फ्लोटर पॉलिसी अलग अनुबंध है, जो अपनी शर्तों, प्रतीक्षा अवधि और नवीनीकरण नियमों से संचालित होती है।",
    ins_faq_2_q: "जीवन कवर पर विचार करते समय किन बातों की समीक्षा करनी चाहिए?",
    ins_faq_2_a: "आधिकारिक उत्पाद ब्रोशर देखें और PoSP-पात्र उत्पादों के लिए आश्रितों की आवश्यकताओं, मौजूदा देनदारियों, पॉलिसी अवधि, अपवादों और नॉन-मेडिकल अंडरराइटिंग पात्रता का मूल्यांकन करें।",
    ins_faq_3_q: "पॉलिसी अनुरोध, नवीनीकरण और शिकायतें कैसे निपटाई जाती हैं?",
    ins_faq_3_a: "यह वेबसाइट केवल कॉलबैक पूछताछ स्वीकार करती है। सभी पॉलिसी आवेदन, प्रीमियम भुगतान, जारी करना और नवीनीकरण सीधे प्रायोजक IRDAI-पंजीकृत ब्रोकर या बीमा कंपनी के आधिकारिक प्लेटफॉर्म पर होते हैं। सेवा अनुरोध और शिकायतें आधिकारिक माध्यमों, जिनमें IRDAI बीमा भरोसा शामिल है, से चलती हैं।"
  },
  gu: {
    nav_home: "હોમ", nav_mf: "MF અને SIP", nav_ins: "વીમો", nav_fd: "ફિક્સ્ડ ડિપોઝિટ", nav_comp: "ડિસ્ક્લોઝર",
    mnav_mf: "મ્યુચ્યુઅલ ફંડ, SIP અને SWP", mnav_ins: "વીમો (જીવન, આરોગ્ય, મોટર)", mnav_fd: "ફિક્સ્ડ ડિપોઝિટ (FD)", mnav_comp: "ડિસ્ક્લોઝર અને સંપર્ક",
    theme_to_light: "☀ લાઇટ", theme_to_dark: "☾ ડાર્ક",
    hero_kicker: "ભવ્ય જયેશ ઘુંચાલા · AMFI-રજિસ્ટર્ડ મ્યુચ્યુઅલ ફંડ વિતરક (ARN-334325)",
    hero_h1: 'લાંબા ગાળાનું રોકાણ, પરિવારના દરેક તબક્કે <span class="serif-accent">શિસ્તબદ્ધ</span>.',
    hero_lead: "જામનગરમાં <strong>AMFI-રજિસ્ટર્ડ મ્યુચ્યુઅલ ફંડ વિતરક (ARN-334325)</strong> — <strong>રેગ્યુલર પ્લાન મ્યુચ્યુઅલ ફંડ (SIP અને SWP)</strong>, <strong>જીવન, આરોગ્ય અને મોટર વીમો</strong> અને <strong>ફિક્સ્ડ ડિપોઝિટ</strong> માટે પાન-ઇન્ડિયા ડિજિટલ સહાય.",
    hero_cta1: "કોલબેક વિનંતી કરો", hero_cta2: "MF અને SIP કેલ્ક્યુલેટર જુઓ",
    fw_title: "૩-સ્તંભ વિતરણ માળખું", fw_1_k: "૧. રોકાણ", fw_1_v: "MF, SIP અને SWP", fw_2_k: "૨. સુરક્ષા", fw_2_v: "જીવન, આરોગ્ય, મોટર", fw_3_k: "૩. ડિપોઝિટ", fw_3_v: "FD અને ડેટ ફંડ",
    office_short: "૧૧૭, સિદ્ધાર્થ શોપિંગ સેન્ટર, જામનગર",
    prod_head: "ઉત્પાદન શ્રેણીઓ", prod_sub: "વિગતો જોવા માટે કોઈપણ ઉત્પાદન પર ક્લિક કરો, અથવા નીચે કોલબેક વિનંતી કરો.", prod_cb: "કોલબેક વિનંતી કરો",
    sc_mf_t: "મ્યુચ્યુઅલ ફંડ", sc_mf_d: "રેગ્યુલર પ્લાન ઇક્વિટી, હાઇબ્રિડ અને ડેટ ફંડ; ELSS કલમ 80C લાભ માત્ર જૂની કર વ્યવસ્થામાં.",
    sc_sip_t: "SIP અને SWP", sc_sip_d: "સ્કીમની ન્યૂનતમ રકમ મુજબ નિયમિત માસિક રોકાણ (SIP) અથવા સમયસર ઉપાડ (SWP).",
    sc_in_t: "વીમો (ઇન્શ્યોરન્સ)", sc_in_d: "IRDAI PoSP-પાત્ર જીવન, આરોગ્ય અને મોટર શ્રેણીઓ (માત્ર સામાન્ય માહિતી અને કોલબેક માટે; વીમા કંપનીની શરતો લાગુ).",
    sc_fd_t: "ફિક્સ્ડ ડિપોઝિટ", sc_fd_d: "બેંક અને કોર્પોરેટ FD; કોર્પોરેટ FD માં ક્રેડિટ/ડિફોલ્ટ જોખમ રહેલું છે.",
    btn_details: "વિગતો", btn_inquire: "પૂછપરછ", btn_calc: "કેલ્ક્યુલેટર", btn_start_sip: "SIP શરૂ કરો", btn_quote: "પૂછપરછ", btn_rates: "વ્યાજ દર જુઓ",
    lead_tag: "સીધી પૂછપરછ • ARN-334325", lead_h2: "વિતરક કોલબેક વિનંતી કરો", lead_sub: "સહાય માટે WhatsApp અથવા ઇમેઇલ દ્વારા જોડાવા તમારી વિગતો શેર કરો.", lead_calc_btn: "SIP કેલ્ક્યુલેટર ખોલો →",
    f_name: "પૂરું નામ *", f_name_ph: "દા.ત. રાજેશ પટેલ", f_phone: "મોબાઇલ / WhatsApp *", f_phone_ph: "દા.ત. 9876543210", f_email: "ઇમેઇલ (વૈકલ્પિક)", f_budget: "અંદાજિત રકમ / SIP", f_budget_ph: "દા.ત. ₹૧૦,૦૦૦/માસ અથવા ₹૨ લાખ",
    f_prods: "રસ ધરાવતા ઉત્પાદનો", pp_mf: "મ્યુચ્યુઅલ ફંડ", pp_sip: "SIP", pp_swp: "SWP", pp_ins: "જીવન અને આરોગ્ય વીમો", pp_motor: "મોટર વીમો", pp_fd: "ફિક્સ્ડ ડિપોઝિટ",
    f_note: "સંદેશ (વૈકલ્પિક)", f_note_ph: "દા.ત. ELSS, ટર્મ વીમો અથવા SIP વિશે પૂછપરછ", f_err: "કૃપા કરીને પહેલા તમારું નામ અને મોબાઇલ નંબર દાખલ કરો.", f_err_phone: "કૃપા કરીને ફક્ત અંકોમાં 10-અંકનો મોબાઇલ નંબર દાખલ કરો.",
    btn_wa: "પૂછપરછ મોકલો →", btn_em: "ઇમેઇલ માટે સબમિટ કરો", btn_call: "કોલ +91 9227 10 30 10",
    btn_submitting: "સબમિટ થઈ રહ્યું છે...", btn_audit_submit: "કોલબેક વિનંતી →", btn_retry: "ફરી પ્રયાસ કરો →",
    slot_label: "પસંદગીનો સમય:",
    f_ok_audit_title: "કોલબેક વિનંતી મળી ગઈ!",
    f_ok_audit_body: "આભાર. તમારી કોલબેક વિનંતી સબમિટ થઈ ગઈ છે અને અમે ટૂંક સમયમાં સંપર્ક કરીશું. સીધો સંપર્ક કરવો છે?",
    f_ok_lead_title: "પૂછપરછ મળી ગઈ!",
    f_ok_lead_body: "આભાર. તમારી પૂછપરછ સબમિટ થઈ ગઈ છે અને અમે ટૂંક સમયમાં જવાબ આપીશું. સીધો સંપર્ક કરવો છે?",
    f_ok_wa_link: "WhatsApp પર સંદેશ મોકલો",
    f_ok_email_link: "ઇમેઇલ info@bhavyaghunchala.in",
    f_ok_call_link: "કોલ +91 9227 10 30 10",
    f_err_submit: "હાલ તમારી પૂછપરછ સબમિટ થઈ શકી નથી (સર્વિસ ભૂલ). તમારી વિગતો સલામત છે — કૃપા કરીને ફરી પ્રયાસ કરો અથવા સીધો સંપર્ક કરો:",
    f_err_network: "નેટવર્ક ભૂલને કારણે પૂછપરછ સબમિટ થઈ શકી નથી. તમારી વિગતો સલામત છે — કૃપા કરીને કનેક્શન તપાસી ફરી પ્રયાસ કરો અથવા સીધો સંપર્ક કરો:",
    f_err_api: "ફોર્મ સેવા દ્વારા આ વિનંતી સ્વીકારવામાં આવી નથી. તમારી વિગતો સલામત છે — કૃપા કરીને થોડી વાર પછી ફરી પ્રયાસ કરો અથવા સીધો સંપર્ક કરો:",
    mf_h2: "મ્યુચ્યુઅલ ફંડ, SIP અને SWP", mf_sub: "ઉદ્યોગની માહિતી, સ્કીમ પ્રકારો, રેગ્યુલર પ્લાન ડિસ્ક્લોઝર અને ઉદાહરણરૂપ SIP કેલ્ક્યુલેટર.", mf_cta: "પૂછપરછ શરૂ કરો →",
    kpi_1_l: "ઉદ્યોગની કુલ AUM", kpi_1_v: "₹88.89 લાખ કરોડ", kpi_1_s: "૩૦ નવેમ્બર ૨૦૨૬ સુધી (AMFI)",
    kpi_2_l: "માસિક સરેરાશ AUM", kpi_2_v: "₹88.83 લાખ કરોડ", kpi_2_s: "નવેમ્બર ૨૦૨૬ સરેરાશ એસેટ બેઝ",
    kpi_3_l: "માસિક SIP પ્રવાહ", kpi_3_v: "₹31,965 કરોડ", kpi_3_s: "નવે-26 (ઓક્ટો-26: ₹32,160 Cr)",
    kpi_4_l: "SIP AUM અને ખાતા", kpi_4_v: "₹19.47 લાખ કરોડ", kpi_4_s: "9.99 Cr સક્રિય SIP ખાતા",
    sip_kicker: "ઉદાહરણરૂપ SIP કેલ્ક્યુલેટર", sip_h2: "સિસ્ટમેટિક રોકાણનું ઉદાહરણ જુઓ", sip_sub: "AMFI માર્ગદર્શિકા મુજબ મહત્તમ 12% વાર્ષિક દર સુધી ગાણિતિક કમ્પાઉન્ડિંગ ઉદાહરણ.",
    sip_amt_lbl: "માસિક SIP રકમ", sip_yrs_lbl: "રોકાણ સમયગાળો", sip_rate_lbl: "ધારેલો વાર્ષિક દર (ઉદાહરણ માટે)", sip_inv: "કુલ રોકાણ", sip_gain: "ઉદાહરણરૂપ તફાવત", sip_tot: "ઉદાહરણરૂપ મૂલ્ય",
    sip_apply: "આ SIP પૂછપરછ ફોર્મમાં વાપરો →", sip_disc: "*માત્ર ઉદાહરણ માટે (AMFI માર્ગદર્શિકા મુજબ મહત્તમ 12% વાર્ષિક સુધી). આ કોઈ મ્યુચ્યુઅલ ફંડ સ્કીમના ભાવિ વળતરની બાંયધરી નથી. મ્યુચ્યુઅલ ફંડ રોકાણ બજારના જોખમોને આધીન છે, યોજના સંબંધિત તમામ દસ્તાવેજો ધ્યાનથી વાંચો.",
    why_mf_h3: "મ્યુચ્યુઅલ ફંડ, SIP અને SWP વિશે", why_mf_sub: "SEBI નિયંત્રિત, બજાર આધારિત રોકાણ ઉત્પાદનો જે રેગ્યુલર પ્લાન હેઠળ વિતરિત થાય છે.",
    why_1_t: "SIP (સિસ્ટમેટિક ઇન્વેસ્ટમેન્ટ પ્લાન)", why_1_d: "સ્કીમની શરતો મુજબ નિયમિત રોકાણ. વળતર બજાર આધારિત છે અને નિશ્ચિત નથી.",
    why_2_t: "SWP (સિસ્ટમેટિક વિથડ્રોઅલ પ્લાન)", why_2_d: "નક્કી કરેલી રકમનો સમયસર ઉપાડ. આ નિશ્ચિત કે ગેરંટીડ વળતર નથી; ઓછા વળતરના સંજોગોમાં મૂળ રકમ ઘટી શકે છે.",
    why_3_t: "ઇક્વિટી ફંડ", why_3_d: "લાર્જ કેપ, ફ્લેક્સી કેપ, મિડ કેપ, સ્મોલ કેપ અને ELSS (કલમ 80C લાભ માત્ર જૂની કર વ્યવસ્થામાં, ૩ વર્ષ લોક-ઇન).",
    why_4_t: "હાઇબ્રિડ અને ડેટ ફંડ", why_4_d: "બેલેન્સ્ડ એડવાન્ટેજ, મલ્ટી-એસેટ એલોકેશન, લિક્વિડ ફંડ અને કોર્પોરેટ બોન્ડ ફંડ — SID/KIM મુજબ જોખમોને આધીન.",
    ins_posp_notice: '<strong>માત્ર માહિતી અને કોલબેક માટે (ગૈર-ISNP):</strong> આ વેબસાઇટ કોઈ ક્વોટ જનરેટ કરતી નથી, ચોક્કસ પ્લાનની સરખામણી કરતી નથી, પ્રીમિયમ/KYC સ્વીકારતી નથી કે પોલિસી ઇશ્યૂ કરતી નથી. આ માત્ર સામાન્ય માહિતી માટે છે. વીમા વિનંતી, ક્વોટ અને પોલિસી ઇશ્યૂની તમામ પ્રક્રિયા માત્ર પ્રાયોજક IRDAI-રજિસ્ટર્ડ વીમા બ્રોકરના અધિકૃત પ્લેટફોર્મ દ્વારા અને IRDAI-મંજૂર PoSP-પાત્ર ઉત્પાદનો સુધી મર્યાદિત છે.',
    ins_pill: "સામાન્ય માહિતી • જીવન, આરોગ્ય અને મોટર",
    ins_h2: "વીમા માહિતી — જીવન, આરોગ્ય અને મોટર", ins_sub: "સંબંધિત વીમા કંપનીની અંડરરાઇટિંગ, ઉત્પાદન મર્યાદા અને પોલિસી શરતોને આધીન IRDAI-મંજૂર PoSP-પાત્ર સુરક્ષા શ્રેણીઓનો સામાન્ય પરિચય.", ins_cta: "વીમા કોલબેક વિનંતી →", ins_btn_disc: "ડિસ્ક્લોઝર જુઓ",
    ins_sum_h: "PoSP કાર્યક્ષેત્ર પરિચય", ins_sum_badge: "ગૈર-ISNP • માત્ર પૂછપરછ",
    ins_sum_1_l: "વેબસાઇટની ભૂમિકા", ins_sum_1_v: "માત્ર માહિતી અને કોલબેક",
    ins_sum_2_l: "પાત્ર ઉત્પાદનો", ins_sum_2_v: "IRDAI PoSP શ્રેણીઓ",
    ins_sum_3_l: "પોલિસી ઇશ્યૂ", ins_sum_3_v: "અધિકૃત બ્રોકર પ્લેટફોર્મ",
    ins_1_t: "જીવન વીમો (Life Insurance)", ins_1_d: "વીમા કંપનીની નોન-મેડિકલ અંડરરાઇટિંગ અને પોલિસી શરતોને આધીન IRDAI-મંજૂર PoSP-પાત્ર વ્યક્તિગત જીવન સુરક્ષા શ્રેણીઓની સામાન્ય માહિતી.", ins_1_a_t: "ટર્મ લાઇફ શ્રેણી", ins_1_a_d: "વીમા કંપનીની પાત્રતા અને અંડરરાઇટિંગને આધીન પાત્ર નોન-લિંક્ડ પ્યોર ટર્મ વિકલ્પો.", ins_1_b_t: "એન્ડોમેન્ટ અને માઇક્રો-ઇન્શ્યોરન્સ", ins_1_b_d: "IRDAI PoSP વીમા રકમ મર્યાદા અને લાગુ પોલિસી શરતોને આધીન.", ins_1_cta: "કોલબેક વિનંતી",
    ins_2_t: "આરોગ્ય વીમો (Health Insurance)", ins_2_d: "IRDAI ઉત્પાદન મર્યાદા, અપવાદો અને વેઇટિંગ પીરિયડને આધીન PoSP-પાત્ર વ્યક્તિગત અને ફેમિલી ફ્લોટર આરોગ્ય કવર શ્રેણીઓની સામાન્ય માહિતી.", ins_2_a_t: "ઇન્ડિવિઝ્યુઅલ અને ફેમિલી ફ્લોટર", ins_2_a_d: "IRDAI PoSP મર્યાદાની અંદર ઇન્ડેમ્નિટી કવર; કેશલેસ સુવિધા નેટવર્ક અને પૂર્વ-મંજૂરીને આધીન.", ins_2_b_t: "ફિક્સ્ડ બેનિફિટ અને માઇક્રો કવર", ins_2_b_d: "PoSP-પાત્ર ક્રિટિકલ ઇલનેસ / હોસ્પિટલ કેશ શ્રેણીઓ (નિયમનકારી મર્યાદા અને વેઇટિંગ પીરિયડ લાગુ).", ins_2_cta: "કોલબેક વિનંતી",
    ins_3_t: "મોટર / વાહન વીમો", ins_3_d: "પોલિસી શરતો અને IRDAI મર્યાદાને આધીન PoSP-પાત્ર ખાનગી કાર, દ્વિચક્રી અને વાણિજ્યિક મોટર શ્રેણીઓની સામાન્ય માહિતી.", ins_3_a_t: "પેકેજ અને થર્ડ-પાર્ટી (એક્ટ-ઓન્લી)", ins_3_a_d: "વીમા કંપનીઓ દ્વારા દાખલ વિકલ્પો મુજબ સ્વ-નુકસાન, ચોરી અને કાયદેસર જવાબદારી કવર.", ins_3_b_t: "વૈકલ્પિક વીમા કંપની એડ-ઓન", ins_3_b_d: "પોલિસી શરતોમાં જ્યાં ઉપલબ્ધ હોય ત્યાં ઝીરો-ડેપ અથવા રોડસાઇડ સહાય જેવા એડ-ઓન.", ins_3_cta: "કોલબેક વિનંતી",
    ins_band_h3: "શું સામાન્ય પોલિસી શરતો કે કોલબેક અંગે પ્રશ્નો છે?", ins_band_p: "કોલબેક માટે તમારી સંપર્ક વિગતો શેર કરો; સત્તાવાર બ્રોશર અને ડિસ્ક્લોઝર અધિકૃત માધ્યમોથી આપવામાં આવે છે.",
    ins_disc: '<strong>વીમા ડિસ્ક્લોઝર:</strong> વીમો વિનંતીનો વિષય છે અને સંબંધિત વીમા કંપનીની પોલિસી શરતો, અપવાદો, અંડરરાઇટિંગ, ઉત્પાદન મર્યાદા અને વેઇટિંગ પીરિયડને આધીન છે. આ પેજ માત્ર માહિતી અને કોલબેક માટે છે (આ ISNP નથી). વિતરણ માત્ર પ્રાયોજક IRDAI-રજિસ્ટર્ડ વીમા બ્રોકરના અધિકૃત પ્લેટફોર્મ દ્વારા IRDAI-મંજૂર PoSP-પાત્ર ઉત્પાદનો સુધી મર્યાદિત છે (વીમા અધિનિયમ, 1938 ની કલમ 41 હેઠળ રિબેટ આપવાની મનાઈ છે). કોઈ ક્લેમ પતાવટ કે વળતરની ગેરંટી નથી. પ્રાયોજક બ્રોકર રજિસ્ટ્રેશન વિગતો, PoSP કોડ અને ફરિયાદ સંપર્ક લેખિત અનુપાલન પુષ્ટિ બાદ પ્રદર્શિત કરવામાં આવશે. વીમા ફરિયાદ માટે <a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">IRDAI વીમા ભરોસા</a> પર જાઓ.',
    fd_h2: "ફિક્સ્ડ ડિપોઝિટ (બેંક અને કોર્પોરેટ FD)", fd_sub: "ક્યુમ્યુલેટિવ અથવા નિયમિત વ્યાજ ચૂકવણીવાળા બેંક અને કોર્પોરેટ FD વિકલ્પો જુઓ.", fd_cta: "FD વિકલ્પો જુઓ →",
    fd_1_t: "ક્યુમ્યુલેટિવ અને નિયમિત વ્યાજ FD", fd_1_d: "મેચ્યોરિટી પર કમ્પાઉન્ડિંગ અથવા માસિક/ત્રિમાસિક/વાર્ષિક વ્યાજ ચૂકવણી વિકલ્પો.",
    fd_2_t: "FD લેડરિંગ અને તરલતા", fd_2_d: "જમા રકમને ૧, ૨ અને ૩–૫ વર્ષમાં વહેંચો (સમય પહેલા ઉપાડના નિયમો લાગુ).",
    fd_3_t: "વરિષ્ઠ નાગરિક અને ટેક્સ-સેવર FD", fd_3_d: "વરિષ્ઠ નાગરિક વ્યાજ લાભ અને કલમ 80C હેઠળ ૫-વર્ષની ટેક્સ-સેવિંગ FD (માત્ર જૂની કર વ્યવસ્થામાં).",
    fd_disc: "<strong>FD ડિસ્ક્લોઝર:</strong> વ્યાજ દરો, ક્રેડિટ રેટિંગ અને સમય પહેલા ઉપાડના નિયમો સંબંધિત બેંક/કંપનીને આધીન છે. બેંક થાપણો DICGC દ્વારા ₹5 લાખ સુધી વીમિત છે. <strong>કોર્પોરેટ FD માં ક્રેડિટ/ડિફોલ્ટ જોખમ છે અને તે DICGC હેઠળ આવરી લેવાતી નથી.</strong>",
    comp_h2: "નિયમનકારી ડિસ્ક્લોઝર, અનુપાલન અને સંપર્ક", comp_sub: "મ્યુચ્યુઅલ ફંડ વિતરકો માટે SEBI અને AMFI માર્ગદર્શિકા મુજબ.",
    comp_badge: "AMFI-રજિસ્ટર્ડ મ્યુચ્યુઅલ ફંડ વિતરક", comp_arn: 'AMFI રજિસ્ટ્રેશન નંબર: <strong style="color:var(--ink);">ARN-334325</strong> &bull; માન્યતા: <strong style="color:var(--ink);">09 જુલાઈ 2028</strong> &bull; KYD અનુપાલિત',
    comp_mob_l: "મોબાઇલ નંબર", comp_mob_s: "કોલ / રોકાણકાર સહાય", comp_em_l: "ઇમેઇલ સરનામું", comp_em_s: "સત્તાવાર પત્રવ્યવહાર", comp_addr_l: "રજિસ્ટર્ડ ઓફિસ સરનામું", comp_addr_v: "૧૧૭, સિદ્ધાર્થ શોપિંગ સેન્ટર, જામનગર, ગુજરાત - ૩૬૧૦૦૫", comp_btn_em: "ઇમેઇલ મોકલો",
    comp_stat_tag: "વૈધાનિક SEBI અને AMFI ડિસ્ક્લોઝર", comp_stat_h3: "ફરજિયાત રોકાણકાર માહિતી", comp_quote: "“મ્યુચ્યુઅલ ફંડ રોકાણ બજારના જોખમોને આધીન છે, યોજના સંબંધિત તમામ દસ્તાવેજો ધ્યાનથી વાંચો.”",
    disc_1: "<strong>રજિસ્ટ્રેશન સ્થિતિ:</strong> ભવ્ય જયેશ ઘુંચાલા <strong>AMFI-રજિસ્ટર્ડ મ્યુચ્યુઅલ ફંડ વિતરક</strong> છે (<strong>ARN-334325</strong>, માન્યતા: <strong>09 જુલાઈ 2028</strong>, KYD અનુપાલિત). અમે <strong>SEBI-રજિસ્ટર્ડ ઇન્વેસ્ટમેન્ટ એડવાઇઝર (RIA) કે રિસર્ચ એનાલિસ્ટ (RA) નથી</strong> અને સલાહ ફી લેતા નથી કે વ્યાપક નાણાકીય આયોજન આપતા નથી.",
    disc_2: "<strong>કમિશન ડિસ્ક્લોઝર (રેગ્યુલર વિરુદ્ધ ડાયરેક્ટ પ્લાન):</strong> અમે <strong>રેગ્યુલર પ્લાન</strong>નું વિતરણ કરીએ છીએ અને SEBI ના ફુલ-ટ્રેઇલ મોડેલ હેઠળ AMC પાસેથી સ્કીમના કુલ ખર્ચ રેશિયો (TER) માંથી ટ્રેઇલ કમિશન મેળવીએ છીએ (કોઈ અપફ્રન્ટ કમિશન, ભેટ કે રિબેટ નહીં). <strong>ડાયરેક્ટ પ્લાન</strong>માં ઓછો ખર્ચ રેશિયો હોય છે અને કોઈ વિતરક કમિશન નથી; તે સીધા AMC અથવા MF Central દ્વારા ખરીદી શકાય છે. નવેમ્બર 2026 ની AMC-વાર અને સ્કીમ-વાર સાંકેતિક ટ્રેઇલ કમિશન યાદી નીચે પ્રકાશિત છે.",
    disc_4: "<strong>કોઈ નિશ્ચિત વળતર નહીં:</strong> ભૂતકાળનું પ્રદર્શન ભવિષ્યના પરિણામોનું સૂચક નથી. વિતરક કે કોઈપણ AMC વળતરની બાંયધરી કે ખાતરી આપતું નથી. કેલ્ક્યુલેટર ઉદાહરણો મહત્તમ 12% વાર્ષિક સુધી મર્યાદિત છે અને માત્ર સમજૂતી માટે છે.",
    disc_5: '<strong>આચારસંહિતા અને ફરિયાદ નિવારણ:</strong> કામગીરી AMFI આચારસંહિતા (યોગ્યતા અને જોખમ મૂલ્યાંકન) મુજબ ચાલે છે. મ્યુચ્યુઅલ ફંડ ફરિયાદ માટે <a href="mailto:info@bhavyaghunchala.in" style="color:var(--ink);font-weight:600;">info@bhavyaghunchala.in</a> પર લખો અથવા <a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">SEBI SCORES</a> / <a href="https://smartodr.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">SMART ODR</a> પર જાઓ. વીમા ફરિયાદ માટે <a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener" style="color:var(--ink);font-weight:600;">IRDAI વીમા ભરોસા</a> નો ઉપયોગ કરો.',
    foot_sub: "AMFI-રજિસ્ટર્ડ મ્યુચ્યુઅલ ફંડ વિતરક • ARN-334325",
    foot_disc: '<strong>વૈધાનિક અસ્વીકરણ:</strong> મ્યુચ્યુઅલ ફંડ રોકાણ બજારના જોખમોને આધીન છે, તમામ દસ્તાવેજો ધ્યાનથી વાંચો. ભવ્ય જયેશ ઘુંચાલા AMFI-રજિસ્ટર્ડ મ્યુચ્યુઅલ ફંડ વિતરક (ARN-334325) છે, SEBI-રજિસ્ટર્ડ ઇન્વેસ્ટમેન્ટ એડવાઇઝર નથી. <a href="#compliance" style="color:var(--ink);font-weight:600;">સંપૂર્ણ ડિસ્ક્લોઝર જુઓ</a>',
    yr_1: "વર્ષ", yr_n: "વર્ષ", pa_suf: "% વાર્ષિક", cr_unit: "Cr", l_unit: "L",
    tr_1_l: "AMFI-રજિસ્ટર્ડ વિતરક", tr_1_s: "KYD અનુપાલિત અને NISM પ્રમાણિત",
    tr_2_l: "પૂર્ણ ટ્રેઇલ કમિશન મોડેલ", tr_2_s: "AMFI નિયમો મુજબ જાહેર",
    tr_3_l: "પેપરલેસ ડિજિટલ ઓનબોર્ડિંગ", tr_3_s: "દેશભરમાં ઓનલાઇન સેવાઓ",
    tr_4_l: "મુખ્ય ઉત્પાદન શ્રેણીઓ", tr_4_s: "મ્યુચ્યુઅલ ફંડ, વીમો અને FD",
    sticky_audit: "કોલબેક વિનંતી",
    mod_h3: "વિતરક કોલબેક વિનંતી કરો",
    mod_sub: "રેગ્યુલર પ્લાન મ્યુચ્યુઅલ ફંડ, વીમો અથવા ફિક્સ્ડ ડિપોઝિટ સહાય માટે તમારી વિગતો શેર કરો.",
    f_err_consent: "કૃપા કરીને આગળ વધવા માટે સંમતિ ચેકબોક્સ પર ટિક કરો.",
    consent_lead: 'હું મારી પૂછપરછ અંગે ભવ્ય જયેશ ઘુંચાલા (AMFI-રજિસ્ટર્ડ મ્યુચ્યુઅલ ફંડ વિતરક, ARN-334325) દ્વારા સંપર્ક કરવાની સંમતિ આપું છું. રેગ્યુલર પ્લાનમાં AMC દ્વારા ટ્રેઇલ કમિશન ચૂકવાય છે; ડાયરેક્ટ પ્લાનમાં ઓછો ખર્ચ રેશિયો અને શૂન્ય વિતરક કમિશન હોય છે. મેં <button type="button" class="privacy-link-btn" onclick="openPrivacyModal()">ગોપનીયતા નીતિ</button> વાંચી છે.',
    consent_audit: 'હું મારી પૂછપરછ અંગે ભવ્ય જયેશ ઘુંચાલા (ARN-334325) દ્વારા સંપર્ક કરવાની સંમતિ આપું છું. મ્યુચ્યુઅલ ફંડ રોકાણ બજારના જોખમોને આધીન છે; રેગ્યુલર પ્લાનમાં AMC દ્વારા ટ્રેઇલ કમિશન ચૂકવાય છે. મેં <button type="button" class="privacy-link-btn" onclick="openPrivacyModal()">ગોપનીયતા નીતિ</button> વાંચી છે.',
    ins_chk_h2: "સત્તાવાર બ્રોશરમાં તપાસવા જેવી 4 પોલિસી શરતો",
    ins_chk_sub: "અરજી કરતા પહેલા હંમેશા વીમા કંપનીના સત્તાવાર પોલિસી દસ્તાવેજ, CIS (Customer Information Sheet) અને અપવાદો ધ્યાનથી વાંચો.",
    ins_chk_btn: "કોલબેક વિનંતી કરો →",
    ins_chk_1_t: "<span>01.</span> કો-પેમેન્ટ શરતો",
    ins_chk_1_d: "તપાસો કે પોલિસીમાં ફરજિયાત કે વૈકલ્પિક કો-પેમેન્ટ ટકાવારી છે કે નહીં, જે પાત્ર ક્લેમ બિલમાં પોલિસીધારકનો હિસ્સો દર્શાવે છે.",
    ins_chk_2_t: "<span>02.</span> રૂમ રેન્ટ અને સબ-લિમિટ્સ",
    ins_chk_2_d: "પોલિસી શેડ્યૂલમાં દર્શાવેલી રૂમ કેટેગરી પાત્રતા, સબ-લિમિટ્સ અને પ્રમાણસર કપાતની શરતોની સમીક્ષા કરો.",
    ins_chk_3_t: "<span>03.</span> વેઇટિંગ પીરિયડ અને અપવાદો",
    ins_chk_3_d: "બ્રોશરમાં પ્રારંભિક, વિશિષ્ટ બીમારી અને પૂર્વ-હાજર રોગ (PED) વેઇટિંગ પીરિયડ તથા કાયમી અપવાદોની ચકાસણી કરો.",
    ins_chk_4_t: "<span>04.</span> વીમા રકમ, મર્યાદાઓ અને અંડરરાઇટિંગ",
    ins_chk_4_d: "નિર્ણય લેતા પહેલા વીમા રકમની મર્યાદાઓ, પાત્રતા ધોરણો, નોમિની વિગતો અને સત્તાવાર ડિસ્ક્લોઝરની સમીક્ષા કરો.",
    ins_faq_1_q: "વ્યક્તિગત આરોગ્ય પોલિસી કંપનીના ગ્રુપ કવરથી કેવી રીતે અલગ છે?",
    ins_faq_1_a: "કંપનીની ગ્રુપ પોલિસી માત્ર સક્રિય નોકરી દરમિયાન જ લાગુ પડે છે અને તેની મર્યાદાઓ નોકરીદાતા નક્કી કરે છે. વ્યક્તિગત કે ફેમિલી ફ્લોટર પોલિસી અલગ કરાર છે જે પોતાની શરતો, વેઇટિંગ પીરિયડ અને રિન્યૂઅલ નિયમોથી ચાલે છે.",
    ins_faq_2_q: "જીવન કવરનો વિચાર કરતી વખતે કઈ બાબતોની સમીક્ષા કરવી જોઈએ?",
    ins_faq_2_a: "સત્તાવાર ઉત્પાદન બ્રોશર જુઓ અને PoSP-પાત્ર ઉત્પાદનો માટે આશ્રિતોની જરૂરિયાતો, વર્તમાન જવાબદારીઓ, પોલિસી મુદત, અપવાદો અને નોન-મેડિકલ અંડરરાઇટિંગ પાત્રતાનું મૂલ્યાંકન કરો.",
    ins_faq_3_q: "પોલિસી વિનંતીઓ, રિન્યૂઅલ અને ફરિયાદો કેવી રીતે સંભાળવામાં આવે છે?",
    ins_faq_3_a: "આ વેબસાઇટ માત્ર કોલબેક પૂછપરછ સ્વીકારે છે. તમામ પોલિસી અરજીઓ, પ્રીમિયમ ચુકવણી, ઇશ્યૂ અને રિન્યૂઅલ સીધા પ્રાયોજક IRDAI-રજિસ્ટર્ડ બ્રોકર અથવા વીમા કંપનીના સત્તાવાર પ્લેટફોર્મ પર થાય છે. સેવા વિનંતીઓ અને ફરિયાદો IRDAI વીમા ભરોસા સહિતના સત્તાવાર માધ્યમોથી આગળ વધે છે."
  }
};

let currentLang = localStorage.getItem("bjg_lang") || "en";
if (!TRANSLATIONS[currentLang]) currentLang = "en";

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "en";
  localStorage.setItem("bjg_lang", currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.setAttribute("placeholder", t(el.dataset.i18nPh));
  });

  document.querySelectorAll(".lang-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
  const cycleBtn = document.getElementById("langCycleBtn");
  if (cycleBtn) {
    cycleBtn.textContent = currentLang === "hi" ? "हिं" : (currentLang === "gu" ? "ગુજ" : "EN");
  }

  if (typeof applyTheme === "function") {
    applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  }
  if (typeof updateSipCalc === "function") updateSipCalc();
  if (typeof renderAmfiStats === "function") renderAmfiStats();
  if (typeof syncFormStatesForLanguage === "function") syncFormStatesForLanguage();
}

function renderAmfiStats() {
  const s = window.AMFI_LIVE_STATS;
  if (!s) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
  if (s.endingAumDisplay) set("amfiEndingAum", s.endingAumDisplay);
  if (s.aumAsOn) set("amfiEndingAumSub", currentLang === "hi" ? `${s.aumAsOn} तक (AMFI)` : currentLang === "gu" ? `${s.aumAsOn} સુધી (AMFI)` : `As of ${s.aumAsOn} (AMFI)`);
  if (s.avgAumDisplay) set("amfiAvgAum", s.avgAumDisplay);
  if (s.aumMonth) set("amfiAvgAumSub", currentLang === "hi" ? `${s.aumMonth} औसत संपत्ति आधार` : currentLang === "gu" ? `${s.aumMonth} સરેરાશ એસેટ બેઝ` : `${s.aumMonth} average asset base`);
  if (s.sipContributionDisplay) set("amfiSipInflow", s.sipContributionDisplay);
  if (s.sipShortMonth && s.prevSipShortMonth && s.prevSipContributionDisplay) {
    set("amfiSipInflowSub", `${s.sipShortMonth} (${s.prevSipShortMonth}: ${s.prevSipContributionDisplay})`);
  }
  if (s.sipAumDisplay) set("amfiSipAum", s.sipAumDisplay);
  if (s.contributingSipAccountsDisplay) {
    set("amfiSipAumSub", currentLang === "hi" ? `${s.contributingSipAccountsDisplay} सक्रिय SIP खाते` : currentLang === "gu" ? `${s.contributingSipAccountsDisplay} સક્રિય SIP ખાતા` : `${s.contributingSipAccountsDisplay} contributing SIP accounts`);
  }
}

let skipNextScrollTop = false;

function navigate() {
  const hash = location.hash || "#overview";
  // Pause off-screen videos when navigating away from their tab
  if (hash !== "#insurance") {
    document.querySelectorAll("#page-insurance video").forEach(v => {
      if (!v.paused) v.pause();
    });
  }
  if (hash !== "#overview") {
    const advVid = document.getElementById("advisorVideo");
    if (advVid && !advVid.paused) advVid.pause();
  }
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(a => a.classList.remove("active"));

  if (hash === "#mutual-funds") {
    document.getElementById("page-mutual-funds").classList.add("active");
    document.querySelectorAll('[data-page="mutual-funds"]').forEach(a => a.classList.add("active"));
    if (typeof refreshLiquidGlass === "function") setTimeout(refreshLiquidGlass, 60);
  } else if (hash === "#insurance") {
    document.getElementById("page-insurance").classList.add("active");
    document.querySelectorAll('[data-page="insurance"]').forEach(a => a.classList.add("active"));
    if (typeof initForgeBanners === "function") initForgeBanners();
  } else if (hash === "#fixed-deposits") {
    document.getElementById("page-fixed-deposits").classList.add("active");
    document.querySelectorAll('[data-page="fixed-deposits"]').forEach(a => a.classList.add("active"));
  } else if (hash === "#compliance") {
    document.getElementById("page-compliance").classList.add("active");
    document.querySelectorAll('[data-page="compliance"]').forEach(a => a.classList.add("active"));
  } else {
    document.getElementById("page-overview").classList.add("active");
    document.querySelectorAll('[data-page="overview"]').forEach(a => a.classList.add("active"));
    if (typeof refreshLiquidGlass === "function") setTimeout(refreshLiquidGlass, 60);
  }
  const drawer = document.getElementById("mobileDrawer");
  drawer.classList.remove("open");
  document.body.classList.remove("menu-open");
  if (skipNextScrollTop) {
    skipNextScrollTop = false;
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

document.getElementById("menuToggle").addEventListener("click", (e) => {
  e.stopPropagation();
  const drawer = document.getElementById("mobileDrawer");
  const isOpen = drawer.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
});
document.addEventListener("click", (e) => {
  const drawer = document.getElementById("mobileDrawer");
  const nav = document.querySelector(".navbar");
  if (drawer && drawer.classList.contains("open") && nav && !nav.contains(e.target)) {
    drawer.classList.remove("open");
    document.body.classList.remove("menu-open");
  }
});
window.addEventListener("hashchange", navigate);

// Interactive SIP Calculator
function fmtINRCompact(num) {
  if (num >= 10000000) return "₹" + (num / 10000000).toFixed(2) + " " + t("cr_unit");
  if (num >= 100000) return "₹" + (num / 100000).toFixed(2) + " " + t("l_unit");
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

function updateSipCalc() {
  const P = parseFloat(document.getElementById("sipAmt").value);
  const yrs = parseInt(document.getElementById("sipYears").value, 10);
  const ann = parseFloat(document.getElementById("sipRate").value);
  const r = ann / 12 / 100;
  const n = yrs * 12;
  const fv = r > 0 ? P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : P * n;
  const inv = P * n;
  const gain = fv - inv;

  document.getElementById("sipAmtLabel").textContent = "₹" + P.toLocaleString("en-IN");
  document.getElementById("sipYearsLabel").textContent = yrs + " " + (yrs === 1 ? t("yr_1") : t("yr_n"));
  document.getElementById("sipRateLabel").textContent = ann + t("pa_suf");
  document.getElementById("sipInvested").textContent = fmtINRCompact(inv);
  document.getElementById("sipGain").textContent = fmtINRCompact(gain);
  document.getElementById("sipTotal").textContent = fmtINRCompact(fv);

  // Cost of Waiting 5 Years (or 2 years if horizon <= 5)
  const delayYrs = yrs > 5 ? 5 : Math.max(1, yrs - 1);
  const delayWrap = document.getElementById("sipDelayCallout");
  if (delayWrap && yrs > 1) {
    const nDelayed = (yrs - delayYrs) * 12;
    const fvDelayed = r > 0 ? P * ((Math.pow(1 + r, nDelayed) - 1) / r) * (1 + r) : P * nDelayed;
    const loss = Math.max(0, fv - fvDelayed);
    if (currentLang === "hi") {
      delayWrap.innerHTML = `<strong>उदाहरणार्थ देरी तुलना (${delayYrs} वर्ष बाद):</strong> अनुमानित ${ann}% वार्षिक दर पर (केवल उदाहरण हेतु, निश्चित नहीं), ${delayYrs} वर्ष बाद शुरू करने पर <strong>${fmtINRCompact(loss)}</strong> का अंतर दिखता है। वास्तविक रिटर्न भिन्न और कम या नकारात्मक हो सकता है।`;
    } else if (currentLang === "gu") {
      delayWrap.innerHTML = `<strong>ઉદાહરણરૂપ વિલંબ સરખામણી (${delayYrs} વર્ષ પછી):</strong> ધારેલા ${ann}% વાર્ષિક દરે (માત્ર ઉદાહરણ માટે, નિશ્ચિત નહીં), ${delayYrs} વર્ષ પછી શરૂ કરવાથી <strong>${fmtINRCompact(loss)}</strong> નો તફાવત દેખાય છે. વાસ્તવિક વળતર અલગ અને ઓછું અથવા નકારાત્મક હોઈ શકે છે.`;
    } else {
      delayWrap.innerHTML = `<strong>Illustrative Delay Comparison (${delayYrs} Year${delayYrs > 1 ? "s" : ""} Later):</strong> At an assumed ${ann}% p.a. (for illustration only, not assured), starting ${delayYrs} year${delayYrs > 1 ? "s" : ""} later illustrates a difference of <strong>${fmtINRCompact(loss)}</strong>. Actual returns vary and may be lower or negative.`;
    }
    delayWrap.style.display = "block";
  } else if (delayWrap) {
    delayWrap.style.display = "none";
  }

  ["sipAmt", "sipYears", "sipRate"].forEach(id => {
    const el = document.getElementById(id);
    const min = parseFloat(el.min), max = parseFloat(el.max), val = parseFloat(el.value);
    const pct = ((val - min) / (max - min)) * 100;
    el.style.setProperty("--range-pct", pct.toFixed(2) + "%");
  });
}

["sipAmt", "sipYears", "sipRate"].forEach(id => {
  document.getElementById(id).addEventListener("input", updateSipCalc);
});
updateSipCalc();

// Product pill selection & Lead Form Conversion
document.querySelectorAll(".prod-pill").forEach(pill => {
  pill.addEventListener("click", () => pill.classList.toggle("selected"));
});

function selectProductPill(prodName) {
  document.querySelectorAll(".prod-pill").forEach(p => {
    if (p.dataset.prod === prodName) p.classList.add("selected");
  });
}

function scrollToLead(prodName) {
  if (prodName) selectProductPill(prodName);
  const needsSwitch = Boolean(location.hash && location.hash !== "#overview");
  if (needsSwitch) {
    skipNextScrollTop = true;
    location.hash = "#overview";
  }
  const doScroll = () => {
    const el = document.getElementById("leadCaptureSection");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  if (needsSwitch) {
    requestAnimationFrame(() => setTimeout(doScroll, 120));
  } else {
    doScroll();
  }
}

function applySipToForm() {
  const amt = parseFloat(document.getElementById("sipAmt").value).toLocaleString("en-IN");
  const yrs = document.getElementById("sipYears").value;
  const ann = document.getElementById("sipRate").value;
  const total = document.getElementById("sipTotal")?.textContent?.trim() || "";
  selectProductPill("SIP");
  document.getElementById("leadBudget").value = `₹${amt}/month for ${yrs} yrs`;
  document.getElementById("leadNote").value = total
    ? `Enquiring about a ₹${amt}/month SIP for ${yrs} years (illustrative calculation at ${ann}% p.a. = ${total}; not assured or guaranteed).`
    : `Enquiring about a ₹${amt}/month SIP for ${yrs} years (illustrative calculation at ${ann}% p.a.; not assured or guaranteed).`;
  const optDetails = document.querySelector(".optional-fields");
  if (optDetails) optDetails.open = true;
  scrollToLead("SIP");
  setTimeout(() => { document.getElementById("leadName").focus(); }, 300);
}

function ensureForgeVideoSrc(v) {
  if (!v || v.dataset.srcLoaded === "true") return false;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && conn.saveData) return false;
  const isMobile = window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
  const src = (isMobile && v.dataset.srcMobile) ? v.dataset.srcMobile : v.dataset.srcDesktop;
  if (!src) return false;
  v.src = src;
  v.preload = "auto";
  v.dataset.srcLoaded = "true";
  v.load();
  return true;
}

function filterCanopyPlans(btn, cat) {
  document.querySelectorAll(".cnp-tab").forEach(t => {
    const isActive = t === btn;
    t.classList.toggle("active", isActive);
    t.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
  let targetCard = null;
  document.querySelectorAll(".frg-banner[data-cnp-cat]").forEach(card => {
    const match = cat === "all" || card.dataset.cnpCat === cat;
    card.classList.toggle("cnp-dim", !match);
    if (match && cat !== "all") {
      targetCard = card;
      card.classList.add("frg-visible");
      const v = card.querySelector("video");
      const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (v && !prefersReduced) {
        ensureForgeVideoSrc(v);
        v.play().catch(() => {});
      }
    }
  });
  if (targetCard) {
    targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (cat === "all") {
    const wrap = document.querySelector(".frg-banners");
    if (wrap) wrap.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

let frgObs = null;
let frgScrollBound = false;
function updateForgeParallax() {
  const page = document.getElementById("page-insurance");
  if (!page || !page.classList.contains("active")) return;
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;
  const vh = window.innerHeight || 800;
  page.querySelectorAll(".frg-banner-media").forEach(media => {
    const r = media.getBoundingClientRect();
    const offset = (r.top + r.height / 2 - vh / 2) / vh;
    const shift = Math.max(-14, Math.min(14, offset * -18));
    media.style.setProperty("--frg-py", shift.toFixed(1) + "px");
  });
}

function initForgeBanners() {
  const banners = document.querySelectorAll(".frg-banner");
  if (!banners.length) return;
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  banners.forEach(b => {
    b.classList.remove("frg-visible");
    const v = b.querySelector("video");
    if (v && !v.paused) v.pause();
  });

  if (window._frgVidObs) window._frgVidObs.disconnect();
  const lazyVideos = Array.from(document.querySelectorAll("video[data-lazy-video]"));
  if (!prefersReduced) {
    // Pre-warm the 3 lightweight WebP posters and only load the first video eagerly
    lazyVideos.forEach((v, i) => {
      if (v.poster) {
        const img = new Image();
        img.src = v.poster;
      }
      if (i === 0) ensureForgeVideoSrc(v);
    });
  }
  if (!prefersReduced && "IntersectionObserver" in window) {
    window._frgVidObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const v = entry.target;
        if (entry.isIntersecting) {
          ensureForgeVideoSrc(v);
          v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: 0.15, rootMargin: "220px 0px" });
    lazyVideos.forEach(v => window._frgVidObs.observe(v));
  }

  if (frgObs) frgObs.disconnect();
  if (!prefersReduced && "IntersectionObserver" in window) {
    frgObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("frg-visible");
          frgObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -24px 0px" });
    banners.forEach(b => frgObs.observe(b));
  } else {
    banners.forEach(b => b.classList.add("frg-visible"));
  }

  if (!frgScrollBound) {
    frgScrollBound = true;
    let raf = false;
    window.addEventListener("scroll", () => {
      if (raf) return;
      raf = true;
      requestAnimationFrame(() => {
        updateForgeParallax();
        raf = false;
      });
    }, { passive: true });
  }
  requestAnimationFrame(updateForgeParallax);
}

if ((location.hash || "") === "#insurance") {
  initForgeBanners();
}

// Webild-Inspired Kinetic Word Swap, 3D Tilt & Rolling Number Flow
(function initWebildEffects() {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Hero blur-reveal word rotator (re-queries dynamically so i18n switches stay animated)
  if (!reduced) {
    let idx = 0;
    setInterval(() => {
      const words = document.querySelectorAll(".wb-word");
      if (words.length < 2) return;
      const prev = words[idx % words.length];
      idx = (idx + 1) % words.length;
      const next = words[idx];
      prev.classList.remove("is-active");
      prev.classList.add("is-exit");
      next.classList.remove("is-exit");
      next.classList.add("is-active");
      setTimeout(() => prev.classList.remove("is-exit"), 700);
    }, 2400);
  }

  // 2. 3D cursor tilt + specular spotlight on .wb-3d-card (hover/fine pointers only)
  const hasHoverPointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduced && hasHoverPointer) {
    document.querySelectorAll(".wb-3d-card").forEach(card => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) - 0.5;
        const py = (y / rect.height) - 0.5;
        const rx = (-py * 9).toFixed(2);
        const ry = (px * 11).toFixed(2);
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 3. Rolling / counting number flow for trust strip
  const counters = document.querySelectorAll(".wb-count");
  if (counters.length && !reduced && "IntersectionObserver" in window) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target || "0", 10);
        const suffix = el.dataset.suffix || "";
        el.textContent = "0" + suffix;
        setTimeout(() => {
          const start = performance.now();
          const dur = 1600;
          function step(now) {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (t < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }, 550);
        countObs.unobserve(el);
      });
    }, { threshold: 0.25 });
    counters.forEach(c => countObs.observe(c));
  }
})();

// Lead Capture Config (Web3Forms linked to info@bhavyaghunchala.in)
const LEAD_CONFIG = {
  web3formsKey: "e4b5e79d-5562-450e-86ac-d7bc59c57a2f",
  whatsappNumber: "919227103010",
  email: "info@bhavyaghunchala.in"
};

// Generic PII-free direct contact links (prevents leaking visitor data via URLs / GA4 Enhanced Measurement)
const GENERIC_WA_URL = `https://wa.me/${LEAD_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello Bhavya Jayesh Ghunchala (ARN-334325), I would like to connect regarding an enquiry.")}`;
const GENERIC_EMAIL_URL = `mailto:${LEAD_CONFIG.email}`;

let isAuditSubmitting = false;
let isLeadSubmitting = false;
let auditFormState = null; // { kind: 'success' | 'error' | 'validation', errorType?, key? }
let leadFormState = null;  // { kind: 'success' | 'error' | 'validation', errorType?, key?, activeChannel? }

function renderAuditFormState() {
  const errEl = document.getElementById("auditError");
  const okEl = document.getElementById("auditSuccess");
  const btn = document.getElementById("auditSubmitBtn");
  const slotInfoEl = document.getElementById("auditSlotInfo");
  if (slotInfoEl && currentPreferredSlot) {
    slotInfoEl.textContent = `${t("slot_label")} ${currentPreferredSlot}`;
  }
  if (!auditFormState) {
    if (btn && !isAuditSubmitting) btn.textContent = t("btn_audit_submit");
    return;
  }
  if (isAuditSubmitting) {
    if (btn) btn.textContent = t("btn_submitting");
    return;
  }
  if (auditFormState.kind === "success") {
    if (okEl) {
      okEl.innerHTML = `<strong>${escHtml(t("f_ok_audit_title"))}</strong> ${escHtml(t("f_ok_audit_body"))}<br /><span style="display:inline-block;margin-top:6px;">${buildDirectContactLinksHtml()}</span>`;
      okEl.style.display = "block";
    }
    if (errEl) errEl.style.display = "none";
    if (btn) btn.textContent = t("btn_audit_submit");
  } else if (auditFormState.kind === "error") {
    if (errEl) {
      errEl.innerHTML = `${escHtml(getSubmitErrorMessage({ errorType: auditFormState.errorType }))}<br /><span style="display:inline-block;margin-top:6px;">${buildDirectContactLinksHtml()}</span>`;
      errEl.style.display = "block";
    }
    if (okEl) okEl.style.display = "none";
    if (btn) btn.textContent = t("btn_retry");
  } else if (auditFormState.kind === "validation") {
    if (errEl) {
      errEl.textContent = t(auditFormState.key || "f_err");
      errEl.style.display = "block";
    }
    if (okEl) okEl.style.display = "none";
    if (btn) btn.textContent = t("btn_audit_submit");
  }
}

function renderLeadFormState() {
  const errEl = document.getElementById("leadError");
  const okEl = document.getElementById("leadSuccess");
  const waBtn = document.getElementById("leadSubmitWaBtn");
  const emBtn = document.getElementById("leadSubmitEmBtn");
  if (!leadFormState) {
    if (waBtn && !isLeadSubmitting) waBtn.textContent = t("btn_wa");
    if (emBtn && !isLeadSubmitting) emBtn.textContent = t("btn_em");
    return;
  }
  if (isLeadSubmitting) {
    const isEmail = leadFormState.activeChannel === "email";
    if (waBtn) waBtn.textContent = isEmail ? t("btn_wa") : t("btn_submitting");
    if (emBtn) emBtn.textContent = isEmail ? t("btn_submitting") : t("btn_em");
    return;
  }
  if (leadFormState.kind === "success") {
    if (okEl) {
      okEl.innerHTML = `<strong>${escHtml(t("f_ok_lead_title"))}</strong> ${escHtml(t("f_ok_lead_body"))}<br /><span style="display:inline-block;margin-top:6px;">${buildDirectContactLinksHtml()}</span>`;
      okEl.style.display = "block";
    }
    if (errEl) errEl.style.display = "none";
    if (waBtn) waBtn.textContent = t("btn_wa");
    if (emBtn) emBtn.textContent = t("btn_em");
  } else if (leadFormState.kind === "error") {
    const isEmail = leadFormState.activeChannel === "email";
    if (errEl) {
      errEl.innerHTML = `${escHtml(getSubmitErrorMessage({ errorType: leadFormState.errorType }))}<br /><span style="display:inline-block;margin-top:6px;">${buildDirectContactLinksHtml()}</span>`;
      errEl.style.display = "block";
    }
    if (okEl) okEl.style.display = "none";
    if (waBtn) waBtn.textContent = isEmail ? t("btn_wa") : t("btn_retry");
    if (emBtn) emBtn.textContent = isEmail ? t("btn_retry") : t("btn_em");
  } else if (leadFormState.kind === "validation") {
    if (errEl) {
      errEl.textContent = t(leadFormState.key || "f_err");
      errEl.style.display = "block";
    }
    if (okEl) okEl.style.display = "none";
    if (waBtn) waBtn.textContent = t("btn_wa");
    if (emBtn) emBtn.textContent = t("btn_em");
  }
}

function syncFormStatesForLanguage() {
  renderAuditFormState();
  renderLeadFormState();
}

function buildDirectContactLinksHtml() {
  return `<a href="${GENERIC_WA_URL}" target="_blank" rel="noopener" style="color:inherit;font-weight:700;text-decoration:underline;">${escHtml(t("f_ok_wa_link"))}</a> &bull; <a href="${GENERIC_EMAIL_URL}" style="color:inherit;font-weight:700;text-decoration:underline;">${escHtml(t("f_ok_email_link"))}</a> &bull; <a href="tel:+919227103010" style="color:inherit;font-weight:700;text-decoration:underline;">${escHtml(t("f_ok_call_link"))}</a>`;
}

function getSubmitErrorMessage(result) {
  if (result && result.errorType === "network") return t("f_err_network");
  if (result && result.errorType === "api") return t("f_err_api");
  return t("f_err_submit");
}

function trackSafeEvent(name, params) {
  if (typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

async function sendToWeb3Forms(payload) {
  if (!LEAD_CONFIG.web3formsKey) {
    return { ok: false, errorType: "config", error: "Missing Web3Forms access key" };
  }
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: LEAD_CONFIG.web3formsKey,
        subject: payload.subject || "New Distribution Enquiry — ARN-334325",
        from_name: "Bhavya J. Ghunchala Website",
        ...payload
      })
    });
    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      return { ok: false, errorType: "http", status: res.status, error: "Invalid JSON response" };
    }
    if (!res.ok) {
      return { ok: false, errorType: "http", status: res.status, error: (data && data.message) || res.statusText || "HTTP error" };
    }
    if (!data || data.success !== true) {
      return { ok: false, errorType: "api", status: res.status, error: (data && data.message) || "Submission rejected" };
    }
    return { ok: true, data };
  } catch (err) {
    return { ok: false, errorType: "network", error: (err && err.message) || "Network error" };
  }
}

function bookHeroCall() {
  const topicEl = document.getElementById("heroCallTopic");
  const slotEl = document.getElementById("heroCallSlot");
  const topic = topicEl ? topicEl.value : "Mutual Funds & SIP (Regular Plans)";
  const slot = slotEl ? slotEl.value : "";
  openAuditModal(topic, slot);
}

let currentPreferredSlot = "";

// Strictly digits-only phone input sanitizer (Mobile / WhatsApp)
function sanitizePhoneDigits(raw) {
  let digits = String(raw || "").replace(/\D+/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

function bindStrictPhoneInput(el) {
  if (!el) return;
  el.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const allowedKeys = ["Backspace", "Delete", "Tab", "Enter", "Escape", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
    if (allowedKeys.includes(e.key)) return;
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  });
  el.addEventListener("beforeinput", (e) => {
    if (e.inputType && e.inputType.startsWith("insert") && e.data != null) {
      if (e.inputType === "insertFromPaste") return; // handled in paste listener
      if (!/^[0-9]+$/.test(e.data)) e.preventDefault();
    }
  });
  el.addEventListener("paste", (e) => {
    const pasted = (e.clipboardData || window.clipboardData)?.getData("text");
    if (typeof pasted !== "string") return;
    e.preventDefault();
    const cleaned = sanitizePhoneDigits(pasted);
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const next = el.value.slice(0, start) + cleaned + el.value.slice(end);
    el.value = sanitizePhoneDigits(next);
  });
  el.addEventListener("input", () => {
    const cleaned = sanitizePhoneDigits(el.value);
    if (el.value !== cleaned) el.value = cleaned;
  });
}

bindStrictPhoneInput(document.getElementById("leadPhone"));
bindStrictPhoneInput(document.getElementById("auditPhone"));

function syncBodyModalLock() {
  const anyOpen = Boolean(document.querySelector(".audit-modal-backdrop.open"));
  document.body.classList.toggle("modal-open", anyOpen);
}

function openAuditModal(defaultGoal, preferredSlot) {
  const backdrop = document.getElementById("auditModalBackdrop");
  if (!backdrop) return;
  currentPreferredSlot = typeof preferredSlot === "string" ? preferredSlot.trim() : "";
  const slotInfoEl = document.getElementById("auditSlotInfo");
  if (slotInfoEl) {
    if (currentPreferredSlot) {
      slotInfoEl.textContent = `${t("slot_label")} ${currentPreferredSlot}`;
      slotInfoEl.style.display = "block";
    } else {
      slotInfoEl.textContent = "";
      slotInfoEl.style.display = "none";
    }
  }
  if (defaultGoal) {
    const sel = document.getElementById("auditGoal");
    const match = Array.from(sel.options).find(o => o.value.toLowerCase().includes(defaultGoal.toLowerCase()));
    if (match) sel.value = match.value;
  }
  const errEl = document.getElementById("auditError");
  const okEl = document.getElementById("auditSuccess");
  const btn = document.getElementById("auditSubmitBtn");
  auditFormState = null;
  if (errEl) errEl.style.display = "none";
  if (okEl) okEl.style.display = "none";
  if (btn && !isAuditSubmitting) {
    btn.disabled = false;
    btn.textContent = t("btn_audit_submit");
  }
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  syncBodyModalLock();
  setTimeout(() => { const n = document.getElementById("auditName"); if (n) n.focus(); }, 80);
}

function closeAuditModal() {
  const backdrop = document.getElementById("auditModalBackdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  syncBodyModalLock();
}

function openPrivacyModal() {
  const backdrop = document.getElementById("privacyModalBackdrop");
  if (!backdrop) return;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  syncBodyModalLock();
}
function closePrivacyModal() {
  const backdrop = document.getElementById("privacyModalBackdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  syncBodyModalLock();
}
const privacyBackdropEl = document.getElementById("privacyModalBackdrop");
if (privacyBackdropEl) {
  privacyBackdropEl.addEventListener("click", (e) => {
    if (e.target === privacyBackdropEl) closePrivacyModal();
  });
}

const auditBackdropEl = document.getElementById("auditModalBackdrop");
if (auditBackdropEl) {
  auditBackdropEl.addEventListener("click", (e) => {
    if (e.target === auditBackdropEl) closeAuditModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAuditModal();
    closePrivacyModal();
    const drawer = document.getElementById("mobileDrawer");
    if (drawer) drawer.classList.remove("open");
    document.body.classList.remove("menu-open");
  }
});

async function submitQuickAudit() {
  if (isAuditSubmitting) return;
  const hp = document.getElementById("auditBotcheck");
  if (hp && hp.checked) return;
  const name = document.getElementById("auditName").value.trim();
  const phoneEl = document.getElementById("auditPhone");
  const phone = sanitizePhoneDigits(phoneEl.value);
  phoneEl.value = phone;
  const city = document.getElementById("auditCity").value.trim();
  const goal = document.getElementById("auditGoal").value;
  const errEl = document.getElementById("auditError");
  const okEl = document.getElementById("auditSuccess");
  const btn = document.getElementById("auditSubmitBtn");

  if (!name || !phone) {
    auditFormState = { kind: "validation", key: "f_err" };
    renderAuditFormState();
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    auditFormState = { kind: "validation", key: "f_err_phone" };
    renderAuditFormState();
    phoneEl.focus();
    return;
  }
  const consentEl = document.getElementById("auditConsent");
  if (consentEl && !consentEl.checked) {
    auditFormState = { kind: "validation", key: "f_err_consent" };
    renderAuditFormState();
    return;
  }

  errEl.style.display = "none";
  okEl.style.display = "none";
  isAuditSubmitting = true;
  if (btn) {
    btn.disabled = true;
    btn.textContent = t("btn_submitting");
  }

  try {
    const result = await sendToWeb3Forms({
      botcheck: false,
      subject: `Callback Request: ${name} (${goal})`,
      name,
      phone,
      city: city || "Not specified",
      goal,
      preferred_slot: currentPreferredSlot || "Not specified",
      consent_accepted: "Yes (DPDP explicit checkbox)"
    });

    if (result && result.ok === true) {
      trackSafeEvent("lead_submit", { form: "callback_modal", channel: "modal" });
      auditFormState = { kind: "success" };
    } else {
      auditFormState = { kind: "error", errorType: result && result.errorType };
    }
  } finally {
    isAuditSubmitting = false;
    if (btn) btn.disabled = false;
    renderAuditFormState();
  }
}

async function submitLead(channel) {
  if (isLeadSubmitting) return;
  const hp = document.getElementById("leadBotcheck");
  if (hp && hp.checked) return;
  const name = document.getElementById("leadName").value.trim();
  const phoneEl = document.getElementById("leadPhone");
  const phone = sanitizePhoneDigits(phoneEl.value);
  phoneEl.value = phone;
  const email = document.getElementById("leadEmail").value.trim();
  const budget = document.getElementById("leadBudget").value.trim();
  const familyNeedEl = document.getElementById("leadFamilyNeed");
  const familyNeed = familyNeedEl ? familyNeedEl.value : "Distribution Enquiry";
  const note = document.getElementById("leadNote").value.trim();
  const errEl = document.getElementById("leadError");
  const okEl = document.getElementById("leadSuccess");

  if (!name || !phone) {
    leadFormState = { kind: "validation", key: "f_err" };
    renderLeadFormState();
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    leadFormState = { kind: "validation", key: "f_err_phone" };
    renderLeadFormState();
    phoneEl.focus();
    return;
  }
  const consentEl = document.getElementById("leadConsent");
  if (consentEl && !consentEl.checked) {
    leadFormState = { kind: "validation", key: "f_err_consent" };
    renderLeadFormState();
    return;
  }

  errEl.style.display = "none";
  if (okEl) okEl.style.display = "none";

  const prods = Array.from(document.querySelectorAll(".prod-pill.selected")).map(p => p.dataset.prod);
  const prodText = prods.length ? prods.join(", ") : "Mutual Funds (Regular Plans)";
  const reqChannel = channel === "email" ? "email" : "form";

  const waBtn = document.getElementById("leadSubmitWaBtn");
  const emBtn = document.getElementById("leadSubmitEmBtn");
  const activeBtn = reqChannel === "email" ? emBtn : waBtn;
  isLeadSubmitting = true;
  leadFormState = { kind: "submitting", activeChannel: reqChannel };
  if (waBtn) waBtn.disabled = true;
  if (emBtn) emBtn.disabled = true;
  if (activeBtn) activeBtn.textContent = t("btn_submitting");

  try {
    const result = await sendToWeb3Forms({
      botcheck: false,
      subject: `New Enquiry: ${name} (${prodText})`,
      name,
      phone,
      email: email || "Not provided",
      family_need: familyNeed,
      products: prodText,
      budget: budget || "Not specified",
      note: note || "None",
      preferred_channel: reqChannel,
      consent_accepted: "Yes (DPDP explicit checkbox)"
    });

    if (result && result.ok === true) {
      trackSafeEvent("lead_submit", { form: "lead_form", channel: reqChannel });
      leadFormState = { kind: "success", activeChannel: reqChannel };
    } else {
      leadFormState = { kind: "error", errorType: result && result.errorType, activeChannel: reqChannel };
    }
  } finally {
    isLeadSubmitting = false;
    if (waBtn) waBtn.disabled = false;
    if (emBtn) emBtn.disabled = false;
    renderLeadFormState();
  }
}

// Theme Switcher (Liquid Dark <-> Editorial Light)
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("bjg_theme", theme);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#050507" : "#eef0f4");
  const label = theme === "dark" ? t("theme_to_light") : t("theme_to_dark");
  const btn1 = document.getElementById("themeToggle");
  const btn2 = document.getElementById("themeToggleMobile");
  if (btn1) {
    const icon = theme === "dark" ? "☀" : "☾";
    const text = label.replace(/^[☀☾]\s*/, "");
    const iconEl = btn1.querySelector(".theme-btn-icon");
    const labelEl = btn1.querySelector(".theme-btn-label");
    if (iconEl && labelEl) {
      iconEl.textContent = icon;
      labelEl.textContent = text;
    } else {
      btn1.textContent = label;
    }
    btn1.setAttribute("aria-label", label);
    btn1.setAttribute("title", label);
  }
  if (btn2) btn2.textContent = label;
  if (typeof syncLiquidGlassTheme === "function") syncLiquidGlassTheme(theme);
}

const savedTheme = localStorage.getItem("bjg_theme") || "dark";
applyTheme(savedTheme);

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  if (typeof window.gtag === "function") {
    window.gtag("event", "theme_switch", { theme: next });
  }
}

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("themeToggleMobile").addEventListener("click", toggleTheme);

// Language Switcher Listeners
document.querySelectorAll(".lang-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang);
    if (typeof window.gtag === "function") {
      window.gtag("event", "language_switch", { language: btn.dataset.lang });
    }
  });
});

// Privacy-safe GA4 event tracking for contact/social link clicks (separate from lead_submit, zero PII)
document.addEventListener("click", (e) => {
  if (typeof window.gtag !== "function") return;
  const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
  if (!link) return;
  const href = link.getAttribute("href") || "";
  if (href.includes("wa.me/")) window.gtag("event", "contact_click", { method: "whatsapp" });
  else if (href.startsWith("tel:")) window.gtag("event", "contact_click", { method: "phone" });
  else if (href.startsWith("mailto:")) window.gtag("event", "contact_click", { method: "email" });
  else if (href.includes("instagram.com/")) window.gtag("event", "contact_click", { method: "instagram" });
});
const langCycleBtn = document.getElementById("langCycleBtn");
if (langCycleBtn) {
  langCycleBtn.addEventListener("click", () => {
    const order = ["en", "hi", "gu"];
    const next = order[(order.indexOf(currentLang) + 1) % order.length];
    applyLanguage(next);
    if (typeof window.gtag === "function") {
      window.gtag("event", "language_switch", { language: next });
    }
  });
}

// AMC-wise & Scheme-wise Commission Disclosure Table
let commMode = "amc";
let commLimit = 60;

function escHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function setCommMode(mode, preselectAmc) {
  commMode = mode === "scheme" ? "scheme" : "amc";
  commLimit = 60;
  const btnAmc = document.getElementById("commModeAmc");
  const btnSch = document.getElementById("commModeScheme");
  const sel = document.getElementById("commAmcFilter");
  if (btnAmc) btnAmc.classList.toggle("active", commMode === "amc");
  if (btnSch) btnSch.classList.toggle("active", commMode === "scheme");
  if (sel) {
    sel.style.display = commMode === "scheme" ? "" : "none";
    if (typeof preselectAmc === "string") sel.value = preselectAmc;
  }
  renderCommissionDisclosure();
}

function onCommFilterChange() {
  commLimit = 60;
  renderCommissionDisclosure();
}

function showMoreCommRows() {
  commLimit = 5000;
  renderCommissionDisclosure();
}

function renderCommissionDisclosure() {
  const data = window.COMMISSION_DISCLOSURE;
  const head = document.getElementById("commTableHead");
  const body = document.getElementById("commTableBody");
  const status = document.getElementById("commStatusLine");
  const moreBtn = document.getElementById("commShowMoreBtn");
  const q = (document.getElementById("commSearchInput")?.value || "").trim().toLowerCase();
  const amcFilter = document.getElementById("commAmcFilter")?.value || "";
  if (!data || !head || !body) return;

  if (commMode === "amc") {
    head.innerHTML = '<tr><th>AMC / Fund House</th><th style="text-align:right;">Schemes</th><th style="text-align:right;">Indicative Trail Range (% p.a., excl. GST)</th></tr>';
    const filtered = data.amcSummary.filter(row => !q || row.amc.toLowerCase().includes(q));
    body.innerHTML = filtered.length
      ? filtered.map(row => `<tr class="comm-amc-row" onclick="setCommMode('scheme', ${JSON.stringify(row.amc).replace(/"/g, '&quot;')})" title="Click to view scheme-wise rates"><td><strong>${escHtml(row.amc)}</strong></td><td class="comm-rate">${row.count}</td><td class="comm-rate">${row.min}% &ndash; ${row.max}%</td></tr>`).join("")
      : '<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:18px;">No matching AMCs found.</td></tr>';
    if (status) status.textContent = `Showing ${filtered.length} of ${data.totalAmcs} AMCs / SIFs (${data.period}). Click any AMC row to inspect scheme-wise rates.`;
    if (moreBtn) moreBtn.style.display = "none";
  } else {
    head.innerHTML = '<tr><th>AMC</th><th>Scheme Name</th><th style="text-align:right;">Trail (% p.a., excl. GST)</th></tr>';
    const filtered = data.schemes.filter(row => {
      if (amcFilter && row.a !== amcFilter) return false;
      if (q && !row.s.toLowerCase().includes(q) && !row.a.toLowerCase().includes(q)) return false;
      return true;
    });
    const shown = filtered.slice(0, commLimit);
    body.innerHTML = shown.length
      ? shown.map(row => `<tr><td style="white-space:nowrap;">${escHtml(row.a)}</td><td>${escHtml(row.s)}</td><td class="comm-rate">${row.r === "—" ? "—" : escHtml(row.r) + "%"}</td></tr>`).join("")
      : '<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:18px;">No matching schemes found.</td></tr>';
    if (status) status.textContent = `Showing ${shown.length} of ${filtered.length} matching schemes (${data.period}).`;
    if (moreBtn) {
      moreBtn.style.display = filtered.length > shown.length ? "" : "none";
      moreBtn.textContent = `Show All ${filtered.length} Matching`;
    }
  }
}

function initCommissionDisclosure() {
  const data = window.COMMISSION_DISCLOSURE;
  if (!data) return;
  const basis = document.getElementById("commBasisLine");
  const badge = document.getElementById("commSummaryBadge");
  const sel = document.getElementById("commAmcFilter");
  if (basis) basis.textContent = `Period: ${data.period} • ${data.basis}`;
  if (badge) badge.textContent = `${data.totalAmcs} AMCs • ${data.totalSchemes.toLocaleString("en-IN")} Schemes`;
  if (sel && sel.options.length <= 1) {
    data.amcSummary.forEach(item => {
      const opt = document.createElement("option");
      opt.value = item.amc;
      opt.textContent = `${item.amc} (${item.count})`;
      sel.appendChild(opt);
    });
  }
  renderCommissionDisclosure();
}

initCommissionDisclosure();
applyLanguage(currentLang);
navigate();

// Smooth Scroll-Reveal Animations
if ("IntersectionObserver" in window) {
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(el => revObs.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("in-view"));
}

// Play Distributor Intro Video once on scroll into view (tap to replay)
const advisorVideoEl = document.getElementById("advisorVideo");
if (advisorVideoEl) {
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let advisorPlayed = false;
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const vidObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !advisorPlayed) {
          advisorPlayed = true;
          advisorVideoEl.currentTime = 0;
          const p = advisorVideoEl.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
          vidObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    vidObs.observe(advisorVideoEl);
  }
  advisorVideoEl.addEventListener("click", () => {
    advisorVideoEl.currentTime = 0;
    const p = advisorVideoEl.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  });
}

// Theme-aware WebGL2 Liquid Glass (Option C: Hero + Trust Strip + Product Offerings)
// Scheme Trail Commission Disclosure table stays pure flat CSS for compliance clarity.
(function initLiquidGlassStages() {
  if (!window.LiquidGlass) return;
  const getStageMode = (t, isHero) => {
    if (isHero) return t === "light" ? "orchid-pearl" : "orchid-dark";
    return t === "light" ? "pearl" : "obsidian";
  };
  const isCompactOrLowMem = (
    (window.matchMedia && window.matchMedia("(max-width: 768px)").matches) ||
    (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 3)
  );
  const getOpts = (t, isHero) => ({
    background: getStageMode(t, isHero),
    selector: "[data-glass]",
    bend: 3.5,
    rim: 80,
    rainbow: 0.45,
    zoom: 1.09,
    shine: 1.2,
    shadow: 1.0,
    maxDpr: isCompactOrLowMem ? 1.25 : 1.5,
    flowSpeed: 0.2,
    flowIntensity: 1.0,
    colorA: t === "light" ? "#b87c93" : "#9d4b6a",
    colorB: t === "light" ? "#7b8798" : "#475569",
    colorC: t === "light" ? "#d4b493" : "#e2c5a6",
  });

  const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
  const instances = [];
  const mount = (sel, isHero) => {
    const el = document.querySelector(sel);
    if (!el) return;
    // On mobile/low-memory devices, keep full WebGL2 on the 2 signature orchid stages
    // (#heroGlassStage + #sipGlassStage) and use crisp frosted CSS glass on middle stages
    // so budget phones never hit GPU context limits. Desktop keeps all 4 WebGL2 stages.
    if (isCompactOrLowMem && !isHero) {
      el.setAttribute("data-lg-fallback", "true");
      return;
    }
    try {
      instances.push({ api: LiquidGlass.create(el, getOpts(currentTheme, isHero)), isHero });
    } catch (err) {
      el.setAttribute("data-lg-fallback", "true");
      console.warn("LiquidGlass fallback for", sel, err);
    }
  };

  mount("#heroGlassStage", true);
  mount("#trustGlassStage", false);
  mount("#servicesGlassStage", false);
  mount("#sipGlassStage", true);
  const heroRec = instances.find(x => x.isHero);
  if (heroRec) window.__heroGlass = heroRec.api;

  window.syncLiquidGlassTheme = (theme) => {
    instances.forEach(({ api, isHero }) => api.set(getOpts(theme, isHero)));
  };
  window.refreshLiquidGlass = () => instances.forEach(({ api }) => api.refresh());

  // Remove clip-path class after iris completes so hovers/transforms stay crisp
  const heroEl = document.getElementById("heroGlassStage");
  let irisTimer = null;
  window.replayHeroIris = (durationSec) => {
    if (!heroEl) return;
    const dur = typeof durationSec === "number" ? durationSec : 1.25;
    heroEl.style.setProperty("--iris-duration", dur.toFixed(2) + "s");
    heroEl.classList.remove("hero-iris-active");
    void heroEl.offsetWidth;
    heroEl.classList.add("hero-iris-active");
    if (irisTimer) clearTimeout(irisTimer);
    irisTimer = setTimeout(() => heroEl.classList.remove("hero-iris-active"), Math.round((dur + 0.35) * 1000));
  };
  if (heroEl) {
    irisTimer = setTimeout(() => heroEl.classList.remove("hero-iris-active"), 1550);
  }
})();
