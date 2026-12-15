const API_BASE_URL = "https://playground.4geeks.com/todo";

export type Todo = {
  id: number;
  label: string;
  is_done: boolean;
};

export type User = {
  id: number;
  name: string;
};

type UserWithTodos = {
  name: string;
  todos: Todo[];
};

type UserList = {
  users: User[];
};

type TodoInput = {
  label: string;
  is_done?: boolean;
};

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "An unexpected error occurred.";
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T | undefined> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "Could not reach the Todo API. Check your connection and try again.",
    );
  }

  if (!response.ok) {
    let message = `The request failed (HTTP ${response.status}).`;
    try {
      const body: unknown = await response.json();
      if (typeof body === "object" && body !== null && "detail" in body) {
        const detail = (body as { detail: unknown }).detail;
        if (typeof detail === "string") message = detail;
        else if (Array.isArray(detail)) {
          message = detail
            .map((item) => {
              if (typeof item === "object" && item !== null && "msg" in item) {
                return String((item as { msg: unknown }).msg);
              }
              return "Invalid request.";
            })
            .join(" ");
        }
      }
    } catch {
      // Some error responses do not include a JSON body.
    }
    throw new HttpError(response.status, message);
  }

  if (response.status === 204) return undefined;
  const text = await response.text();
  if (!text) return undefined;
  return JSON.parse(text) as T;
}

export async function getUsers(): Promise<User[]> {
  const result = await request<UserList>("/users?offset=0&limit=100");
  return result?.users ?? [];
}

export function getUser(userName: string): Promise<UserWithTodos> {
  return request<UserWithTodos>(`/users/${encodeURIComponent(userName)}`).then(
    (result) => {
      if (!result) throw new Error("The API returned an empty user response.");
      return result;
    },
  );
}

export function createTodo(
  userName: string,
  todo: TodoInput,
): Promise<Todo | undefined> {
  return request<Todo>(`/todos/${encodeURIComponent(userName)}`, {
    method: "POST",
    body: JSON.stringify(todo),
  });
}

export function updateTodo(
  todoId: number,
  updates: Partial<TodoInput>,
): Promise<void> {
  return request<void>(`/todos/${todoId}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  }).then(() => undefined);
}

export function deleteTodo(todoId: number): Promise<void> {
  return request<void>(`/todos/${todoId}`, { method: "DELETE" }).then(
    () => undefined,
  );
}
