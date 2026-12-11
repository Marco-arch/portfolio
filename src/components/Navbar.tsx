import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { Menu, X, Globe, Github } from 'lucide-react';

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
    { label: t.about, to: '/#about', isInternalAnchor: true },
    { label: t.contact, to: '/#contact', isInternalAnchor: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="font-semibold text-base tracking-tight text-zinc-100 group-hover:text-white transition-colors">
              Marco Almeida
            </span>
            <span className="hidden sm:inline text-xs font-mono text-zinc-500">
              / dev
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium" aria-label="Primary">
            {navLinks.map((link) =>
              link.isInternalAnchor && isHomePage ? (
                <a
                  key={link.to}
                  href={link.to.replace('/', '')}
                  className="px-3 py-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-3 py-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
              title="Mudar idioma / Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-zinc-400" />
              <span>{language.toUpperCase()}</span>
            </button>

            <a
              href="https://github.com/Marco-arch"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
              title="GitHub @Marco-arch"
              aria-label="GitHub @Marco-arch"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-zinc-900 border border-zinc-800 text-zinc-200"
            >
              {language.toUpperCase()}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden py-3 border-t border-zinc-800/80 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={link.to.replace('/', '')}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-zinc-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/Marco-arch"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-zinc-900"
            >
              <Github className="w-4 h-4" />
              <span>GitHub @Marco-arch</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
