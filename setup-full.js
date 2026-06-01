const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\Marcelo\\Desktop\\pruebaapiux\\crm-ai';

// Crear directorios
const dirs = [
  'backend\\src\\config',
  'backend\\src\\prisma',
  'backend\\src\\common\\filters',
  'backend\\src\\common\\interceptors',
  'backend\\src\\modules',
  'backend\\prisma',
  'database',
  'frontend\\src',
  'docs',
];

// Crear dir raíz
try {
  fs.mkdirSync(baseDir, { recursive: true });
  console.log('✓ Carpeta raíz: crm-ai');
} catch (e) {
  console.error('Error al crear carpeta raíz:', e.message);
}

// Crear subdirectorios
dirs.forEach(dir => {
  const fullPath = path.join(baseDir, dir);
  try {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ ${dir}`);
  } catch (e) {
    console.error(`❌ Error en ${dir}:`, e.message);
  }
});

console.log('\n✅ Estructura creada exitosamente');
console.log(`📍 Proyecto en: ${baseDir}`);

// Listar contenido
console.log('\n📂 Contenido:');
const ls = (dir, prefix = '') => {
  try {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        console.log(prefix + '📁 ' + file);
        ls(fullPath, prefix + '  ');
      } else {
        console.log(prefix + '📄 ' + file);
      }
    });
  } catch (e) {
    // ignore
  }
};
ls(baseDir);
