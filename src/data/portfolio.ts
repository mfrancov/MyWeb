export type ProjectCategory =
  | 'Todos'
  | 'Sistemas Distribuidos'
  | 'Infraestructura Cloud'
  | 'Datos y Observabilidad';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  client: string;
  role: string;
  summary: string;
  challenge: string;
  architecture: string;
  stack: string[];
  metrics: ProjectMetric[];
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
  diagramType?: 'cdc-replication';
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  impact: string;
}

export interface TechGroup {
  category: string;
  items: {
    name: string;
    context: string;
    years: string;
  }[];
}

export const PROFILE = {
  name: 'Mauricio Franco',
  role: 'Ingeniero de Sistemas',
  specialty: 'Arquitectura Cloud y Sistemas Distribuidos',
  email: 'mauriciofranco@gmail.com',
  location: 'Ciudad de México · Remoto global',
  availability: 'Disponible para arquitectura y liderazgo técnico en 2026',
  githubUrl: 'https://github.com/mauriciofranco',
  linkedinUrl: 'https://linkedin.com/in/mauriciofranco',
  heroImage: '/src/assets/images/hero_systems_engineer_1796130581902.jpg',
  heroImageAlt:
    'Mauricio Franco trabajando frente a un monitor con diagramas de arquitectura de sistemas en un estudio con iluminación natural',
};

