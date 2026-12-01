import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  CAPABILITIES,
  EXPERIENCE,
  KPI_METRICS,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  TECH_STACK,
  TESTIMONIAL,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { ResilientImage } from './components/ResilientImage';
import { CdcArchitectureDiagram } from './components/CdcArchitectureDiagram';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Arquitectura de sistemas');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactWithProject = (projectTitle: string) => {
    setInquiryType('Arquitectura de sistemas');
    setMessage(
      `Hola Mauricio, me gustaría conversar sobre un desafío técnico similar al proyecto "${projectTitle}".`,
    );
    setIsSubmitted(false);
    setFormError(null);
    const contactEl = document.getElementById('contacto');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Por favor completa tu nombre, correo electrónico y mensaje.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Ingresa una dirección de correo electrónico válida.');
      return;
    }

    setFormError(null);
    setIsSubmitted(true);
  };

  const handleResetForm = () => {
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setFormError(null);
    setIsSubmitted(false);
  };

  const marqueeItems = [
    'sistemas distribuidos',
    'infraestructura cloud',
    'observabilidad y SRE',
    'bases de datos de alto rendimiento',
    'arquitectura orientada a eventos',
  ];

  return (
    <div id="inicio" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#F8FAFC]/92 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element text wordmark */}
          <a
            href="#inicio"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 4 single-line text nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#proyectos"
              className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-400 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Proyectos
            </a>
            <a
              href="#capacidades"
              className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-400 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Capacidades
            </a>
            <a
              href="#trayectoria"
              className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-400 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Trayectoria
            </a>
            <a
              href="#contacto"
              className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-400 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Contacto
            </a>
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu trigger on < md) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contacto"
              className="hidden md:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Agendar consulta
            </a>
            <button
              type="button"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              aria-expanded={isMobileNavOpen}
              aria-label={isMobileNavOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-200/60 transition-colors"
            >
              {isMobileNavOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {isMobileNavOpen && (
          <nav
            aria-label="Navegación móvil"
            className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-1"
          >
            {[
              { href: '#proyectos', label: 'Proyectos' },
              { href: '#capacidades', label: 'Capacidades' },
              { href: '#trayectoria', label: 'Trayectoria' },
              { href: '#contacto', label: 'Contacto' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileNavOpen(false)}
                className="block py-3 text-sm font-medium text-slate-700 hover:text-slate-900 border-b border-slate-100 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* Hero Split Section */}
        <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column: Typographic Hierarchy */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-sm font-medium text-slate-600">
                  {PROFILE.role} · {PROFILE.specialty}
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-900 [text-wrap:balance]">
                  Diseño sistemas resilientes que escalan sin fricción.
                </h1>

                <p className="text-base leading-relaxed text-slate-600 max-w-[54ch]">
                  Ayudo a equipos de ingeniería y empresas tecnológicas a diseñar
                  plataformas distribuidas de baja latencia, infraestructura cloud
                  reproducible y arquitecturas de datos preparadas para crecer sin
                  interrupciones.
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-200/90 space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#proyectos"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    Explorar proyectos
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsResumeOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <FileText className="w-4 h-4 text-slate-600" aria-hidden="true" />
                    Ver currículum
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  {PROFILE.location} · {PROFILE.availability}
                </p>
              </div>
            </div>

            {/* Right column: Single large visual container at matching height */}
            <div className="lg:col-span-6">
              <div className="w-full h-full min-h-[320px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  title={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column KPI strip below hero split */}
          <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {KPI_METRICS.map((kpi) => (
              <div key={kpi.label} className="space-y-1.5">
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  {kpi.value}
                </p>
                <p className="text-sm font-semibold text-slate-800">{kpi.label}</p>
                <p className="text-xs leading-relaxed text-slate-500">{kpi.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="border-y border-slate-200 bg-white py-3.5 overflow-hidden select-none"
        >
          <div className="flex w-max animate-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                {marqueeItems.map((phrase) => (
                  <span
                    key={`${dup}-${phrase}`}
                    className="text-xs font-medium tracking-wide text-slate-500 whitespace-nowrap"
                  >
                    {phrase}
                    <span className="ml-8 text-slate-300">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Projects Bento Grid Section */}
        <section
          id="proyectos"
          className="max-w-[1200px] mx-auto px-6 lg:px-8 py-20 lg:py-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-slate-500">
                Casos de estudio seleccionados
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Arquitecturas diseñadas y operadas en producción
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filtrar proyectos por especialidad"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const isFeaturedWide =
                activeCategory === 'Todos' && index === 0 && project.featured;

              return (
                <article
                  key={project.id}
                  className={`group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 transition-colors overflow-hidden flex flex-col ${
                    isFeaturedWide ? 'lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
                  >
                    <div
                      className={`w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 ${
                        isFeaturedWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      {project.diagramType === 'cdc-replication' ? (
                        <CdcArchitectureDiagram />
                      ) : (
                        <ResilientImage
                          src={project.imageUrl}
                          alt={project.imageAlt || project.title}
                          title={project.title}
                          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        {/* Unboxed metadata with typographic separators */}
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="truncate">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums shrink-0">
                            {project.year}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{project.client}</span>
                        </div>

                        <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900 group-hover:text-[#2563EB] transition-colors [text-wrap:balance]">
                          {project.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-slate-600">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 text-xs">
                          {project.metrics.slice(0, 2).map((metric) => (
                            <div key={metric.label}>
                              <span className="font-mono tabular-nums font-semibold text-slate-900">
                                {metric.value}
                              </span>{' '}
                              <span className="text-slate-500">{metric.label}</span>
                            </div>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0">
                          Ver caso
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Capabilities Section (Editorial Numbering + Hairline Dividers) */}
        <section
          id="capacidades"
          className="bg-white border-y border-slate-200 py-20 lg:py-24"
        >
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
            <div className="max-w-2xl space-y-3 mb-14">
              <p className="text-xs font-medium text-slate-500">
                Especialidades de ingeniería
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Cómo abordo problemas complejos de infraestructura y software
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="pt-6 border-t border-slate-200 space-y-3"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono tabular-nums text-sm font-medium text-[#2563EB]">
                      {cap.index}
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {cap.description}
                  </p>
                  <p className="text-xs text-slate-500 pt-1">
                    Entregables habituales: {cap.deliverables}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience, Adjacent Proof & Tech Stack Matrix */}
        <section
          id="trayectoria"
          className="max-w-[1200px] mx-auto px-6 lg:px-8 py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Career Timeline + Adjacent Attributable Testimonial */}
            <div className="lg:col-span-6 space-y-12">
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-500">
                  Experiencia profesional
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  Trayectoria en sistemas críticos
                </h2>
              </div>

              <div className="space-y-8">
                {EXPERIENCE.map((item) => (
                  <div
                    key={`${item.company}-${item.period}`}
                    className="pb-8 border-b border-slate-200 last:border-b-0 last:pb-0 space-y-2"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-slate-900">
                        {item.role}
                      </h3>
                      <span className="font-mono tabular-nums text-xs text-slate-500">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {item.company} · {item.location}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600 pt-1">
                      {item.summary}
                    </p>
                    <p className="text-xs font-medium text-[#2563EB] pt-1">
                      Impacto: {item.impact}
                    </p>
                  </div>
                ))}
              </div>

              {/* Attributable Testimonial adjacent to Experience */}
              <figure className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-4">
                <blockquote className="text-[15px] leading-relaxed text-slate-700">
                  “{TESTIMONIAL.quote}”
                </blockquote>
                <figcaption className="pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">
                    {TESTIMONIAL.author}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>
                    {TESTIMONIAL.role}, {TESTIMONIAL.organization}
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Right: Technical Stack Matrix */}
            <div className="lg:col-span-6 space-y-10">
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-500">
                  Herramientas en producción
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  Stack tecnológico principal
                </h2>
              </div>

              <div className="space-y-8">
                {TECH_STACK.map((group) => (
                  <div key={group.category} className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900 pb-2 border-b border-slate-200">
                      {group.category}
                    </h3>
                    <div className="divide-y divide-slate-200/70">
                      {group.items.map((tech) => (
                        <div
                          key={tech.name}
                          className="py-3 flex items-baseline justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900">
                              {tech.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {tech.context}
                            </p>
                          </div>
                          <span className="font-mono tabular-nums text-xs text-slate-600 shrink-0">
                            {tech.years}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contacto"
          className="bg-white border-t border-slate-200 py-20 lg:py-24"
        >
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">
                    Contacto directo
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                    Conversemos sobre tu próximo sistema
                  </h2>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    Disponible para roles de arquitectura principal, auditorías de
                    rendimiento, migraciones a la nube y liderazgo técnico remoto.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-900 hover:text-[#2563EB] transition-colors truncate"
                    >
                      <Mail className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Correo copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-6 pt-2 text-sm font-medium text-slate-600">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors py-2"
                    >
                      GitHub
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors py-2"
                    >
                      LinkedIn
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Interactive Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                  {isSubmitted ? (
                    <div className="py-8 space-y-4">
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                        <Check className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-slate-900">
                        Mensaje preparado correctamente
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 max-w-lg">
                        Gracias, {senderName}. Tu consulta sobre “{inquiryType}” fue
                        registrada en esta sesión. También puedes escribirme
                        directamente a{' '}
                        <a
                          href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                            `[${inquiryType}] Consulta de ${senderName}`,
                          )}&body=${encodeURIComponent(message)}`}
                          className="font-medium text-[#2563EB] underline underline-offset-4"
                        >
                          {PROFILE.email}
                        </a>{' '}
                        para abrir tu cliente de correo con el borrador listo.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-slate-700"
                          >
                            Nombre completo
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="Tu nombre"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-slate-700"
                          >
                            Correo electrónico
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            placeholder="nombre@empresa.com"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-type"
                          className="block text-xs font-medium text-slate-700"
                        >
                          Tipo de colaboración
                        </label>
                        <select
                          id="contact-type"
                          value={inquiryType}
                          onChange={(e) => setInquiryType(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                        >
                          <option value="Arquitectura de sistemas">
                            Arquitectura de sistemas
                          </option>
                          <option value="Infraestructura Cloud y Kubernetes">
                            Infraestructura Cloud y Kubernetes
                          </option>
                          <option value="Auditoría de rendimiento y SRE">
                            Auditoría de rendimiento y SRE
                          </option>
                          <option value="Posición técnica / Liderazgo">
                            Posición técnica / Liderazgo
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-medium text-slate-700"
                        >
                          Contexto del proyecto o consulta
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Cuéntame brevemente sobre el reto técnico, escala esperada o equipo..."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 resize-y"
                        />
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5"
                        >
                          {formError}
                        </p>
                      )}

                      <div className="flex items-center justify-between gap-4 pt-1">
                        <p className="text-xs text-slate-500">
                          Respuesta habitual en menos de 24 horas hábiles.
                        </p>
                        <button
                          type="submit"
                          className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          Enviar mensaje
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 {PROFILE.name} · Ingeniería de Sistemas</p>
          <div className="flex items-center gap-6">
            <a href="#proyectos" className="hover:text-slate-900 transition-colors">
              Proyectos
            </a>
            <a href="#capacidades" className="hover:text-slate-900 transition-colors">
              Capacidades
            </a>
            <a href="#trayectoria" className="hover:text-slate-900 transition-colors">
              Trayectoria
            </a>
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="hover:text-slate-900 transition-colors"
            >
              Currículum
            </button>
          </div>
        </div>
      </footer>

      {/* Lightbox & Resume Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContactWithProject={handleContactWithProject}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
