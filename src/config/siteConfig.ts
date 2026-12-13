export type Course = {
  id: string
  title: string
  shortDescription: string
  highlights: string[]
  icon: 'beginner' | 'intermediate' | 'advanced' | 'personality' | 'interview' | 'speaking'
}

export type NavItem = {
  label: string
  href: string
}

export type TestimonialPlaceholder = {
  id: string
  name: string
  role: string
  quote: string
}

export type WhyChooseItem = {
  id: string
  title: string
  description: string
  icon: 'mic' | 'user' | 'sprout' | 'users' | 'spark' | 'briefcase' | 'heart' | 'message'
}

export type AudienceGroup = {
  id: string
  title: string
  description: string
  highlights: string[]
  icon: 'school' | 'college' | 'career' | 'professional' | 'home'
}

/**
 * Central configuration for institute-specific details.
 * Update values here — most UI components read from this file.
 *
 * Do not invent street address, phone, trainer qualifications,
 * student results, or testimonials until real details are available.
 */
export const siteConfig = {
  instituteName: "Mangesh Badwaik Sir's KSA Classes",
  shortName: 'KSA Classes',
  tagline: 'Knowledge. Skills. Ability.',
  supportingTagline: 'Speak with Confidence. Grow with Personality. Succeed in Life.',
  meaning: 'KSA stands for Knowledge, Skills, Ability.',
  navSubtitle: 'Knowledge · Skills · Ability',
  logoText: "Mangesh Badwaik Sir's KSA Classes",
  location: {
    city: 'Bhandara City',
    state: 'Maharashtra',
    country: 'India',
    short: 'Bhandara, Maharashtra',
    display: 'Bhandara City, Maharashtra, India',
  },
  positioning:
    "Mangesh Badwaik Sir's KSA Classes is an English Spoken and Personality Development Institute in Bhandara. KSA stands for Knowledge, Skills, Ability. The classes help people of all ages improve their English communication, confidence, personality, and professional skills.",

  contact: {
    phone: '8600454904',
    phoneHref: '+918600454904',
    /** Digits only, with country code — used for wa.me links */
    whatsappNumber: '918408897624',
    whatsappDisplay: '8408897624',
    email: 'badwaikmangesh1@gmail.com',
    batches: [
      { id: 'morning', label: 'Morning', time: '8:00 AM to 12:00 PM' },
      { id: 'evening', label: 'Evening', time: '4:00 PM to 7:00 PM' },
    ],
    address: 'Near Punjab National Bank, Bhandara 441904, Maharashtra, India',
    addressLines: [
      'Near Punjab National Bank',
      'Bhandara 441904',
      'Maharashtra, India',
    ],
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Near%20Punjab%20National%20Bank%2C%20Bhandara%20441904%2C%20Maharashtra%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapsLink:
      'https://maps.google.com/?q=Near+Punjab+National+Bank,+Bhandara+441904,+Maharashtra,+India',
  },

  social: {
    facebook: 'https://facebook.com/your-page',
    instagram: 'https://instagram.com/your-handle',
    youtube: 'https://youtube.com/@your-channel',
    linkedin: 'https://linkedin.com/company/your-company',
  },

  whatsappMessages: {
    general:
      "Hello, I am interested in joining Mangesh Badwaik Sir's KSA Classes for English Spoken and Personality Development in Bhandara. Please share the course details.",
    join: "Hello, I would like to join Mangesh Badwaik Sir's KSA Classes in Bhandara. Please share the admission process, fees, and available batch timings.",
    demo: "Hello, I would like to book a free demo class at Mangesh Badwaik Sir's KSA Classes in Bhandara. Please share the available timings.",
    course: (courseTitle: string) =>
      `Hello, I am interested in the "${courseTitle}" course at Mangesh Badwaik Sir's KSA Classes, Bhandara. Please share the fees, batch timings, and admission process.`,
  },

  navItems: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Contact Us', href: '#contact' },
  ] as NavItem[],

  hero: {
    heading: 'English Speaking & Personality Development Classes in Bhandara',
    supporting:
      'Whether you are a student, job seeker, working professional, or homemaker, KSA Classes helps you improve your English communication, develop confidence, and build a better personality.',
    primaryCta: 'Enquire Now',
    secondaryCta: 'Explore Our Courses',
    image: '/images/hero.jpg',
    imageAlt: 'A presenter speaking with a small group during a practice session',
    highlights: [
      'Courses for All Age Groups',
      'Practical English Communication',
      'Confidence & Personality Development',
    ],
  },

  about: {
    heading: 'Helping You Communicate Better and Grow Confidently',
    intro:
      "Mangesh Badwaik Sir's KSA Classes is an English Spoken and Personality Development Institute in Bhandara, Maharashtra. KSA stands for Knowledge, Skills, Ability. We help people of all ages improve English communication, build confidence, develop personality, and strengthen professional skills through practical, interactive learning.",
    philosophy:
      'Our learning approach is practical and learner-centred. Communication grows through guided instruction, speaking practice, and supportive feedback, with equal attention to confidence and personality.',
    points: [
      'Practical learning approach focused on everyday and professional communication',
      'Beginner-friendly training for learners from different educational backgrounds',
      'Interactive speaking activities that build fluency through practice',
      'Real-life communication practice for school, college, career, and daily life',
      'Confidence-building exercises that improve presence and clarity',
      'A supportive learning environment that welcomes every age group',
    ],
    image: '/images/about.jpg',
    imageAlt: 'Young learners smiling together outdoors',
    focusCard:
      'English communication and personality growth for learners of all ages in Bhandara.',
    /** Editable placeholders — replace with real institute details when available */
    placeholders: {
      founded: '[Year founded — optional]',
      trainers: '[Brief trainer / faculty note — optional]',
      focusNote:
        'Update this section with your institute story, teaching philosophy, or campus details when ready. Do not publish unverified trainer claims.',
    },
  },

  audiences: {
    heading: 'Courses for Every Age Group',
    description:
      'KSA Classes in Bhandara welcomes beginners and learners from different educational and professional backgrounds. Whether you are starting from the basics or refining professional communication, there is a place for you to grow.',
    groups: [
      {
        id: 'school',
        title: 'School Students',
        description: 'Build a strong English foundation early and speak with growing confidence.',
        highlights: [
          'Improve basic English',
          'Develop vocabulary and grammar',
          'Build confidence in speaking English',
        ],
        icon: 'school',
      },
      {
        id: 'college',
        title: 'College Students',
        description: 'Strengthen campus communication for presentations, discussions, and interviews.',
        highlights: [
          'Improve communication skills',
          'Develop presentation skills',
          'Participate confidently in group discussions',
        ],
        icon: 'college',
      },
      {
        id: 'fresher',
        title: 'Job Seekers & Freshers',
        description: 'Prepare for interviews and present yourself with clarity and confidence.',
        highlights: [
          'Prepare for interviews',
          'Improve professional communication',
          'Develop confidence and personality',
        ],
        icon: 'career',
      },
      {
        id: 'professional',
        title: 'Working Professionals',
        description: 'Communicate more clearly at work, in meetings, and during presentations.',
        highlights: [
          'Improve workplace communication',
          'Develop presentation and public speaking skills',
          'Improve professional English fluency',
        ],
        icon: 'professional',
      },
      {
        id: 'homemaker',
        title: 'Homemakers & Other Adults',
        description: 'Learn useful conversational English for everyday and social situations.',
        highlights: [
          'Learn everyday conversational English',
          'Develop confidence in social communication',
          'Improve vocabulary and speaking skills',
        ],
        icon: 'home',
      },
    ] as AudienceGroup[],
  },

  courses: [
    {
      id: 'spoken-beginner',
      title: 'Spoken English – Beginner',
      shortDescription:
        'Build a strong foundation in spoken English with grammar, vocabulary, and everyday conversation practice.',
      highlights: [
        'Basic English grammar',
        'Vocabulary development',
        'Sentence formation',
        'Everyday conversations',
        'Speaking confidence',
      ],
      icon: 'beginner',
    },
    {
      id: 'spoken-intermediate',
      title: 'Spoken English – Intermediate',
      shortDescription:
        'Strengthen fluency through conversations, discussions, and structured speaking practice.',
      highlights: [
        'Conversational English',
        'Fluency improvement',
        'Advanced vocabulary',
        'Group discussions',
        'Real-life speaking practice',
      ],
      icon: 'intermediate',
    },
    {
      id: 'advanced-communication',
      title: 'Advanced English Communication',
      shortDescription:
        'Develop professional communication for presentations, workplace conversations, and business settings.',
      highlights: [
        'Professional communication',
        'Presentation skills',
        'Business English',
        'Effective conversations',
        'Communication etiquette',
      ],
      icon: 'advanced',
    },
    {
      id: 'personality-development',
      title: 'Personality Development',
      shortDescription:
        'Grow self-confidence, presence, and personal presentation through guided soft-skills training.',
      highlights: [
        'Self-confidence',
        'Body language',
        'Grooming and etiquette',
        'Positive communication',
        'Personal presentation',
      ],
      icon: 'personality',
    },
    {
      id: 'interview-preparation',
      title: 'Interview Preparation',
      shortDescription:
        'Prepare for interviews with communication practice, mock sessions, and structured guidance.',
      highlights: [
        'Interview communication',
        'Resume presentation guidance',
        'Common interview questions',
        'HR interview preparation',
        'Mock interviews',
      ],
      icon: 'interview',
    },
    {
      id: 'public-speaking',
      title: 'Public Speaking & Group Discussion',
      shortDescription:
        'Build stage confidence and learn to speak clearly in presentations and group discussions.',
      highlights: [
        'Stage confidence',
        'Speech preparation',
        'Public speaking practice',
        'Group discussions',
        'Presentation techniques',
      ],
      icon: 'speaking',
    },
  ] as Course[],

  whyChooseUs: [
    {
      id: 'practical',
      title: 'Practical Speaking Sessions',
      description: 'Learn by speaking through guided conversations and activity-based practice.',
      icon: 'mic',
    },
    {
      id: 'attention',
      title: 'Personal Attention',
      description: 'Receive focused support so your communication goals stay clear and achievable.',
      icon: 'user',
    },
    {
      id: 'beginner',
      title: 'Beginner-Friendly Training',
      description: 'Start from your current level with patient guidance and structured progression.',
      icon: 'sprout',
    },
    {
      id: 'interactive',
      title: 'Interactive Activities',
      description: 'Engage in discussions, role-plays, and speaking tasks that keep learning active.',
      icon: 'users',
    },
    {
      id: 'confidence',
      title: 'Confidence Building',
      description: 'Develop clarity, presence, and the habit of speaking without hesitation.',
      icon: 'spark',
    },
    {
      id: 'interview',
      title: 'Interview-Oriented Learning',
      description: 'Practise workplace communication and interview conversations that matter.',
      icon: 'briefcase',
    },
    {
      id: 'supportive',
      title: 'Supportive Learning Environment',
      description: 'Learn in a respectful space designed to encourage every learner to participate.',
      icon: 'heart',
    },
    {
      id: 'reallife',
      title: 'Focus on Real-Life Communication',
      description: 'Apply English in daily, academic, and professional situations with confidence.',
      icon: 'message',
    },
  ] as WhyChooseItem[],

  methodology: [
    {
      step: '01',
      title: 'Understand',
      description: "Identify the learner's current communication level and learning needs.",
    },
    {
      step: '02',
      title: 'Learn',
      description: 'Develop grammar, vocabulary, and communication skills with guided instruction.',
    },
    {
      step: '03',
      title: 'Practice',
      description: 'Participate in conversations, activities, and discussions to build fluency.',
    },
    {
      step: '04',
      title: 'Improve',
      description: 'Build confidence through feedback and regular speaking practice.',
    },
  ],

  /**
   * Sample placeholders only — replace with genuine student feedback before launch.
   * These are clearly marked as placeholders in the UI.
   */
  testimonials: [
    {
      id: 't1',
      name: '[Student Name]',
      role: '[School / College Student / Homemaker]',
      quote:
        '[Replace with a genuine student testimonial about spoken English improvement at KSA Classes.]',
    },
    {
      id: 't2',
      name: '[Student Name]',
      role: '[Job Seeker / Fresher]',
      quote:
        '[Replace with authentic feedback about confidence, interview preparation, or personality development.]',
    },
    {
      id: 't3',
      name: '[Student Name]',
      role: '[Working Professional]',
      quote:
        '[Replace with a real review describing communication growth in academic or workplace settings.]',
    },
  ] as TestimonialPlaceholder[],

  cta: {
    heading: 'Begin Your Journey Towards Confident Communication',
    supporting:
      'Students, parents, and professionals can enquire about courses, batch timings, and a free demo class at KSA Classes in Bhandara.',
    primaryCta: 'Enquire Now',
    secondaryCta: 'Book a Free Demo Class',
  },

  footer: {
    description:
      "Mangesh Badwaik Sir's KSA Classes offers spoken English, personality development, communication skills, public speaking, and interview preparation for all age groups in Bhandara, Maharashtra. KSA stands for Knowledge, Skills, Ability.",
    copyrightName: "Mangesh Badwaik Sir's KSA Classes",
  },
} as const

export type SiteConfig = typeof siteConfig
