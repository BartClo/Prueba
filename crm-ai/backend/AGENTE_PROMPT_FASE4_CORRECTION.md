# Prompt para Corrección Total de Errores TypeScript - FASE 4 CRUD

## CONTEXTO ACTUAL

**Proyecto:** Mini CRM Comercial con Asistente IA para APIUX Labs  
**Ubicación:** `C:\Users\Marcelo\Desktop\pruebaapiux\crm-ai\backend`  
**Estado:** FASE 4 - CRUD Completo - Con errores de compilación TypeScript

**Problema:** 157 errores de TypeScript al compilar `npm run build`:
1. Decoradores en DTOs con problemas de `class-validator`
2. Rutas de importación incorrectas en módulos
3. Entity con properties sin inicializar (strict mode)
4. Controller con decoradores en parámetros async generando conflictos
5. Service con type mismatch (string vs enum)

## TAREAS A REALIZAR

### 1. DIAGNOSTICAR
```bash
cd C:\Users\Marcelo\Desktop\pruebaapiux\crm-ai\backend
npm run build 2>&1 | head -50
```

Analizar y listar todos los errores únicos.

### 2. ARREGLAR ARCHIVOS EN ORDEN

**Archivo 1: `src/modules/opportunity/entities/opportunity.entity.ts`**
- Problema: Class implements Opportunity pero strict mode requiere inicialización
- Solución: Usar type alias o interfaces simples
- Resultado: Archivo compilable sin errores

**Archivo 2: `src/modules/opportunity/dto/create-opportunity.dto.ts`**
- Problema: Decoradores de `class-validator` retornan undefined
- Solución: Revisar imports de class-validator, asegurar que están disponibles
- Resultado: DTOs con decoradores válidos

**Archivo 3: `src/modules/opportunity/dto/update-opportunity.dto.ts`**
- Mismo que anterior

**Archivo 4: `src/modules/opportunity/opportunity.module.ts`**
- Problema: Importa `PrismaModule` de ruta incorrecta `../../prisma.module`
- Verificar: ¿Existe `src/prisma.module.ts`? Si no, crear o importar desde ruta correcta
- Resultado: Imports válidos

**Archivo 5: `src/modules/opportunity/opportunity.service.ts`**
- Problema: `findByStage(stage: string)` pero Prisma espera `stage: OpportunityStage`
- Solución: Validar stage como enum antes de usar, o cast a enum
- Resultado: Type-safe stage filtering

**Archivo 6: `src/modules/opportunity/opportunity.controller.ts`**
- Problema: Decoradores en parámetros de async functions causan conflicto
- Solución: Verificar que los decoradores @Body, @Param, @Query están bien posicionados
- Resultado: Controller con métodos compilables

### 3. VERIFICAR DEPENDENCIAS
```bash
npm ls class-validator
npm ls @nestjs/common
```

Si falta algo, ejecutar `npm install` nuevamente.

### 4. COMPILAR Y VALIDAR
```bash
npm run prisma:generate
npm run build
```

Debe compilar SIN errores.

### 5. INICIAR SERVIDOR (OPCIONAL)
```bash
npm run start:dev
```

Verificar que inicia sin errores (aunque BD no esté conectada).

## ARCHIVOS CRÍTICOS QUE NO TOCAR

- `package.json` ✅ Ya está correcto
- `prisma/schema.prisma` ✅ Ya contiene el modelo Opportunity
- `src/app.module.ts` ✅ Ya importa OpportunityModule
- `src/main.ts` ✅ Ya tiene pipes y configuración
- `src/prisma-service.ts` ✅ Correcto
- `.env` ✅ Configurado

## ARCHIVOS NECESARIOS A CREAR/VALIDAR

- [ ] `src/prisma.module.ts` - Verificar que existe y exporta PrismaModule correctamente
- [ ] Carpeta `src/modules/opportunity/` con todos los archivos
- [ ] `prisma/schema.prisma` - Contiene modelo Opportunity y enums

## RESULTADO ESPERADO

✅ Backend compila sin errores  
✅ Todos los endpoints REST generados (CRUD + filtros)  
✅ Validaciones con class-validator activas  
✅ Enums tipados (OpportunityStage, OpportunityPriority)  
✅ Soft delete implementado (isActive)  
✅ DTO conversion working (Decimal → Number)  
✅ Service layer con lógica completa  

## COMANDOS FINALES DE VALIDACIÓN

```bash
# Compilar
npm run build

# (Opcional) Ver estructura
Get-ChildItem -Recurse src/modules/opportunity/

# (Opcional) Contar líneas de código
Get-ChildItem -Recurse src/modules/opportunity/*.ts | Measure-Object -Line
```

## NOTAS TÉCNICAS

- TypeScript strict: true (todos los files deben ser type-safe)
- NestJS 10.3.0
- class-validator 0.14.0
- @prisma/client 5.8.0
- Prisma debe estar disponible en node_modules/.bin/prisma
