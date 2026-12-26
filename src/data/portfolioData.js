/**
 * Centralized Portfolio Content for Sumayya Islam.
 * Edit any detail below to update the website without modifying UI components.
 */

export const portfolioData = {
  brand: {
    monogram: 'Sumayya.',
    fullName: 'Sumayya Islam',
    headline: 'Software Developer & Machine Learning Researcher',
    statusBadge: 'Open to Software & ML Opportunities',
    intro:
      'Undergraduate at the Institute of Information Technology (IIT), Jahangirnagar University, focused on full-stack web engineering, applied machine learning, and AI-enabled software systems.',
    location: 'Sector 9, Uttara, Dhaka, Bangladesh',
    portrait: '/assets/profile.jpg',
    resumePdf: '/assets/resume.pdf',
    resumeFileName: 'Sumayya_Islam_Resume.pdf',
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ],

  socials: {
    github: {
      label: 'GitHub',
      display: 'github.com/isumayyaislam-max',
      url: 'https://github.com/isumayyaislam-max',
    },
    linkedin: {
      label: 'LinkedIn',
      display: 'linkedin.com/in/sumayya-islam-2b91a0384',
      url: 'https://www.linkedin.com/in/sumayya-islam-2b91a0384',
    },
    email: {
      label: 'Email',
      address: 'i.sumayyaislam@gmail.com',
      href: 'mailto:i.sumayyaislam@gmail.com',
    },
    phone: {
      label: 'Phone',
      display: '+880-1617845788',
      href: 'tel:+8801617845788',
    },
  },

  about: {
    bio: 'Passionate undergraduate student at Jahangirnagar University specializing in Software Development and Machine Learning. Dedicated to bridging academic research with practical full-stack engineering and applied AI workflows to build impactful, data-driven applications—complemented by leadership experience as Treasurer of the IEEE JU Student Branch, technical event hosting, and an interest in creative and technical writing.',
    stats: [
      { value: '3.35', label: 'Current B.Sc. CGPA', detail: 'IIT, Jahangirnagar University' },
      { value: '1', label: 'IEEE Symposium Paper (ID 117)', detail: 'Accepted & Presented (2026)' },
      { value: '4', label: 'Featured Tech Projects', detail: 'Full-Stack & Applied AI/ML' },
      { value: '5', label: 'Certificates & Recognitions', detail: 'Google, IEEE & Campus365' },
    ],
    education: [
      {
        institution: 'Jahangirnagar University',
        department: 'Institute of Information Technology (IIT)',
        degree: 'Bachelor of Science in Information and Communication Technology',
        period: '01/2023 – 2027',
        result: 'Current CGPA: 3.35',
        highlight: true,
      },
      {
        institution: 'Uttara High School and College',
        department: null,
        degree: 'Higher Secondary Certificate (HSC)',
        period: 'Graduated: 2020',
        result: 'GPA: 5.00',
        highlight: false,
      },
      {
        institution: 'Uttara High School and College',
        department: null,
        degree: 'Secondary School Certificate (SSC)',
        period: 'Graduated: 2018',
        result: 'GPA: 5.00',
        highlight: false,
      },
    ],
  },

  skills: [
    {
      category: 'Web & Programming',
      icon: 'Code2',
      accent: 'amber',
      items: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'React.js', 'Node.js', 'PHP'],
    },
    {
      category: 'AI, ML & Research',
      icon: 'BrainCircuit',
      accent: 'teal',
      items: [
        'Drain Log Parsing',
        'DeepLog (LSTM)',
        'SZZ Commit Tracing',
        'Flan-T5',
        'TextBlob',
        'OpenCV',
        'SSD MobileNet V3',
        'pandas',
        'matplotlib',
        'Prompt Engineering & AI App Building',
      ],
    },
    {
      category: 'Database, Design & Tools',
      icon: 'Database',
      accent: 'amber',
      items: ['MySQL', 'Figma', 'Git', 'GitHub', 'Google Colab', 'LaTeX (Overleaf)'],
    },
    {
      category: 'Leadership & Soft Skills',
      icon: 'Users',
      accent: 'teal',
      items: [
        'Public Speaking',
        'Anchoring',
        'Team Leadership',
        'Collaboration',
        'Cross-functional Communication',
      ],
    },
  ],

  research: {
    badge: 'IEEE CS BDC Symposium 2026 • Accepted & Presented • Paper ID: 117',
    title: 'Tracing Runtime Log Anomalies to Self-Admitted Technical Debt in Software Evolution',
    authors: [
      { name: 'Sumayya Islam', isSelf: true },
      { name: 'Farhana Yasmeen', isSelf: false },
      { name: 'Tasnim Ara', isSelf: false },
    ],
    venue:
      'IEEE CS BDC Symposium 2026, Institute of Information Technology, Jahangirnagar University (Organized by IEEE Computer Society Bangladesh Chapter & IIT, JU) — Presented December 4, 2026.',
    datasetLabel: 'Proof-of-Concept Evaluation Dataset',
    datasetValue: 'Loghub Hadoop_2k.log & apache/hadoop (branch-2.7)',
    pipeline: [
      { step: '01', name: 'Drain', role: 'Log Parsing' },
      { step: '02', name: 'DeepLog (LSTM)', role: 'Anomaly Detection' },
      { step: '03', name: 'Log-to-Java', role: 'Static Mapping' },
      { step: '04', name: 'SZZ', role: 'Commit Tracing' },
      { step: '05', name: 'Flan-T5', role: 'Analysis & Synthesis' },
    ],
    metrics: [
      { value: '62 / 67 (92.5%)', label: 'Anomalous log templates mapped' },
      { value: '25', label: 'Java source files linked' },
      { value: '13', label: 'Bug-inducing commits traced' },
      { value: '53', label: 'SATD comments across 13 bug-linked files' },
    ],
    certificate: {
      buttonLabel: 'View Contribution Certificate',
      title: 'IEEE CS BDC Symposium 2026 — Certificate of Contribution (Paper ID: 117)',
      pdfUrl: '/assets/ieee-paper-117.pdf',
    },
  },

  projectCategories: ['All', 'Full-Stack', 'AI & ML', 'UI & Integration'],

  projects: [
    {
      id: 'amar-haat',
      title: 'Amar Haat (আমার হাট) — AI AgriTech Direct Trading Platform',
      featured: true,
      icon: 'Sprout',
      gradient: 'from-amber-500/20 via-orange-400/10 to-teal-500/15',
      categories: ['Full-Stack', 'AI & ML'],
      tags: ['Full-Stack', 'AI & ML', 'AgriTech', 'Team Project'],
      role: 'Full-Stack & AI Prototype Co-Developer (Campus365 Internship)',
      summary:
        'An AI-powered agricultural supply-demand and direct trading web platform designed to connect farmers, wholesalers, and buyers without middlemen or syndicates. Built during the Campus365 internship term alongside hackathon ideation, pitch presentations, and full-stack prototype development.',
      collaborators: 'Co-developed with Md. Shahriar Shakib and Jubayer Biswas Swadhin.',
      action: {
        label: 'Live Demo',
        url: 'https://nativebazar.onrender.com/',
        type: 'live',
      },
    },
    {
      id: 'aurasense',
      title: 'AuraSense: Mental Health System',
      featured: false,
      icon: 'HeartHandshake',
      gradient: 'from-teal-500/20 via-emerald-400/10 to-amber-500/10',
      categories: ['AI & ML', 'UI & Integration'],
      tags: ['AI & ML', 'UI & Integration'],
      role: 'Team Contributor (UI & AI Logic)',
      summary:
        'Designed user interface pages in Figma and collaborated with teammates to merge components. Researched and integrated a pre-trained TextBlob model for real-time text sentiment parsing and mapped out PHQ-9/GAD-7 scoring pipelines.',
      collaborators: null,
      action: {
        label: 'GitHub Profile',
        url: 'https://github.com/isumayyaislam-max',
        type: 'github',
      },
    },
    {
      id: 'online-medicine-shop',
      title: 'Online Medicine Shop: E-Pharmacy System',
      featured: false,
      icon: 'Pill',
      gradient: 'from-amber-500/15 via-yellow-500/10 to-stone-400/15',
      categories: ['Full-Stack'],
      tags: ['Full-Stack'],
      role: 'Team Contributor (Frontend & Database)',
      summary:
        'Developed a responsive frontend using HTML, CSS, and JavaScript, and implemented basic database interactions and server-side routing using PHP and MySQL.',
      collaborators: null,
      action: {
        label: 'GitHub Profile',
        url: 'https://github.com/isumayyaislam-max',
        type: 'github',
      },
    },
    {
      id: 'object-detection',
      title: 'Real-Time Object Detection System',
      featured: false,
      icon: 'ScanEye',
      gradient: 'from-teal-600/20 via-cyan-500/10 to-amber-400/15',
      categories: ['AI & ML', 'UI & Integration'],
      tags: ['AI & ML', 'UI & Integration'],
      role: 'Team Contributor (Integration & UI)',
      summary:
        "Served as the team's integration point by merging core object detection logic with a functional user interface, applying SSD MobileNet V3 and OpenCV to pipe live video frames into the model.",
      collaborators: null,
      action: {
        label: 'GitHub Profile',
        url: 'https://github.com/isumayyaislam-max',
        type: 'github',
      },
    },
  ],

  experiences: [
    {
      id: 'campus365',
      organization: 'Campus365',
      role: 'Information Technology Intern',
      department: 'Innovation Design',
      dates: 'September 1, 2026 – December 31, 2026',
      mode: 'On-Site',
      office: 'E-14/X, iDEA Project, ICT Tower, Agargaon, Dhaka-1207',
      supervisor: 'K. M. Abir Mahmud, Chief Executive Officer (Campus365 – Innovation Design)',
      affiliation:
        'Backed by Skoder, Microsoft for Startups, and Google for Startups ecosystems (campus365.pro).',
      highlights:
        'Official undergraduate industry internship (Ref: 20260812IITJU51) involving hackathon participation, ideation, pitch presentations, full-stack prototype development for Amar Haat, and two verified Campus365 Academy tracks (Industry Internship Program and Innovation Design).',
    },
    {
      id: 'ieee-ju-treasurer',
      organization: 'IEEE Jahangirnagar University Student Branch',
      role: 'Treasurer (Part-time)',
      department: null,
      dates: '01/2024 – Present',
      mode: 'Hybrid',
      office: null,
      supervisor: null,
      affiliation: null,
      highlights:
        "Managing and overseeing the student branch's financial operations, budgeting, and systematic expense tracking.",
    },
    {
      id: 'iit-ju-host',
      organization: 'Institute of Information Technology, Jahangirnagar University',
      role: 'Event Organizer & Host (Seasonal)',
      department: null,
      dates: '01/2024 – Past',
      mode: 'On-Site',
      office: null,
      supervisor: null,
      affiliation: null,
      highlights:
        "Master of Ceremonies (Anchor) for major annual ceremonies including Freshers' Reception and Farewell programs; coordinated event planning and guest logistics for major academic seminars such as TEHI 2023.",
    },
  ],

  certificateCategories: ['All', 'Google & AI', 'IEEE & Research', 'Campus365'],

  certificates: [
    {
      id: 'google-ai-cert',
      category: 'Google & AI',
      title: 'Google AI Professional Certificate',
      issuer: 'Google (via Coursera)',
      date: 'September 28, 2026',
      meta: '8 courses • Signed by Amanda Brophy, Global Director of Google Career Certificates',
      credentialId: 'VESNK9R1L8XL',
      verifyUrl: 'https://coursera.org/verify/professional-cert/VESNK9R1L8XL',
      summary:
        'Applied AI across brainstorming, research, communication, content creation, data analysis, and coding—including 20+ AI artifacts and a vibe-coded custom AI solution.',
      curriculumTitle: 'Completed Courses',
      curriculumItems: [
        'AI Fundamentals',
        'AI for Brainstorming and Planning',
        'AI for Research and Insights',
        'AI for Writing and Communicating',
        'AI for Content Creation',
        'AI for Data Analysis',
        'AI for App Building',
        'AI for App Deployment',
      ],
      pdfUrl: '/assets/google-ai-certificate.pdf',
    },
    {
      id: 'ieee-contribution',
      category: 'IEEE & Research',
      title: 'IEEE CS BDC Symposium 2026 — Certificate of Contribution',
      issuer: 'IEEE Computer Society Bangladesh Chapter & IIT, Jahangirnagar University',
      date: 'December 4, 2026',
      meta: 'Paper ID: 117 • Accepted & Presented',
      credentialId: null,
      verifyUrl: null,
      summary:
        'Awarded for accepted research presentation on tracing runtime log anomalies to self-admitted technical debt in software evolution.',
      curriculumTitle: null,
      curriculumItems: [],
      pdfUrl: '/assets/ieee-paper-117.pdf',
    },
    {
      id: 'ieee-volunteer',
      category: 'IEEE & Research',
      title: 'IEEE CS BDC Symposium 2026 — Certificate of Appreciation (Volunteer)',
      issuer: 'IEEE Computer Society Bangladesh Chapter & IIT, Jahangirnagar University',
      date: 'December 2026',
      meta: 'Dedicated Service & Symposium Organization',
      credentialId: null,
      verifyUrl: null,
      summary:
        'Recognized for dedicated voluntary service, event coordination, and organizational support during the IEEE CS BDC Symposium 2026 at IIT, Jahangirnagar University.',
      curriculumTitle: null,
      curriculumItems: [],
      pdfUrl: '/assets/ieee-volunteer.pdf',
    },
    {
      id: 'campus365-internship',
      category: 'Campus365',
      title: 'Industry Internship Program — Campus365 Academy',
      issuer: 'Campus365 Academy',
      date: 'December 26, 2026',
      meta: '8 courses • 32 modules • Supervisor: K. M. Abir Mahmud',
      credentialId: 'PROF-MY41ZZ97',
      verifyUrl: 'https://campus365.app/verify/PROF-MY41ZZ97',
      summary:
        'Completed structured industry training spanning global workplace skills, digital intelligence, project execution, and applied capstone delivery.',
      curriculumTitle: 'Program Tracks',
      curriculumItems: [
        'Professional Foundations & Global Workplace Skills',
        'AI, Digital Intelligence & Research Skills',
        'Innovation, Business Acumen & Project Execution',
        'Applied Industry Experience, Capstone & Career Launch',
      ],
      pdfUrl: '/assets/campus365-internship.pdf',
    },
    {
      id: 'campus365-innovation',
      category: 'Campus365',
      title: 'Innovation Design — Campus365 Academy',
      issuer: 'Campus365 Academy',
      date: 'December 26, 2026',
      meta: '5 courses • 35 modules • Supervisor: K. M. Abir Mahmud',
      credentialId: 'PROF-MY42X6SD',
      verifyUrl: 'https://campus365.app/verify/PROF-MY42X6SD',
      summary:
        'Completed end-to-end innovation design curriculum covering problem discovery, validation, prototyping, and real-world impact delivery.',
      curriculumTitle: 'Courses (7 modules each)',
      curriculumItems: [
        'Understanding Innovation',
        'From Problem to Idea',
        'Validate Before You Build',
        'Design & Build',
        'Turn Innovation into Impact',
      ],
      pdfUrl: '/assets/campus365-innovation.pdf',
    },
  ],

  languagesAndInterests: {
    languages: [
      { name: 'Bangla', level: 'Native' },
      { name: 'English', level: 'Proficient' },
    ],
    interests: [
      'Front-End Web Development',
      'Machine Learning Applications',
      'Creative & Technical Writing',
      'Literature',
    ],
  },

  footer: {
    copyright: '© 2026 Sumayya Islam. Built with React & Tailwind CSS.',
  },
};
