# [TASK-002] - Implementar Models e Estrutura de Dados

## 📊 Metadata
- **Status:** 🔴 DRAFT
- **Implementação:** ⬜ NÃO INICIADO
- **Prioridade:** ALTA
- **Estimativa:** 4 horas
- **Sprint:** 1
- **Dependências:** TASK-001
- **Responsável:** [A DEFINIR]
- **Data Criação:** 2025-10-15
- **Última Atualização:** 2025-10-15

## 📋 Descrição
Definir e implementar modelos de dados TypeScript para todas as entidades do sistema, seguindo a estrutura definida no PRD. Criar serviços específicos para cada entidade.

## 🎯 Objetivos
- [ ] Definir tipos TypeScript para todas as entidades
- [ ] Implementar modelos de dados (User, Lead, Appointment, Message)
- [ ] Criar serviços específicos para cada entidade
- [ ] Implementar validações de dados
- [ ] Criar dados mock iniciais realistas
- [ ] Testar estrutura de dados completa

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `src/types/api.ts` - Tipos principais da aplicação
- `src/models/user.ts` - Modelo de usuário
- `src/models/lead.ts` - Modelo de lead
- `src/models/appointment.ts` - Modelo de agendamento
- `src/models/message.ts` - Modelo de mensagem
- `src/data/mock-data.ts` - Dados mock iniciais
- `src/services/validation.ts` - Validações de dados

### Tecnologias/Bibliotecas
- TypeScript - Tipagem estática
- Zod - Validação de schemas
- UUID - Geração de IDs únicos

### Estrutura de Código Esperada
```typescript
// src/types/api.ts
export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'seller' | 'manager'
  status: 'available' | 'busy' | 'offline'
  created_at: string
  updated_at?: string
}

export interface Lead {
  id: string
  name: string
  phone: string
  email?: string
  origin: 'advertisement' | 'website' | 'referral' | 'other'
  stage: 'new_lead' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'converted'
  qualification_score: number // 0-100
  seller_id?: string
  tags: string[]
  notes?: string
  created_at: string
  updated_at?: string
  stage_updated_at?: string
  last_message_at?: string
}

export interface Appointment {
  id: string
  lead_id: string
  seller_id: string
  title: string
  description?: string
  date: string
  duration: number // minutos
  service_type: 'consultation' | 'follow_up' | 'presentation' | 'other'
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled'
  google_calendar_event_id?: string
  reminder_sent: boolean
  created_at: string
  updated_at?: string
}

export interface Message {
  id: string
  lead_id: string
  seller_id?: string
  content: string
  sender: 'lead' | 'seller' | 'system'
  type: 'text' | 'template' | 'follow_up'
  status: 'sent' | 'delivered' | 'read' | 'failed'
  template_id?: string
  whatsapp_message_id?: string
  timestamp: string
}

export interface Settings {
  company_name: string
  follow_up_sequences: {
    follow_up_1: number[] // horas após contato
    follow_up_2: number[]
  }
  business_hours: {
    start: string // "09:00"
    end: string   // "18:00"
  }
  timezone: string
}

// src/models/lead.ts
export class LeadModel {
  static validate(data: Partial<Lead>): { isValid: boolean; errors: string[] } {
    const errors: string[] = []

    if (data.name && data.name.length < 2) {
      errors.push('Nome deve ter pelo menos 2 caracteres')
    }

    if (data.phone && !/^\+?[\d\s-()]+$/.test(data.phone)) {
      errors.push('Telefone deve conter apenas números e caracteres válidos')
    }

    if (data.qualification_score && (data.qualification_score < 0 || data.qualification_score > 100)) {
      errors.push('Score de qualificação deve estar entre 0 e 100')
    }

    const validStages = ['new_lead', 'contacted', 'qualified', 'proposal', 'negotiation', 'converted']
    if (data.stage && !validStages.includes(data.stage)) {
      errors.push('Estágio inválido')
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }

  static calculateQualificationScore(lead: Partial<Lead>): number {
    let score = 50 // base score

    // Fatores de qualificação
    if (lead.email) score += 10
    if (lead.origin === 'website') score += 15
    if (lead.origin === 'referral') score += 20
    if (lead.tags && lead.tags.includes('urgent')) score += 25

    return Math.min(100, Math.max(0, score))
  }

  static canMoveToStage(currentStage: string, targetStage: string): boolean {
    const stageOrder = ['new_lead', 'contacted', 'qualified', 'proposal', 'negotiation', 'converted']

    const currentIndex = stageOrder.indexOf(currentStage)
    const targetIndex = stageOrder.indexOf(targetStage)

    // Permite mover para estágios subsequentes ou retroceder um estágio
    return targetIndex >= currentIndex || targetIndex === currentIndex - 1
  }
}

// src/data/mock-data.ts
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Carlos Silva',
    email: 'carlos@empresa.com',
    role: 'seller',
    status: 'available',
    created_at: '2025-10-01T09:00:00Z'
  },
  {
    id: '2',
    name: 'Ana Costa',
    email: 'ana@empresa.com',
    role: 'manager',
    status: 'available',
    created_at: '2025-10-01T09:00:00Z'
  }
]

export const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'João Santos',
    phone: '+5511999999999',
    email: 'joao.santos@email.com',
    origin: 'advertisement',
    stage: 'new_lead',
    qualification_score: 85,
    seller_id: '1',
    tags: ['urgent', 'high_value'],
    notes: 'Interessado em colchão premium',
    created_at: '2025-10-15T10:00:00Z',
    last_message_at: '2025-10-15T10:05:00Z'
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    phone: '+5511988888888',
    origin: 'website',
    stage: 'contacted',
    qualification_score: 60,
    tags: ['follow_up'],
    created_at: '2025-10-14T14:30:00Z',
    stage_updated_at: '2025-10-15T09:00:00Z',
    last_message_at: '2025-10-14T15:00:00Z'
  }
]
```

