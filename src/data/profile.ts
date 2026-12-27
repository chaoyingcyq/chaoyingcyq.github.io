export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'scholar' | 'orcid' | 'linkedin' | 'mail' | 'x';
}

export interface ResearchHighlight {
  date: string;
  category: 'Research' | 'Poster' | 'Report' | 'Paper' | 'Talk';
  text: string;
  link?: {
    label: string;
    href: string;
  };
}

export const profile = {
  name: 'Quah Chao Ying',
  initials: 'CY',
  role: 'Chemistry Undergraduate',
  field: 'Physical Chemistry · Ultrafast Spectroscopy',
  affiliation:
    'Division of Chemistry & Biological Chemistry (CCEB), Minor in Physics · Nanyang Technological University (NTU)',
  location: 'Singapore',
  // Add your email here when you'd like it displayed in the footer and print CV.
  email: '',
  // Set `avatar` to '/avatar.jpg' after placing your photo in `public/avatar.jpg`.
  avatar: '',
  shortBio:
    'Year 3 Chemistry undergraduate at NTU (minor in Physics), working on computational simulations of ultrafast 2D spectroscopy through URECA and the SPMS Odyssey programme.',
  bio: [
    'I am a Year 3 undergraduate in the Division of Chemistry & Biological Chemistry (CCEB) at Nanyang Technological University, taking a minor in Physics. Through the URECA and SPMS Odyssey Research Programmes, I have been learning and working on computational modeling of ultrafast optical spectroscopy, particularly Two-Dimensional Electronic Spectroscopy (2DES), polarization-resolved 2DES (P-2DES), and vibrational polariton systems.',
  ],
  interests: [
    'Two-Dimensional Electronic Spectroscopy (2DES)',
    'Polarization-Resolved 2DES (P-2DES)',
    'Vibrational Polaritons & Strong Coupling',
    'Photosynthetic Energy Transfer',
    'Computational Spectroscopy',
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/chaoyingcyq', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/quahcy/', icon: 'linkedin' },
  ] as SocialLink[],
  researchHighlights: [
    {
      date: 'Ongoing',
      category: 'Research',
      text: 'Learning and developing MATLAB simulations for two-dimensional electronic spectroscopy (2DES), polarization-resolved 2DES (P-2DES), and vibrational polariton systems at NTU.',
    },
    {
      date: 'Aug 2026',
      category: 'Poster',
      text: 'Presented a poster on polarization-resolved 2DES (P-2DES) for a three-level V-system at the DISCOVER URECA Poster Exhibition and the 2026 URECA / Odyssey Research Programme Poster Competition.',
      link: { label: 'View project', href: '/projects/p2des-v-system' },
    },
    {
      date: 'Jun 2026',
      category: 'Report',
      text: 'Submitted a URECA research report on MATLAB 2DES simulations of Chlorophyll a/b excitation energy transfer.',
      link: { label: 'Explore 2DES simulation', href: '/projects/chl-energy-transfer-2des' },
    },
  ] satisfies ResearchHighlight[],
  site: {
    title: 'Quah Chao Ying',
    description:
      'Quah Chao Ying, Chemistry Undergraduate at Nanyang Technological University (NTU). Physical chemistry, ultrafast spectroscopy (2DES, P-2DES), projects, CV, readings, and music.',
    footerNote: 'Built with Astro · Hosted on GitHub Pages',
  },
};
