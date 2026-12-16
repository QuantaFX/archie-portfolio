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
    title: 'Decentralized MARL Traffic Control System',
    subtitle: 'Top 10 of 400 at PLDT Innolab, Top 40 of 240+ at ASEAN AI',
    summary:
      'A multi-agent reinforcement learning setup that coordinates traffic light timings across connected intersections in real time.',
    highlights: [
      'Led our team to Top 10 out of 400 nationwide entries in the PLDT Innolab AI in 30 Hours hackathon and Top 40 out of 240+ teams in the ASEAN AI Hackathon.',
      'Built a decentralized MARL model that adjusts multi-intersection signal timings dynamically, cutting queue wait times by 10% in CityFlow simulations.',
    ],
    stack: ['Python', 'PyTorch', 'CityFlow', 'Multi-Agent RL'],
    linkLabel: 'View FLOW_MARL on GitHub ↗',
    linkUrl: 'https://github.com/QuantaFX/FLOW_MARL',
  },
  {
    slug: 'highway-cv',
    category: 'Computer Vision',
    year: '2024',
    title: 'Automated Highway Traffic Management System',
    subtitle: 'DOST imake.wemake Top 20 Finalist, 9,700+ Roboflow views',
    summary:
      'A computer vision vehicle detection pipeline built for highway traffic monitoring in the Philippines.',
    highlights: [
      'Named Top 20 National Finalist in DOST’s 7th imake.wemake and worked with DPWH on real-world deployment feasibility.',
      'Collected, labeled, and trained a custom vehicle-detection dataset on Roboflow that reached 9,700+ views and 360+ downloads.',
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Roboflow'],
    linkLabel: 'View GitHub Profile ↗',
    linkUrl: 'https://github.com/QuantaFX',
  },
  {
    slug: 'norde-international',
    category: 'Experience / Internship',
    year: '2023',
    location: 'Manila, Philippines',
    title: 'Norde International, Robotics & CAD Intern',
    subtitle: '4-axis industrial robotic arm and Fusion 360 prototyping',
    summary:
      'Summer internship programming industrial robotic sorting routines and designing 3D-printed end-effectors.',
    highlights: [
      'Programmed a 4-axis industrial robotic arm with proximity and optical sensors for automated sorting simulations.',
      'Modeled custom mechanical end-effectors in Fusion 360 and prototyped them on FLSUN delta 3D printers.',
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
      'National and Asia-Pacific programming contests alongside international STEM maker awards.',
    highlights: [
      'ACM UP Diliman Algolympics (2026): 7th Place.',
      'ICPC Asia-Manila Regional Contest (2025): Honorable Mention.',
      'Asia Pacific Informatics Olympiad (APIO 2023): Invited Participant.',
      'National Olympiad in Informatics (NOI.PH 2023): 21st Place.',
      '7th Belt and Road Teenager Maker Camp, China (2024): Best Maker and Best Teamwork for AI drone monitoring and coral reef restoration research.',
    ],
    stack: ['C++', 'Algorithms', 'Data Structures', 'DOST-SEI Scholar', 'Aboitiz Scholar'],
    linkLabel: 'Visit upsolve.study ↗',
    linkUrl: 'https://www.upsolve.study/',
  },
];
