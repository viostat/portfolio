export const profile = {
  name: 'Aidan Can Erguner',
  role: 'Builder · Engineer · IBDP Student',
  location: 'Istanbul, Turkey',
  email: 'aidan.erguner@gmail.com',
  cv: '/Aidan-Can-Erguner-CV.pdf',
  tagline:
    'I build things I can measure, test, and improve — at the intersection of mathematics, physics, and computer science.',
  about: [
    'I\u2019m an IB Diploma student who loves to build. Over my high-school years I\u2019ve channelled that into FIRST Robotics — as Captain of the Mechanical & CAD teams and, more recently, a Youth Mentor — turning design ideas into real robots that won national and international awards.',
    'Away from the workshop, I create personal projects that weave together my passion for maths, physics, and computer science: numerical models, simulations, and tools I can validate against real data.',
  ],
};

export type Metric = {
  value: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

// Strongest achievement + technical results, folded into one proof strip.
export const metrics: Metric[] = [
  { value: 1, decimals: 0, suffix: 'st', label: 'in Turkey — MIT EWB ’26 (Individual & Team)' },
  { value: 4, decimals: 0, suffix: '×', label: 'FIRST Robotics World Championships' },
  { value: 0.9, decimals: 1, suffix: 'mm', label: 'Max error — airsoft trajectory model (RK4)' },
  { value: 0.998, decimals: 3, prefix: 'R² ', suffix: '', label: 'Young’s modulus experiment fit' },
];

// Skills + themes as a moving design element.
export const marquee = [
  'Python',
  'Java',
  'JavaScript',
  'MySQL',
  'SolidWorks',
  'Onshape',
  'Numerical Methods',
  'Differential Equations',
  'Monte Carlo',
  'CAD',
  'Robotics',
  'Simulation',
];

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  year: string;
  kind: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'BusRoute',
    blurb:
      'A Java app that optimises school-bus routes with a TSP-style solver over the Google Maps Distance Matrix API — Swing UI, MySQL, tested on real Istanbul stops.',
    tags: ['Java', 'Google Maps API', 'MySQL', 'Swing'],
    year: '2025',
    kind: 'Full-stack app',
  },
  {
    title: 'Neural Network from Scratch',
    blurb:
      'A small deep-learning library built from first principles in Python — forward/backprop, gradient checking, SGD, and regularisation — to really understand what happens under the hood.',
    tags: ['Python', 'NumPy', 'Deep Learning'],
    year: '2025',
    kind: 'Library',
  },
  {
    title: 'Modelling an Airsoft BB\u2019s Trajectory',
    blurb:
      'A multi-stage flight model under aerodynamic drag: an analytical closed-form ODE solution validated against a self-coded RK4 integrator to sub-millimetre accuracy over 30 m.',
    tags: ['Python', 'Numerical Methods', 'Math AA HL'],
    year: '2025',
    kind: 'Research / IA',
  },
  {
    title: 'Young\u2019s Modulus via Cantilever Deflection',
    blurb:
      'An experiment using the Euler\u2013Bernoulli beam model with photographic deflection analysis and linear regression (R\u00b2 = 0.998), yielding E = 206 \u00b1 23 GPa — within 3.1% of literature.',
    tags: ['Experiment', 'Regression', 'Physics HL'],
    year: '2025',
    kind: 'Research / IA',
  },
  {
    title: 'StockPath Lab',
    blurb:
      'A Python toolkit that downloads real market data, calibrates stochastic price models (GBM and regime-switching volatility), runs Monte Carlo simulations, and visualises where models hold or break.',
    tags: ['Python', 'Monte Carlo', 'Modelling'],
    year: '2025',
    kind: 'Toolkit',
  },
  {
    title: 'Forest Fire & CO Simulator',
    blurb:
      'A cellular-automata simulator modelling wildfire spread and CO emissions across wind and fuel-density scenarios — built to explain climate risk through data-driven modelling.',
    tags: ['Python', 'Cellular Automata', 'Simulation'],
    year: '2024',
    kind: 'Simulation',
  },
];

export type Award = {
  title: string;
  detail: string;
  year: string;
};

export const awards: Award[] = [
  {
    title: 'MIT EWB Science & Engineering Competition',
    detail: '1st Place in Turkey — Individual & Team',
    year: '2026',
  },
  {
    title: 'Harvard Crimson Physics Bowl',
    detail: 'Turkey Individual Champion · MENA + Africa 2nd',
    year: '2025',
  },
  {
    title: 'Harvard Crimson Math Bowl',
    detail: 'Turkey 3rd (Team) · Individual Merit Award',
    year: '2025',
  },
  {
    title: 'FRC Engineering Inspiration Award',
    detail: 'San Francisco Regional & Houston World Championship',
    year: '2022',
  },
];

export const roles = [
  'Mechanics & CAD Lead / Youth Mentor — FRC X-SHARC #6838',
  'Membership Committee President — Rotary Interact',
];

export const skills = [
  'Python',
  'Java',
  'JavaScript',
  'HTML / CSS',
  'MySQL',
  'SolidWorks',
  'Onshape',
];
