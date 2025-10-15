# PRD - Product Requirements Document
## CRM SaaS com Automação Inteligente - MVP v1.0

**Versão:** 1.0
**Data:** Outubro de 2025
**Status:** Em Desenvolvimento

---

## 1. Resumo Executivo

### 1.1 Visão do Produto
Desenvolver um CRM SaaS que transforma leads em clientes através de qualificação automática por IA, follow-up inteligente e gestão visual de funil, otimizando o processo de vendas para pequenas e médias empresas.

### 1.2 Objetivos do MVP
- **Validar conceito:** Testar a aceitação do mercado para automação de vendas com IA
- **Validar UX:** Confirmar a usabilidade do sistema Kanban visual e fluxos de automação
- **Testar integrações:** Validar funcionamento das APIs WhatsApp Business e Google Calendar
- **Coletar dados:** Obter métricas reais de conversão e performance

### 1.3 Prazo Estimado
- **Desenvolvimento:** 6-8 semanas
- **Stack:** Next.js, React, TypeScript, TailwindCSS, shadcn/ui
- **Dados:** localStorage + Mock API (fase inicial)

---

## 2. Escopo do MVP

### 2.1 Features Incluídas ✅

#### **2.1.1 Gestão de Leads - Kanban Visual**
- Sistema de 6 colunas fixas com drag & drop
- Cards com informações essenciais (nome, telefone, origem, data)
- Indicadores visuais de tempo no estágio
- Filtros básicos por data, origem e status

#### **2.1.2 Agente SDR com IA**
- Qualificação inteligente de leads (Hot/Warm/Cold)
- Atendimento conversacional baseado em script
- Follow-up automático com sequências programadas
- Score de qualificação e extração de informações

#### **2.1.3 Sistema de Agendamento**
- Calendário visual (mensal/semanal/diário)
- Criação manual e automática de agendamentos
- Integração com Google Calendar
- Notificações automáticas de lembrete

#### **2.1.4 Mensageria**
- Disparo individual e em massa via WhatsApp
- Templates personalizáveis com variáveis
- Histórico completo de conversas
- Status de entrega das mensagens

#### **2.1.5 Controle de Atendimento**
- Sistema de filas com distribuição automática
- Transferência entre IA e vendedor humano
- Status de disponibilidade dos vendedores
- Indicadores visuais de quem está atendendo

#### **2.1.6 Relatórios e Dashboard**
- Métricas principais de conversão
- Gráfico de funil visual
- KPIs por período e vendedor
- Cards com números principais

### 2.2 Features Excluídas ❌ (Fase 2)
- Processamento avançado de mídia (imagens/áudios)
- Análise preditiva avançada
- Múltiplos canais de comunicação
- Relatórios analíticos complexos
- Sistema de cobrança integrado
- API pública para desenvolvedores

---

## 3. Personas e Casos de Uso

### 3.1 Persona 1 - Vendedor de Loja de Colchões
**Nome:** Carlos Silva
**Empresa:** Colchões Conforto
**Necessidade:** Focar em leads qualificados sem perder tempo com desqualificados

**Caso de Uso:**
- Recebe 200-300 leads/dia via anúncios
- IA filtra automaticamente e qualifica ~30 leads
- Vendedor atende apenas leads qualificados
- Sistema agenda visitas automaticamente
- Follow-ups automáticos acompanham leads não convertidos

### 3.2 Persona 2 - Dentista / Clínica
**Nome:** Dra. Ana Costa
**Empresa:** Clínica Sorriso Perfeito
**Necessidade:** Reduzir faltas e otimizar agenda

**Caso de Uso:**
- Paciente agenda consulta online
- Sistema envia confirmação automática
- Lembrete 2h antes da consulta via WhatsApp
- Redução de 40% em no-shows
- Agenda sincronizada com Google Calendar

### 3.3 Persona 3 - Gestor de Vendas
**Nome:** Roberto Santos
**Empresa:** Tech Solutions
**Necessidade:** Visibilidade do funil e performance da equipe

**Caso de Uso:**
- Acessa dashboard com métricas em tempo real
- Identifica gargalos no funil de vendas
- Redistribui leads entre vendedores
- Monitora tempo de resposta da equipe
- Acompanha taxas de conversão por etapa

---

## 4. Requisitos Funcionais

### 4.1 Gestão de Leads (RF001-RF010)

**RF001 - Sistema Kanban Visual**
- Como usuário, quero visualizar leads em colunas organizadas por estágio
- Para acompanhar o progresso no funil de vendas

**RF002 - Drag & Drop**
- Como vendedor, quero arrastar cards entre colunas quando permitido
- Para atualizar manualmente o estágio do lead

**RF003 - Filtros Básicos**
- Como usuário, quero filtrar leads por data, origem e status
- Para encontrar rapidamente leads específicos

**RF004 - Cards Informativos**
- Como usuário, quero ver informações essenciais no card do lead
- Para tomar decisões rápidas sobre priorização

