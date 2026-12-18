const TRANSLATIONS = {
  en: {
    _title: 'Naormala — Web Platforms, Custom Software & Atlassian Cloud Apps',
    _desc:
      'Independent software studio in Tbilisi, Georgia building custom websites, web platforms, and business software — alongside zero-egress Confluence Cloud apps on Atlassian Forge.',
    skip_link: 'Skip to content',
    nav_portfolio: 'Portfolio',
    nav_services: 'Services',
    nav_apps: 'Apps',
    nav_security: 'Security',
    nav_contact: 'Contact',
    nav_cta: 'Get in touch',
    hero_eyebrow: 'SOFTWARE STUDIO · TBILISI, GEORGIA',
    hero_title: 'Software built with architectural precision.',
    hero_subtitle:
      'Naormala is an independent studio building custom websites, web platforms, and business software — alongside our own Confluence Cloud apps designed to keep customer data inside Atlassian.',
    hero_cta_work: 'View Live Projects',
    hero_cta_apps: 'Our Confluence Apps',
    hero_cta_order: 'Order a Project',
    m1_lbl: 'Live Websites',
    m2_lbl: 'Apps in Review',
    m3_lbl: 'External App Servers',
    chip_1_t: 'IN PRODUCTION',
    chip_1: '3 live web platforms',
    chip_2_t: 'CONFLUENCE CLOUD',
    chip_2: '2 apps in review',
    tel_1: '01 / WEB PLATFORMS',
    tel_2: '02 / CUSTOM SOFTWARE',
    tel_3: '03 / AI & AUTOMATION',
    port_index: '01 / PORTFOLIO',
    port_title: 'Selected Web Projects',
    port_desc: 'Real, publicly accessible websites and platforms designed and built by Naormala.',
    p1_tag: 'Certification Portal',
    p1_status: 'Live · Test mode',
    p1_desc:
      'Architect certification portal for the Georgian Institute of Professional Certification, featuring an architect registry, applicant portal, and AI assistant.',
    visit_site: 'Visit gipc.org.ge',
    p2_tag: 'Exam & Learning Platform',
    p2_status: 'Live',
    p2_desc:
      'Certification exam preparation platform with theoretical and practical simulations, searchable question bank, building-code video lessons, normative PDFs, and job board.',
    visit_gipc: 'Visit gipc.ge',
    p3_tag: 'Architecture Studio',
    p3_status: 'Live',
    p3_desc:
      'CAD-inspired website for a Tbilisi architectural design, 3D visualization, Decree No. 41 regulatory assessment, and Energy Performance Certificate (EPC) practice.',
    visit_archub: 'Visit archub.ge',
    srv_index: '02 / SERVICES',
    srv_title: 'Custom Development & Engineering',
    srv_desc:
      'We design, engineer, and ship fast websites, specialized web platforms, and internal software tailored to real workflows.',
    srv_1_t: 'Websites & Web Platforms',
    srv_1_d:
      'Responsive company websites, public registries, certification and exam-simulation platforms, and customer portals designed with clean typography, strong performance, and maintainable architecture.',
    t_portals: 'Portals & Registries',
    t_exams: 'Exam Simulations',
    t_corp: 'Corporate Websites',
    t_ai: 'AI Assistants',
    srv_2_t: 'Custom Business Software',
    srv_2_d:
      'Internal workflow systems, document tracking, compliance dashboards, automation tools, and structured CSV/PDF reporting built around how your team actually works.',
    srv_3_t: 'AI & Workflow Automation',
    srv_3_d:
      'Domain-specific AI assistants, automated notifications, data processing, and API integrations built to fit directly into your existing websites and internal systems.',
    proc_title: 'How We Deliver',
    proc_note: 'DIRECT · FOUNDER-LED',
    proc_founder:
      'Founded and led by George Lotishvili in Tbilisi. You work directly with the builder who designs, writes, tests, and maintains your project — no account managers or hand-offs.',
    st_1_t: 'Scope & Spec',
    st_1_d: 'Clear structure, user roles, and edge cases agreed up front.',
    st_2_t: 'Build & Verify',
    st_2_d: 'Clean code, automated checks, and real-world security review.',
    st_3_t: 'Launch & Support',
    st_3_d: 'Production deployment, DNS/HTTPS setup, and ongoing maintenance.',
    apps_index: '03 / OWN PRODUCTS · ATLASSIAN MARKETPLACE PARTNER',
    apps_title: 'Atlassian Cloud Apps',
    apps_desc:
      'Our own governance and compliance apps built natively for Confluence Cloud. Both qualify for Runs on Atlassian — zero external backends, no AI data sharing, and strict server-side permission checks.',
    badge_review: 'In Marketplace Review',
    zoom_hint: 'Click to enlarge',
    pi_sub: 'CONFLUENCE CLOUD · FREE UP TO 10 USERS · PAID VIA ATLASSIAN',
    pi_summary:
      'Track every policy change across linked work instructions and SOPs with material vs. editorial assessments, version-proven verifications, and single-snapshot CSV audit trails.',
    pi_f1: 'Separate material rule changes from editorial tweaks atomically across up to 200 linked instructions.',
    pi_f2: 'Server-verified “Updated” confirmations checked against live publication timestamps, or reasoned “No change needed”.',
    pi_f3: 'Cross-space Policies dashboard, personal task queue, and RFC 4180 formula-safe Status & History CSV exports.',
    pi_f4: 'Never modifies page bodies (only optional @mention comments), zero external egress, and automated 7-day GDPR personal data reporting and erasure.',
    pap_sub: 'CONFLUENCE CLOUD · FREE UP TO 10 USERS · PAID VIA ATLASSIAN',
    pap_summary:
      'Lightweight, version-locked page approval workflows for Confluence Cloud with review expiry dates, a space-level approvals dashboard, and exportable audit history.',
    pap_f1: 'Version-locked approvals that clearly mark pages as outdated whenever a new version is published.',
    pap_f2: 'Live status badge directly under the Confluence page title plus configurable review expiry dates.',
    pap_f3: 'Space-level “Page Approvals” dashboard with instant search and status filters; per-page Audit Log with CSV export.',
    pap_f4: 'Only 4 minimal scopes: 3 read-only Confluence scopes plus the app’s own storage — never modifies Confluence page bodies.',
    btn_overview: 'View Documentation',
    link_guide: 'Guide',
    link_privacy: 'Privacy',
    link_eula: 'EULA',
    link_support: 'Support',
    sec_index: '04 / ARCHITECTURE & SECURITY',
    sec_title: 'Built for strict data isolation.',
    sec_desc:
      'Every Confluence Cloud app we build runs exclusively inside Atlassian’s infrastructure — no external compute, no outbound network egress, and no third-party data processors.',
    diag_boundary: 'ATLASSIAN CLOUD BOUNDARY · RUNS ON ATLASSIAN',
    dk_1: 'CLIENT',
    dk_2: 'COMPUTE',
    dk_3: 'STORAGE',
    dk_4: 'EXTERNAL',
    da_enc: 'encrypted',
    diag_blocked: '✕ NO EXTERNAL TRAFFIC',
    an_1: 'Confluence User',
    an_1d: 'Native Forge UI Kit',
    an_2: 'Forge Runtime',
    an_2d: 'Server-side validation',
    an_3: 'Forge Hosted KVS',
    an_3d: 'Encrypted at rest',
    an_4: 'External Servers & AI',
    an_4d: 'Blocked by manifest — no domains declared',
    sec_1_t: 'Zero External Egress',
    sec_1_d: 'No external servers, databases, analytics trackers, or sub-processors are declared or called by our Forge apps.',
    sec_2_t: 'Atlassian-Managed Encryption',
    sec_2_d: 'All workflow and audit records stay encrypted in transit and at rest inside Forge hosted storage.',
    sec_3_t: 'Live User Permissions',
    sec_3_d: 'Every Confluence REST call runs strictly as the signed-in user via <code>api.asUser()</code> — never <code>asApp()</code>.',
    sec_4_t: 'GDPR & Audit Controls',
    sec_4_d: 'Deletion workflows and CSV audit exports in both apps; formula-safe CSV and automated 7-day GDPR reporting in Policy Impact.',
    cnt_index: '05 / CONTACT & SUPPORT',
    cnt_title: 'Start a conversation.',
    cnt_desc:
      'For discussing a custom website or software project, Atlassian app support, or security and GDPR inquiries.',
    btn_copy: 'Copy',
    btn_copied: 'Copied',
    btn_copy_fail: 'Select email',
    cnt_hours_val: 'MON–FRI · 10:00–18:00 GMT+4',
    cnt_loc_val: 'TBILISI, GEORGIA',
    cnt_btn: 'Send an Email',
    cnt_docs_label: 'APP SUPPORT DOCS',
    cnt_note: 'For security reports or GDPR erasure requests, please include the app name in the subject line.',
    footer_copy: '© 2026 Naormala · George Lotishvili · Tbilisi, Georgia',
    f_site_priv: 'Site Privacy',
    f_pi_priv: 'Policy Impact Privacy',
    f_pi_eula: 'Policy Impact EULA',
    f_pap_priv: 'Page Approval Pro Privacy',
    f_pap_eula: 'Page Approval Pro EULA',
  },
  ka: {
    _title: 'Naormala — ვებ-პლატფორმები, პროგრამები და Atlassian Cloud აპები',
    _desc:
      'დამოუკიდებელი სტუდია თბილისში. ვამზადებთ საიტებს, ვებ-პლატფორმებსა და ბიზნეს-პროგრამებს, ასევე ვქმნით საკუთარ Confluence Cloud აპებს.',
    skip_link: 'შინაარსზე გადასვლა',
    nav_portfolio: 'პორტფოლიო',
    nav_services: 'სერვისები',
    nav_apps: 'აპები',
    nav_security: 'უსაფრთხოება',
    nav_contact: 'კონტაქტი',
    nav_cta: 'დაგვიკავშირდით',
    hero_eyebrow: 'პროგრამული უზრუნველყოფის სტუდია · თბილისი',
    hero_title: 'პროგრამები და საიტები არქიტექტურული სიზუსტით.',
    hero_subtitle:
      'Naormala დამოუკიდებელი სტუდიაა თბილისში. ვამზადებთ თანამედროვე საიტებს, ვებ-პლატფორმებსა და ბიზნეს-პროგრამებს — ასევე ვქმნით საკუთარ Confluence Cloud აპებს, სადაც მონაცემები სრულად Atlassian-ში რჩება.',
    hero_cta_work: 'პროექტების ნახვა',
    hero_cta_apps: 'ჩვენი Confluence აპები',
    hero_cta_order: 'პროექტის შეკვეთა',
    m1_lbl: 'მოქმედი საიტი',
    m2_lbl: 'აპი განხილვაში',
    m3_lbl: 'გარე სერვერი (აპებში)',
    chip_1_t: 'მოქმედია',
    chip_1: '3 რეალური ვებ-საიტი',
    chip_2_t: 'CONFLUENCE CLOUD',
    chip_2: '2 აპი განხილვაში',
    tel_1: '01 / ვებ-პლატფორმები',
    tel_2: '02 / ბიზნეს-პროგრამები',
    tel_3: '03 / AI და ავტომატიზაცია',
    port_index: '01 / პორტფოლიო',
    port_title: 'შესრულებული ვებ-პროექტები',
    port_desc: 'Naormala-ს მიერ შექმნილი და ამჟამად საჯაროდ მოქმედი ვებ-საიტები და პლატფორმები.',
    p1_tag: 'სასერტიფიკაციო პორტალი',
    p1_status: 'მოქმედია · სატესტო',
    p1_desc:
      'საქართველოს პროფესიული სერტიფიცირების ინსტიტუტის არქიტექტორთა სერტიფიცირების პორტალი — რეესტრით, მომხმარებლის კაბინეტითა და AI ასისტენტით.',
    visit_site: 'გადასვლა gipc.org.ge',
    p2_tag: 'საგამოცდო პლატფორმა',
    p2_status: 'მოქმედია',
    p2_desc:
      'სასერტიფიკაციო გამოცდის მოსამზადებელი პლატფორმა — თეორიული და პრაქტიკული სიმულაციებით, კითხვების ბაზით, ვიდეო გაკვეთილებით, ნორმატიული PDF-ებით და ვაკანსიებით.',
    visit_gipc: 'გადასვლა gipc.ge',
    p3_tag: 'არქიტექტურული სტუდია',
    p3_status: 'მოქმედია',
    p3_desc:
      'CAD-სტილის საიტი თბილისის არქიტექტურული პროექტირების, 3D ვიზუალიზაციის, 41-ე დადგენილების შეფასებისა და ენერგოეფექტურობის სერტიფიცირების სტუდიისთვის.',
    visit_archub: 'გადასვლა archub.ge',
    srv_index: '02 / სერვისები',
    srv_title: 'საიტებისა და პროგრამების დამზადება',
    srv_desc:
      'ვქმნით სწრაფ ვებ-საიტებს, სპეციალიზებულ ვებ-პლატფორმებს და რეალურ სამუშაო პროცესებზე მორგებულ შიდა პროგრამებს.',
    srv_1_t: 'საიტები და ვებ-პლატფორმები',
    srv_1_d:
      'ადაპტური კორპორატიული საიტები, პროფესიული რეესტრები, სასერტიფიკაციო და საგამოცდო პლატფორმები, მომხმარებლის კაბინეტები — სუფთა ტიპოგრაფიითა და საიმედო არქიტექტურით.',
    t_portals: 'პორტალები და რეესტრები',
    t_exams: 'გამოცდის სიმულაცია',
    t_corp: 'კორპორატიული საიტები',
    t_ai: 'AI ასისტენტები',
    srv_2_t: 'ინდივიდუალური ბიზნეს-პროგრამები',
    srv_2_d:
      'შიდა სამუშაო პროცესების სისტემები, დოკუმენტების აღრიცხვა, შესაბამისობის დაფები, ავტომატიზაცია და CSV/PDF რეპორტინგი.',
    srv_3_t: 'ავტომატიზაცია და AI ინტეგრაციები',
    srv_3_d:
      'თემატური AI ასისტენტები, ავტომატური შეტყობინებები, მონაცემთა დამუშავება და API ინტეგრაციები, მორგებული თქვენს საიტებსა და შიდა სისტემებზე.',
    proc_title: 'როგორ ვმუშაობთ',
    proc_note: 'პირდაპირ · დამფუძნებელთან',
    proc_founder:
      'სტუდიას თბილისში ხელმძღვანელობს გიორგი ლოთიშვილი. კომუნიკაცია გაქვთ უშუალოდ იმ ადამიანთან, ვინც აპროექტებს, აწყობს და უვლის თქვენს პროექტს — შუამავლების გარეშე.',
    st_1_t: 'გეგმა და სტრუქტურა',
    st_1_d: 'თავიდანვე ვთანხმდებით ფუნქციონალზე, როლებსა და დეტალებზე.',
    st_2_t: 'აწყობა და შემოწმება',
    st_2_d: 'სუფთა კოდი, ავტომატური ტესტები და უსაფრთხოების გადამოწმება.',
    st_3_t: 'გაშვება და მხარდაჭერა',
    st_3_d: 'განთავსება, დომენი/HTTPS და შემდგომი ტექნიკური მომსახურება.',
    apps_index: '03 / საკუთარი პროდუქტები · ATLASSIAN MARKETPLACE პარტნიორი',
    apps_title: 'Atlassian Cloud აპები',
    apps_desc:
      'ჩვენი საკუთარი მართვისა და შესაბამისობის ინსტრუმენტები Confluence Cloud-ისთვის. ორივე სრულად Atlassian Forge-ის შიგნით მუშაობს — გარე სერვერის, AI გაზიარებისა და ზედმეტი უფლებების გარეშე.',
    badge_review: 'Marketplace-ის განხილვაშია',
    zoom_hint: 'დააწკაპუნეთ გასადიდებლად',
    pi_sub: 'CONFLUENCE CLOUD · 10 მომხმარებლამდე უფასო · PAID VIA ATLASSIAN',
    pi_summary:
      'აკონტროლეთ პოლიტიკის ყოველი ცვლილება დაკავშირებულ სამუშაო ინსტრუქციებზე — არსებითი და სარედაქციო ცვლილებების გამიჯვნით, ვერსიით დადასტურებული გადამოწმებითა და CSV აუდიტით.',
    pi_f1: 'არსებითი წესის ცვლილებებისა და სარედაქციო შესწორებების გამიჯვნა 200-მდე დაკავშირებულ ინსტრუქციაზე.',
    pi_f2: 'სერვერზე გადამოწმებული „განახლებულია“ სტატუსი (პუბლიკაციის დროით) ან დასაბუთებული „ცვლილება არ სჭირდება“.',
    pi_f3: 'საერთო Policies დაფა, პირადი დავალებების სია და RFC 4180 უსაფრთხო Status/History CSV ექსპორტი.',
    pi_f4: 'გვერდის ტექსტს არასდროს ცვლის (მხოლოდ არასავალდებულო @mention კომენტარი), მონაცემების გარე გატანის გარეშე და ავტომატური 7-დღიანი GDPR ანგარიშგებით.',
    pap_sub: 'CONFLUENCE CLOUD · 10 მომხმარებლამდე უფასო · PAID VIA ATLASSIAN',
    pap_summary:
      'მსუბუქი, ვერსიაზე მიბმული გვერდების დამტკიცების სისტემა Confluence Cloud-ისთვის — ვადის გასვლის კონტროლით, სივრცის დაფითა და აუდიტის CSV ექსპორტით.',
    pap_f1: 'ვერსიაზე მიბმული დამტკიცება — ახალი რედაქტირებისთანავე გვერდი ავტომატურად მოინიშნება მოძველებულად.',
    pap_f2: 'მიმდინარე სტატუსის ბეჯი გვერდის სათაურის ქვეშ და გადახედვის ვადების კონფიგურაცია.',
    pap_f3: 'სივრცის „Page Approvals“ დაფა სწრაფი ძებნითა და ფილტრებით; კონკრეტული გვერდის Audit Log-იდან CSV ექსპორტით.',
    pap_f4: 'მხოლოდ 4 მინიმალური უფლება: 3 წასაკითხი Confluence უფლება და აპის საკუთარი საცავი — გვერდის შინაარსს არასდროს ცვლის.',
    btn_overview: 'დოკუმენტაცია',
    link_guide: 'ინსტრუქცია',
    link_privacy: 'კონფიდენციალურობა',
    link_eula: 'EULA',
    link_support: 'მხარდაჭერა',
    sec_index: '04 / არქიტექტურა და უსაფრთხოება',
    sec_title: 'მონაცემთა მკაცრი იზოლაცია.',
    sec_desc:
      'ჩვენი ყოველი Confluence Cloud აპი მუშაობს მხოლოდ Atlassian-ის ინფრასტრუქტურაში — გარე სერვერის, გამავალი ქსელური კავშირისა და მესამე მხარის სერვისების გარეშე.',
    diag_boundary: 'ATLASSIAN CLOUD საზღვარი · RUNS ON ATLASSIAN',
    dk_1: 'მომხმარებელი',
    dk_2: 'დამუშავება',
    dk_3: 'საცავი',
    dk_4: 'გარე სისტემა',
    da_enc: 'დაშიფრული',
    diag_blocked: '✕ გარე კავშირი დაბლოკილია',
    an_1: 'Confluence მომხმარებელი',
    an_1d: 'Native Forge UI Kit',
    an_2: 'Forge Runtime',
    an_2d: 'სერვერული ვალიდაცია',
    an_3: 'Forge საცავი (KVS)',
    an_3d: 'დაშიფრული შენახვა',
    an_4: 'გარე სერვერები და AI',
    an_4d: 'მანიფესტით დაბლოკილია',
    sec_1_t: 'მონაცემები გარეთ არ გადის',
    sec_1_d: 'Forge აპებს არ აქვთ გამოცხადებული ან გამოძახებული გარე სერვერები, ბაზები ან ტრეკერები.',
    sec_2_t: 'Atlassian-ის დაშიფვრა',
    sec_2_d: 'ყველა სამუშაო და აუდიტის ჩანაწერი დაშიფრულია გადაცემისას და შენახვისას Forge საცავში.',
    sec_3_t: 'მომხმარებლის რეალური უფლებები',
    sec_3_d: 'ყველა Confluence მოთხოვნა სრულდება შესული მომხმარებლის სახელით (<code>api.asUser()</code> — <code>asApp()</code>-ის გარეშე).',
    sec_4_t: 'GDPR და აუდიტი',
    sec_4_d: 'წაშლის პროცესები და CSV აუდიტის ექსპორტი ორივე აპში; ფორმულა-უსაფრთხო CSV და ავტომატური 7-დღიანი GDPR ანგარიშგება Policy Impact-ში.',
    cnt_index: '05 / კონტაქტი და მხარდაჭერა',
    cnt_title: 'დავიწყოთ საუბარი.',
    cnt_desc:
      'ახალი საიტისა და პროგრამის შესაკვეთად, Atlassian აპების მხარდაჭერისთვის ან უსაფრთხოების/GDPR საკითხებზე.',
    btn_copy: 'კოპირება',
    btn_copied: 'დაკოპირდა',
    btn_copy_fail: 'მონიშნეთ ელფოსტა',
    cnt_hours_val: 'ორშ–პარ · 10:00–18:00 GMT+4',
    cnt_loc_val: 'თბილისი, საქართველო',
    cnt_btn: 'მოგვწერეთ ელფოსტაზე',
    cnt_docs_label: 'აპების მხარდაჭერა',
    cnt_note: 'უსაფრთხოების შეტყობინების ან GDPR წაშლის მოთხოვნისას სათაურში მიუთითეთ აპის სახელი.',
    footer_copy: '© 2026 Naormala · გიორგი ლოთიშვილი · თბილისი, საქართველო',
    f_site_priv: 'საიტის კონფიდენციალურობა',
    f_pi_priv: 'Policy Impact კონფიდენციალურობა',
    f_pi_eula: 'Policy Impact EULA',
    f_pap_priv: 'Page Approval Pro კონფიდენციალურობა',
    f_pap_eula: 'Page Approval Pro EULA',
  },
};

