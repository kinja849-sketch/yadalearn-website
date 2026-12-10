export interface PillarCard {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  titleColor: string;
  textColor: string;
  iconKey: 'video' | 'aoede' | 'subjects' | 'hub';
}

export interface GettingStartedStep {
  id: string;
  title: string;
  description: string;
}

export interface ProgramTrack {
  id: 'languages' | 'institutions' | 'study-buddy' | 'family';
  title: string;
  summary: string;
  pillarCards: PillarCard[];
  missionLines: [string, string];
  editorialLines: string[];
  editorialSummary: string;
  gettingStartedSteps: GettingStartedStep[];
  primaryColor: string;
  secondaryColor: string;
  curtainBg: string;
  curtainFan1: string;
  curtainFan2: string;
  cardBg: string;
  cardTitleColor: string;
  nextTitle: string;
  nextCtaLabel: string;
  nextBg: string;
  nextTextColor: string;
  nextCtaClass: string;
  logoNextColor: string;
  previewImage: string;
}

export interface FAQItem {
  id: string;
  category: 'Getting Started' | 'Classes & Study Buddy';
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  imageClass?: string;
  accentStyle: 'quotes' | 'blob';
}

export const YADALEARN_CONTACT_EMAIL = 'yadalearnapp@gmail.com';

export const GENERATED_IMAGES = {
  languagesTrack: '/assets/img/yadalearn-story-hero.jpg',
  institutionsTrack: '/assets/img/yadalearn-community.jpg',
  studyBuddyTrack: '/assets/img/yadalearn-portrait-2.jpg',
  familyTrack: '/assets/img/yadalearn-portrait-1.jpg',
  storyNav: '/assets/img/yadalearn-story-hero.jpg',
  faqNav: '/assets/img/yadalearn-community.jpg',
  contactNav: '/assets/img/yadalearn-portrait-2.jpg',
  descLanguages: '/assets/img/yadalearn-story-hero.jpg',
  descInstitutions: '/assets/img/yadalearn-community.jpg',
  descStudyBuddy: '/assets/img/yadalearn-portrait-2.jpg',
  descFamily: '/assets/img/yadalearn-portrait-1.jpg',
  portraitOne: '/assets/img/yadalearn-portrait-1.jpg',
  portraitTwo: '/assets/img/yadalearn-portrait-2.jpg',
  founderPortrait: '/assets/img/founder-phyu-sin.png',
  founderPortraitTwo: '/assets/img/founder-phyu-sin-2.webp',
} as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      '“Lowkey this whole thing started because education was getting weird. Kids were being shaped in ways their parents couldn’t even see, and teachers were stuck using random video tools that were never built for real teaching. We built YadaLearn to fix that.”',
    author: 'Phyu sin Yadanar Thein',
    role: 'Founder, YadaLearn',
    image: GENERATED_IMAGES.founderPortrait,
    imageClass: 'object-[50%_20%]',
    accentStyle: 'quotes',
  },
  {
    id: 'test-2',
    quote:
      '“No more guessing games. Teachers run actual live classes, students show up prepared, and parents finally stay in the loop with full transparency instead of being left in the dark. That’s the bridge we’re rebuilding.”',
    author: 'Phyu sin Yadanar Thein',
    role: 'Founder, YadaLearn',
    image: GENERATED_IMAGES.founderPortraitTwo,
    imageClass: 'object-[50%_34%]',
    accentStyle: 'blob',
  },
];

export interface MaskImageConfig {
  href: string;
  width: number;
  height: number;
  scale?: number;
  x?: number;
  y?: number;
}

export const TRACK_MASK_IMAGES: Record<ProgramTrack['id'], MaskImageConfig> = {
  languages: {
    href: GENERATED_IMAGES.descLanguages,
    width: 1200,
    height: 801,
  },
  institutions: {
    href: GENERATED_IMAGES.descInstitutions,
    width: 1212,
    height: 809,
    scale: 1.1,
    x: -270,
    y: 10,
  },
  'study-buddy': {
    href: GENERATED_IMAGES.descStudyBuddy,
    width: 1169,
    height: 1754,
  },
  family: {
    href: GENERATED_IMAGES.descFamily,
    width: 1170,
    height: 1755,
    scale: 1,
    x: -20,
    y: -50,
  },
};

