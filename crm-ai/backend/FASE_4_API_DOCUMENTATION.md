# FASE 4: CRUD Completo de Oportunidades

## ✅ Estado Actual

Todos los archivos generados:
```
src/modules/opportunity/
├── opportunity.module.ts       ✅
├── opportunity.service.ts      ✅
├── opportunity.controller.ts   ✅
├── dto/
│   ├── create-opportunity.dto.ts   ✅
│   ├── update-opportunity.dto.ts   ✅
│   └── opportunity.dto.ts          ✅
└── entities/
    └── opportunity.entity.ts       ✅
```

## 🔌 Endpoints Implementados

### 1. Crear Oportunidad
```http
POST /opportunities
Content-Type: application/json

{
  "companyName": "Acme Corp",
  "contactName": "Juan García",
  "contactEmail": "juan@acme.com",
  "opportunityName": "Implementación CRM",
  "description": "Cliente interesado en CRM",
  "estimatedValue": 50000,
  "currency": "USD",
  "stage": "NEGOCIACION",
  "priority": "CRITICA",
  "probability": 85,
  "owner": "Carlos López",
  "nextFollowUpDate": "2026-06-15T10:00:00Z",
  "lastInteractionSummary": "Cliente pidió propuesta actualizada"
}

Response: 201 Created
{
  "id": "clx...",
  "companyName": "Acme Corp",
  ...
  "createdAt": "2026-06-01T17:08:39.000Z",
  "updatedAt": "2026-06-01T17:08:39.000Z"
}
```

### 2. Listar Oportunidades (con paginación)
```http
GET /opportunities?skip=0&take=20

Response: 200 OK
{
  "data": [
    {
      "id": "clx...",
      "companyName": "Acme Corp",
      ...
    }
  ],
  "total": 5
}
```

### 3. Obtener Oportunidad por ID
```http
GET /opportunities/:id

Response: 200 OK
{
  "id": "clx...",
  "companyName": "Acme Corp",
  ...
}
```

### 4. Actualizar Oportunidad
```http
PUT /opportunities/:id
Content-Type: application/json

{
  "probability": 90,
  "stage": "GANADO",
  "lastInteractionSummary": "Cliente aceptó propuesta"
}

Response: 200 OK
{
  "id": "clx...",
  "probability": 90,
  "stage": "GANADO",
  ...
}
```

### 5. Desactivar Oportunidad (Soft Delete)
```http
DELETE /opportunities/:id

Response: 204 No Content
```

### 6. Filtrar por Etapa
```http
GET /opportunities/stage/NEGOCIACION?skip=0&take=20

Response: 200 OK
[
  {
    "id": "clx...",
    "companyName": "Acme Corp",
    "stage": "NEGOCIACION",
    ...
  }
]
```

### 7. Oportunidades Críticas
```http
GET /opportunities/critical?take=20

Response: 200 OK
[
  {
    "id": "clx...",
    "companyName": "Acme Corp",
    "priority": "CRITICA",
    ...
  }
]
```

### 8. Valor Total del Pipeline
```http
GET /opportunities/pipeline-value

Response: 200 OK
{
  "totalValue": 420000
}
```

## 📋 Validaciones Implementadas

### CreateOpportunityDto:
- `companyName`: string, 1-255 caracteres (REQUERIDO)
- `contactName`: string, 1-255 caracteres (REQUERIDO)
- `contactEmail`: email válido (REQUERIDO)
- `opportunityName`: string, 1-255 caracteres (REQUERIDO)
- `description`: string (opcional)
- `estimatedValue`: decimal 12.2 (REQUERIDO)
- `currency`: string 3 caracteres (default: USD)
- `stage`: enum LEAD_NUEVO|CONTACTADO|DIAGNOSTICO|PROPUESTA_ENVIADA|NEGOCIACION|GANADO|PERDIDO (default: LEAD_NUEVO)
- `priority`: enum BAJA|MEDIA|ALTA|CRITICA (default: MEDIA)
- `probability`: entero 0-100 (default: 0)
- `owner`: string (opcional)
- `nextFollowUpDate`: fecha ISO 8601 (opcional)
- `lastInteractionSummary`: string (opcional)

### UpdateOpportunityDto:
- Todos los campos opcionales
- Permite actualizar cualquier combinación de campos

## 🛡️ Manejo de Errores

- **400 Bad Request**: Validación fallida (email inválido, valores fuera de rango, etc.)
- **404 Not Found**: Oportunidad no existe o está inactiva
- **201 Created**: Oportunidad creada exitosamente
- **204 No Content**: Oportunidad desactivada

## 📊 Características

- ✅ Soft delete (isActive = false)
- ✅ Timestamps automáticos (createdAt, updatedAt)
- ✅ Paginación en listados
- ✅ Conversión de Decimal a Number en DTOs
- ✅ Validaciones type-safe con enums
- ✅ Índices en campos frecuentemente consultados

## 🚀 Próximos Pasos (FASE 5)

- Módulo IA con OpenAI Tool Calling
- Service para llamar funciones del CRM
- Controller para chat IA
