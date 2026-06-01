# 🚀 CRM AI — Mini CRM Comercial con Asistente de Inteligencia Artificial

Plataforma CRM integrada con un **Asistente Comercial Autónomo** que utiliza **OpenAI Tool Calling (Function Calling)** para consultar, filtrar y actualizar datos del pipeline de ventas en tiempo real. 

El proyecto implementa una arquitectura modular desacoplada en el backend y componentes independientes de alto rendimiento en el frontend con una estética visual premium y oscura (Glassmorphism).

---

## 🛠️ Stack Tecnológico

### Backend (NestJS + Prisma)
* **Framework:** NestJS (v10) con arquitectura de módulos desacoplados.
* **ORM:** Prisma ORM (v5) para tipado estático y sincronización ágil de base de datos.
* **Base de Datos:** PostgreSQL (v15) con volumen de datos persistente.
* **Seguridad:** Helmet (protección de cabeceras HTTP) y CORS configurado.
* **Validación:** DTOs fuertemente tipados con `class-validator` y `class-transformer`.

### Frontend (Angular Standalone + Vanilla CSS)
* **Framework:** Angular 18 (Arquitectura 100% Standalone, sin módulos de Angular heredados).
* **Manejo de Estados y API:** Peticiones HTTP asíncronas reactivas mediante RxJS.
* **Diseño UI:** Vanilla CSS puro para optimizar rendimiento y peso de paquetes.
* **Tipografías e Iconografía:** Google Fonts (Outfit & Inter) e iconos de FontAwesome.

### Inteligencia Artificial (OpenAI)
* **Motor:** OpenAI Node SDK (GPT-4-turbo).
* **Patrón de Agente:** Tool Calling (Function Calling) estructurado con fallback de fallas y log conversacional guardado en base de datos.

### Contenerización y Despliegue
* **Docker:** Dockerfiles multi-etapa (multi-stage) para compilar y empaquetar código óptimo en producción.
* **Nginx:** Servidor web para servir estáticos en Angular con fallback para redireccionamiento Single Page Application (SPA).
* **Orquestación:** Docker Compose para redes internas y orden secuencial de despliegue mediante healthchecks.

---

## 📐 Arquitectura del Sistema

El sistema implementa un flujo modular de tres capas desacopladas:

```mermaid
graph TD
    User[Navegador de Usuario] -->|Puerto 80| FE[Angular Frontend + Nginx]
    FE -->|API REST - Puerto 3000| BE[NestJS Backend API]
    BE -->|Prisma Client - Puerto 5432| DB[(PostgreSQL Database)]
    BE -->|System Prompts & History| AI[OpenAI API Engine]
    AI -->|Tool Calls / Function Invocation| BE
```

### Flujo de Ejecución del Agente Conversacional (Tool Calling)
Cuando un usuario le pregunta al asistente conversacional: *"¿Cuál es el valor del pipeline?"*, el sistema procesa la consulta según el siguiente diagrama de secuencia:

```mermaid
sequenceDiagram
    autonumber
    participant UI as Chat UI (Angular)
    participant API as NestJS Backend (AiService)
    participant OpenAI as OpenAI Engine (GPT)
    participant Exec as ToolExecutor (NestJS)
    participant DB as Base de Datos (Prisma)

    UI->>API: POST /ai/chat { message: "Dime el valor del pipeline" }
    API->>OpenAI: Envía mensaje + System Prompts + Especificaciones de Tools
    Note over OpenAI: El modelo decide que necesita<br/>datos de base de datos e invoca<br/>get_pipeline_value()
    OpenAI-->>API: Retorna instrucción de Tool Call (get_pipeline_value)
    API->>Exec: Enruta la función solicitada por el modelo
    Exec->>DB: Consulta valor a través de OpportunityService
    DB-->>Exec: Retorna { totalValue: 45000 }
    Exec-->>API: Serializa resultado a JSON string
    API->>OpenAI: Reenvía el resultado del Tool Call al modelo
    Note over OpenAI: El modelo sintetiza la respuesta<br/>para el usuario usando los datos
    OpenAI-->>API: Retorna texto de respuesta final
    API->>DB: Guarda interacción en tabla AiLog
    API-->>UI: Retorna respuesta final + lista de tools usadas
    UI-->>User: Renderiza respuesta + badge de herramientas utilizadas
```

---

## ⚡ Guía de Despliegue Rápido (Producción con Docker)

### Requisitos Previos
* **Docker** instalado en la máquina (v20+ recomendado).
* **Docker Compose** (instalado por defecto con Docker Desktop).
* **OpenAI API Key** válida configurada en tu facturación.

### Instrucciones de Inicio

1. **Clonar el proyecto** y ubicarse en el directorio raíz `crm-ai`.
2. **Crear el archivo de configuración de entorno:**
   Copia el archivo `.env.example` y renómbralo a `.env`:
   ```bash
   cp .env.example .env
   ```
