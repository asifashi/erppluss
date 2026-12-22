{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '966510381069';
const C = CATALOG;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T = (en, ar, tag = 'span', cls = '') => `<${tag}${cls ? ` class="${cls}"` : ''} data-en="${esc(en)}" data-ar="${esc(ar ?? en)}">${esc(en)}</${tag}>`;
let lang = 'en';
try { lang = localStorage.getItem('erpl_lang') || 'en'; } catch (e) {}
const nf = (n, d) => n.toLocaleString('en-US', {minimumFractionDigits: d ?? (n % 1 ? 2 : 0), maximumFractionDigits: 2});

/* ---------- words used by the script ---------- */
const W = {
  en: {t_hx: 'Invoice Issued', q_less: 'One less', q_more: 'One more', q_rm: 'Remove', x_add: 'Add to Quote', x_in: 'Added', quote: 'Quoted', a_getr: 'Get It With Pro', a_getp: 'Get It With Premium', lang: 'العربية', soon: 'Coming Soon', sar: 'SAR', mo: 'a month', yr: 'a year', tot_m: 'Total a Month', tot_y: 'Total a Year',
    basic_l: 'Standard Plan', per: 'per', wa_demo: 'Hello, I would like a demo of erppluss.', wa_plan: 'Hello, I am interested in erppluss. This is the plan I built:',
    once: 'One-Time', incl: 'incl. VAT', x: '×', bill_m: 'monthly', bill_y: 'yearly', reported: 'Reported', cleared: 'Cleared', t_h: 'Reported to ZATCA', t_h2: 'Cleared by ZATCA',
    choose: 'Choose…', other: 'Other', bvat: 'Before VAT', sending: 'Sending…',
    sent_msg: 'Thank you. Your request {ref} has reached our team. We will call you to book your demo.',
    already: 'This request has been sent to our team. Change your details to send a new one.',
    need: 'Please fill in: {f}', bad_phone: 'Please enter a valid mobile number.', bad_email: 'Please check the e-mail address.',
    fail: 'Could not send right now. Please send it on WhatsApp instead.', d_name: 'Name', d_org: 'Business', d_city: 'City',
    rq_h: 'Request a Quotation', rq_p: 'Choose Company or Individual. We send you the quotation for this plan and call you.',
    sent_plan: 'Thank you. Your quotation request {ref} has reached our team. We will send you the quotation and call you.',
    sent_enq: 'Thank you. Your enquiry {ref} has reached our team. We will call you or reply by e-mail.',
    e_already: 'This enquiry has been sent to our team. Change your question to send another one.',
    bad_vat: 'Please enter the 15-digit VAT number (it starts and ends with 3), or tick Not Registered for VAT.',
    bad_cr: 'Please enter the 10-digit CR number.', bad_bno: 'Please enter the 4-digit building number.', bad_zip: 'Please enter the 5-digit postal code.',
    bad_type: 'Please choose Company or Individual.', ph_vat: '15 digits', ph_cr: '10 digits', ph_bno: '4 digits', ph_zip: '5 digits',
    d_req: 'Request as', d_co: 'Company', d_in: 'Individual', d_coN: 'Company (as in CR)', d_vat: 'VAT number', d_novat: 'Not registered for VAT',
    d_cr: 'CR number', d_addr: 'National address', d_email: 'E-mail', wa_enq: 'Hello, I have a question about erppluss.', e_q: 'Question',
    a_add: 'Add to My Plan', a_pos: 'Add a Counter', a_in: 'In Your Plan', a_more: 'See All Apps and What Each One Does', a_less: 'Hide the Details',
    std: 'Standard', prem: 'Premium', std_l: 'Standard Plan', prem_l: 'Premium Plan', incd: 'Included', all_inc: 'All apps and connections',
    d_country: 'Country', d_tax: 'Tax number', d_reg: 'Registration number', d_caddr: 'Address', d_notax: 'Not registered for tax',
    bad_tax: 'Please enter your tax number, or tick Not Registered for Tax.', svc_msg: 'I would like a quotation for: {s}', ctry_l: 'Country'},
  ar: {t_hx: 'صدرت الفاتورة', q_less: 'إنقاص واحد', q_more: 'زيادة واحد', q_rm: 'إزالة', x_add: 'أضف للعرض', x_in: 'مضافة', quote: 'بعرض سعر', a_getr: 'احصل عليه مع الاحترافية', a_getp: 'احصل عليه مع المميزة', lang: 'English', soon: 'قريبًا', sar: 'ريال', mo: 'شهريًا', yr: 'سنويًا', tot_m: 'الإجمالي شهريًا', tot_y: 'الإجمالي سنويًا',
    basic_l: 'الباقة القياسية', per: 'لكل', wa_demo: 'مرحبًا، أرغب في عرض تجريبي لنظام erppluss.', wa_plan: 'مرحبًا، أنا مهتم بنظام erppluss. هذه الباقة التي اخترتها:',
    once: 'لمرة واحدة', incl: 'شامل الضريبة', x: '×', bill_m: 'شهري', bill_y: 'سنوي', reported: 'مُبلّغة', cleared: 'معتمدة', t_h: 'تم الإبلاغ إلى زاتكا', t_h2: 'اعتمدتها زاتكا',
    choose: 'اختر…', other: 'أخرى', bvat: 'قبل الضريبة', sending: 'جارٍ الإرسال…',
    sent_msg: 'شكرًا لك. وصل طلبك {ref} إلى فريقنا، وسنتصل بك لحجز العرض التجريبي.',
    already: 'تم إرسال هذا الطلب إلى فريقنا. عدّل بياناتك لإرسال طلب جديد.',
    need: 'يرجى تعبئة: {f}', bad_phone: 'يرجى إدخال رقم جوال صحيح.', bad_email: 'يرجى التحقق من البريد الإلكتروني.',
    fail: 'تعذّر الإرسال الآن. يرجى إرساله عبر واتساب.', d_name: 'الاسم', d_org: 'المنشأة', d_city: 'المدينة',
    rq_h: 'اطلب عرض سعر', rq_p: 'اختر شركة أو فرد، وسنرسل لك عرض السعر لهذه الباقة ونتصل بك.',
    sent_plan: 'شكرًا لك. وصل طلب عرض السعر {ref} إلى فريقنا، وسنرسل لك عرض السعر ونتصل بك.',
    sent_enq: 'شكرًا لك. وصل استفسارك {ref} إلى فريقنا، وسنتصل بك أو نرد عليك عبر البريد الإلكتروني.',
    e_already: 'تم إرسال هذا الاستفسار إلى فريقنا. غيّر سؤالك لإرسال استفسار آخر.',
    bad_vat: 'يرجى إدخال الرقم الضريبي المكوّن من 15 رقمًا (يبدأ وينتهي بالرقم 3)، أو اختيار «غير مسجلة في ضريبة القيمة المضافة».',
    bad_cr: 'يرجى إدخال رقم السجل التجاري المكوّن من 10 أرقام.', bad_bno: 'يرجى إدخال رقم المبنى المكوّن من 4 أرقام.', bad_zip: 'يرجى إدخال الرمز البريدي المكوّن من 5 أرقام.',
    bad_type: 'يرجى اختيار شركة أو فرد.', ph_vat: '15 رقمًا', ph_cr: '10 أرقام', ph_bno: '4 أرقام', ph_zip: '5 أرقام',
    d_req: 'نوع الطلب', d_co: 'شركة أو مؤسسة', d_in: 'فرد', d_coN: 'المنشأة (كما في السجل التجاري)', d_vat: 'الرقم الضريبي', d_novat: 'غير مسجلة في ضريبة القيمة المضافة',
    d_cr: 'رقم السجل التجاري', d_addr: 'العنوان الوطني', d_email: 'البريد الإلكتروني', wa_enq: 'مرحبًا، لدي سؤال عن نظام erppluss.', e_q: 'السؤال',
    a_add: 'أضف إلى باقتي', a_pos: 'أضف نقطة بيع', a_in: 'ضمن باقتك', a_more: 'شاهد كل التطبيقات وما يقدمه كل منها', a_less: 'إخفاء التفاصيل',
    std: 'القياسية', prem: 'المميزة', std_l: 'الباقة القياسية', prem_l: 'الباقة المميزة', incd: 'مشمول', all_inc: 'كل التطبيقات والربط',
    d_country: 'الدولة', d_tax: 'الرقم الضريبي', d_reg: 'رقم التسجيل', d_caddr: 'العنوان', d_notax: 'غير مسجلة ضريبيًا',
    bad_tax: 'يرجى إدخال الرقم الضريبي، أو اختيار «غير مسجلة ضريبيًا».', svc_msg: 'أرغب في عرض سعر لـ: {s}', ctry_l: 'الدولة'}
};
const w = k => W[lang][k];
/* Title Case for English names from the price list (AP: short words stay lowercase; brand names as written) */
const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'the', 'to', 'via']), KEEP = new Set(['noon', 'erppluss', 'mm', 'kg', 'ml']);
/* ---------- countries (22 Dec 2026, owner: "we can set this up anywhere in the world"): each country's tax, tax number,
   currency and what we set up. The price list stays in SAR; prices show in the visitor's currency: the Gulf currencies at
   their rate, US dollars everywhere else. Tax facts checked 22 Dec 2026. ---------- */
const CUR = {
  SAR: {r: 1, d: 0, en: 'SAR', ar: 'ريال', ne: 'Saudi riyals', na: 'بالريال السعودي'},
  AED: {r: 3.6725 / 3.75, d: 0, en: 'AED', ar: 'درهم', ne: 'UAE dirhams', na: 'بالدرهم الإماراتي'},
  QAR: {r: 3.64 / 3.75, d: 0, en: 'QAR', ar: 'ريال قطري', ne: 'Qatari riyals', na: 'بالريال القطري'},
  KWD: {r: 0.307 / 3.75, d: 1, en: 'KWD', ar: 'دينار كويتي', ne: 'Kuwaiti dinars', na: 'بالدينار الكويتي'},
  BHD: {r: 0.376 / 3.75, d: 1, en: 'BHD', ar: 'دينار بحريني', ne: 'Bahraini dinars', na: 'بالدينار البحريني'},
  OMR: {r: 0.3845 / 3.75, d: 1, en: 'OMR', ar: 'ريال عماني', ne: 'Omani rials', na: 'بالريال العماني'},
  USD: {r: 1 / 3.75, d: 0, en: 'USD', ar: 'دولار', ne: 'US dollars', na: 'بالدولار الأمريكي'}
};
const VAT_ = ['VAT', 'ضريبة القيمة المضافة'], ZERO = ['0% and exempt supplies', 'نسبة صفرية وتوريدات معفاة'], GST = ['GST', 'ضريبة السلع والخدمات (GST)'];
/* f = the country's name in erppluss (the server knows the same list); s = short name for the header; a = Arabic is an
   official language there; lc = its currency */
