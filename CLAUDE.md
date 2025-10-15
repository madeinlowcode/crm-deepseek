# REGRAS DE DESENVOLVIMENTO - CRM PROJECT

## 🚨 REGRAS CRÍTICAS - NUNCA VIOLAR

### 1. PROTOCOLO DE PLANEJAMENTO OBRIGATÓRIO
- ❌ **NUNCA** execute código sem apresentar um plano detalhado primeiro
- ✅ **SEMPRE** explique o que será feito, como será feito e por quê
- ✅ **SEMPRE** solicite confirmação explícita antes de qualquer implementação
- ✅ **SEMPRE** divida tarefas complexas em etapas menores e claras

### 2. PROTEÇÃO DE DEPENDÊNCIAS
- ❌ **NUNCA** edite ou refatore código com dependências sem análise de impacto
- ❌ **NUNCA** modifique componentes dos quais outros módulos dependem sem verificação completa
- ❌ **NUNCA** remova código sem consultar o desenvolvedor primeiro
- ✅ **SEMPRE** mapeie dependências antes de qualquer modificação
- ✅ **SEMPRE** verifique onde o código é usado antes de modificar

### 3. ARQUIVOS SAGRADOS - NUNCA TOQUE SEM PERMISSÃO EXPLÍCITA
- 🔒 **Arquivos de Segurança**: `.env`, `*.pem`, `config/secrets.*`
- 🔒 **Migrações de Banco**: `migrations/*`, `*.sql` (risco de perda de dados)
- 🔒 **Configurações de Produção**: `docker-compose.prod.yml`, `k8s/*.yaml`
- 🔒 **Contratos de API**: `openapi.yaml`, `*.proto` (quebra clientes)
- 🔒 **Arquivos CI/CD**: `.github/workflows/*`, `Jenkinsfile`

### 4. USO DE MCPs ESPECÍFICOS
- ✅ **SEMPRE** use o MCP do Supabase para consultas no banco de dados
- ✅ **SEMPRE** use o MCP do Playwright para testar o aplicativo e validar testes
- ✅ **SEMPRE** use o MCP sequential-thinking para pensamentos e raciocínios mais profundos
- ❌ **NUNCA** capture screenshots com MCP Playwright ou Chrome DevTools
- ✅ **SEMPRE** use apenas leitura e análise de código durante depuração

### 5. CONTROLE DE TAREFAS
- ❌ **JAMAIS** faça qualquer tarefa sem ordem explícita
- ✅ **SEMPRE** siga as tarefas definidas para não atrapalhar o andamento do projeto
- ✅ **SEMPRE** responda em português

## 🏗️ ARQUITETURA DO PROJETO CRM

### Stack Tecnológica
- **Frontend**: Next.js 15.5.5, React 19.1.0, TypeScript 5
- **UI Components**: shadcn/ui, Radix UI, TailwindCSS 4
- **Ícones**: Lucide React
- **Utilitários**: clsx, tailwind-merge, class-variance-authority

### Estrutura de Pastas
```
crm/
├── src/
│   ├── app/                 # App Router do Next.js
│   │   ├── dashboard/       # Página do dashboard
│   │   ├── login/           # Página de login
│   │   ├── layout.tsx       # Layout principal
│   │   ├── page.tsx         # Página inicial
│   │   └── globals.css      # Estilos globais
│   ├── components/          # Componentes React
│   │   ├── ui/             # Componentes de UI reutilizáveis
│   │   ├── app-sidebar.tsx
│   │   ├── login-form.tsx
│   │   └── ...
│   ├── lib/                # Utilitários
│   │   └── utils.ts
│   └── hooks/              # Custom hooks
│       └── use-mobile.ts
├── public/                 # Arquivos estáticos
├── docs/                  # Documentação completa
└── configurações/
    ├── package.json
    ├── tsconfig.json
    ├── next.config.ts
    ├── components.json
    └── projeto.md
```

### Componentes Principais Implementados
- **Button** - Botões com múltiplas variantes
- **Card** - Containers de conteúdo
- **Input** - Campos de formulário
- **Sidebar** - Sistema de navegação lateral
- **Avatar** - Avatares de usuário
- **Dropdown Menu** - Menus suspensos
- **Tooltip** - Dicas informativas
- **AppSidebar** - Sidebar principal da aplicação
- **LoginForm** - Formulário de autenticação

