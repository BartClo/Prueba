#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Crear estructura
const basePath = path.join(__dirname, 'crm-ai');
const structure = {
  'docker-compose.yml': `version: '3.9'
services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: crm_user
      POSTGRES_PASSWORD: crm_password
      POSTGRES_DB: crm_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
`,
  '.env.example': `NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USER=crm_user
DB_PASSWORD=crm_password
DB_NAME=crm_db
DATABASE_URL=postgresql://crm_user:crm_password@localhost:5432/crm_db
OPENAI_API_KEY=sk-your-api-key-here
PORT=3000
`,
  '.gitignore': `node_modules/
dist/
.env
.DS_Store
`,
  'backend/package.json': `{
  "name": "crm-ai-backend",
  "version": "1.0.0",
  "description": "CRM AI Backend",
  "license": "MIT",
  "scripts": {
    "start:dev": "echo 'Backend ready'"
  }
}
`,
  'backend/src/main.ts': `console.log('CRM Backend');
`,
  'database/init.sql': `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
`,
  'README.md': `# CRM AI
Mini CRM Comercial con Asistente IA
`
};

// Crear directorio raíz
if (!fs.existsSync(basePath)) {
  fs.mkdirSync(basePath, { recursive: true });
}

// Crear archivos
Object.entries(structure).forEach(([filePath, content]) => {
  const fullPath = path.join(basePath, filePath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content);
  console.log(`✓ ${filePath}`);
});

console.log('\n✅ Proyecto creado en:', basePath);
