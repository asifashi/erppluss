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
  en: {lang: 'العربية', soon: 'Coming Soon', sar: 'SAR', mo: 'a month', yr: 'a year', tot_m: 'Total a Month', tot_y: 'Total a Year',
    basic_l: 'Basic Plan', per: 'per', wa_demo: 'Hello, I would like a demo of erppluss.', wa_plan: 'Hello, I am interested in erppluss. This is the plan I built:',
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
    a_add: 'Add to My Plan', a_pos: 'Add a Counter', a_in: 'In Your Plan', a_more: 'See All Apps and What Each One Does', a_less: 'Hide the Details'},
  ar: {lang: 'English', soon: 'قريبًا', sar: 'ريال', mo: 'شهريًا', yr: 'سنويًا', tot_m: 'الإجمالي شهريًا', tot_y: 'الإجمالي سنويًا',
    basic_l: 'الباقة الأساسية', per: 'لكل', wa_demo: 'مرحبًا، أرغب في عرض تجريبي لنظام erppluss.', wa_plan: 'مرحبًا، أنا مهتم بنظام erppluss. هذه الباقة التي اخترتها:',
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
    a_add: 'أضف إلى باقتي', a_pos: 'أضف نقطة بيع', a_in: 'ضمن باقتك', a_more: 'شاهد كل التطبيقات وما يقدمه كل منها', a_less: 'إخفاء التفاصيل'}
};
const w = k => W[lang][k];
/* Title Case for English names from the price list (AP: short words stay lowercase; brand names as written) */
const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'the', 'to', 'via']), KEEP = new Set(['noon', 'erppluss', 'mm', 'kg', 'ml']);
const tc = s => String(s ?? '').split(' ').map((x, i, a) => (i && i < a.length - 1 && SMALL.has(x)) || KEEP.has(x) ? x : x.replace(/(^|[-(\/])([a-z])/g, (m, p, c) => p + c.toUpperCase())).join(' ');

/* ---------- Arabic for the fixed text in the page ---------- */
const AR = {
  n_features: 'المزايا', n_business: 'الأنشطة', n_zatca: 'زاتكا', n_pricing: 'الأسعار', n_faq: 'الأسئلة', lang: 'English',
  demo: 'احجز عرضًا تجريبيًا', pill: 'الفوترة الإلكترونية لزاتكا (المرحلة الثانية) مدمجة',
  h1: 'كل تطبيقات أعمالك في نظام واحد',
  lead: 'نقاط البيع، والفوترة مع زاتكا، وإدارة علاقات العملاء، والمشتريات، والمخزون، والحسابات والضريبة، والموارد البشرية والرواتب، والمشاريع، والتصنيع وغيرها، مصمم للمنشآت السعودية. بالعربية والإنجليزية، على الجوال والتابلت والكمبيوتر.',
  see_prices: 'الباقات والأسعار', from_p: 'تبدأ من 150 ريالًا شهريًا', from_s: '+ الضريبة · تشمل 5 مستخدمين و5 جيجابايت',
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
  s_name: 'مسير الراتب · نوفمبر', addon: 'إضافة', s1: 'الراتب الأساسي', s2: 'بدل السكن', s3: 'التأمينات الاجتماعية', s4: 'صافي الراتب',
  c6_h: 'الموارد البشرية والرواتب', c6_p: 'تنبيهات انتهاء الإقامة، الحضور، الإجازات، الرواتب مع التأمينات الاجتماعية، ملف حماية الأجور ونهاية الخدمة.',
  q1: 'كم بعنا اليوم؟', a1: '12,480.50 ريال من 86 فاتورة، بزيادة 9% عن الخميس الماضي. التمر والقهوة الأكثر مبيعًا.',
  q2: 'سجّل 120 ريالًا لتنظيف المحل، مدفوعة نقدًا.', a2: 'المصروف جاهز: تنظيف، 120.00 ريال، نقدًا.', a2b: 'اعتماد',
  c7_h: 'المساعد الذكي', c7_p: 'اسأل عن المبيعات والمخزون والأموال بكلماتك، أو اطلب منه تسجيل بيع أو مصروف أو فاتورة مورد من صورة. لا يُحفظ شيء حتى توافق عليه.',
  c8_h: 'العربية والإنجليزية', c8_p: 'كل شاشة وفاتورة وإيصال باللغتين، وكل شخص يعمل باللغة التي يفضلها.',
  sample2: 'الأسماء والأرقام في هذه الصور توضيحية.',
  b_h: 'جاهز لنوع نشاطك', b_p: 'اختر نوع نشاطك عند البدء، فتُفعَّل لك الشاشات والإيصالات وطرق الدفع المناسبة.',
  z_h: 'كيف تصل فواتيرك إلى زاتكا', z_p: 'مع إضافة زاتكا لا شيء ترفعه ولا شيء تتذكره. كل فاتورة تذهب إلى منصة فاتورة لحظة حفظها، من نقطة البيع أو المكتب.',
  z_fig: 'تفعيل لمرة واحدة، ثم ضمن باقتك',
  z1: 'تحفظ الفاتورة', z1p: 'في نقطة البيع أو المكتب أو من جوالك.', z2: 'تُوقّع', z2p: 'بشهادة الفوترة الإلكترونية الخاصة بك من زاتكا.',
  z3: 'تُرسل إلى فاتورة', z3p: 'فورًا وتلقائيًا.', z4: 'تُعتمد أو تُبلّغ', z4p: 'الفواتير الضريبية تُعتمد، والمبسطة تُبلّغ، ويُطبع رمز QR على الإيصال.',
  i_h: 'اربط الخدمات التي تستخدمها', i_p: 'المدفوعات والمتاجر الإلكترونية والتوصيل والرسائل، كلٌّ منها يُفعَّل عندما تحتاجه.',
  p_h: 'الباقات والأسعار', p_p: 'باقة واحدة فيها كل ما يحتاجه النشاط يوميًا. أضف المزيد فقط عند الحاجة. الأسعار بالريال قبل ضريبة 15%.',
  monthly: 'شهري', yearly: 'سنوي', free2: 'شهران مجانًا', basic: 'الأساسية', per_m: 'شهريًا',
  build_h: 'أضف ما تحتاجه', once_h: 'لمرة واحدة', o_zatca: 'تفعيل زاتكا - المرحلة الثانية', o_zatca_s: 'توقيع كل فاتورة وإرسالها إلى منصة فاتورة',
  o_setup: 'الإعداد واستيراد البيانات', o_setup_s: 'نجهز منشأتك ونستورد أصنافك وعملاءك وأرصدتك الافتتاحية',
  sum_h: 'باقتك', sub: 'قبل الضريبة', vat15: 'ضريبة 15%', sum_once: 'لمرة واحدة شامل الضريبة', send: 'أرسل عبر واتساب', req: 'اطلب هذه الباقة',
  dm_h: 'احجز عرضًا تجريبيًا', dm_p: 'أخبرنا عن نشاطك، ونتصل بك لنجهز عرضًا تجريبيًا بأصنافك وأسعارك.', dm_plan: 'باقتك',
  f_name: 'اسمك', f_org: 'اسم المنشأة', f_city: 'المدينة', f_phone: 'الجوال (واتساب)', f_email: 'البريد الإلكتروني (اختياري)',
  f_type: 'نوع النشاط', f_notes: 'ملاحظات (اختياري)', f_send: 'أرسل الطلب', f_wa: 'أرسل عبر واتساب',
  q_h: 'الأسئلة', q_p: 'لديك سؤال آخر؟ راسلنا على واتساب ونريك النظام في مكالمة.',
  cta_h: 'شاهده بأصنافك وأسعارك', cta_p: 'نجهز عرضًا تجريبيًا لنوع نشاطك ونأخذك في جولة عليه.', demo_wa: 'احجز عرضًا عبر واتساب',
  foot_p: 'نظام أعمال للمنشآت السعودية، بالعربية والإنجليزية.', cur: 'ريال',
  tr1: 'البيانات محفوظة في جدة', tr2: 'نسخة احتياطية كل ليلة', tr3: 'العربية والإنجليزية', tr4: 'الجوال والتابلت والكمبيوتر',
  st1: 'شهريًا، قبل الضريبة', st2: 'مستخدمين و5 جيجابايت ضمن الباقة', st3: 'نشاطًا جاهزًا للعمل اليوم', st4: 'فروع ومستودعات بلا حد',
  ft_prod: 'النظام', ft_data: 'بياناتك', ft_d1: 'محفوظة على خوادم في جدة بالمملكة العربية السعودية', ft_d2: 'نسخة احتياطية كل ليلة',
  ft_d3: 'قاعدة بيانات مستقلة لكل منشأة', ft_contact: 'تواصل معنا',
  n_apps: 'التطبيقات', a_h: 'تطبيقًا تعمل كنظام واحد',
  a_p: 'ابدأ بالتطبيقات التي يحتاجها كل نشاط، وهي ضمن الباقة الأساسية، وفعّل المزيد كلما كبر نشاطك. كلها تعمل على نفس العملاء والأصناف والحسابات.',
  a_lg: 'ضمن الباقة الأساسية. والبقية إضافات تفعّلها عندما تحتاجها.',
  n_contact: 'تواصل معنا', e_link: 'أرسل استفسارًا', e_h: 'أرسل لنا سؤالك',
  e_p: 'أخبرنا بما تريد معرفته، واترك رقم جوالك وبريدك الإلكتروني ليتصل بك فريقنا أو يرد عليك عبر البريد الإلكتروني.',
  e_email: 'البريد الإلكتروني', e_org: 'اسم المنشأة (اختياري)', e_msg: 'سؤالك', e_send: 'أرسل الاستفسار', e_wa: 'اسأل عبر واتساب',
  bt_l: 'نوع الطلب', bt_co: 'شركة أو مؤسسة', bt_in: 'فرد',
  zn: 'نحتاج هذه البيانات لإصدار الفاتورة الإلكترونية للشركات حسب متطلبات هيئة الزكاة والضريبة والجمارك (زاتكا): الاسم كما في السجل التجاري، والرقم الضريبي، ورقم السجل التجاري، والعنوان الوطني.',
  f_coN: 'اسم المنشأة (كما في السجل التجاري)', f_email2: 'البريد الإلكتروني', f_vat: 'الرقم الضريبي', f_cr: 'رقم السجل التجاري',
  f_novat: 'غير مسجلة في ضريبة القيمة المضافة', f_addr: 'العنوان الوطني', f_bno: 'رقم المبنى', f_street: 'الشارع', f_district: 'الحي', f_zip: 'الرمز البريدي'
};
const EN = {};
$$('[data-t]').forEach(e => { EN[e.dataset.t] ??= e.textContent; });

/* ---------- content not in the price list ---------- */
const INC = [
  ['1 company, 5 users and 5 GB', 'منشأة واحدة و5 مستخدمين و5 جيجابايت'],
  ['Sales, quotations and returns with QR invoices', 'المبيعات وعروض الأسعار والمرتجعات بفواتير QR'],
  ['Purchases and expenses', 'المشتريات والمصروفات'],
  ['Items, barcodes, price lists, stock, transfers and counts', 'الأصناف والباركود وقوائم الأسعار والمخزون والتحويلات والجرد'],
  ['Customers, suppliers and statements', 'العملاء والموردون وكشوف الحساب'],
  ['Payments and journal entries', 'المدفوعات والقيود اليومية'],
  ['VAT return, profit and loss, balance sheet', 'الإقرار الضريبي وقائمة الدخل والميزانية العمومية'],
  ['Live dashboard on your phone', 'لوحة مباشرة على جوالك'],
  ['Excel import and a backup every night', 'الاستيراد من Excel ونسخة احتياطية كل ليلة'],
  ['Shops: one POS counter included', 'المتاجر: نقطة بيع واحدة مشمولة']
];
const FAQ = [
  ['Does it work with ZATCA Phase 2?', 'Yes. With the ZATCA add-on every invoice is signed and sent to Fatoora by itself: tax invoices are cleared, simplified ones reported, and the QR code prints on every invoice and receipt. Activation is 299 SAR once, then it is part of your plan.',
   'هل يعمل مع المرحلة الثانية من زاتكا؟', 'نعم. مع إضافة زاتكا تُوقّع كل فاتورة وتُرسل إلى منصة فاتورة تلقائيًا: الفواتير الضريبية تُعتمد والمبسطة تُبلّغ، ويُطبع رمز QR على كل فاتورة وإيصال. التفعيل 299 ريالًا لمرة واحدة، ثم يصبح جزءًا من باقتك.'],
  ['Is everything in Arabic?', 'Every screen, invoice, receipt and report works in Arabic and English. Each user chooses their own language, so the cashier and the accountant can each work in theirs.',
   'هل كل شيء بالعربية؟', 'كل شاشة وفاتورة وإيصال وتقرير يعمل بالعربية والإنجليزية. كل مستخدم يختار لغته، فيعمل الكاشير والمحاسب كلٌّ بلغته.'],
  ['Where is my data kept?', 'On servers in Jeddah, Saudi Arabia, with a backup every night. Each business has its own separate database.',
   'أين تُحفظ بياناتي؟', 'على خوادم في جدة بالمملكة العربية السعودية، مع نسخة احتياطية كل ليلة. ولكل منشأة قاعدة بيانات مستقلة.'],
  ['Can I use it on my phone?', 'Yes. It runs in the browser on phone, tablet and PC, and you can add it to your home screen like an app. The live sales screen is made for the phone.',
   'هل يمكنني استخدامه على الجوال؟', 'نعم. يعمل في المتصفح على الجوال والتابلت والكمبيوتر، ويمكنك إضافته إلى الشاشة الرئيسية مثل التطبيق. وشاشة المبيعات المباشرة مصممة للجوال.'],
  ['How many users, branches and warehouses?', 'Basic includes 5 users and 5 GB of space. Branches and warehouses have no limit. An extra user is 25 SAR a month and an extra 5 GB is 15 SAR a month.',
   'كم عدد المستخدمين والفروع والمستودعات؟', 'الباقة الأساسية تشمل 5 مستخدمين و5 جيجابايت. الفروع والمستودعات بلا حد. المستخدم الإضافي 25 ريالًا شهريًا، و5 جيجابايت إضافية بـ15 ريالًا شهريًا.'],
  ['Can you move my data from my current system?', 'Yes. You can import items, customers and suppliers from Excel yourself, or we do the full setup and data import for you, opening balances included, for 499 SAR once.',
   'هل تنقلون بياناتي من نظامي الحالي؟', 'نعم. يمكنك استيراد الأصناف والعملاء والموردين من Excel بنفسك، أو نقوم نحن بالإعداد الكامل واستيراد البيانات مع الأرصدة الافتتاحية مقابل 499 ريالًا لمرة واحدة.'],
  ['Can I pay yearly?', 'Yes. A yearly plan costs the same as 10 months, so you get 2 months free.',
   'هل يمكنني الدفع سنويًا؟', 'نعم. الباقة السنوية بسعر 10 أشهر، أي شهران مجانًا.'],
  ['Can I add more later?', 'Yes. Add any add-on from inside the system when you need it. You pay only for the rest of your current period.',
   'هل يمكنني إضافة المزيد لاحقًا؟', 'نعم. أضف أي إضافة من داخل النظام عندما تحتاجها، وتدفع فقط عن المدة المتبقية من فترتك الحالية.']
];
const INT_GROUPS = [
  [['payments'], 'Payments', 'المدفوعات', 'i-wallet'],
  [['channels'], 'Online Stores and Marketplaces', 'المتاجر الإلكترونية والأسواق', 'i-cart'],
  [['delivery'], 'Shipping and Messages', 'الشحن والرسائل', 'i-send'],
  [['people', 'saudi'], 'Attendance and National Address', 'الحضور والعنوان الوطني', 'i-users']
];
const BUILD = [
  [['pos', 'tabby', 'tamara'], 'Counters and Payments', 'نقاط البيع والمدفوعات'],
  [['sales', 'buying', 'stock', 'acct', 'assets', 'crm', 'projects', 'mfg', 'subcon', 'quality', 'support', 'maint', 'company', 'assistant'], 'Modules', 'الوحدات'],
  [['hr', 'whatsapp'], 'People and Messages', 'الموظفون والرسائل'],
  [['users', 'storage'], 'More Users and Space', 'مستخدمون ومساحة إضافية']
];
const A = Object.fromEntries(C.addons.map(a => [a.id, a]));

/* ---------- render ---------- */
const ok = '<svg aria-hidden="true"><use href="#i-ok"/></svg>';
$('#inc').innerHTML = INC.map(([e, a]) => `<li>${ok}${T(e, a)}</li>`).join('');
$('#qs').innerHTML = FAQ.map(([q, p, qa, pa], i) => `<details${i ? '' : ' open'}><summary>${T(q, qa)}</summary>${T(p, pa, 'p')}</details>`).join('');
$('#svc').innerHTML = C.services.map(s => `<div class="spot">${T(tc(s.en), s.ar, 'b')}${T(s.de, s.da, 'p')}<em>${nf(s.p)} ${T('SAR', 'ريال')}${T(s.unit[0], s.unit[1], 'small')}</em></div>`).join('');

const ready = C.cats.filter(c => !c.soon);
$('#mq').innerHTML = [...ready, ...ready].map(c => T(tc(c.en), c.ar)).join('');
const half = [...ready.slice(Math.ceil(ready.length / 2)), ...ready.slice(0, Math.ceil(ready.length / 2))].reverse();
$('#mq2').innerHTML = [...half, ...half].map(c => T(tc(c.en), c.ar)).join('');

let fam = C.fam[0].id;
const drawModels = () => {
  $('#fam').innerHTML = C.fam.map(f => `<button type="button" role="tab" data-f="${f.id}" aria-selected="${f.id === fam}">${T(tc(f.en), f.ar)}</button>`).join('');
  $('#models').innerHTML = C.cats.filter(c => c.f === fam).map((c, i) =>
    `<div class="m spot" style="animation-delay:${i * 45}ms"><b>${T(tc(c.en), c.ar)}${c.soon ? T('Coming Soon', 'قريبًا', 'span', 'soon') : ''}</b>${T(c.de, c.da, 'p')}</div>`).join('');
  applyText($('#business'));
  tabInd();
};
/* sliding indicator under the selected business-type tab */
const tabs = $('#fam');
function tabInd() {
  const b = tabs.querySelector('[aria-selected=true]');
  if (!b) return;
  tabs.style.setProperty('--tx', b.offsetLeft + 'px'); tabs.style.setProperty('--ty', b.offsetTop + 'px');
  tabs.style.setProperty('--tw', b.offsetWidth + 'px'); tabs.style.setProperty('--th', b.offsetHeight + 'px');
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

const priceTag = a => a.one ? `${nf(a.one)} ${T('SAR once', 'ريال مرة واحدة')}` : `+${nf(a.m)} ${T('SAR/mo', 'ريال/شهر')}`;
const intItem = a => `<li>${T(tc(a.en), a.ar, 'b')}<em>${priceTag(a)}</em>${T(a.de + (a.unit ? ` (${a.unit[0]})` : ''), a.da + (a.unit ? ` (${a.unit[1]})` : ''), 'small')}${a.soon ? T('Coming Soon', 'قريبًا', 'span', 'soon') : ''}</li>`;
const grp = ([gs, en, ar, ic]) => {
  const list = C.addons.filter(a => gs.includes(a.g) && a.kind === 'integration' || (gs.includes(a.g) && a.id === 'bio'));
  list.sort((x, y) => (x.soon ? 1 : 0) - (y.soon ? 1 : 0));
  return `<div class="grp spot rv"><div class="gh"><svg aria-hidden="true"><use href="#${ic}"/></svg>${T(en, ar, 'h3')}</div><ul>${list.map(intItem).join('')}</ul></div>`;
};
$('#ints').innerHTML = grp(INT_GROUPS[0]) + grp(INT_GROUPS[1]) + `<div style="display:grid;gap:16px">${grp(INT_GROUPS[2])}${grp(INT_GROUPS[3])}</div>`;

$('#addons').innerHTML = BUILD.map(([ids, en, ar]) => `${T(en, ar, 'h4')}<div class="opts">` + ids.filter(id => A[id] && !A[id].soon).map(id => {
  const a = A[id];
  return `<label class="opt"><input type="checkbox" id="a-${id}" data-id="${id}"><span>${T(tc(a.en), a.ar, 'b')}${T(a.de, a.da, 'small')}</span>` +
    `<em>${a.qty ? `<input type="number" id="q-${id}" data-q="${id}" min="1" max="99" value="1" inputmode="numeric" aria-label="${esc(a.en)}: how many" disabled>` : ''}+${nf(a.m)}</em></label>`;
}).join('') + '</div>').join('');

/* ---------- apps (22 Dec 2026, owner: show everything erppluss has, as an app grid): included apps = the Basic plan list
   above; every other app comes from the price list (A), so names, prices and "Coming Soon" stay in step with it ---------- */
const CATS = [['sales', 'Sales and Customers', 'المبيعات والعملاء'], ['fin', 'Finance and ZATCA', 'المالية وزاتكا'],
  ['inv', 'Inventory and Purchasing', 'المخزون والمشتريات'], ['mfg', 'Manufacturing and Quality', 'التصنيع والجودة'],
  ['ppl', 'People and Services', 'الموظفون والخدمات'], ['prod', 'Productivity', 'الإنتاجية']];
const APP_DEF = [
  {id: 'inv', c: 'sales', i: 'i-doc', inc: 1, en: 'Invoicing', ar: 'الفوترة',
    de: 'Sales invoices, quotations and returns, each with the ZATCA QR code.', da: 'فواتير المبيعات وعروض الأسعار والمرتجعات، كلها برمز QR لزاتكا.'},
  {id: 'pos', c: 'sales', i: 'i-pos', inc: 2, add: 'pos', en: 'Point of Sale', ar: 'نقاط البيع',
    de: 'Scan, sell and print the receipt. Cash, mada and cards, returns and a shift close with a cash count. Shop plans include one counter.',
    da: 'امسح وبِع واطبع الإيصال. نقدًا ومدى والبطاقات، والمرتجعات، وإغلاق الوردية مع جرد النقد. باقات المتاجر تشمل نقطة بيع واحدة.'},
  {id: 'crm', c: 'sales', i: 'i-crm', s: ['CRM', 'علاقات العملاء']},
  {id: 'sales', c: 'sales', i: 'i-tag'},
  {id: 'portal', c: 'sales', i: 'i-portal'},
  {id: 'acc', c: 'fin', i: 'i-book', inc: 1, en: 'Accounting', ar: 'المحاسبة',
    de: 'Payments, journal entries, customer and supplier statements, profit and loss and the balance sheet.',
    da: 'المدفوعات والقيود اليومية وكشوف حساب العملاء والموردين وقائمة الدخل والميزانية العمومية.'},
  {id: 'vat', c: 'fin', i: 'i-pct', inc: 1, en: 'VAT Return', ar: 'الإقرار الضريبي',
    de: 'VAT on sales and purchases added up for each period, ready to file.', da: 'ضريبة المبيعات والمشتريات محسوبة لكل فترة وجاهزة للتقديم.'},
  {id: 'zatca', c: 'fin', i: 'i-qr', s: ['ZATCA E‑Invoicing', 'فوترة زاتكا']},
  {id: 'acct', c: 'fin', i: 'i-bank'},
  {id: 'assets', c: 'fin', i: 'i-bldg'},
  {id: 'company', c: 'fin', i: 'i-bldg2'},
  {id: 'stk', c: 'inv', i: 'i-box', inc: 1, en: 'Inventory', ar: 'المخزون',
    de: 'Items, barcodes, price lists, transfers and stock counts, with no limit on branches or warehouses.',
    da: 'الأصناف والباركود وقوائم الأسعار والتحويلات والجرد، بلا حد للفروع أو المستودعات.'},
  {id: 'pur', c: 'inv', i: 'i-cart', inc: 1, en: 'Purchases and Expenses', ar: 'المشتريات والمصروفات', s: ['Purchasing', 'المشتريات'],
    de: 'Supplier bills and expenses with their VAT, and what you owe each supplier.', da: 'فواتير الموردين والمصروفات مع ضريبتها، وما عليك لكل مورد.'},
  {id: 'stock', c: 'inv', i: 'i-layers'},
  {id: 'buying', c: 'inv', i: 'i-clip'},
  {id: 'mfg', c: 'mfg', i: 'i-factory'},
  {id: 'subcon', c: 'mfg', i: 'i-swap'},
  {id: 'quality', c: 'mfg', i: 'i-medal', s: ['Quality', 'الجودة']},
  {id: 'maint', c: 'mfg', i: 'i-wrench', s: ['Maintenance', 'الصيانة']},
  {id: 'hr', c: 'ppl', i: 'i-id'},
  {id: 'bio', c: 'ppl', i: 'i-finger', s: ['Fingerprint', 'البصمة']},
  {id: 'projects', c: 'ppl', i: 'i-kanban', s: ['Projects', 'المشاريع']},
  {id: 'support', c: 'ppl', i: 'i-head', s: ['Support Desk', 'مكتب الدعم']},
  {id: 'dash', c: 'prod', i: 'i-chart', inc: 1, en: 'Live Dashboard', ar: 'اللوحة المباشرة',
    de: "Today's sales, money in, who owes you and your top items, on your phone.", da: 'مبيعات اليوم والمقبوضات ومن عليه مبالغ وأكثر الأصناف مبيعًا، على جوالك.'},
  {id: 'assistant', c: 'prod', i: 'i-spark'},
  {id: 'whatsapp', c: 'prod', i: 'i-wa', s: ['WhatsApp', 'واتساب']}
];
const APPS = APP_DEF.map(d => {
  const p = A[d.add || d.id];
  if (!d.inc && !p) return null;
  return {...d, en: d.en || tc(p.en), ar: d.ar || p.ar, de: d.de || p.de, da: d.da || p.da, soon: !d.inc && !!p.soon,
    m: p && p.m, one: !d.inc && p && p.one, add: d.inc === 1 ? '' : (d.add || d.id)};
}).filter(Boolean);
const addBox = p => !p.add || p.soon ? null : p.add === 'zatca' ? $('#o-zatca') : $(`#a-${p.add}`);
const appIco = p => `<span class="ai c-${p.c}"><svg aria-hidden="true"><use href="#${p.i}"/></svg>` +
  (p.inc === 1 ? '<b class="ainc" aria-hidden="true"><svg><use href="#i-ok"/></svg></b>' : '') + '</span>';
const appTag = p => p.soon ? T('Coming Soon', 'قريبًا', 'span', 'soon')
  : p.inc === 1 ? T('Included', 'ضمن الباقة', 'span', 'atag inc')
  : p.inc === 2 ? T('In Shop Plans', 'ضمن باقات المتاجر', 'span', 'atag inc')
  : p.one ? T(`${nf(p.one)} SAR once`, `${nf(p.one)} ريال مرة واحدة`, 'span', 'atag')
  : T(`+${nf(p.m)} SAR a month`, `+${nf(p.m)} ريال شهريًا`, 'span', 'atag');
const live = APPS.filter(p => !p.soon);
$('#a-n').textContent = live.length;
$('#agrid').innerHTML = live.map(p => `<a class="at" href="#app-${p.id}" data-app="${p.id}">${appIco(p)}` +
  `${T(p.s ? p.s[0] : p.en, p.s ? p.s[1] : p.ar, 'span', 'an')}${p.inc === 1 ? T(', included', '، ضمن الباقة', 'span', 'vh') : ''}</a>`).join('');
$('#a-all').innerHTML = CATS.map(([c, en, ar]) => `<div class="acat"><h3><i class="c-${c}" aria-hidden="true"></i>${T(en, ar)}</h3><div class="acards">` +
  APPS.filter(p => p.c === c).map(p => `<article class="ac" id="app-${p.id}">${appIco(p)}<div class="ah">${T(p.en, p.ar, 'h4')}${appTag(p)}</div>` +
    `${T(p.de, p.da, 'p')}${addBox(p) ? `<button type="button" class="aadd" data-add="${p.id}"></button>` : ''}</article>`).join('') + '</div></div>').join('') +
  `<a class="acon" href="#connect">${T('Payments, online stores, shipping and messages connect to erppluss too.', 'المدفوعات والمتاجر الإلكترونية والشحن والرسائل ترتبط أيضًا بنظام erppluss.')}` +
  `<b>${T('See Connections', 'شاهد الربط')}<svg class="fl" aria-hidden="true"><use href="#i-arr"/></svg></b></a>`;
const syncAdd = () => $$('.aadd').forEach(b => {
  const p = APPS.find(x => x.id === b.dataset.add), on = addBox(p).checked;
  b.classList.toggle('on', on);
  b.innerHTML = on ? `<svg aria-hidden="true"><use href="#i-ok"/></svg>${esc(w('a_in'))}` : esc(w(p.id === 'pos' ? 'a_pos' : 'a_add'));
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
  const b = e.target.closest('.aadd');
  if (!b) return;
  const box = addBox(APPS.find(x => x.id === b.dataset.add));
  if (!box.checked) { box.checked = true; box.dispatchEvent(new Event('change', {bubbles: true})); }
  syncAdd();
  const opt = box.closest('.opt');
  opt.scrollIntoView({block: 'center', behavior: RM ? 'auto' : 'smooth'});
  opt.classList.remove('flash'); void opt.offsetWidth; opt.classList.add('flash');
});
$('.pg').addEventListener('change', syncAdd);

/* ---------- mock-up: live sales ---------- */
const NAMES = [['Cash customer', 'عميل نقدي', 0], ['Al Noor Cafe', 'مقهى النور', 1], ['Cash customer', 'عميل نقدي', 0], ['Riyadh Grocers', 'بقالات الرياض', 1],
  ['Cash customer', 'عميل نقدي', 0], ['Bayt Al Qahwa', 'بيت القهوة', 1], ['Cash customer', 'عميل نقدي', 0], ['Al Safa Clinic', 'عيادة الصفا', 1]];
let seq = 1838, sales = 12480.5, money = 11920, invs = 86, ni = 0;
const amt = () => Math.round((12 + Math.random() * (Math.random() < .2 ? 900 : 160)) * 4) / 4;
const clock = d => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const row = (n, a, b2b) => `<li><b>${T(n[0], n[1])}</b><strong>${nf(a, 2)}</strong><small>INV-2026-0${seq}<em>${T(b2b ? 'Cleared' : 'Reported', b2b ? 'معتمدة' : 'مُبلّغة')}</em></small></li>`;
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
  toast.querySelector('b').textContent = w(n[2] ? 't_h2' : 't_h');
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
const calc = () => {
  const y = yearly(), k = y ? C.yearly : 1, lines = [];
  let sub = C.basic.monthly * k;
  lines.push({en: W.en.basic_l, ar: W.ar.basic_l, p: sub});
  $$('#addons input[type=checkbox]').forEach(cb => {
    const a = A[cb.dataset.id], q = $(`#q-${a.id}`);
    if (q) q.disabled = !cb.checked;
    if (!cb.checked) return;
    const n = q ? Math.max(1, Math.min(99, parseInt(q.value, 10) || 1)) : 1, p = a.m * n * k;
    sub += p; lines.push({en: tc(a.en) + (n > 1 ? ` × ${n}` : ''), ar: a.ar + (n > 1 ? ` × ${n}` : ''), p});
  });
  const vat = sub * C.vat / 100;
  const one = ($('#o-zatca').checked ? A.zatca.one : 0) + ($('#o-setup').checked ? C.services[0].p : 0);
  $('#sum-l').innerHTML = lines.map(l => `<li>${T(l.en, l.ar)}<b>${nf(l.p, 2)}</b></li>`).join('');
  applyText($('#sum-l'));
  $('#s-sub').textContent = `${nf(sub, 2)} ${w('sar')}`;
  $('#s-vat').textContent = `${nf(vat, 2)} ${w('sar')}`;
  $('#s-tot').textContent = `${nf(sub + vat, 2)} ${w('sar')}`;
  $('#s-per').textContent = w(y ? 'tot_y' : 'tot_m');
  $('#s-one-r').hidden = !one;
  $('#s-one').textContent = `${nf(one * 1.15, 2)} ${w('sar')}`;
  $('#p-basic').textContent = nf(C.basic.monthly * k);
  $('#p-per').textContent = w(y ? 'yr' : 'mo');
  const msg = [w('wa_plan'), `${w('basic_l')} (${w(y ? 'bill_y' : 'bill_m')})`,
    ...lines.slice(1).map(l => `+ ${l[lang]}`),
    `${w(y ? 'tot_y' : 'tot_m')}: ${nf(sub + vat, 2)} ${w('sar')} (${w('incl')})`,
    one ? `${w('once')}: ${nf(one * 1.15, 2)} ${w('sar')} (${w('incl')})` : ''].filter(Boolean).join('\n');
  $('#send').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  plan = {y, lines, sub, vat, one}; planWa = msg;
};
$('.pg').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.q) { const cb = $(`#a-${t.dataset.q}`); if (!cb.checked) cb.checked = true; }
  if (t.id === 'a-subcon' && t.checked) $('#a-mfg').checked = true;
  if (t.id === 'a-mfg' && !t.checked) $('#a-subcon').checked = false;
  calc();
});
$('.pg').addEventListener('change', calc);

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
  vat: '#dm-vat', cr: '#dm-cr', bno: '#dm-bno', street: '#dm-street', district: '#dm-district', zip: '#dm-zip'};