3. **Configurar tu API Key de OpenAI:**
   Abre el archivo `.env` recién creado y reemplaza el valor de `OPENAI_API_KEY`:
   ```env
   OPENAI_API_KEY=tu-api-key-de-openai-aqui
   ```
4. **Levantar los servicios contenerizados:**
   Ejecuta el comando de Docker Compose para descargar, compilar y levantar los contenedores en segundo plano:
   ```bash
   docker compose up --build -d
   ```
5. **Servicios Disponibles:**
   Una vez que termine el proceso de construcción, abre las siguientes URLs en tu navegador:
   * **Frontend (CRM Web UI):** [http://localhost](http://localhost) (Puerto 80).
   * **Backend API (REST):** [http://localhost:3000](http://localhost:3000).
   * **Base de Datos (PostgreSQL):** Disponible localmente en `localhost:5432` con las credenciales indicadas en el archivo `.env`.

---

## 💻 Guía de Despliegue para Desarrollo (Ejecución Local)

Si deseas levantar el entorno de desarrollo local paso a paso sin usar Docker Compose para depurar el código:

### 1. Base de Datos (PostgreSQL)
Asegúrate de tener un servidor PostgreSQL local corriendo en el puerto `5432` con un usuario, contraseña y base de datos creados que coincidan con la URL de conexión en tu `.env`.

### 2. Backend NestJS
1. Ingresa al directorio del backend:
   ```bash
   cd backend
   ```
2. Instala las dependencias de Node:
   ```bash
   npm install
   ```
3. Crea un archivo `.env` local en la carpeta `backend/` con tus credenciales.
4. Genera el cliente de Prisma ORM:
   ```bash
   npx prisma generate
   ```
5. Sincroniza la estructura de base de datos con el esquema de Prisma:
   ```bash
   npx prisma db push
   ```
6. (Opcional) Ejecuta el seed para poblar la base de datos con datos simulados de demostración:
   ```bash
   npm run prisma:seed
   ```
7. Inicia el servidor de desarrollo en modo watch:
   ```bash
   npm run start:dev
   ```
   *La API correrá en `http://localhost:3000`.*

### 3. Frontend Angular
1. Ingresa al directorio del frontend:
   ```bash
   cd ../frontend
   ```
2. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo local de Angular:
   ```bash
   npm start
   ```
   *La UI del CRM correrá en `http://localhost:4200`.*

---

## 🎨 Decisiones de Diseño y Arquitectura

* **Uso de CSS Nativo y Vanilla CSS (Sin TailwindCSS):** Se optó por construir los estilos a mano mediante CSS personalizado. Esto evita la acumulación de dependencias redundantes, reduce el tamaño de los bundles de distribución y proporciona un control completo de efectos visuales como el desenfoque traslúcido (Glassmorphism) y las sombras y brillos neon de gama alta.
* **Arquitectura Angular Standalone:** Mantiene el codebase moderno alineado a las últimas versiones de Angular, facilitando el tree-shaking, acortando los tiempos de compilación de desarrollo y producción y eliminando la necesidad de declarar módulos redundantes.
* **Esquema de Base de Datos Dinámico (db push):** Dado que se trata de un prototipo ágil en fases avanzadas, se utilizó `prisma db push` para sincronizar el modelo sin la necesidad de crear migraciones incrementales pesadas, simplificando la inicialización del contenedor de PostgreSQL.
* **Resguardo conversacional en Base de Datos (AiLog):** Cada llamada efectuada al asistente de IA queda registrada en una tabla relacional histórica con metadatos como el modelo exacto de GPT que contestó, la latencia de respuesta en milisegundos y los tokens consumidos, lo que permite evaluar el rendimiento y facturación del servicio cognitivo en producción.

---

## 📈 Mejoras y Roadmap Futuro

1. **Autenticación y Autorización (JWT / OAuth2):** Añadir módulos de seguridad con roles de usuario (ej: comercial, supervisor, administrador) en el backend y guards de rutas en el frontend.
2. **Visualizaciones de Datos Dinámicas (D3.js / Chart.js):** Integrar una librería especializada en visualizaciones interactivas de datos financieros para reemplazar los gráficos nativos de CSS.
3. **WebSockets para Tiempo Real:** Implementar actualizaciones automáticas (push) cuando múltiples usuarios editen oportunidades en el CRM de forma concurrente, y canalizar el texto del asistente conversacional por flujo de texto continuo (streaming).
4. **Pruebas Automatizadas Unitarias y de Integración:** Añadir pruebas automatizadas mediante Jest (backend) y Karma/Cypress (frontend) para blindar el flujo comercial y CRUD.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - APIUX Labs 2026.
