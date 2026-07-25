import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // Clean up existing data
  await prisma.activityLog.deleteMany();
  await prisma.note.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  // Create Admin
  const admin = await prisma.user.create({
    data: {
      email: "admin@demo.com",
      name: "Admin User",
      password: passwordHash,
      role: "ADMIN",
    },
  });
  console.log(`Created admin user: ${admin.email}`);

  // Create Members
  const member1 = await prisma.user.create({
    data: {
      email: "member1@demo.com",
      name: "John Sales",
      password: passwordHash,
      role: "MEMBER",
    },
  });
  console.log(`Created member user: ${member1.email}`);

  const member2 = await prisma.user.create({
    data: {
      email: "member2@demo.com",
      name: "Jane Closer",
      password: passwordHash,
      role: "MEMBER",
    },
  });
  console.log(`Created member user: ${member2.email}`);

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
