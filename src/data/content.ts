import {
  galleryAiConference,
  galleryIotLab,
  galleryIsoWorkshop,
  gallerySocSummit,
  heroDatacenter,
  researchBoardroom,
} from '../assets/images';
import { ServiceItem, ApproachStep, ResearchPaper, TeamMember, GalleryItem } from '../types';

export const COMPANY_INFO = {
  name: 'Cybertracs Technologies & Research Private Limited',
  shortName: 'Cybertracs',
  tagline: 'Technology | Consulting | Research',
  founded: '2019',
  founder: 'Dr. Guru Prasad, Ph.D.',
  recognition: 'MSME & DIPP Approved Startup',
  email: 'support@cybertracs.in',
  address: 'WeWork, Salarpuria, Symbiosis, Bannerghatta Rd, AK Colony, Arekere, Bengaluru, Karnataka 560076, India',
  city: 'Bengaluru, Karnataka',
  pinCode: '560076',
  coordinates: {
    lat: 12.8906,
    lng: 77.5997,
  },
  mission: 'Our mission is to provide innovative and reliable Information Technology and Cybersecurity advisory services, empowering businesses to navigate the digital landscape with confidence.',
  vision: 'To create a world where organizations confidently embrace the future, fortified by a robust cyber-resilient framework that safeguards critical assets, ensures continuity, and adapts seamlessly to the evolving threat landscape.',
  summary: 'We optimize IT infrastructure with expert advisors, boosting resilience, security, and long-term success. Our services cover business continuity, risk management, and advisory services.',
};

