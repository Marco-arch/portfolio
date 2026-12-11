import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { projects } from '../data/projects';
import { Github, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 py-12 text-zinc-400 text-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="font-semibold text-zinc-100">Marco Almeida</span>
            </div>
            <p className="text-zinc-500 text-sm max-w-sm leading-relaxed">
              {language === 'pt'
                ? 'Engenheiro de Software focado em Android nativo (Kotlin / Compose) e aplicações Web (React / TypeScript).'
                : 'Software Engineer focused on native Android (Kotlin / Compose) and Web applications (React / TypeScript).'}
            </p>
            <div className="pt-1">
              <a
                href="https://github.com/Marco-arch"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/Marco-arch</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-zinc-300 mb-3 text-xs uppercase tracking-wider">
              {language === 'pt' ? 'Navegação' : 'Navigation'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/#home" className="text-zinc-500 hover:text-zinc-200 transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="/#apps" className="text-zinc-500 hover:text-zinc-200 transition-colors">
                  {t.nav.apps}
                </a>
              </li>
              <li>
                <a href="/#about" className="text-zinc-500 hover:text-zinc-200 transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-zinc-500 hover:text-zinc-200 transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-zinc-300 mb-3 text-xs uppercase tracking-wider">
              {language === 'pt' ? 'Projetos' : 'Projects'}
            </h4>
            <ul className="space-y-2 text-sm">
              {projects.map((p) => (
                <li key={p.id}>
                  {p.links.internalRoute ? (
                    <Link
                      to={p.links.internalRoute}
                      className="text-zinc-500 hover:text-zinc-200 transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{p.name}</span>
                      <span className="text-xs text-zinc-600 font-mono shrink-0">{p.version}</span>
                    </Link>
                  ) : (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-500 hover:text-zinc-200 transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{p.name}</span>
                      <span className="text-xs text-zinc-600 font-mono shrink-0">{p.version}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>{t.footer.rights}</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
          >
            <span>{t.footer.top}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