## 📝 Critérios de Aceitação
- [ ] Todos os tipos TypeScript definidos corretamente
- [ ] Modelos com validações implementadas
- [ ] Dados mock realistas criados
- [ ] Serviços específicos para cada entidade
- [ ] Validações funcionando
- [ ] Sem erros de tipo TypeScript
- [ ] Estrutura compatível com PRD

## 🔄 Fluxo de Implementação
1. **Definir tipos principais**
   - Criar `src/types/api.ts`
   - Definir interfaces para todas as entidades

2. **Implementar modelos**
   - Criar classes de modelo para cada entidade
   - Implementar validações específicas
   - Adicionar métodos utilitários

3. **Criar dados mock**
   - Gerar dados realistas para testes
   - Cobrir diferentes cenários

4. **Implementar validações**
   - Criar serviço de validação
   - Implementar schemas Zod

5. **Testar estrutura**
   - Verificar tipos TypeScript
   - Testar validações
   - Validar dados mock

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Teste Validação Lead:**
  - Input: Lead com dados válidos/inválidos
  - Expected: Validação retorna resultado correto

- [ ] **Teste Cálculo Score:**
  - Input: Lead com diferentes características
  - Expected: Score calculado corretamente

- [ ] **Teste Transição de Estágio:**
  - Input: Tentativa de mover lead entre estágios
  - Expected: Permissões validadas corretamente

### Casos de Borda
- [ ] Dados com campos obrigatórios faltando
- [ ] Valores fora dos limites (ex: score > 100)
- [ ] Estágios inválidos
- [ ] Datas inválidas

### Testes de Integração
- [ ] Compatibilidade com MockAPIService
- [ ] Integração com frontend
- [ ] Performance com grandes volumes

## 📌 Notas de Implementação
- Seguir exatamente a estrutura definida no PRD
- Implementar validações robustas
- Criar dados mock realistas para testes
- Documentar tipos e métodos
- Preparar para migração futura para backend real

## 🔗 Referências
- [Estrutura de dados definida no PRD](#)
- [Documentação TypeScript](https://www.typescriptlang.org/docs/)
- [Documentação Zod](https://zod.dev/)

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