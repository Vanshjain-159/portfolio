export type ProjectCategory = 'All Work' | 'AI & DS' | 'Algorithms' | 'Web';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  role: string;
  summary: string;
  outcome: string;
  stack: string[];
  featured?: boolean;
  visualType: 'grid-engine' | 'api-gateway' | 'editorial-system';
  repoUrl: string;
  problem: string;
  solution: string;
  highlights: string[];
}

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface SkillItem {
  name: string;
  focus: string;
  category: 'Web' | 'Programming' | 'Foundations';
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  deliverables: string[];
}

export const PROFILE = {
  name: 'Vansh Jain',
  role: 'Integrated M.Tech (AI & DS) · School of Data Science and Forecasting',
  headline: 'Building strong foundations in AI, data science, and modern web engineering.',
  bio: 'I am an Integrated M.Tech student in Artificial Intelligence & Data Science at the School of Data Science and Forecasting. I combine structured problem solving in C++, Python, and Java with clean web development in HTML, CSS, and JavaScript.',
  email: 'vanshjaintkg@gmail.com',
  githubHandle: 'Vanshjain-159',
  githubUrl: 'https://github.com/Vanshjain-159',
  linkedinHandle: 'in/vansh-jain-176a473b8',
  linkedinUrl: 'https://www.linkedin.com/in/vansh-jain-176a473b8',
  portraitPath: '/assets/aistudio/vansh_6079cc41.png',
  availability: 'Integrated M.Tech AI & DS · Open to internships & projects',
};

