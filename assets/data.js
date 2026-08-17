/* ------------------------------------------------------------------
   Event content + settings.
   Everything the organisers may need to change lives in this file.
   ------------------------------------------------------------------ */

const CONFIG = {
  host: 'Ghana School of Law',
  tagline: 'Professionalism | Excellence | Justice',
  title: 'Legal Enforcement & Trial Advocacy Masterclass',
  edition: 'Environmental Protection Agency (EPA) Offences',

  // Shown under the title, as on the flyer.
  date: '17th August 2026',
  venue: 'Post Call Lecture room',

  // Shown on the Timetable tab.
  dates: 'Two-week intensive · Monday to Friday',

  // The attendance / registration form lives in a separate system.
  // Paste that form's link here and the buttons on the Register tab will use it.
  attendanceUrl: 'https://forms.gslaw.school/surveys/32',

  contact: {
    phone: '0242253139',
    website: 'https://gslaw.edu.gh',
    websiteLabel: 'gslaw.edu.gh',
  },
};

/* ---------------------------- Opening programme ---------------------------- */

const GUESTS = [
  'Distinguished Faculty / Members from the Bar and Bench',
  'Registrar, Ghana School of Law',
  'Deputy Registrar, Ghana School of Law',
  'Directors, Ghana School of Law',
  'Special Representatives of the Environmental Protection Agency',
  'Senior Officers and Participants of the Environmental Protection Agency',
];

/* `icon` picks one of the line drawings defined in app.js:
   welcome · mic · speaker · presentation · lectern · ribbon · camera */

const PROGRAM = [
  { time: '8:30 – 8:40 a.m.', title: 'Arrival of Guests & Registration', icon: 'welcome' },
  { time: '8:45 – 8:50 a.m.', title: 'Welcome and Introduction', by: 'MC', icon: 'mic' },
  {
    time: '8:55 – 9:05 a.m.',
    title: 'Principal Remarks',
    by: 'Registrar, Ghana School of Law',
    icon: 'speaker',
  },
  {
    time: '9:10 – 9:20 a.m.',
    title: 'Introduction to the Masterclass –',
    by: 'Deputy Registrar',
    note: 'Overview of the programme',
    icon: 'presentation',
    inline: true,
  },
  {
    time: '9:25 – 9:35 a.m.',
    title: 'Key Remarks',
    by: 'Representative of the Environmental Protection Agency',
    icon: 'lectern',
  },
  { time: '9:40 – 9:45 a.m.', title: 'Official Opening of the Masterclass', icon: 'ribbon' },
  { time: '9:50 – 9:55 a.m.', title: 'Group Photograph', icon: 'camera' },
];

/* ------------------------------- Timetable -------------------------------- */

const SESSION_TIMES = {
  s1: '8:00 – 10:00 a.m.',
  s2: '10:15 a.m. – 12:15 p.m.',
  s3: '1:00 – 3:00 p.m.',
};

const BREAKS = {
  coffee: 'Coffee break · 10:00 – 10:15 a.m.',
  lunch: 'Lunch break · 12:15 – 1:00 p.m.',
};

const SCHEDULE = [
  {
    id: 'w1',
    label: 'Week One',
    days: [
      {
        id: 'w1-mon',
        day: 'Monday',
        sessions: [
          'Opening & introduction to the topics of study',
          'Overview of the EPA Offences',
          'Legal foundation of EPA Prosecutors',
        ],
      },
      {
        id: 'w1-tue',
        day: 'Tuesday',
        sessions: [
          'Preparation of witness statement',
          'How to interview and hold conference with potential witnesses',
          'Drafting of charge sheet and presentation of facts',
        ],
      },
      {
        id: 'w1-wed',
        day: 'Wednesday',
        sessions: [
          'Principles of evidence',
          'Procedure for Summary Trial',
          'Overview of EPA Offences',
        ],
      },
      {
        id: 'w1-thu',
        day: 'Thursday',
        sessions: [
          'Procedure for Summary Trial',
          'Presentation of witness statement',
          'Case intake and prosecution decision-making',
        ],
      },
      {
        id: 'w1-fri',
        day: 'Friday',
        sessions: [
          'Principles of evidence',
          'Drafting of charge sheet and presentation of facts',
          'How to interview and hold conference with potential witnesses',
        ],
      },
    ],
  },
  {
    id: 'w2',
    label: 'Week Two',
    days: [
      {
        id: 'w2-mon',
        day: 'Monday',
        sessions: [
          'Techniques of cross-examination',
          'Addresses / closing statement',
          'Building a prosecutable case',
        ],
      },
      {
        id: 'w2-tue',
        day: 'Tuesday',
        sessions: [
          'Plea bargaining process, especially plea negotiation',
          'Preparation and filing of appeal process',
          'Preparation & filing of appeal',
        ],
      },
      {
        id: 'w2-wed',
        day: 'Wednesday',
        sessions: [
          'Addresses / closing statement',
          'Techniques of cross-examination',
          'Ethics & professional conduct',
        ],
      },
      {
        id: 'w2-thu',
        day: 'Thursday',
        sessions: [
          'Preparation and filing of appeal process',
          'Practical drafting session',
          'Reviewing investigation dockets',
        ],
      },
      {
        id: 'w2-fri',
        day: 'Friday',
        sessions: [
          'Ethics & professional conduct',
          'Mock Trial / presentation',
          'Closing & remarks',
        ],
      },
    ],
  },
];

/* ------------------------------ Registration ------------------------------ */

const REGISTRATION_FIELDS = [
  {
    group: 'Participant details',
    items: [
      'Full name',
      'Designation / job title',
      'Department / unit',
      'Institution / organisation',
      'Phone number',
      'Email address',
    ],
  },
  {
    group: 'Emergency contact',
    items: ['Name', 'Relationship', 'Phone number'],
  },
];

/* -------------------------------- About ---------------------------------- */

const STRANDS = [
  {
    title: 'Legal Framework & Case Development',
    body: 'Legislation, offences, powers and jurisdiction; case intake, investigation planning, dockets and building a prosecutable case.',
  },
  {
    title: 'Evidence & Witness Management',
    body: 'Principles of evidence, witness statements, interviewing and conferencing, and prosecutorial decision-making.',
  },
  {
    title: 'Prosecution & Trial Advocacy',
    body: 'Charge-sheet drafting, presentation of facts, examination-in-chief, cross-examination, addresses, trial strategy, plea and appeals.',
  },
  {
    title: 'Ethics & Applied Practice',
    body: 'Professional responsibility, integrity and confidentiality, brought to life through mock trials, drafting and simulated interviews.',
  },
];

const LIFECYCLE = [
  'Case Intake',
  'Investigation',
  'Evidence',
  'Witnesses',
  'Charge',
  'Case Preparation',
  'Trial',
  'Plea / Appeal',
  'Case Closure',
];

const OUTCOMES = [
  'Apply the legal and regulatory framework to identify offences, their elements and the evidence each one requires.',
  'Plan and manage investigations from case intake to docket, and assess whether a matter should proceed to prosecution.',
  'Prepare witnesses and evidence and draft the key documents: charge sheets, statements of facts and appeals.',
  'Strengthen courtroom advocacy — examination-in-chief, cross-examination, addresses and trial strategy — applying professional and ethical standards throughout.',
];

const FACILITATORS = [
  'Mr. William Kpobi, Esq.',
  'H/L Justice Afia Serwaah Asare-Botwe, JA',
  'H/L Justice Osei Hwere, JA',
  'H/L Justice Obiri, JA',
  'H/L Justice Akosua Christopher, J',
];
