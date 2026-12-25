const FOUNDED_YEAR = 2017;
const YEARS_ACTIVE = Math.max(9, new Date().getFullYear() - FOUNDED_YEAR);

export const COMPANY = {
  legalName: 'I C T INTERNATIONAL L.L.C',
  shortName: 'ICT International',
  slogan: "Unlocking Tomorrow's Technology Today",
  motto: 'Brace for Digital Life',
  tagline: 'Enterprise IT infrastructure, global hardware distribution, and authorized exam delivery — engineered in Business Bay, Dubai since 2017.',
  mission: 'Our mission is to deliver top-quality, personable, and reliable technology services while always paying close attention to the details that matter most.',
  vision: 'Our vision is to lead the way in transforming businesses through cutting-edge, dependable technology solutions.',
  leadershipQuote: 'At ICT International, we are dedicated to making technology work for you, today and tomorrow.',
  domain: 'https://ict-international.ae',
  foundedYear: FOUNDED_YEAR,
  registeredDate: '11/03/2017',
  registeredLabel: 'Established 2017',
  experienceYears: `${YEARS_ACTIVE}+`,
  experienceLabel: `${YEARS_ACTIVE}+ Years of Digital & IT Engineering Experience (Since 2017)`,
  managingDirector: 'Mr. Syed Kamal Wasti',
  office: 'Office 206, Sobha Ivory 1, Al Asayel St',
  district: 'Business Bay, Dubai',
  poBox: 'P.O. Box 122621, United Arab Emirates',
  parcelId: '346-578',
  fullAddress: 'Office 206, Sobha Ivory 1, Al Asayel St, Business Bay, Dubai, P.O. Box 122621, UAE',
  tel: '+971 4 221 6756',
  telHref: 'tel:+97142216756',
  whatsapp: '+971 52 124 6594',
  whatsappHref: 'https://wa.me/971521246594?text=Hello%20ICT%20International%2C%20I%20would%20like%20to%20request%20a%20UAE%20quote.',
  facebookHref: 'https://www.facebook.com/ictintl',
  linkedinHref: 'https://www.linkedin.com/company/ictintl/posts/?feedView=all',
  fax: '+971 4 221 9699',
  email: 'contact@ict-international.ae',
  emailHref: 'mailto:contact@ict-international.ae',
  salesEmail: 'sales@ict-international.ae',
  salesEmailHref: 'mailto:sales@ict-international.ae',
  mapsHref: 'https://maps.app.goo.gl/mPPRVWX55rvamNKA7',
  gmbReviewHref: 'https://maps.app.goo.gl/zVRWW4iVstoWRTst8',
  gmbReviewsTabHref: 'https://www.google.com/maps/place/ICT+International+LLC+(IT+Consultant+%26+Test+Center)/@25.1794098,55.2692845,1727m/data=!3m1!1e3!4m8!3m7!1s0x3e5f427c36263c49:0x733a67d162176e6d!8m2!3d25.179405!4d55.2718648!9m1!1b1!16s%2Fg%2F11c6rjyjt2',
  workingHours: 'Monday – Friday · 9:00 AM – 6:00 PM GST (Testing schedules vary by exam slot)',
  geo: { lat: 25.1846, lng: 55.2644 },
} as const;

export const CORE_PRACTICES = [
  'Information Technology Consulting & Strategy',
  'Enterprise Hardware & Communication Systems Supply',
  'Computer Networks Design & Implementation',
  'Cyber Security & Data Protection Services',
  'Data Center, Cloud & Systems Housing',
  'Internet, Email & Collaboration Support',
  'Structured Cabling & Optical Infrastructure',
  'Telecom, 5G Gateways & Industrial IoT Supply',
  'Technical Training & Authorized Exam Delivery',
];

export const OUTSOURCING_SPECIALTIES = [
  { num: '01', title: 'Software Development', desc: 'Custom line-of-business software, portals, and enterprise integrations.' },
  { num: '02', title: 'Business Process Outsourcing (BPO)', desc: 'Operational support desks and managed back-office workflows.' },
  { num: '03', title: 'IT Staffing Solutions', desc: 'Resident L1–L3 engineers, admins, and specialists embedded on-site.' },
  { num: '04', title: 'Consulting & Advisory Services', desc: 'Vendor-neutral architecture reviews, audits, and RFP scoping.' },
  { num: '05', title: 'Mobile App Development', desc: 'Cross-platform enterprise companion apps connected to cloud APIs.' },
  { num: '06', title: 'DevOps', desc: 'CI/CD automation, cloud resilience, observability, and deployment pipelines.' },
  { num: '07', title: 'UI/UX Design', desc: 'Clean, accessible product interfaces tailored for business adoption.' },
  { num: '08', title: 'Project Management', desc: 'Structured rollout governance, vendor coordination, and commissioning.' },
];

export const KEY_METRICS = [
  { value: `${YEARS_ACTIVE}+ Yrs`, label: 'Digital Experience', detail: 'Established in Dubai, 2017' },
  { value: '30+', label: 'Technology Partners', detail: 'Microsoft, Fortinet, Cisco, HPE' },
  { value: '6', label: 'Distribution Brands', detail: 'Caltor, Zilk, ORing, Bivocom, NPCOM, Eoptolink' },
  { value: '4', label: 'Exam Portals', detail: 'Pearson VUE, PSI, Meazure, ICAI' },
];

