# CRM DeepSeek - Sistema de Gestão de Vendas Inteligente

Um CRM SaaS moderno com automação inteligente para transformar leads em clientes através de qualificação automática, follow-up inteligente e gestão visual de funil.

## 🚀 Características

- **Qualificação Automática**: Agente SDR com IA para qualificar leads automaticamente
- **Gestão Visual**: Kanban visual para acompanhar todo o funil de vendas
- **Agendamento Inteligente**: Integração com Google Calendar e redução de no-shows
- **Mensageria Integrada**: WhatsApp Business API para comunicação eficiente
- **Dashboard Analítico**: Métricas e insights em tempo real

## 🛠️ Stack Tecnológica

- **Frontend**: Next.js 15.5.5, React 19.1.0, TypeScript 5
- **UI Components**: shadcn/ui, Radix UI, TailwindCSS 4
- **Ícones**: Lucide React
- **Utilitários**: clsx, tailwind-merge, class-variance-authority

## 📦 Instalação e Desenvolvimento

### Pré-requisitos
- Node.js 18+
- npm, yarn ou pnpm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/madeinlowcode/crm-deepseek.git
cd crm-deepseek

# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

## 📋 Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção
- `npm run lint` - Executar ESLint

## 🏗️ Estrutura do Projeto

```
crm-deepseek/
├── src/
│   ├── app/                 # App Router do Next.js
│   │   ├── dashboard/       # Página do dashboard
│   │   ├── login/           # Página de login
│   │   ├── layout.tsx       # Layout principal
│   │   └── page.tsx         # Página inicial
│   ├── components/          # Componentes React
│   │   ├── ui/             # Componentes de UI reutilizáveis
│   │   ├── app-sidebar.tsx
│   │   ├── login-form.tsx
│   │   └── ...
│   ├── lib/                # Utilitários
│   │   └── utils.ts
│   └── hooks/              # Custom hooks
│       └── use-mobile.ts
├── docs/                  # Documentação completa
└── configurações/
    ├── package.json
    ├── tsconfig.json
    ├── next.config.ts
    ├── components.json
    └── projeto.md
```

## 📚 Documentação

Consulte a pasta `docs/` para documentação completa:
- `PRD-MVP.md` - Product Requirements Document
- `development-plan/` - Planejamento de desenvolvimento
- `tests/` - Relatórios de testes

## 🚀 Status do Projeto

**MVP em Desenvolvimento** - Sprint 1 Concluída ✅
- ✅ TASK-001: Setup do projeto Next.js
- 🔄 TASK-002: Componentes base (em andamento)

## 🤝 Contribuição

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

- GitHub: [@madeinlowcode](https://github.com/madeinlowcode)
- Projeto: [CRM DeepSeek](https://github.com/madeinlowcode/crm-deepseek)
