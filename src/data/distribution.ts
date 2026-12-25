export interface SkuItem {
  code: string;
  name: string;
  category: string;
  keySpecs: string;
  rating: string;
  availability: 'UAE Stock' | '3–5 Days' | 'Order Based' | 'SaaS / Project';
}

export interface DistributionBrand {
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  officialUrl: string;
  domainLabel: string;
  originTag: string;
  summary: string;
  description: string;
  highlights: string[];
  categories: string[];
  skus: SkuItem[];
  verticals: string[];
}

export const DISTRIBUTION_BRANDS: DistributionBrand[] = [
  {
    slug: 'caltor-ai',
    name: 'Caltor.ai',
    shortName: 'Caltor',
    logo: '/assets/brands/caltor.webp',
    officialUrl: 'https://caltor.ai/',
    domainLabel: 'caltor.ai',
    originTag: 'Enterprise AI & Forward-Deployed Engineering',
    summary: 'Enterprise AI practices covering AI strategy, data platforms, custom copilots, adoption, managed AI operations, and forward-deployed engineering.',
    description: 'Caltor.ai delivers production-grade AI transformation beyond proofs-of-concept. Through ICT International, UAE organizations gain local engagement management, data residency alignment, and forward-deployed engineers embedded directly with business teams.',
    highlights: [
      'Production-first AI engineering with measurable ROI and governance guardrails',
      'Secure data platform architecture aligned with UAE data protection expectations',
      'Custom enterprise copilots, workflow automation, and RAG knowledge systems',
      'Ongoing AI FinOps, model evaluation, and managed reliability operations',
    ],
    categories: [
      'Enterprise AI Strategy & Roadmaps',
      'Data & Platform Engineering',
      'Forward-Deployed AI Engineering',
      'Customer AI & Support Automation',
      'Enterprise Adoption & Enablement',
      'Finance, Governance & Managed AI Ops',
    ],
    skus: [
      { code: 'CALTOR-STRAT', name: 'AI Readiness & Strategy Sprint', category: 'Advisory', keySpecs: 'Use-Case Matrix · Security & Governance Plan', rating: '4-Week Sprint', availability: 'SaaS / Project' },
      { code: 'CALTOR-FDE', name: 'Forward-Deployed AI Engineering Pod', category: 'Engineering', keySpecs: 'Custom LLM Workflows · API & ERP Integration', rating: 'Dedicated Pod', availability: 'SaaS / Project' },
      { code: 'CALTOR-DATA', name: 'Modern Data & RAG Platform Build', category: 'Data Platform', keySpecs: 'Vector Pipelines · RBAC · Audit Logging', rating: 'UAE Cloud', availability: 'SaaS / Project' },
      { code: 'CALTOR-OPS', name: 'Managed AI Operations & FinOps', category: 'Managed Ops', keySpecs: 'Latency / Eval Monitoring · Cost Guardrails', rating: '24/7 SLA', availability: 'SaaS / Project' },
    ],
    verticals: ['Enterprise Operations', 'Government & Semi-Gov', 'Logistics & Aviation', 'Healthcare & Finance'],
  },
  {
    slug: 'zilk-ai',
    name: 'Zilk.ai',
    shortName: 'Zilk',
    logo: '/assets/brands/zilk.webp',
    officialUrl: 'https://zilk.ai/',
    domainLabel: 'zilk.ai',
    originTag: 'AI Network Automation & Security Analytics',
    summary: 'Zilk NMS Pro, ZSAT security assessment, NWOS Analyzer, ForceCharge, Multicast Analyzer, and 450+ network/AI engineering services.',
    description: 'Zilk.ai combines autonomous network operations, deep security posture audits, and specialist engineering catalogs into one modern platform. ICT International brings Zilk.ai platforms and engineering delivery to UAE enterprise networks and telecom teams.',
    highlights: [
      'Zilk NMS Pro unifies topology discovery, SLA tracking, and predictive fault detection',
      'ZSAT automated vulnerability & security assessment for rapid compliance audits',
      'NWOS Analyzer & Multicast Analyzer accelerate root-cause network troubleshooting',
      'Backed by 450+ structured network, security, and AI operational service modules',
    ],
    categories: [
      'Zilk NMS Pro (AI Network Management)',
      'ZSAT Security Assessment Platform',
      'NWOS Analyzer & Configuration Audit',
      'ForceCharge Billing & Usage Ops',
      'Multicast Analyzer & QoS Telemetry',
      '450+ Network & AI Engineering Services',
    ],
    skus: [
      { code: 'ZILK-NMS-PRO', name: 'Zilk NMS Pro Platform License', category: 'NMS / AIOps', keySpecs: 'Auto-Discovery · Topology · Alert Correlation', rating: 'Enterprise', availability: 'SaaS / Project' },
      { code: 'ZILK-ZSAT', name: 'ZSAT Security Assessment Suite', category: 'Security Audit', keySpecs: 'Vulnerability Scans · Compliance Reporting', rating: 'Zero-Touch', availability: 'SaaS / Project' },
      { code: 'ZILK-NWOS', name: 'NWOS Analyzer & Diagnostics', category: 'Analytics', keySpecs: 'Multi-Vendor OS Audit · Drift Detection', rating: 'Automated', availability: 'SaaS / Project' },
      { code: 'ZILK-MCAST', name: 'Multicast Analyzer Telemetry', category: 'Observability', keySpecs: 'Real-Time Stream Health · Jitter Metrics', rating: 'NOC Ready', availability: 'SaaS / Project' },
    ],
    verticals: ['Telecom NOCs', 'Banking & FinTech', 'Enterprise Campuses', 'Managed Service Providers'],
  },
  {
    slug: 'oring',
    name: 'ORing Industrial Networking',
    shortName: 'ORing',
    logo: '/assets/brands/oring.webp',
    officialUrl: 'https://oringnet.com/',
    domainLabel: 'oringnet.com',
    originTag: 'Industrial Ethernet & OT Security',
    summary: 'Hardened DIN-rail managed switches, EN50155 railway & IEC 61850-3 substation networking, PoE+, media converters, and cellular VPN routers.',
    description: 'ORing engineers mission-critical industrial networking hardware built for extreme UAE ambient heat, electrical noise, and continuous uptime. ICT International supplies full ORing switch series, serial device servers, wireless APs, and OT security platforms with local pre-sales engineering.',
    highlights: [
      '-40°C to +75°C wide-temperature hardware rated for GCC substations and outdoor cabinets',
      'O-Ring & O-Chain redundancy protocols delivering sub-30ms self-healing failover',
      'Certified EN50155 railway, IEC 61850-3 power substation, and UL/CE industrial compliance',
      'Local UAE BOM sizing, PoE power-budget calculations, and fiber SFP pairing',
    ],
    categories: [
      'L2/L3 Managed & Unmanaged Switches',
      'Industrial PoE / PoE+ Switches',
      'EN50155 Railway Networking',
      'IEC 61850-3 Substation Switches',
      'Serial Device Servers & Media Converters',
      'Cellular VPN Routers & M2M Gateways',
      'Industrial Wireless AP / Client',
      'OT Security & Network Management',
    ],
    skus: [
      { code: 'IGS-9812GP', name: 'Managed Gigabit PoE+ DIN-Rail Switch', category: 'PoE Switch', keySpecs: '8× 10/100/1000T PoE+ · 4× 1G/2.5G SFP', rating: '-40°C ~ 75°C', availability: 'UAE Stock' },
      { code: 'IES-3080-M12', name: 'EN50155 Railway Managed Switch', category: 'Railway', keySpecs: '8× M12 Fast/Gigabit · IP40/IP67 options', rating: 'EN50155', availability: '3–5 Days' },
      { code: 'RGS-P9000', name: 'IEC 61850-3 Substation Rack Switch', category: 'Substation', keySpecs: 'Modular Layer 2/3 · Dual Redundant PSU', rating: 'IEC 61850-3', availability: 'Order Based' },
      { code: 'IRG-5440+', name: 'Industrial Dual-SIM LTE VPN Router', category: 'Cellular', keySpecs: '4× GbE LAN · RS-232/485 · IPsec/OpenVPN', rating: '-40°C ~ 70°C', availability: 'UAE Stock' },
      { code: 'IDS-312L', name: 'Serial-to-Ethernet Device Server', category: 'Serial / OT', keySpecs: '1× RS-232/422/485 · Modbus TCP/RTU', rating: '15kV ESD', availability: 'UAE Stock' },
      { code: 'IGP-1082GP', name: 'Unmanaged Industrial PoE+ Switch', category: 'Unmanaged', keySpecs: '8× GbE PoE+ · 2× SFP Fiber Uplinks', rating: '240W Budget', availability: 'UAE Stock' },
    ],
    verticals: ['District Cooling & Utilities', 'Oil & Gas Sites', 'Smart Rail & Transit', 'Power Substations', 'Factory Automation'],
  },
  {
    slug: 'bivocom',
    name: 'Bivocom',
    shortName: 'Bivocom',
    logo: '/assets/brands/bivocom.webp',
    officialUrl: 'https://www.bivocom.com/',
    domainLabel: 'bivocom.com',
    originTag: '5G / 4G Routers & IoT Edge Gateways',
    summary: 'Industrial 5G routers, dual-SIM LTE modems, programmable RTUs, LoRaWAN/GNSS smart pole gateways, and vehicle telemetry units.',
    description: 'Bivocom builds rugged IoT communication hardware for smart grids, water metering, solar farms, transit fleets, and unmanned remote cabinets across the UAE & GCC. ICT International provides complete hardware supply, APN/VPN architecture, and MQTT/Modbus integration consulting.',
    highlights: [
      'Sub-6GHz 5G SA/NSA and Cat-4/Cat-12 LTE with automatic dual-SIM failover',
      'Built-in Python/Docker edge scripting, Modbus, DNP3, OPC UA, and MQTT brokers',
      'Integrated GNSS positioning, DI/DO/AI I/O interfaces, and RS-232/RS-485 serial ports',
      'Centralized cloud fleet management for remote firmware, diagnostics, and alerts',
    ],
    categories: [
      '5G Industrial Edge Routers (TG465, TG463)',
      '4G LTE Cellular Routers (TR323, TR341)',
      'Cellular Modems & DTUs (TD210, TW810)',
      'Cellular RTUs (TG501, TY511)',
      'LoRa / GNSS / Smart Pole Gateways (TG473)',
      'Vehicle & Fleet Gateways (VG465)',
    ],
    skus: [
      { code: 'TG465', name: '5G Industrial Edge Computing Gateway', category: '5G Gateway', keySpecs: '5G NR + Dual SIM · 4× GbE · RS232/485 · Edge AI', rating: '-35°C ~ 75°C', availability: 'UAE Stock' },
      { code: 'TG453', name: 'Industrial 4G Edge Router', category: 'Edge Router', keySpecs: 'Dual SIM LTE · Wi-Fi · MQTT / Python', rating: 'IP30 Metal', availability: 'UAE Stock' },
      { code: 'TR323', name: 'Compact 4G LTE Industrial Router', category: 'Cellular', keySpecs: '2× Ethernet · IPsec/WireGuard · DIN-Rail', rating: '-35°C ~ 75°C', availability: 'UAE Stock' },
      { code: 'TG501', name: 'Programmable Cellular IoT RTU', category: 'RTU', keySpecs: 'DI/DO/AI · RS485 Modbus · Solar Ready', rating: 'Low Power', availability: '3–5 Days' },
      { code: 'TD210', name: '4G LTE Industrial Cellular Modem', category: 'Modem / DTU', keySpecs: 'Serial RS232/485 Transparent Transmission', rating: 'Plug & Play', availability: 'UAE Stock' },
      { code: 'VG465', name: '5G Vehicle & Fleet Telemetry Gateway', category: 'Vehicle', keySpecs: '5G · High-Precision GNSS · CAN Bus', rating: 'Vibration Rated', availability: 'Order Based' },
    ],
    verticals: ['Smart Water & Electricity', 'Solar & Renewable Plants', 'Smart Cities & Poles', 'Cold Chain & Fleet', 'ATMs & Kiosks'],
  },
  {
    slug: 'npcom',
    name: 'NPCOM',
    shortName: 'NPCOM',
    logo: '/assets/brands/npcom.webp',
    officialUrl: 'https://npcom.pt/',
    domainLabel: 'npcom.pt',
    originTag: 'Industrial Optical Transceivers & Fiber',
    summary: 'High-reliability SFP, SFP+, QSFP+, BIDI, and CWDM optical transceivers with -40°C to +85°C industrial ratings and custom OEM coding.',
    description: 'NPCOM delivers European-engineered optical connectivity modules compatible with Cisco, Fortinet, HPE, Arista, Dell, Juniper, and ORing switches. Ideal for telecom operators, enterprise core backbones, and extreme-temperature outdoor fiber runs.',
    highlights: [
      '100% EEPROM-tested multi-vendor OEM coding (Cisco, Fortinet, HPE, Juniper, ORing)',
      'Industrial temperature range (-40°C to +85°C) for harsh Middle East fiber enclosures',
      'BIDI single-fiber and CWDM/DWDM multiplexers maximizing existing dark fiber',
      'Rapid UAE stocking for 1G, 10G, 25G, 40G, and 100G optical upgrades',
    ],
    categories: [
      'SFP / SFP+ 1G & 10G Transceivers',
      'QSFP+ 40G & QSFP28 100G Modules',
      'BIDI Single-Strand Fiber Optics',
      'CWDM / DWDM Transceivers & MUX',
      'Industrial Temp (-40°C ~ 85°C) Optics',
      'Direct Attach Copper (DAC) & AOC Cables',
    ],
    skus: [
      { code: 'NP-QSFP40G-LR4', name: '40GBASE-LR4 QSFP+ Optical Transceiver', category: '40G QSFP+', keySpecs: '10km SMF · Duplex LC · DDM Support', rating: 'OEM Coded', availability: '3–5 Days' },
      { code: 'NP-SFP10G-LR-I', name: '10GBASE-LR Industrial SFP+ Module', category: '10G SFP+', keySpecs: '1310nm · 10km SMF · Hardened Optics', rating: '-40°C ~ 85°C', availability: 'UAE Stock' },
      { code: 'NP-SFP10G-BIDI', name: '10G BIDI Single-Fiber SFP+ Pair', category: 'BIDI', keySpecs: '1270/1330nm · 10–40km · Simplex LC', rating: 'Multi-Vendor', availability: 'UAE Stock' },
      { code: 'NP-CWDM-MUX8', name: '8-Channel Passive CWDM MUX/DEMUX', category: 'CWDM MUX', keySpecs: '1470–1610nm · 1U Rackmount Passive', rating: 'Carrier Grade', availability: 'Order Based' },
    ],
    verticals: ['Telecom & ISPs', 'Enterprise Data Centers', 'Campus Fiber Backbones', 'Industrial Ring Networks'],
  },
  {
    slug: 'eoptolink',
    name: 'Eoptolink Technology',
    shortName: 'Eoptolink',
    logo: '/assets/brands/eoptolink.webp',
    officialUrl: 'https://www.eoptolink.com/',
    domainLabel: 'eoptolink.com',
    originTag: '400G / 800G / 1.6T Hyperscale & AI Optical Transceivers',
    summary: 'Vertically integrated 100G, 400G, 800G, and 1.6T OSFP / QSFP-DD optical transceivers, Silicon Photonics, and low-power LPO modules for AI GPU clusters and data centers.',
    description: 'Eoptolink Technology (SZSE: 300502) is a premier global manufacturer of high-speed optical transceivers serving hyperscale cloud operators, AI/ML GPU clusters, and 5G telecom networks across 60+ countries. Through ICT International, UAE data centers, ISPs, and enterprises gain direct access to 100G–1.6T optics, LPO/LRO low-power modules, and coherent ZR/ZR+ DCI links.',
    highlights: [
      '400G, 800G, and next-gen 1.6T OSFP / OSFP-XD / QSFP-DD transceivers for AI clusters',
      'Linear Pluggable Optics (LPO / LRO) and Silicon Photonics (SiPh) slashing power & latency',
      '400G ZR / ZR+ coherent optics and 5G / FTTx telecom transport portfolios',
      'Direct UAE link-budget sizing, switch compatibility validation & rapid project supply',
    ],
    categories: [
      '1.6T OSFP-XD Optical Modules (AI Clusters)',
      '800G OSFP & QSFP-DD Transceivers (DR8 / 2xFR4)',
      '400G OSFP / QSFP-DD / QSFP112 Optics',
      'Linear Pluggable Optics (LPO / LRO)',
      '400G ZR / ZR+ Coherent DCI Optics',
      '10G–100G SFP+ / SFP28 / QSFP28 & 5G Telecom',
    ],
    skus: [
      { code: 'EOL-1600G-OSFP', name: '1.6T OSFP-XD 2xDR4 / DR8 Optical Module', category: '1.6T AI Optics', keySpecs: '8× 200G PAM4 · SiPh / EML · AI GPU SuperPODs', rating: '1.6T OSFP-XD', availability: 'Order Based' },
      { code: 'EOL-800G-DR8', name: '800GBASE-DR8 OSFP / QSFP-DD Transceiver', category: '800G Optics', keySpecs: '8× 100G PAM4 · 500m SMF · Low-Power LPO Option', rating: '800G OSFP', availability: '3–5 Days' },
      { code: 'EOL-400G-FR4', name: '400GBASE-FR4 QSFP-DD Optical Module', category: '400G DCI', keySpecs: '2km SMF · Duplex LC · Leaf-Spine Cloud Fabric', rating: '400G QSFP-DD', availability: 'UAE Stock' },
      { code: 'EOL-100G-LR4', name: '100GBASE-LR4 QSFP28 Industrial/Cloud Module', category: '100G QSFP28', keySpecs: '10km SMF · DDM · Multi-Vendor Switch Compatible', rating: '100G QSFP28', availability: 'UAE Stock' },
    ],
    verticals: ['AI & GPU Data Centers', 'Hyperscale Cloud & DCI', 'Telecom & 5G Backhaul', 'Enterprise Core Fabrics'],
  },
];

export function getBrandBySlug(slug: string): DistributionBrand | undefined {
  return DISTRIBUTION_BRANDS.find((b) => b.slug === slug);
}
