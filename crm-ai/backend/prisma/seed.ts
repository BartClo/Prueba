import { PrismaClient, OpportunityStage, OpportunityPriority } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with exact CRM evaluation seeds...');

  // Limpiar base de datos para evitar duplicados en desarrollo
  await prisma.opportunity.deleteMany();
  await prisma.aiLog.deleteMany();

  const opportunities = [
    {
      companyName: 'Banco Andino',
      contactName: 'Laura Pérez',
      contactEmail: 'laura.perez@bancoandino.com',
      opportunityName: 'Asistente IA para atención interna',
      description: 'Implementación de un asistente de IA para consultas internas sobre políticas, procesos y documentos.',
      estimatedValue: 85000,
      currency: 'USD',
      stage: OpportunityStage.DIAGNOSTICO,
      priority: OpportunityPriority.ALTA,
      probability: 65,
      owner: 'LABS IA',
      nextFollowUpDate: new Date('2026-06-05T00:00:00Z'),
      lastInteractionSummary: 'Cliente solicitó revisar alcance técnico y modelo de seguridad.',
      aiRecommendation: 'Priorizar levantamiento de restricciones de datos y arquitectura cloud/local.'
    },
    {
      companyName: 'Retail Nova',
      contactName: 'Carlos Ríos',
      contactEmail: 'carlos.rios@retailnova.com',
      opportunityName: 'Automatización de seguimiento comercial con IA',
      description: 'Sistema para registrar oportunidades, generar recordatorios y sugerir acciones comerciales.',
      estimatedValue: 42000,
      currency: 'USD',
      stage: OpportunityStage.PROPUESTA_ENVIADA,
      priority: OpportunityPriority.MEDIA,
      probability: 55,
      owner: 'LABS IA',
      nextFollowUpDate: new Date('2026-06-10T00:00:00Z'),
      lastInteractionSummary: 'Se envió propuesta inicial y se espera feedback del área de innovación.',
      aiRecommendation: 'Enviar caso de uso comparable y reforzar beneficios de eficiencia.'
    },
    {
      companyName: 'Minería Horizonte',
      contactName: 'Patricia Gómez',
      contactEmail: 'patricia.gomez@mhorizonte.com',
      opportunityName: 'Modelo predictivo de mantenimiento',
      description: 'Proyecto de IA para predecir fallas de maquinaria crítica utilizando datos históricos.',
      estimatedValue: 120000,
      currency: 'USD',
      stage: OpportunityStage.NEGOCIACION,
      priority: OpportunityPriority.CRITICA,
      probability: 80,
      owner: 'Sebastián Saavedra',
      nextFollowUpDate: new Date('2026-06-02T00:00:00Z'),
      lastInteractionSummary: 'Cliente validó alcance técnico y solicitó propuesta económica final.',
      aiRecommendation: 'Acelerar cierre comercial y preparar plan de implementación inicial.'
    },
    {
      companyName: 'Salud Integral',
      contactName: 'Andrés Molina',
      contactEmail: 'andres.molina@saludintegral.com',
      opportunityName: 'Chatbot clínico interno',
      description: 'Asistente conversacional para soporte interno del personal médico y administrativo.',
      estimatedValue: 65000,
      currency: 'USD',
      stage: OpportunityStage.CONTACTADO,
      priority: OpportunityPriority.ALTA,
      probability: 40,
      owner: 'LABS IA',
      nextFollowUpDate: new Date('2026-06-07T00:00:00Z'),
      lastInteractionSummary: 'Cliente interesado en capacidades de seguridad y compliance.',
      aiRecommendation: 'Enviar arquitectura híbrida y enfoque de protección de datos.'
    },
    {
      companyName: 'Logística Global',
      contactName: 'María Fernández',
      contactEmail: 'maria.fernandez@logisticaglobal.com',
      opportunityName: 'Optimización logística con IA',
      description: 'Sistema de análisis y recomendación de rutas utilizando modelos de optimización.',
      estimatedValue: 98000,
      currency: 'USD',
      stage: OpportunityStage.LEAD_NUEVO,
      priority: OpportunityPriority.MEDIA,
      probability: 25,
      owner: 'Carlos Bermúdez',
      nextFollowUpDate: new Date('2026-06-12T00:00:00Z'),
      lastInteractionSummary: 'Se realizó reunión inicial con el área de operaciones.',
      aiRecommendation: 'Profundizar en requerimientos de integración y fuentes de datos disponibles.'
    }
  ];

  for (const opp of opportunities) {
    await prisma.opportunity.create({
      data: opp,
    });
  }

  console.log('✅ Database seeded with 5 evaluation opportunities');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
