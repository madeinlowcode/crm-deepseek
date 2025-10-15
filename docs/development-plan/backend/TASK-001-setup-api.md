# [TASK-001] - Setup do Mock API Service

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
Configurar Mock API Service para simular backend durante desenvolvimento do MVP. Implementar serviços mock para autenticação, leads, agendamentos e mensagens.

## 🎯 Objetivos
- [ ] Criar estrutura de serviços mock
- [ ] Implementar serviço de autenticação mock
- [ ] Implementar serviço de leads mock
- [ ] Implementar serviço de agendamentos mock
- [ ] Implementar serviço de mensagens mock
- [ ] Configurar localStorage como persistência
- [ ] Criar dados mock iniciais para teste

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `src/services/api.ts` - Serviço principal da API mock
- `src/services/auth.ts` - Serviço de autenticação
- `src/services/leads.ts` - Serviço de gestão de leads
- `src/services/appointments.ts` - Serviço de agendamentos
- `src/services/messages.ts` - Serviço de mensagens
- `src/types/api.ts` - Tipos TypeScript para API
- `src/data/mock-data.ts` - Dados mock iniciais

### Tecnologias/Bibliotecas
- localStorage - Persistência de dados
- TypeScript - Tipagem estática
- UUID - Geração de IDs únicos

### Estrutura de Código Esperada
```typescript
// src/services/api.ts
export class MockAPIService {
  private static instance: MockAPIService

  public static getInstance(): MockAPIService {
    if (!MockAPIService.instance) {
      MockAPIService.instance = new MockAPIService()
    }
    return MockAPIService.instance
  }

  // Métodos genéricos para localStorage
  private getItem<T>(key: string): T[] {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : []
    } catch (error) {
      console.error(`Erro ao ler ${key} do localStorage:`, error)
      return []
    }
  }

  private setItem<T>(key: string, data: T[]): void {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
      console.error(`Erro ao salvar ${key} no localStorage:`, error)
    }
  }

  // Métodos CRUD genéricos
  async create<T>(key: string, data: Omit<T, 'id'>): Promise<T> {
    const items = this.getItem<T>(key)
    const newItem = {
      ...data,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    } as T

    items.push(newItem)
    this.setItem(key, items)
    return newItem
  }

  async read<T>(key: string, id?: string): Promise<T | T[]> {
    const items = this.getItem<T>(key)
    if (id) {
      return items.find(item => (item as any).id === id) as T
    }
    return items
  }

  async update<T>(key: string, id: string, data: Partial<T>): Promise<T | null> {
    const items = this.getItem<T>(key)
    const index = items.findIndex(item => (item as any).id === id)

    if (index !== -1) {
      items[index] = { ...items[index], ...data, updated_at: new Date().toISOString() }
      this.setItem(key, items)
      return items[index]
    }

    return null
  }

  async delete<T>(key: string, id: string): Promise<boolean> {
    const items = this.getItem<T>(key)
    const filteredItems = items.filter(item => (item as any).id !== id)

    if (filteredItems.length !== items.length) {
      this.setItem(key, filteredItems)
      return true
    }

    return false
  }
}

// src/services/auth.ts
export class AuthService {
  private api = MockAPIService.getInstance()
  private readonly USERS_KEY = 'crm_users'
  private readonly SESSION_KEY = 'crm_session'

  async login(email: string, password: string, rememberMe?: boolean): Promise<{ user: User; token: string }> {
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 1000))

    const users = this.api.read<User>(this.USERS_KEY) as User[]
    const user = users.find(u => u.email === email && u.password === password)

    if (!user) {
      throw new Error('Credenciais inválidas')
    }

    const token = btoa(JSON.stringify({ userId: user.id, timestamp: Date.now() }))

    // Salvar sessão
    const session = { user, token, rememberMe }
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session))

    return { user, token }
  }

  async logout(): Promise<void> {
    localStorage.removeItem(this.SESSION_KEY)
  }

  getCurrentUser(): User | null {
    const session = localStorage.getItem(this.SESSION_KEY)
    return session ? JSON.parse(session).user : null
  }

  isAuthenticated(): boolean {
    return !!this.getCurrentUser()
  }
}
```

## 📝 Critérios de Aceitação
- [ ] Serviços mock funcionando corretamente
- [ ] CRUD básico implementado para todas as entidades
- [ ] Dados persistindo em localStorage
- [ ] Autenticação mock funcionando
- [ ] Tipos TypeScript definidos corretamente
- [ ] Sem erros de console
- [ ] Dados mock iniciais carregados

## 🔄 Fluxo de Implementação
1. **Criar estrutura de pastas**
   ```bash
   mkdir -p src/{services,types,data}
   ```

2. **Definir tipos TypeScript**
   - Criar `src/types/api.ts` com interfaces
   - Definir tipos User, Lead, Appointment, Message

3. **Implementar MockAPIService**
   - Classe principal com métodos CRUD
   - Integração com localStorage

4. **Implementar serviços específicos**
   - AuthService para autenticação
   - LeadService para gestão de leads
   - AppointmentService para agendamentos
   - MessageService para mensagens

5. **Criar dados mock iniciais**
   - Usuários de teste
   - Leads de exemplo
   - Agendamentos mock

6. **Testar serviços**
   - Verificar CRUD operations
   - Testar persistência

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Teste Autenticação:**
  - Input: Login com credenciais válidas
  - Expected: Sessão criada, usuário retornado

- [ ] **Teste CRUD Leads:**
  - Input: Criar, ler, atualizar, deletar lead
  - Expected: Operações funcionando, dados persistidos

- [ ] **Teste Persistência:**
  - Input: Recarregar página após operações
  - Expected: Dados mantidos no localStorage

### Casos de Borda
- [ ] localStorage cheio ou indisponível
- [ ] Dados corrompidos no localStorage
- [ ] Operações com IDs inválidos
- [ ] Concorrência em operações (simulada)

### Testes de Integração
- [ ] Integração com frontend
- [ ] Compatibilidade com TypeScript
- [ ] Performance com grandes volumes de dados

## 📌 Notas de Implementação
- Usar estrutura singleton para MockAPIService
- Implementar tratamento de erros robusto
- Adicionar delays para simular latência de API
- Criar dados mock realistas para testes
- Documentar métodos e tipos

## 🔗 Referências
- [Estrutura de dados definida no PRD](#)
- [Documentação localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Padrões de API REST](#)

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