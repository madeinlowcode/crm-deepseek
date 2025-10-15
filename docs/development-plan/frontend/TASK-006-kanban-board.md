# [TASK-006] - Implementar Sistema Kanban Visual

## 📊 Metadata
- **Status:** 🔴 DRAFT
- **Implementação:** ⬜ NÃO INICIADO
- **Prioridade:** ALTA
- **Sprint:** 2
- **Estimativa:** 8 horas
- **Dependências:** TASK-001, TASK-002, TASK-003, TASK-004, TASK-005
- **Responsável:** [A DEFINIR]
- **Data Criação:** 2025-10-15
- **Última Atualização:** 2025-10-15

## 📋 Descrição
Implementar sistema Kanban visual com 6 colunas fixas, drag & drop, cards informativos e filtros básicos conforme especificado no PRD.

## 🎯 Objetivos
- [ ] Criar componente KanbanBoard principal
- [ ] Implementar 6 colunas fixas com estágios definidos
- [ ] Implementar sistema de drag & drop
- [ ] Criar componente LeadCard informativo
- [ ] Adicionar indicadores visuais de tempo no estágio
- [ ] Implementar filtros básicos (data, origem, status)
- [ ] Integrar com dados mock
- [ ] Adicionar página Kanban responsiva

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `src/app/kanban/page.tsx` - Página do Kanban
- `src/components/kanban/kanban-board.tsx` - Componente principal
- `src/components/kanban/kanban-column.tsx` - Coluna individual
- `src/components/kanban/lead-card.tsx` - Card de lead
- `src/components/kanban/filters.tsx` - Componente de filtros
- `src/hooks/use-kanban.ts` - Hook para dados Kanban
- `src/services/kanban.ts` - Serviço de gestão Kanban

### Tecnologias/Bibliotecas
- @dnd-kit/core - Sistema de drag & drop
- @dnd-kit/sortable - Ordenação drag & drop
- @dnd-kit/utilities - Utilitários DnD
- date-fns - Manipulação de datas
- Lucide React - Ícones

### Estrutura de Código Esperada
```typescript
// src/app/kanban/page.tsx
'use client'

import { KanbanBoard } from '@/components/kanban/kanban-board'
import { Filters } from '@/components/kanban/filters'
import { useKanban } from '@/hooks/use-kanban'

export default function KanbanPage() {
  const {
    leads,
    columns,
    isLoading,
    filters,
    updateFilters,
    moveLead
  } = useKanban()

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Leads</h2>
          <p className="text-muted-foreground">
            Gerencie seus leads no sistema Kanban
          </p>
        </div>
        <Filters filters={filters} onFiltersChange={updateFilters} />
      </div>

      <KanbanBoard
        leads={leads}
        columns={columns}
        onLeadMove={moveLead}
        isLoading={isLoading}
      />
    </div>
  )
}

// src/components/kanban/kanban-board.tsx
'use client'

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable'
import { KanbanColumn } from './kanban-column'

interface KanbanBoardProps {
  leads: Lead[]
  columns: KanbanColumn[]
  onLeadMove: (leadId: string, newStage: string) => void
  isLoading: boolean
}

export function KanbanBoard({ leads, columns, onLeadMove, isLoading }: KanbanBoardProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) return

    const leadId = active.id as string
    const newStage = over.id as string

    // Verificar se é uma coluna válida
    const validColumns = columns.map(col => col.id)
    if (validColumns.includes(newStage)) {
      onLeadMove(leadId, newStage)
    }
  }

  if (isLoading) {
    return (
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {columns.map(column => (
          <div key={column.id} className="w-80 flex-shrink-0">
            <div className="bg-muted rounded-lg p-4 space-y-3">
              <div className="h-6 bg-muted-foreground/20 rounded animate-pulse"></div>
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-24 bg-muted-foreground/10 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {columns.map(column => {
          const columnLeads = leads.filter(lead => lead.stage === column.id)

          return (
            <KanbanColumn
              key={column.id}
              column={column}
              leads={columnLeads}
            />
          )
        })}
      </div>
    </DndContext>
  )
}

// src/components/kanban/lead-card.tsx
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, Phone, Mail } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface LeadCardProps {
  lead: Lead
}

export function LeadCard({ lead }: LeadCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const timeInStage = lead.stage_updated_at
    ? formatDistanceToNow(new Date(lead.stage_updated_at), {
        addSuffix: true,
        locale: ptBR
      })
    : 'Recém adicionado'

  const getQualificationColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="font-medium text-sm">{lead.name}</h3>
            <span className={`text-xs font-bold ${getQualificationColor(lead.qualification_score)}`}>
              {lead.qualification_score}%
            </span>
          </div>

          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Phone className="h-3 w-3" />
            <span>{lead.phone}</span>
          </div>

          {lead.email && (
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Mail className="h-3 w-3" />
              <span className="truncate">{lead.email}</span>
            </div>
          )}

          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{timeInStage}</span>
          </div>

          {lead.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {lead.tags.slice(0, 2).map(tag => (
                <span
                  key={tag}
                  className="px-1.5 py-0.5 bg-primary/10 text-primary text-xs rounded"
                >
                  {tag}
                </span>
              ))}
              {lead.tags.length > 2 && (
                <span className="px-1.5 py-0.5 bg-muted text-muted-foreground text-xs rounded">
                  +{lead.tags.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
```

## 📝 Critérios de Aceitação
- [ ] 6 colunas fixas conforme PRD
- [ ] Drag & drop funcionando corretamente
- [ ] Cards com informações essenciais
- [ ] Indicadores de tempo no estágio
- [ ] Filtros básicos funcionando
- [ ] Interface responsiva
- [ ] Estados de loading/empty
- [ ] Integração com dados mock

## 🔄 Fluxo de Implementação
1. **Instalar dependências DnD**
   ```bash
   npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
   ```

2. **Criar estrutura de pastas**
   ```bash
   mkdir -p src/{app/kanban,components/kanban,hooks}
   ```

3. **Implementar hook useKanban**
   - Gerenciar dados e estado
   - Implementar movimentação de leads

4. **Criar componentes Kanban**
   - KanbanBoard principal
   - KanbanColumn individual
   - LeadCard informativo
   - Filtros

5. **Implementar página Kanban**
   - Layout responsivo
   - Integração com componentes

6. **Testar sistema completo**
   - Drag & drop
   - Filtros
   - Responsividade

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Teste Drag & Drop:**
  - Input: Arrastar lead entre colunas
  - Expected: Lead movido, dados atualizados

- [ ] **Teste Filtros:**
  - Input: Aplicar filtros por data/origem
  - Expected: Leads filtrados corretamente

- [ ] **Teste Responsividade:**
  - Input: Redimensionar tela
  - Expected: Layout adaptando corretamente

### Casos de Borda
- [ ] Colunas vazias
- [ ] Múltiplos drag & drop simultâneos
- [ ] Leads com dados incompletos
- [ ] Filtros sem resultados

### Testes de Integração
- [ ] Integração com dados mock
- [ ] Integração com sidebar
- [ ] Performance com muitos leads

## 📌 Notas de Implementação
- Seguir exatamente os 6 estágios definidos no PRD
- Implementar validações de movimentação
- Usar dados mock realistas
- Otimizar performance do drag & drop
- Implementar acessibilidade

## 🔗 Referências
- [Documentação @dnd-kit](https://docs.dndkit.com/)
- [Design system do projeto](#)
- [Mockup do Kanban](#)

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