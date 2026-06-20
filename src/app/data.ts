export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export const services: Service[] = [
  {
    title: "Website Development",
    description: "Custom websites built for performance, speed, and conversion with modern frameworks and best practices.",
    icon: "🌐",
  },
  {
    title: "Web Applications",
    description: "Advanced web systems tailored for business operations with real-time capabilities and scalable architecture.",
    icon: "⚡",
  },
  {
    title: "Mobile Applications",
    description: "Android and iOS applications with modern user experience, built with Flutter and React Native.",
    icon: "📱",
  },
  {
    title: "Telegram Bots",
    description: "Automated Telegram solutions for customer support, order management, and business workflows.",
    icon: "🤖",
  },
  {
    title: "Automation Systems",
    description: "Smart business automation that saves time, reduces errors, and increases productivity across operations.",
    icon: "⚙️",
  },
  {
    title: "UI/UX Design",
    description: "Beautiful interfaces designed around user behavior, with pixel-perfect execution and user-centered approach.",
    icon: "🎨",
  },
  {
    title: "API Integration",
    description: "Seamless integration of third-party APIs and services to extend your platform's capabilities.",
    icon: "🔗",
  },
  {
    title: "Technical Consulting",
    description: "Expert guidance on architecture, technology stack, and development strategy for your projects.",
    icon: "💡",
  },
];

export const whyChooseUs = [
  {
    title: "Modern Technologies",
    description: "We use the latest frameworks and tools to build fast, scalable, and maintainable solutions.",
    icon: "🚀",
  },
  {
    title: "Fast Delivery",
    description: "Agile development process ensures your project is delivered on time without compromising quality.",
    icon: "⏱️",
  },
  {
    title: "Scalable Architecture",
    description: "Every solution is built with growth in mind, handling increased load and feature expansion seamlessly.",
    icon: "📈",
  },
  {
    title: "Secure Development",
    description: "Security-first approach with regular audits, encryption, and compliance with industry standards.",
    icon: "🔒",
  },
  {
    title: "Business-Oriented",
    description: "We focus on measurable results — ROI, conversion rates, and user engagement drive every decision.",
    icon: "🎯",
  },
  {
    title: "Continuous Support",
    description: "Ongoing maintenance, updates, and support to keep your digital products running smoothly.",
    icon: "🛠️",
  },
];

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    category: "Web Application",
    description: "A full-featured online store with real-time inventory, payment processing, and admin dashboard.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
  },
  {
    title: "Restaurant Ordering App",
    category: "Mobile Application",
    description: "Cross-platform mobile app for food ordering with live tracking, reviews, and loyalty rewards.",
    technologies: ["Flutter", "Firebase", "Node.js"],
  },
  {
    title: "Real Estate Website",
    category: "Website Development",
    description: "Property listing platform with virtual tours, advanced search, and agent management system.",
    technologies: ["React", "TypeScript", "PostgreSQL"],
  },
  {
    title: "Medical Booking System",
    category: "Web Application",
    description: "Healthcare appointment scheduling platform with patient records, reminders, and telemedicine.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Twilio"],
  },
  {
    title: "Telegram Sales Bot",
    category: "Telegram Bot",
    description: "Automated sales assistant handling product inquiries, orders, payments, and customer support.",
    technologies: ["Python", "Telegram API", "PostgreSQL"],
  },
  {
    title: "Corporate Dashboard",
    category: "Web Application",
    description: "Real-time business intelligence dashboard with analytics, reporting, and team management.",
    technologies: ["React", "TypeScript", "D3.js", "Firebase"],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery",
    description: "We analyze your business goals, target audience, and requirements to define project scope.",
  },
  {
    step: 2,
    title: "Planning",
    description: "Detailed roadmap with milestones, architecture design, and technology stack selection.",
  },
  {
    step: 3,
    title: "Design",
    description: "Wireframes, prototypes, and UI designs crafted around user experience and brand identity.",
  },
  {
    step: 4,
    title: "Development",
    description: "Agile development with regular updates, code reviews, and continuous integration.",
  },
  {
    step: 5,
    title: "Testing",
    description: "Comprehensive quality assurance including performance, security, and usability testing.",
  },
  {
    step: 6,
    title: "Launch",
    description: "Deployment, monitoring, and post-launch support to ensure smooth operation.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Ahmed Al-Rashid",
    role: "CEO",
    company: "TechVista Solutions",
    content: "Pixcel To Code transformed our digital presence completely. Their team delivered beyond our expectations with a platform that increased our conversions by 200%.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "InnovateLab",
    content: "Working with Pixcel To Code was a seamless experience. Their technical expertise and attention to detail made our complex project feel effortless.",
    rating: 5,
  },
  {
    name: "Mohammed Ali",
    role: "Founder",
    company: "StartUp Hub",
    content: "The automation system they built saved us 40 hours per week. Incredible efficiency gains and the ROI was immediate. Highly recommended.",
    rating: 5,
  },
  {
    name: "Lina Chen",
    role: "CTO",
    company: "DigitalWave Corp",
    content: "Professional, innovative, and reliable. Pixcel To Code delivered our mobile app on time and within budget. The user engagement metrics speak for themselves.",
    rating: 5,
  },
];

export const faqs: FAQ[] = [
  {
    question: "What is the typical timeline for a project?",
    answer: "Timelines vary based on complexity. A standard website takes 3-6 weeks, web applications 6-12 weeks, and mobile apps 8-16 weeks. We provide detailed timelines during the planning phase.",
  },
  {
    question: "What technologies do you specialize in?",
    answer: "We specialize in modern technologies including React, Next.js, Node.js, TypeScript, Python, Flutter, MongoDB, PostgreSQL, Firebase, and Docker. We choose the best tech stack for each project.",
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes, we offer comprehensive post-launch support and maintenance packages. This includes bug fixes, updates, performance monitoring, and feature enhancements as needed.",
  },
  {
    question: "How do you handle project communication?",
    answer: "We use agile methodology with weekly sprints, daily updates via your preferred channel (Slack, Discord, Telegram), and monthly progress reports. You'll have a dedicated project manager.",
  },
  {
    question: "What is your pricing model?",
    answer: "We offer both fixed-price and time-based pricing depending on project scope. Every project starts with a free consultation to understand your needs and provide a detailed quote.",
  },
  {
    question: "Can you work with our existing team?",
    answer: "Absolutely. We frequently collaborate with in-house teams, providing specialized expertise, additional capacity, or full project ownership as needed.",
  },
];

export const technologies = [
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#FFFFFF" },
  { name: "Node.js", color: "#339933" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Python", color: "#3776AB" },
  { name: "Flutter", color: "#02569B" },
  { name: "MongoDB", color: "#47A248" },
  { name: "PostgreSQL", color: "#4169E1" },
  { name: "Firebase", color: "#FFCA28" },
  { name: "Docker", color: "#2496ED" },
];

export const stats = [
  { label: "Projects Delivered", value: 150 },
  { label: "Happy Clients", value: 98 },
  { label: "Team Members", value: 25 },
  { label: "Years Experience", value: 5 },
];
