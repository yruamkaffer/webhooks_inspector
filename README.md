# 🧪 Webhooks Inspector

<h3 align="center">
  A full-stack webhook inspection tool for capturing, listing, inspecting and generating TypeScript handlers from real webhook payloads.
</h3>

<p align="center">
  <strong>Fastify · React · TypeScript · PostgreSQL · Drizzle ORM · TanStack Router · TanStack Query · Tailwind CSS · Gemini AI</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Monorepo-pnpm_Workspaces-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm Workspaces" />
  <img src="https://img.shields.io/badge/Fastify-API-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=000000" alt="React" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=for-the-badge" alt="Drizzle ORM" />
  <img src="https://img.shields.io/badge/Gemini-AI_Handler_Generation-8E75B2?style=for-the-badge" alt="Gemini AI" />
</p>

---

## 📌 About the Project

**Webhooks Inspector** is a full-stack application for capturing incoming webhook requests and inspecting them through a modern web interface.

The application stores webhook requests in PostgreSQL, including method, path, IP, status code, content type, content length, headers, body and creation date. The front-end displays captured requests in a resizable layout, allows selecting multiple webhook payloads and can generate a TypeScript handler using AI.

This is one of the strongest portfolio projects in this repository because it combines a real developer-tool idea with database persistence, API documentation, schema validation, infinite loading, syntax highlighting and AI-assisted code generation.

### 🇧🇷 Descrição em Português

O **Webhooks Inspector** é uma ferramenta full-stack para capturar, visualizar e analisar requisições de webhooks. A API recebe requisições em uma rota de captura, salva os dados no PostgreSQL e o front-end permite visualizar detalhes, deletar eventos e gerar um handler TypeScript com IA a partir dos payloads selecionados.

---

## 🎯 Project Goal

The goal of this project is to provide a local webhook inspection environment for developers.

This project focuses on:

- webhook request capture
- PostgreSQL persistence
- typed API routes
- request/response validation
- API documentation
- cursor pagination
- webhook detail inspection
- multi-select webhook payloads
- AI-generated TypeScript handlers
- modern React UI
- split-panel developer interface
- syntax highlighting

---

## ✨ Features

- Full-stack monorepo with `api` and `web`
- pnpm workspaces
- Fastify API
- Zod-based route schemas
- PostgreSQL database
- Drizzle ORM and Drizzle Kit
- UUIDv7 webhook IDs
- Capture endpoint for incoming webhook requests
- Store request method, path, IP, headers and body
- List captured webhooks
- Cursor-based pagination
- Get webhook details by ID
- Delete webhook by ID
- Swagger/OpenAPI generation
- Scalar API documentation
- AI route to generate TypeScript handlers
- Gemini integration through AI SDK
- React 19 front-end
- Vite front-end
- TanStack Router file-based routing
- TanStack Query data fetching
- Suspense-based loading
- Infinite scrolling with IntersectionObserver
- Checkbox selection of multiple webhooks
- Generated handler modal
- Shiki syntax highlighting
- Resizable sidebar/detail layout
- Tailwind CSS 4 styling
- Radix Dialog and Checkbox
- Lucide icons
- Zod response validation on the front-end

---

## 🧠 How It Works

```mermaid
flowchart TD
    A[External Service] --> B[Request to /capture/*]
    B --> C[Fastify API]
    C --> D[Normalize request data]
    D --> E[Store webhook in PostgreSQL]
    E --> F[React Web App]
    F --> G[List webhooks with cursor pagination]
    G --> H[Open webhook details]
    H --> I[Inspect headers, body and metadata]
    G --> J[Select multiple webhooks]
    J --> K[POST /api/generate]
    K --> L[Gemini via AI SDK]
    L --> M[Generated TypeScript handler]
    M --> N[Display code in modal]
```

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A[pnpm workspace] --> B[api]
    A --> C[web]

    B --> D[Fastify Server]
    D --> E[Webhook Routes]
    E --> F[Capture]
    E --> G[List / Detail / Delete]
    E --> H[Generate Handler]
    B --> I[Drizzle ORM]
    I --> J[PostgreSQL]
    H --> K[Google Gemini]

    C --> L[React 19]
    L --> M[TanStack Router]
    L --> N[TanStack Query]
    L --> O[Resizable Panels]
    L --> P[Sidebar List]
    L --> Q[Webhook Details]
    L --> R[Generated Handler Dialog]
