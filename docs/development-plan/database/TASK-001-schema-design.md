# [TASK-001] - Design do Schema localStorage

## 📊 Metadata
- **Status:** 🔴 DRAFT
- **Implementação:** ⬜ NÃO INICIADO
- **Prioridade:** ALTA
- **Estimativa:** 3 horas
- **Sprint:** 1
- **Dependências:** NENHUMA
- **Responsável:** [A DEFINIR]
- **Data Criação:** 2025-10-15
- **Última Atualização:** 2025-10-15

## 📋 Descrição
Projetar e implementar schema de dados para localStorage seguindo estrutura definida no PRD. Criar sistema de chaves, índices e relações entre entidades.

## 🎯 Objetivos
- [ ] Definir estrutura de chaves do localStorage
- [ ] Implementar sistema de índices para busca eficiente
- [ ] Criar relações entre entidades (leads → messages, etc)
- [ ] Implementar sistema de versionamento de dados
- [ ] Criar utilitários para migração de dados
- [ ] Documentar schema completo

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `src/database/schema.ts` - Definição do schema
- `src/database/indices.ts` - Sistema de índices
- `src/database/migration.ts` - Utilitários de migração
- `src/database/utils.ts` - Utilitários gerais
- `src/database/constants.ts` - Constantes do schema

### Tecnologias/Bibliotecas
- localStorage - Armazenamento
- TypeScript - Tipagem
- UUID - Geração de IDs

### Estrutura de Código Esperada
```typescript
// src/database/constants.ts
export const DATABASE_KEYS = {
  // Entidades principais
  USERS: 'crm_users',
  LEADS: 'crm_leads',
  APPOINTMENTS: 'crm_appointments',
  MESSAGES: 'crm_messages',
  SETTINGS: 'crm_settings',

  // Índices
  LEADS_BY_STAGE: 'crm_leads_by_stage',
  LEADS_BY_SELLER: 'crm_leads_by_seller',
  APPOINTMENTS_BY_DATE: 'crm_appointments_by_date',
  MESSAGES_BY_LEAD: 'crm_messages_by_lead',

  // Metadados
  SCHEMA_VERSION: 'crm_schema_version',
  LAST_SYNC: 'crm_last_sync'
} as const

// src/database/schema.ts
export interface DatabaseSchema {
  version: string
  entities: {
    users: User[]
    leads: Lead[]
    appointments: Appointment[]
    messages: Message[]
    settings: Settings
  }
  indices: {
    leads_by_stage: Record<string, string[]> // stage -> lead_ids
    leads_by_seller: Record<string, string[]> // seller_id -> lead_ids
    appointments_by_date: Record<string, string[]> // YYYY-MM-DD -> appointment_ids
    messages_by_lead: Record<string, string[]> // lead_id -> message_ids
  }
}

export class DatabaseSchemaManager {
  private static readonly CURRENT_VERSION = '1.0.0'

  static initialize(): void {
    const currentVersion = localStorage.getItem(DATABASE_KEYS.SCHEMA_VERSION)

    if (!currentVersion) {
      this.createInitialSchema()
    } else if (currentVersion !== this.CURRENT_VERSION) {
      this.migrateSchema(currentVersion, this.CURRENT_VERSION)
    }
  }

  private static createInitialSchema(): void {
    const initialSchema: DatabaseSchema = {
      version: this.CURRENT_VERSION,
      entities: {
        users: [],
        leads: [],
        appointments: [],
        messages: [],
        settings: {
          company_name: 'Minha Empresa',
          follow_up_sequences: {
            follow_up_1: [24, 48, 72], // horas
            follow_up_2: [24, 72, 168]
          },
          business_hours: {
            start: '09:00',
            end: '18:00'
          },
          timezone: 'America/Sao_Paulo'
        }
      },
      indices: {
        leads_by_stage: {},
        leads_by_seller: {},
        appointments_by_date: {},
        messages_by_lead: {}
      }
    }

    // Salvar entidades individuais
    Object.entries(initialSchema.entities).forEach(([key, data]) => {
      localStorage.setItem(`crm_${key}`, JSON.stringify(data))
    })

    // Salvar índices
    Object.entries(initialSchema.indices).forEach(([key, data]) => {
      localStorage.setItem(`crm_${key}`, JSON.stringify(data))
    })

    localStorage.setItem(DATABASE_KEYS.SCHEMA_VERSION, this.CURRENT_VERSION)
  }

  private static migrateSchema(fromVersion: string, toVersion: string): void {
    console.log(`Migrando schema de ${fromVersion} para ${toVersion}`)

    // Implementar migrações específicas conforme necessário
    // Por enquanto, apenas atualizar versão
    localStorage.setItem(DATABASE_KEYS.SCHEMA_VERSION, toVersion)
  }

  static getSchemaVersion(): string {
    return localStorage.getItem(DATABASE_KEYS.SCHEMA_VERSION) || 'unknown'
  }
}

// src/database/indices.ts
export class DatabaseIndices {
  static updateLeadIndices(lead: Lead): void {
    // Atualizar índice por estágio
    const stageIndex = this.getIndex(DATABASE_KEYS.LEADS_BY_STAGE)

    // Remover de todos os estágios anteriores
    Object.keys(stageIndex).forEach(stage => {
      stageIndex[stage] = stageIndex[stage].filter(id => id !== lead.id)
    })

    // Adicionar ao estágio atual
    if (!stageIndex[lead.stage]) {
      stageIndex[lead.stage] = []
    }
    stageIndex[lead.stage].push(lead.id)

    this.saveIndex(DATABASE_KEYS.LEADS_BY_STAGE, stageIndex)

    // Atualizar índice por vendedor
    if (lead.seller_id) {
      const sellerIndex = this.getIndex(DATABASE_KEYS.LEADS_BY_SELLER)

      // Remover de todos os vendedores anteriores
      Object.keys(sellerIndex).forEach(sellerId => {
        sellerIndex[sellerId] = sellerIndex[sellerId].filter(id => id !== lead.id)
      })

      // Adicionar ao vendedor atual
      if (!sellerIndex[lead.seller_id]) {
        sellerIndex[lead.seller_id] = []
      }
      sellerIndex[lead.seller_id].push(lead.id)

      this.saveIndex(DATABASE_KEYS.LEADS_BY_SELLER, sellerIndex)
    }
  }

  static getLeadsByStage(stage: string): string[] {
    const index = this.getIndex(DATABASE_KEYS.LEADS_BY_STAGE)
    return index[stage] || []
  }

  static getLeadsBySeller(sellerId: string): string[] {
    const index = this.getIndex(DATABASE_KEYS.LEADS_BY_SELLER)
    return index[sellerId] || []
  }

  private static getIndex(key: string): Record<string, string[]> {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : {}
  }

  private static saveIndex(key: string, index: Record<string, string[]>): void {
    localStorage.setItem(key, JSON.stringify(index))
  }
}
```

