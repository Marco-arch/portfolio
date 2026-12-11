import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { Github, ArrowUp, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-bold text-base text-slate-100">Marco · Dev Hub</span>
            </div>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              {language === 'pt' 
                ? 'Desenvolvedor focado em utilitários práticos, ecossistema Android e software livre com respeito à privacidade.' 
                : 'Developer focused on practical utilities, Android ecosystem, and open-source software with strict privacy respect.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/YomuDoom"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-white hover:border-slate-700 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-4 text-xs uppercase tracking-wider">
              {language === 'pt' ? 'Navegação' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#home" className="hover:text-sky-400 transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="/#apps" className="hover:text-sky-400 transition-colors">
                  {t.nav.apps}
                </a>
              </li>
              <li>
                <Link to="/yomudoom" className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  <span>YomuDoom</span>
                  <span className="text-[10px] px-1 py-0.2 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">Site</span>
                </Link>
              </li>
              <li>
                <Link to="/projects/universal-remote" className="hover:text-sky-400 transition-colors">
                  Universal Remote
                </Link>
              </li>
              <li>
                <a href="/#about" className="hover:text-sky-400 transition-colors">
                  {t.nav.about}
                </a>
              </li>
            </ul>
          </div>

          {/* Solid Projects */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-4 text-xs uppercase tracking-wider">
              {language === 'pt' ? 'Projetos Sólidos' : 'Solid Projects'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a 
                  href="https://github.com/YomuDoom/YomuDoom" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors flex items-center justify-between"
                >
                  <span>YomuDoom (Android)</span>
                  <span className="text-xs text-emerald-400 font-mono">v0.21.1</span>
                </a>
              </li>
              <li>
                <Link 
                  to="/projects/universal-remote" 
                  className="hover:text-white transition-colors flex items-center justify-between"
                >
                  <span>Controle Fire TV</span>
                  <span className="text-xs text-amber-400 font-mono">PoC</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t.footer.rights}</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-sky-400 transition-colors cursor-pointer"
          >
            <span>{t.footer.top}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
