import type { Task, Unit, Wing, WingId } from "@/types/content";

/*
 * Everything here is taken from the Articles of Association, Version 1.0.
 * The Articles refer to the magazine as both "monthly" and "bi-monthly", so no
 * publication frequency is stated anywhere on the site.
 */

export const vision =
  "Within three years, to be recognized as one of Nepal’s leading research communities, shaping the future through knowledge, innovation, and impactful research.";

export const mission =
  "To advance knowledge by empowering individuals to create, share, and apply research that addresses real-world challenges.";

/** Article 2.3, with the opening verb separated so it can be set large. */
export const objectives: { verb: string; text: string }[] = [
  { verb: "Promote", text: "and facilitate research activities across all disciplines at Islington College." },
  { verb: "Provide", text: "a structured platform for students, alumni, and faculty to engage in research, innovation, and scholarly publication." },
  { verb: "Secure", text: "national and international research grants and funding." },
  { verb: "Organize", text: "events, seminars, workshops, and conferences for research and capacity building." },
  { verb: "Publish", text: "a magazine showcasing research, creative work, and community activities." },
  { verb: "Foster", text: "collaboration with academic, industry, and government stakeholders." },
  { verb: "Ensure", text: "ethical conduct, academic integrity, and professional standards in all activities." },
];

export const wings: Record<WingId, Wing> = {
  "research-innovation": {
    id: "research-innovation",
    href: "/wings/research-innovation",
    name: "Research and Innovation Wing",
    shortName: "Research and Innovation",
    statement:
      "Turning questions into meaningful research, scholarly publications, and new possibilities.",
    purpose:
      "This wing leads and coordinates research projects, produces papers, case studies, and patents, and pursues national and international research grants. It also mentors IRC members in research methodology, proposal writing, and publication strategies.",
    activities: [
      "Research projects",
      "Academic publications",
      "Research grants",
      "Research methodology",
      "Academic writing",
      "Research mentorship",
      "Research repositories",
      "Institutional collaborations",
    ],
    article: "Article 3.1",
  },
  "research-engagement": {
    id: "research-engagement",
    href: "/wings/research-engagement",
    name: "Research Engagement Wing",
    shortName: "Research Engagement",
    statement:
      "Connecting people, ideas, and opportunities through events, publications, outreach, and competitions.",
    purpose:
      "This wing carries research beyond the people who produce it. Its two units organize events, publish the IRC magazine, run games and competitions, and share the community’s work.",
    activities: [
      "Workshops and seminars",
      "Guest lectures",
      "Conferences",
      "Innovation challenges",
      "Hackathons",
      "IRC magazine",
      "Community outreach",
      "Quizzes and debates",
    ],
    article: "Article 3.2",
  },
};

export const wingOrder: WingId[] = ["research-innovation", "research-engagement"];

export const researchTasks: Task[] = [
  { name: "Projects", text: "Identify, conceptualize, and execute research projects across IT and Business disciplines." },
  { name: "Publications", text: "Produce research outputs including journal articles, conference papers, case studies, and policy briefs." },
  { name: "Grants", text: "Actively pursue and acquire national and international research grants." },
  { name: "Mentorship", text: "Mentor IRC members in research methodology, academic writing, and grant proposal development." },
  { name: "Colloquia", text: "Organize research colloquia and paper presentation sessions." },
  { name: "Repository", text: "Maintain a repository of research outputs and ongoing projects." },
  { name: "Collaboration", text: "Establish MOUs and collaborations with external research institutions." },
];

export const units: Unit[] = [
  {
    id: "events",
    name: "Research Events Unit",
    shortName: "Events Unit",
    summary: "Plans and runs the occasions where research is presented, argued over, and tried out.",
    formats: [
      "Workshops",
      "Seminars",
      "Guest lectures",
      "Conferences",
      "Innovation challenges",
      "Hackathons",
      "Design thinking workshops",
    ],
    strands: [
      {
        tasks: [
          { name: "Programme", text: "Plan and execute seminars, workshops, guest lectures, and conferences." },
          { name: "Challenges", text: "Organize innovation challenges, hackathons, and design thinking workshops." },
          { name: "Logistics", text: "Coordinate venues, schedules, speakers, and participants." },
          { name: "Budgets", text: "Manage event budgets and ensure cost-effective execution." },
          { name: "Reports", text: "Prepare post-event reports and documentation." },
          { name: "Partnerships", text: "Foster partnerships with industry and academic event collaborators." },
        ],
      },
    ],
  },
  {
    id: "outreach",
    name: "Research Promotion and Outreach Unit",
    shortName: "Promotion and Outreach",
    summary:
      "Edits and publishes the IRC magazine, communicates research, and runs games and competitions.",
    formats: ["Case competitions", "Quizzes", "Debates", "Hackathons", "Gaming tournaments"],
    strands: [
      {
        name: "Magazine",
        tasks: [
          { name: "Publishing", text: "Plan, edit, design, and publish the IRC magazine." },
          { name: "Submissions", text: "Solicit and review submissions from IRC members and the wider college community." },
          { name: "Calendar", text: "Manage the editorial calendar and production timeline." },
          { name: "Production", text: "Oversee layout, design, printing, and digital distribution." },
          { name: "Channels", text: "Maintain the IRC website and social media presence." },
          { name: "Impact", text: "Document and share success stories and research impact." },
        ],
      },
      {
        name: "Games and competitions",
        tasks: [
          { name: "Events", text: "Organize hackathons, case competitions, quizzes, debates, and gaming tournaments." },
          { name: "Formats", text: "Design competition formats, rules, and evaluation criteria." },
          { name: "Judging", text: "Manage judging panels, scoring, and prize distribution." },
          { name: "Fair play", text: "Ensure inclusive participation and fair play across all events." },
          { name: "Joint events", text: "Collaborate with the Research Events Unit on joint competitive events." },
          { name: "Record", text: "Document competition outcomes and maintain a hall of fame." },
        ],
      },
    ],
  },
];

