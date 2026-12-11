# Marco — Hub de Aplicativos & Portfólio de Software

Site pessoal e vitrine de projetos desenvolvido com **React 19**, **TypeScript**, **Vite** e **Tailwind CSS v4**.

Reúne seus aplicativos sólidos atuais (**YomuDoom** e **Universal Remote / Controle Fire TV**) e oferece uma arquitetura expansível para novos apps conforme você for criando.

---

## 🚀 Como Executar Localmente

Requer **Node.js 22+** instalado.

```bash
# 1. Instalar dependências (caso seja a primeira vez)
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Compilar para produção
npm run build

# 4. Pré-visualizar build de produção
npm run preview
```

---

## 📦 Como Adicionar Novos Aplicativos

Adicionar um novo app ao seu portfólio é simples e direto: basta abrir o arquivo [`src/data/projects.ts`](file:///d:/Antigravity%20IDE/Projetos/portfolio/src/data/projects.ts) e adicionar um novo objeto ao array `projects`:

```typescript
{
  id: 'meu-novo-app',
  name: 'Nome do Aplicativo',
  tagline: {
    pt: 'Uma frase de impacto em português.',
    en: 'A catchy tagline in English.'
  },
  description: {
    pt: 'Descrição detalhada do aplicativo...',
    en: 'Detailed description of the application...'
  },
  category: 'android', // 'android' | 'web' | 'desktop' | 'tool'
  status: 'stable',    // 'stable' | 'experimental' | 'development'
  version: 'v1.0.0',
  platform: 'Android 10+',
  license: 'Apache 2.0', // ou 'Proprietário' / 'MIT'
  openSource: true,
  isFeatured: false,
  icon: '/projetos/meu-app/icon.png',
  technologies: ['Kotlin', 'Compose'],
  features: {
    pt: ['Recurso 1', 'Recurso 2'],
    en: ['Feature 1', 'Feature 2']
  },
  highlights: {
    pt: [{ title: 'Destaque', desc: 'Explicação rápida' }],
    en: [{ title: 'Highlight', desc: 'Brief explanation' }]
  },
  links: {
    github: 'https://github.com/seu-user/repo',
    releases: 'https://github.com/seu-user/repo/releases',
    website: 'https://seusite.com'
  }
}
```

O novo app aparecerá automaticamente:
- Na grade de aplicativos da página inicial
- Nos filtros de categoria (Android, Web, Ferramentas)
- Com todos os links, badges de status e tecnologias

---

## 🌐 Estrutura de Rotas

- `/`: Página principal com apresentação (Hero), vitrine de apps, spotlight do YomuDoom, princípios e doações.
- `/yomudoom`: Landing page oficial completa do YomuDoom (com apresentação das modificações, capturas de tela da busca consolidada, autoscroll, downloads e cópia da chave Pix).
- `/projects/universal-remote`: Página técnica dedicada ao Controle Fire TV (arquitetura SSDP/DIAL, pareamento HTTPS na porta 8080, segurança Keystore AES-GCM e guia de teste de APK).

---

## ☁️ Como Publicar na Web

Como o projeto gera um build estático puro (HTML, CSS e JS), ele pode ser hospedado gratuitamente em qualquer provedor:

### 1. Cloudflare Pages
- Conecte o repositório no Cloudflare Pages.
- Build command: `npm run build`
- Build output directory: `dist`

### 2. Vercel
- Importe o repositório na Vercel.
- Framework Preset: `Vite`
- Output Directory: `dist`

### 3. GitHub Pages
- Basta rodar `npm run build` e enviar a pasta `dist` para a branch `gh-pages` ou configurar uma GitHub Action padrão para upload de artefato Pages.
