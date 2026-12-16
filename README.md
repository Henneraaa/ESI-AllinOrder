# ALL IN ORDER — Starter

Starter frontend do ALL IN ORDER, criado de raiz com React, TypeScript, Vite e React Router.

## Requisitos
- Node.js LTS instalado
- VS Code

## Como executar
1. Extrai a pasta `ALL_IN_ORDER`.
2. Abre essa pasta no VS Code.
3. Abre o terminal integrado (`Terminal > New Terminal`).
4. Confirma que estás na pasta onde existe `package.json`.
5. Executa:

```powershell
npm install
npm run dev
```

Se o PowerShell não reconhecer `npm`, usa `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

Abre o endereço apresentado pelo Vite, normalmente `http://localhost:5173/`.

## O que já está preparado
- Navegação entre Dashboard, Obras, Ficha da obra, Relatórios e Definições.
- Página de login demonstrativa (qualquer utilizador e palavra-passe não vazios).
- Dados de demonstração em `src/data/demo.ts`.
- Identidade visual inicial premium em `src/styles/global.css`.
- Pesquisa e filtros na listagem de obras.
- Layout responsivo inicial.

## Limitações desta primeira versão
- Os dados são estáticos e não ficam guardados após atualizar.
- Login é apenas demonstrativo.
- Ainda não existe API, backend, PostgreSQL, permissões nem integração de IA.
- A criação/edição de obras e o registo de despesas serão implementados nas próximas etapas.

## Estrutura
- `src/pages`: páginas da aplicação.
- `src/components`: componentes reutilizáveis.
- `src/layouts`: estrutura comum da aplicação.
- `src/data`: dados temporários de demonstração.
- `src/styles`: estilos globais.
