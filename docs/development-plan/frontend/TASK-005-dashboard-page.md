# [TASK-005] - Implementar Página Dashboard

## 📊 Metadata
- **Status:** 🔴 DRAFT
- **Implementação:** ⬜ NÃO INICIADO
- **Prioridade:** MÉDIA
- **Estimativa:** 5 horas
- **Sprint:** 1
- **Dependências:** TASK-001, TASK-002, TASK-003, TASK-004
- **Responsável:** [A DEFINIR]
- **Data Criação:** 2025-10-15
- **Última Atualização:** 2025-10-15

## 📋 Descrição
Criar página principal do dashboard com métricas, gráficos de funil e cards informativos. Integrar com dados mock e preparar estrutura para dados reais.

## 🎯 Objetivos
- [ ] Criar layout do dashboard responsivo
- [ ] Implementar cards de métricas principais
- [ ] Criar gráfico de funil visual
- [ ] Adicionar lista de leads recentes
- [ ] Implementar filtros por período
- [ ] Integrar com dados mock
- [ ] Adicionar estados de loading/empty

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `src/app/dashboard/page.tsx` - Página do dashboard
- `src/components/dashboard/metrics-cards.tsx` - Cards de métricas
- `src/components/dashboard/funnel-chart.tsx` - Gráfico de funil
- `src/components/dashboard/recent-leads.tsx` - Lista de leads recentes
- `src/hooks/use-dashboard.ts` - Hook para dados do dashboard
- `src/services/dashboard.ts` - Serviço de métricas

### Tecnologias/Bibliotecas
- Recharts - Gráficos React
- Lucide React - Ícones
- date-fns - Manipulação de datas
- TailwindCSS - Estilização

### Estrutura de Código Esperada
```typescript
// src/app/dashboard/page.tsx
'use client'

import { useDashboard } from '@/hooks/use-dashboard'
import { MetricsCards } from '@/components/dashboard/metrics-cards'
import { FunnelChart } from '@/components/dashboard/funnel-chart'
import { RecentLeads } from '@/components/dashboard/recent-leads'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function DashboardPage() {
  const { metrics, funnelData, recentLeads, isLoading } = useDashboard()

  if (isLoading) {
    return (
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Loading skeletons */}
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded animate-pulse"></div>
                <div className="h-8 bg-muted rounded animate-pulse mt-2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex items-center space-x-2">
          {/* Filtros de período */}
        </div>
      </div>

      {/* Métricas Principais */}
      <MetricsCards metrics={metrics} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Gráfico de Funil */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Funil de Vendas</CardTitle>
            <CardDescription>
              Conversão por estágio nos últimos 30 dias
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <FunnelChart data={funnelData} />
          </CardContent>
        </Card>

        {/* Leads Recentes */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Leads Recentes</CardTitle>
            <CardDescription>
              Últimos leads adicionados ao sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentLeads leads={recentLeads} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// src/components/dashboard/metrics-cards.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, TrendingUp, Clock, DollarSign } from 'lucide-react'

interface MetricsCardsProps {
  metrics: {
    totalLeads: number
    conversionRate: number
    avgResponseTime: number
    revenue: number
  }
}

export function MetricsCards({ metrics }: MetricsCardsProps) {
  const cards = [
    {
      title: 'Total de Leads',
      value: metrics.totalLeads.toString(),
      icon: Users,
      description: 'Leads ativos no sistema'
    },
    {
      title: 'Taxa de Conversão',
      value: `${metrics.conversionRate}%`,
      icon: TrendingUp,
      description: 'Conversão total'
    },
    {
      title: 'Tempo Médio de Resposta',
      value: `${metrics.avgResponseTime}m`,
      icon: Clock,
      description: 'Tempo médio para primeiro contato'
    },
    {
      title: 'Receita Estimada',
      value: `R$ ${metrics.revenue.toLocaleString()}`,
      icon: DollarSign,
      description: 'Receita dos leads convertidos'
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">
                {card.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
```

## 📝 Critérios de Aceitação
- [ ] Dashboard carregando corretamente
- [ ] Métricas exibindo dados mock
- [ ] Gráfico de funil funcional
- [ ] Lista de leads recentes
- [ ] Interface responsiva
- [ ] Estados de loading funcionando
- [ ] Sem erros de console
- [ ] Integração com sidebar

## 🔄 Fluxo de Implementação
1. **Criar estrutura de pastas**
   ```bash
   mkdir -p src/{app/dashboard,components/dashboard,hooks}
   ```

2. **Implementar hook useDashboard**
   - Buscar dados do dashboard
   - Gerenciar estados de loading

3. **Criar componentes do dashboard**
   - MetricsCards para métricas principais
   - FunnelChart para gráfico de funil
   - RecentLeads para lista de leads

4. **Implementar página dashboard**
   - Layout responsivo
   - Integração com componentes

5. **Testar dashboard completo**
   - Verificar responsividade
   - Testar com dados mock

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Teste Carregamento:**
  - Input: Acessar dashboard
  - Expected: Métricas carregadas, gráfico exibido

- [ ] **Teste Dados Mock:**
  - Input: Verificar métricas
  - Expected: Dados mock exibidos corretamente

- [ ] **Teste Responsividade:**
  - Input: Redimensionar tela
  - Expected: Layout adaptando corretamente

### Casos de Borda
- [ ] Dashboard sem dados
- [ ] Dados com valores extremos
- [ ] Gráfico com poucos dados
- [ ] Loading states

### Testes de Integração
- [ ] Integração com sidebar
- [ ] Integração com sistema de autenticação
- [ ] Integração com dados mock

## 📌 Notas de Implementação
- Usar dados mock realistas para testes
- Implementar skeletons durante loading
- Preparar estrutura para dados reais futuros
- Seguir design system do projeto
- Otimizar performance dos gráficos

## 🔗 Referências
- [Documentação Recharts](https://recharts.org/)
- [Design system do projeto](#)
- [Mockup do dashboard](#)

---

### ⚠️ IMPORTANTE - Ação Necessária Após Conclusão

**Para o Agente Claude Code:**
Após concluir a implementação desta tarefa, você DEVE:

1. **Alterar o Status para:** 🟡 REVISÃO
2. **Atualizar Implementação para:** ✅ CONCLUÍDO
3. **Atualizar a data de Última Atualização**
4. **Marcar todos os checkboxes concluídos**
5. **Adicionar comentário de conclusão com:**
   - Resumo do que foi implementado
   - Desvios do plano original (se houver)
   - Sugestões de melhorias identificadas
6. **Notificar via Task Completion Notifier**

**Exemplo de atualização:**
```markdown
## 📊 Metadata
- **Status:** 🟡 REVISÃO
- **Implementação:** ✅ CONCLUÍDO
- **Última Atualização:** 2025-10-XX

## 💬 Comentários de Implementação
**Concluído em:** 2025-10-XX
**Implementado por:** Claude Code Agent
**Observações:** [Detalhes da implementação]
```

**O usuário precisa revisar esta tarefa antes de marcá-la como:** 🟢 APROVADO