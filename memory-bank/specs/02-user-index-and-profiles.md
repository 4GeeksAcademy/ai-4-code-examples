---
title: User Index and Todo Profiles
summary: Add a browsable users index and per-user todo pages using the REST API.
status: draft
---

# User Index and Todo Profiles

## Purpose

Extend the Household Todo List demo with clear, shareable routes for browsing household members and their todos. This feature demonstrates how URL paths identify resources and how a frontend uses route parameters to fetch API data.

## User story

As a household member, I want to see who has a todo list and open a dedicated page for each person, so that I can quickly find and manage that person's tasks.

## Learning goals

Learners should be able to trace how the app:

- Fetches a collection of users and renders links (`GET /todo/users`).
- Uses a dynamic route segment such as `/users/Sombra` to identify the selected user.
- Reads that user's todos (`GET /todo/users/{user_name}`).
- Uses links and browser navigation to move between an index and detail pages.
- Handles missing users, loading, empty data, and API errors in routed pages.

## Scope

### In scope

- A users index at `/users` listing the users returned by the API.
- A user detail page at `/users/[user_name]`, e.g. `/users/Sombra`, showing that user's todos.
- Links from the index to each user's page, using the API user name in the path.
- A clear way to return from a user page to the users index.
- Read-only list/detail route behavior for this feature; existing todo management capabilities may be reused on the user page where appropriate.
- Loading, empty, and error states consistent with the existing demo.

### Out of scope

- Creating or deleting users through the interface.
- User authentication or private profiles.
- Pagination controls unless the user list grows beyond the API's default/selected page size.
- New API endpoints or backend changes.

## Functional requirements

1. `/users` fetches the user collection from `GET /todo/users` and renders each user's name as a link to `/users/{user_name}`.
2. Encode user names as URL path segments when generating links. The route must correctly resolve names containing spaces or reserved URL characters supported by the API.
3. If the API returns no users, show a friendly empty state rather than a blank page.
4. `/users/{user_name}` reads the route's `user_name` parameter and fetches `GET /todo/users/{user_name}`.
5. The user page identifies the selected user and lists their todos, including each todo's description and completion state.
6. A user with no todos receives a clear empty state.
7. While each API read is pending, show a visible loading state. Failure to fetch the index or a profile displays a useful, recoverable error and a way to retry or navigate back.
8. If the API returns `404` for a requested user, show a not-found state with a link to `/users`; do not show it as a generic empty todo list.
9. The index and profile routes work when opened directly, refreshed, or navigated to with browser back/forward controls.
10. Keep user navigation discoverable. The `/users` page is the canonical list route; the application may set it as the home route or provide a visible entry point from the current home page.
11. Use Next.js App Router dynamic route conventions (`app/users/page.tsx` and `app/users/[user_name]/page.tsx`) and the existing API helper where practical. Keep the fetch flow readable for learners.

## Acceptance criteria

- A learner can navigate to `/users`, see API users, and open a user profile.
- Visiting `/users/Sombra` displays Sombra's API-backed todos when that user exists.
- Profile data matches the current API response and is not hard-coded.
- Empty users and empty todos are distinct from loading and error states.
- An unknown user produces a clear not-found state and a route back to the user index.
- URL encoding, direct navigation, refresh, and browser history work for supported user names.
- Learners can inspect the `GET` requests in browser developer tools and identify the collection and resource URLs.

## API contract

The feature uses the existing [4Geeks Playground Todo API](https://playground.4geeks.com/todo/docs), whose server prefix is `/todo`:

| Page                 | Method and API path           | Data used                                                                  |
| -------------------- | ----------------------------- | -------------------------------------------------------------------------- |
| `/users`             | `GET /todo/users`             | `users` array containing each user's `name` and `id`.                      |
| `/users/{user_name}` | `GET /todo/users/{user_name}` | User `name` and `todos` array; each todo has `id`, `label`, and `is_done`. |

The API user name is the route identifier for this demo. The frontend should safely encode it in links and requests; route decoding behavior should be checked in the chosen Next.js version.

## Teaching notes

- Explain the difference between the UI route (`/users/Sombra`) and API resource (`/todo/users/Sombra`).
- Show that a collection endpoint returns many resources while the parameterized endpoint returns one user's resource and nested todos.
- Compare in-app navigation with directly loading the profile URL.
- Avoid teaching API calls from both server and client indiscriminately; use one consistent, easy-to-explain fetch approach for these routes and clarify where it runs.
