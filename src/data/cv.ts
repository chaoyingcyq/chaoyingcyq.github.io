export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  location: string;
  details: string[];
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
}

export interface PresentationEntry {
  date: string;
  title: string;
  authors: string;
  venue: string;
  highlight?: string;
  abstract?: string;
  bibtex?: string;
  links?: {
    label: string;
    href: string;
  }[];
}

export interface AwardEntry {
  year: string;
  title: string;
  issuer: string;
  note?: string;
}

export interface TeachingEntry {
  term: string;
  role: string;
  course: string;
  institution: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const cvData = {
  // Optional: place your compiled PDF at `public/cv.pdf` and set this to '/cv.pdf'
  pdfPath: '',
  lastUpdated: 'January 2027',
  summary:
    'Year 3 Chemistry undergraduate at Nanyang Technological University (NTU) with a minor in Physics. Combines wet-lab and industrial R&D training (Applied Chemistry diploma, Evonik SEA internship) with undergraduate research in computational ultrafast spectroscopy (2DES and P-2DES).',
  education: [
    {
      period: 'Sep 2024 – Aug 2028',
      degree: 'B.Sc. (Hons) in Chemistry & Biological Chemistry (Minor in Physics)',
      institution: 'Nanyang Technological University (NTU)',
      location: 'Singapore',
      details: [
        'Programmes: URECA, SPMS Odyssey Research Programme',
        'Chemistry is so cool that I decided to do it again! ദ്ദി ˉ͈̀꒳ˉ͈́ )✧',
      ],
    },
    {
      period: 'Apr 2019 – Apr 2022',
      degree: 'Diploma in Applied Chemistry',
      institution: 'Singapore Polytechnic',
      location: 'Singapore',
      details: ['Chemistry is cool! ദ്ദി ˉ͈̀꒳ˉ͈́ )✧'],
    },
  ] satisfies EducationEntry[],
  experience: [
    {
      period: '2025 – Present',
      role: 'Undergraduate Researcher',
      organization: 'Ultrafast Spectroscopy Research Group, NTU',
      location: 'Singapore',
      highlights: [
        'Write MATLAB simulations for time-resolved 2DES and polarization-resolved 2DES (P-2DES) spectra using third-order response functions and orientational averaging.',
        'Model excitation energy transfer kinetics in Chlorophyll a / b and explore vibrational polariton dynamics under cavity coupling.',
      ],
    },
    {
      period: 'Industry',
      role: 'Research Assistant / Intern',
      organization: 'Evonik (SEA)',
      location: 'Singapore',
      highlights: [
        'Assisted with material synthesis, routine analytical characterization, and experimental data analysis.',
      ],
    },
    {
      period: 'NTU',
      role: 'Chemical Store Executive',
      organization: 'Nanyang Technological University',
      location: 'Singapore',
      highlights: [
        'Supported laboratory chemical inventory tracking, stock logistics, and routine safety compliance.',
      ],
    },
    {
      period: '2026 – Present',
      role: 'Peer Tutor (CM2061)',
      organization: 'NTU CCEB',
      location: 'Singapore',
      highlights: [
        'Help fellow undergraduates work through physical and analytical chemistry coursework and practice problems.',
      ],
    },
    {
      period: 'Jan 2022 – Mar 2026',
      role: 'Mentor (Volunteer)',
      organization: 'Chinese Development Assistance Council (CDAC)',
      location: 'Singapore',
      highlights: [
        'Weekly 1-on-1 mentoring sessions in mathematics and science over four years (pretty chill, ezpz). ദ്ദി◝ ⩊ ◜.ᐟ',
      ],
    },
  ] satisfies ExperienceEntry[],
  presentations: [
    {
      date: 'Aug 2026',
      title: 'Polarization-Resolved Two-Dimensional Electronic Spectroscopy (2DES)',
      authors: 'Quah, C. Y.',
      venue:
        'DISCOVER URECA Poster Exhibition & 2026 URECA / Odyssey Research Programme Poster Competition, SPMS, NTU',
      highlight: 'Poster',
      abstract:
        'This work simulates polarization-resolved 2DES (P-2DES) for a three-level V-system representing metal-free phthalocyanine ($\\mathrm{H_2Pc}$) with orthogonal $Q_x$ and $Q_y$ transition dipoles. Using isotropic orientational scaling factors for parallel ($S_\\parallel = \\langle ZZZZ \\rangle$) and perpendicular ($S_\\perp = \\langle ZZXX \\rangle$) signals, third-order response functions under the second-order cumulant approximation are simulated in MATLAB at $T_w = 0.1\\ \\mathrm{ps}$ to form cross-peak ($S_{\\mathrm{CP}} = -S_\\parallel + 3S_\\perp$), diagonal-peak ($S_{\\mathrm{DP}} = 2S_\\parallel - S_\\perp$), and magic-angle ($S_{\\mathrm{MA}} = S_\\parallel + 2S_\\perp$) spectra, removing dominant diagonal backgrounds to isolate weak cross-peak coupling features.',
    },
    {
      date: 'Feb–Mar 2026',
      title: 'CCEB25093: Ultrafast Multidimensional Optical Spectroscopy of Complex Chemical and Biological Systems',
      authors: 'Quah, C. Y.',
      venue:
        'NTU URECA Research Abstract & Symposium Poster',
      highlight: 'Poster',
      abstract:
        'This project develops a MATLAB computational framework to simulate ultrafast excitation energy transfer in a coupled Chlorophyll a and Chlorophyll b system. By diagonalizing the two-state kinetic rate matrix and applying 2D Fourier transforms, the model produces simulated 2D correlation maps across waiting times $T = 0.0$ to $0.5\\ \\mathrm{ps}$, establishing a baseline for studying photosynthetic energy transfer before extending to stochastic Liouville equations for line broadening and spectral diffusion.',
    },
  ] as PresentationEntry[],
  awards: [] as AwardEntry[],
  teaching: [] as TeachingEntry[],
  skills: [
    {
      category: 'Wet Lab & Synthetic Chemistry',
      items: [
        'Quantitative solution preparation & serial dilutions',
        'Volumetric & gravimetric analysis (titrations)',
        'Material & organic synthesis',
        'Extraction, recrystallization & vacuum filtration',
        'Chemical inventory, waste management & lab safety compliance',
      ],
    },
    {
      category: 'Analytical & Spectroscopic Techniques',
      items: [
        'NMR spectral processing & interpretation (¹H, ¹³C)',
        'UV-Vis & FT-IR spectroscopy',
        'Optical spectroscopy & reaction kinetics',
        'Chromatography & analytical characterization',
      ],
    },
    {
      category: 'Scientific Computing & Data Analysis',
      items: [
        'MATLAB',
        'Python (NumPy, SciPy, PyTorch, scikit-learn, RDKit, LightGBM)',
        'R (dplyr, ggplot2, caret)',
        'LaTeX',
      ],
    },
    {
      category: 'Chemistry & Spectroscopy Software',
      items: ['TopSpin', 'SpinWorks 4', 'GaussView', 'ChemDraw'],
    },
  ] satisfies SkillGroup[],
};