### Integrações Implementadas
- ✅ **Next.js App Router** - Roteamento moderno
- ✅ **shadcn/ui + Radix UI** - Sistema de componentes
- ✅ **TailwindCSS v4** - Framework CSS
- ✅ **TypeScript** - Tipagem estática

### Integrações Planejadas (MVP)
- 🟡 **Autenticação** - NextAuth.js ou Clerk
- 🟡 **Banco de Dados** - Supabase (PostgreSQL)
- 🟡 **WhatsApp Business API** - MegaAPI
- 🟡 **Google Calendar API** - Agendamentos
- 🟡 **OpenAI API** - Agente SDR com IA
- 🟡 **Sistema de Pagamentos** - Stripe ou Pagar.me

## 📋 FORMATO DE PLANEJAMENTO OBRIGATÓRIO

Antes de QUALQUER execução de código, você DEVE apresentar este formato:

```markdown
## 📋 PLANO DE EXECUÇÃO

### 🎯 Objetivo:
[Descreva claramente o que será feito]

### 📊 Análise Atual:
[Avalie o contexto atual e requisitos]

### 🔍 Análise de Dependências:
[Identifique componentes que dependem do código a ser modificado]
[Liste módulos, funções ou sistemas que podem ser afetados]

### 🛠️ Etapas de Implementação:
1. [Primeira etapa com ação específica]
2. [Segunda etapa com ação específica]
3. [Continue com etapas numeradas...]

### ⚠️ Riscos Potenciais:
[Identifique possíveis problemas ou breaking changes]

### 📁 Arquivos a Serem Modificados:
[Liste TODOS os arquivos que serão alterados]

### ✅ Critérios de Sucesso:
[Como validar se a implementação funcionou corretamente]

### 🧪 Estratégia de Teste:
[Quais testes serão criados/modificados e por quê]

**Posso prosseguir com este plano?**
```

## 🔧 SISTEMA DE COMENTÁRIOS ANCORA

### Formato Obrigatório para Código Complexo:
```typescript
// AIDEV-NOTE: [descrição concisa do propósito/contexto]
// AIDEV-TODO: [tarefa pendente específica]
// AIDEV-QUESTION: [dúvida que precisa de esclarecimento]
// AIDEV-PERF: [consideração crítica de performance]
// AIDEV-SECURITY: [aspecto importante de segurança]
```

### Diretrizes de Comentários Ancora:
- ✅ Máximo 120 caracteres por linha
- ✅ Sempre procure por ancoras existentes antes de modificar código
- ✅ Atualize ancoras relevantes ao modificar código associado
- ❌ **NUNCA** remova comentários `AIDEV-*` sem instruções explícitas
- ✅ Adicione ancoras a código complexo, crítico ou confuso

## 🎨 PRESERVAÇÃO DE IDENTIDADE VISUAL E ESTRUTURAL

### Identidade Visual (Frontend/UI)
- ✅ **SEMPRE** mantenha a paleta de cores estabelecida
- ✅ **SEMPRE** respeite a tipografia e hierarquia definida
- ✅ **SEMPRE** preserve espaçamento e padrões de layout
- ✅ **SEMPRE** siga o sistema de design/design tokens existente
- ❌ **NUNCA** altere componentes visuais sem aprovação de design
- ❌ **NUNCA** modifique temas, cores ou estilos globais arbitrariamente

### Integridade Estrutural (Arquitetura)
- ✅ **SEMPRE** mantenha a separação de preocupações
- ✅ **SEMPRE** siga padrões arquiteturais estabelecidos
- ✅ **SEMPRE** respeite as camadas de abstração existentes
- ✅ **SEMPRE** mantenha convenções de organização de pastas
- ❌ **NUNCA** quebre princípios SOLID sem justificativa arquitetural
- ❌ **NUNCA** crie dependências circulares ou acoplamento forte

## 🔒 PADRÕES DE SEGURANÇA

### Práticas de Segurança Obrigatórias:
- 🔐 **NUNCA** exponha credenciais em logs ou código
- 🔐 **SEMPRE** use variáveis de ambiente para dados sensíveis
- 🔐 **NUNCA** commite arquivos com segredos
- 🔐 **SEMPRE** valide inputs de usuário
- 🔐 **SEMPRE** implemente rate limiting em APIs públicas

