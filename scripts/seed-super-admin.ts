import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const password = process.env.SUPER_ADMIN_PASSWORD;
  if (!password) {
    throw new Error("Set SUPER_ADMIN_PASSWORD before running this script.");
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email: "superadmin@raf-sp.gov.pk" },
    update: { role: "SUPER_ADMIN", password: hashedPassword },
    create: {
      name: "Super Admin",
      email: "superadmin@raf-sp.gov.pk",
      password: hashedPassword,
      role: "SUPER_ADMIN",
    },
  });

  console.log("Super Admin created:");
  console.log(`  Email: superadmin@raf-sp.gov.pk`);
  console.log(`  Role: ${user.role}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
