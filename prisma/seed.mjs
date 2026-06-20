import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123", 10);

  const user = await prisma.user.upsert({
    where: { email: "admin@pixceltocode.com" },
    update: {},
    create: {
      email: "admin@pixceltocode.com",
      name: "Admin",
      password,
      role: "admin",
    },
  });

  console.log("✅ Admin user created:", user.email);

  // Seed initial site settings if not present
  await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: {},
    create: { id: "main" },
  });

  // Seed initial hero section if not present
  await prisma.heroSection.upsert({
    where: { id: "main" },
    update: {},
    create: { id: "main" },
  });

  // Seed initial about section if not present
  await prisma.aboutSection.upsert({
    where: { id: "main" },
    update: {},
    create: { id: "main" },
  });

  // Seed initial SEO if not present
  await prisma.sEO.upsert({
    where: { id: "main" },
    update: {},
    create: { id: "main" },
  });

  // Seed initial visitor count
  await prisma.visitorCount.upsert({
    where: { id: "main" },
    update: {},
    create: { id: "main", count: 0 },
  });

  console.log("✅ Default site data seeded.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
