# Household Todo List — REST API Demo

A small Next.js app for practicing `fetch` and the CRUD request/response cycle with the [4Geeks Playground Todo API](https://playground.4geeks.com/todo/docs).

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

## Routes

- `/` — interactive todo dashboard for creating, editing, deleting, and transferring todos.
- `/users` — API-backed household user index.
- `/users/{user_name}` — read-only profile and todo list for the selected API user.

Open [http://localhost:3000](http://localhost:3000).

The UI needs an internet connection and makes browser requests directly to `https://playground.4geeks.com/todo`. Data is shared with the external learning service; do not use private or sensitive information. The demo depends on the service and its CORS configuration being available.

## Explore the API

Choose a user, then add, update, delete, or move a todo. Open browser developer tools and use the **Network** tab to inspect the HTTP methods, paths, JSON payloads, and responses. A move creates a todo for the destination user and then deletes the original; those two requests are not an atomic transaction.

API calls and request/response handling are in [`lib/todo-api.ts`](./lib/todo-api.ts). The interactive interface is in [`components/TodoDashboard/TodoDashboard.tsx`](./components/TodoDashboard/TodoDashboard.tsx).

## Available scripts

| Command         | Purpose                       |
| --------------- | ----------------------------- |
| `npm run dev`   | Start the development server. |
| `npm run lint`  | Check code with ESLint.       |
| `npm run build` | Create a production build.    |
