import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { projects, categories } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { 
  Terminal, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Code2, 
  Github, 
  Heart, 
  Copy, 
  Check, 
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PIX_KEY = '46da2cde-87ae-4a33-bc58-be969767dfa9';
const STRIPE_URL = 'https://donate.stripe.com/9B6eVc41KdyJ3Qg4yN0Fi00';

export const HomePage: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [pixCopied, setPixCopied] = useState(false);

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'all') return true;
    return project.category === activeCategory;
  });

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setPixCopied(true);
      setTimeout(() => setPixCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section id="home" className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-slate-900">
          {/* Subtle gradient glow in background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-96 bg-gradient-to-b from-sky-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs sm:text-sm font-semibold mb-8 animate-in fade-in duration-500">
              <Sparkles className="w-4 h-4" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              {language === 'pt' ? (
                <>
                  Aplicativos práticos, <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-teal-300">
                    rápidos e sem firulas.
                  </span>
                </>
              ) : (
                <>
                  Practical, fast, <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-teal-300">
                    no-nonsense applications.
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a
                href="#apps"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-sky-500 text-slate-950 font-bold hover:bg-sky-400 transition-all shadow-lg shadow-sky-500/25 text-sm"
              >
                <span>{t.hero.ctaApps}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-medium hover:text-white hover:border-slate-700 transition-all text-sm"
              >
                <span>{t.hero.ctaAbout}</span>
              </a>
            </div>

            {/* Quick Stats Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-6 border-t border-slate-900/80">
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl font-bold text-white font-mono">2</span>
                <span className="text-xs text-slate-400">{t.hero.stats.projects}</span>
              </div>
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl font-bold text-emerald-400 font-mono">0%</span>
                <span className="text-xs text-slate-400">{t.hero.stats.noAds}</span>
              </div>
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl font-bold text-sky-400 font-mono">100%</span>
                <span className="text-xs text-slate-400">{t.hero.stats.offline}</span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED APP BANNER: YOMUDOOM SPOTLIGHT */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="relative rounded-3xl p-8 sm:p-10 overflow-hidden border border-rose-500/20 bg-gradient-to-br from-rose-950/30 via-slate-900/80 to-slate-950">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-semibold uppercase tracking-wider border border-rose-500/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.yomudoomPromo.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  {t.yomudoomPromo.title}
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {t.yomudoomPromo.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to="/yomudoom"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-600 text-white font-semibold text-sm hover:bg-rose-500 transition-all shadow-lg shadow-rose-600/20"
                  >
                    <span>{t.yomudoomPromo.visitSite}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="https://github.com/YomuDoom/YomuDoom"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 text-sm font-medium hover:text-white hover:border-slate-700 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>{t.yomudoomPromo.githubRelease}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
                  <img
                    src="/yomudoom/search-consolidated.png"
                    alt="YomuDoom Screenshot"
                    className="relative rounded-2xl border border-slate-800 shadow-2xl max-h-72 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* APPS SHOWCASE CATALOG */}
        <section id="apps" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              {t.showcase.title}
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              {t.showcase.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat.label[language]}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Future Apps Invitation Callout */}
          <div className="p-6 rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 text-center max-w-2xl mx-auto">
            <Terminal className="w-8 h-8 text-sky-400 mx-auto mb-2" />
            <h4 className="text-base font-bold text-white mb-1">
              {language === 'pt' ? 'Criando novas soluções constantemente' : 'Constantly crafting new solutions'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              {language === 'pt'
                ? 'Novos aplicativos, utilitários Android e ferramentas Web serão publicados diretamente neste catálogo conforme forem saindo do forno.'
                : 'New apps, Android utilities, and web tools will be published directly into this hub as they are developed.'}
            </p>
          </div>
        </section>

        {/* PHILOSOPHY & ABOUT SECTION */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-900 bg-slate-950/60">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase font-mono font-bold text-sky-400 tracking-wider">
                {t.about.subtitle}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 mb-4">
                {t.about.title}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {t.about.p1}
              </p>
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {t.about.pillars.map((pillar, idx) => {
                const IconComponent = [ShieldCheck, Zap, Code2][idx];
                return (
                  <div key={idx} className="glass-card rounded-2xl p-6 border-slate-800 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg text-white">{pillar.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT & SUPPORT SECTION */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-900">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                {t.contact.title}
              </h2>
              <p className="text-slate-400 text-base max-w-xl mx-auto">
                {t.contact.subtitle}
              </p>
            </div>

            {/* Support / Voluntary Donation Box */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 border-slate-800 max-w-2xl mx-auto space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/20">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {t.contact.support}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  {t.contact.supportDesc}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={STRIPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold hover:border-slate-700 hover:text-white transition-colors"
                >
                  {t.contact.stripe}
                </a>

                <button
                  onClick={handleCopyPix}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold hover:border-slate-700 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {pixCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-rose-400" />}
                  <span>{pixCopied ? t.contact.pixCopied : t.contact.copyPix}</span>
                </button>
              </div>
            </div>

            {/* Links */}
            <div className="pt-4 flex items-center justify-center gap-4">
              <a
                href="https://github.com/YomuDoom"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:text-white hover:border-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub @YomuDoom</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
