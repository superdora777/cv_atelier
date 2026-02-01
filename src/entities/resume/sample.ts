import type { ResumeDocument } from './types';

export const sampleResume: ResumeDocument = {
  schemaVersion: 1,
  locale: 'en-US',
  updatedAt: new Date().toISOString(),
  basics: {
    name: 'Ekaterina Glushkova',
    title: 'Frontend Developer',
    email: 'katglushkova3008@gmail.com',
    phone: '+79021454820',
    location: 'Russia',
  },
  summary:
    'Frontend Developer focused on building polished, responsive, and scalable web applications. I work with React, Next.js, and TypeScript to deliver clean architecture, smooth UX, and production-ready interfaces.',
  links: [],
  experience: [
    {
      id: 'exp1',
      company: 'Freelance / Product Projects',
      role: 'Frontend Developer',
      location: 'Remote',
      startDate: '2021-01',
      highlights: [
        {
          id: 'exp1-h1',
          text: 'Built a corporate website for a biotech company using Next.js and TypeScript, implementing animations, parallax effects, smooth scrolling, i18n, and Tailwind CSS styling.',
        },
        {
          id: 'exp1-h2',
          text: 'Developed a charity landing page for a bee preservation initiative with YooKassa donations, responsive layouts, animations, and multilingual support.',
        },
        {
          id: 'exp1-h3',
          text: 'Created a VK Mini App for task management with task CRUD, status workflows, Redux Toolkit state management, and Firebase backend integration.',
        },
        {
          id: 'exp1-h4',
          text: 'Delivered educational and demo e-commerce projects (pizza shop, sneakers shop), handling API integration, application state, and end-user flows.',
        },
        {
          id: 'exp1-h5',
          text: 'Building a custom UI Kit focused on high configurability and a consistent design system approach.',
        },
      ],
    },
    {
      id: 'exp2',
      company: 'Banking Operations',
      role: 'Financial Data Specialist',
      location: 'Russia',
      highlights: [
        {
          id: 'exp2-h1',
          text: 'Worked with client financial data, including statement analysis, account turnover, and credit history review.',
        },
        {
          id: 'exp2-h2',
          text: 'Validated, reconciled, and structured data across internal banking systems.',
        },
        {
          id: 'exp2-h3',
          text: 'Prepared analytical reports and summary tables, collaborating cross-functionally and onboarding quickly into banking processes.',
        },
      ],
    },
  ],
  education: [
    {
      id: 'edu1',
      institution: 'Russian Presidential Academy of National Economy and Public Administration',
      degree: "Bachelor's Degree",
      startDate: '2020-09',
      endDate: '2024-06',
      location: 'Barnaul, Russia',
    },
  ],
  projects: [
    {
      id: 'pr1',
      name: 'Biotech Corporate Website',
      summary:
        'A corporate website built with Next.js and TypeScript with a strong visual experience and multilingual content.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'i18n'],
      highlights: [
        {
          id: 'pr1-h1',
          text: 'Implemented animations, parallax interactions, smooth scrolling, and responsive layouts.',
        },
      ],
    },
    {
      id: 'pr2',
      name: 'Bee Charity Landing',
      summary: 'A charity landing page with a donation workflow for a bee preservation project.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'YooKassa', 'i18n'],
      highlights: [
        {
          id: 'pr2-h1',
          text: 'Integrated payment flow via YooKassa and added multilingual support.',
        },
      ],
    },
    {
      id: 'pr3',
      name: 'VK Mini App: Task Manager',
      summary: 'A mini app for managing tasks and workflow statuses.',
      stack: ['TypeScript', 'Redux Toolkit', 'VK UI', 'Firebase'],
      highlights: [
        {
          id: 'pr3-h1',
          text: 'Implemented task CRUD operations and predictable state management.',
        },
      ],
    },
  ],
  skills: [
    {
      id: 'sk1',
      category: 'Frontend',
      skills: ['React', 'TypeScript', 'Next.js', 'Vite', 'Redux', 'Redux Toolkit', 'Zustand'],
    },
    {
      id: 'sk2',
      category: 'Styling',
      skills: ['Tailwind CSS', 'CSS Modules', 'Styled Components'],
    },
    {
      id: 'sk3',
      category: 'Additional',
      skills: ['i18n', 'REST API', 'Firebase'],
    },
  ],
  certifications: [],
};
