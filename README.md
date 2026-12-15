# AI-4 Class Demos

Small, focused examples and learning projects for the AI-4 coding bootcamp. Each demo lives in its own directory and is supported by project notes and specifications in `memory-bank/`.

## Current demo: Household Todo List

[`household-todo-app/`](./household-todo-app/) is a Next.js application for learning how a frontend communicates with a REST API. It uses the [4Geeks Playground Todo API](https://playground.4geeks.com/todo/docs) and demonstrates API-backed user routes and todo management.

### Run the app

Requirements: Node.js and npm.

```bash
cd household-todo-app
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Routes

| Route                | What it demonstrates                                                    |
| -------------------- | ----------------------------------------------------------------------- |
| `/`                  | Create, edit, complete, delete, and transfer todos for a selected user. |
| `/users`             | Browse users returned by the API.                                       |
| `/users/{user_name}` | View a user's todos, including completion status.                       |

### Learning resources

- [Household Todo app README](./household-todo-app/README.md) — app setup, scripts, routes, and API notes.
- [CRUD API demo specification](./memory-bank/specs/01-restful-api-todo-demo.md)
- [User index and profiles specification](./memory-bank/specs/02-user-index-and-profiles.md)
- [Memory bank](./memory-bank/README.md) — project context, conventions, architecture, and decisions.

The app sends requests directly from the browser to the external API and needs an internet connection. The API may be unavailable or have different data over time; avoid entering private or sensitive information.