const HTML_KEYS = new Set(['sec_3_d']);
let currentLang = 'en';
let copyTimer = null;

function applyLanguage(lang, updateUrl) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  currentLang = lang;
  document.documentElement.lang = lang;
  if (dict._title) document.title = dict._title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict._desc) metaDesc.setAttribute('content', dict._desc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = dict[key];
    if (val === undefined) return;
    if (HTML_KEYS.has(key)) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  if (updateUrl && window.history && window.history.replaceState) {
    try {
      const url = new URL(window.location.href);
      if (lang === 'ka') url.searchParams.set('lang', 'ka');
      else url.searchParams.delete('lang');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    } catch (_) {}
  }

  try {
    localStorage.setItem('naormala_lang', lang);
  } catch (_) {}
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  // A local file preview has no web server to resolve directory indexes.
  if (window.location.protocol === 'file:' && btn.tagName === 'A') {
    btn.href = new URL('index.html', btn.href).href;
  }
  btn.addEventListener('click', (e) => {
    const lang = btn.getAttribute('data-lang');
    try {
      localStorage.setItem('naormala_lang', lang);
    } catch (_) {}
    if (btn.tagName === 'BUTTON') {
      e.preventDefault();
      applyLanguage(lang, true);
    }
  });
});

// Copy email with fallback
const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
const emailLink = document.getElementById('email-link');

