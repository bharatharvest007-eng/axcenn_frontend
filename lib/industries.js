// The four specialist industries. Each entry drives its menu link and /<slug> page.
// `card` is the text of the former homepage cards; it is not shown at the moment.
export const INDUSTRIES = [
  {
    slug: 'construction-recruitment',
    name: 'Construction',
    noun: 'construction',
    navRoles: 'Project Managers, Superintendents, Estimators',
    meta: {
      title: 'Construction Recruitment for US Employers | AXCENN',
      description: 'Permanent recruitment for US construction companies: project managers, superintendents, estimators, site engineers and skilled trades. Discuss your hiring requirement with AXCENN.'
    },
    image: {
      src: '/assets/construction-civil.svg',
      position: 'center 25%',
      cardAlt: 'Illustration of a tower crane and steel building frame on a construction site',
      heroAlt: 'Illustration of a tower crane and steel building frame on a construction site'
    },
    card: {
      summary: 'Recruitment support for construction companies seeking qualified professionals across project management, estimating, engineering and construction operations.',
      positions: [
        'Construction Project Managers',
        'Project Engineers',
        'Structural Estimators',
        'Construction Superintendents',
        'Site Supervisors'
      ],
      link: 'Explore Construction'
    },
    heading: 'Construction Recruitment for US Employers',
    lead: 'We help US general contractors, specialty contractors and construction firms find and screen permanent hires for project, site and office roles.',
    roles: [
      'Construction Project Manager',
      'Project Engineer',
      'Structural Estimator',
      'Construction Superintendent',
      'Site Supervisor',
      'Site / Field Engineer',
      'Safety Manager (EHS)',
      'Scheduler / Project Controls',
      'Quantity Surveyor / Cost Engineer',
      'Civil Engineer',
      'MEP Coordinator',
      'Foreman',
      'Equipment Operator'
    ],
    focus: [
      {
        title: 'Experience that matches the work',
        text: 'We assess candidates against the project types, scale and site conditions you describe, not job titles alone.'
      },
      {
        title: 'Credentials captured up front',
        text: 'We record the licenses and safety training your role requires, such as OSHA certification levels, so you can verify them at interview.'
      },
      { title: 'Travel and relocation confirmed', text: 'Location, travel and relocation expectations are discussed early to reduce late-stage drop-off.' }
    ],
    capabilities: [
      'A role briefing to define scope, project types and must-have experience',
      'Targeted sourcing of construction professionals for your location',
      'Screening on experience, certifications, availability and compensation',
      'A shortlist with a concise summary for each candidate',
      'Interview scheduling and follow-up through to offer'
    ]
  },
  {
    slug: 'manufacturing-recruitment',
    name: 'Manufacturing',
    noun: 'manufacturing',
    navRoles: 'CNC Machinists, Quality Inspectors, Supervisors',
    meta: {
      title: 'Manufacturing Recruitment for US Employers | AXCENN',
      description: 'Permanent recruitment for US manufacturers: plant managers, production supervisors, manufacturing and quality engineers, maintenance technicians and CNC machinists.'
    },
    image: {
      src: '/assets/eGWU4HJ6mdvQgcXTaYwEuIanotE.png',
      position: 'center 40%',
      cardAlt: 'Industrial manufacturing environment',
      heroAlt: 'Engineers in hard hats reviewing a tablet beside industrial robotic arms'
    },
    card: {
      summary: 'Supporting manufacturing organizations with recruitment for production, machining, quality control and industrial operations.',
      positions: [
        'CNC Machinists',
        'CNC Lathe Operators',
        'CNC Mill Operators',
        'Quality Inspectors',
        'Production Supervisors'
      ],
      link: 'Explore Manufacturing'
    },
    heading: 'Manufacturing Recruitment for US Employers',
    lead: 'We support US manufacturers with permanent recruitment for plant leadership, engineering, quality and skilled production roles.',
    roles: [
      'CNC Machinist',
      'CNC Lathe Operator',
      'CNC Mill Operator',
      'Quality Inspector',
      'Production Supervisor',
      'Plant Manager',
      'Manufacturing Engineer',
      'Process Engineer',
      'Quality Engineer / QA Manager',
      'Maintenance Manager',
      'Maintenance Technician',
      'Industrial Electrician',
      'EHS Specialist',
      'Materials / Production Planner',
      'Continuous Improvement (Lean) Specialist'
    ],
    focus: [
      {
        title: 'Shift and site realities',
        text: 'Shift patterns, overtime and on-site expectations are confirmed with candidates before they reach your shortlist.'
      },
      {
        title: 'Technical depth',
        text: 'We screen for the processes, equipment and methods you specify, such as CNC, PLC or Lean and Six Sigma experience.'
      },
      { title: 'Quality and safety mindset', text: 'We ask about experience with the quality and safety systems your plant uses, such as ISO 9001.' }
    ],
    capabilities: [
      'A role briefing covering processes, equipment, shifts and team structure',
      'Targeted sourcing of manufacturing professionals for your plant location',
      'Screening on technical skills, certifications, availability and compensation',
      'A shortlist with a concise summary for each candidate',
      'Interview scheduling and follow-up through to offer'
    ]
  },
  {
    slug: 'engineering-recruitment',
    name: 'Engineering',
    noun: 'engineering',
    navRoles: 'Mechanical, Civil, Structural & Design Engineers',
    meta: {
      title: 'Engineering Recruitment for US Employers | AXCENN',
      description: 'Permanent recruitment of civil, structural, mechanical, electrical, controls and design engineers for US engineering firms and industrial employers.'
    },
    image: {
      src: '/assets/KV9knBQVZNjxApF0MAllOKL7k.png',
      position: 'center 15%',
      cardAlt: 'Team reviewing technical drawings on a large transparent display',
      heroAlt: 'Team reviewing technical drawings on a large transparent display'
    },
    card: {
      summary: 'Connecting engineering organizations with skilled technical professionals across design, project execution and engineering operations.',
      positions: ['Mechanical Engineers', 'Civil Engineers', 'Structural Engineers', 'Design Engineers', 'Project Engineers'],
      link: 'Explore Engineering'
    },
    heading: 'Engineering Recruitment for US Employers',
    lead: 'We help US engineering firms and industrial employers hire permanent engineering talent across civil, structural, mechanical, electrical and design disciplines.',
    roles: [
      'Mechanical Engineer',
      'Civil Engineer',
      'Structural Engineer',
      'Design Engineer',
      'Project Engineer',
      'Electrical Engineer',
      'Controls / Automation Engineer',
      'MEP Engineer',
      'Drafter / Designer',
      'Field Service Engineer',
      'Quality / Reliability Engineer',
      'Engineering Manager'
    ],
    focus: [
      {
        title: 'Discipline-specific screening',
        text: 'Candidates are assessed on the software, design codes and project types relevant to your discipline.'
      },
      { title: 'Licensure where required', text: 'We record Professional Engineer (PE) or Engineer-in-Training (EIT) status when your role calls for it.' },
      { title: 'Design office or field', text: 'We distinguish design-office experience from site and field experience so the shortlist fits the role.' }
    ],
    capabilities: [
      'A role briefing covering discipline, tools, codes and project portfolio',
      'Targeted sourcing of engineers for your location and sector',
      'Screening on technical experience, licensure, availability and compensation',
      'A shortlist with a concise summary for each candidate',
      'Interview scheduling and follow-up through to offer'
    ]
  },
  {
    slug: 'logistics-skilled-trades-recruitment',
    name: 'Logistics & Skilled Trades',
    noun: 'logistics & skilled trades',
    navRoles: 'Warehouse, Operations, Dispatch & Maintenance',
    meta: {
      title: 'Logistics & Skilled Trades Recruitment | AXCENN',
      description: 'Permanent recruitment for US warehouse, distribution and transportation operations, and for skilled trades including electricians, welders, HVAC technicians and mechanics.'
    },
    image: {
      src: '/assets/KK11Wd9kpTMkQFOs1sW6WYzIH0.png',
      position: 'center 40%',
      cardAlt: 'Logistics team in a control room with world maps and live operations data',
      heroAlt: 'Logistics team in a control room with world maps and live operations data'
    },
    card: {
      summary: 'Recruitment support for logistics, distribution, warehouse operations and skilled technical positions.',
      positions: [
        'Warehouse Supervisors',
        'Operations Managers',
        'Dispatch Coordinators',
        'Maintenance Technicians',
        'Skilled Trades Professionals'
      ],
      link: 'Explore Logistics & Trades'
    },
    heading: 'Logistics & Skilled Trades Recruitment',
    lead: 'We help US employers recruit permanent staff for warehouse, distribution and transportation operations, and for skilled trades roles.',
    roles: [
      'Warehouse Supervisor',
      'Operations Manager',
      'Dispatch Coordinator',
      'Maintenance Technician',
      'Skilled Trades Professional',
      'Warehouse Manager',
      'Distribution Center Supervisor',
      'Logistics Coordinator',
      'Transportation / Fleet Manager',
      'Inventory Control Specialist',
      'Forklift Operator',
      'CDL Driver',
      'Electrician',
      'Welder',
      'HVAC Technician'
    ],
    focus: [
      {
        title: 'Licenses and certifications',
        text: 'We capture CDL class, forklift certification, trade licenses or apprenticeship background where your role requires them.'
      },
      { title: 'Reliability and availability', text: 'Shift preferences, start dates and commute are confirmed before a candidate is put forward.' },
      {
        title: 'Hands-on experience',
        text: 'We screen for the equipment, systems and trade specialties you need, such as warehouse management systems or welding processes.'
      }
    ],
    capabilities: [
      'A role briefing covering shifts, equipment, licenses and site details',
      'Targeted sourcing of logistics and trades professionals for your location',
      'Screening on hands-on experience, credentials, availability and pay expectations',
      'A shortlist with a concise summary for each candidate',
      'Interview scheduling and follow-up through to offer'
    ]
  }
];

