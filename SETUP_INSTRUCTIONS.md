# 🚀 CRM AI - Mini CRM Comercial con Asistente IA

## FASE 2: SETUP INICIAL

El proyecto está siendo configurado. **EJECUTE ESTOS COMANDOS EN SU TERMINAL:**

```bash
# 1. Ir a la carpeta del proyecto
cd C:\Users\Marcelo\Desktop\pruebaapiux

# 2. Crear la estructura del proyecto con Node
node init-project.js

# 3. Navegar al directorio creado
cd crm-ai

# 4. Ver la estructura
dir /s

# 5. Instalar dependencias del backend
cd backend
npm install

# 6. Volver a la raíz
cd ..

# 7. Levantar los servicios
docker-compose up --build
```

## Estructura Creada

```
crm-ai/
├── docker-compose.yml      # Orquestación de servicios
├── .env.example             # Variables de entorno
├── .gitignore              # Archivos a ignorar
├── README.md               # Documentación
├── backend/
│   ├── package.json        # Dependencias NestJS
│   ├── src/
│   │   └── main.ts         # Punto de entrada
│   └── Dockerfile          # Imagen del backend
├── database/
│   ├── init.sql            # Script de inicialización
│   └── Dockerfile          # Imagen PostgreSQL
└── docs/                   # Documentación del proyecto
```

## Próximos pasos

1. Ejecutar `node init-project.js` para crear la estructura
2. Ejecutar `npm install` en la carpeta backend
3. Configurar el `.env`
4. Ejecutar `docker-compose up`

## Problemas?

Si obtiene errores, verifique:
- Node.js esté instalado: `node --version`
- Docker esté ejecutándose
- Las rutas sean correctas

¡Continúa cuando termines!