export const METRICS: MetricItem[] = [
  {
    value: 'M.Tech',
    label: 'Integrated AI & Data Science',
    context: 'School of Data Science and Forecasting',
  },
  {
    value: '7',
    label: 'Core Technical Skills',
    context: 'HTML, CSS, JS, Python, C++, Java & Logic',
  },
  {
    value: 'C++ / Py',
    label: 'Algorithmic & Data Stack',
    context: 'Problem solving, data structures & analysis',
  },
  {
    value: 'Web',
    label: 'HTML · CSS · JavaScript',
    context: 'Structure, visual styling & interactivity',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'HTML',
    focus: 'Web Structure',
    category: 'Web',
  },
  {
    name: 'CSS',
    focus: 'Web Styling',
    category: 'Web',
  },
  {
    name: 'JavaScript',
    focus: 'Web Interactivity',
    category: 'Web',
  },
  {
    name: 'C++',
    focus: 'Programming',
    category: 'Programming',
  },
  {
    name: 'Python',
    focus: 'Programming',
    category: 'Programming',
  },
  {
    name: 'Java',
    focus: 'Programming',
    category: 'Programming',
  },
  {
    name: 'Problem Solving',
    focus: 'Logical Thinking & Algorithms',
    category: 'Foundations',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'forecasting-notebook',
    title: 'Data Exploration & Forecasting Toolkit',
    category: 'AI & DS',
    year: '2026',
    role: 'M.Tech AI & DS Coursework',
    summary:
      'Python workflows for cleaning structured datasets, analyzing trends, and evaluating baseline forecasting models at the School of Data Science and Forecasting.',
    outcome: 'Structured Python pipelines for reproducible data preprocessing',
    stack: ['Python', 'Data Analysis', 'Forecasting', 'Problem Solving'],
    featured: true,
    visualType: 'grid-engine',
    repoUrl: 'https://github.com/Vanshjain-159',
    problem:
      'Raw academic and real-world datasets often contain missing entries, inconsistent formats, and noisy signals that distort forecasting results.',
    solution:
      'Implemented modular Python scripts to normalize inputs, inspect feature distributions, and compare baseline forecasting metrics cleanly.',
    highlights: [
      'Modular Python functions for data cleaning and summary statistics',
      'Clear train/validation splits to prevent evaluation leakage',
      'Readable analytical outputs tailored for forecasting coursework',
    ],
  },
  {
    id: 'algorithmic-problem-suite',
    title: 'Algorithmic Problem Solving Archive',
    category: 'Algorithms',
    year: '2025',
    role: 'C++ · Java · Python',
    summary:
      'A structured collection of data structure implementations and logical algorithm solutions written across C++, Java, and Python.',
    outcome: 'Strengthened core reasoning across arrays, recursion, graphs & sorting',
    stack: ['C++', 'Java', 'Python', 'Algorithms'],
    visualType: 'api-gateway',
    repoUrl: 'https://github.com/Vanshjain-159',
    problem:
      'Writing efficient code requires understanding time and space trade-offs rather than relying on brute-force solutions.',
    solution:
      'Practiced translating problem constraints into clean algorithmic steps using C++ STL, Java object-oriented structures, and Python.',
    highlights: [
      'Clean, well-commented implementations in C++, Java, and Python',
      'Focus on edge-case handling, recursion trees, and complexity analysis',
      'Consistent logical decomposition from problem statement to working code',
    ],
  },
  {
    id: 'interactive-web-lab',
    title: 'Interactive Web Styling & DOM Lab',
    category: 'Web',
    year: '2025',
    role: 'Frontend Practice',
    summary:
      'Responsive multi-section web pages pairing semantic HTML structure with modern CSS layouts and vanilla JavaScript interactivity.',
    outcome: 'Clean layout systems built with semantic HTML, CSS & JavaScript',
    stack: ['HTML', 'CSS', 'JavaScript'],
    visualType: 'editorial-system',
    repoUrl: 'https://github.com/Vanshjain-159',
    problem:
      'Learning responsive layouts and browser events from first principles builds stronger intuition than jumping straight into abstractions.',
    solution:
      'Built clean page structures in HTML, styled responsive grids and typography in CSS, and wired dynamic UI behaviors with JavaScript.',
    highlights: [
      'Semantic HTML5 landmarks for clear document structure',
      'Responsive CSS Flexbox and Grid layouts across mobile and desktop',
      'Vanilla JavaScript DOM manipulation and form state validation',
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Web Structure, Styling & Interactivity',
    description:
      'Building clean, accessible web pages from the ground up with semantic HTML structure, responsive CSS styling, and interactive JavaScript.',
    tools: ['HTML (Web Structure)', 'CSS (Web Styling)', 'JavaScript (Web Interactivity)'],
  },
  {
    index: '02.',
    title: 'Core Programming Languages',
    description:
      'Writing structured, readable code across statically and dynamically typed languages for coursework, data workflows, and software foundations.',
    tools: ['C++ (Programming)', 'Python (Programming)', 'Java (Programming)'],
  },
  {
    index: '03.',
    title: 'Logical Thinking & AI Foundations',
    description:
      'Applying algorithmic reasoning, data structures, and quantitative analysis as part of my Integrated M.Tech in AI & Data Science.',
    tools: ['Problem Solving', 'Logical Thinking & Algorithms', 'Data Science & Forecasting'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Present',
    role: 'Integrated M.Tech Student — AI & Data Science',
    organization: 'School of Data Science and Forecasting',
    location: 'University Program',
    summary:
      'Pursuing an Integrated M.Tech degree focused on artificial intelligence, data science, statistical forecasting, and core computer science.',
    deliverables: [
      'Developing strong foundations in Python programming and data analysis',
      'Studying algorithmic problem solving, logical reasoning, and modeling concepts',
      'Applying structured software engineering practices across academic projects',
    ],
  },
  {
    period: 'Programming',
    role: 'Multi-Language Problem Solving & Algorithms',
    organization: 'C++ · Python · Java',
    location: 'Independent Practice',
    summary:
      'Strengthening logical thinking and algorithmic fluency by implementing core data structures and computational problems across three languages.',
    deliverables: [
      'Practicing time-and-space efficient solutions in C++ and Java',
      'Writing clean scripting and data-oriented code in Python',
      'Breaking complex problems into testable, modular functions',
    ],
  },
  {
    period: 'Web Craft',
    role: 'Frontend Foundations & GitHub Projects',
    organization: 'GitHub · Vanshjain-159',
    location: 'HTML · CSS · JavaScript',
    summary:
      'Building responsive layouts, semantic web documents, and interactive browser interfaces shared publicly on GitHub.',
    deliverables: [
      'Structuring semantic documents with HTML and styling layouts with CSS',
      'Adding interactive client-side behavior using JavaScript',
      'Maintaining clean, readable repositories on GitHub',
    ],
  },
];
