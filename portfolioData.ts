import pixelmindImg from '../assets/images/project_pixelmind_ai_1797418069201.jpg';
import aiMediaStudioImg from '../assets/images/project_ai_media_studio_1797418070331.jpg';
import hassnainClothsImg from '../assets/images/project_hassnain_cloths_1797418070845.jpg';
import racingGameImg from '../assets/images/project_racing_game_1797418070165.jpg';
import webShowcaseImg from '../assets/images/project_web_showcase_1797418070188.jpg';

export const PROFILE_INFO = {
  name: 'HASSNAIN ALI',
  displayName: 'Hassnain Ali',
  roleLabel: 'AI & Web Developer',
  rolesTyping: [
    'AI Developer',
    'Web Developer',
    'Python Developer',
    'Creative Developer',
  ],
  location: 'Karachi, Pakistan',
  email: 'hassnaingandro138@gmail.com',
  education: [
    { label: 'Matriculation', status: 'Completed' },
    { label: 'Intermediate', status: 'Continuing' },
    { label: 'Certification', status: 'DIT Certified' },
  ],
  portraitImage: '/assets/aistudio/Gemini_Generated_Image_r4t9orr4t9orr4t9_ae0f4577.jpg',
  shortBio:
    'Building modern web interfaces, AI-powered creative workflows, and clean Python-driven solutions from Karachi, Pakistan.',
  aboutParagraphs: [
    "I'm Hassnain Ali, a dedicated developer from Karachi, Pakistan, focused on bridging intelligent AI tools with clean, responsive web experiences. With my Matric completed, Intermediate studies continuing, and a Diploma in Information Technology (DIT) certification, I pair structured computing fundamentals with hands-on software practice.",
    'My work spans modern frontend website development (HTML, CSS, JavaScript), foundational Python and Pandas data workflows, and practical AI-assisted applications such as image-to-prompt analyzers and creative media studios.',
  ],
};

export interface CapabilityItem {
  id: string;
  name: string;
  detail: string;
  category: 'AI' | 'Web' | 'Python' | 'Office';
}

export const CORE_CAPABILITIES: CapabilityItem[] = [
  { id: 'ai-dev', name: 'AI Development', detail: 'Prompt & generative workflows', category: 'AI' },
  { id: 'web-dev', name: 'Website Development', detail: 'Modern responsive web builds', category: 'Web' },
  { id: 'python', name: 'Basic Python', detail: 'Core scripting & logic', category: 'Python' },
  { id: 'pandas', name: 'Pandas', detail: 'Structured data handling', category: 'Python' },
  { id: 'html', name: 'HTML5', detail: 'Semantic accessible markup', category: 'Web' },
  { id: 'css', name: 'CSS3', detail: 'Layouts, grid & animations', category: 'Web' },
  { id: 'js', name: 'JavaScript', detail: 'Interactive DOM & UI logic', category: 'Web' },
  { id: 'ms-office', name: 'MS Office', detail: 'Documentation & spreadsheets', category: 'Office' },
];

