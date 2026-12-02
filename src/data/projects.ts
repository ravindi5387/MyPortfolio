export interface PortfolioProject {
  slug: string
  title: string
  period?: string
  description: string
  contribution: string
  technologies: string[]
  repo?: string
  /** Optional real screenshot stored in public/, e.g. /images/projects/verdant.png */
  image?: string
  imageAlt?: string
  imageKind?: 'site' | 'concept' | 'screenshot'
  category?: string
  details?: string
  features?: string[]
}

// Add new work here. Descriptions and technology lists are based on the CV and project notes.
export const portfolioProjects: PortfolioProject[] = [
  { slug: 'ai-powered-telegram-chatbot-automation', title: 'AI-Powered Telegram Chatbot Automation', description: 'An n8n workflow that connects Telegram messages to an AI Agent powered by Groq, with Simple Memory for conversational context and automated replies.', contribution: 'Workflow automation project', technologies: ['n8n', 'Telegram Bot API', 'AI Agent', 'Groq', 'Simple Memory', 'Workflow Automation', 'API Integration'], image: '/images/projects/telegram-ai-chatbot.png', imageAlt: 'n8n workflow screenshot showing Telegram Trigger connected to a Groq-powered AI Agent with Simple Memory and Telegram response delivery', imageKind: 'screenshot', category: 'AI & Automation', details: 'Developed an AI-powered Telegram chatbot using n8n workflow automation. The workflow connects incoming Telegram messages to an AI Agent, processes user input, and generates responses using the Groq AI model. Simple Memory maintains conversational context for more natural interactions.', features: ['Telegram chatbot integration', 'Automated incoming message processing', 'AI-generated conversational responses', 'Groq language model integration', 'Conversational memory with Simple Memory', 'Automated Telegram response delivery'] },
  { slug: 'verdant', title: 'Verdant — Everyday, Elevated', period: 'October 2026 – Present', description: 'A full-stack e-commerce platform focused on delivering an elevated online shopping experience.', contribution: 'Project experience with Auspify Technologies', technologies: [], repo: 'verdant', image: '/images/projects/verdant.png', imageAlt: 'Verdant online shopping interface concept', imageKind: 'concept' },
  { slug: 'apparelflow-gatekeeper', title: 'ApparelFlow Gatekeeper', period: 'October 2026', description: 'A production verification and quality control system built to support production checks.', contribution: 'Project', technologies: [], repo: 'apparelflow-gatekeeper', image: '/images/projects/apparelflow-gatekeeper.png', imageAlt: 'ApparelFlow quality control dashboard concept', imageKind: 'concept' },
  { slug: 'connectly', title: 'Connectly', period: 'September – October 2026', description: 'A full-stack social media platform.', contribution: 'Project experience with ArithMatrix Technologies', technologies: [], repo: 'connectly', image: '/images/projects/connectly.png', imageAlt: 'Connectly social platform interface concept', imageKind: 'concept' },
  { slug: 'pulsechat', title: 'PulseChat', period: 'October 2026', description: 'A real-time chat application.', contribution: 'Project', technologies: [], repo: 'pulsechat', image: '/images/projects/pulsechat.png', imageAlt: 'PulseChat messaging interface concept', imageKind: 'concept' },
  { slug: 'icbt-carpooling-application', title: 'ICBT Carpooling Application', period: '2026', description: 'A team-based carpooling application connecting students and staff for shared transportation. I contributed through collaborative development and Agile project work.', contribution: 'Team project', technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT', 'Docker'], repo: 'icbt-carpooling-application', image: '/images/projects/icbt-carpooling-application.png', imageAlt: 'ICBT student carpooling interface concept', imageKind: 'concept' },
  { slug: 'spherex-explorer', title: 'SPHEREx Explorer', period: '2026', description: 'An astronomy-focused NASA Space Apps Challenge project exploring SPHEREx infrared sky observations and Planet X-related exploration.', contribution: 'NASA Space Apps Challenge project', technologies: [], repo: 'spherex-explorer', image: '/images/projects/spherex-explorer.png', imageAlt: 'Galaxy Divers SPHEREx and Planet X project site', imageKind: 'site' },
  { slug: 'family-budget-management-system', title: 'Family Budget Management System', period: '2025', description: 'A full-stack application for managing family budgets, income and expenses, with role-based access, dashboards, reporting and CSV/PDF exports.', contribution: 'Academic project', technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Chart.js'], repo: 'family-budget-management-system', image: '/images/projects/family-budget-management-system.png', imageAlt: 'Family Budget dashboard interface concept', imageKind: 'concept' },
  { slug: 'event-planning-management-system', title: 'Event Planning Management System', period: '2024', description: 'A system for managing events, bookings and participants, built around practical user and system requirements.', contribution: 'Academic project', technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'], repo: 'event-planning-management-system', image: '/images/projects/event-planning-management-system.png', imageAlt: 'Event Planning bookings dashboard concept', imageKind: 'concept' },
  { slug: 'city-style-footwear-management-system', title: 'City Style Footwear Management System', period: '2026', description: 'A Java desktop application for footwear retail operations, including product records, inventory, shoe search and user login.', contribution: 'Academic project', technologies: ['Java', 'MySQL', 'NetBeans', 'OOP'], repo: 'city-style-footwear-management-system', image: '/images/projects/city-style-footwear-management-system.png', imageAlt: 'City Style footwear retail inventory interface concept', imageKind: 'concept' },
]
