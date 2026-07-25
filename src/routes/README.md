# Rotas

O TanStack Start usa **roteamento baseado em arquivos**. Cada arquivo `.tsx` neste diretório
define uma rota. Não crie `src/pages/`, `src/routes/_app/index.tsx` ou
`app/layout.tsx` — essas são convenções do Next.js / Remix. O único layout raiz
é `src/routes/__root.tsx`.

## Convenções

| Arquivo                  | URL                                                     |
| ------------------------ | ------------------------------------------------------- |
| `index.tsx`              | `/`                                                     |
| `about.tsx`              | `/about`                                                |
| `users/index.tsx`        | `/users`                                                |
| `users/$id.tsx`          | `/users/:id` (dinâmico — `$` simples, sem chaves)      |
| `posts/{-$category}.tsx` | `/posts/:category?` (segmento opcional)                   |
| `files/$.tsx`            | `/files/*` (splat — lido via parâmetro `_splat`, nunca `*`) |
| `_layout.tsx`            | layout route (renderiza filhos via `<Outlet />`)        |
| `__root.tsx`             | app shell — envolve todas as páginas; preserve `<Outlet />` |

`routeTree.gen.ts` é gerado automaticamente. Não edite manualmente.