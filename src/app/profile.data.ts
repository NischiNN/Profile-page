// All portfolio content lives here. Edit this file to update the site.

export interface CaseStudy {
  sector: string;
  client: string;      // Describe the client without naming them unless you have permission
  icon: string;        // SVG path drawn on a 24 x 24 grid
  flow: string[];      // The client's process, in order
  problem: string;
  work: string;
  result: string;
  published: boolean;  // false = visible only with `npm start`, never shown on the live site
}

export const caseStudies: CaseStudy[] = [
  {
    sector: 'Healthcare',
    client: 'Healthcare client, UAE',
    icon: 'M12 20s-8-4.8-8-10.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6C20 15.2 12 20 12 20zM7 12h3l1.5-3 2 5 1.2-2H17',
    flow: ['New Enquiry', 'Instant Reminder', 'Second Reminder', 'Manager Alert'],
    problem: 'Enquiries came in from Meta ad forms, WhatsApp and the website, and the sales team had to respond to each one immediately.',
    work: 'I brought every enquiry into Pronnel and automated the follow-up. If a reminder is missed, another goes out by email and browser notification. If there is still no action, the manager is told automatically.',
    result: 'Marketing, sales and stakeholders each follow progress on their own dashboard.',
    published: true,
  },
  {
    sector: 'Education',
    client: 'Education client with large lists of potential students',
    icon: 'M2 9l10-5 10 5-10 5zM6 11.5V16c2 2.5 10 2.5 12 0v-4.5M22 9v6',
    flow: ['Import Contacts', 'AI Call', 'Sort by Response', 'WhatsApp Message'],
    problem: 'The team needed to call their potential students, sort them by response and still reach those who missed the call.',
    work: 'I set up automation so that AI calls each imported contact and marks them as interested, not interested or not connected. One feature the client needed was missing, so I took ownership, closed the gap with the team and tested it manually.',
    result: 'Contacts who miss the call automatically receive a WhatsApp template message.',
    published: true,
  },
  {
    sector: 'Doctors & Clinics',
    client: 'Appointment booking for doctors',
    icon: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M12 12.5v6M9 15.5h6',
    flow: ['Schedule Defined', 'Open Slots Shown', 'Patient Books', 'Reminder Sent'],
    problem: 'Patients could pick slots at random, so bookings did not always match the doctor’s working hours. They also needed quick answers.',
    work: 'I manually tested and documented appointment scheduling, and held sync meetings on it with the team. The clinic defines its working days, non-working days and hours, and patients see only the slots that fit. I also configured WhatsApp and call reminders, call transfer, and a chatbot that answers from the knowledge base and website.',
    result: 'Patients book within the doctor’s schedule and are reminded of their visits. Doctors receive a report with their patient count and details.',
    published: true,
  },
  {
    sector: 'Real Estate',
    client: 'Property management client, UAE',
    icon: 'M4 21V8l8-5 8 5v13zM9 21v-6h6v6M8.5 11h1M14.5 11h1',
    flow: ['Complaint Raised', 'Chatbot Responds', 'Reminder Sent', 'Progress Tracked'],
    problem: 'Complaints and property management needed to be handled together in one system.',
    work: 'I configured complaint management, a chatbot for customer queries and reminders for the team.',
    result: 'Properties, complaints and follow-ups are managed in a single CRM.',
    published: true,
  },
];

export const facts = [
  { value: 4, suffix: ' Years', text: 'At a B2B SaaS company' },
  { value: 6, suffix: '+ Clients', text: 'Onboarded in the past year' },
  { value: 2, suffix: ' Years', text: 'Focused on building web app screens' },
];

// `icon` is an SVG path drawn on a 24 x 24 grid.
export const steps = [
  {
    title: 'Listen',
    icon: 'M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5zM9 11h8M9 14h5',
    text: 'I am the primary client contact, so I hear the problem directly.',
  },
  {
    title: 'Define',
    icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
    text: 'I write the BRD and user stories, and check what existing features already solve.',
  },
  {
    title: 'Build',
    icon: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
    text: 'I configure the product and turn any gaps into clear development tasks.',
  },
  {
    title: 'Test',
    icon: 'M9 4h6v3H9zM9 5H5v16h14V5h-4M9 14l2 2 4-4',
    text: 'I test manually against the requirement, document the results and sync with the team until defects are fixed.',
  },
  {
    title: 'Go Live',
    icon: 'M12 16V4M7 9l5-5 5 5M4 15v5h16v-5',
    text: 'I demo the result, carry agreed changes through and onboard the client.',
  },
];