export const CLIENTS = [
  { name: 'Empower', sector: 'District Cooling & Energy', logo: '/assets/clients/empower.webp' },
  { name: 'American Express', sector: 'Financial Services', logo: '/assets/clients/american-express.webp' },
  { name: 'ABB', sector: 'Power & Automation', logo: '/assets/clients/abb.webp' },
  { name: 'Linxon', sector: 'Power Grid Substations', logo: '/assets/clients/linxon.webp' },
  { name: 'Abu Dhabi Mobility', sector: 'Smart Transport', logo: '/assets/clients/abu-dhabi-mobility.webp' },
  { name: 'Emirates Steel Arkan', sector: 'Heavy Industry', logo: '/assets/clients/emirates-steel-arkan.webp' },
  { name: 'Arada', sector: 'Real Estate & Communities', logo: '/assets/clients/arada.webp' },
  { name: 'Radisson Blu', sector: 'Hospitality & AV', logo: '/assets/clients/radisson-blu.webp' },
  { name: 'Elmec (Siemens Agents)', sector: 'Industrial Engineering', logo: '/assets/clients/elmec.webp' },
  { name: 'TAMAS', sector: 'Construction & Projects', logo: '/assets/clients/tamas.webp' },
  { name: 'Elsewedy Electric', sector: 'Energy & Cables', logo: '/assets/clients/elsewedy.webp' },
  { name: 'Walkers', sector: 'Legal & Advisory', logo: '/assets/clients/walkers.webp' },
  { name: 'Blue Waters', sector: 'Destination & Hospitality', logo: '/assets/clients/blue-waters.webp' },
  { name: 'Workz', sector: 'Connected Tech & IoT', logo: '/assets/clients/workz.webp' },
  { name: 'PJS', sector: 'Engineering Services', logo: '/assets/clients/pjs.webp' },
  { name: 'COSCO Shipping', sector: 'Ports & Maritime Logistics', logo: '/assets/clients/cosco.webp' },
  { name: 'Abra', sector: 'Retail Environments', logo: '/assets/clients/abra.webp' },
  { name: 'SABA IP', sector: 'Intellectual Property', logo: '/assets/clients/saba-ip.webp' },
  { name: 'BLUSH', sector: 'Lifestyle & Retail', logo: '/assets/clients/blush.webp' },
  { name: 'AES', sector: 'Industrial Services', logo: '/assets/clients/aes.webp' },
  { name: 'Eversheds Sutherland', sector: 'Global Law Practice', logo: '/assets/clients/eversheds.webp' },
  { name: 'ONPASSIVE', sector: 'Digital Platforms', logo: '/assets/clients/onpassive.webp' },
  { name: 'e&', sector: 'Telecom & Digital', logo: '/assets/clients/e-and.webp' },
  { name: 'Pepsi-Cola', sector: 'FMCG & Beverage', logo: '/assets/clients/pepsi.webp' },
  { name: '7 Production', sector: 'Media & Broadcast', logo: '/assets/clients/seven-prod.webp' },
  { name: 'Kotak Mahindra Bank', sector: 'Banking', logo: '/assets/clients/kotak.webp' },
  { name: 'Areeba', sector: 'Payments & FinTech', logo: '/assets/clients/areeba.webp' },
  { name: 'MCB', sector: 'Banking', logo: '/assets/clients/mcb.webp' },
  { name: 'JAG', sector: 'Jabeli Agritec Group', logo: '/assets/clients/jag.webp' },
  { name: 'HBL', sector: 'Banking & Finance', logo: '/assets/clients/hbl.webp' },
];

export const CASE_STUDIES = [
  {
    index: 'CS-01',
    client: 'Energy & District Cooling',
    title: 'Harsh-Environment Industrial Ring Network',
    summary: 'Deployed DIN-rail managed PoE switches and optical SFP uplinks engineered for continuous operation in elevated UAE plant-room temperatures.',
    stack: ['ORing IGS-9812GP', 'NPCOM SFP-10G', 'O-Ring <30ms'],
    outcome: 'Sub-30ms ring recovery · -40°C to 75°C rated',
  },
  {
    index: 'CS-02',
    client: 'Multi-Site Corporate Enterprise',
    title: 'Zero-Trust Microsoft 365 & Edge Security Migration',
    summary: 'Consolidated legacy email and branch firewalls into Exchange Online, Defender for Endpoint, Intune MDM, and centralized SD-WAN security policies.',
    stack: ['Microsoft 365', 'Fortinet NGFW', 'Intune & Defender'],
    outcome: 'Zero downtime cutover · Unified MFA & DLP',
  },
  {
    index: 'CS-03',
    client: 'Smart Mobility & Remote Telemetry',
    title: '5G Industrial Edge Gateway Telemetry Rollout',
    summary: 'Connected distributed field cabinets and roadside assets to central SCADA dashboards over encrypted dual-SIM 5G/4G VPN tunnels.',
    stack: ['Bivocom TG465', 'Cellular VPN', 'MQTT / Modbus'],
    outcome: 'Dual-carrier failover · Central fleet telemetry',
  },
];

