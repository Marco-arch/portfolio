import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  ArrowLeft, 
  Tv, 
  Wifi, 
  KeyRound, 
  Smartphone, 
  AlertTriangle, 
  Lock
} from 'lucide-react';

export const UniversalRemotePage: React.FC = () => {
  const { language } = useLanguage();
  const isPt = language === 'pt';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500/30 selection:text-teal-200">
      {/* Top Banner Navigation */}
      <div className="bg-slate-900/90 border-b border-slate-800 py-2.5 px-4 text-xs">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            to="/#apps"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-400 transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isPt ? 'Voltar para o Catálogo de Apps' : 'Back to Apps Catalog'}</span>
          </Link>
          <span className="text-amber-400/90 font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
            {isPt ? 'Prova de Conceito (PoC)' : 'Proof of Concept (PoC)'}
          </span>
        </div>
      </div>

      {/* Hero */}
      <header className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-950/20 via-slate-950/0 to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-slate-800 p-3 mx-auto mb-6 shadow-xl shadow-teal-500/10 flex items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}universalremote/icon.svg`}
              alt="Universal Remote icon"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs font-semibold uppercase tracking-wider mb-4">
            <Tv className="w-3.5 h-3.5" />
            <span>{isPt ? 'Controle Fire TV para Android' : 'Fire TV Remote for Android'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            {isPt ? 'Controle Fire TV pelo Wi-Fi sem ADB.' : 'Fire TV Remote over local Wi-Fi without ADB.'}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            {isPt
              ? 'Aplicativo Android em Kotlin e Jetpack Compose que descobre aparelhos Fire TV na rede Wi-Fi, pareia por código PIN via HTTPS local e permite enviar comandos diretamente sem depender de depuração ADB ou contas na nuvem.'
              : 'Android app built with Kotlin and Jetpack Compose that discovers Fire TV devices on local Wi-Fi, pairs via PIN over local HTTPS, and dispatches commands directly without ADB debugging or cloud accounts.'}
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-slate-400">
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">Kotlin 2.2</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">Jetpack Compose</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">Android 8.0+ (Target 36)</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">AES-GCM Keystore</span>
          </div>
        </div>
      </header>

      {/* Architecture & Features Grid */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* PoC Notice Alert */}
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200/90 text-sm flex items-start gap-3.5 leading-relaxed">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold text-amber-300 block mb-1">
              {isPt ? 'Status do Projeto: Prova de Conexão Experimental' : 'Project Status: Experimental Connection PoC'}
            </strong>
            <p>
              {isPt
                ? 'O projeto foi desenvolvido para uso pessoal como prova de conceito. Encontrar o aparelho ou receber HTTP 200 não comprova por si só a execução física de um comando: o funcionamento depende do modelo do Fire TV e da versão de firmware.'
                : 'Developed for personal use as a proof of concept. Discovering a device or receiving HTTP 200 does not by itself guarantee physical execution: compatibility depends on the specific Fire TV hardware and firmware.'}
            </p>
          </div>
        </div>

        {/* Pillars / Key Technical Decisions */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">
            {isPt ? 'Destaques Técnicos & Arquitetura' : 'Technical Highlights & Architecture'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card rounded-2xl p-6 border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
                <Wifi className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">
                {isPt ? 'Descoberta SSDP / DIAL' : 'SSDP / DIAL Discovery'}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {isPt
                  ? 'Localiza aparelhos na sub-rede IPv4 privada enviando requisições M-SEARCH multicast, sem depender de tabelas estáticas de IP.'
                  : 'Locates Fire TV devices on private IPv4 subnets sending M-SEARCH multicast requests, avoiding static IP tables.'}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">
                {isPt ? 'Pareamento por PIN Direto' : 'Direct PIN Pairing'}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {isPt
                  ? 'A TV gera o PIN na tela e o aplicativo envia a autenticação diretamente para a porta HTTPS 8080 do dispositivo.'
                  : 'The TV displays a pairing PIN on screen and the app authenticates directly to the HTTPS 8080 port.'}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">
                {isPt ? 'Keystore & TOFU SSL' : 'Android Keystore & TOFU'}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {isPt
                  ? 'Modelo Trust On First Use (TOFU) com SHA-256 do certificado fixado no pareamento e token cifrado com AES-GCM em hardware.'
                  : 'Trust On First Use (TOFU) pinning SHA-256 cert fingerprint upon pairing, storing encrypted tokens with AES-GCM in hardware.'}
              </p>
            </div>
          </div>
        </section>

        {/* How to test & Validate Section */}
        <section className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
          <div className="flex items-center gap-3">
            <Smartphone className="w-6 h-6 text-teal-400" />
            <h2 className="text-xl font-bold text-white">
              {isPt ? 'Como Instalar e Testar o APK' : 'How to Install and Test the APK'}
            </h2>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">1</span>
              <p>{isPt ? 'Instale o APK de debug em um celular com Android 8.0 ou superior.' : 'Install the debug APK on an Android device running Android 8.0 or newer.'}</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">2</span>
              <p>{isPt ? 'Conecte o celular e o Fire TV na mesma rede Wi-Fi (sem isolamento de clientes/AP).' : 'Connect both phone and Fire TV to the exact same Wi-Fi network (no client isolation).'}</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">3</span>
              <p>{isPt ? 'Abra o app, toque em "Buscar Fire TV" e selecione o aparelho na lista.' : 'Open the app, tap "Search Fire TV" and pick your device.'}</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">4</span>
              <p>{isPt ? 'Digite o PIN exibido na tela da TV e teste os direcionais e botão OK.' : 'Type the PIN shown on the TV screen and test the D-Pad and OK button.'}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>{isPt ? 'APK compilado: app-debug.apk (~12 MB)' : 'Compiled APK: app-debug.apk (~12 MB)'}</span>
            <span className="font-mono text-teal-400">Gradle 9.6.1 · AGP 9.2.1</span>
          </div>
        </section>

        {/* References */}
        <section className="space-y-4 text-xs text-slate-400">
          <h3 className="text-sm font-semibold text-slate-300">
            {isPt ? 'Referências de Engenharia & Protocolo' : 'Engineering & Protocol References'}
          </h3>
          <ul className="space-y-2 list-disc list-inside">
            <li><strong>Netflix DIAL reference:</strong> SSDP/DIAL discovery standard.</li>
            <li><strong>FireTVRest:</strong> Documentação independente de protocolo de pareamento HTTPS na porta 8080.</li>
            <li><strong>Android Local Network Permissions:</strong> Target 36, sem requerer depuração ADB.</li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-10 px-4 text-center text-xs text-slate-500">
        <Link to="/#apps" className="hover:text-teal-400 transition-colors">
          {isPt ? '← Voltar para o Portfólio de Aplicativos' : '← Back to Applications Portfolio'}
        </Link>
      </footer>
    </div>
  );
};
