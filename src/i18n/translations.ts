export const translations = {
  pt: {
    nav: {
      home: 'Início',
      apps: 'Projetos',
      about: 'Experiência',
      contact: 'Contato',
    },
    hero: {
      eyebrow: 'Engenheiro de Software · Android & Full-Stack',
      title: 'Marco Almeida',
      headline: 'Construo aplicações Android nativas e sistemas web com foco em arquitetura limpa e desempenho.',
      subtitle: 'Do leitor open-source em Kotlin e Jetpack Compose a ferramentas web em React e TypeScript — projetos reais publicados no GitHub com código estruturado e foco em uso prático.',
      ctaApps: 'Ver Projetos',
      ctaGithub: 'GitHub @Marco-arch',
      stackLabel: 'Stack principal',
    },
    showcase: {
      title: 'Projetos Selecionados',
      subtitle: 'Aplicativos e ferramentas públicas disponíveis no GitHub, com foco em Android nativo e aplicações web modernas.',
      filterAll: 'Todos',
      filterAndroid: 'Android',
      filterWeb: 'Web',
      viewDetails: 'Detalhes técnicos',
      officialSite: 'Site',
      openApp: 'Abrir',
      downloadApk: 'APK',
      viewCode: 'GitHub',
      status: {
        stable: 'Estável',
        experimental: 'Experimental / PoC',
        development: 'Em Desenvolvimento',
      },
      openSource: 'Open Source',
      proprietary: 'Privado',
    },
    about: {
      eyebrow: 'Especialidades',
      title: 'Stack & Engenharia',
      subtitle: 'Principais frentes técnicas que aplico nos meus projetos.',
      pillars: [
        {
          title: 'Android Nativo',
          desc: 'Kotlin, Jetpack Compose, Material 3, Room, Coroutines, WorkManager e integração direta com recursos de hardware e rede local.',
        },
        {
          title: 'Web & Cross-Platform',
          desc: 'React, TypeScript, Next.js, Vite, Tailwind CSS e empacotamento híbrido com Capacitor para compartilhar base de código.',
        },
        {
          title: 'Arquitetura & Dados',
          desc: 'Modelagem local-first, sincronização via APIs REST, parsers, criptografia com Android Keystore e testes automatizados.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos conversar',
      subtitle: 'Acompanhe meus repositórios públicos, abra issues ou entre em contato pelo GitHub.',
      github: 'github.com/Marco-arch',
    },
    footer: {
      rights: 'Marco Almeida · Portfólio de Engenharia de Software.',
      top: 'Topo',
    },
  },
  en: {
    nav: {
      home: 'Home',
      apps: 'Projects',
      about: 'Stack',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Software Engineer · Android & Full-Stack',
      title: 'Marco Almeida',
      headline: 'Building native Android apps and web systems with clean architecture and reliable performance.',
      subtitle: 'From open-source Kotlin & Jetpack Compose readers to React & TypeScript web tools — real projects published on GitHub with structured code.',
      ctaApps: 'View Projects',
      ctaGithub: 'GitHub @Marco-arch',
      stackLabel: 'Core stack',
    },
    showcase: {
      title: 'Selected Projects',
      subtitle: 'Public applications and tools available on GitHub, focused on native Android and modern web engineering.',
      filterAll: 'All',
      filterAndroid: 'Android',
      filterWeb: 'Web',
      viewDetails: 'Technical details',
      officialSite: 'Website',
      openApp: 'Open',
      downloadApk: 'APK',
      viewCode: 'GitHub',
      status: {
        stable: 'Stable',
        experimental: 'Experimental / PoC',
        development: 'In Development',
      },
      openSource: 'Open Source',
      proprietary: 'Private',
    },
    about: {
      eyebrow: 'Capabilities',
      title: 'Stack & Engineering',
      subtitle: 'Core technical areas I focus on across my projects.',
      pillars: [
        {
          title: 'Native Android',
          desc: 'Kotlin, Jetpack Compose, Material 3, Room, Coroutines, WorkManager, and direct local-network/hardware integrations.',
        },
        {
          title: 'Web & Cross-Platform',
          desc: 'React, TypeScript, Next.js, Vite, Tailwind CSS, and Capacitor packaging to share code cleanly across web and mobile.',
        },
        {
          title: 'Architecture & Data',
          desc: 'Local-first persistence, REST API integrations, custom parsers, Android Keystore cryptography, and automated testing.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Get in touch',
      subtitle: 'Explore my public repositories, open issues, or reach out via GitHub.',
      github: 'github.com/Marco-arch',
    },
    footer: {
      rights: 'Marco Almeida · Software Engineering Portfolio.',
      top: 'Top',
    },
  },
} as const;
