#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Crear carpeta prisma
const prismaDir = path.join(__dirname, 'prisma');
if (!fs.existsSync(prismaDir)) {
  fs.mkdirSync(prismaDir, { recursive: true });
  console.log('✓ Carpeta prisma/ creada');
}

// Crear schema.prisma
const schemaPath = path.join(prismaDir, 'schema.prisma');
const schemaContent = `generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model HealthCheck {
  id    String   @id @default(cuid())
  createdAt DateTime @default(now())
}
`;

fs.writeFileSync(schemaPath, schemaContent);
console.log('✓ schema.prisma creado');

// Crear seed.ts
const seedPath = path.join(prismaDir, 'seed.ts');
const seedContent = `import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');
  console.log('✅ Database seeded');
}

main()
  .catch((e) => {
    console.error('❌ Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
`;

fs.writeFileSync(seedPath, seedContent);
console.log('✓ seed.ts creado');

console.log('\n✅ Prisma configurado correctamente');
