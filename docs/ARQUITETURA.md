# Arquitetura do Sistema CRM

## 🏗️ Visão Geral da Arquitetura

O sistema CRM foi projetado seguindo as melhores práticas de desenvolvimento moderno com Next.js 15, utilizando o App Router e componentes React Server Components quando apropriado.

## 📐 Padrões Arquiteturais

### 1. Arquitetura Baseada em Componentes

```
Componentes de UI (Reutilizáveis)
├── Button, Input, Card, etc.
└── Seguem padrões de design system

Componentes de Página
├── Dashboard, Login, etc.
└── Composição de componentes UI

Layouts e Templates
├── RootLayout (global)
└── Templates específicos por página
```

### 2. Estrutura de Pastas (App Router)

```
src/
├── app/                    # App Router (pages)
│   ├── (auth)/           # Grupo de rotas de auth
│   ├── dashboard/        # Páginas protegidas
│   ├── api/              # API routes
│   └── layout.tsx        # Layout raiz
├── components/           # Componentes React
│   ├── ui/              # Componentes base
│   └── features/        # Componentes específicos
├── lib/                 # Utilitários e configurações
├── hooks/               # Custom hooks
└── types/               # Definições TypeScript
```

## 🔧 Stack Tecnológica

### Frontend
- **Next.js 15.5.5** - Framework full-stack
- **React 19.1.0** - Biblioteca de UI
- **TypeScript 5** - Tipagem estática
- **TailwindCSS 4** - Estilização

### UI Components
- **shadcn/ui** - Sistema de design
- **Radix UI** - Componentes primitivos acessíveis
- **Lucide React** - Ícones

### Estado e Gerenciamento
- **React Hooks** - Estado local
- **Context API** - Estado global (planejado)
- **Zustand/Redux** - Para estados complexos (futuro)

### Build e Deploy
- **Vercel** - Plataforma de deploy
- **ESLint** - Linting
- **TypeScript** - Verificação de tipos

## 🎨 Sistema de Design

### Design Tokens
```css
/* Cores principais */
--primary: oklch(0.5854 0.2041 277.1173);
--background: oklch(0.9842 0.0034 247.8575);
--foreground: oklch(0.2795 0.0368 260.0310);

/* Estados */
--destructive: oklch(0.6368 0.2078 25.3313);
--muted: oklch(0.9670 0.0029 264.5419);

/* Espaçamento */
--radius: 0.5rem;
--border: oklch(0.8717 0.0093 258.3382);
```

### Component Patterns

#### 1. Button Component
```tsx
// Variantes suportadas
type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
type ButtonSize = 'sm' | 'default' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';

// Uso
<Button variant="default" size="lg">
  Action
</Button>
```

#### 2. Card Component
```tsx
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição</CardDescription>
  </CardHeader>
  <CardContent>
    Conteúdo
  </CardContent>
</Card>
```

## 🔄 Fluxo de Dados

### 1. Client-Side Data Flow
```
Component → Hook → API → State → UI Update
```

### 2. Server-Side Data Flow (Next.js)
```
Page Component → Server Component → API → HTML
```

### 3. Estado Global (Planejado)
```
Store (Zustand) → Components → Actions → Store Update
```

## 🗂️ Organização de Código

### Convenções de Nomenclatura

#### Arquivos
- **Componentes**: PascalCase (`Button.tsx`, `UserProfile.tsx`)
- **Utilitários**: camelCase (`utils.ts`, `formatDate.ts`)
- **Hooks**: camelCase com prefixo `use` (`useAuth.ts`, `useLocalStorage.ts`)
- **Types**: PascalCase (`User.ts`, `ApiResponse.ts`)

#### Pastas
- **Componentes**: `/components/{categoria}/{nome}`
- **Páginas**: `/app/{rota}/page.tsx`
- **API**: `/app/api/{endpoint}/route.ts`

### Estrutura de Importação
```tsx
// Utilitários internos
import { cn } from "@/lib/utils"

// Componentes UI
import { Button } from "@/components/ui/button"

// Componentes de features
import { LoginForm } from "@/components/login-form"

// Hooks
import { useMobile } from "@/hooks/use-mobile"
```

## 🛡️ Segurança e Performance

### Segurança
- **TypeScript** - Prevenção de tipos
- **ESLint** - Análise estática
- **Next.js Security** - Headers de segurança automáticos
- **Input Validation** - Validação no cliente e servidor

### Performance
- **Next.js Optimization** - Otimizações automáticas
- **Code Splitting** - Divisão automática de código
- **Image Optimization** - Otimização de imagens
- **Font Optimization** - Otimização de fontes

### Acessibilidade
- **Radix UI** - Componentes acessíveis
- **ARIA Labels** - Atributos de acessibilidade
- **Keyboard Navigation** - Navegação por teclado
- **Screen Reader** - Compatibilidade com leitores

## 🔮 Arquitetura Futura (MVP Completo)

### Backend Integration
```
Frontend (Next.js) → API Routes → External APIs → Database
                    ↓
               State Management
                    ↓
               UI Components
```

### Microserviços Planejados
- **Auth Service** - Autenticação e autorização
- **CRM Service** - Gestão de clientes e leads
- **Messaging Service** - Integração com WhatsApp
- **AI Service** - Agente SDR com IA
- **Scheduling Service** - Agendamentos

### Banco de Dados
- **PostgreSQL** - Dados estruturados
- **Redis** - Cache e sessões
- **Supabase** - Backend-as-a-Service (opcional)

### Infraestrutura
- **Vercel** - Frontend deployment
- **Railway/Render** - Backend deployment
- **Cloudflare** - CDN e segurança
- **Monitoring** - Logs e métricas

## 📊 Considerações de Escalabilidade

### Horizontal Scaling
- **Stateless Architecture** - Sem estado no servidor
- **CDN Distribution** - Conteúdo estático via CDN
- **Database Sharding** - Particionamento de dados

### Vertical Scaling
- **Optimized Bundles** - Bundles otimizados
- **Lazy Loading** - Carregamento sob demanda
- **Caching Strategies** - Estratégias de cache

### Performance Monitoring
- **Core Web Vitals** - Métricas de performance
- **Error Tracking** - Rastreamento de erros
- **User Analytics** - Análise de uso

Esta arquitetura foi projetada para ser escalável, mantendo a simplicidade e facilitando a manutenção conforme o projeto cresce.