export const KPI_METRICS = [
  {
    value: '99.98 %',
    label: 'Disponibilidad en producción',
    detail: 'Promedio ponderado en 6 sistemas críticos (2022–2026)',
  },
  {
    value: '18 ms',
    label: 'Latencia P95 en checkout',
    detail: 'Reducción desde 210 ms tras rediseño asíncrono en Go',
  },
  {
    value: '42 M/día',
    label: 'Eventos procesados',
    detail: 'Flujo continuo sobre Apache Kafka sin pérdida de mensajes',
  },
  {
    value: '8 años',
    label: 'Experiencia en sistemas',
    detail: 'Banca digital, logística de última milla y SaaS B2B',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Sistemas Distribuidos',
  'Infraestructura Cloud',
  'Datos y Observabilidad',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'motor-liquidacion-eventos',
    title: 'Motor de Liquidación y Conciliación por Eventos',
    category: 'Sistemas Distribuidos',
    year: '2025',
    client: 'FinPay Latinoamérica',
    role: 'Arquitecto Principal de Sistemas',
    summary:
      'Plataforma de procesamiento transaccional en tiempo real diseñada para sustituir procesos nocturnos monolíticos por una arquitectura orientada a eventos con garantías de idempotencia.',
    challenge:
      'El sistema heredado tardaba más de 4 horas en conciliar transacciones diarias y sufría bloqueos de base de datos durante picos de quincena superiores a 1,800 operaciones por segundo.',
    architecture:
      'Se diseñó un pipeline desacoplado con productores en Go, particionamiento por identificador de comercio en Apache Kafka, procesamiento con estado en Flink y almacenamiento en PostgreSQL particionado con patrón Outbox transaccional.',
    stack: ['Go', 'Apache Kafka', 'PostgreSQL', 'gRPC', 'Kubernetes'],
    metrics: [
      { label: 'Rendimiento sostenido', value: '4,200 ops/s' },
      { label: 'Latencia P95', value: '18 ms' },
      { label: 'Ventana de conciliación', value: '12 s' },
    ],
    imageUrl: '/src/assets/images/project_distributed_ledger_1796130582518.jpg',
    imageAlt:
      'Visualización isométrica de módulos de streaming de eventos y colas de mensajería distribuida',
    featured: true,
  },
  {
    id: 'malla-multiregion-kubernetes',
    title: 'Malla de Infraestructura Multi-Región en Kubernetes',
    category: 'Infraestructura Cloud',
    year: '2024',
    client: 'LogiTrack Core',
    role: 'Staff Infrastructure Engineer',
    summary:
      'Orquestación automatizada de clústeres activos-activos entre tres zonas geográficas con conmutación por error automática y aprovisionamiento declarativo.',
    challenge:
      'Un incidente regional en el proveedor cloud dejaba fuera de línea los servicios de rastreo vehicular durante 45 minutos, afectando entregas críticas de cadena fría.',
    architecture:
      'Implementación integral con Terraform, EKS multi-región, malla de servicios Cilium con eBPF, replicación síncrona de estado en CockroachDB y balanceo Anycast DNS con pruebas mensuales de caos.',
    stack: ['Terraform', 'Kubernetes', 'Cilium eBPF', 'AWS', 'GitOps'],
    metrics: [
      { label: 'Tiempo de failover (RTO)', value: '< 15 s' },
      { label: 'Ahorro en cómputo', value: '31 %' },
      { label: 'Despliegues semanales', value: '85+' },
    ],
    imageUrl: '/src/assets/images/project_cloud_mesh_1796130583056.jpg',
    imageAlt:
      'Topología isométrica de nodos de servidores en la nube interconectados en tres regiones geográficas',
  },
  {
    id: 'plataforma-telemetria-trazabilidad',
    title: 'Plataforma Unificada de Telemetría y Trazabilidad',
    category: 'Datos y Observabilidad',
    year: '2024',
    client: 'SaludConecta',
    role: 'Arquitecto de Observabilidad',
    summary:
      'Sistema centralizado de métricas, logs estructurados y trazas distribuidas con OpenTelemetry para diagnosticar cuellos de botella en más de 60 microservicios.',
    challenge:
      'Los equipos tardaban en promedio 90 minutos en aislar degradaciones intermitentes debido a logs dispersos y costos crecientes en soluciones SaaS externas.',
    architecture:
      'Colectores OpenTelemetry desplegados como DaemonSets, ingesta hacia ClickHouse para trazas y logs de alta cardinalidad, Prometheus con Thanos para retención histórica y tableros SLO automatizados.',
    stack: ['OpenTelemetry', 'ClickHouse', 'Prometheus', 'Grafana', 'Rust'],
    metrics: [
      { label: 'Reducción de MTTR', value: '68 %' },
      { label: 'Ahorro anual en licencias', value: '$140k USD' },
      { label: 'Ingesta diaria', value: '1.8 TB' },
    ],
    imageUrl: '/src/assets/images/project_telemetry_engine_1796130583759.jpg',
    imageAlt:
      'Monitor oscuro sobre escritorio de piedra mostrando curvas de latencia y métricas de sistema',
  },
  {
    id: 'gateway-edge-baja-latencia',
    title: 'Gateway Edge de Enrutamiento y Seguridad Zero-Trust',
    category: 'Infraestructura Cloud',
    year: '2023',
    client: 'Banca Abierta MX',
    role: 'Ingeniero Senior de Sistemas',
    summary:
      'Puerta de enlace API programable con validación mTLS, limitación de tasa distribuida en Redis y enrutamiento inteligente en el borde.',
    challenge:
      'La validación criptográfica de certificados y tokens JWT consumía excesivo CPU en los microservicios internos y exponía superficies inconsistentes de autenticación.',
    architecture:
      'Proxy personalizado sobre Envoy y filtros WebAssembly en Rust, caché distribuida de revocación de tokens en Redis Cluster y rotación automatizada de certificados con HashiCorp Vault.',
    stack: ['Envoy', 'Rust / Wasm', 'Redis Cluster', 'Vault', 'mTLS'],
    metrics: [
      { label: 'Overhead por petición', value: '1.4 ms' },
      { label: 'Tráfico protegido', value: '180 M req/mes' },
      { label: 'Incidentes de acceso', value: '0' },
    ],
    imageUrl: '/src/assets/images/project_edge_gateway_1796130583627.jpg',
    imageAlt:
      'Renderizado isométrico técnico de un gateway API de borde y núcleo de enrutamiento de fibra óptica',
  },
  {
    id: 'motor-replicacion-cdc',
    title: 'Motor de Replicación CDC sin Pérdida para Analítica',
    category: 'Sistemas Distribuidos',
    year: '2023',
    client: 'MercadoCentral',
    role: 'Líder Técnico de Datos',
    summary:
      'Captura de cambios en tiempo real desde bases transaccionales hacia lago de datos analítico sin impacto en las consultas operativas de producción.',
    challenge:
      'Las extracciones SQL por lotes degradaban el rendimiento de la tienda en línea cada hora y generaban desfases de hasta 3 horas en inventarios.',
    architecture:
      'Lectura directa del Write-Ahead Log de PostgreSQL mediante Debezium, normalización de esquemas con Avro Schema Registry y escritura particionada en Apache Iceberg sobre almacenamiento objeto.',
    stack: ['Debezium', 'PostgreSQL WAL', 'Avro', 'Apache Iceberg', 'Python'],
    metrics: [
      { label: 'Frescura de datos', value: '3.2 s' },
      { label: 'Carga en DB primaria', value: '< 2 %' },
      { label: 'Tablas sincronizadas', value: '140' },
    ],
    diagramType: 'cdc-replication',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Arquitectura de Sistemas Distribuidos',
    description:
      'Diseño de servicios desacoplados, mensajería asíncrona, consenso y patrones de resiliencia (circuit breakers, idempotencia y saga) preparados para fallos parciales.',
    deliverables: 'Documentos RFC, diagramas C4, contratos gRPC/AsyncAPI',
  },
  {
    index: '02.',
    title: 'Infraestructura Cloud e IaC',
    description:
      'Estandarización de entornos en AWS y GCP mediante Terraform, Kubernetes y flujos GitOps reproducibles con políticas de mínimo privilegio y control de costos.',
    deliverables: 'Módulos Terraform, clústeres EKS/GKE, pipelines CI/CD',
  },
  {
    index: '03.',
    title: 'Ingeniería de Datos y Persistencia',
    description:
      'Modelado físico de alto rendimiento en PostgreSQL, particionamiento de tablas masivas, estrategias de caché distribuida y pipelines CDC en tiempo real.',
    deliverables: 'Optimización de índices, replicación WAL, arquitectura Iceberg',
  },
  {
    index: '04.',
    title: 'Observabilidad y Prácticas SRE',
    description:
      'Definición de objetivos de nivel de servicio (SLO), instrumentación con OpenTelemetry, reducción de ruido en alertas y simulacros de recuperación ante desastres.',
    deliverables: 'Tableros SLO, runbooks operativos, pruebas de carga y caos',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 — Actualidad',
    role: 'Arquitecto Principal de Sistemas',
    company: 'FinPay Latinoamérica',
    location: 'Ciudad de México · Híbrido',
    summary:
      'Responsable de la arquitectura técnica transversal para 45 ingenieros en las verticales de pagos instantáneos, prevención de fraude y conciliación bancaria.',
    impact: '99.98 % de disponibilidad anual y reducción de latencia P95 en 91 %.',
  },
  {
    period: '2021 — 2024',
    role: 'Staff Infrastructure & Backend Engineer',
    company: 'LogiTrack Core',
    location: 'Remoto',
    summary:
      'Liderazgo técnico de la plataforma de telemetría GPS e infraestructura multi-región en AWS para flotas comerciales en 6 países.',
    impact: '42 millones de eventos diarios procesados con 31 % menos gasto cloud.',
  },
  {
    period: '2018 — 2021',
    role: 'Ingeniero Senior de Sistemas',
    company: 'Banca Abierta MX',
    location: 'Ciudad de México',
    summary:
      'Desarrollo de servicios financieros core en Go y Java, implementación de pasarelas API con mTLS y automatización de despliegues en contenedores.',
    impact: 'Migración sin tiempo de inactividad de 18 servicios críticos a Kubernetes.',
  },
];

