# Guia de Deploy

## 🚀 Visão Geral do Deploy

Este documento fornece instruções completas para fazer deploy do sistema CRM em diferentes ambientes e plataformas.

## 📋 Pré-requisitos

### Requisitos do Sistema
- **Node.js**: 18.17 ou superior
- **npm**, **yarn**, **pnpm** ou **bun**
- **Git** para controle de versão

### Contas Necessárias
- [Vercel](https://vercel.com) (deploy recomendado)
- [GitHub](https://github.com) (repositório)
- [Supabase](https://supabase.com) (banco de dados)
- Outras APIs conforme necessário

## 🛠️ Preparação para Deploy

### 1. Configuração de Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Next.js
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-secret-key-here

# Banco de Dados (Supabase)
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres

# APIs Externas
MEGAAPI_TOKEN=your-megaapi-token
OPENAI_API_KEY=your-openai-key
GOOGLE_CALENDAR_CLIENT_ID=your-client-id
GOOGLE_CALENDAR_CLIENT_SECRET=your-client-secret

# Pagamentos
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 2. Build do Projeto

```bash
# Instalar dependências
npm install

# Build de produção
npm run build

# Testar build localmente
npm start
```

### 3. Verificações Pré-Deploy

```bash
# Verificar TypeScript
npm run type-check

# Executar lint
npm run lint

# Testar build
npm run build && npm start
```

## 🌐 Deploy na Vercel (Recomendado)

### Método 1: Deploy via GitHub

1. **Conectar Repositório**
   - Faça push do código para GitHub
   - Conecte o repositório na Vercel
   - Configure variáveis de ambiente

2. **Configuração Automática**
   - A Vercel detecta automaticamente o Next.js
   - Build e deploy automáticos em cada push

### Método 2: Deploy via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer deploy
vercel

# Deploy em produção
vercel --prod
```

### Configuração Vercel

**Arquivo `vercel.json` (opcional):**
```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install",
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 30
    }
  },
  "env": {
    "NODE_ENV": "production"
  }
}
```

### Variáveis de Ambiente na Vercel

No painel da Vercel, adicione:
- `NEXTAUTH_URL`: URL do seu app
- `NEXTAUTH_SECRET`: Chave secreta
- Outras variáveis do `.env.local`

## 🗄️ Configuração do Banco de Dados

### Opção 1: Supabase (Recomendado)

1. **Criar Projeto**
   - Acesse [Supabase](https://supabase.com)
   - Crie novo projeto
   - Anote URL e chaves da API

2. **Configurar Schema**
```sql
-- Executar no SQL Editor do Supabase
-- Tabelas básicas do CRM
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW()
);
```

3. **Configurar Row Level Security (RLS)**
```sql
-- Habilitar RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso
CREATE POLICY "Users can view own leads" ON leads
  FOR SELECT USING (auth.uid() = user_id);
```

### Opção 2: PostgreSQL Local

Para desenvolvimento local:
```bash
# Usando Docker
docker run --name crm-db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:15

# Ou instalação local
# Siga a documentação do PostgreSQL
```

## 🔐 Configuração de Autenticação

### NextAuth.js

**Configuração básica:**
```typescript
// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  database: process.env.DATABASE_URL,
};

export const { handlers, auth, signIn, signOut } = NextAuth(authOptions);
```

### Configuração OAuth

1. **Google Cloud Console**
   - Criar projeto
   - Configurar OAuth consent screen
   - Criar credentials
   - Adicionar authorized redirect URIs

2. **GitHub OAuth**
   - Settings → Developer settings → OAuth Apps
   - Registrar nova aplicação
   - Configurar callback URL

## 📱 Deploy em Outras Plataformas

### Netlify

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Railway

```json
// railway.json
{
  "build": {
    "builder": "nixpacks"
  },
  "deploy": {
    "startCommand": "npm start",
    "healthcheckPath": "/",
    "healthcheckTimeout": 300
  }
}
```

### AWS Amplify

```yaml
# amplify.yml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

## 🔧 Configurações Avançadas

### Otimizações de Performance

**Next.js Config:**
```typescript
// next.config.ts
const nextConfig = {
  experimental: {
    optimizeCss: true,
  },
  images: {
    domains: ['your-domain.com'],
    formats: ['image/avif', 'image/webp'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};
```

### CDN e Cache

**Configuração de Cache:**
```typescript
// Em API routes
export const runtime = 'edge';
export const maxDuration = 30;

// Headers de cache
const headers = {
  'Cache-Control': 's-maxage=60, stale-while-revalidate',
};
```

### Monitoramento

**Sentry (Error Tracking):**
```bash
npm install @sentry/nextjs
```

```typescript
// sentry.client.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

## 🚨 Troubleshooting

### Problemas Comuns

1. **Build Falha**
   ```bash
   # Limpar cache
   rm -rf .next node_modules
   npm install
   npm run build
   ```

2. **Variáveis de Ambiente**
   - Verificar se todas estão configuradas
   - Reiniciar deploy após adicionar variáveis

3. **Database Connection**
   - Verificar URL de conexão
   - Testar conectividade
   - Verificar SSL se necessário

4. **CORS Issues**
   ```typescript
   // middleware.ts
   export function middleware(request: Request) {
     const response = NextResponse.next();
     response.headers.set('Access-Control-Allow-Origin', '*');
     return response;
   }
   ```

### Logs e Debug

**Vercel Logs:**
```bash
vercel logs
```

**Local Debug:**
```bash
# Modo debug
NODE_OPTIONS='--inspect' npm run dev

# Ver variáveis
console.log(process.env);
```

## 📊 Pós-Deploy

### Verificações

1. **Health Check**
   ```bash
   curl https://your-domain.vercel.app/api/health
   ```

2. **Performance**
   - Testar Core Web Vitals
   - Verificar Lighthouse score
   - Monitorar tempo de carregamento

3. **Funcionalidades**
   - Testar autenticação
   - Verificar páginas principais
   - Testar APIs

### Monitoramento Contínuo

**Ferramentas Recomendadas:**
- **Vercel Analytics** - Performance
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Google Search Console** - SEO

## 🔄 CI/CD (Opcional)

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

Este guia deve ser atualizado conforme novas funcionalidades e plataformas são adicionadas ao projeto.