export const PROGRAM_TRACKS: ProgramTrack[] = [
  {
    id: 'languages',
    title: 'Sound Like You Belong',
    summary:
      'Live 1-on-1 or small-group classes for languages and IGCSEs, built around real talk, live translation, and study buddy follow-ups.',
    pillarCards: [
      {
        id: 'lang-match',
        title: 'Real Teacher Match',
        description:
          'Get matched with real language or IGCSE teachers who fit your goals, schedule, and vibe instead of dead automated playlists.',
        bgColor: '#fdcb40',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'video',
      },
      {
        id: 'lang-live',
        title: '1-on-1 Or Squad Classes',
        description:
          'Once linked, your teacher schedules live video classes built for real conversations and IGCSE mastery rather than dull drills.',
        bgColor: '#2668fd',
        titleColor: '#fdcb40',
        textColor: '#ffffff',
        iconKey: 'subjects',
      },
      {
        id: 'lang-translate',
        title: 'Speak + Live Translate',
        description:
          'Teachers speak naturally in their language while the platform translates clearly when needed so you follow every moment.',
        bgColor: '#ffffff',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'hub',
      },
      {
        id: 'lang-buddy',
        title: 'Spin Back With Study Buddy',
        description:
          'After class wraps, practice with your AI study buddy using the exact same class topics so speaking feels natural, never forced.',
        bgColor: '#fd4401',
        titleColor: '#fff2b7',
        textColor: '#ffffff',
        iconKey: 'aoede',
      },
    ],
    missionLines: [
      'Stop sounding like a walking textbook.',
      'Real live classes for languages and IGCSEs, backed by your study buddy.',
    ],
    editorialLines: ['Speak', 'Like', 'You', 'Belong'],
    editorialSummary:
      'This is where YadaLearn helps you drop the stiff textbook energy and lock into real classes. Whether you are picking up a new language or sharpening IGCSE subjects, you get matched with real teachers who schedule 1-on-1 or small-group live video sessions right on the platform. Inside class, you run real conversations and sharp critical thinking instead of dry drills. Your teacher can speak naturally while the platform translates cleanly if you ever need backup, and afterward you circle back with your study buddy on those exact same topics so everything feels natural instead of forced.',
    gettingStartedSteps: [
      {
        id: 'lang-step-1',
        title: 'Get Matched With Your Teacher',
        description:
          'Pick the language or IGCSE class track you want and pair up with verified teachers who actually know how to coach.',
      },
      {
        id: 'lang-step-2',
        title: 'Run Live Convos & Classes',
        description:
          'Your teacher locks in 1-on-1 or small-group video sessions where you speak naturally with live translation support if needed.',
      },
      {
        id: 'lang-step-3',
        title: 'Keep Going With Study Buddy',
        description:
          'Revisit the exact topics from your live session with your AI study buddy afterward until real flow feels effortless.',
      },
    ],
    primaryColor: '#fdcb40',
    secondaryColor: '#fff2b7',
    curtainBg: '#2668fd',
    curtainFan1: '#fd4401',
    curtainFan2: '#fff2b7',
    cardBg: '#fd4401',
    cardTitleColor: '#fff2b7',
    nextTitle: 'Institutions, Plugged In',
    nextCtaLabel: 'Explore Institutions',
    nextBg: '#00b351',
    nextTextColor: '#a7eb98',
    nextCtaClass: 'cta-green-dark',
    logoNextColor: '#005c00',
    previewImage: GENERATED_IMAGES.languagesTrack,
  },
  {
    id: 'institutions',
    title: 'Institutions, Plugged In',
    summary:
      'Schools and academies sign up directly to run live classes, unite teachers and students, and keep parents fully in the loop.',
    pillarCards: [
      {
        id: 'inst-signup',
        title: 'Sign Up Your Institution',
        description:
          'Schools, learning academies, and tutoring centers register directly on YadaLearn to run their whole teaching flow in one spot.',
        bgColor: '#fdcb40',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'hub',
      },
      {
        id: 'inst-classes',
        title: 'Legit Live Classrooms',
        description:
          'Stop borrowing random video tools never made for teaching. Onboard your educators to host 1-on-1 or group language and IGCSE classes.',
        bgColor: '#2668fd',
        titleColor: '#fdcb40',
        textColor: '#ffffff',
        iconKey: 'video',
      },
      {
        id: 'inst-buddy',
        title: 'Study Buddy Included',
        description:
          'Students across your institution prep before live lessons and practice the exact covered class topics afterward with AI study buddy.',
        bgColor: '#ffffff',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'aoede',
      },
      {
        id: 'inst-parents',
        title: 'Zero Parent Dark Mode',
        description:
          'Keep families trusting your school by showing who is teaching, what values and topics are covered, and clear live progress.',
        bgColor: '#fd4401',
        titleColor: '#fff2b7',
        textColor: '#ffffff',
        iconKey: 'subjects',
      },
    ],
    missionLines: [
      'Built for schools that refuse to leave families in the dark.',
      'One real teaching home where institutions, teachers, students, and parents click.',
    ],
    editorialLines: ['Whole', 'Campus', 'Plugged', 'In'],
    editorialSummary:
      'Education loses trust when institutions rely on scattered apps that cut parents out of the loop. Schools and learning organizations can sign up on YadaLearn and use the exact same connected system: bringing their own educators onboard, running structured 1-on-1 or small-group live classes across languages and IGCSEs, giving students AI study buddy practice tied to real class topics, and keeping parents connected to every teacher and milestone.',
    gettingStartedSteps: [
      {
        id: 'inst-step-1',
        title: 'Register Your School Or Org',
        description:
          'Sign up your institution on YadaLearn so your faculty and classes live in a space built specifically for real teaching.',
      },
      {
        id: 'inst-step-2',
        title: 'Launch Teachers & Live Classes',
        description:
          'Add your educators, organize student groups, and host focused live sessions without messy outside video links.',
      },
      {
        id: 'inst-step-3',
        title: 'Sync Students & Families',
        description:
          'Pair live classes with study buddy follow-ups while keeping parents updated on teachers, values, and real growth.',
      },
    ],
    primaryColor: '#00b351',
    secondaryColor: '#a7eb98',
    curtainBg: '#005c00',
    curtainFan1: '#00b351',
    curtainFan2: '#a7eb98',
    cardBg: '#005c00',
    cardTitleColor: '#a7eb98',
    nextTitle: 'Tap In: Study Buddy',
    nextCtaLabel: 'Meet Study Buddy',
    nextBg: '#f780d4',
    nextTextColor: '#f5cbff',
    nextCtaClass: 'cta-purple',
    logoNextColor: '#6b3088',
    previewImage: GENERATED_IMAGES.institutionsTrack,
  },
  {
    id: 'study-buddy',
    title: 'Tap In: Study Buddy',
    summary:
      'Prep before live classes, revisit the exact same topics after, and talk or text until speaking and concepts feel natural.',
    pillarCards: [
      {
        id: 'sb-prep',
        title: 'Warm Up Before Class',
        description:
          'Practice key phrases and ideas with your AI study buddy beforehand so you hop into live sessions feeling ready instead of shy.',
        bgColor: '#fdcb40',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'aoede',
      },
      {
        id: 'sb-sync',
        title: 'Same Topics As Class',
        description:
          'After your live session ends, spin back with your study buddy using the exact conversations, vocab, or IGCSE themes your teacher covered.',
        bgColor: '#2668fd',
        titleColor: '#fdcb40',
        textColor: '#ffffff',
        iconKey: 'video',
      },
      {
        id: 'sb-flow',
        title: 'Speak Out Loud Or Type',
        description:
          'Talk through real scenarios out loud to train natural flow or drop quick text questions whenever you want zero-pressure reps.',
        bgColor: '#ffffff',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'subjects',
      },
      {
        id: 'sb-think',
        title: 'Nudges Real Thinking',
        description:
          'Instead of spitting out empty answers you forget fast, your study buddy guides step by step until your own brain clicks.',
        bgColor: '#fd4401',
        titleColor: '#fff2b7',
        textColor: '#ffffff',
        iconKey: 'hub',
      },
    ],
    missionLines: [
      'Never grind through tough topics solo.',
      'Your AI study buddy stays locked to what your teacher covers in live class.',
    ],
    editorialLines: ['Study', 'Loops', 'That', 'Click'],
    editorialSummary:
      'Generic bots have no idea what happened in your actual class today. YadaLearn’s AI study buddy works right alongside your live teachers: helping you warm up before a session starts, then letting you practice out loud or over text afterward using the exact same conversation themes, phrases, and IGCSE concepts covered in class so progress feels natural instead of forced.',
    gettingStartedSteps: [
      {
        id: 'sb-step-1',
        title: 'Warm Up Pre-Session',
        description:
          'Open your study buddy before live class to preview upcoming topics and shake off any hesitation.',
      },
      {
        id: 'sb-step-2',
        title: 'Drill Exact Class Topics After',
        description:
          'Jump right back in after class finishes to practice the exact conversations and lessons your teacher just walked through.',
      },
      {
        id: 'sb-step-3',
        title: 'Show Up Locked In Next Time',
        description:
          'Keep your notes and conversation reps flowing between live sessions so fluency and confidence stack naturally.',
      },
    ],
    primaryColor: '#f780d4',
    secondaryColor: '#f5cbff',
    curtainBg: '#6b3088',
    curtainFan1: '#f780d4',
    curtainFan2: '#f5cbff',
    cardBg: '#6b3088',
    cardTitleColor: '#f5cbff',
    nextTitle: 'Fam Always In The Loop',
    nextCtaLabel: 'Explore Family',
    nextBg: '#2cd1d0',
    nextTextColor: '#b9ecea',
    nextCtaClass: 'cta-red-dark',
    logoNextColor: '#ae0c36',
    previewImage: GENERATED_IMAGES.studyBuddyTrack,
  },
  {
    id: 'family',
    title: 'Fam Always In The Loop',
    summary:
      'Parents never sit in the dark again. See who teaches your kid, what values get pushed, schedules, and direct teacher chat.',
    pillarCards: [
      {
        id: 'fam-who',
        title: 'Know Who Is Teaching',
        description:
          'Parents never wonder who sits behind the screen. Meet the actual teachers leading every live class and check their focus clearly.',
        bgColor: '#fdcb40',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'hub',
      },
      {
        id: 'fam-values',
        title: 'Clarity On Values & Topics',
        description:
          'Stop feeling disconnected from what young people absorb. See what topics, critical thinking skills, and values each class reinforces.',
        bgColor: '#2668fd',
        titleColor: '#fdcb40',
        textColor: '#ffffff',
        iconKey: 'subjects',
      },
      {
        id: 'fam-progress',
        title: 'Real Schedule & Growth',
        description:
          'Follow live session times, class consistency, and genuine student growth side by side instead of finding out months too late.',
        bgColor: '#ffffff',
        titleColor: '#fd4401',
        textColor: '#000000',
        iconKey: 'video',
      },
      {
        id: 'fam-dm',
        title: 'Message Teachers Straight Up',
        description:
          'Teachers, students, and parents share one connected space so families can ask questions and stay aligned anytime.',
        bgColor: '#fd4401',
        titleColor: '#fff2b7',
        textColor: '#ffffff',
        iconKey: 'aoede',
      },
    ],
    missionLines: [
      'Zero pulling kids away from their own parents.',
      'Teachers, students, and families connected in one honest learning space.',
    ],
    editorialLines: ['Fam', 'Always', 'In The', 'Loop'],
    editorialSummary:
      'Somewhere along the way, school stopped being about sharpening young minds and started leaving parents totally in the dark on who is teaching, what values get pushed, or how their kid is really doing. YadaLearn closes that widening gap. Parents stay linked to the exact classes and educators, follow real progress without friction, and communicate straight with teachers so everyone stays part of the journey.',
    gettingStartedSteps: [
      {
        id: 'fam-step-1',
        title: 'Connect Parent & Learner',
        description:
          'Link family and student accounts inside YadaLearn so everyone starts on the exact same page.',
      },
      {
        id: 'fam-step-2',
        title: 'Follow Teachers & Real Progress',
        description:
          'Know who teaches each live class, see upcoming sessions and topics, and track growth transparently.',
      },
      {
        id: 'fam-step-3',
        title: 'Stay Aligned With Educators',
        description:
          'Message teachers directly whenever you want to check in, closing the gap between home and the classroom.',
      },
    ],
    primaryColor: '#2cd1d0',
    secondaryColor: '#b9ecea',
    curtainBg: '#ae0c36',
    curtainFan1: '#2cd1d0',
    curtainFan2: '#b9ecea',
    cardBg: '#ae0c36',
    cardTitleColor: '#b9ecea',
    nextTitle: 'Sound Like You Belong',
    nextCtaLabel: 'Explore Classes',
    nextBg: '#fdcb40',
    nextTextColor: '#fff2b7',
    nextCtaClass: 'cta-primary',
    logoNextColor: '#2668fd',
    previewImage: GENERATED_IMAGES.familyTrack,
  },
];

