import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { CdcArchitectureDiagram } from './CdcArchitectureDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactWithProject: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onContactWithProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
            <span className="truncate">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums shrink-0">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Rol: {project.role}
            </p>
          </div>

          <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            {project.diagramType === 'cdc-replication' ? (
              <CdcArchitectureDiagram />
            ) : (
              <ResilientImage
                src={project.imageUrl}
                alt={project.imageAlt || project.title}
                title={project.title}
              />
            )}
          </div>

          {/* Quantitative metrics row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-slate-200">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-2xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-slate-600">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Desafío técnico
              </h3>
              <p className="text-[15px] leading-relaxed text-slate-600">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Arquitectura implementada
              </h3>
              <p className="text-[15px] leading-relaxed text-slate-600">
                {project.architecture}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-900 mr-2">
                Tecnologías utilizadas:
              </span>
              <span>{project.stack.join(' · ')}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactWithProject(project.title);
              }}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Consultar sobre esta arquitectura
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
