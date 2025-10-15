# [TASK-003] - Implementar Página de Login

## 📊 Metadata
- **Status:** 🔴 DRAFT
- **Implementação:** ⬜ NÃO INICIADO
- **Prioridade:** ALTA
- **Estimativa:** 4 horas
- **Sprint:** 1
- **Dependências:** TASK-001, TASK-002
- **Responsável:** [A DEFINIR]
- **Data Criação:** 2025-10-15
- **Última Atualização:** 2025-10-15

## 📋 Descrição
Criar página de login com formulário funcional, validações, integração com localStorage (MVP) e feedback visual para autenticação mock.

## 🎯 Objetivos
- [ ] Criar componente LoginForm reutilizável
- [ ] Implementar formulário com validações
- [ ] Integrar com serviço de autenticação mock
- [ ] Adicionar feedback de loading/erro
- [ ] Implementar "Lembrar-me" com localStorage
- [ ] Criar página de login responsiva
- [ ] Adicionar rota para página de login

## 💻 Especificações Técnicas

### Arquivos a Criar/Modificar
- `src/app/login/page.tsx` - Página de login
- `src/components/login-form.tsx` - Componente formulário
- `src/services/auth.ts` - Serviço de autenticação mock
- `src/hooks/use-auth.ts` - Hook de autenticação
- `src/app/layout.tsx` - Adicionar rota de login

### Tecnologias/Bibliotecas
- React Hook Form - Gerenciamento de formulário
- Zod - Validação de schema
- React Router - Navegação após login
- localStorage - Persistência de sessão

### Estrutura de Código Esperada
```typescript
// src/components/login-form.tsx
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/use-auth'

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  rememberMe: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    try {
      await login(data.email, data.password, data.rememberMe)
      // Redirecionamento automático via hook
    } catch (error) {
      console.error('Erro no login:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Login</CardTitle>
        <CardDescription>
          Entre com suas credenciais para acessar o sistema
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="rememberMe"
              {...register('rememberMe')}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <Label htmlFor="rememberMe" className="text-sm">
              Lembrar-me
            </Label>
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
```

## 📝 Critérios de Aceitação
- [ ] Campos email e senha funcionais
- [ ] Validação de email válido
- [ ] Senha mínimo 6 caracteres
- [ ] Botão desabilitado durante loading
- [ ] Mensagens de erro claras
- [ ] Redirecionamento após login bem-sucedido
- [ ] Dados salvos em localStorage quando "Lembrar-me" marcado
- [ ] Interface responsiva

## 🔄 Fluxo de Implementação
1. **Criar estrutura de pastas**
   ```bash
   mkdir -p src/{app/login,components,hooks,services}
   ```

2. **Implementar serviço de autenticação mock**
   - Criar `src/services/auth.ts`
   - Implementar login/logout mock
   - Integrar com localStorage

3. **Criar hook useAuth**
   - Gerenciar estado de autenticação
   - Implementar redirecionamento

4. **Implementar componente LoginForm**
   - Formulário com validações
   - Estados de loading e erro
   - Integração com hook useAuth

5. **Criar página de login**
   - Layout responsivo
   - Integração com LoginForm

6. **Configurar rota**
   - Adicionar rota `/login`
   - Configurar redirecionamentos

## 🧪 Checklist de Testes E2E

### Cenários de Teste
- [ ] **Login Bem-sucedido:**
  - Input: email: test@test.com, senha: 123456
  - Expected: Redireciona para /dashboard

- [ ] **Login com credenciais inválidas:**
  - Input: email: wrong@test.com, senha: wrong
  - Expected: Mensagem "Credenciais inválidas"

- [ ] **Validação de campos vazios:**
  - Input: campos vazios
  - Expected: Mensagens de campo obrigatório

- [ ] **Lembrar-me funcional:**
  - Input: Marcar checkbox "Lembrar-me"
  - Expected: Dados salvos em localStorage

### Casos de Borda
- [ ] Email sem @ mostra erro de formato
- [ ] Senha com menos de 6 caracteres
- [ ] Múltiplos cliques no botão submit
- [ ] Navegação com Enter no formulário

### Testes de Integração
- [ ] localStorage salva token corretamente
- [ ] Redirecionamento funciona
- [ ] Estado global atualizado após login

## 📌 Notas de Implementação
- Usar design system definido no projeto
- Seguir padrão de cores do mockup
- Implementar loading spinner durante autenticação
- Para MVP, usar timeout de 1s para simular API
- Criar dados mock para teste: test@test.com / 123456

## 🔗 Referências
- [Mockup da tela de login](#)
- [Documentação React Hook Form](https://react-hook-form.com/)
- [Documentação Zod](https://zod.dev/)
- [Padrão de autenticação do projeto](#)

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