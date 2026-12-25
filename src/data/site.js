// ------------------------------------------------------------------
// Everything shown on the home page lives in this file.
// Edit the text here; you should rarely need to touch the components.
// Articles are separate markdown files in src/content/writing.
// ------------------------------------------------------------------

export const profile = {
  name: 'Emtiasur Rahman',
  tagline:
    'PhD student in Computer Science at The University of Alabama in Huntsville, working on cybersecurity, systems security and large language models.',
  about: [
    'I teach and do research in the Cybersecurity Lab at UAH, where I write Windows API modules in C and C++ for the BEAST framework.',
    'Before starting the PhD I spent about four years as a software engineer in Bangladesh, building university administration software and a national land record system.',
  ],
  location: 'Huntsville, Alabama, USA',
  photo: 'images/uah-hero-transparent.webp',
  cv: 'Emtiasur-Rahman-CV-Resume.pdf',
}

export const links = [
  { label: 'er0092@uah.edu', href: 'mailto:er0092@uah.edu', icon: 'mail' },
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?hl=en&user=jqbkODgAAAAJ',
    icon: 'scholar',
  },
  { label: 'GitHub', href: 'https://github.com/emti19', icon: 'code' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/emtiasur-rahman', icon: 'link' },
]

export const contact = [
  { label: 'University', value: 'er0092@uah.edu', href: 'mailto:er0092@uah.edu' },
  { label: 'Personal', value: 'emtias763@gmail.com', href: 'mailto:emtias763@gmail.com' },  
  { label: 'Phone', value: '+1(256)-348-3420', href: 'tel:+12563483420' },
]

export const research = [
  {
    title: 'BEAST framework',
    place: 'Cybersecurity Lab, The University of Alabama in Huntsville',
    period: 'Aug 2026 – present',
    points: [
      'I develop custom Windows API modules in C/C++ for BEAST, a DARPA-funded cybersecurity research initiative led by Dr. Bramwell Brizendine.',
    ],
  },
]

export const publications = [
  {
    title:
      'A Deep Learning Approach to Detect Plagiarism in Bengali Textual Content using Similarity Algorithms',
    authors: ['A. Islam', 'E. Rahman', 'A. A. Chowdhury', 'M. A. N. Mojumder'],
    me: 'E. Rahman', // this name is shown in bold
    venue:
      'Proceedings of the 2023 IEEE International Conference on Contemporary Computing and Communications (InC4), Bangalore, India',
    year: '2023',
    doi: '10.1109/InC457730.2023.10262998',
  },
]

export const education = [
  {
    title: 'PhD in Computer Science',
    place: 'The University of Alabama in Huntsville',
    period: 'Aug 2026 – present',
    points: [
      'Focus: cybersecurity, systems security and large language models. Expected May 2030.',
      'Current GPA 3.33 / 4.00',
    ],
  },
  {
    title: 'B.Sc. in Computer Science and Engineering',
    place: 'Sylhet Engineering College, Shahjalal University of Science and Technology, Bangladesh',
    period: '2018 – 2022',
    points: ['CGPA 3.61 / 4.00 (last four semesters 3.82 / 4.00)'],
  },
]

export const experience = [
  {
    title: 'Graduate Teaching Assistant and Lab Member',
    place: 'Cybersecurity Lab, The University of Alabama in Huntsville',
    period: 'Aug 2026 – present',
  },
  {
    title: 'Assistant Programmer',
    place: 'International Islamic University Chittagong, Bangladesh',
    period: 'May 2024 – Jul 2026',
    points: [
      'Architected and maintained the university’s HR and administrative automation software, optimizing relational database queries and system performance.',
      'Managed backend security, access controls and ongoing maintenance for the core web infrastructure.',
    ],
  },
  {
    title: 'Junior Software Engineer',
    place: 'Soft BD Ltd., Dhaka, Bangladesh',
    period: 'Feb 2023 – Apr 2024',
    points: [
      'Engineered backend services and designed normalized relational database schemas for a large-scale Digital Land Record Management System.',
    ],
  },
  {
    title: 'Software Engineering Intern',
    place: 'Technext Ltd., Sylhet, Bangladesh',
    period: 'Mar 2022 – Oct 2022',
    points: [
      'Built modular, reusable frontend components with React, Bootstrap and Tailwind CSS across more than five production web applications.',
    ],
  },
]

export const projects = [
  {
    group: 'Land services for the Government of Bangladesh',
    items: [
      {
        name: 'Digital Land Record Management System (DLRMS)',
        description: 'Gives the public access to land records and related government services.',
        href: 'https://dlrms.land.gov.bd/',
        linkLabel: 'dlrms.land.gov.bd',
      },
      {
        name: 'Land Automation Management Service (LAMS)',
        description: 'Human resource management for the Ministry of Land.',
        href: 'https://lams.land.gov.bd/',
        linkLabel: 'lams.land.gov.bd',
      },
      {
        name: 'Land Service Gateway (LSG)',
        description: 'A single entry point to all the services of the Ministry of Land. Login required.',
        href: 'https://land.gov.bd/',
        linkLabel: 'land.gov.bd',
      },
    ],
  },
  {
    group: 'University services for the International Islamic University Chittagong',
    items: [
      {
        name: 'IIUC Website',
        description: 'Official website for the International Islamic University Chittagong.',
        href: 'https://iiuc.ac.bd/',
        linkLabel: 'iiuc.ac.bd',
      },
    ],
  },
  
  {
    group: 'Frontend builds',
    items: [
      {
        name: 'WPERP',
        description: 'Marketing site for an ERP plugin that runs a business from the WordPress dashboard.',
        href: 'https://eloquent-pike-a42601.netlify.app/',
        linkLabel: 'View the site',
      },
      {
        name: 'ThemeWagonHire',
        description: 'Fully responsive single-page application for a developer hiring agency.',
        href: 'https://theme-wagon-hire.vercel.app/',
        linkLabel: 'View the site',
      },
      {
        name: 'Fluid Support',
        description: 'Marketing site for a WordPress customer support product.',
        href: 'https://sharp-torvalds-16e1cf.netlify.app/',
        linkLabel: 'View the site',
      },
    ],
  },
]

export const skills = [
  { label: 'Languages', value: 'C, C++, Python, JavaScript, SQL, PHP' },
  {
    label: 'Systems and security',
    value: 'Windows API, binary and malware analysis, reverse engineering (Ghidra)',
  },
  {
    label: 'Frameworks and databases',
    value: 'NestJS, Express.js, React, Oracle, MySQL, TypeORM',
  },
  { label: 'Developer tools', value: 'Git, GitHub, GitLab, VS Code, REST APIs, JWT' },
  {
    label: 'Problem solving',
    value:
      'More than 600 problems solved in C/C++ and Python on online judges. Runner-up, SEC Intra-Hackathon 2019. Three inter-university programming contests (ranked 34th, 36th and 54th).',
  },
]