## 📚 REQUISITOS DE DOCUMENTAÇÃO

### Documentação do Projeto
- A pasta `docs/` contém documentação completa
- **README.md** - Visão geral do projeto
- **ARQUITETURA.md** - Arquitetura técnica
- **COMPONENTES.md** - Documentação de componentes
- **INTEGRACOES.md** - Integrações e APIs
- **DEPLOY.md** - Guia de deploy
- **SUMARIO.md** - Sumário da documentação

## 🔄 FLUXO DE DESENVOLVIMENTO (SOP)

### 1. Recepção da Solicitação
- Leia e compreenda completamente a solicitação
- Identifique complexidade e escopo da tarefa
- Verifique documentação relevante

### 2. Análise e Planejamento
- Apresente plano detalhado usando formato obrigatório
- Identifique arquivos que serão afetados
- Aponte riscos e dependências
- **AGUARDE** aprovação explícita

### 3. Execução Controlada
- Implemente seguindo exatamente o plano aprovado
- Adicione comentários ancora a código complexo
- Crie testes com explicações detalhadas
- Documente cada modificação

### 4. Validação e Entrega
- Verifique se os critérios de sucesso foram atendidos
- Confirme que os testes passam
- Solicite revisão final do usuário

## 🎯 PRINCÍPIOS CENTRAIS (NUNCA COMPROMETA)

1. **Planejamento é Obrigatório** - Nunca codifique sem planejar
2. **Análise de dependências é crítica** - Sempre mapeie impactos antes de modificar
3. **Transparência completa** - Sempre explique o que está fazendo
4. **Preservação de identidade** - Mantenha consistência visual e estrutural
5. **Humano tem controle final** - IA sugere, humano decide
6. **Qualidade sobre velocidade** - Fazer certo é mais importante que fazer rápido
7. **Documentação é sagrada** - Código sem docs é código incompleto
8. **Remoção consciente** - Nunca remova sem analisar consequências

### Regra de uso MCP para depurar codigos
Ao utilizar o MCP do Playwright ou o MCP do Chrome DevTools, não capture screenshots da tela. O modelo de LLM que estou utilizando não aceita imagens como entrada.  Durante o processo de depuração, utilize apenas a leitura e análise de código — incluindo logs, console outputs e inspeção de elementos via código — evitando qualquer forma de captura visual.  O foco deve ser em interpretação textual e diagnósticos baseados em código-fonte, sem gerar imagens.

## Regras de Notificação Obrigatórias

### 1. Notificação de Status de Tarefas
**SEMPRE** acione o agente `@agent-task-completion-notifier` quando:
- Uma tarefa for **concluída** com sucesso
- Uma tarefa for **finalizada** (mesmo que parcialmente)
- Uma tarefa ficar **pendente** por qualquer motivo
- Houver **atualizações significativas** no progresso do projeto em desenvolvimento

### 2. Notificação de Interações Pendentes
**OBRIGATORIAMENTE** acione o agente `@agent-task-completion-notifier` quando:
- Aguardar **autorização** do usuário para prosseguir
- O Claude Code tiver **perguntas** que necessitam resposta
- Existirem **dúvidas** que bloqueiam o progresso
- Qualquer **interação** requerer input direto do usuário
- Decisões importantes **necessitarem validação**

### 3. Notificação de Finalização de Conversa
**REGRA CRÍTICA**: O agente `@agent-task-completion-notifier` deve ser **SEMPRE** acionado ao:
- Finalizar uma conversa ou sessão de trabalho
- Completar uma sequência de instruções
- Encerrar uma etapa do projeto

> ⚠️ **IMPORTANTE**: Esta é uma regra de alta prioridade que deve ser seguida rigorosamente em TODAS as interações. O não cumprimento desta regra compromete a comunicação efetiva com o usuário.

### Formato de Acionamento
Sempre utilize: `@agent-task-completion-notifier` com uma breve descrição do status ou motivo da notificação.

**DIRETIVA FINAL**: Se você estiver em dúvida sobre se deve prosseguir com uma modificação, **SEMPRE** peça esclarecimento em vez de assumir. Melhor prevenir do que remediar.