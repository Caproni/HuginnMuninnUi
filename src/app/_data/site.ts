export const SITE = {
  name: 'Huginn // Muninn',
  email: 'edmund@huginnmuninnresearch.com',
  location: 'Newcastle Upon Tyne, UK',
  linkedin: 'https://www.linkedin.com/in/edmundgeorgebennett',
  rockPaperScience: 'https://rockpaperscience.co.uk',
  positioning:
    'Independent technical consultancy turning difficult data and physics problems into software and predictive services that survive contact with production.',
  proofPoints: [
    { value: '£16m/yr', label: 'New revenue streams from a predictive pipeline-integrity capability' },
    { value: '60M+', label: 'Users of public-service software delivered as developer and technical lead' },
    { value: 'PhD', label: 'Physics and statistics applied to industrial research and delivery' }
  ]
} as const;

export interface Capability {
  number: string;
  title: string;
  description: string;
  slug: string;
}

export const CAPABILITIES: Capability[] = [
  {
    number: '01',
    title: 'Software Development',
    description: 'Complex architectures, data pipelines and production services built with maintainability in mind.',
    slug: 'software-and-data-engineering'
  },
  {
    number: '02',
    title: 'Data Science & AI',
    description: 'Predictive modelling, machine-learning pipelines and dashboards for informed, timely decisions.',
    slug: 'data-science-and-ai'
  },
  {
    number: '03',
    title: 'Physics Simulation',
    description: 'Rigid-body dynamics, experimental design and analysis of trials and simulations.',
    slug: 'physics-and-engineering-simulation'
  },
  {
    number: '04',
    title: 'Engineering Consultancy',
    description: 'Techno-economic modelling, research and technical leadership across challenging domains.',
    slug: 'engagement-models'
  }
];

export const DOMAINS = [
  'Maritime physical simulation',
  'Oil & gas',
  'Engineering consultancy',
  'Soldier systems and tactical psychology'
];
