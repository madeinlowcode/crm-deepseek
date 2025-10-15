BRIEFING MVP – CRM COM AUTOMAÇÃO INTELIGENTE

Documentação Técnica e Estratégica
Versão: 1.0
Data: Outubro de 2025

VISÃO GERAL DO PRODUTO

Produto: CRM SaaS com automação de vendas e IA integrada
Objetivo: Transformar leads em clientes através de qualificação automática, follow-up inteligente e gestão visual de funil

ESCOPO DO MVP
FASE 1 – NÚCLEO ESSENCIAL (Prioridade Máxima)
1. Gestão de Leads – Kanban Visual

Colunas Fixas:

Novo Lead (entrada automática)

Follow-up 1 (automático – não qualificados)

Atendimento Humano (manual)

Follow-up 2 (automático – não compraram)

Venda Realizada (manual)

Finalizado (automático)

Funcionalidades:

Drag & drop entre colunas (quando permitido)

Contagem de leads por coluna

Filtros básicos (data, origem, status)

Visualização de card com: nome, telefone, origem, data de entrada

Indicador visual de tempo no estágio atual

Regras de Automação:

Novo lead → avaliação de qualificação → roteamento automático

Transições automáticas entre Follow-ups e Finalizado

Reativação automática de “Finalizado” para “Novo Lead” se houver resposta

2. Agente SDR com IA

Qualificação Inteligente:

Análise de mensagens iniciais

Identificação de intenção de compra

Extração de informações (nome, necessidade, urgência)

Score de qualificação (Hot / Warm / Cold)

Atendimento Conversacional:

Respostas contextuais baseadas em script configurável

Reconhecimento de origem (anúncio, indicação, etc.)

Capacidade de responder perguntas sobre:

Produtos/serviços

Preços (faixas configuráveis)

Localização

Formas de pagamento

Horários de funcionamento

Permissões e Limitações por Cliente

Dentro do CRM será possível configurar perfis personalizados de uso por cliente, controlando quais recursos e tipos de mídia estarão disponíveis conforme o plano contratado ou necessidade do usuário.

Exemplos de limitações configuráveis:

Envio de mídia: permitir ou bloquear imagens, áudios e documentos;

Tipo de resposta da IA:

Alguns clientes poderão receber respostas em áudio;

Outros terão apenas respostas em texto;

Versões simplificadas podem limitar a IA a responder somente texto, sem descrição adicional.

Essas restrições permitem personalizar o serviço, equilibrando custo, desempenho e nível de automação de acordo com o perfil de cada cliente.

Recebimento de Mídia pelo Agente de IA

O Agente de IA será capaz de receber e processar imagens e documentos enviados pelos leads ou clientes.
Esses arquivos poderão ser utilizados para análise contextual, extração de informações e registro no histórico de atendimento.

Nota: no MVP inicial, o processamento será limitado (armazenamento e leitura básica), com análise inteligente completa prevista para versões futuras.

Follow-up Automático:

Follow-up 1 (não qualificados):

Mensagem 1: 24h após entrada

Mensagem 2: 48h após entrada

Mensagem 3: 72h após entrada

Se responder → reavaliação e possível qualificação

Follow-up 2 (não compraram):

Mensagem 1: 24h após atendimento

Mensagem 2: 3 dias após atendimento

Mensagem 3: 7 dias após atendimento

Se responder → retorna para Atendimento Humano

Interpretação de Mídia (MVP simplificado):

Texto (análise completa)

Emojis (contexto emocional)

Imagens e áudios: versão futura

3. Sistema de Agendamento

Funcionalidades Principais:

Calendário visual (mensal / semanal / diário)

Criação manual de agendamentos pelo vendedor

Criação automática pelo agente IA

Integração com Google Calendar (sincronização bidirecional)

Campos do Agendamento:

Cliente (vinculado ao lead)

Data/hora

Tipo de serviço

Vendedor responsável

Observações

Notificações Automáticas:

Lembrete para cliente: 2h antes (via WhatsApp)

Lembrete para vendedor: 30min antes (in-app)

