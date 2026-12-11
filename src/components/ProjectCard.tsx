import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types/project';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { StatusBadge } from './StatusBadge';
import { ExternalLink, Github, ArrowUpRight, Download } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { language } = useLanguage();
  const t = translations[language].showcase;

  return (
    <article className="rounded-2xl bg-zinc-900/50 border border-zinc-800/90 p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-700 hover:bg-zinc-900/80 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 p-2 flex items-center justify-center shrink-0">
              <img
                src={project.icon}
                alt={`${project.name} icon`}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-zinc-100 truncate">
                {project.name}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <StatusBadge status={project.status} />
                <span className="text-xs font-mono text-zinc-500">
                  {project.version}
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-zinc-200 text-sm font-medium mb-2 leading-relaxed">
          {project.tagline[language]}
        </p>

        <p className="text-zinc-400 text-sm leading-relaxed mb-5">
          {project.description[language]}
        </p>

        <ul className="space-y-1.5 mb-6 text-xs text-zinc-400">
          {project.features[language].slice(0, 3).map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-zinc-600 select-none">•</span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-950 text-zinc-400 border border-zinc-800 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>{t.viewCode}</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-500" />
            </a>
          )}

          {project.links.website && (
            <a
              href={project.links.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.officialSite}</span>
            </a>
          )}

          {project.links.releases && (
            <a
              href={project.links.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadApk}</span>
            </a>
          )}
        </div>

        {project.links.internalRoute && (
          <Link
            to={project.links.internalRoute}
            className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
          >
            <span>{t.viewDetails}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </article>
  );
};