// "Industries We Serve" photo wall on the homepage, as on www.axcennconsulting.com: four columns of two.
// `wide` is the photo for desktop, `small` the darker cut for tablets and phones. The heights of the small cuts
// (they are all 1252 wide) set the shape of each tile and add up to the same total in every column.
export const INDUSTRY_WALL = [
  [
    { name: 'BFSI', wide: '/assets/uPZz5ugzIOPDHc0yfURwvygvI.png', small: '/assets/S78VxlDWkU9ifUgMx1eoUn2k.png', height: 1280 },
    { name: 'Retail & E-Commerce', wide: '/assets/xhHQIyqWOln6Uyc17dw24Jj5F7Y.png', small: '/assets/bDJuOA8v2z2CGaNQSfvCndsurOA.png', height: 1953 }
  ],
  [
    { name: 'Information Technology (IT)', wide: '/assets/T4ooEOlaDdlHkFgO6042HENIQc.png', small: '/assets/iIVOs8ROlHMh0Jf0VhR5gyqDxvA.png', height: 1808 },
    { name: 'Logistics & Supply Chain', wide: '/assets/KK11Wd9kpTMkQFOs1sW6WYzIH0.png', small: '/assets/VkI7mKhXMjDgXHNmD60pPYvgCE.png', height: 1425 }
  ],
  [
    { name: 'Healthcare & Life Sciences', wide: '/assets/5xQjG58r6S7wwT7lAS3QBnpoqwo.png', small: '/assets/2DfTesZKWMkQ5NF5n2k8o5Bdlg.png', height: 1400 },
    { name: 'Consulting & Professional Services', wide: '/assets/Dvw2jyxTWItYrPdMtoBn5OnSyLI.png', small: '/assets/DlvcUk94UPrYKFYkMRIGu2IZtU.png', height: 1833 }
  ],
  [
    { name: 'Engineering & Manufacturing', wide: '/assets/eGWU4HJ6mdvQgcXTaYwEuIanotE.png', small: '/assets/np9klevhUL3lUPYRTsZM0Hr2R3E.png', height: 2064 },
    { name: 'Telecom & Media', wide: '/assets/ve39ctJ4uWpGz4Nu9bpgkTCxw.png', small: '/assets/Tk00xJodsF9qU7pZixjvqzYrzs.png', height: 1168 }
  ]
];

export const getIndustry = slug => INDUSTRIES.find(i => i.slug === slug);
