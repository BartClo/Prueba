const fs = require('fs');
const path = require('path');

const baseDir = process.cwd();
const projectDir = path.join(baseDir, 'crm-ai');

// Crear directorios
const dirs = [
  'backend/src/config',
  'backend/src/prisma',
  'backend/src/common/filters',
  'backend/src/common/interceptors',
  'backend/src/modules',
  'backend/prisma',
  'database',
  'frontend/src',
  'docs',
];

console.log('📁 Creando estructura de carpetas...');
dirs.forEach(dir => {
  const fullPath = path.join(projectDir, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ ${dir}`);
  }
});

console.log('\n✅ Estructura creada exitosamente');
console.log(`📍 Proyecto en: ${projectDir}`);