const KS = [
  {id: 'SA', f: 'Saudi Arabia', en: 'Saudi Arabia', ar: 'المملكة العربية السعودية', s: ['KSA', 'السعودية'], cur: 'SAR', a: 1, tax: VAT_, rate: 15, more: ZERO,
    tid: ['VAT number (15 digits)', 'الرقم الضريبي (15 رقمًا)'], lc: ['Saudi riyal (SAR)', 'الريال السعودي'], tz: ['Asia/Riyadh']},
  {id: 'AE', f: 'United Arab Emirates', en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة', s: ['UAE', 'الإمارات'], cur: 'AED', a: 1, tax: VAT_, rate: 5, more: ZERO,
    tid: ['TRN (tax registration number)', 'رقم التسجيل الضريبي (TRN)'], lc: ['UAE dirham (AED)', 'الدرهم الإماراتي'], tz: ['Asia/Dubai']},
  {id: 'QA', f: 'Qatar', en: 'Qatar', ar: 'قطر', s: ['Qatar', 'قطر'], cur: 'QAR', a: 1, lc: ['Qatari riyal (QAR)', 'الريال القطري'], tz: ['Asia/Qatar']},
  {id: 'KW', f: 'Kuwait', en: 'Kuwait', ar: 'الكويت', s: ['Kuwait', 'الكويت'], cur: 'KWD', a: 1, lc: ['Kuwaiti dinar (KWD)', 'الدينار الكويتي'], tz: ['Asia/Kuwait']},
  {id: 'BH', f: 'Bahrain', en: 'Bahrain', ar: 'البحرين', s: ['Bahrain', 'البحرين'], cur: 'BHD', a: 1, tax: VAT_, rate: 10, more: ZERO,
    tid: ['VAT account number', 'رقم حساب ضريبة القيمة المضافة'], lc: ['Bahraini dinar (BHD)', 'الدينار البحريني'], tz: ['Asia/Bahrain']},
  {id: 'OM', f: 'Oman', en: 'Oman', ar: 'سلطنة عُمان', s: ['Oman', 'عُمان'], cur: 'OMR', a: 1, tax: VAT_, rate: 5, more: ZERO,
    tid: ['VATIN (VAT number)', 'رقم التعريف الضريبي (VATIN)'], lc: ['Omani rial (OMR)', 'الريال العماني'], tz: ['Asia/Muscat']},
  {id: 'EG', f: 'Egypt', en: 'Egypt', ar: 'مصر', s: ['Egypt', 'مصر'], cur: 'USD', a: 1, tax: VAT_, rate: 14, more: ['5% on some goods', '5% على بعض السلع'],
    tid: ['Tax registration number', 'رقم التسجيل الضريبي'], lc: ['Egyptian pound (EGP)', 'الجنيه المصري'], tz: ['Africa/Cairo']},
  {id: 'JO', f: 'Jordan', en: 'Jordan', ar: 'الأردن', s: ['Jordan', 'الأردن'], cur: 'USD', a: 1, tax: ['General Sales Tax', 'الضريبة العامة على المبيعات'], rate: 16,
    more: ['Lower rates on some goods', 'نسب أقل على بعض السلع'], tid: ['Tax number', 'الرقم الضريبي'], lc: ['Jordanian dinar (JOD)', 'الدينار الأردني'], tz: ['Asia/Amman']},
  {id: 'PK', f: 'Pakistan', en: 'Pakistan', ar: 'باكستان', s: ['Pakistan', 'باكستان'], cur: 'USD', tax: ['Sales Tax', 'ضريبة المبيعات'], rate: 18,
    more: ['Provincial sales tax on services', 'ضريبة مبيعات إقليمية على الخدمات'], tid: ['NTN and STRN', 'الرقم الضريبي الوطني (NTN) ورقم ضريبة المبيعات (STRN)'],
    lc: ['Pakistani rupee (PKR)', 'الروبية الباكستانية'], tz: ['Asia/Karachi']},
  {id: 'IN', f: 'India', en: 'India', ar: 'الهند', s: ['India', 'الهند'], cur: 'USD', tax: GST, rate: 18,
    more: ['5% and 40%; CGST + SGST in your state, IGST between states', '5% و40%؛ CGST وSGST داخل الولاية وIGST بين الولايات'], tid: ['GSTIN', 'رقم GSTIN'],
    lc: ['Indian rupee (INR)', 'الروبية الهندية'], tz: ['Asia/Kolkata', 'Asia/Calcutta']},
  {id: 'BD', f: 'Bangladesh', en: 'Bangladesh', ar: 'بنغلاديش', s: ['Bangladesh', 'بنغلاديش'], cur: 'USD', tax: VAT_, rate: 15,
    more: ['7.5% and 5% on some supplies', '7.5% و5% على بعض التوريدات'], tid: ['BIN (business identification number)', 'رقم التعريف التجاري (BIN)'],
    lc: ['Bangladeshi taka (BDT)', 'التاكا البنغلاديشية'], tz: ['Asia/Dhaka']},
  {id: 'SG', f: 'Singapore', en: 'Singapore', ar: 'سنغافورة', s: ['Singapore', 'سنغافورة'], cur: 'USD', tax: GST, rate: 9, more: ['0% on exports', 'نسبة صفرية على الصادرات'],
    tid: ['GST registration number', 'رقم التسجيل في GST'], lc: ['Singapore dollar (SGD)', 'الدولار السنغافوري'], tz: ['Asia/Singapore']},
  {id: 'GB', f: 'United Kingdom', en: 'United Kingdom', ar: 'المملكة المتحدة', s: ['UK', 'بريطانيا'], cur: 'USD', tax: VAT_, rate: 20,
    more: ['5% reduced rate and 0%', 'نسبة مخفضة 5% ونسبة صفرية'], tid: ['VAT registration number', 'رقم التسجيل في ضريبة القيمة المضافة'],
    lc: ['Pound sterling (GBP)', 'الجنيه الإسترليني'], tz: ['Europe/London']},
  {id: 'US', f: 'United States', en: 'United States', ar: 'الولايات المتحدة', s: ['USA', 'أمريكا'], cur: 'USD', tax: ['Sales tax', 'ضريبة المبيعات'],
    more: ['Set by each state and city', 'تحددها كل ولاية ومدينة'], tid: ['Sales tax permit', 'تصريح ضريبة المبيعات'], lc: ['US dollar (USD)', 'الدولار الأمريكي'],
    tz: ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix', 'America/Anchorage', 'Pacific/Honolulu', 'America/Detroit']},
  {id: 'XX', f: '', en: 'Other Country', ar: 'دولة أخرى', s: ['Other', 'أخرى'], cur: 'USD', tz: []}
];
/* add-ons offered only in some countries (anything not listed works everywhere) */
const REG = {zatca: ['SA'], address: ['SA'], softpos: ['SA'], paylinks: ['SA'], stcpay: ['SA'], sms: ['SA'], shipping: ['SA'], salla: ['SA'], zid: ['SA'],
  tabby: ['SA', 'AE', 'KW'], tamara: ['SA', 'AE', 'KW'], noon: ['SA', 'AE', 'EG'], trendyol: ['SA', 'AE'], amazon: ['SA', 'AE', 'EG', 'IN', 'SG', 'GB', 'US']};
/* the visitor's country: ?country=ae in a link, else the one they chose before, else their time zone, else Saudi Arabia */
let K = (() => {
  const has = id => KS.find(c => c.id === id);
  let id = '';
  try { id = (new URLSearchParams(location.search).get('country') || '').toUpperCase(); } catch (e) {}
  if (!has(id)) { try { id = localStorage.getItem('erpl_ctry') || ''; } catch (e) {} }
  if (!has(id)) { let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {} id = (KS.find(c => c.tz.includes(tz)) || KS[0]).id; }
  return has(id);
})();
let CC = CUR[K.cur];
const avail = id => !REG[id] || REG[id].includes(K.id);
const conv = v => CC.d ? Math.round(v * CC.r * 10) / 10 : Math.round(v * CC.r);
const mny = v => `${nf(v)} ${CC[lang]}`;
/* {p:150} = a price list amount in the visitor's currency; {cn} = the currency in words; {tx} = the tax note */
const fill = s => String(s ?? '').replace(/\{p:([\d.]+)\}/g, (m, v) => mny(conv(+v))).replace(/\{cn\}/g, () => CC[lang === 'ar' ? 'na' : 'ne'])
  .replace(/\{tx\}/g, () => K.id === 'SA' ? (lang === 'ar' ? ' قبل ضريبة 15%' : ' before 15% VAT') : (lang === 'ar' ? '، قبل أي ضرائب محلية' : ', before any local tax'));
const tc = s => String(s ?? '').split(' ').map((x, i, a) => (i && i < a.length - 1 && SMALL.has(x)) || KEEP.has(x) ? x : x.replace(/(^|[-(\/])([a-z])/g, (m, p, c) => p + c.toUpperCase())).join(' ');

/* ---------- Arabic for the fixed text in the page ---------- */
const AR = {
  n_features: 'المزايا', n_business: 'الأنشطة', n_zatca: 'زاتكا', n_pricing: 'الأسعار', n_faq: 'الأسئلة', lang: 'English',
  demo: 'احجز عرضًا تجريبيًا', pill: 'الفوترة الإلكترونية لزاتكا (المرحلة الثانية) مدمجة',
  h1: 'كل تطبيقات أعمالك في نظام واحد',
  lead: 'نقاط البيع والفواتير وإدارة علاقات العملاء والمشتريات والمخزون والحسابات والضرائب والموارد البشرية والرواتب والمتاجر الإلكترونية والأسواق والتغليف والمستودعات والمشاريع والتصنيع وغيرها. مُعدّ لبلدك، بالعربية والإنجليزية، على الجوال والتابلت والكمبيوتر.',
  see_prices: 'الباقات والأسعار', from_p: `تبدأ من {p:${C.basic.monthly}} شهريًا`, from_s: '+ الضريبة · تشمل 5 مستخدمين و5 جيجابايت',
  m_store: 'تجارة الواحة', m_kind: 'متجر عام', m_home: 'الرئيسية', m_sales: 'المبيعات', m_buy: 'المشتريات', m_stock: 'المخزون', m_money: 'الأموال',
  m_reports: 'التقارير', m_settings: 'الإعدادات', m_open: 'فتح نقطة البيع', m_title: 'نظرة عامة على الأعمال', m_live: 'مباشر',
  m_k1: 'مبيعات اليوم', m_k1s: 'فاتورة', m_k2: 'المقبوضات اليوم', m_k3: 'ديسمبر حتى الآن', m_k4: 'مستحقات على العملاء', m_k4s: '4 عملاء',
  m_hour: 'المبيعات حسب الساعة', m_latest: 'أحدث الفواتير',
  r_title: 'فاتورة ضريبية مبسطة', r_i1: 'مياه 330 مل × 12', r_i2: 'تمر 1 كجم', r_vat: 'ضريبة 15%', r_total: 'الإجمالي',
  t_h: 'تم الإبلاغ إلى زاتكا', sample: 'أرقام توضيحية', kinds_h: 'مُعدّ لنوع نشاطك',
  f_h: 'نظام واحد من نقطة البيع حتى الإقرار الضريبي',
  f_p: 'كل باقة تبدأ بالمبيعات والمشتريات والمخزون والحسابات والضريبة. أضف ما يحتاجه نشاطك عندما يحتاجه.',
  ti1: 'مياه 330 مل', ti2: 'تمر 1 كجم', ti3: 'قهوة عربية', ti4: 'مناديل', ti5: 'حليب 1 لتر', ti6: 'أرز 5 كجم', t_pay: 'ادفع',
  c1_h: 'نقطة البيع', c1_p: 'امسح وبِع واطبع إيصال 80 مم في ثوانٍ. نقدًا ومدى والبطاقات، تابي وتمارا، المرتجعات، وإغلاق الوردية مع عدّ النقد. باقات المتاجر تشمل نقطة بيع واحدة.',
  e_type: 'فاتورة ضريبية', e_ok: 'اعتمدتها زاتكا',
  c2_h: 'زاتكا - المرحلة الثانية', c2_p: 'كل فاتورة تُوقّع وتُرسل إلى منصة فاتورة تلقائيًا. الفواتير الضريبية تُعتمد، والمبسطة تُبلّغ، ويُطبع رمز QR على كل إيصال.',
  c3_h: 'مبيعاتك مباشرة على جوالك', c3_p: 'مبيعات اليوم والمقبوضات ومن عليه مستحقات وأكثر الأصناف مبيعًا، تتحدث مع كل عملية بيع أينما كنت.',
  w1: 'المتجر الرئيسي', w2: 'فرع العليا', w3: 'المستودع', w4: 'مخزون منخفض: كابل USB-C، باقي 4',
  c4_h: 'المخزون في كل فرع', c4_p: 'الباركود وقوائم الأسعار والتحويلات والجرد وتنبيهات نقص المخزون. بلا حد لعدد الفروع أو المستودعات.',
  v1: 'ضريبة المبيعات', v2: 'ضريبة المشتريات', v3: 'الضريبة المستحقة هذا الربع',
  c5_h: 'الحسابات والإقرار الضريبي', c5_p: 'المدفوعات والمصروفات وكشوف حسابات العملاء والموردين وقائمة الدخل والميزانية العمومية والإقرار الضريبي جاهزًا للتقديم.',
  s_name: 'مسير الراتب · نوفمبر', tg_pro: 'الاحترافية والمميزة', tg_prem: 'المميزة', s1: 'الراتب الأساسي', s2: 'بدل السكن', s3: 'التأمينات الاجتماعية', s4: 'صافي الراتب',
  c6_h: 'الموارد البشرية والرواتب', c6_p: 'تنبيهات انتهاء الإقامة، الحضور، الإجازات، الرواتب مع التأمينات الاجتماعية، ملف حماية الأجور ونهاية الخدمة.',
  q1: 'كم بعنا اليوم؟', a1: '12,480.50 ريال من 86 فاتورة، بزيادة 9% عن الخميس الماضي. التمر والقهوة الأكثر مبيعًا.',
  q2: 'سجّل 120 ريالًا لتنظيف المحل، مدفوعة نقدًا.', a2: 'المصروف جاهز: تنظيف، 120.00 ريال، نقدًا.', a2b: 'اعتماد',
  c7_h: 'المساعد الذكي', c7_p: 'اسأل عن المبيعات والمخزون والأموال بكلماتك، أو اطلب منه تسجيل بيع أو مصروف أو فاتورة مورد من صورة. لا يُحفظ شيء حتى توافق عليه.',
  c8_h: 'العربية والإنجليزية', c8_p: 'كل شاشة وفاتورة وإيصال باللغتين، وكل شخص يعمل باللغة التي يفضلها.',
  sample2: 'الأسماء والأرقام في هذه الصور توضيحية.',
  b_h: 'جاهز لنوع نشاطك', b_p: 'اختر نوع نشاطك عند البدء، فتُفعَّل لك الشاشات والإيصالات وطرق الدفع المناسبة.',
  z_h: 'كيف تصل فواتيرك إلى زاتكا', z_p: 'مع erppluss لا شيء ترفعه ولا شيء تتذكره. كل فاتورة تذهب إلى منصة فاتورة لحظة حفظها، من نقطة البيع أو المكتب.',
  z_fig: 'تفعيل لمرة واحدة، ثم ضمن باقتك',
  z1: 'تحفظ الفاتورة', z1p: 'في نقطة البيع أو المكتب أو من جوالك.', z2: 'تُوقّع', z2p: 'بشهادة الفوترة الإلكترونية الخاصة بك من زاتكا.',
  z3: 'تُرسل إلى فاتورة', z3p: 'فورًا وتلقائيًا.', z4: 'تُعتمد أو تُبلّغ', z4p: 'الفواتير الضريبية تُعتمد، والمبسطة تُبلّغ، ويُطبع رمز QR على الإيصال.',
  i_h: 'الإضافات والربط', i_p: 'منشآت ونقاط بيع ومستخدمون إضافيون، وربط مع المدفوعات والمتاجر الإلكترونية والتوصيل والرسائل. كلٌّ منها يعمل داخل نفس النظام. أخبرنا بما تحتاجه ونرسل لك عرض سعر.',
  p_h: 'الباقات والأسعار', p_p: 'اختر الأساسية أو الاحترافية أو المميزة. والإضافات والخدمات بعرض سعر حسب نشاطك. الأسعار {cn}{tx}.',
  monthly: 'شهري', yearly: 'سنوي', free2: 'شهران مجانًا', basic: 'القياسية', per_m: 'شهريًا',
  build_h: 'إضافات لعرض السعر', once_h: 'لمرة واحدة', o_zatca: 'تفعيل زاتكا - المرحلة الثانية', o_zatca_s: 'توقيع كل فاتورة وإرسالها إلى منصة فاتورة',
  o_setup: 'الإعداد واستيراد البيانات', o_setup_s: 'نجهز منشأتك ونستورد أصنافك وعملاءك وأرصدتك الافتتاحية',
  sum_h: 'باقتك', sub: 'قبل الضريبة', vat15: 'ضريبة 15%', sum_once: 'لمرة واحدة شامل الضريبة', send: 'أرسل عبر واتساب', req: 'اطلب هذه الباقة',
  dm_h: 'احجز عرضًا تجريبيًا', dm_p: 'أخبرنا عن نشاطك، ونتصل بك لنجهز عرضًا تجريبيًا بأصنافك وأسعارك.', dm_plan: 'باقتك',
  f_name: 'اسمك', f_org: 'اسم المنشأة', f_city: 'المدينة', f_phone: 'الجوال (واتساب)', f_email: 'البريد الإلكتروني (اختياري)',
  f_type: 'نوع النشاط', f_notes: 'ملاحظات (اختياري)', f_send: 'أرسل الطلب', f_wa: 'أرسل عبر واتساب',
  q_h: 'الأسئلة', q_p: 'لديك سؤال آخر؟ راسلنا على واتساب ونريك النظام في مكالمة.',
  cta_h: 'شاهده بأصنافك وأسعارك', cta_p: 'نجهز عرضًا تجريبيًا لنوع نشاطك ونأخذك في جولة عليه.', demo_wa: 'احجز عرضًا عبر واتساب',
  foot_p: 'نظام أعمال للمنشآت في السعودية وحول العالم، بالعربية والإنجليزية.', cur: 'ريال',
  tr1: 'البيانات محفوظة في جدة', tr2: 'نسخة احتياطية كل ليلة', tr3: 'العربية والإنجليزية', tr4: 'الجوال والتابلت والكمبيوتر',
  st1: 'شهريًا، قبل الضريبة', st2: 'مستخدمين و5 جيجابايت ضمن الباقة', st3: 'نشاطًا جاهزًا للعمل اليوم', st4: 'فروع ومستودعات بلا حد',
  ft_prod: 'النظام', ft_data: 'بياناتك', ft_d1: 'محفوظة على خوادم في جدة بالمملكة العربية السعودية', ft_d2: 'نسخة احتياطية كل ليلة',
  ft_d3: 'قاعدة بيانات مستقلة لكل منشأة', ft_contact: 'تواصل معنا',
  n_apps: 'التطبيقات', a_h: 'تطبيقًا أساسيًا تعمل كنظام واحد',
  a_p: 'الأساسية فيها التطبيقات التي يحتاجها كل نشاط، والاحترافية والمميزة تضيفان المزيد كلما كبر نشاطك، وكلها تعمل على نفس العملاء والأصناف والحسابات.',
  a_lg: 'في كل الباقات. والبقية ضمن الاحترافية أو المميزة.',
  n_contact: 'تواصل معنا', e_link: 'أرسل استفسارًا', e_h: 'أرسل لنا سؤالك',
  e_p: 'أخبرنا بما تريد معرفته، واترك رقم جوالك وبريدك الإلكتروني ليتصل بك فريقنا أو يرد عليك عبر البريد الإلكتروني.',
  e_email: 'البريد الإلكتروني', e_org: 'اسم المنشأة (اختياري)', e_msg: 'سؤالك', e_send: 'أرسل الاستفسار', e_wa: 'اسأل عبر واتساب',
  bt_l: 'نوع الطلب', bt_co: 'شركة أو مؤسسة', bt_in: 'فرد',
  zn: 'نحتاج هذه البيانات لإصدار الفاتورة الإلكترونية للشركات حسب متطلبات هيئة الزكاة والضريبة والجمارك (زاتكا): الاسم كما في السجل التجاري، والرقم الضريبي، ورقم السجل التجاري، والعنوان الوطني.',
  f_coN: 'اسم المنشأة (كما في السجل التجاري)', f_email2: 'البريد الإلكتروني', f_vat: 'الرقم الضريبي', f_cr: 'رقم السجل التجاري',
  f_novat: 'غير مسجلة في ضريبة القيمة المضافة', f_addr: 'العنوان الوطني', f_bno: 'رقم المبنى', f_street: 'الشارع', f_district: 'الحي', f_zip: 'الرمز البريدي',
  from_s_x: 'تشمل 5 مستخدمين و5 جيجابايت', st1_x: 'شهريًا', sum_once_x: 'لمرة واحدة', t_std: 'القياسية', t_prem: 'المميزة', pb: 'كل شيء مشمول',
  k_h: 'مُعدّ لبلدك', k_p: 'نجهز erppluss للمنشآت في السعودية والخليج وحول العالم. اختر بلدك لترى الضريبة والإعداد الذي نجهزه لك، وتتحول الأسعار في هذه الصفحة إلى عملتك.', k_l: 'بلدك',
  w_h: 'المواقع والتجارة الإلكترونية والأتمتة، نبنيها لك',
  w_p: 'يبني فريقنا البرامج حول نشاطك ويربطها بنظامك: موقعك ومتجرك الإلكتروني والحسابات التي تبيع من خلالها، مع فوترة آلية وسير عمل يناسب طريقة عملك. وكلٌّ منها بعرض سعر بعد مراجعة احتياجك.',
  ft_k: 'الدول', ft_sv: 'المواقع والأتمتة',
  f_coN_x: 'اسم المنشأة (كما هو مسجل)', f_tax: 'الرقم الضريبي', f_reg: 'رقم التسجيل التجاري (اختياري)', f_notax: 'غير مسجلة ضريبيًا', f_caddr: 'عنوان المنشأة',
  f_line: 'العنوان', f_zipo: 'الرمز البريدي (اختياري)', f_ctry: 'الدولة',
  zn_x: 'نحتاج هذه البيانات لإصدار فواتيرك الضريبية: اسم المنشأة كما هو مسجل، والرقم الضريبي إن وجد، والعنوان.'
};
Object.assign(AR, {eb_apps: 'التطبيقات', eb_add: 'الإضافات', eb_feat: 'المزايا', eb_biz: 'أنواع الأنشطة', eb_ctry: 'الدول', eb_zatca: 'فوترة زاتكا',
  eb_price: 'الأسعار', eb_svc: 'الخدمات', eb_faq: 'الأسئلة', eb_contact: 'تواصل معنا', a_x: 'شاهد الإضافات والربط', ft_add: 'الإضافات والربط',
  t_basic: 'الأساسية', t_pro: 'الاحترافية', pb: 'كل التطبيقات الأساسية', s_qh: 'إضافات لعرض السعر',
  build_n: 'اختر ما تحتاجه أيضًا، ونرسل لك عرض سعر لها بعد مراجعة احتياجك.', z_fig_b: 'مشمولة', z_fig: 'في كل الباقات، بشهادتك الخاصة من زاتكا'});
const EN = {};
$$('[data-t]').forEach(e => { EN[e.dataset.t] ??= e.textContent; });
/* English text with prices or used outside Saudi Arabia (data-tx) */
Object.assign(EN, {from_p: `From {p:${C.basic.monthly}} a Month`, from_s_x: '5 users and 5 GB included', st1_x: 'A Month', sum_once_x: 'One-Time',
  p_p: 'Pick Basic, Pro or Premium and send us a request. Add-ons and services are quoted for your business. Prices in {cn}{tx}.',
  f_coN_x: 'Company Name (as Registered)', f_tax: 'Tax Number', f_reg: 'Registration Number (Optional)', f_notax: 'Not Registered for Tax',
  f_caddr: 'Company Address', f_line: 'Address', f_zipo: 'Postal Code (Optional)',
  zn_x: 'We need these details for your tax invoices: the company name as registered, the tax number if you have one, and the address.',
  t_hx: 'Invoice Issued', r_vat_x: 'Tax', pay_card: 'Card', e_amt_x: 'Total 1,437.50', e_ok_x: 'Sent to the Customer', c2_h_x: 'Tax Invoices',
  c2_p_x: 'Every invoice carries your tax number and a QR code, in Arabic and English, and the tax report for each period is ready to file.',
  s3_x: 'Social Insurance', c6_p_x: 'Attendance, leave, payroll with your salary rules, loans and end of service.',
  c1_p_x: 'Scan, sell and print an 80 mm receipt in seconds. Cash and cards, returns, and a shift close with a cash count. Basic includes one counter, Pro 2 and Premium 3.'});
/* Arabic for the texts above and the 22 Dec QA changes */
Object.assign(AR, {t_hx: 'صدرت الفاتورة', r_vat_x: 'الضريبة', pay_cash: 'نقدًا', pay_mada: 'مدى', pay_card: 'بطاقة', e_amt: 'ضريبة 15% · 1,437.50 ريال',
  e_amt_x: 'الإجمالي 1,437.50', e_ok_x: 'أُرسلت إلى العميل', c2_h_x: 'الفواتير الضريبية',
  c2_p_x: 'كل فاتورة تحمل رقمك الضريبي ورمز QR بالعربية والإنجليزية، وتقرير الضريبة لكل فترة جاهز للتقديم.',
  s3_x: 'التأمينات الاجتماعية', c6_p_x: 'الحضور والإجازات والرواتب بقواعد رواتبك والسلف ونهاية الخدمة.',
  c1_p: 'امسح وبِع واطبع إيصال 80 مم في ثوانٍ. نقدًا ومدى والبطاقات، المرتجعات، وإغلاق الوردية مع عدّ النقد. الأساسية تشمل نقطة بيع واحدة، والاحترافية نقطتين، والمميزة 3.',
  c1_p_x: 'امسح وبِع واطبع إيصال 80 مم في ثوانٍ. نقدًا وبالبطاقات، المرتجعات، وإغلاق الوردية مع عدّ النقد. الأساسية تشمل نقطة بيع واحدة، والاحترافية نقطتين، والمميزة 3.',
  p_p: 'اختر الأساسية أو الاحترافية أو المميزة وأرسل لنا طلبك. والإضافات والخدمات بعرض سعر حسب نشاطك. الأسعار {cn}{tx}.'});

/* ---------- content not in the price list ---------- */
/* plans (22 Dec 2026, owner: "only make basic, pro, premium plan and included services for erp ... for all other things
   don't show prices, we give them quotations"): SAR before VAT, yearly = 10 months. Add-ons and services are quoted. */
const TIERS = {
  b: {monthly: C.basic.monthly, users: 5, gb: 5, pos: 1, en: 'Basic', ar: 'الأساسية'},
  r: {monthly: 399, users: 10, gb: 15, pos: 2, en: 'Pro', ar: 'الاحترافية'},
  p: {monthly: 799, users: 15, gb: 25, pos: 3, en: 'Premium', ar: 'المميزة'}
};
const RANK = {b: 0, r: 1, p: 2};
const TIER_OF = {crm: 'r', sales: 'r', buying: 'r', stock: 'r', acct: 'r', assets: 'r', portal: 'r', hr: 'r', projects: 'r', support: 'r',
  mfg: 'p', subcon: 'p', quality: 'p', maint: 'p', packing: 'p', wms: 'p', assistant: 'p'};
/* services that come with a plan; on a smaller plan they can be asked for in the quotation */
const SVC_IN = {'sv-setup': 'r', 'sv-training': 'r', 'sv-support': 'p'};
const tier = () => $('#t-p').checked ? 'p' : $('#t-r').checked ? 'r' : 'b';
const tierInc = t => {
  const sa = K.id === 'SA', x = TIERS[t];
  const size = [`${x.users} users, ${x.gb} GB and ${x.pos === 1 ? 'one POS counter' : x.pos + ' POS counters'}`,
    `${x.users} ${x.users > 10 ? 'مستخدمًا' : 'مستخدمين'} و${x.gb} جيجابايت و${x.pos === 1 ? 'نقطة بيع واحدة' : x.pos === 2 ? 'نقطتا بيع' : x.pos + ' نقاط بيع'}`];
  const L = {
    b: [size, ['Invoicing, quotations and returns', 'الفواتير وعروض الأسعار والمرتجعات'],
      ['Point of sale with receipts and shift close', 'نقطة البيع مع الإيصالات وإغلاق الوردية'],
      ['Purchases, expenses and suppliers', 'المشتريات والمصروفات والموردون'],
      ['Inventory with barcodes, transfers and counts', 'المخزون مع الباركود والتحويلات والجرد'],
      ['Accounting, statements and the tax return', 'المحاسبة وكشوف الحساب والإقرار الضريبي'],
      sa && ['ZATCA Phase 2 e-invoicing', 'الفوترة الإلكترونية لزاتكا - المرحلة الثانية'],
      ['Live dashboard on your phone', 'لوحة مباشرة على جوالك'],
      ['Branches and warehouses with no limit', 'فروع ومستودعات بلا حد'],
      ['Excel import and a backup every night', 'الاستيراد من Excel ونسخة احتياطية كل ليلة']],
    r: [size, ['Everything in Basic', 'كل ما في الأساسية'],
      ['CRM, promotions, coupons and loyalty points', 'علاقات العملاء والعروض والكوبونات ونقاط الولاء'],
      ['Purchase orders, batches, serial numbers and landed costs', 'أوامر الشراء والدفعات والأرقام التسلسلية وتكاليف الشحن'],
      ['Budgets, bank reconciliation and fixed assets', 'الميزانيات والتسوية البنكية والأصول الثابتة'],
      sa ? ['HR and payroll with GOSI and the WPS file', 'الموارد البشرية والرواتب مع التأمينات وملف حماية الأجور'] : ['HR and payroll', 'الموارد البشرية والرواتب'],
      ['Projects, support desk and customer portal', 'المشاريع ومكتب الدعم وبوابة العملاء'],
      ['Setup, data import and staff training', 'الإعداد واستيراد البيانات وتدريب الموظفين']],
    p: [size, ['Everything in Pro', 'كل ما في الاحترافية'],
      ['Manufacturing, subcontracting, quality and maintenance', 'التصنيع والتصنيع لدى الغير والجودة والصيانة'],
      ['Packing App and warehouse management', 'تطبيق التغليف وإدارة المستودعات'],
      ['AI assistant', 'المساعد الذكي'],
      ['Setup, data import and staff training', 'الإعداد واستيراد البيانات وتدريب الموظفين'],
      ['Priority support: a reply within 2 working hours', 'دعم مميز: رد خلال ساعتين عمل']]
  };
  return L[t].filter(Boolean);
};
const FAQ = [
  ['Does it work with ZATCA Phase 2?', 'Yes. Every invoice is signed and sent to Fatoora by itself: tax invoices are cleared, simplified ones reported, and the QR code prints on every invoice and receipt. It is included in every plan.',
   'هل يعمل مع المرحلة الثانية من زاتكا؟', 'نعم. تُوقّع كل فاتورة وتُرسل إلى منصة فاتورة تلقائيًا: الفواتير الضريبية تُعتمد والمبسطة تُبلّغ، ويُطبع رمز QR على كل فاتورة وإيصال. وهي مشمولة في كل الباقات.', 'sa'],
  ['Can I use erppluss outside Saudi Arabia?', "Yes. Choose your country at the top of the page or under Set Up for Your Country. We set up your country's tax rates, the tax number on your invoices, your currency and your chart of accounts, and this page shows prices in your currency. ZATCA e-invoicing is for Saudi Arabia.",
   'هل يمكنني استخدام erppluss خارج السعودية؟', 'نعم. اختر بلدك من أعلى الصفحة أو من قسم «مُعدّ لبلدك». نجهز نسب الضريبة في بلدك والرقم الضريبي على فواتيرك وعملتك ودليل الحسابات، وتظهر الأسعار في هذه الصفحة بعملتك. الفوترة الإلكترونية لزاتكا خاصة بالسعودية.'],
  ['What is the difference between Basic, Pro and Premium?', 'Basic has the apps every business needs: invoicing, point of sale, purchasing, inventory, accounting and the tax return. Pro adds CRM, HR and payroll, projects, the support desk and the customer portal, with setup and staff training. Premium has every core app, including manufacturing, the Packing App, warehouse management and the AI assistant, with priority support.',
   'ما الفرق بين الأساسية والاحترافية والمميزة؟', 'الأساسية فيها التطبيقات التي يحتاجها كل نشاط: الفواتير ونقطة البيع والمشتريات والمخزون والمحاسبة والإقرار الضريبي. الاحترافية تضيف إدارة علاقات العملاء والموارد البشرية والرواتب والمشاريع ومكتب الدعم وبوابة العملاء، مع الإعداد وتدريب الموظفين. المميزة فيها كل التطبيقات الأساسية، ومنها التصنيع وتطبيق التغليف وإدارة المستودعات والمساعد الذكي، مع الدعم المميز.'],
  ['Why are add-ons and services not priced on this page?', 'Because they depend on your business: how many companies, counters and users you need, which stores and services you use, and what has to be connected. We look at your setup and send you a clear quotation.',
   'لماذا لا تظهر أسعار الإضافات والخدمات في هذه الصفحة؟', 'لأنها تعتمد على نشاطك: عدد المنشآت ونقاط البيع والمستخدمين، والمتاجر والخدمات التي تستخدمها، وما يحتاج إلى ربط. نراجع احتياجك ونرسل لك عرض سعر واضحًا.'],
  ['Is everything in Arabic?', 'Every screen, invoice, receipt and report works in Arabic and English. Each user chooses their own language, so the cashier and the accountant can each work in theirs.',
   'هل كل شيء بالعربية؟', 'كل شاشة وفاتورة وإيصال وتقرير يعمل بالعربية والإنجليزية. كل مستخدم يختار لغته، فيعمل الكاشير والمحاسب كلٌّ بلغته.'],
  ['Where is my data kept?', 'On servers in Jeddah, Saudi Arabia, with a backup every night. Each business has its own separate database.',
   'أين تُحفظ بياناتي؟', 'على خوادم في جدة بالمملكة العربية السعودية، مع نسخة احتياطية كل ليلة. ولكل منشأة قاعدة بيانات مستقلة.'],
  ['Can I use it on my phone?', 'Yes. It runs in the browser on phone, tablet and PC, and you can add it to your home screen like an app. The live sales screen is made for the phone.',
   'هل يمكنني استخدامه على الجوال؟', 'نعم. يعمل في المتصفح على الجوال والتابلت والكمبيوتر، ويمكنك إضافته إلى الشاشة الرئيسية مثل التطبيق. وشاشة المبيعات المباشرة مصممة للجوال.'],
  ['How many users, branches and warehouses?', 'Basic includes 5 users and 5 GB, Pro 10 users and 15 GB, and Premium 15 users and 25 GB. Branches and warehouses have no limit. If you need more users or space, we add them to your quotation.',
   'كم عدد المستخدمين والفروع والمستودعات؟', 'الأساسية تشمل 5 مستخدمين و5 جيجابايت، والاحترافية 10 مستخدمين و15 جيجابايت، والمميزة 15 مستخدمًا و25 جيجابايت. الفروع والمستودعات بلا حد. وإذا احتجت مستخدمين أو مساحة أكثر نضيفها إلى عرض السعر.'],
  ['Can you move my data from my current system?', 'Yes. You can import items, customers and suppliers from Excel yourself. Pro and Premium include the full setup and data import, opening balances included. On Basic, ask for it and we add it to your quotation.',
   'هل تنقلون بياناتي من نظامي الحالي؟', 'نعم. يمكنك استيراد الأصناف والعملاء والموردين من Excel بنفسك. والاحترافية والمميزة تشملان الإعداد الكامل واستيراد البيانات مع الأرصدة الافتتاحية. وفي الأساسية اطلبه ونضيفه إلى عرض السعر.'],
  ['Can I pay yearly?', 'Yes. A yearly plan costs the same as 10 months, so you get 2 months free.',
   'هل يمكنني الدفع سنويًا؟', 'نعم. الباقة السنوية بسعر 10 أشهر، أي شهران مجانًا.'],
  ['Can I add more later?', 'Yes. Move up to Pro or Premium at any time, and ask for any add-on when you need it.',
   'هل يمكنني إضافة المزيد لاحقًا؟', 'نعم. انتقل إلى الاحترافية أو المميزة في أي وقت، واطلب أي إضافة عندما تحتاجها.'],
  ['Do you build websites and online stores?', 'Yes. Our team builds websites and online stores and connects them to erppluss, so orders and enquiries arrive in your system by themselves. We also customise erppluss and connect it to the other software you use. Each one is quoted for your business.',
   'هل تبنون المواقع والمتاجر الإلكترونية؟', 'نعم. يبني فريقنا المواقع والمتاجر الإلكترونية ويربطها بنظام erppluss، فتصل الطلبات والاستفسارات إلى نظامك تلقائيًا. كما نخصص erppluss ونربطه بالبرامج الأخرى التي تستخدمها، وكلٌّ منها بعرض سعر حسب نشاطك.']
];
/* add-ons and connections (22 Dec 2026, owner: more companies and branches, National Address, Tabby, Tamara, Salla, Zid ...
   shown apart from the core apps, without prices: we quote them) */
/* add-on areas: id, add-ons, tab name, colour of the icons */
const XG = [
  ['co', ['company', 'branch', 'pos', 'users', 'storage', 'bio'], 'Company Setup', 'تجهيز المنشأة', 'c-sales'],
  ['pay', ['tabby', 'tamara', 'softpos', 'paylinks', 'stcpay'], 'Payments', 'المدفوعات', 'c-fin'],
  ['store', ['salla', 'zid', 'noon', 'trendyol', 'amazon'], 'Sales Channels', 'قنوات البيع', 'c-ecom'],
  ['ship', ['shipping', 'address', 'whatsapp', 'sms'], 'Delivery and Messages', 'التوصيل والرسائل', 'c-inv'],
  ['svc', ['sv-setup', 'sv-training', 'sv-support'], 'Setup and Support', 'الإعداد والدعم', 'c-prod']
];
const XI = {company: 'i-bldg', branch: 'i-bldg2', pos: 'i-pos', users: 'i-users', storage: 'i-db', bio: 'i-finger', tabby: 'i-card',
  tamara: 'i-wallet', softpos: 'i-device', paylinks: 'i-web', stcpay: 'i-qr', salla: 'i-store', zid: 'i-bag', noon: 'i-cart',
  trendyol: 'i-tag', amazon: 'i-box', shipping: 'i-truck', address: 'i-pin', whatsapp: 'i-wa', sms: 'i-send',
  'sv-setup': 'i-layers', 'sv-training': 'i-book', 'sv-support': 'i-head'};
/* short card texts (the longer ones stay in the plan builder) */
const XS = {
  company: ['Another company with its own tax number, in the same account.', 'منشأة أخرى برقمها الضريبي في نفس الحساب.'],
  branch: ['As many as you need, each with its own stock.', 'بالعدد الذي تحتاجه، ولكلٍّ منها مخزونه.'],
  pos: ['Another till with its own cashier and shift close.', 'صندوق إضافي بكاشير وإغلاق وردية مستقل.'],
  users: ['One more person who can sign in.', 'شخص إضافي يمكنه تسجيل الدخول.'],
  storage: ['More room for attachments and history.', 'مساحة أكبر للمرفقات والسجلات.'],
  bio: ['ZKTeco fingerprint check-ins land in attendance by themselves.', 'تسجيلات بصمة ZKTeco تصل إلى الحضور تلقائيًا.'],
  tabby: ['Split the bill into 4 payments. You are paid in full.', 'قسّم المبلغ على 4 دفعات، وتستلم المبلغ كاملًا.'],
  tamara: ['Pay later or in instalments, in the shop and online.', 'ادفع لاحقًا أو على أقساط، في المتجر وأونلاين.'],
  softpos: ['Take mada and card payments on an Android phone, no terminal.', 'استقبل مدى والبطاقات على جوال أندرويد بدون جهاز شبكة.'],
  paylinks: ['Send a payment link with the invoice on WhatsApp.', 'أرسل رابط دفع مع الفاتورة عبر واتساب.'],
  stcpay: ['Customers pay from their STC Pay wallet.', 'العميل يدفع من محفظة STC Pay.'],
  salla: ['Orders and stock from your Salla store flow into your books.', 'طلبات ومخزون متجرك في سلة تدخل حساباتك مباشرة.'],
  zid: ['Orders, stock and prices kept in step with your Zid store.', 'الطلبات والمخزون والأسعار متطابقة مع متجرك في زد.'],
  noon: ['Orders become invoices and returns come back by themselves.', 'الطلبات تتحول إلى فواتير، والمرتجعات تعود تلقائيًا.'],
  trendyol: ['Orders, stock and prices kept in step with your items.', 'الطلبات والمخزون والأسعار متطابقة مع أصنافك.'],
  amazon: ['Amazon orders and stock in your books, FBA stock kept apart.', 'طلبات ومخزون أمازون في حساباتك، ومخزون FBA منفصل.'],
  shipping: ['Courier and tracking number on every order, with the delivery status.', 'شركة الشحن ورقم التتبع لكل طلب، مع حالة التوصيل.'],
  address: ['Type the short address and the full National Address fills in.', 'اكتب العنوان المختصر فيُعبّأ العنوان الوطني كاملًا.'],
  whatsapp: ['Invoices, receipts and payment reminders sent on WhatsApp.', 'الفواتير والإيصالات وتذكيرات الدفع تُرسل عبر واتساب.'],
  sms: ['Payment reminders and one-time codes by SMS.', 'تذكيرات الدفع ورموز التحقق برسائل SMS.'],
  'sv-setup': ['We set up your company and import your items, customers and opening balances.', 'نجهز منشأتك ونستورد أصنافك وعملاءك وأرصدتك الافتتاحية.'],
  'sv-training': ['Online training for you and your staff.', 'تدريب عن بعد لك ولموظفيك.'],
  'sv-support': ['Phone and WhatsApp support with a reply within 2 working hours.', 'دعم عبر الهاتف وواتساب مع رد خلال ساعتين عمل.']
};
/* what each plan already includes */
const XQ = {pos: [1, 2, 3], users: [5, 10, 15], storage: ['5 GB', '15 GB', '25 GB']};
const BRANCH = {id: 'branch', inc: 1, en: 'Branches and warehouses', ar: 'الفروع والمستودعات',
  de: 'As many branches and warehouses as you need, each with its own stock, in every plan.',
  da: 'ما تحتاجه من الفروع والمستودعات، لكلٍّ منها مخزونه، في كل الباقات.'};
const BUILD = [
  [['company', 'pos', 'users', 'storage'], 'Companies, Counters and Users', 'المنشآت ونقاط البيع والمستخدمون'],
  [['tabby', 'tamara'], 'Payments', 'المدفوعات'],
  [['salla', 'zid', 'noon', 'trendyol', 'amazon'], 'Online Stores and Marketplaces', 'المتاجر الإلكترونية والأسواق'],
  [['shipping', 'whatsapp', 'address', 'bio'], 'Delivery, Messages and Devices', 'التوصيل والرسائل والأجهزة'],
  [['sv-setup', 'sv-training', 'sv-support'], 'Services', 'الخدمات']
];
/* descriptions outside Saudi Arabia */
const XDE = {hr: ['Attendance, leave, payroll, loans and end of service, with salary rules set up for your country.', 'الحضور والإجازات والرواتب والسلف ونهاية الخدمة، مع قواعد رواتب مُعدّة لبلدك.']};
const SHORT = {tabby: ['Tabby', 'تابي'], tamara: ['Tamara', 'تمارا'], salla: ['Salla', 'سلة'], zid: ['Zid', 'زد'], noon: ['noon', 'نون'], trendyol: ['Trendyol', 'ترينديول'], amazon: ['Amazon', 'أمازون']};
const joinL = (a, L) => a.length < 2 ? a.join('') : L === 'ar' ? `${a.slice(0, -1).join('، ')} و${a.at(-1)}` : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const connLine = () => { const c = Object.keys(SHORT).filter(avail); return c.length ? [`Connections to ${joinL(c.map(i => SHORT[i][0]), 'en')}`, `الربط مع ${joinL(c.map(i => SHORT[i][1]), 'ar')}`] : null; };
const A = Object.fromEntries(C.addons.map(a => [a.id, a]));
/* services in the quotation list: setup, training and priority support (ids sv-...) */
const SV = Object.fromEntries(C.services.map(s => ['sv-' + s.id, {...s, id: 'sv-' + s.id}]));
const item = id => A[id] || SV[id];

/* ---------- render ---------- */
const ok = '<svg aria-hidden="true"><use href="#i-ok"/></svg>';
const drawFaq = () => {
  const sa = K.id === 'SA', noZ = (t, z) => sa ? t : t.replace(z, '');
  $('#qs').innerHTML = FAQ.filter(f => !f[4] || sa).map(([q, p, qa, pa], i) => `<details${i ? '' : ' open'}><summary>${T(q, qa)}</summary>` +
    `${T(noZ(p, ' ZATCA e-invoicing is for Saudi Arabia.'), noZ(pa, ' الفوترة الإلكترونية لزاتكا خاصة بالسعودية.'), 'p')}</details>`).join('');
};

const ready = C.cats.filter(c => !c.soon);
$('#mq').innerHTML = [...ready, ...ready].map(c => T(tc(c.en), c.ar)).join('');
const half = [...ready.slice(Math.ceil(ready.length / 2)), ...ready.slice(0, Math.ceil(ready.length / 2))].reverse();
$('#mq2').innerHTML = [...half, ...half].map(c => T(tc(c.en), c.ar)).join('');

let fam = C.fam[0].id;
/* business-type texts follow the visitor's country: only the stores, marketplaces and payments offered there */
const catTx = c => {
  let e = c.de, a = c.da;
  if (c.id === 'ecommerce' || c.id === 'beauty') {
    const ids = (c.id === 'ecommerce' ? ['salla', 'zid', 'noon', 'trendyol', 'amazon'] : ['noon', 'trendyol', 'amazon']).filter(avail);
    const le = joinL(ids.map(i => SHORT[i][0]), 'en'), la = joinL(ids.map(i => SHORT[i][1]), 'ar');
    if (c.id === 'ecommerce') [e, a] = ids.length ? [`Orders from ${le} become invoices; stock stays in step; returns come back.`, `طلبات ${la} تتحول إلى فواتير؛ المخزون متطابق؛ والمرتجعات تعود.`]
      : ['Orders from your online store become invoices; stock stays in step; returns come back.', 'طلبات متجرك الإلكتروني تتحول إلى فواتير؛ المخزون متطابق؛ والمرتجعات تعود.'];
    else [e, a] = [e.replace('marketplace orders from noon, Trendyol and Amazon', ids.length ? `marketplace orders from ${le}` : 'online orders'),
      a.replace('وطلبات نون وترينديول وأمازون', ids.length ? `وطلبات ${la}` : 'والطلبات الإلكترونية')];
  }
  if (K.id !== 'SA') { e = e.replace('cash and Mada', 'cash and cards').replace(' (Rasd)', ''); a = a.replace('نقدًا ومدى', 'نقدًا وبالبطاقات').replace(' (رصد)', ''); }
  if (!avail('tabby')) { e = e.replace('Tabby and Tamara instalments', 'instalment sales'); a = a.replace('التقسيط عبر تابي وتمارا', 'البيع بالتقسيط'); }
  return [e, a];
};
const drawModels = () => {
  $('#fam').innerHTML = C.fam.map(f => `<button type="button" role="tab" data-f="${f.id}" aria-selected="${f.id === fam}">${T(tc(f.en), f.ar)}</button>`).join('');
  $('#models').innerHTML = C.cats.filter(c => c.f === fam).map((c, i) =>
    `<div class="m spot" style="animation-delay:${i * 45}ms"><b>${T(tc(c.en), c.ar)}${c.soon ? T('Coming Soon', 'قريبًا', 'span', 'soon') : ''}</b>${T(...catTx(c), 'p')}</div>`).join('');
  applyText($('#business'));
  tabInd();
};
/* sliding indicator under the selected business-type tab */
const tabs = $('#fam');
function tabInd() {
  [tabs, $('#xtabs')].forEach(t => {
    const b = t && t.querySelector('[aria-selected=true]');
    if (!b) return;
    t.style.setProperty('--tx', b.offsetLeft + 'px'); t.style.setProperty('--ty', b.offsetTop + 'px');
    t.style.setProperty('--tw', b.offsetWidth + 'px'); t.style.setProperty('--th', b.offsetHeight + 'px');
  });
}
tabs.addEventListener('click', e => {
  const b = e.target.closest('[data-f]');
  if (!b) return;
  const kb = e.detail === 0;
  fam = b.dataset.f; drawModels();
  const nb = tabs.querySelector('[aria-selected=true]');
  if (kb) nb.focus();
  nb.scrollIntoView({block: 'nearest', inline: 'nearest', behavior: RM ? 'auto' : 'smooth'});
});

let xg = 'all';
const xCard = (a, g) => {
  const s = XS[a.id] || [a.de, a.da], q = XQ[a.id];
  const foot = a.soon ? T('Coming Soon', 'قريبًا', 'span', 'soon')
    : a.inc ? `<span class="xs">${ok}${T('In Every Plan', 'في كل الباقات')}</span>`
    : `<button type="button" class="aadd xb" data-xadd="${a.id}"></button>`;
  return `<article class="xa spot${a.soon ? ' is-soon' : ''}" data-g="${g[0]}">` +
    `<div class="xt"><span class="ai ${g[4]}"><svg aria-hidden="true"><use href="#${XI[a.id] || 'i-gear'}"/></svg></span>${T(g[2], g[3], 'span', 'xk')}</div>` +
    `${T(tc(a.en), a.ar, 'h3')}${T(s[0], s[1], 'p')}` +
    (SVC_IN[a.id] ? `<p class="xi">${ok}${SVC_IN[a.id] === 'r' ? T('Included in Pro and Premium', 'مشمول في الاحترافية والمميزة') : T('Included in Premium', 'مشمول في المميزة')}</p>` : '') +
    (q ? `<div class="xq">${T('Included in Each Plan', 'المشمول في كل باقة', 'span', 'xqh')}<dl>` +
      [['Basic', 'الأساسية'], ['Pro', 'الاحترافية'], ['Premium', 'المميزة']].map((t, i) => `<div>${T(t[0], t[1], 'dt')}<dd>${q[i]}</dd></div>`).join('') + '</dl></div>' : '') +
    `<div class="xf">${foot}</div></article>`;
};
/* show the cards of the chosen area (all areas: everything ready first, Coming Soon last) */
const xFilter = anim => {
  let i = 0;
  $$('#ints .xa').forEach(c => {
    const on = xg === 'all' || c.dataset.g === xg;
    c.hidden = !on;
    if (on && anim && !RM) { c.classList.remove('xin'); void c.offsetWidth; c.style.animationDelay = `${Math.min(i++, 8) * 40}ms`; c.classList.add('xin'); }
  });
  $$('#xtabs [data-xg]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.xg === xg)));
  $('#ints').scrollLeft = 0;
  tabInd();
};
const drawInts = () => {
  const groups = XG.map(g => [g, g[1].map(id => id === 'branch' ? BRANCH : item(id)).filter(a => a && avail(a.id))]).filter(([, l]) => l.length);
  const cards = groups.flatMap(([g, l]) => l.map(a => [a, g]));
  if (!groups.some(([g]) => g[0] === xg)) xg = 'all';
  $('#xtabs').innerHTML = [['all', 'All', 'الكل', cards.length], ...groups.map(([g, l]) => [g[0], g[2], g[3], l.length])]
    .map(([id, en, ar, n]) => `<button type="button" role="tab" data-xg="${id}" aria-selected="${id === xg}">${T(en, ar)}<span class="n">${n}</span></button>`).join('');
  $('#ints').innerHTML = [...cards.filter(([x]) => !x.soon), ...cards.filter(([x]) => x.soon)].map(([x, g]) => xCard(x, g)).join('');
  $('#xmore').innerHTML = `<div class="xc rv"><span class="ai c-mfg"><svg aria-hidden="true"><use href="#i-gear"/></svg></span><div>${T('Need Something Else?', 'تحتاج شيئًا آخر؟', 'h3')}` +
    `${T('We customise erppluss to the way you work and connect it to the other software you use.', 'نخصص erppluss على طريقة عملك ونربطه بالبرامج الأخرى التي تستخدمها.', 'p')}</div>` +
    `<a class="btn gold" href="#services">${T('See Our Services', 'شاهد خدماتنا')}<svg class="fl" aria-hidden="true"><use href="#i-arr"/></svg></a></div>`;
  xFilter(false);
  syncAdd();
};
$('#xtabs').addEventListener('click', e => {
  const b = e.target.closest('[data-xg]');
  if (!b || b.dataset.xg === xg) return;
  xg = b.dataset.xg; xFilter(true);
});
/* "Add to Quote" ticks the add-on in the quotation list of the plan builder */
$('#ints').addEventListener('click', e => {
  const b = e.target.closest('[data-xadd]');
  if (!b) return;
  const box = $(`#a-${b.dataset.xadd}`);
  if (!box || box.disabled) return;
  box.checked = !box.checked;
  box.dispatchEvent(new Event('input', {bubbles: true})); box.dispatchEvent(new Event('change', {bubbles: true}));
});

$('#addons').innerHTML = BUILD.map(([ids, en, ar]) => `<div class="bg">${T(en, ar, 'h4')}<div class="opts">` + ids.filter(id => item(id) && !item(id).soon).map(id => {
  const a = item(id);
  return `<label class="opt"><input type="checkbox" id="a-${id}" data-id="${id}"><span>${T(tc(a.en), a.ar, 'b')}${T(a.de, a.da, 'small').replace('<small', `<small id="d-${id}"`)}</span>` +
    `<em>${a.qty ? `<input type="number" id="q-${id}" data-q="${id}" min="1" max="99" value="1" inputmode="numeric" aria-label="${esc(a.en)}: how many" disabled>` : ''}<span class="ap"></span></em></label>`;
}).join('') + '</div></div>').join('');

/* ---------- apps (22 Dec 2026, owner: show everything erppluss has, as an app grid): included apps = the Basic plan list
   above; every other app comes from the price list (A), so names, prices and "Coming Soon" stay in step with it ---------- */
const CATS = [['sales', 'Sales and Customers', 'المبيعات والعملاء'], ['fin', 'Finance and Tax', 'المالية والضرائب'],
  ['inv', 'Inventory and Purchasing', 'المخزون والمشتريات'], ['mfg', 'Manufacturing and Quality', 'التصنيع والجودة'],
  ['ppl', 'People and Services', 'الموظفون والخدمات'], ['prod', 'Productivity', 'الإنتاجية']];
const APP_DEF = [
  {id: 'inv', c: 'sales', i: 'i-doc', inc: 1, en: 'Invoicing', ar: 'الفوترة',
    de: 'Sales invoices, quotations and returns as tax invoices with a QR code.', da: 'فواتير المبيعات وعروض الأسعار والمرتجعات كفواتير ضريبية برمز QR.'},
  {id: 'pos', c: 'sales', i: 'i-pos', inc: 2, add: 'pos', en: 'Point of Sale', ar: 'نقاط البيع',
    de: 'Scan, sell and print the receipt. Cash, mada and cards, returns and a shift close with a cash count. Shop plans include one counter.',
    da: 'امسح وبِع واطبع الإيصال. نقدًا ومدى والبطاقات، والمرتجعات، وإغلاق الوردية مع جرد النقد. باقات المتاجر تشمل نقطة بيع واحدة.',
    xde: 'Scan, sell and print the receipt. Cash and cards, returns and a shift close with a cash count. Shop plans include one counter.',
    xda: 'امسح وبِع واطبع الإيصال. نقدًا وبالبطاقات، والمرتجعات، وإغلاق الوردية مع جرد النقد. باقات المتاجر تشمل نقطة بيع واحدة.'},
  {id: 'crm', c: 'sales', i: 'i-crm', s: ['CRM', 'علاقات العملاء']},
  {id: 'sales', c: 'sales', i: 'i-tag'},
  {id: 'portal', c: 'sales', i: 'i-portal'},
  {id: 'acc', c: 'fin', i: 'i-book', inc: 1, en: 'Accounting', ar: 'المحاسبة',
    de: 'Payments, journal entries, customer and supplier statements, profit and loss and the balance sheet.',
    da: 'المدفوعات والقيود اليومية وكشوف حساب العملاء والموردين وقائمة الدخل والميزانية العمومية.'},
  {id: 'vat', c: 'fin', i: 'i-pct', inc: 1, en: 'Tax Return', ar: 'الإقرار الضريبي',
    de: 'Tax on sales and purchases added up for each period, ready to file.', da: 'ضريبة المبيعات والمشتريات محسوبة لكل فترة وجاهزة للتقديم.'},
  {id: 'zatca', c: 'fin', i: 'i-qr', s: ['ZATCA E‑Invoicing', 'فوترة زاتكا']},
  {id: 'acct', c: 'fin', i: 'i-bank'},
  {id: 'assets', c: 'fin', i: 'i-bldg'},
  {id: 'stk', c: 'inv', i: 'i-box', inc: 1, en: 'Inventory', ar: 'المخزون',
    de: 'Items, barcodes, price lists, transfers and stock counts, with no limit on branches or warehouses.',
    da: 'الأصناف والباركود وقوائم الأسعار والتحويلات والجرد، بلا حد للفروع أو المستودعات.'},
  {id: 'pur', c: 'inv', i: 'i-cart', inc: 1, en: 'Purchases and Expenses', ar: 'المشتريات والمصروفات', s: ['Purchasing', 'المشتريات'],
    de: 'Supplier bills and expenses with their VAT, and what you owe each supplier.', da: 'فواتير الموردين والمصروفات مع ضريبتها، وما عليك لكل مورد.'},
  {id: 'stock', c: 'inv', i: 'i-layers'},
  {id: 'buying', c: 'inv', i: 'i-clip'},
  {id: 'packing', c: 'inv', i: 'i-scan'},
  {id: 'wms', c: 'inv', i: 'i-wh', s: ['Warehouse', 'المستودعات']},
  {id: 'mfg', c: 'mfg', i: 'i-factory'},
  {id: 'subcon', c: 'mfg', i: 'i-swap'},
  {id: 'quality', c: 'mfg', i: 'i-medal', s: ['Quality', 'الجودة']},
  {id: 'maint', c: 'mfg', i: 'i-wrench', s: ['Maintenance', 'الصيانة']},
  {id: 'hr', c: 'ppl', i: 'i-id'},
  {id: 'projects', c: 'ppl', i: 'i-kanban', s: ['Projects', 'المشاريع']},
  {id: 'support', c: 'ppl', i: 'i-head', s: ['Support Desk', 'مكتب الدعم']},
  {id: 'dash', c: 'prod', i: 'i-chart', inc: 1, en: 'Live Dashboard', ar: 'اللوحة المباشرة',
    de: "Today's sales, money in, who owes you and your top items, on your phone.", da: 'مبيعات اليوم والمقبوضات ومن عليه مبالغ وأكثر الأصناف مبيعًا، على جوالك.'},
  {id: 'assistant', c: 'prod', i: 'i-spark'}
];
const APPS = APP_DEF.map(d => {
  const p = A[d.add || d.id];
  if (!d.inc && !p) return null;
  return {...d, en: d.en || tc(p.en), ar: d.ar || p.ar, de: d.de || p.de, da: d.da || p.da, soon: !d.inc && !!p.soon,
    t: d.inc || d.id === 'zatca' ? 'b' : TIER_OF[d.id] || 'p'};
}).filter(Boolean);
const appIco = p => `<span class="ai c-${p.c}"><svg aria-hidden="true"><use href="#${p.i}"/></svg>` +
  (p.t === 'b' ? '<b class="ainc" aria-hidden="true"><svg><use href="#i-ok"/></svg></b>' : '') + '</span>';
const appTag = p => p.soon ? T('Coming Soon', 'قريبًا', 'span', 'soon')
  : p.t === 'b' ? T('In Every Plan', 'في كل الباقات', 'span', 'atag inc')
  : p.t === 'r' ? T('Pro and Premium', 'الاحترافية والمميزة', 'span', 'atag') : T('Premium', 'المميزة', 'span', 'atag');
/* the apps offered in the visitor's country */
const drawApps = () => {
  const out = K.id !== 'SA', shown = APPS.filter(p => avail(p.add || p.id)), live = shown.filter(p => !p.soon);
  const dsc = p => out && p.xde ? [p.xde, p.xda] : out && XDE[p.id] ? XDE[p.id] : [p.de, p.da];
  $('#a-n').textContent = live.length;
  $('#agrid').innerHTML = live.map(p => `<a class="at" href="#app-${p.id}" data-app="${p.id}">${appIco(p)}` +
    `${T(p.s ? p.s[0] : p.en, p.s ? p.s[1] : p.ar, 'span', 'an')}${p.t === 'b' ? T(', in every plan', '، في كل الباقات', 'span', 'vh') : ''}</a>`).join('');
  $('#a-all').innerHTML = CATS.map(([c, en, ar]) => { const ps = shown.filter(p => p.c === c); return !ps.length ? '' : `<div class="acat"><h3><i class="c-${c}" aria-hidden="true"></i>${T(en, ar)}</h3><div class="acards">` +
    ps.map(p => `<article class="ac" id="app-${p.id}">${appIco(p)}<div class="ah">${T(p.en, p.ar, 'h4')}${appTag(p)}</div>` +
      `${T(...dsc(p), 'p')}${p.t !== 'b' && !p.soon ? `<button type="button" class="aadd" data-tier="${p.t}"></button>` : ''}</article>`).join('') + '</div></div>'; }).join('') +
    `<a class="acon" href="#connect">${T('More companies, branches and users, payments, online stores, shipping and messages are add-ons.', 'المنشآت والفروع والمستخدمون الإضافيون والمدفوعات والمتاجر الإلكترونية والشحن والرسائل تأتي كإضافات.')}` +
    `<b>${T('See Add-Ons', 'شاهد الإضافات')}<svg class="fl" aria-hidden="true"><use href="#i-arr"/></svg></b></a>`;
};
const syncAdd = () => $$('.aadd').forEach(b => {
  const t = b.dataset.tier, box = t ? null : $(`#a-${b.dataset.xadd}`);
  if (!t && !box) return;
  const on = t ? RANK[tier()] >= RANK[t] : box.checked;
  if (!t) b.disabled = box.disabled;
  b.classList.toggle('on', on);
  if (!t) { b.setAttribute('aria-pressed', String(on)); b.closest('.xa')?.classList.toggle('on', on); }
  b.innerHTML = on ? `<svg aria-hidden="true"><use href="#i-ok"/></svg>${esc(w(t || box.disabled ? 'a_in' : 'x_in'))}` : esc(w(t ? (t === 'p' ? 'a_getp' : 'a_getr') : 'x_add'));
});
const aMore = $('#a-more');
const showAll = open => { $('#a-all').hidden = !open; aMore.setAttribute('aria-expanded', String(open)); aMore.querySelector('span').textContent = w(open ? 'a_less' : 'a_more'); };
const appsLang = () => { showAll(!$('#a-all').hidden); syncAdd(); };
aMore.addEventListener('click', () => showAll($('#a-all').hidden));
$('#agrid').addEventListener('click', e => {
  const t = e.target.closest('[data-app]');
  if (!t) return;
  e.preventDefault();
  showAll(true);
  const card = $(`#app-${t.dataset.app}`);
  card.scrollIntoView({block: 'center', behavior: RM ? 'auto' : 'smooth'});
  card.classList.remove('hl'); void card.offsetWidth; card.classList.add('hl');
});
$('#a-all').addEventListener('click', e => {
  const b = e.target.closest('[data-tier]');
  if (!b) return;
  if (RANK[tier()] < RANK[b.dataset.tier]) { const r = $(b.dataset.tier === 'p' ? '#t-p' : '#t-r'); r.checked = true; r.dispatchEvent(new Event('change', {bubbles: true})); }
  syncAdd();
  const pc = $(`#pcards [data-pc="${b.dataset.tier}"]`);
  pc.scrollIntoView({block: 'center', behavior: RM ? 'auto' : 'smooth'});
  pc.classList.remove('hl'); void pc.offsetWidth; pc.classList.add('hl');
});

/* ---------- websites, online stores and automations we build (22 Dec 2026): common service names, no prices on the
   page; each one is quoted after we look at the customer's setup ---------- */
const SITES = [
  {id: 'web', i: 'i-web', c: 'c-sales', en: 'Website Design', ar: 'تصميم المواقع',
    de: 'A fast, modern website for your business in Arabic and English, on your own domain. Enquiries and orders from it go straight into erppluss.',
    da: 'موقع حديث وسريع لنشاطك بالعربية والإنجليزية على نطاقك الخاص، وتصل الاستفسارات والطلبات منه مباشرة إلى erppluss.'},
  {id: 'store', i: 'i-store', c: 'c-ecom', en: 'E-Commerce Store', ar: 'المتجر الإلكتروني',
    de: 'Your online store set up with products, payments and delivery, and connected to erppluss, so every order becomes an invoice and stock stays in step.',
    da: 'نجهز متجرك الإلكتروني بالمنتجات والدفع والتوصيل ونربطه بنظام erppluss، فتتحول كل طلبية إلى فاتورة ويبقى المخزون متطابقًا.'},
  {id: 'acc', i: 'i-card', c: 'c-fin', en: 'Seller and Payment Accounts', ar: 'حسابات البيع والدفع',
    de: 'We open your seller accounts on online marketplaces and apply for payment and instalment accounts, then connect them. Accounts you already have are connected for you.',
    da: 'نفتح حساباتك كبائع في الأسواق الإلكترونية ونقدّم على حسابات الدفع والتقسيط، ثم نربطها. والحسابات الموجودة لديك نربطها لك.'},
  {id: 'upload', i: 'i-tag', c: 'c-prod', en: 'Product Listing', ar: 'إدراج المنتجات',
    de: 'Product titles and descriptions in Arabic and English, clear photos, categories and prices, listed on your store and marketplaces.',
    da: 'عناوين وأوصاف المنتجات بالعربية والإنجليزية، وصور واضحة، والتصنيفات والأسعار، مُدرجة في متجرك والأسواق الإلكترونية.'},
  {id: 'custom', i: 'i-gear', c: 'c-inv', en: 'Customisation and Integrations', ar: 'التخصيص والربط',
    de: 'Your own screens, fields, reports and print formats, and erppluss connected to the other software you use.',
    da: 'شاشات وحقول وتقارير ونماذج طباعة خاصة بك، وربط erppluss بالبرامج الأخرى التي تستخدمها.'},
  {id: 'auto', i: 'i-flow', c: 'c-mfg', en: 'Automation and Workflows', ar: 'الأتمتة وسير العمل',
    de: 'Automatic billing, approvals, payment reminders, WhatsApp messages, daily reports and workflows set up for the way your business works.',
    da: 'فوترة آلية وموافقات وتذكيرات دفع ورسائل واتساب وتقارير يومية وسير عمل نجهزه حسب طريقة عمل نشاطك.'}
];
const drawSites = () => {
  $('#sites').innerHTML = SITES.map(s => `<article class="site spot rv"><span class="ai ${s.c}"><svg aria-hidden="true"><use href="#${s.i}"/></svg></span>` +
    `${T(s.en, s.ar, 'h3')}${T(s.de, s.da, 'p')}<button type="button" class="sbtn" data-s="${s.id}">${T('Ask for a Quote', 'اطلب عرض سعر')}</button></article>`).join('');
};
/* "Ask for a Quote" fills the enquiry with the service and goes to it */
$('#sites').addEventListener('click', e => {
  const b = e.target.closest('[data-s]');
  if (!b) return;
  const s = SITES.find(x => x.id === b.dataset.s), m = $('#e-msg');
  m.value = w('svc_msg').replace('{s}', lang === 'ar' ? s.ar : s.en);
  m.dispatchEvent(new Event('input', {bubbles: true}));
  $('#contact').scrollIntoView({behavior: RM ? 'auto' : 'smooth'});
  setTimeout(() => $(ev('name') ? '#e-msg' : '#e-name').focus({preventScroll: true}), RM ? 0 : 600);
});

/* ---------- the country card, the header chip and what changes with the country ---------- */
const kRows = () => {
  const r = [], sa = K.id === 'SA';
  if (K.id === 'XX') r.push(['Tax', 'الضريبة', "Your country's tax rates", 'نسب الضريبة في بلدك']);
  else if (!K.tax) r.push(['Tax', 'الضريبة', 'No VAT yet', 'لا توجد ضريبة قيمة مضافة حتى الآن']);
  else r.push(['Tax', 'الضريبة', K.rate ? `${K.tax[0]} ${K.rate}%` : K.tax[0], K.rate ? `${K.tax[1]} ${K.rate}%` : K.tax[1]]);
  if (K.more) r.push(['Other Rates', 'نسب أخرى', ...K.more]);
  if (K.tid) r.push(['Tax Number on Invoices', 'الرقم الضريبي على الفواتير', ...K.tid]);
  r.push(['Currency', 'العملة', ...(K.lc || ['Your currency', 'عملتك'])]);
  r.push(['Prices on This Page', 'الأسعار في هذه الصفحة', CC.ne, CC.na]);
  if (sa) r.push(['E-Invoicing', 'الفوترة الإلكترونية', 'ZATCA Phase 2, built in', 'زاتكا - المرحلة الثانية، مدمجة']);
  return r;
};
const kSetup = () => {
  const sa = K.id === 'SA', xx = K.id === 'XX', us = K.id === 'US', s = [];
  if (xx) s.push(["Your country's tax rates on sales and purchases", 'نسب الضريبة في بلدك على المبيعات والمشتريات']);
  else if (us) s.push(['Sales tax rates for the states and cities you sell in', 'نسب ضريبة المبيعات للولايات والمدن التي تبيع فيها']);
  else if (!K.tax) s.push(['A chart of accounts ready to add VAT when it starts', 'دليل حسابات جاهز لإضافة ضريبة القيمة المضافة عند تطبيقها']);
  else s.push([`${K.tax[0]} ${K.rate}% on sales and purchases, with the tax accounts in your chart of accounts`, `${K.tax[1]} ${K.rate}% على المبيعات والمشتريات، مع حسابات الضريبة في دليل حساباتك`]);
  if (sa) s.push(['ZATCA Phase 2: every invoice signed, then cleared or reported, with the QR code', 'زاتكا - المرحلة الثانية: كل فاتورة تُوقّع ثم تُعتمد أو تُبلّغ، مع رمز QR']);
  if (xx) s.push(['Tax invoices with your tax number', 'فواتير ضريبية برقمك الضريبي']);
  else if (us) s.push(['Invoices and receipts with the sales tax shown', 'فواتير وإيصالات تظهر فيها ضريبة المبيعات']);
  else if (!K.tax) s.push(['Invoices in Arabic and English with your commercial registration number', 'فواتير بالعربية والإنجليزية برقم سجلك التجاري']);
  else if (K.a) s.push([`Tax invoices in Arabic and English with your ${K.tid[0]}`, `فواتير ضريبية بالعربية والإنجليزية تحمل ${K.tid[1]}`]);
  else s.push([`Tax invoices with your ${K.tid[0]}`, `فواتير ضريبية تحمل ${K.tid[1]}`]);
  if (sa) s.push(['VAT return figures for each period, ready to file', 'أرقام الإقرار الضريبي لكل فترة، جاهزة للتقديم']);
  else if (K.tax || xx) s.push([`${xx ? 'A tax' : K.tax[0]} report for each filing period`, `تقرير ${xx ? 'ضريبي' : K.tax[1]} لكل فترة إقرار`]);
  s.push(xx ? ['Your own currency, with other currencies for imports', 'عملتك، مع عملات أخرى للاستيراد'] : [`${K.lc[0]} as your main currency, with other currencies for imports`, `${K.lc[1]} عملةً رئيسية، مع عملات أخرى للاستيراد`]);
  if (xx) s.push(['Tell us your country and we confirm the setup on a call', 'أخبرنا ببلدك ونؤكد لك الإعداد في مكالمة']);
  return s;
};
/* country extras that come with Pro/Premium or as quoted add-ons */
const kExtra = () => {
  const sa = K.id === 'SA', s = [];
  s.push(sa ? ['Payroll with GOSI and the WPS bank file, with Pro and Premium', 'الرواتب مع التأمينات الاجتماعية وملف حماية الأجور، في الباقتين الاحترافية والمميزة'] : ['Payroll with your salary rules and end of service, with Pro and Premium', 'الرواتب بقواعد رواتبك ونهاية الخدمة، في الباقتين الاحترافية والمميزة']);
  if (sa) s.push(['National Address lookup from the short address', 'البحث في العنوان الوطني بالعنوان المختصر']);
  const c = connLine();
  if (c) s.push(c);
  return s;
};
const drawCountry = () => {
  const sa = K.id === 'SA', L = lang === 'ar' ? 1 : 0;
  const opts = KS.map(c => `<option value="${c.id}"${c.id === K.id ? ' selected' : ''}>${esc(c[lang])}</option>`).join('');
  $('#ctry').innerHTML = opts; $('#k-sel').innerHTML = opts;
  $('#ctry').value = $('#k-sel').value = K.id;
  $('#ctry-k').textContent = K.s[L];
  $('#ctry').setAttribute('aria-label', `${w('ctry_l')}: ${K[lang]}`);
  $('#k-card').innerHTML = `${T(K.en, K.ar, 'h3')}<dl class="kf">${kRows().map(r => `<div>${T(r[0], r[1], 'dt')}${T(r[2], r[3], 'dd')}</div>`).join('')}</dl>` +
    `${T('We Set Up for You', 'نجهز لك', 'h4')}<ul class="ks">${kSetup().map(([e, a]) => `<li>${ok}${T(e, a)}</li>`).join('')}</ul>` +
    `${T('Also Available', 'متاح أيضًا', 'h4', 'kxh')}<ul class="ks kx">${kExtra().map(([e, a]) => `<li><svg aria-hidden="true"><use href="#i-plus"/></svg>${T(e, a)}</li>`).join('')}</ul>`;
  $('#zatca').hidden = !sa;
  $$('a[href="#zatca"]').forEach(a => { a.hidden = !sa; });
  if (!sa) {
    const tx = K.tax ? ` · ${K.tax[L]}${K.rate ? ` ${K.rate}%` : ''}` : '';
    $('.pill span').textContent = K.id === 'XX' ? (L ? 'مُعدّ لضريبة بلدك' : "Set Up for Your Country's Tax") : (L ? `مُعدّ لبلدك: ${K.s[1]}${tx}` : `Set Up for ${K.s[0]}${tx}`);
  }
  $$('.cc').forEach(e => { e.textContent = CC[lang]; });
  const st = $('#st-price'), sp = conv(C.basic.monthly);
  st.dataset.n = sp; st.textContent = nf(sp);
  ['#dm-vat', '#dm-cr', '#dm-zip'].forEach(id => { $(id).inputMode = sa ? 'numeric' : 'text'; });
};

/* ---------- mock-up: live sales ---------- */
const NAMES = [['Cash customer', 'عميل نقدي', 0], ['Al Noor Cafe', 'مقهى النور', 1], ['Cash customer', 'عميل نقدي', 0], ['Riyadh Grocers', 'بقالات الرياض', 1],
  ['Cash customer', 'عميل نقدي', 0], ['Bayt Al Qahwa', 'بيت القهوة', 1], ['Cash customer', 'عميل نقدي', 0], ['Al Safa Clinic', 'عيادة الصفا', 1]];
let seq = 1838, sales = 12480.5, money = 11920, invs = 86, ni = 0;
const amt = () => Math.round((12 + Math.random() * (Math.random() < .2 ? 900 : 160)) * 4) / 4;
const clock = d => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const row = (n, a, b2b) => `<li><b>${T(n[0], n[1])}</b><strong>${nf(a, 2)}</strong><small>INV-2026-0${seq}<em>${K.id !== 'SA' ? T('Issued', 'صادرة') : T(b2b ? 'Cleared' : 'Reported', b2b ? 'معتمدة' : 'مُبلّغة')}</em></small></li>`;
const ol = $('#inv');
ol.innerHTML = [0, 1, 2, 3, 4].map(() => { const n = NAMES[ni++ % NAMES.length]; seq++; return row(n, amt(), n[2]); }).reverse().join('');
const HOURS = [8, 14, 22, 31, 45, 58, 40, 36, 52, 70, 64, 28, 10, 4];
const NOW = 9;
$('#bars').innerHTML = HOURS.map((h, i) => `<i style="--h:${h}%"${i === NOW ? ' class="now"' : ''}></i>`).join('');
$('#m-time').textContent = clock(new Date());
const toast = $('#toast');
const tick = () => {
  const n = NAMES[ni++ % NAMES.length], a = amt(); seq++;
  ol.insertAdjacentHTML('afterbegin', row(n, a, n[2])); applyText(ol.firstElementChild);
  while (ol.children.length > 6) ol.lastElementChild.remove();
  sales += a; invs++; money += a * (n[2] ? 0 : 1);
  $('#k-sales').textContent = nf(sales, 2); $('#k-inv').textContent = invs; $('#k-in').textContent = nf(money, 2);
  const bar = $('#bars .now'); HOURS[NOW] = Math.min(98, HOURS[NOW] + 2); bar.style.setProperty('--h', HOURS[NOW] + '%');
  $('#m-time').textContent = clock(new Date());
  $('#t-ref').textContent = `INV-2026-0${seq}`;
  toast.querySelector('b').textContent = w(K.id !== 'SA' ? 't_hx' : n[2] ? 't_h2' : 't_h');
  toast.classList.add('on'); setTimeout(() => toast.classList.remove('on'), 2200);
};
if (!RM) setInterval(tick, 3600); else toast.classList.add('on');

/* pseudo QR pattern (decorative) */
const qr = svg => {
  let s = 7, d = '';
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const fin = (x, y) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (!inF && r() > .52) d += `M${x} ${y}h1v1h-1z`;
  }
  svg.innerHTML = `<path fill="currentColor" fill-rule="evenodd" d="${fin(0, 0)}${fin(14, 0)}${fin(0, 14)}${d}"/>`;
};
qr($('#qr')); qr($('#qr2'));

/* sparkline */
const sp = $('#spark');
const SP = [4, 6, 5, 9, 12, 10, 15, 18, 16, 22, 27, 24, 30, 35, 33, 41, 46, 44, 52, 58, 55, 63, 70, 76];
const pts = SP.map((v, i) => [i / (SP.length - 1) * 300, 78 - v]);
const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1]).join('');
sp.innerHTML = `<defs><linearGradient id="spg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E3B35C" stop-opacity=".45"/><stop offset="1" stop-color="#E3B35C" stop-opacity="0"/></linearGradient></defs>` +
  `<path d="${line}L300 80L0 80Z" fill="url(#spg)"/><path d="${line}" fill="none" stroke="#C98F2A" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;

/* ZATCA steps */
const steps = $$('#flow li'); let si = 0;
const flow = $('#flow');
const step = () => {
  steps.forEach((li, i) => { li.classList.toggle('on', i === si); li.classList.toggle('done', i < si); });
  flow.style.setProperty('--p', Math.min(1, si / (steps.length - 1)));
  si = (si + 1) % (steps.length + 1);
};
step(); if (!RM) setInterval(step, 1500);

/* ---------- plan builder ---------- */
let plan = null, planWa = '';
const yearly = () => $('#b-y').checked;
/* the country name for the request (Other Country: what the visitor typed in the form) */
const cName = L => K.id === 'XX' ? ($('#dm-ctry').value.trim() || K[L]) : K[L];
/* Premium ticks (and locks) every add-on it includes; going back to Standard gives back the visitor's own choice */
const lockTo = (cb, on) => {
  if (on && !cb.disabled) { cb.dataset.u = cb.checked ? '1' : ''; cb.checked = true; cb.disabled = true; }
  else if (!on && cb.disabled) { cb.disabled = false; cb.checked = cb.dataset.u === '1'; }
};
const syncBuild = () => {
  const t = tier();
  $$('#addons .opt').forEach(o => {
    const cb = o.querySelector('input[type=checkbox]'), id = cb.dataset.id, inc = !!SVC_IN[id] && RANK[t] >= RANK[SVC_IN[id]];
    o.hidden = !avail(id);
    lockTo(cb, inc);
    if (o.hidden && !inc) cb.checked = false;
    o.classList.toggle('inc', inc);
    o.querySelector('.ap').textContent = inc ? w('incd') : '';
  });
  $$('#addons .bg').forEach(g => { g.hidden = !g.querySelector('.opt:not([hidden])'); });
};
const calc = () => {
  const y = yearly(), k = y ? C.yearly : 1, t = tier(), x = TIERS[t], sa = K.id === 'SA', cur = v => `${nf(v, 2)} ${CC[lang]}`;
  const sub = conv(x.monthly) * k, lines = [{en: `${x.en} Plan`, ar: `الباقة ${x.ar}`, p: sub}], quote = [];
  $$('#addons input[type=checkbox]').forEach(cb => {
    const a = item(cb.dataset.id), q = $(`#q-${cb.dataset.id}`), off = cb.closest('.opt').hidden, inc = cb.disabled;
    if (q) q.disabled = !cb.checked || inc || off;
    if (!cb.checked || off) return;
    const n = q ? Math.max(1, Math.min(99, parseInt(q.value, 10) || 1)) : 1;
    (inc ? lines : quote).push({en: tc(a.en) + (n > 1 ? ` × ${n}` : ''), ar: a.ar + (n > 1 ? ` × ${n}` : ''), p: null});
  });
  const vat = sa ? sub * C.vat / 100 : 0;
  plan = {y, t, sa, lines, quote, sub, vat};
  planWa = [w('wa_plan'), `${w('d_country')}: ${cName(lang)}`, ...planRows(lang).map(([a, b]) => `${a}: ${b}`)].join('\n');
  drawPlans(); drawQuote();
};
/* the three plan cards */
const PT = {
  b: () => K.id === 'SA' ? ['Everything to sell, buy, keep stock and file your VAT, with ZATCA built in.', 'كل ما تحتاجه للبيع والشراء والمخزون والإقرار الضريبي، مع زاتكا.']
    : ['Everything to sell, buy, keep stock and do your accounts.', 'كل ما تحتاجه للبيع والشراء والمخزون والحسابات.'],
  r: () => ['For growing companies with a team, customers and projects to manage.', 'للشركات النامية التي لديها فريق وعملاء ومشاريع تديرها.'],
  p: () => ['Every core app, for manufacturing, online orders and warehouses.', 'كل التطبيقات الأساسية، للتصنيع والطلبات الإلكترونية والمستودعات.']
};
const drawPlans = () => {
  const y = yearly(), k = y ? C.yearly : 1, sa = K.id === 'SA';
  $('#pcards').innerHTML = ['b', 'r', 'p'].map(t => {
    const x = TIERS[t], v = conv(x.monthly) * k;
    const badge = t === 'r' ? T('Recommended', 'موصى بها', 'span', 'pbadge') : t === 'p' ? T('All Core Apps', 'كل التطبيقات الأساسية', 'span', 'pbadge') : '';
    const note = sa ? T(`${nf(v * 1.15, 2)} SAR ${y ? 'a year' : 'a month'} with 15% VAT`, `${nf(v * 1.15, 2)} ريال ${y ? 'سنويًا' : 'شهريًا'} شاملة ضريبة 15%`)
      : y ? T(`${nf(conv(x.monthly) * 12)} ${CC.en} if paid monthly`, `${nf(conv(x.monthly) * 12)} ${CC.ar} عند الدفع الشهري`) : T('Before any local tax', 'قبل أي ضرائب محلية');
    return `<article class="pc pc-${t}" data-pc="${t}"><div class="pch">${T(x.en, x.ar, 'h3')}${badge}</div>${T(...PT[t](), 'p', 'pct')}` +
      `<p class="pcp"><b>${nf(v)}</b><span>${T(CC.en, CC.ar, 'u')} ${T(y ? 'a year' : 'a month', y ? 'سنويًا' : 'شهريًا')}</span></p><p class="pcv">${note}</p>` +
      `<button type="button" class="btn ${t === 'r' ? 'gold' : 'dark'} wide" data-pick="${t}"><svg aria-hidden="true"><use href="#i-send"/></svg>${T('Request ' + x.en, 'اطلب ' + x.ar)}</button>` +
      `<ul class="inc">${tierInc(t).map(([e, a]) => `<li>${ok}${T(e, a)}</li>`).join('')}</ul></article>`;
  }).join('');
  applyText($('#pcards'));
};
/* the add-ons picked in Add-Ons and Connections: listed under the plans, with how many and a remove button */
const drawQuote = () => {
  const on = $$('#addons input[type=checkbox]').filter(cb => cb.checked && !cb.disabled && !cb.closest('.opt').hidden);
  const li = on.map(cb => {
    const id = cb.dataset.id, a = item(id), q = $(`#q-${id}`), n = q ? Math.max(1, Math.min(99, parseInt(q.value, 10) || 1)) : 0;
    return `<li>${T(tc(a.en), a.ar, 'b')}` + (q ? `<span class="qn"><button type="button" data-qd="${id}" data-d="-1" aria-label="${esc(w('q_less'))}">−</button><output>${n}</output>` +
      `<button type="button" data-qd="${id}" data-d="1" aria-label="${esc(w('q_more'))}">+</button></span>` : '') +
      `<button type="button" class="qx" data-qx="${id}" aria-label="${esc(w('q_rm'))}"><svg aria-hidden="true"><use href="#i-x"/></svg></button></li>`;
  });
  $('#qbar').innerHTML = `<div class="qh"><span class="ai c-prod"><svg aria-hidden="true"><use href="#i-clip"/></svg></span><div>` +
    `${T('Add-Ons for Your Quotation', 'إضافات لعرض السعر', 'h3')}` +
    (li.length ? T('They go with your request. We look at your setup and send you a price for them.', 'تُرسل مع طلبك، ونرسل لك سعرها بعد مراجعة احتياجك.', 'p')
      : T('Need more users, another company, a store connection or setup help? Pick them under Add-Ons and Connections and they are added to your request.',
        'تحتاج مستخدمين أكثر أو منشأة أخرى أو ربط متجر أو مساعدة في الإعداد؟ اخترها من قسم الإضافات والربط وتُضاف إلى طلبك.', 'p')) + '</div></div>' +
    (li.length ? `<ul class="qchips">${li.join('')}</ul>` : '') +
    `<a class="btn ghost sm" href="#connect">${li.length ? T('Add More', 'أضف المزيد') : T('Choose Add-Ons', 'اختر الإضافات')}<svg class="dn" aria-hidden="true"><use href="#i-arr"/></svg></a>`;
  applyText($('#qbar'));
};
$('#pcards').addEventListener('click', e => {
  const b = e.target.closest('[data-pick]');
  if (!b) return;
  const r = $(`#t-${b.dataset.pick}`);
  if (!r.checked) { r.checked = true; r.dispatchEvent(new Event('change', {bubbles: true})); }
  openDemo(true);
});
$('#qbar').addEventListener('click', e => {
  const x = e.target.closest('[data-qx]'), d = e.target.closest('[data-qd]');
  if (x) { const cb = $(`#a-${x.dataset.qx}`); cb.checked = false; cb.dispatchEvent(new Event('change', {bubbles: true})); }
  else if (d) {
    const q = $(`#q-${d.dataset.qd}`);
    q.value = Math.max(1, Math.min(99, (parseInt(q.value, 10) || 1) + +d.dataset.d));
    q.dispatchEvent(new Event('input', {bubbles: true}));
  }
});
$('.pg').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.q) { const cb = $(`#a-${t.dataset.q}`); if (!cb.checked && !cb.disabled) cb.checked = true; }
  calc();
});
$('.pg').addEventListener('change', e => {
  if (e.target.name === 'tier') { syncBuild(); applyText($('.pg')); }
  calc(); syncAdd();
});

