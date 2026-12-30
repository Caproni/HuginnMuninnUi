export interface CaseStudy {
  slug: string;
  title: string;
  domain: string;
  summary: string;
  highlight: string;
  context: string;
  approach: string;
  outcome: string;
  stack: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'pipeline-integrity-predictive-analytics',
    title: 'Pipeline Integrity Predictive Analytics',
    domain: 'Oil & Gas / Machine Learning & AI',
    summary:
      'Leading the technical development and sale of an industry-leading predictive analytics solution for pipeline integrity.',
    highlight: 'New revenue streams estimated at £16m annually',
    context:
      'A significant share of the world’s pipelines cannot be inspected by conventional inline tools. Operators need a defensible way to prioritise maintenance and intervention when direct measurements are sparse, historical and uneven across thousands of kilometres of asset. The challenge was both technical and commercial: turn decades of inspection, repair and geospatial records into a capability that engineers would trust and clients would buy.',
    approach:
      'Built the data engineering foundation to unify inspection, repair and geospatial records, then developed machine-learning models with comprehensive train/test and cross-validation discipline. Model design was grounded in a working understanding of the physical mechanisms that cause pipelines to fail, rather than treating the problem as a generic prediction task. Consultancy offerings and software R&D were developed together so that client feedback shaped the product.',
    outcome:
      'Delivered a predictive analytics capability for the pipeline industry that now underpins a major commercial offering, with new revenue streams estimated at £16m annually. The work also established engineering understanding of failure mechanisms that continues to inform both consultancy and software development.',
    stack: [
      'Python',
      'Machine-learning pipelines',
      'Cross-validation',
      'Data engineering',
      'RESTful APIs',
      'Predictive services'
    ]
  },
  {
    slug: 'automated-report-creator',
    title: 'Automated Report Creator',
    domain: 'Software Product Development',
    summary:
      'Developed from scratch a major new software solution for a multidisciplinary engineering consultancy and delivered it to clients.',
    highlight: 'New software product delivered to clients',
    context:
      'Expert engineering reports were assembled manually from repeated analyses and data sources. The work was slow, error-prone and consumed senior specialist time that clients were paying for. A tooling approach was needed that could produce reliable, reviewable documents without hiding the underlying reasoning from the engineers responsible for them.',
    approach:
      'Designed and built the product from the ground up, combining data ingestion, document generation and clear review points so that domain specialists remained in control of the content. The solution was developed alongside client delivery rather than in isolation, allowing real reporting workflows to drive the design.',
    outcome:
      'The Automated Report Creator became a capability used by clients, reducing repetitive reporting effort and freeing experts to focus on analysis and judgement. It demonstrated how a consultancy can turn an internal workflow problem into a reusable software product.',
    stack: ['Python', 'Document generation', 'Data ingestion', 'Workflow design', 'Client delivery']
  },
  {
    slug: 'maritime-rigid-body-simulation',
    title: 'Maritime Rigid-Body Simulation',
    domain: 'Physics Simulation / Defence',
    summary:
      'Designed and conducted experiments and analysed data from trials and simulations for maritime and land-warfare concept development.',
    highlight: 'Experimental design, simulation and trial analysis',
    context:
      'Defence concept development required defensible evidence about how vessels and on-the-man sensors and communications devices would behave under realistic conditions. Trials are expensive and difficult to repeat, so the experimental design had to extract maximum information while accounting for uncertainty.',
    approach:
      'Combined maritime rigid-body simulation with carefully formulated experiments in response to specific hypotheses. Simulation results were checked against trial data, and analysis was presented to stakeholders in forms that supported decisions rather than simply reporting numbers.',
    outcome:
      'Delivered research and presentations that informed concept development, using simulation and experimental analysis to make efficient use of resources and give clear outcomes from complex trials.',
    stack: [
      'Rigid-body dynamics',
      'Experimental design',
      'Simulation',
      'Statistical analysis',
      'Technical presentation'
    ]
  },
  {
    slug: 'wind-energy-techno-economic-modelling',
    title: 'Techno-Economic Modelling for UK Wind Energy',
    domain: 'Energy / Economic Modelling',
    summary: 'Delivered techno-economic modelling to inform major UK investments in wind energy.',
    highlight: 'Analysis supporting major UK energy investment decisions',
    context:
      'Large-scale wind investments involve long horizons, uncertain costs and interacting technical and financial assumptions. Decision-makers needed a model that made those assumptions explicit and testable rather than burying them in a spreadsheet.',
    approach:
      'Built techno-economic models that connected engineering performance with cost and revenue assumptions, then used them to test sensitivity to the variables that mattered most. Work was carried out as part of regional leadership across energy and asset management, alongside stakeholders with different technical and commercial perspectives.',
    outcome:
      'Provided modelling evidence used to support major UK wind energy investments, demonstrating how careful analytical work can clarify trade-offs in capital-intensive decisions.',
    stack: ['Techno-economic modelling', 'Python', 'Sensitivity analysis', 'Energy systems', 'Decision support']
  }
];
