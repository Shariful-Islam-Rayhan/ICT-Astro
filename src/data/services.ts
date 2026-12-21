export interface ServiceItem {
  index: string;
  title: string;
  sla: string;
  desc: string;
  scope: string;
}

export const SERVICES: ServiceItem[] = [
  { index: '01', title: 'Technology Consulting', sla: 'Advisory', desc: 'Architecture reviews, vendor-neutral RFP specifications, and IT modernization roadmaps.', scope: 'CXO & IT Audits' },
  { index: '02', title: 'Infrastructure Enablement', sla: 'Turnkey', desc: 'End-to-end server rooms, racks, switching, wireless, cabling, and security rollouts.', scope: 'On-Site Dubai/UAE' },
  { index: '03', title: 'Custom SLAs & AMC', sla: 'NBD / 4-Hr', desc: 'Annual Maintenance Contracts covering hardware, networks, CCTV, and enterprise software.', scope: '24/7 Optional' },
  { index: '04', title: 'IT Resource Outsourcing', sla: 'Dedicated', desc: 'Resident L1/L2/L3 engineers, network specialists, and project managers embedded in your team.', scope: 'Monthly / Annual' },
  { index: '05', title: '24/7 Monitoring & Support', sla: 'Always On', desc: 'Proactive NOC alerting, firewall health tracking, patching, and rapid remote remediation.', scope: 'Remote + Field' },
  { index: '06', title: 'Vendor & Team Training', sla: 'Certified', desc: 'Admin workshops for Microsoft 365, Fortinet, ORing switches, and security awareness.', scope: 'Classroom / Virtual' },
  { index: '07', title: 'Software Development', sla: 'Agile', desc: 'Custom internal portals, ERP integrations, IoT dashboards, and workflow automation APIs.', scope: 'Web & Cloud' },
  { index: '08', title: 'Web Development', sla: 'Edge Fast', desc: 'High-speed Astro/React enterprise websites engineered for Google SEO and AI discoverability.', scope: 'SEO + AEO Ready' },
  { index: '09', title: 'Digital Growth & SEO', sla: 'Retainer', desc: 'Technical SEO, structured Schema.org, Google Business Profile, and B2B lead funnels.', scope: 'UAE & GCC' },
  { index: '10', title: 'Design & Deployment', sla: 'Project', desc: 'Detailed HLD/LLD blueprints followed by staged commissioning and acceptance testing.', scope: 'Zero Downtime' },
  { index: '11', title: 'Integration & Migration', sla: 'Zero Loss', desc: 'Mailbox, identity, storage, firewall, and branch consolidations with rollback safety.', scope: 'Cloud & Hybrid' },
  { index: '12', title: 'Enterprise Email & Security', sla: '99.9% SLA', desc: 'Exchange Online, SPF/DKIM/DMARC deliverability, archiving, and anti-phishing protection.', scope: 'Managed Tenant' },
];
