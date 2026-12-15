"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getUsers, HttpError, User } from "@/lib/todo-api";
import styles from "./UserPages.module.css";

function errorMessage(error: unknown) {
  if (error instanceof HttpError) return error.message;
  return "Could not reach the Todo API. Check your connection and try again.";
}

export default function UsersIndex() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getUsers()
      .then((result) => {
        if (active) setUsers(result);
      })
      .catch((caught: unknown) => {
        if (active) setError(errorMessage(caught));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>HOUSEHOLD TODO LIST · API DEMO</p>
            <h1 className={styles.title}>People &amp; plans.</h1>
            <p className={styles.subtitle}>
              Choose a household member to see what&apos;s on their list.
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

        <section className={styles.card} aria-labelledby="users-heading">
          <div className={styles.cardHeader}>
            <h2 id="users-heading">Your household</h2>
            {!loading && !error && (
              <span
                className={styles.count}
                aria-label={`${users.length} users`}
              >
                {users.length}
              </span>
            )}
          </div>

          {loading ? (
            <div className={styles.loading} role="status">
              <span className={styles.spinner} />
              Loading users…
            </div>
          ) : error ? (
            <div className={styles.error} role="alert">
              <strong>We couldn&apos;t load the users.</strong>
              <span>{error}</span>
              <button
                className={styles.retry}
                type="button"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  setAttempt((current) => current + 1);
                }}
              >
                Try again
              </button>
            </div>
          ) : users.length === 0 ? (
            <div className={styles.emptyIndex}>No users are available yet.</div>
          ) : (
            <ul className={styles.userList}>
              {users.map((user) => (
                <li key={user.id}>
                  <Link
                    className={styles.userLink}
                    href={`/users/${encodeURIComponent(user.name)}`}
                  >
                    <span className={styles.avatar} aria-hidden="true">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                    <span className={styles.userName}>{user.name}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className={styles.learningNote}>
          Select a person to load their todos from the API.
        </p>
      </div>
    </main>
  );
}
