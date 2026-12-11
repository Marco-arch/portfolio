import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types/project';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { StatusBadge } from './StatusBadge';
import { ExternalLink, Github, ArrowRight, Download, CheckCircle2 } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { language } = useLanguage();
  const t = translations[language].showcase;

  return (
    <article className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-sky-500/30 transition-all duration-300 group hover:shadow-xl hover:shadow-sky-500/5 relative overflow-hidden">
      {/* Background subtle decoration */}
      <div className="absolute -right-16 -top-16 w-40 h-40 bg-sky-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-sky-500/10 transition-colors" />

      <div>
        {/* Header: Icon, Badges & Name */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 p-2.5 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src={project.icon}
                alt={`${project.name} icon`}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge status={project.status} />
                {project.openSource && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60">
                    {project.license}
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-sky-400 transition-colors">
                {project.name}
              </h3>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-slate-300 text-sm sm:text-base font-medium mb-4 leading-relaxed">
          {project.tagline[language]}
        </p>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {project.description[language]}
        </p>

        {/* Feature list preview (top 3) */}
        <div className="space-y-2 mb-6">
          {project.features[language].slice(0, 3).map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-900/90 text-slate-400 border border-slate-800/80 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        {project.links.internalRoute ? (
          <Link
            to={project.links.internalRoute}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm hover:bg-sky-400 transition-colors shadow-lg shadow-sky-500/20"
          >
            <span>{t.viewDetails}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {project.links.website && (
            <a
              href={project.links.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-medium transition-colors"
              title="Site Oficial Externo"
            >
              <span>{t.officialSite}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {project.links.releases && (
            <a
              href={project.links.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 hover:text-emerald-300 hover:border-slate-700 text-xs font-medium transition-colors"
              title="Releases no GitHub"
            >
              <Download className="w-3.5 h-3.5" />
              <span>APK</span>
            </a>
          )}

          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              title="Repositório no GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