### 4.2 Agente SDR com IA (RF011-RF020)

**RF011 - Qualificação Automática**
- Como sistema, quero analisar mensagens iniciais automaticamente
- Para classificar leads como Hot, Warm ou Cold

**RF012 - Atendimento Conversacional**
- Como lead, quero receber respostas contextuais da IA
- Para obter informações rápidas sobre produtos e serviços

**RF013 - Follow-up Automático**
- Como sistema, quero enviar sequências automáticas de follow-up
- Para manter leads engajados sem intervenção humana

### 4.3 Sistema de Agendamento (RF021-RF025)

**RF021 - Calendário Visual**
- Como usuário, quero visualizar agendamentos em calendário
- Para gerenciar minha agenda de forma intuitiva

**RF022 - Criação de Agendamentos**
- Como vendedor, quero criar agendamentos manual e automaticamente
- Para organizar compromissos com clientes

**RF023 - Notificações**
- Como cliente, quero receber lembretes de agendamentos
- Para reduzir faltas e melhorar experiência

### 4.4 Mensageria (RF026-RF030)

**RF026 - Disparo Individual**
- Como vendedor, quero enviar mensagens individuais para leads
- Para comunicação personalizada durante atendimento

**RF027 - Disparo em Massa**
- Como gestor, quero enviar mensagens para grupos de leads
- Para campanhas de marketing e follow-up

**RF028 - Templates**
- Como usuário, quero usar templates salvos para mensagens rápidas
- Para agilizar comunicação recorrente

---

## 5. Requisitos Não Funcionais

### 5.1 Performance
- **RNF001 - Tempo de Resposta:** Interface deve carregar em <2 segundos
- **RNF002 - Disponibilidade:** Sistema deve ter 99% de uptime
- **RNF003 - Escalabilidade:** Suportar até 100 usuários simultâneos

### 5.2 Segurança
- **RNF004 - Autenticação:** Sistema de login seguro
- **RNF005 - Dados:** Criptografia de dados sensíveis
- **RNF006 - API:** Rate limiting para APIs externas

### 5.3 Usabilidade
- **RNF007 - Responsivo:** Funcionar em mobile e desktop
- **RNF008 - Acessibilidade:** Conformidade com WCAG 2.1 nível AA
- **RNF009 - Intuitivo:** Curva de aprendizado <30 minutos

### 5.4 Integrações
- **RNF010 - WhatsApp API:** Integração estável com MegaAPI
- **RNF011 - Google Calendar:** Sincronização bidirecional
- **RNF012 - OpenAI:** Latência máxima de 5 segundos para respostas

---

## 6. Arquitetura Simplificada do MVP

### 6.1 Estrutura de Dados (localStorage)
```javascript
const dataStructure = {
  users: [
    { id: 1, name: "Vendedor Teste", email: "vendedor@empresa.com", status: "available" }
  ],
  leads: [
    {
      id: 1,
      name: "Lead Teste",
      phone: "+5511999999999",
      origin: "anuncio",
      stage: "novo_lead",
      qualification_score: 85,
      created_at: "2025-10-15T10:00:00Z",
      last_message: "2025-10-15T10:05:00Z"
    }
  ],
  appointments: [
    {
      id: 1,
      lead_id: 1,
      date: "2025-10-20T14:00:00Z",
      service_type: "consulta",
      seller_id: 1,
      status: "confirmed"
    }
  ],
  messages: [
    {
      id: 1,
      lead_id: 1,
      content: "Olá, gostaria de saber mais sobre seus produtos",
      sender: "lead",
      timestamp: "2025-10-15T10:00:00Z"
    }
  ],
  settings: {
    company_name: "Empresa Teste",
    follow_up_sequences: {
      follow_up_1: [24, 48, 72],
      follow_up_2: [24, 72, 168]
    }
  }
};
```

### 6.2 Mock API Service
```javascript
// Serviço para simular API durante desenvolvimento
class MockAPIService {
  static getLeads() {
    return JSON.parse(localStorage.getItem('leads') || '[]');
  }

  static createLead(leadData) {
    const leads = this.getLeads();
    const newLead = { ...leadData, id: Date.now() };
    leads.push(newLead);
    localStorage.setItem('leads', JSON.stringify(leads));
    return newLead;
  }

  static updateLeadStage(leadId, newStage) {
    const leads = this.getLeads();
    const leadIndex = leads.findIndex(lead => lead.id === leadId);
    if (leadIndex !== -1) {
      leads[leadIndex].stage = newStage;
      leads[leadIndex].stage_updated_at = new Date().toISOString();
      localStorage.setItem('leads', JSON.stringify(leads));
    }
  }
}
```

---

## 7. Roadmap de Desenvolvimento