export const TESTIMONIAL = {
  quote:
    'Antes de incorporar a Mauricio sufríamos caídas recurrentes cada quincena y ventanas de conciliación de cuatro horas. Rediseñó nuestro núcleo transaccional hacia una arquitectura de eventos en Go y Kafka; en seis meses pasamos a procesar el triple de volumen con 18 ms de latencia P95 y cero incidentes críticos.',
  author: 'Alejandro Navarro',
  role: 'VP de Ingeniería',
  organization: 'FinPay Latinoamérica',
};

export const TECH_STACK: TechGroup[] = [
  {
    category: 'Lenguajes y Runtimes',
    items: [
      { name: 'Go (Golang)', context: 'Microservicios de alta concurrencia', years: '6 años' },
      { name: 'TypeScript / Node.js', context: 'APIs BFF y herramientas internas', years: '7 años' },
      { name: 'Rust', context: 'Filtros Wasm y agentes de telemetría', years: '3 años' },
      { name: 'Python', context: 'Automatización y pipelines de datos', years: '6 años' },
    ],
  },
  {
    category: 'Cloud y Orquestación',
    items: [
      { name: 'Kubernetes (EKS / GKE)', context: 'Producción multi-región', years: '6 años' },
      { name: 'Terraform y OpenTofu', context: 'Infraestructura como código modular', years: '6 años' },
      { name: 'AWS (EC2, RDS, IAM, VPC)', context: 'Arquitectura certificada', years: '8 años' },
      { name: 'Docker y Linux Kernel', context: 'Tuning de red y contenedores', years: '8 años' },
    ],
  },
  {
    category: 'Datos y Mensajería',
    items: [
      { name: 'PostgreSQL', context: 'Particionamiento, WAL y tuning', years: '8 años' },
      { name: 'Apache Kafka / Redpanda', context: 'Event sourcing y streaming', years: '5 años' },
      { name: 'Redis Cluster', context: 'Caché distribuida y rate limiting', years: '7 años' },
      { name: 'ClickHouse', context: 'Analítica de trazas y eventos', years: '3 años' },
    ],
  },
  {
    category: 'Observabilidad y Seguridad',
    items: [
      { name: 'OpenTelemetry', context: 'Instrumentación estándar', years: '4 años' },
      { name: 'Prometheus y Grafana', context: 'Métricas y alertas SLO', years: '6 años' },
      { name: 'HashiCorp Vault', context: 'Secretos dinámicos y PKI', years: '4 años' },
      { name: 'Envoy / Cilium eBPF', context: 'Seguridad mTLS y red de servicio', years: '3 años' },
    ],
  },
];
