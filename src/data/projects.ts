import { Project } from '../types/project';

const base = import.meta.env.BASE_URL;

export const projects: Project[] = [
  {
    id: 'yomudoom',
    name: 'YomuDoom',
    tagline: {
      pt: 'Leitor de mangás e quadrinhos para Android com busca consolidada inteligente.',
      en: 'Manga and comic reader for Android with smart consolidated search.'
    },
    description: {
      pt: 'Fork do Mihon aprimorado com identidade própria, busca consolidada que prioriza fontes por contagem de capítulos, recomendações baseadas no histórico e biblioteca, e autoscroll no modo Webtoon.',
      en: 'Enhanced Mihon fork with its own identity, consolidated search prioritizing sources with the most chapters, local library-based recommendations, and auto-scroll in Webtoon mode.'
    },
    category: 'android',
    status: 'stable',
    version: 'v0.21.21',
    platform: 'Android 8.0+',
    license: 'Apache 2.0',
    openSource: true,
    isFeatured: true,
    icon: `${base}yomudoom/icon.png`,
    banner: `${base}yomudoom/search-consolidated.png`,
    screenshots: [
      `${base}yomudoom/search-consolidated.png`,
      `${base}yomudoom/library-pt.png`,
      `${base}yomudoom/recommendations-pt.png`,
      `${base}yomudoom/similar-pt.png`
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Room Database', 'Material 3', 'Android SDK'],
    features: {
      pt: [
        'Busca consolidada ordenando fontes pela quantidade real de capítulos disponíveis',
        'Recomendações locais inteligentes baseadas no que você já lê e acompanha',
        'Descoberta de obras semelhantes diretamente na página de detalhes',
        'Autoscroll ajustável para rolagem suave no leitor Webtoon',
        'Retomada contextual do último capítulo sem alterar sua ordenação preferida',
        'Privacidade absoluta: sem anúncios, sem telemetria e sem contas obrigatórias'
      ],
      en: [
        'Consolidated search ranking sources by real available chapter count',
        'Smart local recommendations based on your library and reading habits',
        'Discovery of similar titles directly on each work details page',
        'Adjustable auto-scroll for smooth continuous reading in Webtoon mode',
        'Contextual last-chapter resumption without altering library sorting',
        'Absolute privacy: no ads, no telemetry, and no mandatory accounts'
      ]
    },
    highlights: {
      pt: [
        {
          title: 'Busca Consolidada',
          desc: 'Veja na hora qual fonte possui mais capítulos e a versão mais atualizada, evitando testes manuais.'
        },
        {
          title: 'Leitura Aperfeiçoada',
          desc: 'Autoscroll no modo Webtoon e retomada precisa do ponto exato onde você pausou.'
        },
        {
          title: 'Software Livre & Ético',
          desc: 'Preservação de licença Apache 2.0, atribuição rigorosa ao Mihon e transparência em todas as mudanças.'
        }
      ],
      en: [
        {
          title: 'Consolidated Search',
          desc: 'Instantly view which source has the most chapters and freshest releases without manual trial and error.'
        },
        {
          title: 'Enhanced Reading',
          desc: 'Adjustable auto-scroll in Webtoon mode and accurate resumption right where you left off.'
        },
        {
          title: 'Open Source & Ethical',
          desc: 'Preserves the Apache 2.0 license, full attribution to Mihon, and complete change transparency.'
        }
      ]
    },
    links: {
      internalRoute: '/yomudoom',
      website: 'https://yomudoom.github.io/YomuDoom/',
      github: 'https://github.com/YomuDoom/YomuDoom',
      releases: 'https://github.com/YomuDoom/YomuDoom/releases/latest'
    }
  },
  {
    id: 'universal-remote',
    name: 'Controle Fire TV (Universal Remote)',
    tagline: {
      pt: 'Controle Fire TV pelo Wi-Fi local sem ADB e com pareamento seguro por PIN.',
      en: 'Fire TV remote over local Wi-Fi without ADB and secure PIN pairing.'
    },
    description: {
      pt: 'Aplicativo Android em Kotlin e Jetpack Compose para descobrir aparelhos Fire TV na rede local via SSDP/DIAL e parear diretamente por PIN via HTTPS (porta 8080), dispensando depuração ADB, contas na nuvem ou apps extras na TV.',
      en: 'Android app in Kotlin and Jetpack Compose to discover Fire TV devices over local Wi-Fi via SSDP/DIAL and pair directly with a PIN via local HTTPS (port 8080), with no ADB debugging, cloud accounts, or extra TV apps needed.'
    },
    category: 'android',
    status: 'experimental',
    version: 'v0.1.0-poc',
    platform: 'Android 8.0+ (Target 36)',
    license: 'Open Source / Pessoal',
    openSource: true,
    isFeatured: true,
    icon: `${base}universalremote/icon.svg`,
    technologies: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'SSDP / DIAL', 'HTTPS Local (TLS)', 'Android Keystore (AES-GCM)'],
    features: {
      pt: [
        'Descoberta automática de aparelhos Fire TV na rede local via SSDP e DIAL IPv4',
        'Pareamento interativo por código PIN de 4 dígitos exibido diretamente na TV',
        'Transporte HTTPS local na porta 8080 para envio de comandos de navegação e OK',
        'Sem necessidade de modo desenvolvedor nem depuração ADB ativada no Fire TV',
        'Armazenamento seguro de token e certificado com criptografia AES-GCM no Keystore do celular',
        'Verificação estrita de rede: descritores buscados apenas no IPv4 de origem sem redirecionamento'
      ],
      en: [
        'Automatic Fire TV device discovery on local Wi-Fi via SSDP and DIAL IPv4',
        'Interactive 4-digit PIN pairing displayed directly on the TV screen',
        'Local HTTPS transport on port 8080 for navigation arrows and OK commands',
        'No developer options or ADB debugging needed on the Fire TV device',
        'Secure token and certificate storage encrypted with AES-GCM via Android Keystore',
        'Strict network security: descriptors fetched exclusively from responding private IPv4 without redirects'
      ]
    },
    highlights: {
      pt: [
        {
          title: 'Sem ADB ou Hack',
          desc: 'Utiliza os serviços nativos de comunicação local do próprio Fire TV sem precisar liberar portas de depuração.'
        },
        {
          title: 'Criptografia em Hardware',
          desc: 'Tokens e hashes de certificados são cifrados com chaves do Android Keystore vinculadas ao ID do dispositivo.'
        },
        {
          title: '100% Local e Privado',
          desc: 'Zero envio de dados para servidores externos, sem telemetria, sem anúncios e com funcionamento offline.'
        }
      ],
      en: [
        {
          title: 'No ADB Required',
          desc: 'Leverages Fire TV native local communication services without requiring exposed debug ports.'
        },
        {
          title: 'Hardware Cryptography',
          desc: 'Tokens and certificate hashes encrypted with Android Keystore keys bound to the device identifier.'
        },
        {
          title: '100% Local & Private',
          desc: 'Zero data sent to remote servers, no telemetry, no ads, and fully functional on private local network.'
        }
      ]
    },
    links: {
      internalRoute: '/projects/universal-remote',
      github: 'https://github.com/Marco-arch/UniversalRemote'
    }
  },
  {
    id: 'mtga-tutor',
    name: 'MtgaTutor',
    tagline: {
      pt: 'Hub de decks, coleção e craftabilidade para Magic: The Gathering Arena.',
      en: 'Deck hub, collection tracker, and craftability companion for MTG Arena.'
    },
    description: {
      pt: 'Aplicativo Web e Android (Capacitor) que sincroniza sua coleção real a partir do Player.log do MTGA, calcula craftabilidade em decks do Moxfield e EDHREC, oferece construtor e playtest de decks e inclui enciclopédia interativa da Lore.',
      en: 'Web and Android (Capacitor) app that syncs your real collection from MTGA Player.log, checks craftability against Moxfield and EDHREC decks, provides deck building and playtesting, and includes an interactive Lore encyclopedia.'
    },
    category: 'web',
    status: 'stable',
    version: 'v9.21',
    platform: 'Web & Android (Capacitor 8)',
    license: 'Open Source',
    openSource: true,
    isFeatured: true,
    icon: `${base}mtgatutor/icon.png`,
    technologies: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS 4', 'Capacitor 8', 'Scryfall / Moxfield / EDHREC'],
    features: {
      pt: [
        'Sincronização da coleção, Wildcards, Ouro, Gemas e histórico via Player.log do MTGA',
        'Busca de decks no Moxfield e comandantes no EDHREC com cálculo de craftabilidade',
        'Análise de curva de mana, base de terras, combos (Commander Spellbook) e playtest',
        'Enciclopédia narrativa de Magic (Lore) com linha do tempo, personagens e atlas de planos'
      ],
      en: [
        'Collection, Wildcards, Gold, Gems, and match history sync from MTGA Player.log',
        'Moxfield deck search and EDHREC commander hub with live craftability calculation',
        'Mana curve analysis, land base tuning, combos (Commander Spellbook), and playtesting',
        'Interactive Magic Lore encyclopedia with timeline, character gallery, and planar atlas'
      ]
    },
    highlights: {
      pt: [
        {
          title: 'Craftabilidade Real',
          desc: 'Mostra exatamente quais cartas faltam e quantos coringas você precisa para montar qualquer deck.'
        },
        {
          title: 'Web + Android Nativo',
          desc: 'Mesma experiência fluida no navegador e empacotada em APK via Capacitor 8 com cache offline.'
        }
      ],
      en: [
        {
          title: 'Real Craftability',
          desc: 'Shows exactly which cards are missing and how many wildcards you need for any deck.'
        },
        {
          title: 'Web + Native Android',
          desc: 'Same smooth experience in the browser and packaged as an Android APK via Capacitor 8 with offline cache.'
        }
      ]
    },
    links: {
      github: 'https://github.com/Marco-arch/MtgaTutor'
    }
  },
  {
    id: 'wheres-my-money',
    name: 'WheresMyMoney',
    tagline: {
      pt: 'Controle financeiro pessoal no Android com captura automática de notificações PIX.',
      en: 'Personal Android finance tracker with automatic PIX and bank notification capture.'
    },
    description: {
      pt: 'Aplicativo Android nativo em Kotlin e Jetpack Compose (em fase de desenvolvimento e testes) que unifica Nubank e PicPay em um saldo único, captura lançamentos pelas notificações em tempo real e integra Open Finance (Pluggy) e extratos OFX/CSV.',
      en: 'Native Android app in Kotlin and Jetpack Compose (in development and testing) unifying Nubank and PicPay into a single balance, capturing transactions via real-time notifications, with Open Finance (Pluggy) and OFX/CSV import.'
    },
    category: 'android',
    status: 'development',
    version: 'v0.4.2',
    platform: 'Android 8.0+ (Target 36)',
    license: 'Open Source',
    openSource: true,
    isFeatured: false,
    icon: `${base}wheresmymoney/icon.svg`,
    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room Database', 'WorkManager', 'Open Finance (Pluggy)'],
    features: {
      pt: [
        'Captura automática de gastos e PIX a partir de notificações do Nubank e PicPay',
        'Saldo unificado na tela principal com controle de Guardado e Faturas',
        'Sincronização complementar via Open Finance (Meu Pluggy) sem duplicar lançamentos',
        'Importação manual de extratos OFX/CSV, orçamentos e lembretes em segundo plano'
      ],
      en: [
        'Automatic expense and PIX capture from Nubank and PicPay notifications',
        'Unified balance view with savings and credit card bill tracking',
        'Complementary Open Finance (Pluggy) sync without duplicating entries',
        'Manual OFX/CSV statement import, budgets, and background bill reminders'
      ]
    },
    highlights: {
      pt: [
        {
          title: 'Notificação em Tempo Real',
          desc: 'Registra gastos instantaneamente assim que a notificação bancária chega no aparelho.'
        },
        {
          title: '100% Local e Privado',
          desc: 'Dados persistidos localmente com Room Database e armazenamento seguro no próprio dispositivo.'
        }
      ],
      en: [
        {
          title: 'Real-Time Notification Capture',
          desc: 'Logs expenses immediately as bank notifications arrive on the device.'
        },
        {
          title: '100% Local & Private',
          desc: 'Data persisted locally with Room Database and on-device secure storage.'
        }
      ]
    },
    links: {
      github: 'https://github.com/Marco-arch/WheresMyMoney'
    }
  }
];

export const categories = [
  { id: 'all', label: { pt: 'Todos', en: 'All' } },
  { id: 'android', label: { pt: 'Android', en: 'Android' } },
  { id: 'web', label: { pt: 'Web', en: 'Web' } }
] as const;