/* ---------- Book a Demo (21 Dec 2026) and Request This Plan (22 Dec 2026, owner: a quotation request as Company - every
   detail a ZATCA tax invoice needs, all required - or as Individual - name and mobile only) are saved in the erppluss CRM
   as Lead + Opportunity; the enquiry form (#contact) as a Lead. Only when the visitor taps Send; WhatsApp stays as the
   second way. erppluss checks the same rules. ---------- */
const API = 'https://erppluss.com/api/method/erppluss_demo_request';
const store = {get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }};
/* campaign of an ad or e-mail link: ?src=<erppluss Campaign> or ?utm_campaign=<...>, kept 30 days in this browser */
const SRC = (() => {
  let p = '';
  try { const u = new URLSearchParams(location.search); p = (u.get('src') || u.get('utm_campaign') || '').toLowerCase(); } catch (e) {}
  if (/^[a-z0-9_-]{1,20}$/.test(p)) { store.set('erpl_src', JSON.stringify({v: p, t: Date.now()})); return p; }
  try { const o = JSON.parse(store.get('erpl_src') || 'null'); return o && o.v && Date.now() - o.t < 30 * 864e5 ? o.v : ''; } catch (e) { return ''; }
})();
const dm = $('#demo'), DF = {name: '#dm-name', org: '#dm-org', city: '#dm-city', phone: '#dm-phone', email: '#dm-email',
  vat: '#dm-vat', cr: '#dm-cr', bno: '#dm-bno', street: '#dm-street', district: '#dm-district', zip: '#dm-zip', ctry: '#dm-ctry'};
