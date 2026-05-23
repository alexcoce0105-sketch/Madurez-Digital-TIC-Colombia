export const dimensions = [
  {
    id: 'estrategia',
    title: 'Estrategia y Liderazgo Digital',
    description: 'Evalúa si la empresa tiene visión, presupuesto y cultura orientada a la transformación digital.',
    questions: [
      { id: 'q1_1', text: '¿Cuenta la empresa con un plan de transformación digital estructurado y documentado?' },
      { id: 'q1_2', text: '¿El equipo directivo lidera, apoya y hace seguimiento activo a las iniciativas digitales?' },
      { id: 'q1_3', text: '¿Existe un presupuesto anual asignado específicamente a innovación tecnológica y digitalización?' },
      { id: 'q1_4', text: '¿Se ofrecen programas formativos continuos en habilidades digitales y tecnológicas al personal?' },
      { id: 'q1_5', text: '¿Se definen y analizan KPIs específicos para medir el impacto de las iniciativas digitales?' },
    ]
  },
  {
    id: 'producto',
    title: 'Madurez de Producto y Desarrollo de Software',
    description: 'Evalúa la calidad del ciclo de vida del software, metodologías ágiles, deuda técnica y prácticas DevOps.',
    questions: [
      { id: 'q2_1', text: '¿Se aplican metodologías ágiles (Scrum, Kanban) de manera sistemática en la gestión de proyectos?' },
      { id: 'q2_2', text: '¿Están automatizados los procesos de integración y despliegue continuo de software (CI/CD)?' },
      { id: 'q2_3', text: '¿Cuál es el nivel de cobertura de pruebas unitarias, de integración o funcionales automatizadas?' },
      { id: 'q2_4', text: '¿Se monitorea, documenta y gestiona activamente la deuda técnica del código?' },
      { id: 'q2_5', text: '¿Se utiliza control de versiones (Git) y se mantiene la documentación técnica actualizada?' },
    ]
  },
  {
    id: 'infraestructura',
    title: 'Infraestructura, Nube y Seguridad',
    description: 'Evalúa la adopción de servicios en la nube, resiliencia, seguridad de la información y cumplimiento normativo.',
    questions: [
      { id: 'q3_1', text: '¿Qué nivel de adopción de infraestructura y servicios cloud tiene la empresa?' },
      { id: 'q3_2', text: '¿Se cuenta con políticas de backup automatizadas y un plan probado de recuperación ante desastres?' },
      { id: 'q3_3', text: '¿Se implementan controles formales de seguridad (como ISO 27001, NIST, buenas prácticas de la industria)?' },
      { id: 'q3_4', text: '¿Se realizan auditorías, análisis de vulnerabilidades o pruebas de penetración periódicas?' },
      { id: 'q3_5', text: '¿Se cumple estrictamente con la política de protección de datos personales (Ley 1581 de 2012 / Habeas Data)?' },
    ]
  },
  {
    id: 'datos',
    title: 'Datos, Analítica e Inteligencia Artificial',
    description: 'Evalúa el nivel de madurez en el uso de datos como activo estratégico y adopción de IA.',
    questions: [
      { id: 'q4_1', text: '¿Existe un modelo estructurado para la gobernanza, propiedad y calidad de los datos corporativos?' },
      { id: 'q4_2', text: '¿Se utilizan tableros de BI o analítica avanzada para visualizar y reportar métricas del negocio?' },
      { id: 'q4_3', text: '¿Se han integrado herramientas o modelos de IA/ML en los procesos internos o productos en producción?' },
      { id: 'q4_4', text: '¿Existen procesos definidos de limpieza, integración y validación de bases de datos?' },
      { id: 'q4_5', text: '¿En qué medida las decisiones estratégicas y comerciales se respaldan en el análisis de datos?' },
    ]
  },
  {
    id: 'ecosistema',
    title: 'Ecosistema, Clientes y Ventas Digitales',
    description: 'Evalúa la digitalización del relacionamiento con clientes, canales de venta y posicionamiento digital.',
    questions: [
      { id: 'q5_1', text: '¿Qué nivel de presencia activa tiene la empresa en canales web, redes profesionales o marketplaces?' },
      { id: 'q5_2', text: '¿Se utiliza un sistema CRM estructurado para gestionar el ciclo de vida del cliente y oportunidades de venta?' },
      { id: 'q5_3', text: '¿Se implementan herramientas de automatización de marketing y nutrición de prospectos?' },
      { id: 'q5_4', text: '¿Se realiza seguimiento continuo del embudo y costo de adquisición de clientes en canales digitales?' },
      { id: 'q5_5', text: '¿Qué capacidad tiene la empresa para vender, facturar o prestar sus servicios TIC 100% de forma digital?' },
    ]
  }
];

export const likertScale = [
  { value: 1, label: 'No iniciado / No existe' },
  { value: 2, label: 'Inicial / Ad hoc' },
  { value: 3, label: 'En desarrollo / Parcial' },
  { value: 4, label: 'Definido / Implementado' },
  { value: 5, label: 'Optimizado / Best practice' }
];

export const subSectors = [
  'Desarrollo de software',
  'Infraestructura y cloud',
  'Ciberseguridad',
  'Data & Analytics',
  'Consultoría TIC',
  'Otro'
];

export const companySizes = [
  'Microempresa (<10 empleados)',
  'Pequeña (10-50 empleados)',
  'Mediana (50-200 empleados)',
  'Grande (>200 empleados)'
];
