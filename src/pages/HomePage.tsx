import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { projects, categories } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ArrowDownRight, ArrowUpRight, Github, Smartphone, Layers, Database } from 'lucide-react';

const CORE_STACK = [
  'Kotlin',
  'Jetpack Compose',
  'TypeScript',
  'React',
  'Next.js',
  'Vite',
  'Tailwind CSS',
  'Capacitor',
  'Room / SQL',
  'Android SDK',
];

export const HomePage: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'all') return true;
    return project.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section id="home" className="pt-16 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-mono text-emerald-400 mb-4">
                {t.hero.eyebrow}
              </p>

              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-5">
                {t.hero.title}
              </h1>

              <p className="text-lg sm:text-2xl text-zinc-200 font-medium leading-snug mb-5">
                {t.hero.headline}
              </p>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8 max-w-2xl">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-12">
                <a
                  href="#apps"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-semibold text-sm hover:bg-white transition-colors"
                >
                  <span>{t.hero.ctaApps}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/Marco-arch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-medium text-sm hover:border-zinc-700 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>{t.hero.ctaGithub}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </a>
              </div>

              <div className="pt-8 border-t border-zinc-900">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  {t.hero.stackLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-md bg-zinc-900/80 border border-zinc-800 text-zinc-300 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="apps" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                {t.showcase.title}
              </h2>
              <p className="text-zinc-400 text-sm max-w-xl">
                {t.showcase.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  {cat.label[language]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* ENGINEERING & STACK */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900">
          <div className="max-w-5xl mx-auto">
            <div className="mb-10">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                {t.about.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                {t.about.title}
              </h2>
              <p className="text-zinc-400 text-sm">
                {t.about.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.about.pillars.map((pillar, idx) => {
                const IconComponent = [Smartphone, Layers, Database][idx];
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6 space-y-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 flex items-center justify-center">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-base text-zinc-100">
                      {pillar.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                {t.contact.eyebrow}
              </p>
              <h2 className="text-2xl font-bold text-white mb-2">
                {t.contact.title}
              </h2>
              <p className="text-zinc-400 text-sm max-w-lg">
                {t.contact.subtitle}
              </p>
            </div>

            <a
              href="https://github.com/Marco-arch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-sm font-medium hover:border-zinc-700 hover:bg-zinc-800/80 transition-colors shrink-0 self-start sm:self-auto"
            >
              <Github className="w-4 h-4" />
              <span>{t.contact.github}</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-500" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
