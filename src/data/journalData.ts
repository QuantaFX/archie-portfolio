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
  linkedinLabel: 'LinkedIn',
  linkedinUrl: 'https://www.linkedin.com/in/archie-junio-9a7609388/',
  website: 'archiejunio.me',
  education: 'BS Computer Science, UP Baguio ’28',
  scholarships: 'DOST-SEI Merit & Aboitiz Future Leaders Scholar',
};

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'marl-traffic',
    category: 'AI / Reinforcement Learning',
    year: '2026',
    title: 'Decentralized MARL Traffic Control',
    subtitle: 'Top 10 of 400 at PLDT Innolab, Top 40 of 240+ at ASEAN AI',
    summary:
      'I led the team that built a multi-agent RL controller to coordinate traffic light timings across connected intersections.',
    highlights: [
      'CityFlow: Cut queue wait times by 10% in multi-intersection runs.',
      'Competitions: Entered in PLDT Innolab’s AI in 30 Hours (nationwide) and the ASEAN AI Hackathon.',
    ],
    stack: ['Python', 'PyTorch', 'CityFlow', 'Multi-Agent RL'],
    linkLabel: 'FLOW_MARL on GitHub ↗',
    linkUrl: 'https://github.com/QuantaFX/FLOW_MARL',
  },
  {
    slug: 'highway-cv',
    category: 'Computer Vision',
    year: '2024',
    title: 'Automated Highway Traffic Management System',
    subtitle: 'DOST 7th imake.wemake Top 20 Finalist, 9,700+ Roboflow views',
    summary:
      'A YOLOv8 and OpenCV vehicle-detection pipeline built for monitoring Philippine highway traffic.',
    highlights: [
      'Dataset: Collected and labeled a custom vehicle dataset on Roboflow (360+ downloads).',
      'Deployment: Worked with DPWH on highway deployment feasibility.',
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Roboflow'],
    linkLabel: 'GitHub profile ↗',
    linkUrl: 'https://github.com/QuantaFX',
  },
  {
    slug: 'norde-international',
    category: 'Experience / Internship',
    year: '2023',
    location: 'Manila, Philippines',
    title: 'Norde International, Robotics & CAD Intern',
    subtitle: 'Robotic sorting simulations and 3D-printed end-effectors',
    summary:
      'Summer internship split between industrial arm control and mechanical CAD.',
    highlights: [
      'Arm control: Programmed a 4-axis industrial robotic arm with proximity and optical sensors for automated sorting simulations.',
      'Prototyping: Modeled custom mechanical end-effectors in Fusion 360 and printed them on FLSUN delta 3D printers.',
    ],
    stack: ['Robotics', 'Fusion 360', 'Optical & Proximity Sensors', '3D Printing'],
  },
  {
    slug: 'honors-cp',
    category: 'Honors & Competitive Programming',
    year: '2023 – 2026',
    title: 'Competitive Programming & International Awards',
    subtitle: 'Algolympics 7th, ICPC Asia-Manila, APIO, NOI.PH, Belt & Road',
    summary:
      'Contest results from 2023 to 2026, plus one maker camp in China.',
    highlights: [
      'ACM UP Diliman Algolympics (2026): 7th Place.',
      'ICPC Asia-Manila Regional Contest (2025): Honorable Mention.',
      'Asia Pacific Informatics Olympiad (APIO 2023): Invited Participant.',
      'National Olympiad in Informatics (NOI.PH 2023): 21st Place.',
      '7th Belt and Road Teenager Maker Camp, China (2024): Best Maker and Best Teamwork for AI drone monitoring and coral reef restoration research.',
    ],
    stack: ['C++', 'Algorithms', 'Data Structures', 'DOST-SEI Scholar', 'Aboitiz Scholar'],
    linkLabel: 'UPsolve ↗',
    linkUrl: 'https://www.upsolve.study/',
  },
];