/* Default pillar deck fallback */
export const PILLAR_CARDS: PillarCard[] = PROGRAM_TRACKS[0].pillarCards;

export const GETTING_STARTED_STEPS: GettingStartedStep[] =
  PROGRAM_TRACKS[0].gettingStartedSteps;

export interface CareerBenefit {
  id: string;
  title: string;
  description: string;
}

export const CAREER_BENEFITS: CareerBenefit[] = [
  {
    id: 'ben-1',
    title: '100% Flexible Remote Hours',
    description: 'Set your own live teaching calendar from anywhere with zero rigid commutes or micromanaging.',
  },
  {
    id: 'ben-2',
    title: 'Dual Path Teaching',
    description: 'Lead language conversation classes, IGCSE exam prep, or institutional cohorts inside one unified space.',
  },
  {
    id: 'ben-3',
    title: 'Real Community, Zero Corporate Stiffness',
    description: 'Work alongside educators who genuinely love critical thinking, languages, and making tough ideas click.',
  },
  {
    id: 'ben-4',
    title: 'Transparent Weekly Payouts',
    description: 'Clean, predictable session rates tracked clearly right inside your teacher workspace.',
  },
  {
    id: 'ben-5',
    title: 'Built-In HD Video Classrooms',
    description: 'No borrowing random video tools. Screen sharing, live translation, chat, and class scheduling are all native.',
  },
  {
    id: 'ben-6',
    title: 'Growth & Mentorship Stipends',
    description: 'Level up your teaching craft with annual workshop budgets and peer coaching circles.',
  },
];

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  type: string;
  summary: string;
}

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-language-educator',
    title: 'Live Language Educator',
    department: 'Languages Track',
    type: 'Remote · Part-Time or Cohort',
    summary:
      'Lead energetic live conversation and fluency classes backed by native live translation and Study Buddy follow-up practice.',
  },
  {
    id: 'role-igcse-stem',
    title: 'IGCSE Sciences & Math Tutor',
    department: 'IGCSE Prep',
    type: 'Remote · Flexible Hours',
    summary:
      'Teach concept-first IGCSE Maths, Physics, Chemistry, and Biology in small live groups with structured parent visibility.',
  },
  {
    id: 'role-study-buddy',
    title: 'Curriculum & Study Buddy Lead',
    department: 'Learning Design',
    type: 'Remote · Full-Time',
    summary:
      'Craft warm, Socratic Study Buddy warm-ups and lesson companions that spark critical thinking instead of spoilers.',
  },
  {
    id: 'role-institution-partner',
    title: 'School & Academy Onboarding Partner',
    department: 'Institutions',
    type: 'Remote · Hybrid Hubs',
    summary:
      'Help schools and learning centers bring their educators, classes, and family messaging onto YadaLearn seamlessly.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Getting Started',
    question: 'Hello! 👋',
    answer:
      'Hey there! How are you doing today? Welcome to YadaLearn. How may I help you?',
  },
  {
    id: 'faq-2',
    category: 'Getting Started',
    question:
      'Doing good! I keep seeing YadaLearn everywhere right now. What actually inspired the platform, and how does it hit different from regular tutoring?',
    answer:
      'Love that question. Somewhere along the way, school stopped being about flexing real critical thinking and started cutting parents completely out of the picture. We built YadaLearn to close that gap so students, teachers, institutions, and parents all stay locked into one real space instead of kids getting dry memorization while families sit in the dark.',
  },
  {
    id: 'faq-3',
    category: 'Getting Started',
    question:
      'Okay, that makes a lot of sense. If I lock in for language classes or my IGCSE subjects, how do the live lessons work?',
    answer:
      'You get matched with real, verified educators who lead live one on one or small group video sessions straight inside YadaLearn with zero messy external links. In language classes, teachers speak naturally while live screen translation backs you up whenever you need it, and IGCSE prep builds real understanding so exam season feels way less stressful.',
  },
  {
    id: 'faq-4',
    category: 'Classes & Study Buddy',
    question:
      'Everyone keeps talking about the AI Study Buddy too. Is it actually connected to my live classes or just another random chatbot?',
    answer:
      'It is synced straight to your actual live lessons! You can warm up with your Study Buddy before class starts so you show up confident instead of shy, then spin back afterward by voice or text on the exact topics and vocabulary your teacher just covered. Instead of handing out empty spoilers, it nudges real thinking until concepts click naturally.',
  },
  {
    id: 'faq-5',
    category: 'Classes & Study Buddy',
    question:
      'My parents always ask what I am actually learning online. How does YadaLearn keep them in the loop without it feeling awkward?',
    answer:
      'Parents never have to guess what is going on behind the screen. Once linked, families clearly see which verified teacher leads every session, what topics and values are being reinforced, upcoming class times, and honest learning progress. Plus parents can message your educators directly anytime so home and classroom stay totally aligned.',
  },
  {
    id: 'faq-6',
    category: 'Getting Started',
    question:
      'Wait, can entire schools, academies, or tutoring centers sign up and run their classes on YadaLearn too?',
    answer:
      'Yes, for sure! Schools and learning academies can register directly on YadaLearn and run their whole teaching workflow in one spot. They can bring their own educators onboard, host live one on one or group classes, plug every student into Study Buddy practice, and keep parents transparently updated.',
  },
  {
    id: 'faq-7',
    category: 'Classes & Study Buddy',
    question:
      'What about teachers on the platform? Do they still have to juggle random video links, calendars, and group chats on their own?',
    answer:
      'Not at all. Teachers get built in HD video classrooms crafted specifically for teaching, complete with live translation support, easy scheduling for private or squad cohorts, student progress insights, and direct messaging with both learners and parents inside one unified workspace.',
  },
  {
    id: 'faq-8',
    category: 'Getting Started',
    question:
      'Honestly, that clears up pretty much everything I was wondering. How do we jump in and get started today?',
    answer:
      'It takes less than a minute! Just tap Contact Us below or hit Get Started, let us know if you are joining as a student, parent, educator, or institution, and our team will match you with the right track and teachers right away.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Monthly Plan',
    price: '$9.99',
    period: 'per month',
    badge: 'Flexible',
    features: [
      'Full access to live teachers, classes, and study buddy',
      'Instant booking and priority support',
      'Connected family visibility and teacher messaging',
    ],
  },
  {
    name: 'Annual Plan',
    price: '$4.99',
    period: 'per month, billed as $59.88 per year',
    badge: 'Save 50%',
    features: [
      'Everything in Monthly Plan',
      'Most Popular family and student value',
      'Exclusive lessons, materials, and priority support',
    ],
  },
];
