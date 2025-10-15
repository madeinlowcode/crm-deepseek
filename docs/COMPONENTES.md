# Documentação de Componentes

## 📦 Visão Geral dos Componentes

Este documento descreve todos os componentes disponíveis no sistema CRM, suas props, variantes e casos de uso.

## 🎯 Componentes de UI (shadcn/ui)

### Button (`src/components/ui/button.tsx`)

**Descrição**: Componente de botão com múltiplas variantes e tamanhos.

**Props**:
```tsx
interface ButtonProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'sm' | 'default' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
  asChild?: boolean;
  className?: string;
  // Todas as props padrão de button HTML
}
```

**Variantes**:
- `default` - Botão primário
- `destructive` - Ações destrutivas (vermelho)
- `outline` - Contorno com fundo transparente
- `secondary` - Botão secundário
- `ghost` - Botão transparente
- `link` - Estilo de link

**Tamanhos**:
- `sm` - Pequeno
- `default` - Padrão
- `lg` - Grande
- `icon` - Botão quadrado para ícones

**Exemplo**:
```tsx
<Button variant="default" size="lg">
  <PlusIcon className="w-4 h-4" />
  Adicionar Cliente
</Button>
```

### Card (`src/components/ui/card.tsx`)

**Descrição**: Container para agrupar conteúdo relacionado.

**Subcomponentes**:
- `Card` - Container principal
- `CardHeader` - Cabeçalho do card
- `CardTitle` - Título do card
- `CardDescription` - Descrição do card
- `CardContent` - Conteúdo principal
- `CardFooter` - Rodapé do card

**Exemplo**:
```tsx
<Card>
  <CardHeader>
    <CardTitle>Informações do Cliente</CardTitle>
    <CardDescription>Detalhes do perfil do cliente</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Conteúdo aqui</p>
  </CardContent>
  <CardFooter>
    <Button>Salvar</Button>
  </CardFooter>
</Card>
```

### Input (`src/components/ui/input.tsx`)

**Descrição**: Campo de entrada de texto.

**Props**:
```tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
```

**Exemplo**:
```tsx
<Input
  type="email"
  placeholder="Digite seu email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

### Sidebar (`src/components/ui/sidebar.tsx`)

**Descrição**: Sistema de sidebar colapsível.

**Subcomponentes**:
- `SidebarProvider` - Provider do contexto
- `Sidebar` - Container principal
- `SidebarHeader` - Cabeçalho
- `SidebarContent` - Conteúdo
- `SidebarFooter` - Rodapé
- `SidebarInset` - Área principal
- `SidebarTrigger` - Botão de toggle
- `SidebarRail` - Indicador visual

**Exemplo**:
```tsx
<SidebarProvider>
  <AppSidebar />
  <SidebarInset>
    <header>
      <SidebarTrigger />
      {/* Conteúdo principal */}
    </header>
  </SidebarInset>
</SidebarProvider>
```

### Avatar (`src/components/ui/avatar.tsx`)

**Descrição**: Componente para exibir avatares de usuários.

**Subcomponentes**:
- `Avatar` - Container
- `AvatarImage` - Imagem do avatar
- `AvatarFallback` - Fallback quando não há imagem

**Exemplo**:
```tsx
<Avatar>
  <AvatarImage src="/avatar.jpg" alt="Usuário" />
  <AvatarFallback>US</AvatarFallback>
</Avatar>
```

### Dropdown Menu (`src/components/ui/dropdown-menu.tsx`)

**Descrição**: Menu suspenso para ações.

**Subcomponentes**:
- `DropdownMenu` - Container
- `DropdownMenuTrigger` - Gatilho
- `DropdownMenuContent` - Conteúdo
- `DropdownMenuItem` - Item do menu
- `DropdownMenuSeparator` - Separador

**Exemplo**:
```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Ações</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Editar</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Excluir</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### Tooltip (`src/components/ui/tooltip.tsx`)

**Descrição**: Dica informativa que aparece ao hover.

**Subcomponentes**:
- `TooltipProvider` - Provider
- `Tooltip` - Container
- `TooltipTrigger` - Gatilho
- `TooltipContent` - Conteúdo

**Exemplo**:
```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Ação</Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Descrição da ação</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

### Separator (`src/components/ui/separator.tsx`)

**Descrição**: Linha separadora visual.

**Props**:
```tsx
interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical';
  decorative?: boolean;
}
```

**Exemplo**:
```tsx
<div>
  <p>Conteúdo acima</p>
  <Separator />
  <p>Conteúdo abaixo</p>
