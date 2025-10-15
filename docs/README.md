# Documentação do Projeto CRM

## 📋 Visão Geral

Este é um sistema CRM (Customer Relationship Management) desenvolvido com Next.js 15, React 19 e TypeScript. O projeto implementa um sistema completo de gestão de relacionamento com clientes, incluindo dashboard, autenticação, e interface moderna baseada em componentes shadcn/ui.

## 🏗️ Arquitetura do Projeto

### Estrutura de Pastas

```
crm/
├── src/                    # Código fonte principal
│   ├── app/               # App Router do Next.js
│   │   ├── dashboard/     # Página do dashboard
│   │   ├── login/         # Página de login
│   │   ├── layout.tsx     # Layout principal
│   │   ├── page.tsx       # Página inicial
│   │   └── globals.css    # Estilos globais
│   ├── components/        # Componentes React
│   │   ├── ui/           # Componentes de UI reutilizáveis
│   │   ├── app-sidebar.tsx
│   │   ├── login-form.tsx
│   │   └── ...
│   ├── lib/              # Utilitários e configurações
│   │   └── utils.ts
│   └── hooks/            # Custom hooks React
│       └── use-mobile.ts
├── public/               # Arquivos estáticos
├── docs/                # Documentação do projeto
└── configurações/
    ├── package.json
    ├── tsconfig.json
    ├── next.config.ts
    ├── components.json
    └── projeto.md
```

### Tecnologias e Dependências

#### Frontend
- **Next.js 15.5.5** - Framework React com App Router
- **React 19.1.0** - Biblioteca de UI
- **TypeScript 5** - Tipagem estática
- **TailwindCSS 4** - Framework CSS
- **shadcn/ui** - Componentes de UI

#### Componentes UI (Radix UI)
- @radix-ui/react-avatar
- @radix-ui/react-collapsible
- @radix-ui/react-dialog
- @radix-ui/react-dropdown-menu
- @radix-ui/react-label
- @radix-ui/react-separator
- @radix-ui/react-slot
- @radix-ui/react-tooltip

#### Utilitários
- **clsx** - Manipulação de classes CSS
- **tailwind-merge** - Merge de classes Tailwind
- **class-variance-authority** - Variantes de componentes
- **lucide-react** - Ícones

## 🎯 Funcionalidades Implementadas

### 1. Sistema de Autenticação
- Página de login responsiva
- Formulário com validação
- Opções de login social (Google, Apple)

### 2. Dashboard Principal
- Layout com sidebar colapsível
- Cards de métricas (clientes, receita, negócios ativos)
- Visão geral de performance
- Atividades recentes
- Ações rápidas

### 3. Componentes UI
- Sistema de design consistente
- Componentes acessíveis
- Dark mode suportado
- Responsivo para mobile

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- npm, yarn, pnpm ou bun

### Instalação
```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar em produção
npm start
```

### Scripts Disponíveis
- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Executar build de produção
- `npm run lint` - Executar ESLint

## 📁 Estrutura Detalhada

### Páginas (App Router)

#### `/` - Página Inicial
- Página padrão do Next.js
- Links para documentação e deploy

#### `/login` - Autenticação
- Formulário de login
- Login social
- Validação de formulário

#### `/dashboard` - Dashboard CRM
- Métricas de negócio
- Visão geral de performance
- Atividades recentes
- Navegação lateral

### Componentes Principais

#### Componentes de UI (`src/components/ui/`)
- **Button** - Botões com variantes
- **Card** - Containers de conteúdo
- **Input** - Campos de formulário
- **Sidebar** - Navegação lateral
- **Tooltip** - Dicas informativas
- **Avatar** - Avatar de usuário
- **Dropdown** - Menus suspensos

#### Componentes de Aplicação
- **AppSidebar** - Sidebar principal
- **LoginForm** - Formulário de login
- **NavMain** - Navegação principal
- **NavUser** - Perfil do usuário

### Utilitários

#### `src/lib/utils.ts`
- Função `cn()` - Merge de classes Tailwind
- Combina clsx e tailwind-merge

#### `src/hooks/use-mobile.ts`
- Hook para detectar dispositivos móveis

## 🎨 Sistema de Design

### Cores e Tema
- Design system baseado em shadcn/ui
- Suporte a dark/light mode
- Cores definidas em CSS variables
- Tema "New York" do shadcn

### Tipografia
- **Fontes**: Geist Sans e Geist Mono
- Sistema de tracking (letter-spacing)
- Hierarquia visual clara

### Componentes
- Todos os componentes seguem padrões acessíveis
- Variantes consistentes (default, destructive, outline, etc.)
- Tamanhos padronizados (sm, default, lg, icon)

## 🔧 Configurações

### TypeScript (`tsconfig.json`)
- Target: ES2017
- Strict mode habilitado
- Path mapping: `@/*` → `./src/*`
- Preset do Next.js

### Next.js (`next.config.ts`)
- Configuração padrão
- Pronto para customizações

### TailwindCSS
- Configurado via PostCSS
- Variáveis CSS customizadas
- Suporte a animações (tw-animate-css)

### ESLint
- Configuração Next.js
- Regras de linting padrão

## 📈 Próximos Passos (MVP)

Baseado no documento `projeto.md`, o MVP incluirá:

### Fase 1 - Núcleo Essencial
1. **Gestão de Leads** - Kanban visual com 6 colunas
2. **Agente SDR com IA** - Qualificação inteligente de leads
3. **Sistema de Agendamento** - Calendário integrado
4. **Mensageria** - Disparo individual e em massa
5. **Controle de Atendimento** - Sistema de filas
6. **Relatórios** - Dashboard com métricas

### Integrações Planejadas
- WhatsApp Business API
- Google Calendar
- OpenAI API
- Sistema de pagamentos

## 📞 Contato e Suporte

Para dúvidas sobre o projeto, consulte:
- Documentação do Next.js: https://nextjs.org/docs
- Documentação do shadcn/ui: https://ui.shadcn.com
- Issues no repositório do projeto