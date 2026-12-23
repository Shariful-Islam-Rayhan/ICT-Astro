import { CLIENTS } from './company';

export interface ClientProfile {
  slug: string;
  name: string;
  sector: string;
  sectorGroup: 'Energy & Industry' | 'Finance & Legal' | 'Mobility & Real Estate' | 'Telecom, Media & Retail';
  logo: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  sectorOverview: string;
  engineeringFocus: string[];
  solutionSlugs: string[];
  serviceSlugs: string[];
  partnerSlugs: string[];
  emirateSlug: string;
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapGroup(sector: string): ClientProfile['sectorGroup'] {
  const s = sector.toLowerCase();
  if (/cool|energy|power|industr|cable|agritec/.test(s)) return 'Energy & Industry';
  if (/financ|bank|payment|legal|law|intellectual/.test(s)) return 'Finance & Legal';
  if (/transport|port|maritime|real estate|construct|hospitality|destination/.test(s)) return 'Mobility & Real Estate';
  return 'Telecom, Media & Retail';
}

function mapDefaults(group: ClientProfile['sectorGroup']) {
  if (group === 'Energy & Industry') {
    return {
      emirateSlug: 'abu-dhabi',
      solutionSlugs: ['industrial-iot', 'enterprise-networking-solutions', 'firewall-security-fortinet-uae'],
      serviceSlugs: ['network-design-deployment-uae', 'it-amc-custom-sla-dubai', 'it-infrastructure-enablement-uae'],
      partnerSlugs: ['oring', 'bivocom', 'fortinet', 'cisco'],
      engineeringFocus: [
        'Harsh-environment industrial Ethernet & fiber rings (-40°C to +75°C)',
        'OT/IT firewall segmentation and resilient site-to-site telemetry',
        'Extended-temperature optical transceivers and redundant UPS protection',
        'SLA-driven preventive maintenance across UAE industrial zones',
      ],
    };
  }
  if (group === 'Finance & Legal') {
    return {
      emirateSlug: 'dubai',
      solutionSlugs: ['cyber-security', 'microsoft-365-deployment-uae', 'cloud-backup-disaster-recovery'],
      serviceSlugs: ['enterprise-email-security-dmarc-uae', 'it-amc-custom-sla-dubai', 'cloud-server-migration-uae'],
      partnerSlugs: ['microsoft', 'fortinet', 'veeam', 'easydmarc'],
      engineeringFocus: [
        'Zero Trust identity, MFA, Conditional Access & DLP governance',
        'DMARC, SPF & DKIM anti-spoofing hardening for corporate domains',
        'Immutable off-site backups with scheduled restore verification',
        'Confidential advisory, endpoint EDR & rapid Dubai SLA support',
      ],
    };
  }
  if (group === 'Mobility & Real Estate') {
    return {
      emirateSlug: 'dubai',
      solutionSlugs: ['structured-cabling', 'wireless', 'video-surveillance'],
      serviceSlugs: ['it-infrastructure-enablement-uae', 'it-project-management-uae', 'it-amc-custom-sla-dubai'],
      partnerSlugs: ['cisco', 'oring', 'crestron', 'synology'],
      engineeringFocus: [
        'High-density Wi-Fi 6E/7 coverage across campuses, yards & guest spaces',
        'Certified Cat6A copper, OS2 fiber backbones & dressed MDF/IDF racks',
        'Enterprise IP CCTV surveillance, switching & long-term RAID storage',
        'Turnkey project coordination for multi-site UAE developments',
      ],
    };
  }
  return {
    emirateSlug: 'dubai',
    solutionSlugs: ['enterprise-networking-solutions', 'video-conferencing-meeting-rooms', 'managed-it-support'],
    serviceSlugs: ['it-amc-custom-sla-dubai', '24-7-noc-monitoring-support-dubai', 'it-staffing-resident-engineers-dubai'],
    partnerSlugs: ['microsoft', 'cisco', 'hpe', 'crestron'],
    engineeringFocus: [
      'Always-on multi-branch SD-WAN connectivity & dual-ISP failover',
      'Modern video conference meeting rooms & hybrid collaboration tools',
      '24/7 proactive NOC monitoring, patching & rapid remote helpdesk',
      'Lifecycle hardware supply, licensing optimization & local UAE delivery',
    ],
  };
}

function makeTitle(name: string, sector: string): string {
  const clean = `${name} — ${sector} IT | ICT Dubai`;
  if (clean.length <= 60) return clean;
  const shorter = `${name} | UAE Client Showcase | ICT Dubai`;
  if (shorter.length <= 60) return shorter;
  return `${name.slice(0, 34).trim()} | ICT Dubai Client`;
}

function makeDesc(name: string, sector: string): string {
  const base = `ICT International LLC enterprise track record in the ${sector} sector — serving organizations like ${name} across Dubai and the UAE.`;
  if (base.length <= 155) return base;
  return `Enterprise IT solutions & hardware supply for UAE ${sector} organizations including ${name}. Delivered from Dubai HQ.`;
}

export const CLIENTS_DATA: ClientProfile[] = CLIENTS.map((c) => {
  const slug = toSlug(c.name);
  const sectorGroup = mapGroup(c.sector);
  const defaults = mapDefaults(sectorGroup);
  return {
    slug,
    name: c.name,
    sector: c.sector,
    sectorGroup,
    logo: c.logo,
    seoTitle: makeTitle(c.name, c.sector),
    seoDescription: makeDesc(c.name, c.sector),
    keywords: `${c.name} UAE IT partner, ${c.sector} IT solutions Dubai, enterprise IT track record UAE, ICT International clients`,
    sectorOverview: `Our enterprise track record includes supporting organizations in ${c.sector} such as ${c.name}. From Business Bay, Dubai HQ — backed by dedicated UAE engineering teams across all 7 Emirates — ICT International LLC supplies authorized hardware, resilient networking, cybersecurity hardening, and SLA-managed support tailored to demanding ${c.sector.toLowerCase()} environments.`,
    ...defaults,
  };
});

export const CLIENT_SECTOR_GROUPS: ('All' | ClientProfile['sectorGroup'])[] = [
  'All',
  'Energy & Industry',
  'Finance & Legal',
  'Mobility & Real Estate',
  'Telecom, Media & Retail',
];

export function getClientBySlug(slug: string): ClientProfile | undefined {
  return CLIENTS_DATA.find((c) => c.slug === slug);
}