export const roles = [
  {
    title: 'Product & Project Management',
    icon: 'M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z',
    points: [
      'Evaluate feature requests against customer need, technical effort and product fit',
      'Coordinate developers, QA and stakeholders from requirement to release',
      'Break client problems into actionable development tasks',
    ],
  },
  {
    title: 'Business Analysis & Onboarding',
    icon: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 10l2 2 4-4',
    points: [
      'Onboarded 6+ clients in the past year, from first discussion to live use',
      'Gather requirements and write BRDs and user stories',
      'Configure the product around each client’s workflows',
    ],
  },
  {
    title: 'Frontend Development & Manual Testing',
    icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
    points: [
      'Spent 2 years focused on building web application screens',
      'Fix frontend issues in Angular and TypeScript',
      'Write test cases, test features manually and document the results',
      'Hold sync meetings with the team to follow defects through to a fix',
      'Investigate client-reported issues and see them through to a fix',
      'Handle static websites, SEO analysis and online listings',
    ],
  },
];

export const toolkit = [
  {
    label: 'Analysis',
    icon: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5M8 11h6M11 8v6',
    items: ['Requirement Gathering', 'BRDs', 'User Stories', 'Gap Analysis', 'Process Mapping', 'Feature Evaluation'],
  },
  {
    label: 'Product & Delivery',
    icon: 'M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z',
    items: ['Agile/Scrum', 'Client Onboarding', 'Product Demos', 'Task Breakdown', 'Stakeholder Communication', 'Sync Meetings', 'Documentation', 'Manual Testing', 'Test Cases', 'UAT', 'Defect Tracking'],
  },
  {
    label: 'CRM & Automation',
    icon: 'M13 2L4 14h7l-1 8 9-12h-7z',
    items: ['CRM Configuration', 'Workflow Automation', 'Dashboards', 'Lead Management', 'Chatbot Setup', 'AI Calling', 'WhatsApp Templates', 'Meta Lead Forms'],
  },
  {
    label: 'Work Tools',
    icon: 'M3 8h18v12H3zM8 8V4h8v4M3 13h18',
    items: ['Jira', 'ClickUp', 'Pronnel', 'MS Excel', 'Google Analytics', 'SEO Analysis'],
  },
  {
    label: 'Code',
    icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
    items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS/SCSS', 'Git'],
  },
  {
    label: 'AI Tools',
    icon: 'M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z',
    items: ['Claude', 'ChatGPT', 'Gemini'],
  },
  {
    label: 'Languages',
    icon: 'M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5zM9 11h8M9 14h5',
    items: ['English (Fluent)', 'Kannada (Fluent)', 'Hindi (Intermediate)'],
  },
];

export const interests = ['Travelling', 'Reading', 'Crafting', 'Gardening'];

export const path = {
  why: [
    'I started by building screens, and I saw every request from the coding side. Over time, I wanted to understand the reason behind each one.',
    'Appointment scheduling is a good example. On screen, it is a calendar with working and non-working days. For a clinic, it means patients book when the doctor is available, not at random.',
    'Moving closer to clients let me see that side. I chose this path because I like being there from the first question to the day it goes live.',
  ],
  stages: [
    { title: 'Frontend Development', text: 'I spent 2 years focused on building web application screens.' },
    { title: 'Manual Testing', text: 'Testing by hand and documenting results taught me to check the requirement, not just the code.' },
    { title: 'Business Analysis & Onboarding', text: 'I became the primary client contact, gathering requirements and taking clients live.' },
    { title: 'Product & Project Management', text: 'I now evaluate feature requests and coordinate the team from requirement to release.' },
  ],
  questions: [
    { before: 'How do I build this screen?', now: 'What problem should this solve?' },
    { before: 'Does it match the design?', now: 'Does it fit how your team works?' },
    { before: 'Which slots should the calendar show?', now: 'Which days do you work, and when should booking be closed?' },
    { before: 'Can we add this feature?', now: 'Do you need a new feature, or can an existing one do it?' },
    { before: 'Is my code working?', now: 'Is your team using it?' },
  ],
  closing: 'I still ask the developer questions. Knowing both sides helps me promise clients what we can build, and give developers a requirement they can use.',
};

export const whyMe = {
  story: [
    'As a developer, I saw things from the coding side, not the client’s. Client meetings felt outside my comfort zone. I often could not see why something new was needed when it could be done another way.',
    'It was not easy, but I did not give up. I kept learning, and that same question is now one of the most useful things I bring to a client meeting.',
  ],
  then: '“Why is this necessary? There is already another way to do it.”',
  now: '“Why do you need this? Let me check if we already have a way to do it.”',
  cards: [
    { title: 'Explore', icon: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5', text: 'I ask questions until I understand the real problem.' },
    { title: 'Learn', icon: 'M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14', text: 'I pick up what the work needs, from writing BRDs to setting up chatbots and AI calling.' },
    { title: 'Apply', icon: 'M13 2L4 14h7l-1 8 9-12h-7z', text: 'I use it for real clients in healthcare, education and real estate.' },
  ],
  closing: 'You get someone who can talk to your clients, understand your developers and keep learning.',
};
