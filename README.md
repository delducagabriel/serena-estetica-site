# serena-estetica-site

Site institucional one-page para a clínica de estética **Serena Estética**, localizada no Centro de Juiz de Fora — MG.

> **Beleza que nasce do cuidado.**

Este projeto é um case de portfólio. Ele demonstra um site comercial completo e funcional na interface, com dados mockados, sem backend, banco de dados real, autenticação ou serviços externos.

---

## Preview do Site

| Hero | Tratamentos |
|---|---|
| ![Hero](./docs/serena-img.png) | ![Tratamentos](./docs/serena-img02.png) |
 
| Sobre / Depoimentos | Agendamento |
|---|---|
| ![Sobre](./docs/serena-img03.png) | ![Agendamento](./docs/serena-img04.png) |
 
| Contato |
|---|
| ![Contato](./docs/serena-img05.png) |

---

## Visão geral

A proposta é apresentar uma clínica de estética com uma identidade visual sofisticada: branco e off-white como base, bege neutro como cor secundária e dourado em acentos. A navegação é feita por âncoras dentro de uma única página, com seções bem definidas e muito espaço em branco.

### Seções da página

1. **Header fixo** — navegação por âncoras e menu mobile em drawer.
2. **Hero** — destaque visual com slogan e call-to-action.
3. **Diferenciais / Selos de confiança** — ícones com argumentos de credibilidade.
4. **Tratamentos** — catálogo de procedimentos com preços mockados.
5. **Sobre** — apresentação da clínica e da profissional responsável.
6. **Depoimentos** — avaliações de clientes fictícios.
7. **Agendamento** — formulário funcional com calendário, horários mockados, validação client-side e modal de confirmação.
8. **Contato** — endereço, telefone, e-mail, horários e **formulário de contato validado** (react-hook-form + Zod).
9. **Footer** — navegação, redes sociais e aviso legal.

---

## Stack técnica

