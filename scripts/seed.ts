import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@pixceltocode.com" },
    update: {},
    create: { name: "Admin", email: "admin@pixceltocode.com", password, role: "admin" },
  });

  await prisma.heroSection.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      headline: "Transforming Ideas Into Powerful Digital Products",
      subheadline: "We build websites, applications, and automation systems that help businesses scale faster.",
      button1Text: "Start Your Project",
      button1Link: "#contact",
      button2Text: "View Our Work",
      button2Link: "#portfolio",
    },
  });

  await prisma.aboutSection.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      content: "Pixcel To Code is a software development agency focused on building high-performance digital solutions for startups, entrepreneurs, and businesses. We combine strategy, design, and development to create products that deliver measurable results.",
    },
  });

  const services = [
    { title: "Website Development", description: "Custom websites built for performance, speed, and conversion with modern frameworks and best practices.", icon: "🌐", order: 1 },
    { title: "Web Applications", description: "Advanced web systems tailored for business operations with real-time capabilities and scalable architecture.", icon: "⚡", order: 2 },
    { title: "Mobile Applications", description: "Android and iOS applications with modern user experience, built with Flutter and React Native.", icon: "📱", order: 3 },
    { title: "Telegram Bots", description: "Automated Telegram solutions for customer support, order management, and business workflows.", icon: "🤖", order: 4 },
    { title: "Automation Systems", description: "Smart business automation that saves time, reduces errors, and increases productivity across operations.", icon: "⚙️", order: 5 },
    { title: "UI/UX Design", description: "Beautiful interfaces designed around user behavior, with pixel-perfect execution and user-centered approach.", icon: "🎨", order: 6 },
    { title: "API Integration", description: "Seamless integration of third-party APIs and services to extend your platform's capabilities.", icon: "🔗", order: 7 },
    { title: "Technical Consulting", description: "Expert guidance on architecture, technology stack, and development strategy for your projects.", icon: "💡", order: 8 },
  ];

  for (const s of services) {
    await prisma.service.create({ data: s });
  }

  const projects = [
    { title: "E-Commerce Platform", category: "Web Application", description: "A full-featured online store with real-time inventory, payment processing, and admin dashboard.", technologies: "Next.js, Node.js, MongoDB, Stripe", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80" },
    { title: "Restaurant Ordering App", category: "Mobile Application", description: "Cross-platform mobile app for food ordering with live tracking, reviews, and loyalty rewards.", technologies: "Flutter, Firebase, Node.js", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80" },
    { title: "Real Estate Website", category: "Website Development", description: "Property listing platform with virtual tours, advanced search, and agent management system.", technologies: "React, TypeScript, PostgreSQL", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80" },
    { title: "Medical Booking System", category: "Web Application", description: "Healthcare appointment scheduling platform with patient records, reminders, and telemedicine.", technologies: "Next.js, Node.js, MongoDB, Twilio", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80" },
    { title: "Telegram Sales Bot", category: "Telegram Bot", description: "Automated sales assistant handling product inquiries, orders, payments, and customer support.", technologies: "Python, Telegram API, PostgreSQL", image: "https://images.unsplash.com/photo-1552581234-26160f608093?w=600&q=80" },
    { title: "Corporate Dashboard", category: "Web Application", description: "Real-time business intelligence dashboard with analytics, reporting, and team management.", technologies: "React, TypeScript, D3.js, Firebase", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" },
  ];

  for (const p of projects) {
    await prisma.project.create({ data: p });
  }

  const testimonials = [
    { name: "Ahmed Al-Rashid", role: "CEO", company: "TechVista Solutions", content: "Pixcel To Code transformed our digital presence completely. Their team delivered beyond our expectations with a platform that increased our conversions by 200%.", rating: 5 },
    { name: "Sarah Johnson", role: "Product Manager", company: "InnovateLab", content: "Working with Pixcel To Code was a seamless experience. Their technical expertise and attention to detail made our complex project feel effortless.", rating: 5 },
    { name: "Mohammed Ali", role: "Founder", company: "StartUp Hub", content: "The automation system they built saved us 40 hours per week. Incredible efficiency gains and the ROI was immediate. Highly recommended.", rating: 5 },
    { name: "Lina Chen", role: "CTO", company: "DigitalWave Corp", content: "Professional, innovative, and reliable. Pixcel To Code delivered our mobile app on time and within budget. The user engagement metrics speak for themselves.", rating: 5 },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }

  const faqs = [
    { question: "What is the typical timeline for a project?", answer: "Timelines vary based on complexity. A standard website takes 3-6 weeks, web applications 6-12 weeks, and mobile apps 8-16 weeks. We provide detailed timelines during the planning phase.", order: 1 },
    { question: "What technologies do you specialize in?", answer: "We specialize in modern technologies including React, Next.js, Node.js, TypeScript, Python, Flutter, MongoDB, PostgreSQL, Firebase, and Docker. We choose the best tech stack for each project.", order: 2 },
    { question: "Do you provide post-launch support?", answer: "Yes, we offer comprehensive post-launch support and maintenance packages. This includes bug fixes, updates, performance monitoring, and feature enhancements as needed.", order: 3 },
    { question: "How do you handle project communication?", answer: "We use agile methodology with weekly sprints, daily updates via your preferred channel (Slack, Discord, Telegram), and monthly progress reports. You'll have a dedicated project manager.", order: 4 },
    { question: "What is your pricing model?", answer: "We offer both fixed-price and time-based pricing depending on project scope. Every project starts with a free consultation to understand your needs and provide a detailed quote.", order: 5 },
    { question: "Can you work with our existing team?", answer: "Absolutely. We frequently collaborate with in-house teams, providing specialized expertise, additional capacity, or full project ownership as needed.", order: 6 },
  ];

  for (const f of faqs) {
    await prisma.fAQ.create({ data: f });
  }

  const team = [
    { name: "Ahmed Hassan", role: "CEO & Founder", bio: "Visionary leader with 10+ years in software development.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
    { name: "Mariam Khaled", role: "CTO", bio: "Full-stack architect specialized in scalable systems.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
    { name: "Omar Youssef", role: "Lead Designer", bio: "UI/UX expert with a passion for pixel-perfect design.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80" },
  ];

  for (const m of team) {
    await prisma.teamMember.create({ data: m });
  }

  await prisma.visitorCount.upsert({
    where: { id: "main" },
    update: {},
    create: { id: "main", count: 15200 },
  });

  await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      companyName: "Pixcel To Code",
      phone: "+20 1011600277",
      email: "brandshop4050@gmail.com",
    },
  });

  await prisma.sEO.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      metaTitle: "Pixcel To Code | Digital Agency - Software Development",
      metaDescription: "Transforming Ideas Into Powerful Digital Products. We build websites, applications, and automation systems that help businesses scale faster.",
    },
  });

  console.log("Seed completed successfully!");
  console.log("Admin: admin@pixceltocode.com / admin123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