function showCopyFeedback(key) {
  if (!copyBtn) return;
  const text = TRANSLATIONS[currentLang][key] || TRANSLATIONS.en[key];
  copyBtn.textContent = text;
  if (copyStatus) copyStatus.textContent = text;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyBtn.textContent = TRANSLATIONS[currentLang].btn_copy;
    if (copyStatus) copyStatus.textContent = '';
  }, 2000);
}

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const value = 'support@naormala.com';
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch (_) {}

    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
    }

    if (ok) {
      showCopyFeedback('btn_copied');
    } else {
      if (emailLink && window.getSelection) {
        const range = document.createRange();
        range.selectNodeContents(emailLink);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      showCopyFeedback('btn_copy_fail');
    }
  });
}

// Header scroll state
const header = document.getElementById('site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Active nav link on scroll
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const trackedSections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && trackedSections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
  );
  trackedSections.forEach((sec) => navObserver.observe(sec));
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 160) navLinks.forEach((a) => a.classList.remove('active'));
    },
    { passive: true }
  );
}

// Mobile menu drawer (Escape + desktop resize cleanup)
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (menuToggle && mobileMenu) {
  const closeMenu = (restoreFocus) => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
    if (restoreFocus) menuToggle.focus();
  };
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    mobileMenu.hidden = open;
  });
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => closeMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.hidden) closeMenu(true);
  });
  const desktopMq = window.matchMedia('(min-width: 1025px)');
  const onDesktopChange = (e) => {
    if (e.matches && !mobileMenu.hidden) closeMenu(false);
  };
  if (desktopMq.addEventListener) desktopMq.addEventListener('change', onDesktopChange);
  else if (desktopMq.addListener) desktopMq.addListener(onDesktopChange);
}