| Tecnologia                                   | Uso                                                                        |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| [React 19](https://react.dev)                | Biblioteca de UI                                                           |
| [TypeScript](https://www.typescriptlang.org) | Tipagem estática                                                           |
| [TanStack Start](https://tanstack.com/start) | Framework full-stack baseado em Vite (SSR/SSG opcional)                    |
| [Tailwind CSS v4](https://tailwindcss.com)   | Estilização utilitária                                                     |
| [shadcn/ui](https://ui.shadcn.com)           | Componentes acessíveis (Button, Card, Dialog, Input, Calendar, Sheet etc.) |
| [lucide-react](https://lucide.dev)           | Ícones SVG leves                                                           |
| [date-fns](https://date-fns.org)             | Formatação e manipulação de datas                                          |
| [Zod](https://zod.dev) + React Hook Form     | Validação e controle de formulários                                        |

> **Nota sobre TanStack Start:** o projeto foi inicializado com TanStack Start, que já utiliza Vite 7 por baixo. Isso garante a experiência de desenvolvimento do Vite (HMR rápido, build otimizado) e ainda permite SSR/SSG caso o projeto evolua. Para um site estático one-page, a complexidade extra é mínima.

---

## Estrutura de pastas

```text
src/
├── components/
│   ├── ui/              # Componentes shadcn/ui reutilizáveis
│   ├── Header.tsx       # Navegação fixa e menu mobile
│   ├── Logo.tsx         # Logo textual da clínica
│   ├── WhatsAppFloat.tsx # Botão flutuante de WhatsApp
│   └── sections/        # Seções da landing page
│       ├── Hero.tsx
│       ├── Trust.tsx
│       ├── Treatments.tsx
│       ├── About.tsx
│       ├── Testimonials.tsx
│       ├── Booking.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── data/                # Dados mockados centralizados
│   ├── business.ts      # Informações da clínica
│   ├── treatments.ts    # Catálogo de tratamentos
│   ├── testimonials.ts  # Depoimentos
│   ├── differentials.ts # Diferenciais/selos
│   └── availability.ts  # Geração de horários mockados
├── lib/                 # Utilitários
│   ├── utils.ts         # cn() e helpers
│   └── format.ts        # Máscaras e validação
├── routes/              # Rotas do TanStack Start
│   ├── __root.tsx       # Layout raiz, fontes e metatags
│   └── index.tsx        # Página principal
├── styles.css           # Design tokens, paleta e tipografia
└── ...
```

---

## Começando

### Pré-requisitos

- Node.js 20+ (recomendado usar via [nvm](https://github.com/nvm-sh/nvm))
- npm, yarn, pnpm ou bun

### Instalação

```sh
git clone https://github.com/delducagabriel/serena-estetica-site.git
cd serena-estetica-site
npm install
```

### Scripts

```sh
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Gera a build de produção
npm run preview  # Visualiza a build de produção localmente
npm run lint     # Executa o ESLint
npm run format   # Formata o código com Prettier
```

---

## Decisões técnicas e trade-offs

### 1. TanStack Start em vez de Vite puro

**Decisão:** manter TanStack Start como base.

**Por quê:** o projeto já nasceu nessa stack. TanStack Start usa Vite internamente, então todos os benefícios do Vite (HMR, build rápido, ecossistema) estão presentes. Além disso, o framework oferece SSR/SSG, rotas tipadas e server functions caso o projeto ganhe backend no futuro.

**Trade-off:** há mais dependências e configuração do que um Vite + React simples. Para um site estático one-page, parte do poder do framework não é utilizada, mas a manutenção a longo prazo fica mais simples se o projeto escalar.

### 2. shadcn/ui + Radix

**Decisão:** usar shadcn/ui para componentes de interface.

**Por quê:** acelera a construção de componentes acessíveis (ARIA, foco, teclado) e mantém o código sob nosso controle, já que os componentes são copiados para o repositório, não instalados como caixa-preta.

**Trade-off:** o `package.json` ganha várias dependências `@radix-ui/*`. Em um projeto real menor, isso poderia ser reduzido removendo componentes não utilizados. Para um portfólio, o benefício de ter um design system consistente supera o custo.

### 3. Tailwind CSS v4 com CSS variables

**Decisão:** adotar Tailwind v4 com `@theme inline` e variáveis OKLCH.

**Por quê:** permite um design system semântico (cores nomeadas como `gold`, `beige`, `background`) e facilita futuras alterações de tema. OKLCH oferece percepção de cor mais uniforme em diferentes tons.

**Trade-off:** a curva de aprendizado do Tailwind v4 ainda é maior que a v3 para quem não conhece a nova sintaxe de `@theme`.

### 4. Dados centralizados em `src/data/`

**Decisão:** manter todos os conteúdos editáveis em arquivos separados.

**Por quê:** facilita a manutenção. Se a clínica mudar de endereço, telefone, preços ou adicionar um tratamento, basta editar um único arquivo.

**Trade-off:** em produção, esses dados viriam de um CMS ou banco de dados. Aqui, a simplicidade é proposital.

### 5. Agendamento mockado no estado local

**Decisão:** o formulário de agendamento não envia dados para lugar nenhum.

**Por quê:** atende ao requisito do case de portfólio. O usuário seleciona data, horário e preenche dados; ao enviar, vê um modal de sucesso simulado.

**Trade-off:** não há persistência, confirmação por e-mail/WhatsApp nem controle de concorrência de horários. Em produção, isso exigiria um backend com banco de dados e fila de mensagens.

### 6. Imagens do Unsplash

**Decisão:** usar fotos royalty-free do Unsplash.

**Por quê:** evita problemas legais com direitos autorais. Todas as imagens usadas estão sob a licença Unsplash, que permite uso comercial e editorial sem atribuição obrigatória.

**Trade-off:** as imagens são genéricas. Em um site real da clínica, fotos próprias do ambiente e da equipe transmitiriam mais autenticidade.

### 7. Sem autenticação, backend ou variáveis de ambiente

**Decisão:** projeto 100% frontend.

**Por quê:** o objetivo é demonstrar habilidades de interface e organização de código sem complexidade de infraestrutura.

**Trade-off:** funcionalidades como agendamento real, área do cliente ou painel administrativo não são possíveis. O `.env.example` existe apenas como boa prática estrutural, mesmo vazio.

### 8. Formulário de contato com validação (Zod + React Hook Form)

**Decisão:** o formulário da seção **Contato** usa `react-hook-form` com resolver `zod` para validação declarativa (nome, e-mail, telefone BR e mensagem), enquanto o formulário de **Agendamento** mantém validação manual via `useState` por já estar acoplado a uma UX de calendário + slots.

**Por quê:** demonstra dois padrões válidos de validação — um leve/manual para fluxos com estado próprio complexo, e um schema-first (Zod) para formulários tradicionais. Todos os inputs também passam por `sanitizeText` para remover caracteres de controle Unicode e aplicar limite de tamanho antes de chegar ao estado.

**Trade-off:** duas abordagens diferentes no mesmo projeto. Foi uma escolha consciente; em um projeto maior, unificaria tudo em `react-hook-form`.

### 9. SEO — Schema.org LocalBusiness enriquecido

**Decisão:** injetar JSON-LD do tipo [`BeautySalon`](https://schema.org/BeautySalon) (subtipo de `LocalBusiness`) diretamente no `<head>` da rota `/`, via a API `scripts` do `createFileRoute` do TanStack. Todos os campos são derivados de `src/data/business.ts` (single source of truth).

**Campos incluídos:**

- `name`, `slogan`, `description`, `url`, `image`, `logo`
- `telephone`, `email`, `priceRange`, `currenciesAccepted`, `paymentAccepted`
- `address` (`PostalAddress` completo com CEP)
- `geo` (`GeoCoordinates` — latitude/longitude para Google Maps)
- `areaServed` (Juiz de Fora + Zona da Mata Mineira)
- `openingHoursSpecification` (seg–sex e sábado)
- `contactPoint` (canal de atendimento, idioma, região)
- `founder` (profissional responsável + registro)
- `sameAs` (todas as redes sociais)

**Por quê:** aumenta a chance de rich results no Google (knowledge panel, horários, avaliações, mapa), essencial para um negócio local. Também inclui `canonical`, `og:image`, `twitter:card` completos.

**Trade-off:** as coordenadas em `addressParts` são aproximadas (centro de Juiz de Fora) — em produção, viriam da geocodificação do endereço real.

### 10. Anti-spam sem backend

**Decisão:** o formulário de Contato aplica **três camadas** de proteção anti-spam puramente em estado do React, sem servidor:

1. **Honeypot** — um campo `website` visualmente escondido (`left: -9999px`, `aria-hidden`, `tabIndex={-1}`). Bots que preenchem automaticamente todos os inputs caem na armadilha; usuários e leitores de tela nunca chegam nele. Se vier preenchido, o envio é silenciosamente descartado.
2. **Time-to-fill mínimo** — bloqueia envios feitos em menos de 3 segundos após montar o formulário (bots submetem instantaneamente).
3. **Rate limit em memória** — cooldown de 30s entre envios e máximo de 3 envios por sessão. Ambos os limites vivem em `useRef`, sem persistência.

**Por quê:** sem backend não há como validar reCAPTCHA nem verificar IP. Essas três heurísticas cobrem o grosso dos bots automatizados e são o padrão para formulários estáticos.

**Trade-off:** um atacante determinado contorna facilmente (basta recarregar a página para zerar o `useRef`). Em produção, adicionaria Cloudflare Turnstile ou hCaptcha + rate limit no servidor.

---

## Segurança e boas práticas aplicadas

- Nenhuma chave de API, token ou segredo hardcoded.
- Inputs de formulário são sanitizados (`sanitizeText`) e validados no client via Zod (Contato) e checagens manuais (Agendamento).
- **Anti-spam** no formulário de Contato: honeypot + tempo mínimo de preenchimento + rate limit em `useRef`.
- Nenhum uso de `dangerouslySetInnerHTML`.
- Links externos usam `target="_blank"` sempre acompanhado de `rel="noopener noreferrer"`.
- Todas as imagens possuem `alt` descritivo e imagens abaixo da dobra usam `loading="lazy"`.
- HTML semântico (`header`, `nav`, `main`, `section`, `footer`), `<html lang="pt-BR">` e hierarquia de headings correta (um único `h1`).
- **Acessibilidade do formulário:** `<label htmlFor>` em todos os inputs, `aria-required`, `aria-invalid`, `aria-describedby` apontando para a mensagem de erro correspondente, focus-visible dourado com anel de contraste, e região `role="alert" aria-live="assertive"` que anuncia erros de validação e rate limit para leitores de tela.
- Ícones via `lucide-react` (SVG) marcados com `aria-hidden` quando decorativos; botões icon-only têm `aria-label`.
- JSON-LD `BeautySalon` enriquecido (endereço, geo, horário, área de atendimento, contactPoint) e metatags OG/Twitter completos.

---

## Personalização

Todas as informações da clínica estão centralizadas em `src/data/business.ts`. Para adaptar o site a outra marca, edite:

- `business.name` — nome da clínica
- `business.tagline` — slogan
- `business.address`, `business.phone`, `business.email`
- `business.social` — links das redes sociais
- `business.professional` — nome, registro e foto da profissional
- `business.hours` — horário de funcionamento

Os tratamentos podem ser editados em `src/data/treatments.ts` e os depoimentos em `src/data/testimonials.ts`.

---

## Licença

Este projeto é disponibilizado como case de portfólio. Sinta-se livre para estudar, modificar e reutilizar a estrutura. As imagens são provenientes do Unsplash e estão sujeitas à [Unsplash License](https://unsplash.com/license).

@delducagabriel