</div>
```

### Field (`src/components/ui/field.tsx`)

**Descrição**: Sistema de campos de formulário.

**Subcomponentes**:
- `FieldGroup` - Grupo de campos
- `Field` - Campo individual
- `FieldLabel` - Label do campo
- `FieldDescription` - Descrição
- `FieldSeparator` - Separador

**Exemplo**:
```tsx
<FieldGroup>
  <Field>
    <FieldLabel htmlFor="email">Email</FieldLabel>
    <Input id="email" type="email" />
  </Field>
  <FieldSeparator />
</FieldGroup>
```

## 🏗️ Componentes de Aplicação

### AppSidebar (`src/components/app-sidebar.tsx`)

**Descrição**: Sidebar principal da aplicação.

**Props**:
```tsx
interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {}
```

**Estrutura**:
- Header com TeamSwitcher
- Conteúdo com NavMain e NavProjects
- Footer com NavUser

**Dados de Exemplo**:
```tsx
const data = {
  user: { name: "shadcn", email: "m@example.com", avatar: "/avatars/shadcn.jpg" },
  teams: [/* array de times */],
  navMain: [/* array de navegação */],
  projects: [/* array de projetos */]
}
```

### LoginForm (`src/components/login-form.tsx`)

**Descrição**: Formulário de autenticação.

**Props**:
```tsx
interface LoginFormProps extends React.ComponentProps<"div"> {}
```

**Funcionalidades**:
- Campos de email e senha
- Validação de formulário
- Login social (Google, Apple)
- Links para recuperação de senha

### NavMain (`src/components/nav-main.tsx`)

**Descrição**: Navegação principal da sidebar.

**Props**:
```tsx
interface NavMainProps {
  items: Array<{
    title: string;
    url: string;
    icon: LucideIcon;
    isActive?: boolean;
    items?: Array<{ title: string; url: string }>;
  }>;
}
```

### NavUser (`src/components/nav-user.tsx`)

**Descrição**: Componente de perfil do usuário.

**Props**:
```tsx
interface NavUserProps {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}
```

### TeamSwitcher (`src/components/team-switcher.tsx`)

**Descrição**: Seletor de equipes/organizações.

**Props**:
```tsx
interface TeamSwitcherProps {
  teams: Array<{
    name: string;
    logo: LucideIcon;
    plan: string;
  }>;
}
```

## 🎨 Utilitários

### cn (`src/lib/utils.ts`)

**Descrição**: Função utilitária para combinar classes Tailwind.

**Uso**:
```tsx
import { cn } from "@/lib/utils";

const className = cn(
  "base-class",
  condition && "conditional-class",
  variant === "primary" ? "primary-class" : "secondary-class"
);
```

### useMobile (`src/hooks/use-mobile.ts`)

**Descrição**: Hook para detectar dispositivos móveis.

**Uso**:
```tsx
import { useMobile } from "@/hooks/use-mobile";

function MyComponent() {
  const isMobile = useMobile();

  return (
    <div className={isMobile ? "mobile-layout" : "desktop-layout"}>
      Conteúdo
    </div>
  );
}
```

## 📱 Páginas

### Dashboard (`src/app/dashboard/page.tsx`)

**Descrição**: Página principal do dashboard CRM.

**Componentes Principais**:
- AppSidebar
- Cards de métricas
- Gráfico de performance
- Atividades recentes
- Ações rápidas

**Métricas Exibidas**:
- Total de Clientes
- Receita
- Negócios Ativos
- Compromissos

### Login (`src/app/login/page.tsx`)

**Descrição**: Página de autenticação.

**Componentes**:
- LoginForm
- Branding da empresa
- Links de termos e política

### Página Inicial (`src/app/page.tsx`)

**Descrição**: Página inicial padrão do Next.js.

**Conteúdo**:
- Logo Next.js
- Instruções de início
- Links para documentação
- Botão de deploy

## 🔧 Customização

### Adicionando Novos Componentes

1. **Componentes UI**: Use o CLI do shadcn/ui
```bash
npx shadcn-ui@latest add [component-name]
```

2. **Componentes Customizados**: Crie em `src/components/features/`

3. **Utilitários**: Adicione em `src/lib/`

### Estilização
- Use classes Tailwind diretamente
- Para variantes complexas, use `class-variance-authority`
- Mantenha consistência com o design system

### Acessibilidade
- Sempre inclua `aria-label` quando necessário
- Use componentes Radix UI como base
- Teste com leitores de tela

Esta documentação deve ser atualizada conforme novos componentes são adicionados ao projeto.