const ERRM = {phone: 'bad_phone', email: 'bad_email', vat: 'bad_vat', cr: 'bad_cr', bno: 'bad_bno', zip: 'bad_zip'};
const errKey = k => k === 'vat' && K.id !== 'SA' ? 'bad_tax' : ERRM[k] || 'need';
/* mobile numbers: Saudi 9 digits or more; Qatar, Kuwait, Bahrain, Oman and others can be shorter */
const pmin = () => K.id === 'SA' ? 9 : 7;
/* a tax number is asked where there is a tax (not in Qatar and Kuwait, which have no VAT yet) */
const hasTax = () => K.id === 'SA' || K.id === 'XX' || !!K.tax;
let withPlan = false, dmBusy = false, dmSt = null, dmCt = 'company';
const me = () => { try { return JSON.parse(store.get('erpl_me') || '{}') || {}; } catch (e) { return {}; } };
const meSet = o => { const m = me(); Object.assign(m, o); store.set('erpl_me', JSON.stringify(m)); };
/* Arabic-Indic and Persian digits typed on a phone keyboard -> 0-9 */
const ascii = v => String(v ?? '').replace(/[\u0660-\u0669]/g, c => c.charCodeAt(0) - 0x660).replace(/[\u06F0-\u06F9]/g, c => c.charCodeAt(0) - 0x6F0);
const digs = v => ascii(v).replace(/\D/g, '');
const emailOk = v => /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z0-9][a-z0-9-]*[a-z0-9]$/i.test(v);
const dv = k => $(DF[k]).value.trim();
/* the label shown for a field (org and e-mail have a second label for the company quotation) */
const lab = i => { const s = [...i.closest('label').children].find(x => x.tagName === 'SPAN' && !x.hidden); return s ? s.textContent : ''; };
const tx = k => lang === 'ar' ? (AR[k] ?? EN[k]) : EN[k];
const nudge = a => { a.classList.remove('nudge'); void a.offsetWidth; a.classList.add('nudge'); };
const post = async body => {
  try {
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 20000);
    const res = await fetch(API, {method: 'POST', body, credentials: 'omit', signal: ctl.signal});
    clearTimeout(tm);
    return res.ok ? (await res.json()).message : null;
  } catch (err) { return null; }
};
const drawTypes = () => {
  const sel = $('#dm-type'), cur = sel.value;
  const nm = o => lang === 'ar' && o.ar ? o.ar : tc(o.en);
  sel.innerHTML = `<option value="">${esc(w('choose'))}</option>` + C.fam.map(f => `<optgroup label="${esc(nm(f))}">` +
    C.cats.filter(c => c.f === f.id).map(c => `<option value="${esc(c.en)}">${esc(nm(c))}</option>`).join('') + '</optgroup>').join('') +
    `<option value="Other">${esc(w('other'))}</option>`;
  sel.value = cur;
};
/* the plan built on the page: rows for the form, and text for the CRM (always English, the team reads it there) */
const planRows = L => {
  const p = plan, V = W[L], cur = v => `${nf(v, 2)} ${CC[L]}`, per = V[p.y ? 'tot_y' : 'tot_m'];
  return [[`${p.lines[0][L]} (${V[p.y ? 'bill_y' : 'bill_m']})`, cur(p.lines[0].p)],
    ...(p.sa ? [[V.bvat, cur(p.sub)], [`${per} (${V.incl})`, cur(p.sub + p.vat)]] : [[per, cur(p.sub)]]),
    ...p.lines.slice(1).map(l => [`+ ${l[L]}`, V.incd]), ...p.quote.map(l => [`+ ${l[L]}`, V.quote])];
};
const planText = L => [`${W[L].d_country}: ${cName(L)}`, ...planRows(L).map(([a, b]) => `${a}: ${b}`)].join('\n');
const dmPlan = () => {
  $('#dm-plan').hidden = !withPlan;
  if (withPlan && plan) $('#dm-pl').innerHTML = planRows(lang).map(([a, b]) => `<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('');
};
/* which fields the dialog shows: Book a Demo, or the quotation request as Company / Individual (in this order) */
const mode = () => withPlan ? (dmCt === 'individual' ? 'ind' : 'co') : 'demo';
const box = k => k === 'addr' ? $('#dm-addr') : $(DF[k] || {type: '#dm-type', novat: '#dm-novat'}[k]).closest('label');
const ORDER = {demo: ['name', 'org', 'city', 'ctry', 'phone', 'email', 'type'],
  co: ['org', 'vat', 'cr', 'novat', 'addr', 'bno', 'street', 'district', 'city', 'zip', 'ctry', 'name', 'phone', 'email', 'type'],
  ind: ['name', 'phone', 'ctry', 'type']};
/* outside Saudi Arabia: no building number or district; the country box only for Other Country */
const vis = m => ORDER[m].filter(k => (k !== 'ctry' || K.id === 'XX') && (K.id === 'SA' || (k !== 'bno' && k !== 'district'))
  && (hasTax() || (k !== 'vat' && k !== 'novat')));
const novatSync = () => { const n = $('#dm-novat').checked; $('#dm-vat').disabled = n; $('#dm-vatw').classList.toggle('off', n); if (n) $('#dm-vat').classList.remove('bad'); };
const dmMode = () => {
  const m = mode(), on = vis(m), co = m === 'co', g = $('#dm-g');
  ORDER.co.forEach(k => { box(k).hidden = !on.includes(k); });
  on.forEach(k => g.appendChild(box(k)));
  box('org').classList.toggle('w', co);
  box('type').classList.toggle('w', m === 'ind');
  ['#dm-org', '#dm-email'].forEach(id => { const s = $(id).closest('label').querySelectorAll('span'); s[0].hidden = co; s[1].hidden = !co; });
  $('#dm-btw').hidden = !withPlan;
  $('#dm-zn').hidden = !co;
  $$('#dm-bt [data-bt]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.bt === dmCt)));
  $('#dm-h').textContent = withPlan ? w('rq_h') : tx('dm_h');
  $('#dm-p').textContent = withPlan ? w('rq_p') : tx('dm_p');
  novatSync();
};
const dmWa = () => {
  const m = mode(), who = [], add = (k, v) => { if (v) who.push(`${w(k)}: ${v}`); };
  if (m === 'demo') { add('d_name', dv('name')); add('d_org', dv('org')); add('d_city', dv('city')); }
  else {
    add('d_req', w(m === 'co' ? 'd_co' : 'd_in'));
    if (m === 'co') {
      const sa = K.id === 'SA';
      add('d_coN', dv('org'));
      if (hasTax()) add(sa ? 'd_vat' : 'd_tax', $('#dm-novat').checked ? w(sa ? 'd_novat' : 'd_notax') : dv('vat'));
      add(sa ? 'd_cr' : 'd_reg', dv('cr'));
      add(sa ? 'd_addr' : 'd_caddr', (sa ? ['bno', 'street', 'district', 'city', 'zip'] : ['street', 'city', 'zip']).map(k => dv(k)).filter(Boolean).join(lang === 'ar' ? '، ' : ', '));
    }
    add('d_name', dv('name'));
    if (m === 'co') add('d_email', dv('email'));
  }
  if (!withPlan) add('d_country', cName(lang));
  const text = [withPlan ? planWa : w('wa_demo'), ...(who.length ? ['', ...who] : [])].join('\n');
  $('#dm-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
};
const dmBody = () => {
  const m = mode(), b = new URLSearchParams({kind: withPlan ? 'plan' : 'demo'});
  const keys = m === 'demo' ? ['name', 'org', 'city', 'phone', 'email']
    : m === 'co' ? (K.id === 'SA' ? ['name', 'phone', 'org', 'vat', 'cr', 'bno', 'street', 'district', 'city', 'zip', 'email']
      : ['name', 'phone', 'org', 'vat', 'cr', 'street', 'city', 'zip', 'email']) : ['name', 'phone'];
  keys.forEach(k => b.set(k, ERRM[k] && k !== 'email' ? ascii(dv(k)) : dv(k)));
  if (withPlan) b.set('ctype', dmCt);
  if (m === 'co' && (!hasTax() || $('#dm-novat').checked)) { b.set('novat', '1'); b.set('vat', ''); }
  b.set('country', K.f);
  if (K.id === 'XX') b.set('country_txt', dv('ctry'));
  b.set('btype', $('#dm-type').value); b.set('plan', withPlan && plan ? planText('en') : ''); b.set('notes', $('#dm-notes').value.trim());
  b.set('lang', lang); b.set('src', SRC); b.set('website', $('#dm-web').value);
  return b;
};
/* the first field that is missing or wrong, in the order of the form: [field, message] */
const dmCheck = () => {
  const m = mode(), n = digs(dv('phone')).length, short = k => dv(k).length < 2, sa = K.id === 'SA', xx = K.id === 'XX' && short('ctry'), pm = pmin();
  if (m === 'demo') {
    for (const k of ['name', 'org', 'city']) if (short(k)) return [k, 'need'];
    if (xx) return ['ctry', 'need'];
    if (n < pm || n > 15) return ['phone', 'bad_phone'];
    return dv('email') && !emailOk(dv('email')) ? ['email', 'bad_email'] : null;
  }
  if (m === 'co' && !sa) {
    if (short('org')) return ['org', 'need'];
    if (hasTax() && !$('#dm-novat').checked) { const t = ascii(dv('vat')).toUpperCase().replace(/[^A-Z0-9]/g, '').length; if (t < 5 || t > 20) return ['vat', 'bad_tax']; }
    for (const k of ['street', 'city']) if (short(k)) return [k, 'need'];
    if (xx) return ['ctry', 'need'];
  }
  if (m === 'co' && sa) {
    if (short('org')) return ['org', 'need'];
    if (!$('#dm-novat').checked && !/^3\d{13}3$/.test(digs(dv('vat')))) return ['vat', 'bad_vat'];
    if (digs(dv('cr')).length !== 10) return ['cr', 'bad_cr'];
    if (digs(dv('bno')).length !== 4) return ['bno', 'bad_bno'];
    for (const k of ['street', 'district', 'city']) if (short(k)) return [k, 'need'];
    if (digs(dv('zip')).length !== 5) return ['zip', 'bad_zip'];
  }
  if (short('name')) return ['name', 'need'];
  if (n < pm || n > 15) return ['phone', 'bad_phone'];
  if (m === 'ind' && xx) return ['ctry', 'need'];
  if (m === 'co' && !dv('email')) return ['email', 'need'];
  return m === 'co' && !emailOk(dv('email')) ? ['email', 'bad_email'] : null;
};
const dmSig = () => { const b = dmBody(); b.delete('lang'); return b.toString(); };
const dmDraw = () => {
  const p = $('#dm-msg');
  p.textContent = !dmSt ? '' : w(dmSt.k).replace('{f}', dmSt.f ? lab($(DF[dmSt.f])) : '').replace('{ref}', dmSt.ref ? `\u2066${dmSt.ref}\u2069` : '');
  p.className = 'dm-msg' + (dmSt && dmSt.c ? ' ' + dmSt.c : '');
};
const dmSay = (k, o) => { dmSt = k ? {k, ...o} : null; dmDraw(); };
const dmState = () => {
  const sent = store.get('erpl_sent') === dmSig(), off = dmBusy || sent, b = $('#dm-send');
  b.classList.toggle('dis', off); b.setAttribute('aria-disabled', off ? 'true' : 'false');
  if (!sent && dmSt && ['sent_msg', 'sent_plan', 'already'].includes(dmSt.k)) dmSay(null);
  else if (sent && !dmSt) dmSay('already', {c: 'ok'});
};
const openDemo = withP => {
  withPlan = withP;
  const m = me();
  Object.keys(DF).forEach(k => { const i = $(DF[k]); if (!i.value && m[k]) i.value = m[k]; });
  if (dmSt && dmSt.c === 'bad') { dmSay(null); $('#dm-wa').classList.remove('nudge'); }
  dmPlan(); dmMode(); dmWa(); dmState();
  if (dm.showModal) dm.showModal(); else dm.setAttribute('open', '');
  const empty = vis(mode()).find(k => DF[k] && !dv(k) && !$(DF[k]).disabled);
  (withPlan && !dv('name') ? $(`#dm-bt [data-bt="${dmCt}"]`) : empty ? $(DF[empty]) : $('#dm-send')).focus();
};
const setCt = v => {
  dmCt = v === 'individual' ? 'individual' : 'company';
  meSet({ct: dmCt});
  if (dmSt && dmSt.c === 'bad') dmSay(null);
  dmMode(); dmWa(); dmState();
};
{
  const m0 = me();
  dmCt = m0.ct === 'individual' ? 'individual' : 'company';
  $('#dm-novat').checked = !!m0.nv;
}
$('#dm-bt').addEventListener('click', e => { const b = e.target.closest('[data-bt]'); if (b) setCt(b.dataset.bt); });
$('#dm-bt').addEventListener('keydown', e => {
  if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
  e.preventDefault(); setCt(dmCt === 'company' ? 'individual' : 'company'); $(`#dm-bt [data-bt="${dmCt}"]`).focus();
});
$('#dm-form').addEventListener('input', e => {
  const t = e.target, k = Object.keys(DF).find(x => DF[x] === '#' + t.id);
  t.classList.remove('bad');
  if (k) meSet({[k]: t.value.slice(0, 140)});
  if (t.id === 'dm-novat') { meSet({nv: t.checked}); novatSync(); }
  if (dmSt && dmSt.c === 'bad') dmSay(null);
  if (t.id === 'dm-ctry') calc();
  dmWa(); dmState();
});
$('#dm-form').addEventListener('submit', async e => {
  e.preventDefault();
  if (dmBusy || $('#dm-send').classList.contains('dis')) return;
  const bad = (k, m) => { const i = $(DF[k]); i.classList.add('bad'); i.focus(); dmSay(m, {f: k, c: 'bad'}); };
  const c = dmCheck();
  if (c) return bad(c[0], c[1]);
  const body = dmBody(), sig = dmSig();
  dmBusy = true; dmState(); dmSay('sending');
  const r = await post(body);
  dmBusy = false;
  if (r && r.ok) { store.set('erpl_sent', sig); dmSay(withPlan ? 'sent_plan' : 'sent_msg', {ref: r.ref, c: 'ok'}); }
  else if (r && DF[r.err] && !box(r.err).hidden) bad(r.err, errKey(r.err));
  else if (r && r.err === 'ctype') dmSay('bad_type', {c: 'bad'});
  else { dmSay('fail', {c: 'bad'}); nudge($('#dm-wa')); }
  dmState();
});
$('#dm-x').addEventListener('click', () => dm.close());
dm.addEventListener('click', e => { if (e.target === dm) dm.close(); });
$$('[data-wa]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openDemo(false); }));

/* ---------- enquiry (22 Dec 2026): name, mobile, e-mail and the question are required -> a Lead in erppluss ---------- */
const EF = {name: '#e-name', phone: '#e-phone', email: '#e-email', org: '#e-org', notes: '#e-msg'};
let eBusy = false, eSt = null;
const ev = k => $(EF[k]).value.trim();
const eBody = () => new URLSearchParams({kind: 'enquiry', name: ev('name'), phone: ascii(ev('phone')), email: ev('email'), org: ev('org'),
  notes: ev('notes'), country: K.f, country_txt: K.id === 'XX' ? 'Other' : '', lang, src: SRC, website: $('#e-web').value});
const eSig = () => { const b = eBody(); b.delete('lang'); return b.toString(); };
const eDraw = () => {
  const p = $('#e-out');
  p.textContent = !eSt ? '' : w(eSt.k).replace('{f}', eSt.f ? lab($(EF[eSt.f])) : '').replace('{ref}', eSt.ref ? `\u2066${eSt.ref}\u2069` : '');
  p.className = 'dm-msg' + (eSt && eSt.c ? ' ' + eSt.c : '');
};
const eSay = (k, o) => { eSt = k ? {k, ...o} : null; eDraw(); };
const eState = () => {
  const sent = store.get('erpl_esent') === eSig(), off = eBusy || sent, b = $('#e-send');
  b.classList.toggle('dis', off); b.setAttribute('aria-disabled', off ? 'true' : 'false');
  if (!sent && eSt && (eSt.k === 'sent_enq' || eSt.k === 'e_already')) eSay(null);
  else if (sent && !eSt) eSay('e_already', {c: 'ok'});
};
const eWa = () => {
  const lines = [w('wa_enq')], add = (k, v) => { if (v) lines.push(`${w(k)}: ${v}`); };
  add('d_name', ev('name')); add('d_org', ev('org')); add('e_q', ev('notes'));
  $('#e-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
};
{
  const m0 = me();
  Object.keys(EF).forEach(k => { if (k !== 'notes' && m0[k] && !ev(k)) $(EF[k]).value = m0[k]; });
}
$('#eq').addEventListener('input', e => {
  const t = e.target, k = Object.keys(EF).find(x => EF[x] === '#' + t.id);
  t.classList.remove('bad');
  if (k && k !== 'notes') meSet({[k]: t.value.slice(0, 140)});
  if (eSt && eSt.c === 'bad') eSay(null);
  eWa(); eState();
});
$('#eq').addEventListener('submit', async e => {
  e.preventDefault();
  if (eBusy || $('#e-send').classList.contains('dis')) return;
  const bad = (k, m) => { const i = $(EF[k]); i.classList.add('bad'); i.focus(); eSay(m, {f: k, c: 'bad'}); };
  const n = digs(ev('phone')).length;
  if (ev('name').length < 2) return bad('name', 'need');
  if (n < pmin() || n > 15) return bad('phone', 'bad_phone');
  if (!ev('email')) return bad('email', 'need');
  if (!emailOk(ev('email'))) return bad('email', 'bad_email');
  if (ev('notes').length < 2) return bad('notes', 'need');
  const body = eBody(), sig = eSig();
  eBusy = true; eState(); eSay('sending');
  const r = await post(body);
  eBusy = false;
  if (r && r.ok) { store.set('erpl_esent', sig); eSay('sent_enq', {ref: r.ref, c: 'ok'}); }
  else if (r && EF[r.err]) bad(r.err, ERRM[r.err] || 'need');
  else { eSay('fail', {c: 'bad'}); nudge($('#e-wa')); }
  eState();
});

/* ---------- language ---------- */
function applyText(root) {
  (root || document).querySelectorAll('[data-en]').forEach(e => { e.textContent = fill(e.dataset[lang]); });
}
const setLang = l => {
  lang = l;
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  const sa = K.id === 'SA';
  $$('[data-t]').forEach(e => { const k = !sa && e.dataset.tx ? e.dataset.tx : e.dataset.t; e.textContent = fill(l === 'ar' ? (AR[k] ?? EN[k]) : EN[k]); });
  $('#lang span').textContent = w('lang');
  $$('[data-reg]').forEach(e => { e.style.display = avail(e.dataset.reg) ? '' : 'none'; });
  drawCountry(); drawInts(); drawApps(); drawSites(); drawFaq(); drawModels(); syncBuild();
  applyText();
  const demo = `https://wa.me/${WA}?text=${encodeURIComponent(w('wa_demo'))}`;
  $$('[data-wa]').forEach(a => { a.href = demo; });
  calc();
  $$('[data-ph]').forEach(e => { e.placeholder = sa ? w(e.dataset.ph) : e.id === 'dm-vat' && K.tid ? K.tid[l === 'ar' ? 1 : 0] : ''; });
  drawTypes(); dmPlan(); dmMode(); dmWa(); dmDraw(); eWa(); eDraw(); eState(); appsLang();
  tabInd();
  try { localStorage.setItem('erpl_lang', l); } catch (e) {}
};
const setCountry = id => {
  K = KS.find(c => c.id === id) || KS[0]; CC = CUR[K.cur];
  try { localStorage.setItem('erpl_ctry', K.id); } catch (e) {}
  setLang(lang);
};
$('#ctry').addEventListener('change', e => setCountry(e.target.value));
$('#k-sel').addEventListener('change', e => setCountry(e.target.value));
$('#lang').addEventListener('click', () => {
  const go = () => setLang(lang === 'ar' ? 'en' : 'ar');
  if (document.startViewTransition && !RM) document.startViewTransition(go); else go();
});

/* ---------- header, menu, motion ---------- */
const hdr = $('#top'), nav = $('#nav'), menu = $('#menu');
const onScroll = () => hdr.classList.toggle('sc', scrollY > 8);
addEventListener('scroll', onScroll, {passive: true}); onScroll();
menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });
/* spotlight border on cards: follows the pointer */
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.spot');
  if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--x', `${e.clientX - r.left}px`); c.style.setProperty('--y', `${e.clientY - r.top}px`);
}, {passive: true});
/* menu link of the section in view */
const links = $$('#nav a'), secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const seen = new Map();
  const io = new IntersectionObserver(es => {
    es.forEach(x => seen.set(x.target.id, x.isIntersecting));
    const cur = secs.find(s => seen.get(s.id));
    links.forEach(a => a.classList.toggle('on', !!cur && a.getAttribute('href') === '#' + cur.id));
  }, {rootMargin: '-45% 0px -50% 0px'});
  secs.forEach(s => io.observe(s));
  /* key figures count up once when they come into view */
  const nums = $$('[data-n]');
  const cio = new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting) return;
    cio.unobserve(x.target);
    if (RM) return;
    const el = x.target, n = +el.dataset.n, t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = k < 1 ? Math.round(n * (1 - Math.pow(1 - k, 3))) : nf(n); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), {threshold: .6});
  nums.forEach(el => cio.observe(el));
}
/* key figures from the price list */
$('#st-users').dataset.n = $('#st-users').textContent = C.basic.users;
$('#st-types').dataset.n = $('#st-types').textContent = ready.length;
addEventListener('resize', tabInd, {passive: true});
if (document.fonts && document.fonts.ready) document.fonts.ready.then(tabInd);

drawModels();
setLang(lang);
requestAnimationFrame(() => { tabs.classList.add('ready'); $('#xtabs').classList.add('ready'); });
addEventListener('claude:export', e => e.detail.setRows('#models', C.cats.map(c => ({Type: c[lang] || c.en, Group: (C.fam.find(f => f.id === c.f) || {})[lang], Details: lang === 'ar' ? c.da : c.de, Status: c.soon ? w('soon') : ''}))));
}
