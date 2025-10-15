# [TASK-002] - Implementar Componentes Base UI

## 📊 Metadata
- **Status:** 🔴 DRAFT
- **Implementação:** ⬜ NÃO INICIADO
- **Prioridade:** ALTA
- **Estimativa:** 6 horas
- **Sprint:** 1
- **Dependências:** TASK-001
- **Responsável:** [A DEFINIR]
- **Data Criação:** 2025-10-15
- **Última Atualização:** 2025-10-15

## 📋 Descrição
Implementar componentes base do shadcn/ui conforme design system definido no PRD. Criar componentes fundamentais para construção da interface.

## 🎯 Objetivos
- [ ] Configurar shadcn/ui no projeto
- [ ] Implementar componentes Button com múltiplas variantes
- [ ] Implementar componentes Card para containers
- [ ] Implementar componentes Input para formulários
- [ ] Implementar componentes Avatar para usuários
- [ ] Implementar utilitários (utils.ts, cn)
- [ ] Testar todos os componentes criados

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `components.json` - Configuração shadcn/ui
- `src/lib/utils.ts` - Utilitários (cn, clsx, tailwind-merge)
- `src/components/ui/button.tsx` - Componente Button
- `src/components/ui/card.tsx` - Componente Card
- `src/components/ui/input.tsx` - Componente Input
- `src/components/ui/avatar.tsx` - Componente Avatar
- `src/components/ui/label.tsx` - Componente Label
- `src/components/ui/dropdown-menu.tsx` - Dropdown Menu
- `src/components/ui/tooltip.tsx` - Tooltip

### Tecnologias/Bibliotecas
- shadcn/ui - Sistema de componentes
- Radix UI - Primitivos acessíveis
- clsx - Utilitário para classes condicionais
- tailwind-merge - Merge de classes Tailwind
- class-variance-authority - Gerenciamento de variantes

### Estrutura de Código Esperada
```typescript
// src/components/ui/button.tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "underline-offset-4 hover:underline text-primary",
      },
      size: {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-3 rounded-md",
        lg: "h-11 px-8 rounded-md",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

## 📝 Critérios de Aceitação
- [ ] Todos os componentes renderizando corretamente
- [ ] Variantes funcionando conforme especificado
- [ ] Acessibilidade implementada (Radix UI)
- [ ] Responsividade adequada
- [ ] Sem erros de console
- [ ] Integração com TailwindCSS funcionando
- [ ] Utilitários (cn) funcionando corretamente

## 🔄 Fluxo de Implementação
1. **Configurar shadcn/ui**
   ```bash
   npx shadcn@latest init
   ```

2. **Adicionar componentes base**
   ```bash
   npx shadcn@latest add button
   npx shadcn@latest add card
   npx shadcn@latest add input
   npx shadcn@latest add avatar
   npx shadcn@latest add label
   npx shadcn@latest add dropdown-menu
   npx shadcn@latest add tooltip
   ```

3. **Implementar utilitários**
   - Criar `src/lib/utils.ts` com cn function
   - Configurar clsx e tailwind-merge

4. **Testar componentes**
   - Criar página de teste para visualizar todos os componentes
   - Verificar variantes e estados

5. **Ajustar tema e cores**
   - Configurar tema no tailwind.config.ts
   - Definir palette de cores do projeto

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Teste Button:** Todas as variantes funcionando
  - Input: Clicar em botões com diferentes variantes
  - Expected: Comportamento visual correto, sem erros

- [ ] **Teste Input:** Campos de formulário funcionais
  - Input: Digitar texto em inputs
  - Expected: Texto visível, foco funcionando

- [ ] **Teste Card:** Containers renderizando conteúdo
  - Input: Adicionar conteúdo dentro de cards
  - Expected: Layout correto, espaçamento adequado

### Casos de Borda
- [ ] Componentes com conteúdo muito longo
- [ ] Estados disabled nos componentes
- [ ] Estados de loading
- [ ] Responsividade em diferentes tamanhos de tela

### Testes de Integração
- [ ] Integração shadcn/ui + TailwindCSS
- [ ] Integração com Radix UI primitives
- [ ] Funcionamento dos utilitários (cn)

## 📌 Notas de Implementação
- Seguir design system definido no PRD
- Manter consistência visual entre componentes
- Implementar acessibilidade desde o início
- Documentar props e variantes dos componentes
- Usar tokens de design consistentes

## 🔗 Referências
- [Documentação shadcn/ui](https://ui.shadcn.com/)
- [Documentação Radix UI](https://www.radix-ui.com/)
- [Design system do projeto no PRD](#)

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