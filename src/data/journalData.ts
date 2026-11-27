export interface JournalEntry {
  slug: string;
  category: string;
  year: string;
  location?: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export const PROFILE = {
  fullName: 'Archie Facundo Junio',
  email: 'archiejuniof@gmail.com',
  githubHandle: 'github.com/QuantaFX',
  githubUrl: 'https://github.com/QuantaFX',
  website: 'archiejunio.me',
  education: 'BS Computer Science · UP Baguio ’28',
  scholarships: 'DOST-SEI Merit & Aboitiz Future Leaders Scholar',
};

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'marl-traffic',
    category: 'AI / Reinforcement Learning',
    year: '2026',
    title: 'Decentralized MARL Traffic Control System',
    subtitle: 'Top 10 / 400 PLDT Innolab · Top 40 / 240+ ASEAN AI',
    summary:
      'Decentralized Multi-Agent Reinforcement Learning framework built to dynamically coordinate multi-intersection traffic signal timings under live congestion.',
    highlights: [
      'Led a team to place Top 10 out of 400 submissions nationwide in the PLDT Innolab AI in 30 Hours hackathon and Top 40 out of 240+ teams across Southeast Asia in the ASEAN AI Hackathon.',
      'Architected a decentralized Multi-Agent Reinforcement Learning (MARL) model to dynamically optimize multi-intersection traffic signal timings, achieving a 10% decrease in queue waiting times across CityFlow simulation benchmarks.',
    ],
    stack: ['Python', 'PyTorch', 'CityFlow', 'Multi-Agent RL'],
    linkLabel: 'View GitHub Profile ↗',
    linkUrl: 'https://github.com/QuantaFX',
  },
  {
    slug: 'highway-cv',
    category: 'Computer Vision',
    year: '2024',
    title: 'Automated Highway Traffic Management System',
    subtitle: 'DOST imake.wemake Top 20 Finalist · 9,700+ Roboflow Views',
    summary:
      'End-to-end computer vision vehicle detection pipeline built for real-world Philippine highway traffic monitoring and flow analysis.',
    highlights: [
      'Named Top 20 National Finalist in DOST’s 7th imake.wemake; collaborated with the Department of Public Works and Highways (DPWH) on real-world deployment feasibility.',
      'Curated, annotated, and trained a custom computer vision vehicle-detection dataset and model on Roboflow, organically reaching 9,700+ views and 360+ developer downloads.',
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Roboflow'],
    linkLabel: 'View GitHub Profile ↗',
    linkUrl: 'https://github.com/QuantaFX',
  },
  {
    slug: 'makex-robotics',
    category: 'Robotics & Embedded Systems',
    year: '2024',
    location: 'Philippines & China',
    title: 'Autonomous Competition Robotics Stack',
    subtitle: 'MakeX Philippine National Champion · World Finals',
    summary:
      'Closed-loop autonomous navigation and control firmware engineered for national and international competition robotics.',
    highlights: [
      'Captained a 4-person engineering team to win the Philippine National Championship at the MakeX World Robotics Competition, representing the Philippines at the World Finals in China.',
      'Engineered closed-loop autonomous navigation routines, sensor-fusion localization, and deterministic decision-flow state machines.',
    ],
    stack: ['C++', 'Embedded C', 'PID Control', 'Sensor Fusion'],
    linkLabel: 'View GitHub Profile ↗',
    linkUrl: 'https://github.com/QuantaFX',
  },
  {
    slug: 'norde-international',
    category: 'Experience · Internship',
    year: '2023',
    location: 'Manila, Philippines',
    title: 'Norde International — Robotics & CAD Intern',
    subtitle: '4-Axis Industrial Robotic Arm · Fusion 360 Prototyping',
    summary:
      'Summer robotics and mechanical CAD engineering internship building automated sorting workflows and custom 3D-printed end-effectors.',
    highlights: [
      'Programmed a 4-axis industrial robotic arm integrated with proximity and optical sensors for automated sorting simulations.',
      'Designed custom mechanical end-effectors in Fusion 360 for rapid prototyping on FLSUN delta 3D printers.',
    ],
    stack: ['Robotics', 'Fusion 360', 'Optical & Proximity Sensors', '3D Printing'],
  },
  {
    slug: 'honors-cp',
    category: 'Honors & Competitive Programming',
    year: '2023 – 2026',
    title: 'Competitive Programming & International Awards',
    subtitle: 'Algolympics 7th · ICPC Manila · APIO · NOI.PH · Belt & Road',
    summary:
      'Algorithmic problem-solving across national and Asia-Pacific olympiads alongside international STEM maker recognition.',
    highlights: [
      'ACM UP Diliman Algolympics (2026): 7th Place.',
      'ICPC Asia-Manila Regional Contest (2025): Honorable Mention.',
      'Asia Pacific Informatics Olympiad — APIO (2023): Invited Participant.',
      'National Olympiad in Informatics — NOI.PH (2023): 21st Place.',
      '7th Belt and Road Teenager Maker Camp, China (2024): Awarded Best Maker and Best Teamwork among international delegations for AI-driven drone monitoring and coral reef restoration research.',
    ],
    stack: ['C++', 'Algorithms', 'Data Structures', 'DOST-SEI Scholar', 'Aboitiz Scholar'],
    linkLabel: 'Explore UPsolve ↗',
    linkUrl: 'https://www.upsolve.study/',
  },
];
