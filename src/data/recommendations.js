export const recommendations = {
  estrategia: {
    low: [
      { title: "Definición del Plan Digital", effort: "Bajo", impact: "Alto", desc: "Elaborar una hoja de ruta simple con objetivos digitales a corto plazo alineados con el negocio." },
      { title: "Comité de Tecnología Quincenal", effort: "Bajo", impact: "Medio", desc: "Reunir al equipo directivo regularmente para revisar iniciativas de transformación." }
    ],
    medium: [
      { title: "Presupuesto Dedicado a Innovación", effort: "Medio", impact: "Alto", desc: "Asignar un porcentaje fijo del presupuesto anual específicamente para proyectos digitales." },
      { title: "Plan de Capacitación Continua", effort: "Medio", impact: "Medio", desc: "Estructurar un programa de upskilling en habilidades digitales para todo el personal." }
    ],
    high: [
      { title: "OKRs y Métricas Avanzadas", effort: "Medio", impact: "Alto", desc: "Implementar un sistema avanzado de OKRs para medir el impacto financiero de la digitalización." },
      { title: "Cultura de Innovación Abierta", effort: "Alto", impact: "Alto", desc: "Fomentar la innovación interna mediante hackathons o incubadoras de ideas propias." }
    ]
  },
  producto: {
    low: [
      { title: "Implementar Control de Versiones", effort: "Bajo", impact: "Alto", desc: "Asegurar que todo el código fuente esté versionado en Git y con repositorios centralizados." },
      { title: "Adopción de SCRUM/Kanban", effort: "Medio", impact: "Alto", desc: "Comenzar a utilizar marcos ágiles para la gestión de proyectos de software." }
    ],
    medium: [
      { title: "Automatización de Pruebas", effort: "Alto", impact: "Alto", desc: "Implementar pruebas unitarias y de integración en las áreas más críticas del software." },
      { title: "CI/CD Básico", effort: "Medio", impact: "Alto", desc: "Configurar pipelines de integración y despliegue continuo para reducir errores manuales." }
    ],
    high: [
      { title: "DevSecOps", effort: "Alto", impact: "Alto", desc: "Integrar pruebas de seguridad automatizadas desde el inicio del ciclo de desarrollo." },
      { title: "Gestión Activa de Deuda Técnica", effort: "Medio", impact: "Medio", desc: "Asignar sistemáticamente un 20% del sprint a refactorización y resolución de deuda técnica." }
    ]
  },
  infraestructura: {
    low: [
      { title: "Migración de Servicios Básicos a la Nube", effort: "Bajo", impact: "Medio", desc: "Trasladar correo, almacenamiento de archivos y herramientas de colaboración a la nube." },
      { title: "Política de Backups", effort: "Medio", impact: "Alto", desc: "Establecer y documentar rutinas automáticas de copia de seguridad de la información crítica." }
    ],
    medium: [
      { title: "Plan de Recuperación ante Desastres", effort: "Medio", impact: "Alto", desc: "Diseñar y probar periódicamente un DRP para garantizar la continuidad del negocio." },
      { title: "Auditoría de Vulnerabilidades", effort: "Medio", impact: "Alto", desc: "Ejecutar escaneos periódicos de red y aplicaciones para identificar fallas de seguridad." }
    ],
    high: [
      { title: "Certificación de Seguridad (ISO/NIST)", effort: "Alto", impact: "Alto", desc: "Avanzar en la obtención de una certificación formal en seguridad de la información." },
      { title: "Arquitectura Cloud Nativa", effort: "Alto", impact: "Alto", desc: "Refactorizar sistemas legacy hacia microservicios y contenedores en la nube." }
    ]
  },
  datos: {
    low: [
      { title: "Inventario de Datos", effort: "Bajo", impact: "Medio", desc: "Identificar y clasificar las fuentes de datos más importantes de la empresa." },
      { title: "Tableros de Mando Básicos", effort: "Medio", impact: "Alto", desc: "Implementar herramientas de visualización (ej. Power BI, Looker) para las métricas clave." }
    ],
    medium: [
      { title: "Limpieza y Calidad de Datos", effort: "Alto", impact: "Alto", desc: "Establecer procesos recurrentes para depurar y estructurar bases de datos existentes." },
      { title: "Gobierno de Datos", effort: "Medio", impact: "Medio", desc: "Definir responsables (Data Owners) y políticas claras de uso de la información." }
    ],
    high: [
      { title: "Modelos Predictivos (IA/ML)", effort: "Alto", impact: "Alto", desc: "Implementar machine learning para optimizar procesos comerciales u operativos." },
      { title: "Cultura Data-Driven Completa", effort: "Alto", impact: "Alto", desc: "Empoderar a todos los niveles de la organización para que tomen decisiones basadas en datos en tiempo real." }
    ]
  },
  ecosistema: {
    low: [
      { title: "Presencia Web Profesional", effort: "Medio", impact: "Alto", desc: "Asegurar que la web corporativa sea moderna, responsiva y esté optimizada para SEO." },
      { title: "Implementación de CRM Básico", effort: "Medio", impact: "Alto", desc: "Centralizar la gestión de clientes y oportunidades comerciales en una única plataforma." }
    ],
    medium: [
      { title: "Automatización de Marketing", effort: "Medio", impact: "Alto", desc: "Desplegar campañas automatizadas de nutrición de leads y fidelización de clientes." },
      { title: "Medición del Costo de Adquisición", effort: "Bajo", impact: "Alto", desc: "Calcular y monitorizar regularmente el CAC y el LTV de los clientes digitales." }
    ],
    high: [
      { title: "Ventas 100% Digitales", effort: "Alto", impact: "Alto", desc: "Habilitar procesos de onboarding, contratación y pago totalmente transaccionales en línea." },
      { title: "Integración de Ecosistemas", effort: "Alto", impact: "Medio", desc: "Conectar sistemas mediante APIs con partners clave para crear nuevos modelos de valor." }
    ]
  }
};
