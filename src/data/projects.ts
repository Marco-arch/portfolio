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
      pt: 'Companheiro de coleção, Deck Forge, corte com EDHREC e planejador de curingas para MTG Arena.',
      en: 'Collection companion, Deck Forge, EDHREC deck trimmer, and wildcard planner for MTG Arena.'
    },
    description: {
      pt: 'Aplicação Web e Android (Capacitor) em constante evolução para montar decks de Brawl com a sua própria coleção longe do PC (Deck Forge), cortar listas comparando com a média do comandante no EDHREC, planejar curingas por retorno e explorar decks do Moxfield com cálculo real de cartas faltantes.',
      en: 'Actively evolving Web and Android (Capacitor) companion to brew Brawl decks from your own collection away from your PC (Deck Forge), trim lists against each commander’s EDHREC average, prioritize wildcard crafts by return, and browse Moxfield decks with exact missing-card counts.'
    },
    category: 'web',
    status: 'stable',
    version: 'v9.44',
    platform: 'Web & Android (Capacitor 8)',
    license: 'MIT',
    openSource: true,
    isFeatured: true,
    icon: `${base}mtgatutor/icon.png`,
    technologies: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS 4', 'Capacitor 8', 'Scryfall / Moxfield / EDHREC'],
    features: {
      pt: [
        'Deck Forge com filtros por tags de mecânica do Scryfall, metas competitivas e sugestões da sua coleção',
        'Análise e Corte de Deck (Deck Trim) comparando sua lista com a média do comandante no EDHREC',
        'Planejador de Curingas (ROI), Explorar Moxfield com faltantes, Fichário, Painel da Conta, Guias e Lore'
      ],
      en: [
        'Deck Forge with Scryfall mechanic tag filters, competitive role targets, and collection suggestions',
        'Deck Analysis and Deck Trimmer comparing your list against the commander’s EDHREC average',
        'Wildcard Planner (ROI), Moxfield Explorer with missing cards, Binder view, Account Dashboard, Guides, and Lore'
      ]
    },
    highlights: {
      pt: [
        {
          title: 'Deckbuilding com a Sua Coleção',
          desc: 'Filtre por mecânica e monte listas de 100 cartas com o que você já possui, mesmo longe do PC.'
        },
        {
          title: 'Web + APK Android',
          desc: 'Acesse direto no navegador via GitHub Pages ou instale o APK assinado empacotado com Capacitor 8.'
        }
      ],
      en: [
        {
          title: 'Collection-First Brewing',
          desc: 'Filter by mechanic tags and brew 100-card lists from cards you already own, even away from your PC.'
        },
        {
          title: 'Web + Android APK',
          desc: 'Use it directly in the browser via GitHub Pages or install the signed Capacitor 8 Android APK.'
        }
      ]
    },
    links: {
      website: 'https://marco-arch.github.io/MtgaTutor/',
      releases: 'https://github.com/Marco-arch/MtgaTutor/releases/latest',
      github: 'https://github.com/Marco-arch/MtgaTutor'
    }
  },
  {
    id: 'repopulse',
    name: 'RepoPulse',
    tagline: {
      pt: 'Painel Android para acompanhar downloads de releases, clones, visitas e estrelas no GitHub.',
      en: 'Android dashboard to track GitHub release downloads, clones, page views, and stars.'
    },
    description: {
      pt: 'Aplicativo Android em React 19, TypeScript e Capacitor 8 com gráficos SVG leves, temas escuro e claro, cache offline, deltas por período e armazenamento seguro de token no Android Keystore.',
      en: 'Android app built with React 19, TypeScript, and Capacitor 8 featuring lightweight SVG charts, dark and light themes, offline caching, period deltas, and Android Keystore token storage.'
    },
    category: 'android',
    status: 'stable',
    version: 'v1.4.0',
    platform: 'Android 7.0+ (Capacitor 8)',
    license: 'Open Source',
    openSource: true,
    isFeatured: true,
    icon: `${base}repopulse/icon.svg`,
    technologies: ['React 19', 'TypeScript', 'Vite 8', 'Capacitor 8', 'SVG Charts', 'Android Keystore'],
    features: {
      pt: [
        'KPIs por período (7d, 14d, 30d, 90d, Tudo) com variação percentual, diferença absoluta e sparklines',
        'Gráfico combinado diário em SVG com tooltip ao toque para clones, visitas e downloads',
        'Estrelas, forks, issues, última release e tabela de downloads por tag em cada repositório',
        'Seleção automática dos repositórios via token do GitHub ou adição manual de owner/repo públicos'
      ],
      en: [
        'Period KPIs (7d, 14d, 30d, 90d, All) with percentage change, absolute delta, and sparklines',
        'Interactive combined daily SVG chart with touch tooltip for clones, page views, and downloads',
        'Stars, forks, open issues, latest release, and per-tag download breakdown for each repository',
        'Automatic repository picker via GitHub token or manual tracking of any public owner/repo'
      ]
    },
    highlights: {
      pt: [
        {
          title: 'Sem Servidor Obrigatório',
          desc: 'Funciona direto contra a API do GitHub com histórico diário salvo localmente e cache offline.'
        },
        {
          title: 'Credenciais no Keystore',
          desc: 'Tokens armazenados com segurança no Android Keystore e interface bilíngue (PT-BR / EN).'
        }
      ],
      en: [
        {
          title: 'No Backend Required',
          desc: 'Runs directly against the GitHub API with locally persisted daily snapshots and offline cache.'
        },
        {
          title: 'Keystore-Backed Security',
          desc: 'Tokens stored in the Android Keystore with bilingual (PT-BR / EN) interface and dark-first design.'
        }
      ]
    },
    links: {
      github: 'https://github.com/Marco-arch/RepoPulse'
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