export interface JourneyItem {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const LEARNING_JOURNEY: JourneyItem[] = [
  {
    id: 'dit-foundation',
    phase: 'Foundation & Certification',
    title: 'DIT Certified & Computing Fundamentals',
    subtitle: 'Karachi, Pakistan · Academic & Technical Base',
    description:
      'Completed Matriculation while earning a Diploma in Information Technology (DIT), establishing core proficiency across operating systems, structured documentation, and MS Office productivity suites.',
    highlights: ['DIT Certified', 'Matric Completed', 'MS Office'],
  },
  {
    id: 'web-practice',
    phase: 'Frontend Craft',
    title: 'Web Development Practice',
    subtitle: 'HTML5 · CSS3 · JavaScript · Responsive Design',
    description:
      'Focused daily practice building clean, responsive user interfaces—mastering semantic HTML structure, modern CSS Grid and Flexbox layouts, interactive JavaScript components, and multi-device adaptability.',
    highlights: ['HTML5 & CSS3', 'JavaScript', 'Responsive UI'],
  },
  {
    id: 'python-pandas',
    phase: 'Programming & Data',
    title: 'Python & Pandas Learning',
    subtitle: 'Core Programming · Data Exploration',
    description:
      'Developing a solid foundation in Python syntax, control flow, and problem-solving alongside Pandas DataFrames for inspecting, filtering, and organizing structured datasets.',
    highlights: ['Basic Python', 'Pandas', 'Data Handling'],
  },
  {
    id: 'ai-projects',
    phase: 'Applied Intelligence',
    title: 'AI Development Projects',
    subtitle: 'Image-to-Prompt · Generative Media Studios',
    description:
      'Designing practical AI-driven web interfaces including PIXELMIND AI for extracting structured prompts from imagery and creative studios for organizing AI image and video generation.',
    highlights: ['PIXELMIND AI', 'AI Media Studio', 'Prompt Engineering'],
  },
  {
    id: 'personal-builds',
    phase: 'Creative Shipping',
    title: 'Personal Projects & Interactive Builds',
    subtitle: 'E-Commerce · 3D Browser Gaming · Web Showcases',
    description:
      'Continuing Intermediate studies while crafting complete personal builds—ranging from the HASSNAIN Cloths storefront layout to interactive 3D racing game prototypes and modern developer portfolios.',
    highlights: ['HASSNAIN Cloths', '3D Racing Game', 'Intermediate Continuing'],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & Studio' | 'Web & E-Commerce' | 'Interactive';
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  image: string;
  highlights: string[];
  statusLabel: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'pixelmind-ai',
    title: 'PIXELMIND AI',
    category: 'AI & Studio',
    shortDescription:
      'Image-to-prompt AI web application that analyzes visual composition, lighting, and subject details to craft structured generative prompts.',
    fullDescription:
      'PIXELMIND AI is an image-to-prompt analysis tool designed to help creators and developers reverse-engineer visual references into clear, reusable text prompts. It focuses on clean workspace ergonomics, instant style breakdown, and structured prompt formatting.',
    techStack: ['AI Development', 'JavaScript', 'HTML5', 'CSS3'],
    image: pixelmindImg,
    highlights: [
      'Clean side-by-side image upload and prompt inspection workspace',
      'Structured style, lighting, and framing keyword breakdown',
      'One-click copy workflow tailored for creative iteration',
    ],
    statusLabel: 'AI Project',
  },
  {
    id: 'ai-media-studio',
    title: 'AI Image & Video Creation Studio',
    category: 'AI & Studio',
    shortDescription:
      'Unified creative studio interface for organizing generative image concepts, storyboard frames, and AI video creation workflows.',
    fullDescription:
      'An all-in-one generative media studio interface built to streamline visual storytelling—combining prompt drafting, frame-by-frame scene previews, and clean project organization in a calm light-mode workspace.',
    techStack: ['AI Workflows', 'Web Development', 'Responsive UI', 'JavaScript'],
    image: aiMediaStudioImg,
    highlights: [
      'Storyboard-style frame sequencing for visual concepts',
      'Minimalist distraction-free canvas with emerald focus states',
      'Responsive control layout across desktop and tablet screens',
    ],
    statusLabel: 'AI Studio Build',
  },
  {
    id: 'hassnain-cloths',
    title: 'HASSNAIN Cloths',
    category: 'Web & E-Commerce',
    shortDescription:
      'Modern apparel e-commerce storefront featuring curated lookbook grids, product showcases, and clean shopping navigation.',
    fullDescription:
      'HASSNAIN Cloths is a responsive fashion e-commerce website concept designed with minimalist editorial product cards, clear garment categorization, and intuitive browsing across mobile and desktop viewports.',
    techStack: ['Website Development', 'HTML5', 'CSS3', 'JavaScript'],
    image: hassnainClothsImg,
    highlights: [
      'Clean editorial product showcase with structured visual hierarchy',
      'Responsive category navigation and lookbook grid system',
      'Fast, lightweight frontend architecture without heavy bloat',
    ],
    statusLabel: 'E-Commerce Concept',
  },
  {
    id: 'racing-game-3d',
    title: '3D Racing Game Project',
    category: 'Interactive',
    shortDescription:
      'Interactive 3D browser racing project exploring smooth camera tracking, speed dynamics, and responsive keyboard controls.',
    fullDescription:
      'An interactive 3D racing game prototype built to explore real-time motion, track perspective, vehicle steering physics, and crisp HUD feedback directly in modern web browsers.',
    techStack: ['JavaScript', 'CSS 3D / Web Graphics', 'Game Logic'],
    image: racingGameImg,
    highlights: [
      'Responsive steering and speed control loop',
      'Dynamic coastal twilight aesthetic and clean speed telemetry',
      'Optimized rendering tuned for smooth performance on standard hardware',
    ],
    statusLabel: 'Interactive Game',
  },
  {
    id: 'personal-web-projects',
    title: 'Personal Web Development Projects',
    category: 'Web & E-Commerce',
    shortDescription:
      'Collection of responsive web interfaces, landing pages, and utility tools crafted to sharpen frontend engineering craft.',
    fullDescription:
      'A growing body of personal frontend builds focused on clean grid systems, accessible typography, smooth CSS motion, and reliable cross-device responsiveness.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    image: webShowcaseImg,
    highlights: [
      'Pixel-accurate responsive layouts tested on mobile and desktop',
      'Clean component separation and semantic HTML foundations',
      'Performance-minded animations using GPU-composited transforms',
    ],
    statusLabel: 'Web Collection',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'globe' | 'smartphone' | 'sparkles' | 'cpu' | 'layout' | 'terminal';
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    description:
      'Clean, fast-loading personal, portfolio, and business websites engineered with modern frontend standards and maintainable structure.',
    iconKey: 'globe',
  },
  {
    id: 'responsive-design',
    number: '02',
    title: 'Responsive Web Design',
    description:
      'Fluid layouts that adapt seamlessly across desktop monitors, laptops, tablets, and smartphones with zero horizontal overflow.',
    iconKey: 'smartphone',
  },
  {
    id: 'ai-integration',
    number: '03',
    title: 'AI Integration',
    description:
      'Connecting practical AI capabilities—such as prompt workflows, visual analysis, and smart text utilities—into everyday web tools.',
    iconKey: 'sparkles',
  },
  {
    id: 'ai-web-apps',
    number: '04',
    title: 'AI-Powered Web Applications',
    description:
      'Designing intuitive, human-friendly interfaces around generative AI studios, creative assistants, and interactive prompt tools.',
    iconKey: 'cpu',
  },
  {
    id: 'frontend-dev',
    number: '05',
    title: 'Frontend Development',
    description:
      'Crafting interactive UI components, smooth motion transitions, and crisp typographic hierarchy with HTML5, CSS3, and JavaScript.',
    iconKey: 'layout',
  },
  {
    id: 'basic-python',
    number: '06',
    title: 'Basic Python Development',
    description:
      'Writing clean foundational Python scripts and Pandas data workflows for automating simple tasks and organizing structured tables.',
    iconKey: 'terminal',
  },
];

export interface SkillMetric {
  id: string;
  name: string;
  category: string;
  stage: string;
  percent: number;
  iconKey: string;
}

export const SKILLS_DATA: SkillMetric[] = [
  { id: 'html5', name: 'HTML5', category: 'Web Core', stage: 'Strong Foundation', percent: 85, iconKey: 'code' },
  { id: 'css3', name: 'CSS3', category: 'Web Core', stage: 'Strong Foundation', percent: 82, iconKey: 'palette' },
  { id: 'responsive', name: 'Responsive Design', category: 'Layout', stage: 'Core Practice', percent: 80, iconKey: 'monitor' },
  { id: 'web-dev', name: 'Web Development', category: 'Engineering', stage: 'Active Practice', percent: 78, iconKey: 'globe' },
  { id: 'ai-dev', name: 'AI Development', category: 'Applied AI', stage: 'Active Practice', percent: 76, iconKey: 'brain' },
  { id: 'javascript', name: 'JavaScript', category: 'Programming', stage: 'Intermediate', percent: 72, iconKey: 'braces' },
  { id: 'github', name: 'GitHub', category: 'Workflow', stage: 'Practical Use', percent: 70, iconKey: 'git' },
  { id: 'python', name: 'Python', category: 'Programming', stage: 'Foundational', percent: 65, iconKey: 'terminal' },
  { id: 'pandas', name: 'Pandas', category: 'Data', stage: 'Foundational', percent: 60, iconKey: 'table' },
  { id: 'ms-office', name: 'MS Office', category: 'Productivity', stage: 'DIT Certified', percent: 84, iconKey: 'file' },
];
