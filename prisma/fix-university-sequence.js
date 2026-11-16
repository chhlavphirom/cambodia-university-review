
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.$executeRaw`
    SELECT setval(
      pg_get_serial_sequence('"University"', 'id'),
      COALESCE((SELECT MAX(id) FROM "University"), 1),
      true
    )
  `;

  console.log("University ID sequence fixed!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