const ERRM = {phone: 'bad_phone', email: 'bad_email', vat: 'bad_vat', cr: 'bad_cr', bno: 'bad_bno', zip: 'bad_zip'};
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
  const p = plan, V = W[L], sar = v => `${nf(v, 2)} ${V.sar}`;
  return [[`${V.basic_l} (${V[p.y ? 'bill_y' : 'bill_m']})`, sar(p.lines[0].p)], ...p.lines.slice(1).map(l => [`+ ${l[L]}`, sar(l.p)]),
    [V.bvat, sar(p.sub)], [`${V[p.y ? 'tot_y' : 'tot_m']} (${V.incl})`, sar(p.sub + p.vat)],
    ...(p.one ? [[`${V.once} (${V.incl})`, sar(p.one * 1.15)]] : [])];
};
const planText = L => planRows(L).map(([a, b]) => `${a}: ${b}`).join('\n');
const dmPlan = () => {
  $('#dm-plan').hidden = !withPlan;
  if (withPlan && plan) $('#dm-pl').innerHTML = planRows(lang).map(([a, b]) => `<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('');
};
/* which fields the dialog shows: Book a Demo, or the quotation request as Company / Individual (in this order) */
const mode = () => withPlan ? (dmCt === 'individual' ? 'ind' : 'co') : 'demo';
const box = k => k === 'addr' ? $('#dm-addr') : $(DF[k] || {type: '#dm-type', novat: '#dm-novat'}[k]).closest('label');
const ORDER = {demo: ['name', 'org', 'city', 'phone', 'email', 'type'],
  co: ['org', 'vat', 'cr', 'novat', 'addr', 'bno', 'street', 'district', 'city', 'zip', 'name', 'phone', 'email', 'type'],
  ind: ['name', 'phone', 'type']};
const novatSync = () => { const n = $('#dm-novat').checked; $('#dm-vat').disabled = n; $('#dm-vatw').classList.toggle('off', n); if (n) $('#dm-vat').classList.remove('bad'); };
const dmMode = () => {
  const m = mode(), on = ORDER[m], co = m === 'co', g = $('#dm-g');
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
      add('d_coN', dv('org')); add('d_vat', $('#dm-novat').checked ? w('d_novat') : dv('vat')); add('d_cr', dv('cr'));
      add('d_addr', ['bno', 'street', 'district', 'city', 'zip'].map(k => dv(k)).filter(Boolean).join(lang === 'ar' ? '، ' : ', '));
    }
    add('d_name', dv('name'));
    if (m === 'co') add('d_email', dv('email'));
  }
  const text = [withPlan ? planWa : w('wa_demo'), ...(who.length ? ['', ...who] : [])].join('\n');
  $('#dm-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
};
const dmBody = () => {
  const m = mode(), b = new URLSearchParams({kind: withPlan ? 'plan' : 'demo'});
  const keys = m === 'demo' ? ['name', 'org', 'city', 'phone', 'email']
    : m === 'co' ? ['name', 'phone', 'org', 'vat', 'cr', 'bno', 'street', 'district', 'city', 'zip', 'email'] : ['name', 'phone'];
  keys.forEach(k => b.set(k, ERRM[k] && k !== 'email' ? ascii(dv(k)) : dv(k)));
  if (withPlan) b.set('ctype', dmCt);
  if (m === 'co' && $('#dm-novat').checked) { b.set('novat', '1'); b.set('vat', ''); }
  b.set('btype', $('#dm-type').value); b.set('plan', withPlan && plan ? planText('en') : ''); b.set('notes', $('#dm-notes').value.trim());
  b.set('lang', lang); b.set('src', SRC); b.set('website', $('#dm-web').value);
  return b;
};
/* the first field that is missing or wrong, in the order of the form: [field, message] */
const dmCheck = () => {
  const m = mode(), n = digs(dv('phone')).length, short = k => dv(k).length < 2;
  if (m === 'demo') {
    for (const k of ['name', 'org', 'city']) if (short(k)) return [k, 'need'];
    if (n < 9 || n > 15) return ['phone', 'bad_phone'];
    return dv('email') && !emailOk(dv('email')) ? ['email', 'bad_email'] : null;
  }
  if (m === 'co') {
    if (short('org')) return ['org', 'need'];
    if (!$('#dm-novat').checked && !/^3\d{13}3$/.test(digs(dv('vat')))) return ['vat', 'bad_vat'];
    if (digs(dv('cr')).length !== 10) return ['cr', 'bad_cr'];
    if (digs(dv('bno')).length !== 4) return ['bno', 'bad_bno'];
    for (const k of ['street', 'district', 'city']) if (short(k)) return [k, 'need'];
    if (digs(dv('zip')).length !== 5) return ['zip', 'bad_zip'];
  }
  if (short('name')) return ['name', 'need'];
  if (n < 9 || n > 15) return ['phone', 'bad_phone'];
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
  const empty = ORDER[mode()].find(k => DF[k] && !dv(k) && !$(DF[k]).disabled);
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
  else if (r && DF[r.err] && !box(r.err).hidden) bad(r.err, ERRM[r.err] || 'need');
  else if (r && r.err === 'ctype') dmSay('bad_type', {c: 'bad'});
  else { dmSay('fail', {c: 'bad'}); nudge($('#dm-wa')); }
  dmState();
});
$('#dm-x').addEventListener('click', () => dm.close());
dm.addEventListener('click', e => { if (e.target === dm) dm.close(); });
$$('[data-wa]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openDemo(false); }));
$('#req').addEventListener('click', () => openDemo(true));

/* ---------- enquiry (22 Dec 2026): name, mobile, e-mail and the question are required -> a Lead in erppluss ---------- */
const EF = {name: '#e-name', phone: '#e-phone', email: '#e-email', org: '#e-org', notes: '#e-msg'};
let eBusy = false, eSt = null;
const ev = k => $(EF[k]).value.trim();
const eBody = () => new URLSearchParams({kind: 'enquiry', name: ev('name'), phone: ascii(ev('phone')), email: ev('email'), org: ev('org'),
  notes: ev('notes'), lang, src: SRC, website: $('#e-web').value});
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
  if (n < 9 || n > 15) return bad('phone', 'bad_phone');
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
  (root || document).querySelectorAll('[data-en]').forEach(e => { e.textContent = e.dataset[lang]; });
}
const setLang = l => {
  lang = l;
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(e => { const k = e.dataset.t; e.textContent = l === 'ar' ? (AR[k] ?? EN[k]) : EN[k]; });
  $('#lang span').textContent = w('lang');
  applyText();
  const demo = `https://wa.me/${WA}?text=${encodeURIComponent(w('wa_demo'))}`;
  $$('[data-wa]').forEach(a => { a.href = demo; });
  calc();
  $$('[data-ph]').forEach(e => { e.placeholder = w(e.dataset.ph); });
  drawTypes(); dmPlan(); dmMode(); dmWa(); dmDraw(); eWa(); eDraw(); eState(); appsLang();
  tabInd();
  try { localStorage.setItem('erpl_lang', l); } catch (e) {}
};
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
    const f = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), {threshold: .6});
  nums.forEach(el => cio.observe(el));
}
/* key figures from the price list */
$('#st-price').dataset.n = $('#st-price').textContent = C.basic.monthly;
$('#st-users').dataset.n = $('#st-users').textContent = C.basic.users;
$('#st-types').dataset.n = $('#st-types').textContent = ready.length;
addEventListener('resize', tabInd, {passive: true});
if (document.fonts && document.fonts.ready) document.fonts.ready.then(tabInd);

drawModels();
setLang(lang);
requestAnimationFrame(() => tabs.classList.add('ready'));
addEventListener('claude:export', e => e.detail.setRows('#models', C.cats.map(c => ({Type: c[lang] || c.en, Group: (C.fam.find(f => f.id === c.f) || {})[lang], Details: lang === 'ar' ? c.da : c.de, Status: c.soon ? w('soon') : ''}))));
}