### Sprint 1 (Semana 1-2) - Fundação
- [ ] Setup do projeto Next.js com TypeScript
- [ ] Configuração do ambiente de desenvolvimento
- [ ] Implementação do sistema de autenticação básico
- [ ] Criação dos componentes base (Button, Card, Input)
- [ ] Estrutura de dados mockados no localStorage

### Sprint 2 (Semana 3-4) - Interface Core
- [ ] Sistema Kanban visual com drag & drop
- [ ] Páginas principais (Dashboard, Kanban, Agenda)
- [ ] Componentes de UI específicos (LeadCard, Calendar)
- [ ] Fluxo de navegação entre páginas
- [ ] Integração inicial com localStorage

### Sprint 3 (Semana 5-6) - Funcionalidades
- [ ] Sistema de mensageria básica
- [ ] Integração com Mock API Service
- [ ] Simulação do agente SDR com IA
- [ ] Sistema de agendamento simplificado
- [ ] Dashboard com métricas mockadas

### Sprint 4 (Semana 7-8) - Polimento e Validação
- [ ] Validações de formulários
- [ ] Responsividade mobile/desktop
- [ ] Estados vazios e loading
- [ ] Testes manuais completos
- [ ] Preparação para transição MVP → Produção

---

## 8. Métricas de Sucesso

### 8.1 Métricas Técnicas
- ✅ Interface 100% navegável
- ✅ Todos os fluxos principais funcionando
- ✅ Dados persistindo corretamente em localStorage
- ✅ Responsivo em dispositivos móveis e desktop
- ✅ Sem erros críticos no console

### 8.2 Métricas de Negócio (MVP)
- 📊 Taxa de conversão de leads: >15%
- ⏱️ Tempo médio de resposta: <5 minutos
- 📈 Redução de no-shows em agendamentos: >30%
- 💬 Satisfação do usuário: >4/5
- 🔄 Retenção de usuários na primeira semana: >70%

### 8.3 Métricas de Validação
- 🎯 Feedback positivo dos stakeholders
- 🔍 Usabilidade validada com personas reais
- ⚡ Performance aceitável em cenários reais
- 🚀 Pronto para evolução para v2.0 com backend real

---

## 9. Riscos e Mitigações

| Risco | Impacto | Probabilidade | Mitigação |
|-------|---------|---------------|-----------|
| **Integração WhatsApp API** | Alto | Médio | Mock API durante desenvolvimento, fallback para SMS |
| **Performance da IA** | Médio | Baixo | Limitar complexidade no MVP, cache de respostas |
| **Aceitação do usuário** | Alto | Médio | Testes com usuários reais, feedback contínuo |
| **Escalabilidade** | Baixo | Baixo | Arquitetura preparada para migração para backend real |
| **Concorrência** | Médio | Alto | Diferenciação através da automação com IA |

---

## 10. Definição de Pronto (DoD)

### 10.1 Para Cada Feature
- [ ] Funcionalidade implementada conforme especificação
- [ ] Dados persistindo corretamente em localStorage
- [ ] Interface responsiva (mobile/desktop)
- [ ] Sem erros no console do navegador
- [ ] Fluxo testado manualmente em cenários principais
- [ ] Estados de loading e erro tratados

### 10.2 Para o MVP Completo
- [ ] Todas as features do escopo funcionando
- [ ] Sistema navegável de ponta a ponta
- [ ] Dados mockados realistas e consistentes
- [ ] Documentação básica de uso
- [ ] Testes manuais completos
- [ ] Performance aceitável em dispositivos alvo

---

## 11. Transição MVP → Produção

### 11.1 Migração de Dados
- Substituir localStorage por API real
- Implementar autenticação segura
- Migrar dados mockados para banco de dados
- Configurar ambiente de produção

### 11.2 Evolução da Arquitetura
- Adicionar backend Node.js/Express
- Implementar banco de dados PostgreSQL
- Configurar Redis para cache
- Implementar sistema de filas para alto volume

### 11.3 Integrações Reais
- Conectar com WhatsApp Business API (MegaAPI)
- Integrar Google Calendar API
- Implementar OpenAI API para IA real
- Configurar sistema de pagamentos

---

## 12. Considerações Finais

### 12.1 Premissas do MVP
- Usuários aceitarão sistema com dados mockados para validação
- Integrações com APIs externas funcionarão conforme documentação
- Performance da IA será suficiente para casos de uso básicos
- Mercado está preparado para automação com IA em vendas

### 12.2 Limitações Conhecidas
- Processamento de mídia limitado no MVP
- Análise de sentimentos básica apenas
- Relatórios com dados mockados inicialmente
- Sem multi-tenant no MVP inicial

### 12.3 Próximos Passos
1. Desenvolvimento seguindo roadmap proposto
2. Validação contínua com usuários reais
3. Coleta de feedback para priorização da Fase 2
4. Planejamento da migração para produção

---

**Documento criado em:** 15 de Outubro de 2025
**Próxima revisão:** Após conclusão do Sprint 2
**Responsável:** Product Manager