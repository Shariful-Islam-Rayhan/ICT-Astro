export interface ExamPartner {
  slug: string;
  name: string;
  logo: string;
  badge: string;
  portalUrl: string;
  portalLabel: string;
  summary: string;
  categories: string[];
  bookingNote: string;
}

export const EXAM_PARTNERS: ExamPartner[] = [
  {
    slug: 'pearson-vue',
    name: 'Pearson VUE',
    logo: '/assets/testing/pearson.webp',
    badge: 'Authorized Test Center',
    portalUrl: 'https://www.pearsonvue.com',
    portalLabel: 'Book at Pearson VUE',
    summary: 'Global leader in IT, cloud, cybersecurity, project management, finance, and academic computer-based certification exams.',
    categories: ['Microsoft (AZ / SC / MS)', 'Cisco (CCNA / CCNP)', 'AWS & CompTIA', 'Fortinet NSE', 'VMware & PMI', 'Finance & Academic'],
    bookingNote: 'Create or sign into your Pearson VUE account, choose your exam program, and select ICT International LLC — Business Bay, Dubai.',
  },
  {
    slug: 'psi-exams',
    name: 'PSI Exams',
    logo: '/assets/testing/psi.webp',
    badge: 'Authorized Delivery Site',
    portalUrl: 'https://www.psiexams.com',
    portalLabel: 'Book at PSI Exams',
    summary: 'Proctored corporate, licensing, technical, cloud-native, and regulatory credentialing assessments delivered in a quiet test room.',
    categories: ['Linux & Kubernetes (CKA/CKAD)', 'Corporate Licensing', 'Cyber & Cloud Certifications', 'Regulatory Assessments', 'Academic Proctoring'],
    bookingNote: 'Schedule and reschedule directly inside your PSI candidate portal. Bring exact matching name ID as registered.',
  },
  {
    slug: 'meazure-learning',
    name: 'Meazure Learning',
    logo: '/assets/testing/meazure.webp',
    badge: 'Authorized Exam Center',
    portalUrl: 'https://assessments.meazurelearning.com/registration',
    portalLabel: 'Book at Meazure Learning',
    summary: 'Professional credentialing, certification boards, healthcare, and institutional assessments via Notice-to-Schedule (NTS).',
    categories: ['Certification Boards', 'Healthcare Credentials', 'Institutional Exams', 'Professional Designations', 'Notice-to-Schedule (NTS)'],
    bookingNote: 'Use your sponsor NTS or eligibility code on the Meazure Learning registration portal to reserve a Dubai Business Bay seat.',
  },
  {
    slug: 'icai',
    name: 'ICAI',
    logo: '/assets/testing/icai.webp',
    badge: 'Authorized Exam Center',
    portalUrl: 'https://www.icai.org/',
    portalLabel: 'Visit ICAI Portal',
    summary: 'The Institute of Chartered Accountants of India — official proctored Chartered Accountancy examinations and professional assessments delivered in Dubai.',
    categories: ['CA Foundation & Intermediate', 'CA Final Examinations', 'Post-Qualification Courses', 'Professional Accounting Boards'],
    bookingNote: 'Register for your examination and verify your Dubai test center assignment directly on the official ICAI portal (icai.org).',
  },
];

export const CANDIDATE_CHECKLIST = [
  'Arrive 30 minutes before your scheduled appointment time for check-in.',
  'Carry two valid forms of original ID (Primary: Emirates ID or valid Passport matching exact registration spelling).',
  'Digital copies or photocopies of IDs are not accepted by Pearson VUE, PSI, Meazure, or ICAI rules.',
  'Store phones, smartwatches, wallets, bags, and notes inside our locked candidate lockers before entering.',
  'Center Location: Office 206, Sobha Ivory 1, Al Asayel St, Business Bay, Dubai (easy taxi & parking access).',
];
