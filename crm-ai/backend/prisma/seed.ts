import { PrismaClient, OpportunityStage, OpportunityPriority } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const opportunities = [
    {
      companyName: 'Acme Corp',
      contactName: 'Juan García',
      contactEmail: 'juan@acme.com',
      opportunityName: 'Implementación CRM',
      description: 'Cliente interesado en solución CRM empresarial',
      estimatedValue: 50000,
      currency: 'USD',
      stage: OpportunityStage.NEGOCIACION,
      priority: OpportunityPriority.CRITICA,
      probability: 85,
      owner: 'Carlos López',
      lastInteractionSummary: 'Cliente pidió propuesta actualizada con descuentos',
    },
    {
      companyName: 'TechStart Inc',
      contactName: 'María Rodríguez',
      contactEmail: 'maria@techstart.com',
      opportunityName: 'Integración API',
      description: 'Startup necesita integración de APIs',
      estimatedValue: 15000,
      currency: 'USD',
      stage: OpportunityStage.PROPUESTA_ENVIADA,
      priority: OpportunityPriority.ALTA,
      probability: 65,
      owner: 'Ana Martínez',
      lastInteractionSummary: 'Enviada propuesta, esperando feedback',
    },
    {
      companyName: 'Global Industries',
      contactName: 'Roberto Sánchez',
      contactEmail: 'roberto@global.com',
      opportunityName: 'Consultoría Digital',
      description: 'Proyecto de transformación digital',
      estimatedValue: 120000,
      currency: 'USD',
      stage: OpportunityStage.DIAGNOSTICO,
      priority: OpportunityPriority.CRITICA,
      probability: 40,
      owner: 'Carlos López',
      lastInteractionSummary: 'Reunion inicial completada, presentar diagnóstico la próxima semana',
    },
    {
      companyName: 'LocalBiz Ltd',
      contactName: 'Sofia Pérez',
      contactEmail: 'sofia@localbiz.com',
      opportunityName: 'E-commerce Platform',
      description: 'Plataforma de comercio electrónico',
      estimatedValue: 35000,
      currency: 'USD',
      stage: OpportunityStage.CONTACTADO,
      priority: OpportunityPriority.MEDIA,
      probability: 30,
      owner: 'Ana Martínez',
    },
    {
      companyName: 'Enterprise Solutions',
      contactName: 'David Torres',
      contactEmail: 'david@enterprise.com',
      opportunityName: 'Migración a Cloud',
      description: 'Migración de infraestructura a cloud',
      estimatedValue: 200000,
      currency: 'USD',
      stage: OpportunityStage.LEAD_NUEVO,
      priority: OpportunityPriority.ALTA,
      probability: 15,
      owner: 'Carlos López',
    },
  ];

  for (const opp of opportunities) {
    await prisma.opportunity.create({
      data: opp,
    });
  }

  console.log('✅ Database seeded with 5 opportunities');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
