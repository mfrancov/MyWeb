import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EXPERIENCE, KPI_METRICS, PROFILE, TECH_STACK } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadMarkdown = () => {
    const lines = [
      `# ${PROFILE.name} — ${PROFILE.role}`,
      `${PROFILE.specialty}`,
      `${PROFILE.location} | ${PROFILE.email}`,
      '',
      '## Indicadores clave',
      ...KPI_METRICS.map((m) => `- **${m.value}** — ${m.label} (${m.detail})`),
      '',
      '## Experiencia profesional',
      ...EXPERIENCE.flatMap((exp) => [
        `### ${exp.role} · ${exp.company} (${exp.period})`,
        exp.summary,
        `Impacto: ${exp.impact}`,
        '',
      ]),
      '## Competencias técnicas',
      ...TECH_STACK.flatMap((group) => [
        `### ${group.category}`,
        ...group.items.map((item) => `- ${item.name} (${item.years}): ${item.context}`),
        '',
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Mauricio-Franco-Ingeniero-de-Sistemas.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <span className="text-sm font-semibold text-slate-900">
            Currículum técnico
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Descargar .md
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              Imprimir
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar currículum"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="border-b border-slate-200 pb-6">
            <h2
              id="resume-modal-title"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {PROFILE.role} · {PROFILE.specialty}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {PROFILE.location} · {PROFILE.email}
            </p>
          </div>

          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Trayectoria reciente
            </h3>
            <div className="space-y-5">
              {EXPERIENCE.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="pb-5 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p className="text-sm font-semibold text-slate-900">
                      {exp.role} · {exp.company}
                    </p>
                    <span className="text-xs font-mono tabular-nums text-slate-500">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {exp.summary}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#2563EB]">
                    Resultado: {exp.impact}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Especialización técnica
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TECH_STACK.map((group) => (
                <div key={group.category} className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-500">
                    {group.category}
                  </h4>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-3 text-sm"
                      >
                        <span className="text-slate-800">{item.name}</span>
                        <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                          {item.years}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
