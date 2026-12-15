"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  createTodo,
  deleteTodo,
  getUser,
  getUsers,
  HttpError,
  Todo,
  updateTodo,
  User,
} from "@/lib/todo-api";
import styles from "./TodoDashboard.module.css";

type PendingAction = "create" | "update" | "delete" | "transfer";

function explainError(error: unknown): string {
  if (error instanceof HttpError) return error.message;
  return "Could not reach the Todo API. Check your connection and try again.";
}

export default function TodoDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newLabel, setNewLabel] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingLabel, setEditingLabel] = useState("");
  const [transferTargets, setTransferTargets] = useState<
    Record<number, string>
  >({});
  const [pending, setPending] = useState<Record<string, PendingAction>>({});
  const [usersLoading, setUsersLoading] = useState(true);
  const [todosLoading, setTodosLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const refreshTodos = useCallback(async (userName: string) => {
    const result = await getUser(userName);
    setTodos(result.todos);
  }, []);

  useEffect(() => {
    let active = true;
    getUsers()
      .then((result) => {
        if (!active) return;
        setUsers(result);
        if (result.length > 0) setSelectedUser(result[0].name);
      })
      .catch((caught: unknown) => {
        if (active) setError(explainError(caught));
      })
      .finally(() => {
        if (active) setUsersLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedUser) return;
    let active = true;
    getUser(selectedUser)
      .then((result) => {
        if (active) setTodos(result.todos);
      })
      .catch((caught: unknown) => {
        if (active) setError(explainError(caught));
      })
      .finally(() => {
        if (active) setTodosLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedUser]);

  function begin(key: string, action: PendingAction): boolean {
    if (pending[key]) return false;
    setPending((current) => ({ ...current, [key]: action }));
    setError("");
    setNotice("");
    return true;
  }

  function finish(key: string) {
    setPending((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const label = newLabel.trim();
    if (!label || !selectedUser || !begin("create", "create")) return;
    try {
      const created = await createTodo(selectedUser, { label });
      if (created) setTodos((current) => [...current, created]);
      else await refreshTodos(selectedUser);
      setNewLabel("");
      setNotice("Todo created.");
    } catch (caught) {
      setError(explainError(caught));
    } finally {
      finish("create");
    }
  }

  async function handleToggle(todo: Todo) {
    const key = `todo-${todo.id}`;
    if (!begin(key, "update")) return;
    try {
      await updateTodo(todo.id, { is_done: !todo.is_done });
      setTodos((current) =>
        current.map((item) =>
          item.id === todo.id ? { ...item, is_done: !todo.is_done } : item,
        ),
      );
      setNotice("Todo updated.");
    } catch (caught) {
      setError(explainError(caught));
    } finally {
      finish(key);
    }
  }

  function startEditing(todo: Todo) {
    setEditingId(todo.id);
    setEditingLabel(todo.label);
  }

  async function handleSaveEdit(event: FormEvent<HTMLFormElement>, todo: Todo) {
    event.preventDefault();
    const label = editingLabel.trim();
    if (!label) {
      setError("A todo description cannot be empty.");
      return;
    }
    const key = `todo-${todo.id}`;
    if (!begin(key, "update")) return;
    try {
      await updateTodo(todo.id, { label });
      setTodos((current) =>
        current.map((item) =>
          item.id === todo.id ? { ...item, label } : item,
        ),
      );
      setEditingId(null);
      setNotice("Todo description updated.");
    } catch (caught) {
      setError(explainError(caught));
    } finally {
      finish(key);
    }
  }

  async function handleDelete(todo: Todo) {
    if (!window.confirm(`Delete “${todo.label}”? This cannot be undone.`))
      return;
    const key = `todo-${todo.id}`;
    if (!begin(key, "delete")) return;
    try {
      await deleteTodo(todo.id);
      setTodos((current) => current.filter((item) => item.id !== todo.id));
      setNotice("Todo deleted.");
    } catch (caught) {
      setError(explainError(caught));
    } finally {
      finish(key);
    }
  }

  async function handleTransfer(todo: Todo) {
    const destination = transferTargets[todo.id];
    if (!destination || destination === selectedUser) {
      setError("Choose a different user to transfer this todo.");
      return;
    }
    if (
      !window.confirm(
        `Transfer “${todo.label}” to ${destination}? The source todo will be deleted.`,
      )
    )
      return;

    const key = `todo-${todo.id}`;
    if (!begin(key, "transfer")) return;
    try {
      await createTodo(destination, {
        label: todo.label,
        is_done: todo.is_done,
      });
    } catch (caught) {
      setError(
        `Could not create the destination copy. The original is unchanged. ${explainError(caught)}`,
      );
      finish(key);
      return;
    }

    try {
      await deleteTodo(todo.id);
      setTodos((current) => current.filter((item) => item.id !== todo.id));
      setNotice(`Todo transferred to ${destination}.`);
    } catch (caught) {
      setError(
        `The destination copy was created, but the original could not be deleted. Both todos may now exist. ${explainError(caught)}`,
      );
      try {
        await refreshTodos(selectedUser);
      } catch {
        // Preserve the partial-transfer message; a reload can reconcile the list later.
      }
    } finally {
      finish(key);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>HOUSEHOLD TODO LIST · API DEMO</p>
            <h1>Make room for what matters.</h1>
            <p className={styles.subtitle}>
              A tiny task board, powered by a real REST API.
            </p>
          </div>
          <a
            className={styles.apiLink}
            href="https://playground.4geeks.com/todo/docs"
            target="_blank"
            rel="noreferrer"
          >
            API documentation <span aria-hidden="true">↗</span>
          </a>
          <Link className={styles.apiLink} href="/users">
            Browse users <span aria-hidden="true">→</span>
          </Link>
        </header>

        <section className={styles.board} aria-labelledby="board-title">
          <div className={styles.boardTop}>
            <div>
              <p className={styles.eyebrow}>YOUR HOUSEHOLD</p>
              <h2 id="board-title">Today&apos;s list</h2>
            </div>
            <label className={styles.userPicker}>
              <span>Viewing list for</span>
              {usersLoading ? (
                <span className={styles.loadingInline}>Loading users…</span>
              ) : users.length > 0 ? (
                <select
                  value={selectedUser}
                  onChange={(event) => {
                    setTodos([]);
                    setTodosLoading(true);
                    setError("");
                    setSelectedUser(event.target.value);
                  }}
                >
                  {users.map((user) => (
                    <option value={user.name} key={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              ) : (
                <span className={styles.loadingInline}>No users found</span>
              )}
            </label>
          </div>

          {error && (
            <p className={styles.alert} role="alert">
              {error}
            </p>
          )}
          {notice && !error && (
            <p className={styles.notice} role="status">
              {notice}
            </p>
          )}

          <form className={styles.addForm} onSubmit={handleCreate}>
            <label className={styles.srOnly} htmlFor="new-todo">
              New todo description
            </label>
            <input
              id="new-todo"
              value={newLabel}
              onChange={(event) => setNewLabel(event.target.value)}
              placeholder="What needs doing?"
              maxLength={250}
              required
            />
            <button
              className={styles.primaryButton}
              disabled={!selectedUser || Boolean(pending.create)}
              type="submit"
            >
              {pending.create ? "Adding…" : "Add todo"}
            </button>
          </form>

          <div className={styles.listHeading}>
            <h3>
              Tasks <span>{todos.length}</span>
            </h3>
            <p>Small steps make a good day.</p>
          </div>

          {todosLoading ? (
            <div className={styles.emptyState} role="status">
              <span className={styles.spinner} />
              Loading your todos…
            </div>
          ) : todos.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyIcon}>✳</span>
              <strong>Your list is clear.</strong>
              <span>Add a todo to get started.</span>
            </div>
          ) : (
            <ul className={styles.todoList}>
              {todos.map((todo) => {
                const busy = Boolean(pending[`todo-${todo.id}`]);
                return (
                  <li
                    className={`${styles.todo} ${todo.is_done ? styles.done : ""}`}
                    key={todo.id}
                  >
                    {editingId === todo.id ? (
                      <form
                        className={styles.editForm}
                        onSubmit={(event) => handleSaveEdit(event, todo)}
                      >
                        <input
                          aria-label="Edit todo description"
                          autoFocus
                          value={editingLabel}
                          onChange={(event) =>
                            setEditingLabel(event.target.value)
                          }
                          maxLength={250}
                          required
                        />
                        <button
                          className={styles.smallButton}
                          type="submit"
                          disabled={busy}
                        >
                          Save
                        </button>
                        <button
                          className={styles.textButton}
                          type="button"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </form>
                    ) : (
                      <>
                        <label className={styles.todoLabel}>
                          <input
                            type="checkbox"
                            checked={todo.is_done}
                            disabled={busy}
                            onChange={() => handleToggle(todo)}
                            aria-label={`${todo.is_done ? "Mark incomplete" : "Mark complete"}: ${todo.label}`}
                          />
                          <span className={styles.checkmark} aria-hidden="true">
                            ✓
                          </span>
                          <span className={styles.todoText}>{todo.label}</span>
                        </label>
                        <div className={styles.actions}>
                          <button
                            className={styles.textButton}
                            type="button"
                            disabled={busy}
                            onClick={() => startEditing(todo)}
                          >
                            Edit
                          </button>
                          <label
                            className={styles.srOnly}
                            htmlFor={`transfer-${todo.id}`}
                          >
                            Transfer {todo.label} to
                          </label>
                          <select
                            id={`transfer-${todo.id}`}
                            className={styles.transferSelect}
                            value={transferTargets[todo.id] ?? ""}
                            disabled={busy}
                            onChange={(event) =>
                              setTransferTargets((current) => ({
                                ...current,
                                [todo.id]: event.target.value,
                              }))
                            }
                          >
                            <option value="">Move to…</option>
                            {users
                              .filter((user) => user.name !== selectedUser)
                              .map((user) => (
                                <option key={user.id} value={user.name}>
                                  {user.name}
                                </option>
                              ))}
                          </select>
                          <button
                            className={styles.textButton}
                            type="button"
                            disabled={busy || !transferTargets[todo.id]}
                            onClick={() => handleTransfer(todo)}
                          >
                            {pending[`todo-${todo.id}`] === "transfer"
                              ? "Moving…"
                              : "Move"}
                          </button>
                          <button
                            className={styles.deleteButton}
                            type="button"
                            disabled={busy}
                            onClick={() => handleDelete(todo)}
                            aria-label={`Delete ${todo.label}`}
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <footer className={styles.boardFooter}>
            <span>
              <span className={styles.liveDot} /> Connected to 4Geeks Todo API
            </span>
            <span>Changes save as you go</span>
          </footer>
        </section>

        <p className={styles.learningNote}>
          Follow every request in your browser&apos;s <strong>Network</strong>{" "}
          tab. That&apos;s where the REST happens.
        </p>
      </div>
    </main>
  );
}
