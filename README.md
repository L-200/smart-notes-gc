# SmartNotes API

## Descrição

API REST para gerenciamento de notas pessoais desenvolvida com **Node.js**, **Express.js**, **TypeScript**, **Prisma ORM** e **MySQL**, aplicando práticas de **Gerência de Configuração** (controle de versão com Git, padronização de ambientes com Docker, CI/CD com GitHub Actions e Gerenciamento de Mudanças).

## Stack tecnológica

- **Runtime:** Node.js 24
- **Framework:** Express.js 5
- **Linguagem:** TypeScript
- **ORM:** Prisma 7 (`@prisma/adapter-mariadb`)
- **Banco de dados:** MySQL 8.4
- **Testes:** Vitest
- **Qualidade de código:** ESLint e Prettier
- **Containerização:** Docker e Docker Compose

## Endpoints (`/v1`)

| Método | Rota | Descrição | Status HTTP |
|---|---|---|---|
| `GET` | `/health` | Verifica a disponibilidade da API | `200` |
| `GET` | `/v1/notes` | Lista todas as notas cadastradas | `200` |
| `POST` | `/v1/notes` | Cria uma nova nota (`title`, `content`) | `201` |
| `GET` | `/v1/notes/:id` | Retorna uma nota específica pelo ID | `200`, `404` |
| `PUT` | `/v1/notes/:id` | Atualiza uma nota existente pelo ID | `200`, `404` |
| `DELETE` | `/v1/notes/:id` | Remove uma nota existente pelo ID | `204`, `404` |

## Itens de configuração do projeto

Os principais itens de configuração versionados neste repositório são:

- **Código-fonte:** diretório `src/` (`index.ts`, roteadores em `src/router/router.ts` e `src/router/v1Router.ts`, recurso de notas em `src/resources/note/` e utilitários em `src/utils/`).
- **`package.json`:** metadados, dependências de produção/desenvolvimento e scripts de build, execução, lint, formatação, checagem de tipos e testes.
- **`package-lock.json`:** árvore exata de dependências travada para garantir builds reproduzíveis.
- **`tsconfig.json`:** configurações do compilador TypeScript (`rootDir`, `outDir`, `strict`, `moduleResolution`).
- **`prisma/schema.prisma`:** definição do modelo de dados (`Note`), gerador do cliente Prisma e provedor MySQL.
- **Migrations do banco:** diretório `prisma/migrations/` (histórico SQL de criação e evolução da tabela `notes` e `migration_lock.toml`).
- **`.env.example`:** modelo de variáveis de ambiente necessárias para execução sem exposição de segredos.
- **`Dockerfile` e `.dockerignore`:** imagem multi-stage (`build`, `production`, `development`, `tests`) e exclusões de contexto de build.
- **Arquivo do Docker Compose (`compose.yml`):** orquestração dos serviços `db` (MySQL 8.4), `api`, `phpmyadmin` e `api-tests`, com healthchecks e volume nomeado `mysql`.
- **Workflows do GitHub Actions:** diretório `.github/workflows/` (`typecheck.yml`, `test.yml`, `desconto-test.yml`, `build-deploy.yml`, `my-first-workflow.yml`, `context.yml`).
- **Testes:** suítes automatizadas em `src/utils/*.test.ts` (`prices.test.ts` e `soma.test.ts`) e variáveis de teste em `.env.tests`.
- **Documentação:** `README.md` e templates de issues em português em `.github/ISSUE_TEMPLATE/` (`bug_report.md` e `feature_request.md`).
- **Arquivo de configuração do linter (ESLint):** `eslint.config.js`.
- **Arquivo de configuração do formatador de códigos (Prettier):** `.prettierrc`.
- **Arquivos necessários para build e execução:** `prisma7.config.ts`, `.gitignore`, `logs/.gitkeep`, `.git-config` e `scripts/git-config.sh`.

> Artefatos gerados em tempo de desenvolvimento e segredos locais (`node_modules/`, `dist/`, `.env`, `coverage/`, `.vitest/`, `src/generated/prisma/`, `logs/*`) são excluídos do controle de versão via `.gitignore`.

## Como executar

### 1. Variáveis de ambiente

Copie o arquivo de exemplo e ajuste os valores conforme o seu ambiente:

```bash
cp .env.example .env
```

### 2. Com Docker Compose

```bash
docker compose up -d
docker compose ps
```

- **Healthcheck da API:** `http://localhost:3001/health`
- **API de notas:** `http://localhost:3001/v1/notes`
- **phpMyAdmin:** `http://localhost:3367`

Para aplicar as migrations no banco em container:

```bash
docker compose exec api npx prisma migrate deploy
```

Para encerrar e remover os containers:

```bash
docker compose down
```

### 3. Scripts úteis (desenvolvimento local)

```bash
npm ci                 # Instala dependências
npm run typecheck      # Checagem de tipos TypeScript (tsc --noEmit)
npm run lint           # Verificação de regras ESLint
npm run format:check   # Verificação de formatação Prettier
npm test               # Testes automatizados com cobertura (Vitest)
npm run build          # Gera Prisma Client e compila para dist/
npm start              # Inicia o servidor em modo watch
```

## Agradecimento

Obrigado pelo período incrível, professor David! Aprendi muita coisa com o senhor, espero vê-lo novamente em Desenvolvimento Web