// Lightbox for app screenshots (with focus trap & background inert)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const bgRegions = Array.from(document.querySelectorAll('header, main, footer'));
let lastZoomTrigger = null;

if (lightbox && lightboxImg && lightboxClose) {
  const setBackgroundInert = (state) => {
    document.body.classList.toggle('lightbox-open', state);
    bgRegions.forEach((el) => {
      try {
        el.inert = state;
      } catch (_) {}
      if (state) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute('src');
    setBackgroundInert(false);
    if (lastZoomTrigger) lastZoomTrigger.focus();
    lastZoomTrigger = null;
  };

  document.querySelectorAll('.zoom-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-zoom-src');
      if (!src) return;
      lastZoomTrigger = btn;
      lightboxImg.src = src;
      lightboxImg.alt = btn.getAttribute('data-zoom-alt') || '';
      lightbox.hidden = false;
      setBackgroundInert(true);
      lightboxClose.focus();
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      lightboxClose.focus();
    }
  });
}

// Subtle cursor border spotlight on light bento/showcase cards
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.spotlight').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

// Scroll reveal (progressive enhancement: content stays visible if script.js fails)
const reveals = document.querySelectorAll('.reveal:not(.is-visible)');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const vh = window.innerHeight || 900;
  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.96) {
      el.classList.add('is-visible');
    }
  });
  document.documentElement.classList.add('js-ready');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
}

// Old shared links should load the localized HTML, including its metadata and privacy link.
currentLang = document.documentElement.lang === 'ka' ? 'ka' : 'en';
const requestedLang = new URLSearchParams(window.location.search).get('lang');
if ((requestedLang === 'ka' || requestedLang === 'en') && requestedLang !== currentLang) {
  const languageLink = document.querySelector(`a.lang-btn[data-lang="${requestedLang}"]`);
  const target = new URL(languageLink.href);
  target.search = window.location.search;
  target.searchParams.delete('lang');
  target.hash = window.location.hash;
  window.location.replace(target.href);
}