/* Membership -------------------------------------------------------------- */

export const membership = {
  eligibility:
    "Current students in the Information Technology and Business programs of Islington College, and alumni of the college, are eligible if they have an interest in research, events, publishing, or competitions. Faculty and staff may also join, and external researchers may be admitted at the discretion of the R&D Committee.",
  categories: [
    {
      name: "Student Member",
      plural: "Students",
      text: "Any currently enrolled student of Islington College from the IT or Business programs.",
    },
    {
      name: "Alumni Member",
      plural: "Alumni",
      text: "Any graduate or former student of Islington College. Student Members who graduate become Alumni Members automatically.",
    },
    {
      name: "Faculty Member",
      plural: "Faculty",
      text: "Any faculty or staff member of Islington College.",
    },
    {
      name: "Associate Member",
      plural: "Associates",
      text: "External researchers or collaborators approved by the R&D Committee.",
    },
  ],
  card: {
    fields: ["Name", "Photograph", "Membership ID", "Wing affiliation", "Validity period"],
    purpose: [
      "Every registered member is issued an official IRC Membership Card. It is proof of membership, and entitles the holder to take part in all IRC activities, access IRC resources, and use IRC facilities.",
      "The card is non-transferable and is shown on request to a Wing Board member or the R&D Supervisor. A lost or damaged card should be reported immediately.",
    ],
  },
} as const;

/* Conduct (Article 11) ---------------------------------------------------- */

export const principles: string[] = [
  "Uphold the reputation and values of Islington College and the IRC.",
  "Engage in research activities with honesty, integrity, and transparency.",
  "Respect the intellectual property rights of others and avoid plagiarism.",
  "Treat all members, colleagues, and stakeholders with dignity and respect, without discrimination based on race, ethnicity, gender, religion, or other status.",
  "Comply with all applicable laws, regulations, and institutional policies.",
  "Avoid conflicts of interest and disclose any potential conflicts promptly.",
  "Maintain confidentiality of sensitive information obtained through IRC activities.",
  "Use IRC resources and funds responsibly and solely for approved purposes.",
  "Represent the IRC in a professional manner at all times.",
];

export const prohibited: string[] = [
  "Plagiarism, fabrication, falsification, or other forms of research misconduct.",
  "Misappropriation or misuse of IRC funds or resources.",
  "Harassment, intimidation, bullying, or discrimination of any kind.",
  "Misrepresentation of IRC affiliation, qualifications, or research findings.",
  "Unauthorized disclosure of confidential or proprietary information.",
  "Engaging in activities that bring disrepute to Islington College or the IRC.",
  "Failure to comply with the lawful directives of the Wing Board or R&D Supervisor.",
  "Disruption of IRC meetings, events, or activities.",
  "Forgery or misuse of IRC documents, including the IRC Card.",
];

export const supervisorDuties: string[] = [
  "Monitors and supervises the activities of both wings.",
  "Keeps the R&D Department and R&D Committee informed of progress and challenges.",
  "Identifies and facilitates the resources and support the wings need.",
  "Approves wing budgets, activity plans, and major initiatives.",
  "Oversees the election process and adherence to the Articles.",
  "Advises Wing Boards on strategic direction, compliance, and best practices.",
  "Represents the IRC in R&D Committee meetings.",
];

export const articleIndex: string[] = [
  "Name, Office, and Definitions",
  "Vision, Mission, and Objectives",
  "The Two Wings of IRC",
  "Wing Boards: Composition and Election",
  "Tenure, Vacancy, and Removal",
  "Performance Evaluation",
  "Meetings, Proceedings, and Minutes",
  "Membership and IRC Membership Card",
  "Role of the R&D Supervisor",
  "Funding and Financial Management",
  "Code of Conduct",
  "Disciplinary Proceedings and Sanctions",
  "Amendments",
  "Dissolution",
  "Miscellaneous Provisions",
];