export const CORE_VALUES = [
  {
    title: 'Integrity and Trust',
    description: "Upholding ethical standards with honesty and confidentiality to protect clients' data and interests.",
    icon: 'ShieldCheck',
  },
  {
    title: 'Innovation',
    description: 'Leveraging emerging technologies to provide advanced cybersecurity solutions.',
    icon: 'Sparkles',
  },
  {
    title: 'Excellence',
    description: 'Delivering accurate, actionable, and high-quality insights in every engagement.',
    icon: 'Award',
  },
  {
    title: 'Collaboration',
    description: 'Building strong partnerships to create secure and efficient systems.',
    icon: 'Users',
  },
  {
    title: 'Resilience and Adaptability',
    description: 'Empowering clients to navigate and thrive amidst cyber threats and technological advancements.',
    icon: 'Activity',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'it-advisory',
    title: 'Information Technology Advisory Services',
    shortDesc: 'We provide customized strategies to enhance your IT systems, ensuring they align with and support your business objectives for maximum efficiency.',
    badge: '',
    fullDesc: 'In today\'s rapidly evolving digital landscape, businesses need expert guidance to navigate the complexities of Information Technology (IT) and leverage it as a strategic enabler for growth. Our IT Advisory Services are designed to help organizations of all sizes achieve their technology goals while optimizing performance, enhancing security, and driving innovation.',
    benefits: [
      {
        title: 'Strategic Expertise',
        description: 'We bring deep industry knowledge and cutting-edge insights to develop tailored IT strategies aligned with your business objectives.',
      },
      {
        title: 'Holistic Approach',
        description: 'From technology assessments to implementation roadmaps, we offer end-to-end support, ensuring seamless integration and measurable outcomes.',
      },
      {
        title: 'Cost Optimization',
        description: 'Our recommendations are focused on maximizing ROI, reducing IT operational costs, and eliminating duplicate software overhead.',
      },
      {
        title: 'Future-Ready Solutions',
        description: 'We help you stay ahead of the curve with scalable, future-proof technologies that align with emerging global trends.',
      },
    ],
    delivery: [
      {
        title: 'IT Strategy and Planning',
        description: 'Collaborate with your leadership to architect a comprehensive IT blueprint supporting agility and long-term business scale.',
      },
      {
        title: 'Technology Selection & Implementation Guidance',
        description: 'Independent evaluation of vendor platforms, hardware, and enterprise software to avoid vendor lock-in.',
      },
      {
        title: 'Cloud Advisory & Migration Strategy',
        description: 'Designing safe multi-cloud and hybrid architectures with strict compliance and cost governance.',
      },
      {
        title: 'IT Performance Optimization',
        description: 'Benchmarking infrastructure response times, network throughput, and database latency for peak uptime.',
      },
    ],
    whyItMatters: [
      { title: 'Informed Tech Investments', description: 'Eliminating guesswork and directing budget to high-ROI technology initiatives.' },
      { title: 'Operational Agility', description: 'Equipping systems to pivot quickly as business priorities shift.' },
      { title: 'Culture of Continuous Improvement', description: 'Embedding automated metrics and feedback loops across the engineering stack.' },
    ],
    keyHighlights: ['Multi-Cloud Architecture', 'Vendor Agnostic Evaluation', 'Cost Optimization'],
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security Advisory Services',
    shortDesc: 'Our experts guide you in fortifying your digital defences, offering insights on the latest threats and how to mitigate them.',
    badge: '',
    fullDesc: 'In today\'s interconnected digital world, cyber threats are evolving rapidly, posing significant risks to organizations of all sizes. Our Cyber Security Advisory Services are designed to help businesses protect their digital assets, ensure regulatory compliance, and build lasting resilience against cyberattacks.',
    benefits: [
      {
        title: 'Expertise You Can Trust',
        description: 'Our team of certified cybersecurity professionals brings deep knowledge and field experience to defend your enterprise.',
      },
      {
        title: 'Comprehensive Solutions',
        description: 'From rigorous risk assessments to incident response playbooks, we provide 360-degree advisory tailored to your exact threat model.',
      },
      {
        title: 'Proactive Approach',
        description: 'We prioritize active prevention by identifying hidden zero-days, misconfigurations, and vulnerable perimeter assets.',
      },
      {
        title: 'Regulatory Compliance',
        description: 'Stay fully compliant with evolving global and Indian cybersecurity regulations including ISO 27001 and DPDP Act 2023.',
      },
    ],
    delivery: [
      {
        title: 'Cyber Risk Assessment and Management',
        description: 'Pinpointing exposures across external attack surfaces, internal privileges, and cloud configurations.',
      },
      {
        title: 'Security Strategy and Roadmap',
        description: 'Crafting defensible multi-year security roadmaps with clear risk-reduction milestones for board review.',
      },
      {
        title: 'Incident Response & Recovery Readiness',
        description: 'Formulating disaster recovery drills, digital forensics protocols, and crisis communication trees.',
      },
      {
        title: 'Penetration Testing & Vulnerability Management',
        description: 'Simulated real-world offensive attacks against applications, APIs, networks, and personnel.',
      },
    ],
    whyItMatters: [
      { title: 'Resilient Security Posture', description: 'Withstand persistent threat actors without halting mission-critical systems.' },
      { title: 'Asset & IP Protection', description: 'Lock down proprietary algorithms, source code, and customer PII data.' },
      { title: 'Business Continuity', description: 'Minimize mean-time-to-detect (MTTD) and mean-time-to-recover (MTTR).' },
      { title: 'Customer & Partner Trust', description: 'Demonstrate audited cybersecurity rigor to win enterprise contracts.' },
    ],
    keyHighlights: ['Zero Trust Frameworks', 'DPDP & ISO 27001 Compliance'],
  },
  {
    id: 'iso-27001',
    title: 'ISO 27001 Documentation and Consultancy',
    shortDesc: 'Creating and managing ISO 27001 documentation can be a daunting task. Our team of experts provides tailored support to ensure your organization meets the standard requirements.',
    badge: '',
    fullDesc: 'Establishing a certified Information Security Management System (ISMS) according to ISO/IEC 27001:2022 is the gold standard for verifying organizational security credibility. Cybertracs guides your team from gap analysis to official stage-1 and stage-2 certification audits with zero friction.',
    benefits: [
      {
        title: 'Streamlined Compliance Path',
        description: 'Save hundreds of hours by leveraging our proven ISMS templates, risk registers, and policy frameworks.',
      },
      {
        title: 'Full Audit Readiness',
        description: 'Conduct thorough pre-audit mock simulations so your teams are confident when external registrars evaluate controls.',
      },
      {
        title: 'Tailored Scope Definition',
        description: 'Define an ISMS boundary that fits your actual operational footprint without excessive bureaucracy.',
      },
      {
        title: 'Continuous Certification Maintenance',
        description: 'Annual surveillance audit advisory ensuring your ISMS stays continuously up-to-date and compliant.',
      },
    ],
    delivery: [
      {
        title: 'ISMS Gap Assessment',
        description: 'Systematic cross-examination of existing controls against all 93 Annex A controls in ISO/IEC 27001:2022.',
      },
      {
        title: 'Policy & Procedure Authoring',
        description: 'Customizing access control, cryptography, supplier relationship, and physical security documentation.',
      },
      {
        title: 'Statement of Applicability (SoA)',
        description: 'Rigorous justification and documentation of selected controls and risk treatment methodologies.',
      },
      {
        title: 'Internal Audit Program Execution',
        description: 'Executing required formal internal audits and management review meetings prior to certification.',
      },
    ],
    whyItMatters: [
      { title: 'Global Market Access', description: 'Fulfill mandatory vendor security prerequisites for enterprise procurement.' },
      { title: 'Eliminate Audit Fatigue', description: 'A single unified ISMS satisfies multiple concurrent customer questionnaires.' },
      { title: 'Defensible Legal Posture', description: 'Demonstrate due care in safeguarding sensitive customer and partner records.' },
      { title: 'Systematic Risk Governance', description: 'Replace ad-hoc security measures with a repeatable, executive-reviewed process.' },
    ],
    keyHighlights: ['ISO/IEC 27001:2022 Transition', 'Statement of Applicability', 'Pre-Audit Verification', 'Internal Audit Support'],
  },
  {
    id: 'dpdpa-compliance',
    title: 'DPDPA Compliance Consultancy',
    shortDesc: 'Practical guidance to help organizations strengthen personal data governance and prepare for applicable DPDPA requirements.',
    badge: '',
    fullDesc: 'Cybertracs supports organizations in reviewing personal data practices and improving governance in line with applicable DPDPA requirements. Engagements are tailored to the organization and focus on practical readiness, accountable processes, and clear documentation.',
    benefits: [
      {
        title: 'Clearer Data Governance',
        description: 'Understand how personal data is collected, used, stored, and shared across business processes.',
      },
      {
        title: 'Practical Readiness Planning',
        description: 'Prioritize improvements based on the organization’s data practices, systems, and operating needs.',
      },
      {
        title: 'Consistent Internal Processes',
        description: 'Develop repeatable procedures for data requests, retention, incidents, and accountability.',
      },
      {
        title: 'Improved Stakeholder Confidence',
        description: 'Strengthen transparency and oversight of personal data handling across teams and suppliers.',
      },
    ],
    delivery: [
      {
        title: 'DPDPA Readiness Review',
        description: 'Review existing policies, processes, and controls to identify areas for improvement.',
      },
      {
        title: 'Personal Data Inventory',
        description: 'Map key personal data categories, purposes, systems, and sharing relationships.',
      },
      {
        title: 'Process and Documentation Support',
        description: 'Support the development of suitable notices, internal procedures, and accountability records.',
      },
      {
        title: 'Implementation Roadmap',
        description: 'Create a prioritized plan for governance, operational controls, and ongoing review.',
      },
    ],
    whyItMatters: [
      { title: 'Responsible Data Use', description: 'Make personal data handling more visible and accountable across the organization.' },
      { title: 'Operational Preparedness', description: 'Give teams practical processes for handling data-related requests and incidents.' },
      { title: 'Reduced Governance Gaps', description: 'Identify unclear ownership, undocumented data flows, and inconsistent practices.' },
      { title: 'Sustained Oversight', description: 'Establish a foundation for periodic review as business practices and requirements evolve.' },
    ],
    keyHighlights: ['DPDPA Readiness Review', 'Personal Data Mapping', 'Process Documentation', 'Implementation Roadmap'],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: 1,
    label: 'Discovery & Needs Analysis',
    shortDesc: 'Collaborating with clients to identify challenges, goals, and priorities.',
    details: 'We begin with thorough stakeholder interviews, infrastructure inventory reviews, and regulatory gap scans to establish your current baseline and desired security state.',
    deliverables: ['Baseline Infrastructure Topology', 'Stakeholder Risk Inventory', 'Regulatory Scope Definition', 'Prioritized Challenge Matrix'],
  },
  {
    step: 2,
    label: 'Strategic Roadmap Development',
    shortDesc: 'Designing a customized plan to align IT and security strategies with business objectives.',
    details: 'We translate raw findings into a cohesive multi-phase execution roadmap with realistic budget allocations, resource timelines, and risk mitigation milestones.',
    deliverables: ['12-to-24 Month Execution Roadmap', 'Budget & Resource Modeling', 'Architecture Hardening Specifications', 'Governance Alignment Plan'],
  },
  {
    step: 3,
    label: 'Solution Recommendation & Implementation guidance',
    shortDesc: 'Delivering expert recommendations and implementing best-fit solutions.',
    details: 'We evaluate vendor tools, guide platform deployment, configure security controls, and train internal staff to ensure seamless rollout without downtime.',
    deliverables: ['Vendor-Agnostic Technology Evaluation', 'Implementation SOPs & Runbooks', 'Control Configuration Audit', 'Engineering Team Enablement'],
  },
  {
    step: 4,
    label: 'Continuous Optimization & Support',
    shortDesc: 'Monitoring performance and adapting strategies for sustained success.',
    details: 'As your architecture expands, we track system metrics, validate ongoing patch hygiene, and tune security rules to accommodate new business demands.',
    deliverables: ['Quarterly Performance Audits', 'Telemetry Health Dashboards', 'Architecture Refactoring Advisory', 'Sustained SLA Tracking'],
  },
  {
    step: 5,
    label: 'Risk Management & Resilience Building',
    shortDesc: 'Preparing for future challenges through risk assessments and resilience planning.',
    details: 'We institutionalize long-term resilience through tabletop crisis simulations, business continuity drills, disaster recovery validation, and ongoing threat modeling.',
    deliverables: ['Tabletop Incident Simulation Reports', 'Disaster Recovery Validation', 'Continuous Threat Exposure Blueprint', 'Executive Risk Scorecards'],
  },
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'paper-1',
    title: 'Efficacy and Security Effectiveness: Key Parameters in Evaluation of Network Security',
    authors: 'S. Guru Prasad, M. K. Badinarayanan and V. Geeromani Sharmila',
    publication: 'International Journal of Performability Engineering (IJPE), Vol. 18, No. 4, pp. 282-289',
    year: '2022',
    publisher: 'Totem Publisher',
    abstract: 'This research paper develops mathematical modeling and empirical frameworks for measuring network security efficacy. By isolating key operational parameters—such as inspection latency, false-positive containment, and perimeter throughput—the study provides network engineers with an objective methodology to quantify the true security effectiveness of multi-layered enterprise firewalls and intrusion prevention systems.',
    category: 'journal',
    tags: ['Network Security', 'Efficacy Modeling', 'Performability', 'Perimeter Defense'],
  },
  {
    id: 'paper-2',
    title: 'Role of Artificial Intelligence based Chat Generative Pre-trained Transformer (ChatGPT) in Cyber Security',
    authors: 'S. G. Prasad, V. C. Sharmila and M. K. Badinarayanan',
    publication: '2023 2nd International IEEE Conference on Applied Artificial Intelligence and Computing (ICAIC), Salem, India',
    year: '2023',
    doi: '10.1109/ICAIC56838.2023.10141395',
    publisher: 'IEEE Xplore',
    abstract: 'An in-depth investigation into the dual-use nature of large language models (LLMs) like ChatGPT within the cybersecurity landscape. The paper presents rigorous analysis of both defensive capabilities (automated code auditing, threat intelligence summarization, SOC alert triage) and offensive threat surfaces (polymorphic payload generation, spear-phishing synthesis), proposing proactive governance frameworks for enterprise adoption.',
    category: 'ieee_conference',
    tags: ['Artificial Intelligence', 'ChatGPT / LLMs', 'Threat Intelligence', 'Defensive AI', 'IEEE'],
  },
  {
    id: 'paper-3',
    title: 'Internet of Things (IoT) Resilience as a Key Parameter in Security Management',
    authors: 'S. G. Prasad, M. K. Badinarayanan and V. C. Sharmila',
    publication: '2023 4th IEEE Global Conference for Advancement in Technology (GCAT)',
    year: '2023',
    publisher: 'IEEE Xplore',
    abstract: 'Exploring fault-tolerant security architectures for resource-constrained IoT nodes and edge aggregators. The research emphasizes resilience parameters—the ability of connected sensor networks to detect localized compromises, dynamically isolate infected nodes, and self-heal without cascading failure across mission-critical infrastructure.',
    category: 'ieee_conference',
    tags: ['IoT Security', 'Cyber Resilience', 'Embedded Systems', 'Fault Tolerance', 'IEEE'],
  },
  {
    id: 'paper-4',
    title: 'A Study on the Adoption of Threat Prevention and Dark Web Monitoring for Information Security Management in India',
    authors: 'Cybertracs Research Group (Led by S. Guru Prasad)',
    publication: 'Indian Journal of Information Sources and Services',
    year: '2024–2025',
    publisher: 'Indian Journal of Information Sources and Services',
    abstract: 'A comprehensive empirical study analyzing how Indian financial, healthcare, and IT startups are adopting proactive threat intelligence and dark web credential scraping. Highlights the shift from reactive perimeter firewalls to continuous exposure management in compliance with the DPDP Act.',
    category: 'journal',
    tags: ['Dark Web Monitoring', 'Threat Prevention', 'India DPDP Compliance', 'Empirical Study'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Dr. Guru Prasad, Ph.D.',
    role: 'Founder and Director',
    credentials: '',
    bio: 'Founder and Director with over 25 years of experience in networking and cybersecurity across leading IT solution companies, OEMs, and Fortune 100 organizations in India, the Middle East, and Africa.',
    fullBio: 'Dr. Guru Prasad is the Founder and Director of Cybertracs Technologies & Research Private Limited, Bangalore. He has over 25 years of experience in the Networking & Cyber Security field. He has worked in various Information Technology solution companies and Original Equipment Manufacturers across India, Middle East and Africa. He has worked in many Fortune 100 companies in his career. He brings in his rich knowledge and experience in this field.\n\nHe is a Certified Information Systems Auditor (CISA) from ISACA. He is an International Register of Certificated Auditors (IRCA) certified ISO27001 Information Security Management Systems Lead Auditor. On the academic front, He holds an MBA and a PG Diploma in Cyber Law & Cyber Forensics from National Law School (NLSIU) Bangalore. His Areas of Interest are Cyber Resilience, Cyber Security infrastructure framework creation, Cyber Threat Prevention, Cyber Law, XIoT Security.',
    expertise: ['Cyber Resilience Framework', 'DPDPA', 'ISO 27001'],
  },
  {
    name: 'Mrs. G. Devi Meenakshi',
    role: 'Director',
    credentials: '',
    bio: 'Human Resources manages talent acquisition, employee development, performance, and workplace engagement. Finance manages financial planning, budgeting, accounting, cash flow, reporting, and regulatory compliance.',
    fullBio: 'Human Resources: Human Resources plays a vital role in managing an organization\'s workforce by focusing on talent acquisition, employee development, performance management, and workplace engagement. It involves recruiting the right talent, managing employee records, coordinating training programs, monitoring performance, and ensuring employee satisfaction.\n\nFinance: Finance is responsible for managing an organization\'s financial resources through effective planning, budgeting, accounting, and financial analysis. It focuses on monitoring income and expenses, maintaining accurate financial records, managing cash flow, preparing financial reports, and ensuring regulatory compliance.',
    expertise: ['Human Resources', 'Talent Management', 'Finance', 'Budgeting'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    title: 'IEEE International Conference on Applied Artificial Intelligence (ICAIC)',
    category: 'Research Presentation',
    date: 'Salem, India',
    description: 'Presentation of research paper examining the role and security implications of Generative AI (ChatGPT) in modern threat intelligence.',
    image: galleryAiConference,
  },
  {
    id: 'gallery-2',
    title: 'Enterprise Cyber Resilience & ISO 27001 Workshop',
    category: 'Industry Training',
    date: 'Bengaluru, Karnataka',
    description: 'Hands-on executive workshop on architecting defensible ISMS frameworks and navigating transition to ISO/IEC 27001:2022.',
    image: galleryIsoWorkshop,
  },
  {
    id: 'gallery-3',
    title: 'Security Operations Centre (SOC) Modernization Conclave',
    category: 'Advisory Summit',
    date: 'Bengaluru',
    description: 'Demonstrating 24/7 telemetry ingestion, automated incident playbooks, and proactive threat hunting methodologies.',
    image: gallerySocSummit,
  },
  {
    id: 'gallery-4',
    title: 'IoT & Connected Device Security Assessment Lab',
    category: 'Research Lab',
    date: 'Cybertracs Research Facility',
    description: 'Hardware firmware reverse engineering, firmware cryptographic verification, and operational technology security testing.',
    image: galleryIotLab,
  },
  {
    id: 'gallery-5',
    title: 'Startup Cyber Readiness & Compliance Seminar',
    category: 'Outreach & MSME',
    date: 'Karnataka Startup Hub',
    description: 'Empowering emerging enterprises with cost-effective security roadmaps and Indian DPDP Act regulatory alignment.',
    image: researchBoardroom,
  },
  {
    id: 'gallery-6',
    title: 'Threat Prevention and Dark Web Monitoring Symposium',
    category: 'Symposium',
    date: 'National Research Forum',
    description: 'Discussions on threat actor behaviors and early warning indicators to protect critical Indian digital assets.',
    image: heroDatacenter,
  },
];