```

---

## 🛠️ Tech Stack

### Back-End

| Technology | Usage |
|---|---|
| Node.js | Runtime |
| TypeScript | Type safety |
| Fastify | HTTP server |
| fastify-type-provider-zod | Typed Fastify routes |
| Zod | Runtime validation |
| PostgreSQL | Database |
| Drizzle ORM | Database queries |
| Drizzle Kit | Migrations and Studio |
| drizzle-zod | Schema generation |
| uuidv7 | Ordered unique IDs |
| @fastify/cors | CORS |
| @fastify/swagger | OpenAPI generation |
| Scalar API Reference | API documentation UI |
| AI SDK | AI text generation |
| @ai-sdk/google | Gemini integration |
| tsx | Development runtime |
| Biome | Formatting |

### Front-End

| Technology | Usage |
|---|---|
| React 19 | UI |
| Vite 8 | Development/build tool |
| TypeScript | Type safety |
| TanStack Router | File-based routing |
| TanStack Query | Server state and caching |
| React Resizable Panels | Split-panel interface |
| Tailwind CSS 4 | Styling |
| Radix UI | Dialog and Checkbox |
| Lucide React | Icons |
| Shiki | Syntax highlighting |
| Zod | API response validation |
| date-fns | Relative dates |
| Biome | Formatting |

---

## 📁 Project Structure

```bash
webhooks_inspector/
├── api/
│   ├── src/
│   │   ├── db/
│   │   │   ├── schema/
│   │   │   │   ├── index.ts
│   │   │   │   └── webhooks.ts
│   │   │   └── index.ts
│   │   ├── routes/
│   │   │   ├── capture-webhook.ts
│   │   │   ├── delete-webhook.ts
│   │   │   ├── generate-handler.ts
│   │   │   ├── get-webhook.ts
│   │   │   └── list-webhooks.ts
│   │   ├── env.ts
│   │   └── server.ts
│   ├── drizzle.config.ts
│   └── package.json
├── web/
│   ├── src/
│   │   ├── components/
│   │   ├── http/schemas/
│   │   ├── routes/
│   │   ├── main.tsx
│   │   └── routeTree.gen.ts
│   ├── vite.config.ts
│   └── package.json
├── package.json
└── README.md
```

---

## ⚙️ Environment Variables

Create an `.env` file inside `api/`:

```env
NODE_ENV=development
PORT=3333
DATABASE_URL=postgresql://user:password@localhost:5432/webhooks_inspector
GOOGLE_GENERATIVE_AI_API_KEY=your_google_generative_ai_key
```

---

## ▶️ Running Locally

Clone the repository:

```bash
git clone https://github.com/yruamkaffer/webhooks_inspector.git
cd webhooks_inspector
```

Install dependencies:

```bash
pnpm install
```

Run database migrations:

```bash
cd api
pnpm db:migrate
```

Start the API:

```bash
pnpm dev
```

The API runs at:

```txt
http://localhost:3333
```

API docs:

```txt
http://localhost:3333/docs
```

Start the web app in another terminal:

```bash
cd web
pnpm dev
```

---

## 🧪 Capturing Webhooks

The API capture route accepts any method at:

```txt
/capture/*
```

Example:

```bash
curl -X POST http://localhost:3333/capture/github \
  -H "Content-Type: application/json" \
  -d '{"event":"push","repository":"demo"}'
```

The API stores the request and returns the created webhook ID.

---

## 📌 API Routes

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/webhooks` | List captured webhooks |
| `GET` | `/api/webhooks/:id` | Get a webhook by ID |
| `DELETE` | `/api/webhooks/:id` | Delete a webhook by ID |
| `*` | `/capture/*` | Capture incoming webhook requests |
| `POST` | `/api/generate` | Generate a TypeScript handler from selected webhook payloads |
| `GET` | `/docs` | Scalar API documentation |

---

## 🗄️ Database Model

The `webhooks` table stores:

| Field | Description |
|---|---|
| `id` | UUIDv7 primary key |
| `method` | HTTP method |
| `pathname` | Captured path |
| `ip` | Request IP |
| `statusCode` | Request status code |
| `contentType` | Request content type |
| `contentLength` | Request content length |
| `queryParams` | Query parameters |
| `headers` | Request headers |
| `body` | Request body |
| `createdAt` | Creation date |

---

## 🖥️ Front-End Overview

The web interface includes:

- resizable sidebar/detail layout
- webhook list
- infinite scrolling
- webhook checkbox selection
- delete action
- empty selected state
- webhook detail route
- request overview table
- headers table
- query parameters table
- request body code block
- TypeScript handler generation button
- generated handler modal
- Shiki syntax highlighting

---

## 🤖 AI Handler Generation

The AI generation flow:

1. User selects one or more captured webhooks.
2. Front-end sends selected IDs to `POST /api/generate`.
3. API loads the webhook bodies from PostgreSQL.
4. API sends example payloads to Gemini through the AI SDK.
5. Gemini returns a TypeScript function with Zod schemas and handler logic.
6. Front-end displays the generated code in a modal with syntax highlighting.

---

## 🧪 QA Opportunities

Suggested manual QA scenarios:

| Scenario | Expected Result |
|---|---|
| Start API | Server runs on configured port |
| Open `/docs` | Scalar documentation loads |
| Send request to `/capture/test` | Webhook is stored |
| Send request with JSON body | Body is saved as formatted JSON |
| Send request with custom header | Header appears in details |
| List webhooks | Latest webhooks appear first |
| Scroll list | More webhooks load when available |
| Open webhook details | Overview, headers and body appear |
| Delete webhook | Item disappears after query invalidation |
| Select one webhook | Generate button becomes enabled |
| Generate handler | Modal displays TypeScript code |
| Trigger AI overload/503 | User receives friendly error message |
| Open unknown webhook ID | API returns 404 |
| Delete unknown webhook ID | API returns 404 |

---

## 🧭 Roadmap / Future Improvements

- [ ] Add README screenshots/GIFs
- [ ] Add live demo or local demo video
- [ ] Add `.env.example` for API
- [ ] Add `.env.example` for web
- [ ] Move front-end API URLs to environment variables
- [ ] Fix sidebar capture URL to match `/capture/*`
- [ ] Store query parameters in the capture route
- [ ] Fix capture response schema to use `z.uuidv7()`
- [ ] Add copy-to-clipboard behavior for the capture URL
- [ ] Add copy button for generated handler code
- [ ] Add loading/error UI for webhook details
- [ ] Add empty state when no webhooks exist
- [ ] Add polling or WebSocket/SSE for real-time webhook updates
- [ ] Add authentication for public deployments
- [ ] Add retention/cleanup for old webhooks
- [ ] Add request replay feature
- [ ] Add search/filter by method/path/date
- [ ] Add support for raw body capture
- [ ] Add test suite for API routes
- [ ] Add React component tests
- [ ] Add Playwright E2E tests
- [ ] Add Docker Compose with PostgreSQL
- [ ] Add GitHub Actions for lint/build/test

---

## ⚠️ Notes

- The repository currently does not include a README file.
- The root package is still named `node-react`; consider renaming it to `webhooks-inspector`.
- The front-end currently uses hardcoded local API URLs.
- The API capture route is `/capture/*`, while the sidebar currently displays `/api/capture/`.
- The `queryParams` field exists in the schema and UI, but the capture route should explicitly store query parameters.
- The generated handler feature requires `GOOGLE_GENERATIVE_AI_API_KEY`.
- This is a local developer tool and should include authentication/rate limiting before being publicly exposed.

---

## 💡 What I Learned

This project helps practice:

- monorepo organization
- pnpm workspaces
- Fastify with TypeScript
- Zod validation
- OpenAPI documentation
- PostgreSQL modeling
- Drizzle ORM
- cursor pagination
- webhook capture architecture
- React Router file-based routing
- TanStack Query
- infinite scrolling
- React Suspense
- resizable layouts
- syntax highlighting
- AI SDK integration
- Gemini prompt engineering
- full-stack debugging
- portfolio-grade project documentation

---

## 👨‍💻 Author

Developed by **Yruam Käffer de Faria**.
