import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  ArrowLeft, 
  Download, 
  Github, 
  ExternalLink, 
  Check, 
  Copy, 
  ShieldCheck, 
  BookOpen, 
  Search, 
  Repeat, 
  Heart, 
  Layers,
  Sparkles
} from 'lucide-react';

const DOWNLOAD_URL = 'https://github.com/YomuDoom/YomuDoom/releases/latest';
const REPOSITORY_URL = 'https://github.com/YomuDoom/YomuDoom';
const ISSUES_URL = 'https://github.com/YomuDoom/YomuDoom/issues';
const MIHON_URL = 'https://mihon.app/';
const STRIPE_URL = 'https://donate.stripe.com/9B6eVc41KdyJ3Qg4yN0Fi00';
const PIX_KEY = '46da2cde-87ae-4a33-bc58-be969767dfa9';

export const YomuDoomPage: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const isPt = language === 'pt';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-rose-500/30 selection:text-rose-200">
      {/* Top Banner: Navigation back to Developer Hub */}
      <div className="bg-slate-900/90 border-b border-slate-800 py-2.5 px-4 text-xs">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            to="/#apps"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-400 transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isPt ? 'Voltar para o Portfólio de Apps do Marco' : "Back to Marco's Portfolio"}</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-slate-500 hidden sm:inline">
              {isPt ? 'Site Oficial do YomuDoom' : 'Official YomuDoom Site'}
            </span>
            <button
              onClick={() => setLanguage(isPt ? 'en' : 'pt')}
              className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:text-white border border-slate-700 font-mono"
            >
              {isPt ? 'English' : 'Português'}
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-950/20 via-slate-950/0 to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold uppercase tracking-wider mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isPt ? 'YomuDoom para Android' : 'YomuDoom for Android'}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            {isPt ? 'Um leitor feito para o meu jeito de ler.' : 'A reader shaped around the way I read.'}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            {isPt
              ? 'O YomuDoom começou como uma modificação do Mihon para incluir algumas coisas que eu sentia falta no uso diário: procurar uma obra, descobrir outra parecida e voltar para onde eu tinha parado.'
              : 'YomuDoom started as a Mihon modification to fill a few gaps noticed in everyday use: finding a work, discovering something similar, and getting back to where I stopped.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-500 transition-all shadow-lg shadow-rose-600/30 text-sm"
            >
              <Download className="w-4 h-4" />
              <span>{isPt ? 'Baixar o YomuDoom' : 'Download YomuDoom'}</span>
            </a>

            <a
              href={REPOSITORY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-medium hover:text-white hover:border-slate-700 transition-all text-sm"
            >
              <Github className="w-4 h-4" />
              <span>{isPt ? 'Ver projeto no GitHub' : 'View on GitHub'}</span>
            </a>
          </div>

          <p className="text-xs text-slate-500 font-mono">
            v0.21.1 · {isPt ? 'Android 8 ou mais recente · versão oficial no GitHub' : 'Android 8 or newer · official release on GitHub'}
          </p>

          <div className="mt-8 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 max-w-xl mx-auto text-xs text-slate-400">
            {isPt
              ? 'O aplicativo começa vazio. Ele não hospeda nem distribui obras, e a versão oficial não tem anúncios.'
              : 'The app starts empty. It does not host or distribute works, and the official version has no ads.'}
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        {/* Origin Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {isPt ? 'Por que eu fiz esta versão' : 'Why I made this version'}
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              {isPt
                ? 'Eu mantive a base do Mihon e mexi principalmente no caminho entre abrir o aplicativo e começar a ler. A ideia não é substituir o projeto original, mas deixar algumas tarefas mais diretas para quem prefere usar o leitor desse jeito.'
                : "I kept Mihon's foundation and focused on the path between opening the app and getting back to reading. The goal is not to replace the original project, but to make a few everyday tasks more direct."}
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border-slate-800 space-y-4">
            <div className="flex items-center gap-3 text-rose-400 font-semibold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>{isPt ? 'O que eu mudei' : 'What I changed'}</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isPt
                ? 'A principal mudança está na busca consolidada: os resultados das configurações que você usa ficam juntos e podem ser ordenados pela opção com mais capítulos disponíveis. Também acrescentei recomendações, obras parecidas e autoscroll, mantendo o restante familiar para quem já conhece o Mihon.'
                : 'The main change is consolidated search: results from installed sources appear together and can be sorted by the option with the most chapters available. I also added recommendations, similar works, and auto-scroll.'}
            </p>
          </div>
        </section>

        {/* Feature 1: Busca Consolidada */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-mono font-bold text-rose-400 tracking-wider">
              {isPt ? 'Busca Aprimorada' : 'Enhanced Search'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {isPt ? 'Busca consolidada, na prática' : 'Consolidated search, in practice'}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
              {isPt
                ? 'Ao procurar uma obra, o YomuDoom reúne as opções encontradas nas configurações que você usa. A lista mostra quantos capítulos cada uma tem e deixa a opção com mais capítulos em destaque, para você decidir com menos tentativa e erro.'
                : 'When searching for a work, YomuDoom brings together options across your configurations. The list shows how many chapters each has and puts the most complete first.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6 overflow-hidden flex justify-center">
            <img
              src={`${import.meta.env.BASE_URL}yomudoom/search-consolidated.png`}
              alt="Busca consolidada do YomuDoom"
              className="rounded-xl max-h-[500px] object-contain shadow-2xl border border-slate-800"
            />
          </div>
        </section>

        {/* Feature 2: Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-6 border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-4">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">
                {isPt ? 'Recomendações' : 'Recommendations'}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {isPt
                  ? 'A biblioteca e o histórico ajudam a encontrar novas obras com base no que você já acompanha.'
                  : 'Your library and history help you discover new works based on what you already follow.'}
              </p>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}yomudoom/${isPt ? 'recommendations-pt.png' : 'recommendations-en.png'}`}
              alt="Recomendações"
              className="rounded-lg border border-slate-800/80 max-h-48 object-cover w-full"
            />
          </div>

          <div className="glass-card rounded-2xl p-6 border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">
                {isPt ? 'Obras parecidas' : 'Similar works'}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {isPt
                  ? 'Na página de uma obra, você pode encontrar outras opções semelhantes entre as configurações que usa.'
                  : 'On a work’s page, you can find other similar options across the configurations you use.'}
              </p>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}yomudoom/${isPt ? 'similar-pt.png' : 'similar-en.png'}`}
              alt="Obras parecidas"
              className="rounded-lg border border-slate-800/80 max-h-48 object-cover w-full"
            />
          </div>

          <div className="glass-card rounded-2xl p-6 border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-4">
                <Repeat className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">
                {isPt ? 'Voltar para a leitura' : 'Resume reading'}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {isPt
                  ? 'A retomada reúne o último capítulo acessado e leva você de volta ao ponto em que parou sem alterar sua ordenação.'
                  : 'Contextual resumption brings the last accessed chapter front and center without altering chosen sort.'}
              </p>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}yomudoom/${isPt ? 'resume-pt.png' : 'resume-en.png'}`}
              alt="Retomada"
              className="rounded-lg border border-slate-800/80 max-h-48 object-cover w-full"
            />
          </div>
        </section>

        {/* Autoscroll & Upstream Sections */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-white">
              {isPt ? 'Também tem autoscroll' : 'Adjustable auto-scroll'}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isPt
                ? 'No modo Webtoon, a página pode avançar sozinha na velocidade que você escolher. Um simples toque interrompe o movimento.'
                : 'In Webtoon mode, pages can scroll continuously at your preferred speed. A single tap pauses or resumes.'}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-white">
              {isPt ? 'O que continua igual ao Mihon' : 'What remains from Mihon'}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isPt
                ? 'Downloads, histórico, backup e leitor básico de páginas já faziam parte do Mihon. Eles continuam no YomuDoom de forma estável.'
                : 'Downloads, history, backup, and the core page reader remain untouched from Mihon, providing a solid rock-stable foundation.'}
            </p>
          </div>
        </section>

        {/* Upstream Attribution Notice */}
        <section className="p-6 sm:p-8 rounded-2xl border border-rose-500/20 bg-rose-950/10 space-y-4">
          <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
            <ShieldCheck className="w-5 h-5" />
            <span>{isPt ? 'Um fork transparente, com atribuição clara' : 'A transparent fork with clear attribution'}</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            {isPt
              ? 'O YomuDoom é baseado no Mihon e preserva integralmente a licença Apache 2.0, os direitos autorais e as atribuições do projeto original. As modificações e melhorias desta versão são públicas e abertas no GitHub.'
              : 'YomuDoom is based on Mihon and strictly preserves the Apache 2.0 license, copyright notices, and upstream credits. All modifications are transparent on GitHub.'}
          </p>
          <a
            href={MIHON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 font-medium"
          >
            <span>{isPt ? 'Conhecer o projeto Mihon oficial' : 'Visit the official Mihon project'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        {/* Support Section */}
        <section className="text-center max-w-xl mx-auto space-y-6 pt-6">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/20">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">
            {isPt ? 'Apoio é voluntário e opcional' : 'Support is voluntary & optional'}
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            {isPt
              ? 'Se o YomuDoom é útil para o seu dia a dia, você pode apoiar o desenvolvimento. O apoio não libera recursos extras nem benefícios.'
              : 'If YomuDoom brings value to your reading routine, you can support its maintenance. Support does not gate any extra features.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={STRIPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold hover:border-slate-700 hover:text-white transition-colors"
            >
              {isPt ? 'Apoiar pelo Stripe' : 'Support via Stripe'}
            </a>

            <button
              onClick={handleCopyPix}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold hover:border-slate-700 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-rose-400" />}
              <span>{copied ? (isPt ? 'Chave Pix copiada!' : 'Pix key copied!') : (isPt ? 'Copiar Chave Pix' : 'Copy Pix Key')}</span>
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-12 px-4 text-center text-xs text-slate-500">
        <p className="mb-2">
          {isPt ? 'Mantido por Marco · Software livre baseado no Mihon.' : 'Maintained by Marco · Free & Open Source based on Mihon.'}
        </p>
        <div className="flex items-center justify-center gap-4 text-slate-400">
          <a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose-400">GitHub</a>
          <span>·</span>
          <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose-400">{isPt ? 'Relatar Problema' : 'Report Issue'}</a>
          <span>·</span>
          <Link to="/#apps" className="hover:text-rose-400">{isPt ? 'Mais Apps' : 'More Apps'}</Link>
        </div>
      </footer>
    </div>
  );
};
