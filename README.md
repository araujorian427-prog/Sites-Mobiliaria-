# Elegance Home — Landing Page de Loja de Móveis (Next.js + Tailwind)

Este repositório contém uma landing page moderna para uma loja de móveis de alto padrão. O projeto é construído com **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, e uma coleção de componentes reutilizáveis (baseados em shadcn/ui e Radix).

> **Objetivo:** fornecer um ponto de partida elegante e bem estruturado para apresentações de catálogo (categorias, produtos em destaque), institucional da marca e captação de leads via newsletter.

---

## ✨ Funcionalidades

- Layout responsivo com **Header**, **Hero**, **Categorias**, **Produtos em Destaque**, **Sobre**, **Newsletter** e **Footer**.
- Componentes UI desacoplados em `components/ui/*` (botões, cards, dialogs, inputs etc.).
- Estilização via **Tailwind v4** com **tokens CSS (OKLCH)** em `app/globals.css` para facilitar rebrand/tema.
- Fonts com `next/font` (Playfair Display e Inter).
- Imagens locais em `public/` (sem dependência externa).
- Estrutura pronta para deploy na **Vercel**.

---

## 🧱 Stack

- **Next.js** (App Router) — pages em `app/`
- **TypeScript**
- **Tailwind CSS v4** + `tw-animate-css`
- **Radix UI** + **shadcn/ui** (componentes base em `components/ui`)
- **lucide-react** (ícones)
- **react-hook-form** / **zod** (disponíveis; úteis se você evoluir os formulários)
- **Recharts** (instalado; opcional para gráficos futuros)

> Arquivo de configuração principal: `next.config.mjs` (build sem otimização de imagens e `ignoreBuildErrors` ligado).

---

## 📂 Estrutura de Pastas (resumo)

```
app/
  ├─ layout.tsx           # Shell global, fontes e CSS global
  ├─ globals.css          # Tema e tokens (OKLCH) + Tailwind v4
  └─ page.tsx             # Página inicial que compõe as seções
components/
  ├─ header.tsx
  ├─ hero.tsx
  ├─ categories.tsx       # Grid com categorias (dados inline)
  ├─ featured-products.tsx# Cards com produtos (dados inline)
  ├─ about.tsx
  ├─ newsletter.tsx       # Formulário (console.log por padrão)
  ├─ footer.tsx
  ├─ theme-provider.tsx   # Suporte a temas via next-themes (opcional)
  └─ ui/                  # Biblioteca de componentes reutilizáveis
lib/
  └─ utils.ts
public/
  ├─ *.jpg / *.png / *.svg  # imagens do catálogo e placeholders
styles/
  └─ globals.css (legacy)   # pode ser removido se não for utilizado
next.config.mjs
package.json
tsconfig.json
```

---

## 🚀 Como rodar localmente

### Pré‑requisitos
- **Node.js 18+**
- Gerenciador de pacotes: **pnpm** (recomendado), ou `npm`/`yarn`

### Instalação e desenvolvimento

```bash
# instalar dependências
pnpm install

# rodar em desenvolvimento
pnpm dev

# abrir em http://localhost:3000
```

### Build e produção

```bash
pnpm build      # gera .next
pnpm start      # executa em modo produção
```

> Scripts disponíveis em `package.json`: `dev`, `build`, `start`, `lint`.

---

## 🛠️ Personalização rápida

### 1) Conteúdo (texto e listas)

- **Hero**: `components/hero.tsx` (headline e subtítulo).
- **Categorias**: `components/categories.tsx` → altere o array `categories`.
- **Produtos em Destaque**: `components/featured-products.tsx` → edite o array `products` (nome, preço, imagem e categoria).
- **Sobre**: `components/about.tsx`.
- **Newsletter**: `components/newsletter.tsx` (por padrão faz `console.log`; ver seção “Integração de newsletter”).

### 2) Imagens
Coloque novas imagens em `public/` e atualize os caminhos nas listas/props (`/minha-imagem.jpg`).

### 3) Cores e tema
Em `app/globals.css` você encontra os tokens OKLCH:

```css
:root {
  --background: oklch(...);
  --foreground: oklch(...);
  --primary:    oklch(...);
  /* ... */
}
```

Troque os valores para ajustar a paleta rapidamente. Como estamos usando Tailwind v4, utilitários como `bg-primary`, `text-foreground`, etc., vão refletir os tokens.

### 4) Fontes
Fonts são carregadas em `app/layout.tsx` via `next/font` (Playfair Display e Inter). Substitua conforme o branding:

```ts
import { Playfair_Display, Inter } from "next/font/google"
```

### 5) Componentes UI
A pasta `components/ui` traz uma base rica (botões, inputs, dialogs, sheets, tabelas…). Reutilize-os nas suas telas. Exemplos de import:

```tsx
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
```

---

## ✉️ Integração da Newsletter (opcional)

O componente `components/newsletter.tsx` já controla estado de email e evita recarregamento de página. Para integrar com seu backend/serviço (Mailchimp, Resend, API própria, etc.), substitua o `console.log` por uma chamada fetch/axios:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  try {
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
    // tratar resposta/sucesso/erro
  } finally {
    setEmail("")
  }
}
```

> Se preferir **route handlers** do Next.js, crie `app/api/newsletter/route.ts` e processe o POST lá.

---

## 🔧 Convenções e caminhos

- **Alias de import**: `@/*` aponta para a raiz (ver `tsconfig.json -> compilerOptions.paths`).
- **Imagens Next**: `next.config.mjs` está com `images.unoptimized = true`. Para usar `<Image />` otimizado e domínios remotos, ajuste essa opção.
- **Tailwind**: classes utilitárias no código + tokens em `globals.css`.

---

## ☁️ Deploy (Vercel recomendado)

1. Suba o repositório no GitHub/GitLab.
2. Crie um projeto na **Vercel**, selecione o repositório.
3. Ambiente **Node 18+**; os scripts padrão a Vercel detecta automaticamente.
4. (Opcional) Configure domínios, variáveis de ambiente e preview branches.

> Também funciona em qualquer provedor que rode Node (Railway, Render, etc.).

---

## 🧪 Dicas de QA

- Teste tamanhos de tela (mobile ≤ 375px, tablets, desktop ≥ 1440px).
- Valide contrastes e legibilidade (tokens podem ser ajustados).
- Otimize imagens em `public/` para tamanho e qualidade.

---

## ❓ Solução de problemas

- **Build com erros de tipos**: `ignoreBuildErrors: true` está habilitado em `next.config.mjs`. Em produção, considere remover para garantir rigor de tipos.
- **Imagens não aparecem**: confira os caminhos (devem iniciar com `/`) e se o arquivo existe em `public/`.
- **Tailwind não aplica estilos**: confirme imports em `app/globals.css` (`@import "tailwindcss";`) e reinicie o dev server após mudanças de config.

---

## 📄 Licença

Este projeto é fornecido “como está” para fins educacionais e de demonstração. Adapte a licença conforme sua necessidade (ex.: MIT).

---

## 👤 Créditos & Agradecimentos

- Base de componentes inspirada no ecossistema **shadcn/ui** e **Radix UI**.
- Ícones por **lucide-react**.
- Imagens exemplificativas em `public/` (substitua por ativos próprios antes do uso comercial).

---

## 📬 Suporte

Encontrou um bug ou quer evoluir o projeto (carrinho, catálogo dinâmico, CMS, checkout)? Abra uma issue/PR ou integre com seu backend preferido.
