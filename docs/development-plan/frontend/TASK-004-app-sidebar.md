# [TASK-004] - Implementar App Sidebar

## 📊 Metadata
- **Status:** 🔴 DRAFT
- **Implementação:** ⬜ NÃO INICIADO
- **Prioridade:** ALTA
- **Estimativa:** 5 horas
- **Sprint:** 1
- **Dependências:** TASK-001, TASK-002, TASK-003
- **Responsável:** [A DEFINIR]
- **Data Criação:** 2025-10-15
- **Última Atualização:** 2025-10-15

## 📋 Descrição
Criar sidebar de navegação principal da aplicação com menu responsivo, indicadores de status e integração com sistema de autenticação.

## 🎯 Objetivos
- [ ] Criar componente AppSidebar responsivo
- [ ] Implementar navegação entre páginas principais
- [ ] Adicionar indicadores de status do usuário
- [ ] Implementar collapse/expand da sidebar
- [ ] Integrar com sistema de autenticação
- [ ] Adicionar menu de usuário com logout
- [ ] Implementar estados ativos/inativos nos itens de menu

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `src/components/app-sidebar.tsx` - Componente sidebar principal
- `src/components/ui/sheet.tsx` - Sheet para mobile (shadcn)
- `src/components/ui/separator.tsx` - Separador (shadcn)
- `src/hooks/use-mobile.ts` - Hook para detectar mobile
- `src/app/layout.tsx` - Integrar sidebar no layout principal

### Tecnologias/Bibliotecas
- Radix UI Sheet - Sidebar mobile
- Lucide React - Ícones
- React Router - Navegação
- TailwindCSS - Estilização responsiva

### Estrutura de Código Esperada
```typescript
// src/components/app-sidebar.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Calendar,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/hooks/use-auth'
import { useMobile } from '@/hooks/use-mobile'

const menuItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/kanban', icon: Users, label: 'Leads' },
  { href: '/calendar', icon: Calendar, label: 'Agenda' },
  { href: '/messages', icon: MessageSquare, label: 'Mensagens' },
  { href: '/settings', icon: Settings, label: 'Configurações' },
]

export function AppSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const isMobile = useMobile()

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-background border-r">
      {/* Header */}
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">CRM</span>
          </div>
          <span className="font-semibold">SalesAuto</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => isMobile && setIsOpen(false)}
              className={`flex items-center space-x-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="border-t p-4">
        <div className="flex items-center space-x-3 mb-4">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
            <span className="text-xs font-medium">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {user?.name || 'Usuário'}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user?.email || 'user@example.com'}
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full justify-start"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sair
        </Button>
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <SidebarContent />
    </div>
  )
}
```

## 📝 Critérios de Aceitação
- [ ] Sidebar funcional em desktop e mobile
- [ ] Navegação entre páginas funcionando
- [ ] Indicador visual de página ativa
- [ ] Menu de usuário com logout funcional
- [ ] Collapse/expand funcionando (se aplicável)
- [ ] Responsividade adequada
- [ ] Integração com autenticação
- [ ] Sem erros de console

## 🔄 Fluxo de Implementação
1. **Adicionar componentes shadcn necessários**
   ```bash
   npx shadcn@latest add sheet
   npx shadcn@latest add separator
   ```

2. **Implementar hook useMobile**
   - Detectar tamanho de tela
   - Retornar boolean para mobile/desktop

3. **Criar componente AppSidebar**
   - Implementar estrutura desktop
   - Implementar versão mobile com Sheet
   - Adicionar navegação

4. **Integrar com layout principal**
   - Adicionar sidebar ao layout
   - Configurar roteamento

5. **Testar responsividade**
   - Verificar funcionamento em diferentes tamanhos
   - Testar navegação mobile

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Navegação Desktop:**
  - Input: Clicar em itens do menu
  - Expected: Navegação para página correta, indicador ativo

- [ ] **Navegação Mobile:**
  - Input: Abrir menu mobile, clicar em itens
  - Expected: Menu fecha após clique, navegação funciona

- [ ] **Logout:**
  - Input: Clicar em "Sair"
  - Expected: Redireciona para login, limpa sessão

### Casos de Borda
- [ ] Sidebar em telas muito pequenas
- [ ] Navegação com usuário não autenticado
- [ ] Nomes de usuário muito longos
- [ ] Transição entre mobile e desktop

### Testes de Integração
- [ ] Integração com sistema de autenticação
- [ ] Integração com roteamento Next.js
- [ ] Integração com layout principal

## 📌 Notas de Implementação
- Seguir design system do projeto
- Manter consistência visual com outros componentes
- Implementar acessibilidade (ARIA labels)
- Otimizar performance em mobile
- Usar ícones Lucide React

## 🔗 Referências
- [Documentação Radix UI Sheet](https://www.radix-ui.com/primitives/docs/components/sheet)
- [Documentação Lucide React](https://lucide.dev/)
- [Design system do projeto](#)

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