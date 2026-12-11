import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { Menu, X, Globe, Github, Terminal } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const toggleLanguage = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };

  const navLinks = [
    { label: t.home, to: '/#home', isInternalAnchor: true },
    { label: t.apps, to: '/#apps', isInternalAnchor: true },
    { label: t.yomudoom, to: '/yomudoom', isInternalAnchor: false, badge: 'Popular' },
    { label: t.about, to: '/#about', isInternalAnchor: true },
    { label: t.contact, to: '/#contact', isInternalAnchor: true },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-100 group-hover:text-sky-400 transition-colors flex items-center gap-1.5">
                Marco
                <span className="text-xs px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 font-mono font-normal border border-sky-500/20">
                  apps
                </span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            {navLinks.map((link) => (
              link.isInternalAnchor && isHomePage ? (
                <a
                  key={link.to}
                  href={link.to.replace('/', '')}
                  className="px-3.5 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1.5"
                >
                  {link.label}
                  {link.badge && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                      {link.badge}
                    </span>
                  )}
                </a>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-3.5 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1.5"
                >
                  {link.label}
                  {link.badge && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                      {link.badge}
                    </span>
                  )}
                </Link>
              )
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
              title="Mudar idioma / Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>{language === 'pt' ? 'Português' : 'English'}</span>
              <span className="text-[10px] uppercase font-mono text-slate-500 ml-0.5">
                {language === 'pt' ? 'PT' : 'EN'}
              </span>
            </button>

            {/* GitHub Profile */}
            <a
              href="https://github.com/YomuDoom"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg text-xs font-mono font-bold bg-slate-900 border border-slate-800 text-sky-400"
            >
              {language.toUpperCase()}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden glass-panel border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800/80 hover:text-white"
            >
              <div className="flex items-center justify-between">
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300">
                    {link.badge}
                  </span>
                )}
              </div>
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">GitHub</span>
            <a
              href="https://github.com/YomuDoom"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-sky-400 flex items-center gap-1"
            >
              github.com/YomuDoom
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
