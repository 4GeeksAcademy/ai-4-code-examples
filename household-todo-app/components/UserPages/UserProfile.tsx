"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getErrorMessage, getUser, HttpError, Todo } from "@/lib/todo-api";
import styles from "./UserPages.module.css";

type UserProfileProps = {
  userName: string;
};

export default function UserProfile({ userName }: UserProfileProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getUser(userName)
      .then((user) => {
        if (active) setTodos(user.todos);
      })
      .catch((caught: unknown) => {
        if (!active) return;
        if (caught instanceof HttpError && caught.status === 404)
          setNotFound(true);
        else setError(getErrorMessage(caught));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [userName, attempt]);

  const firstLetter = userName.charAt(0).toUpperCase() || "?";

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>HOUSEHOLD TODO LIST · API DEMO</p>
            <h1 className={styles.title}>A little more focus.</h1>
            <p className={styles.subtitle}>
              One person&apos;s list, loaded from the API.
            </p>
          </div>
          <a
            className={styles.apiLink}
            href="https://playground.4geeks.com/todo/docs"
            target="_blank"
            rel="noreferrer"
          >
            API documentation ↗
          </a>
        </header>

        <Link className={styles.backLink} href="/users">
          <span aria-hidden="true">←</span> All household members
        </Link>

        <section className={styles.card} aria-labelledby="profile-name">
          {loading ? (
            <div className={styles.loading} role="status">
              <span className={styles.spinner} />
              Loading {userName}&apos;s todos…
            </div>
          ) : notFound ? (
            <div className={styles.error} role="alert">
              <strong>User not found</strong>
              <span>There isn&apos;t a todo list for “{userName}”.</span>
              <Link className={styles.retry} href="/users">
                Browse household members
              </Link>
            </div>
          ) : error ? (
            <div className={styles.error} role="alert">
              <strong>We couldn&apos;t load this todo list.</strong>
              <span>{error}</span>
              <button
                className={styles.retry}
                type="button"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  setNotFound(false);
                  setAttempt((current) => current + 1);
                }}
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              <div className={styles.profileTop}>
                <div className={styles.profileName}>
                  <span className={styles.profileAvatar} aria-hidden="true">
                    {firstLetter}
                  </span>
                  <div>
                    <p className={styles.eyebrow}>TODO LIST FOR</p>
                    <h2 id="profile-name">{userName}</h2>
                  </div>
                </div>
              </div>
              <h3 className={styles.taskTitle}>
                Tasks{" "}
                <small>
                  {todos.length} {todos.length === 1 ? "item" : "items"}
                </small>
              </h3>
              {todos.length === 0 ? (
                <div className={styles.empty}>
                  <strong>A clear day.</strong>
                  <span>{userName} doesn&apos;t have any todos yet.</span>
                </div>
              ) : (
                <ul className={styles.todoList}>
                  {todos.map((todo) => (
                    <li
                      className={`${styles.todo} ${todo.is_done ? styles.complete : ""}`}
                      key={todo.id}
                    >
                      <span
                        className={styles.status}
                        aria-label={
                          todo.is_done ? "Completed" : "Not completed"
                        }
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span className={styles.label}>{todo.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </section>

        <p className={styles.learningNote}>
          This page is <strong>/users/{encodeURIComponent(userName)}</strong>;
          the API resource is{" "}
          <strong>/todo/users/{encodeURIComponent(userName)}</strong>.
        </p>
      </div>
    </main>
  );
}
