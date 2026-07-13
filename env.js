/* ===============================================================
   ARCHIVO DE CONFIGURACIÓN — edita solo este archivo para
   actualizar el contenido del sitio, sin tocar HTML ni CSS.
   =============================================================== */
const ENV = {
  NOMBRE: "John Gerson Ati Heras",
  INICIALES: "JA",
  ROL: "Ingeniero de Software · Full Stack Developer",
  CIUDAD: "Guayaquil, Ecuador",
  EMAIL: "atiheras@hotmail.com",
  TELEFONO: "+593 98 998 6721",

  INTRO: "Más de tres años construyendo software de extremo a extremo: del frontend con Angular al backend con NestJS, microservicios,microfrontend, Apache Kafka y automatización de procesos con n8n y agentes de IA.",

  PERFIL: "Ingeniero de Software de 24 años, desarrollador full stack. Inicié mi carrera especializándome en frontend con Angular, construyendo componentes reutilizables y parametrizables para sistemas ERP, y evolucioné hacia el backend con NestJS, arquitectura hexagonal y de microservicios, mensajería con Apache Kafka y automatización inteligente con n8n. Actualmente curso la Maestría en Ingeniería de Software con mención en Sistemas Inteligentes e Intensivos de Datos, con especial interés en la automatización del ciclo de vida del software (CI/CD). Me caracteriza una sólida ética de trabajo, capacidad de adaptación y pasión por resolver problemas complejos.",

  EXPERIENCIA: [
    {
      CARGO: "Desarrollador Full Stack",
      EMPRESA: "Viamatica",
      FECHAS: "NOV 2022 — ACTUALIDAD",
      ACTUAL: true,
      ACTIVIDADES: [
        "Desarrollo de servicios backend desde cero con NestJS bajo arquitectura hexagonal y de microservicios: módulos de notificaciones, integraciones con plataformas externas e interconexión orientada a omnicanalidad.",
        "Diseño y estructuración de la arquitectura de un módulo de inteligencia artificial: repositorios base, tareas programadas (cron) y un API Gateway propio para proteger flujos automatizados de calificación de llamadas y generación de reportes.",
        "Automatización de procesos con n8n y agentes de IA, configuración de alertas y centralización del flujo de los servicios principales.",
        "Configuración de servidores Apache Kafka: consumidores, conexión y suscripción de topics, y manejo de procesos asíncronos (C#, Kafka).",
        "Gestión de publicaciones en ambientes de calidad y apoyo en despliegues a producción.",
        "Desarrollo de componentes frontend reutilizables y parametrizables en Angular para sistemas ERP: personalización de estilos, wizard adaptable a distintos flujos con validación automática y renderizado dinámico en tiempo real integrado con el backend.",
        "Generador de plantillas para automatizar la creación de documentos y reportes; mapas interactivos con Leaflet y modales orientados a eventos.",
        "Gestión de código fuente con GitLab y Bitbucket (ramas y merge requests) y buenas prácticas de calidad alineadas a SonarQube.",
      ],
    },
    {
      CARGO: "Soporte Técnico",
      EMPRESA: "Telenews",
      FECHAS: "NOV 2021 — FEB 2022",
      ACTUAL: false,
      ACTIVIDADES: [
        "Diagnóstico y resolución de problemas técnicos de señales de televisión e internet; configuración de módems, routers y decodificadores; asesoría sobre productos y servicios.",
      ],
    },
    {
      CARGO: "Asistente de Inventario",
      EMPRESA: "Auditor Externo Independiente",
      FECHAS: "MAR 2020 — AGO 2021",
      ACTUAL: false,
      ACTIVIDADES: [
        "Mejora de la eficiencia y precisión de la gestión de inventarios, reduciendo errores y apoyando la toma de decisiones con información actualizada.",
      ],
    },
  ],

  EDUCACION: [
    {
      TITULO: "Maestría en Ingeniería de Software",
      INSTITUCION: "Mención en Sistemas Inteligentes e Intensivos de Datos · UNEMI",
      FECHAS: "EN CURSO",
    },
    {
      TITULO: "Ingeniero en Software — Titulado",
      INSTITUCION: "Universidad de Guayaquil",
      FECHAS: "ABR 2019 — SEP 2024",
    },
  ],

  CURSOS: [
    "n8n + MCP | Automatización y agentes de IA inteligentes | 16 — 23 ENE 2026",
    "Apache Kafka | Domina Apache Kafka y multiplica tus oportunidades laborales | 12 — 19 SEP 2026",
    "NestJS + Microservicios | Aplicaciones escalables y modulares | 18 OCT — 23 NOV 2026",
  ],

  SKILLS: {
    "Lenguajes": "JavaScript, TypeScript, Java, C#, PHP, Python, HTML, CSS",
    "Backend & Arquitectura": "Node.js, NestJS, Apache Kafka, Microservicios, APIs REST, Webhooks, Arquitectura hexagonal, API Gateway",
    "Frontend": "Angular, Bootstrap, Leaflet, Componentes reutilizables",
    "Herramientas & DevOps": "n8n, Agentes de IA, Git, GitHub, GitLab, Bitbucket, SonarQube, Postman, JSON",
  },

  IDIOMAS: [
    "Español | Nativo | 100",
    "Inglés | Nivel medio | 55",
  ],

  PIE: "Referencias laborales disponibles a solicitud",
};
