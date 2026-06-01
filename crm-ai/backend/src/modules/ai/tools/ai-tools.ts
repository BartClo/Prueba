/**
 * Definición de Tools (Function Calling) para OpenAI
 * Cada tool corresponde a una operación del OpportunityService
 */
import type { ChatCompletionTool } from 'openai/resources/chat/completions';

export const AI_TOOLS: ChatCompletionTool[] = [
  {
    type: 'function',
    function: {
      name: 'get_all_opportunities',
      description:
        'Obtiene la lista de todas las oportunidades comerciales activas del CRM con paginación.',
      parameters: {
        type: 'object',
        properties: {
          skip: {
            type: 'number',
            description: 'Número de registros a saltar (paginación). Default: 0',
          },
          take: {
            type: 'number',
            description: 'Número de registros a obtener. Default: 20',
          },
        },
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_opportunity_by_id',
      description:
        'Obtiene los detalles completos de una oportunidad comercial específica por su ID.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'ID único de la oportunidad (formato cuid)',
          },
        },
        required: ['id'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_critical_opportunities',
      description:
        'Obtiene todas las oportunidades con prioridad CRITICA que requieren atención inmediata.',
      parameters: {
        type: 'object',
        properties: {},
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_pipeline_value',
      description:
        'Obtiene el valor monetario total del pipeline de ventas (suma de todas las oportunidades activas).',
      parameters: {
        type: 'object',
        properties: {},
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_upcoming_followups',
      description:
        'Obtiene las oportunidades que tienen seguimientos programados en los próximos N días.',
      parameters: {
        type: 'object',
        properties: {
          days: {
            type: 'number',
            description:
              'Número de días hacia adelante para buscar seguimientos. Default: 7',
          },
        },
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_opportunities_by_stage',
      description:
        'Filtra oportunidades por etapa del funnel de ventas. Etapas válidas: LEAD_NUEVO, CONTACTADO, DIAGNOSTICO, PROPUESTA_ENVIADA, NEGOCIACION, GANADO, PERDIDO.',
      parameters: {
        type: 'object',
        properties: {
          stage: {
            type: 'string',
            enum: [
              'LEAD_NUEVO',
              'CONTACTADO',
              'DIAGNOSTICO',
              'PROPUESTA_ENVIADA',
              'NEGOCIACION',
              'GANADO',
              'PERDIDO',
            ],
            description: 'Etapa del funnel de ventas',
          },
        },
        required: ['stage'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'update_opportunity',
      description:
        'Actualiza campos de una oportunidad existente. Puede cambiar etapa, prioridad, probabilidad, notas, etc.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'ID único de la oportunidad a actualizar',
          },
          stage: {
            type: 'string',
            enum: [
              'LEAD_NUEVO',
              'CONTACTADO',
              'DIAGNOSTICO',
              'PROPUESTA_ENVIADA',
              'NEGOCIACION',
              'GANADO',
              'PERDIDO',
            ],
            description: 'Nueva etapa del funnel',
          },
          priority: {
            type: 'string',
            enum: ['BAJA', 'MEDIA', 'ALTA', 'CRITICA'],
            description: 'Nueva prioridad',
          },
          probability: {
            type: 'number',
            description: 'Nueva probabilidad de cierre (0-100)',
          },
          lastInteractionSummary: {
            type: 'string',
            description: 'Resumen de la última interacción con el cliente',
          },
          aiRecommendation: {
            type: 'string',
            description: 'Recomendación generada por la IA para esta oportunidad',
          },
        },
        required: ['id'],
      },
    },
  },
];