export const WORKFLOW_STEPS = [
  { step: '01', title: 'Consult', desc: 'Site survey, UAE requirement review, and workload assessment with Business Bay engineers.' },
  { step: '02', title: 'Architect', desc: 'High-availability topology diagrams, BOM selection, and licensing optimization.' },
  { step: '03', title: 'Supply Hardware', desc: 'Authorized sourcing of Caltor, Zilk, ORing, Bivocom, NPCOM, servers, firewalls, and optics.' },
  { step: '04', title: 'Deploy', desc: 'Rack build, zero-downtime migration, testing, commissioning, and as-built handover docs.' },
  { step: '05', title: '24/7 SLA', desc: 'Annual maintenance contracts (AMC), proactive monitoring, patching, and rapid support.' },
];

export const HOME_FAQS = [
  {
    q: 'Are you an official supplier for Caltor, Zilk, ORing, Bivocom, and NPCOM in Dubai & UAE?',
    a: 'Yes. ICT International LLC distributes and supplies Caltor.ai enterprise AI engineering, Zilk.ai automation platforms, ORing industrial switches/routers, Bivocom 5G/4G gateways, and NPCOM optical transceivers across Dubai, Abu Dhabi, Sharjah, and the GCC. Click any brand logo in our Distribution section to visit the official manufacturer site, or request UAE pricing directly via our Contact page.',
  },
  {
    q: 'How long has ICT International LLC been operating in Dubai?',
    a: `ICT International LLC was established in Dubai in 2017 and brings ${YEARS_ACTIVE}+ years of digital experience delivering enterprise IT solutions, hardware distribution, outsourcing, and authorized certification testing from Business Bay.`,
  },
  {
    q: 'How do I book an exam at your Business Bay Authorized Testing Center?',
    a: 'All exam scheduling is completed directly on the official delivery partner portals: Pearson VUE (pearsonvue.com), PSI Exams (psiexams.com), Meazure Learning (assessments.meazurelearning.com/registration), or ICAI (icai.org). Select ICT International LLC in Business Bay, Dubai as your test center, and arrive 30 minutes early with valid original photo IDs.',
  },
  {
    q: 'Do you provide full Microsoft 365, Azure, Defender, and Copilot implementation?',
    a: 'Yes. Our Microsoft practice covers Microsoft 365 licensing and deployment, Exchange Online migrations, Teams Voice & Rooms, Azure infrastructure & backup, Defender security hardening, Intune endpoint management, and Copilot readiness assessments.',
  },
  {
    q: 'Can procurement engineers request one consolidated quote for multiple SKUs?',
    a: 'Yes. Send your multi-brand model numbers, BOQ spreadsheet, or software seat count via our Contact page (/contact/), email sales@ict-international.ae, or WhatsApp +971 52 124 6594 for a single consolidated UAE tender quotation.',
  },
  {
    q: 'Why do enterprises choose ICT International among the best IT companies in Dubai?',
    a: `Established in Business Bay in 2017 (${YEARS_ACTIVE}+ years of digital experience), ICT International combines global industrial distribution (Caltor, Zilk, ORing, Bivocom, NPCOM), 35+ partner ecosystems including Microsoft, Fortinet, Cisco, and HPE, accountable 24/7 SLAs, 30+ major enterprise clients, and an Authorized Testing Center under one roof.`,
  },
  {
    q: 'What is the ICT AI Agent (/ai-agent/) and does it cost anything?',
    a: 'The ICT AI Agent is our free workspace designed to help engineers, IT managers, and exam candidates quickly compare industrial switches (including live oringnet.com product lookups), plan Microsoft deployments, check testing ID rules, or request quotations.',
  },
  {
    q: 'Does ICT International deliver IT solutions and hardware outside Dubai (Abu Dhabi, Sharjah & GCC)?',
    a: 'Yes. While our headquarters and Authorized Testing Center are in Business Bay, Dubai, we deliver industrial hardware, enterprise licensing, structured cabling, on-site deployment, and SLA/AMC support across Abu Dhabi, Al Ain, Sharjah, Ajman, Ras Al Khaimah, and GCC export projects.',
  },
  {
    q: 'Why choose ORing, Bivocom, and NPCOM industrial hardware for UAE extreme heat environments?',
    a: 'ORing switches (-40°C to +75°C, EN50155 railway & IEC 61850-3 substation certified), Bivocom 5G/4G industrial gateways, and NPCOM extended-temperature (-40°C to +85°C) optical transceivers are built specifically for outdoor cabinets, substations, district cooling plants, and harsh GCC deployments where standard office hardware fails.',
  },
  {
    q: 'How can procurement teams request a formal UAE quotation or tender BOM?',
    a: 'Email your BOQ, model numbers, or software seat count directly to sales@ict-international.ae, message us on WhatsApp at +971 52 124 6594, or submit your project brief via /contact/ for same-business-day quotation routing.',
  },
];