## 📝 Critérios de Aceitação
- [ ] Schema inicial criado corretamente
- [ ] Sistema de índices funcionando
- [ ] Migração de schema implementada
- [ ] Relações entre entidades estabelecidas
- [ ] Dados persistindo corretamente
- [ ] Buscas por índices eficientes
- [ ] Versionamento funcionando

## 🔄 Fluxo de Implementação
1. **Definir estrutura de chaves**
   - Criar `src/database/constants.ts`
   - Definir todas as chaves do localStorage

2. **Implementar schema manager**
   - Criar `src/database/schema.ts`
   - Implementar inicialização e migração

3. **Implementar sistema de índices**
   - Criar `src/database/indices.ts`
   - Implementar índices para buscas rápidas

4. **Criar utilitários**
   - Implementar migração de dados
   - Criar backup/restore

5. **Testar schema completo**
   - Verificar inicialização
   - Testar índices
   - Validar migração

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Teste Inicialização:**
  - Input: localStorage vazio
  - Expected: Schema criado com dados iniciais

- [ ] **Teste Índices:**
  - Input: Criar/atualizar lead
  - Expected: Índices atualizados automaticamente

- [ ] **Teste Busca:**
  - Input: Buscar leads por estágio
  - Expected: Resultados rápidos via índices

### Casos de Borda
- [ ] localStorage cheio
- [ ] Dados corrompidos
- [ ] Migração entre versões incompatíveis
- [ ] Índices desatualizados

### Testes de Integração
- [ ] Integração com MockAPIService
- [ ] Compatibilidade com frontend
- [ ] Performance com grandes volumes

## 📌 Notas de Implementação
- Seguir exatamente estrutura definida no PRD
- Implementar índices para otimizar buscas
- Preparar para migração futura para banco real
- Documentar schema completo
- Implementar tratamento de erros robusto

## 🔗 Referências
- [Estrutura de dados definida no PRD](#)
- [Documentação localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Padrões de design de banco](#)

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