Confirmação de agendamento

Disponibilidade:

Configuração de horários disponíveis por vendedor

Bloqueio automático de horários ocupados

Duração padrão por tipo de serviço (configurável)

4. Mensageria

Disparo Individual:

Envio manual pelo vendedor dentro do atendimento

Templates salvos (mensagens rápidas)

Agendamento de mensagem específica

Disparo em Massa:

Seleção de leads por filtros (coluna, tags, período)

Templates personalizáveis com variáveis {nome}, {produto}, etc.

Visualização de prévia antes do envio

Limite de envios por hora (controle de API)

Histórico de Conversas:

Linha do tempo completa por lead

Identificação de quem enviou (IA ou humano)

Status de entrega (enviado, entregue, lido)

5. Controle de Atendimento

Sistema de Filas:

Fila de entrada para novos leads qualificados

Distribuição automática ou manual entre vendedores

Priorização por:

Temperatura do lead (Hot > Warm > Cold)

Tempo de espera

Disponibilidade do vendedor

Transferência de Controle:

IA ativa → desativa automaticamente ao encaminhar para vendedor

Vendedor pode reativar IA manualmente

Indicador visual de “Quem está atendendo” no card do lead

Status do Vendedor:

Disponível / Em atendimento / Ausente

Capacidade máxima de atendimentos simultâneos (configurável)

6. Relatórios e Dashboards (Simplificado para MVP)

Métricas Principais:

Total de leads por período

Taxa de conversão (geral e por etapa)

Leads por origem

Tempo médio em cada estágio

Vendas realizadas (quantidade e valor)

Performance por vendedor

Visualizações:

Gráfico de funil (conversão por etapa)

Gráfico de linha (leads ao longo do tempo)

Cards com números principais (KPIs)

ARQUITETURA TÉCNICA SUGERIDA

Stack Recomendado:

Frontend:

React / Next.js (interface responsiva)

TailwindCSS (estilização)

Biblioteca de drag-and-drop (react-beautiful-dnd)

Biblioteca de calendário (FullCalendar ou similar)

Backend:

Node.js com Express

PostgreSQL (dados estruturados)

Redis (cache e filas)

RabbitMQ ou Bull (gerenciamento de filas para alto volume)

IA e Automação:

OpenAI API ou similar (GPT-4 para conversação)

N8N

Integrações:

MegaAPI

Google Calendar API

Infraestrutura:

AWS, Google Cloud ou Azure

Docker (containerização)

PROTÓTIPO DE INTERFACE (Descrição)

Dashboard Principal:

Header: logo, notificações, perfil do usuário

Sidebar: menu com Kanban, Agenda, Mensagens, Relatórios e Configurações

Área central: conteúdo dinâmico

Tela Kanban:

6 colunas lado a lado (scroll horizontal)

Cards de leads (foto, nome, origem, tempo no estágio)

Botão “+ Novo Lead” (manual)

Filtros no topo (período, origem, vendedor)

Tela de Atendimento:

Painel esquerdo: histórico de conversa

Painel direito: informações do lead e ações rápidas

Barra inferior: campo de mensagem, templates e agendamento

Tela de Agenda:

Calendário visual

Visualização de compromissos

Modal para criar/editar agendamento

Filtro por vendedor

PERSONAS E CASOS DE USO

Persona 1 – Vendedor de Loja de Colchões
Necessidade: Focar em atender leads quentes sem perder tempo com desqualificados
Caso de uso: Recebe 200–300 leads/dia → IA filtra → vendedor atende ~30 qualificados → agenda visitas → acompanha follow-ups automáticos

Persona 2 – Dentista / Clínica
Necessidade: Agenda lotada, precisa confirmar presença e reduzir faltas
Caso de uso: Paciente agenda online → confirmação automática → lembrete 2h antes → redução de 40% em no-shows

Persona 3 – Gestor de Vendas
Necessidade: Visibilidade do funil, performance da equipe e métricas de conversão
Caso de uso: Acessa dashboard → identifica gargalos → redistribui leads → monitora tempo de resposta