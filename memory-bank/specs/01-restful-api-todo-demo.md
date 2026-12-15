---
title: RESTful API Todo Demo
summary: A small teaching app that demonstrates CRUD interactions with a REST API.
status: draft
---

# RESTful API Todo Demo

## Purpose

Build the Household Todo List as a small, approachable coding-bootcamp demo for learning how a frontend communicates with a RESTful API. The app should make the request/response cycle visible in ordinary UI behavior rather than hide it behind a large framework or abstraction.

## Audience

Bootcamp learners who know basic HTML, CSS, and JavaScript/TypeScript and are beginning to work with APIs.

## Learning goals

Learners should be able to trace how the app:

- Reads data from an API and renders it (`GET`).
- Sends new data to an API (`POST`).
- Changes existing data (`PUT`).
- Removes data (`DELETE`).
- Handles loading, empty, success, and error states.
- Uses a response status and body to update the interface.

## User story

As a household member, I want to view and manage a list of todos associated with a user, so that our household can keep track of tasks.

## Scope

### In scope

- Display users available through the Todo API.
- Select a user and display that user's todos.
- Create a todo for the selected user.
- Mark a todo complete/incomplete and edit its description.
- Transfer a todo to another user by creating a copy for the destination user, then deleting the source todo.
- Delete a todo after the user confirms the action.
- Communicate loading, empty, success, and recoverable error states in the interface.
- Keep API calls understandable to beginners; use the browser's `fetch` API and avoid adding a data-fetching library for this demo.

### Out of scope for the first version

- Authentication, authorization, or private user data.
- Real-time synchronization, offline support, or optimistic updates.
- Production-grade account management or multi-device guarantees.
- Atomic or server-side transfer of todos between users; the API has no dedicated transfer operation.
- A custom backend or database; the 4Geeks Playground Todo API is the service for this demo.

## Functional requirements

1. On initial load, fetch users from `GET /todo/users` and display them for selection. The endpoint supports `offset` and `limit` query parameters.
2. When a user is selected, fetch `GET /todo/users/{user_name}` and display the returned user's `todos`.
3. Show a visible loading state while each required read is in progress.
4. Show a useful empty state when the selected user has no todos.
5. Allow a user to submit a non-empty todo description. On success, show the created todo and clear the form; on failure, preserve the entered description and explain that the save failed.
6. Allow a todo's completion state and description to be updated with `PUT /todo/todos/{todo_id}`. Send the supported `is_done` and/or `label` fields. Reflect successful changes in the UI; if the request fails, show an error and keep the user informed of the actual saved state.
7. Ask for confirmation before deletion. Remove the todo from the UI only after the API confirms success; otherwise, show an error and retain it.
8. Allow a user to transfer a todo to a different user. Create the destination todo first with the source todo's `label` and `is_done` values using `POST /todo/todos/{destination_user_name}`. Delete the source todo with `DELETE /todo/todos/{todo_id}` only after the create request succeeds.
9. Do not allow transfer to the same user. Ask for confirmation before beginning the transfer because it ultimately deletes the source todo.
10. If creating the destination todo fails, leave the source todo unchanged and report the failure. If destination creation succeeds but source deletion fails, keep the source todo visible and clearly report that a copy was created but the original could not be deleted; do not automatically repeat the create request.
11. Prevent duplicate submissions while a create/update/delete/transfer request for the same action is pending, or otherwise make pending state clear to the user.
12. Use the API response and status to determine success or failure; do not treat every completed `fetch` call as a successful operation.
13. Keep the API base URL and endpoint details in one easy-to-find location. The documented server prefix is `/todo`; prepend it to the endpoint paths below. Follow the request and response formats in the OpenAPI documentation.

## API operations used

The API documentation is published at [4Geeks Playground Todo API](https://playground.4geeks.com/todo/docs). Its OpenAPI server prefix is `/todo`, so the full base URL is `https://playground.4geeks.com/todo`.

| App action                   | Method and path                | Request/response notes                                                                     |
| ---------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------ |
| List users                   | `GET /todo/users`              | Returns `{ "users": [{ "name", "id" }] }`; supports `offset` and `limit`.                  |
| Read selected user and todos | `GET /todo/users/{user_name}`  | Returns the user's `name` and `todos`; todo fields are `id`, `label`, and `is_done`.       |
| Create a todo                | `POST /todo/todos/{user_name}` | JSON body requires `label`; `is_done` defaults to `false`. Success is documented as `201`. |
| Update a todo                | `PUT /todo/todos/{todo_id}`    | JSON body may include `label` and/or `is_done`. Success is documented as `200`.            |
| Delete a todo                | `DELETE /todo/todos/{todo_id}` | Success is documented as `200` or `204`.                                                   |

Creating a user with `POST /todo/users/{user_name}` is available if a learner needs a new list; it does not require a request body and documents `201` success. User deletion is not part of this demo.

### Transfer behavior

The API does not provide an atomic transfer endpoint. The app implements transfer as two separate requests: create the destination todo with the source todo's `label` and `is_done`, then delete the source todo. This preserves the todo's visible content and completion state, but the pair of requests is not transactional. If the create succeeds and the delete fails, both todos will exist; tell the user what happened and avoid silently retrying the create.

## Acceptance criteria

- A learner can follow the UI flow to list users and todos, create, update, delete, and transfer todos against the Playground API.
- Each operation maps to the HTTP methods, paths, and payload fields in the API operations table above.
- A transfer creates the destination todo before deleting the source and preserves both `label` and `is_done`.
- Transfer failure states are handled honestly: a failed create leaves the source intact; a failed delete after a successful create is reported as a partial transfer without an automatic duplicate create.
- The interface provides clear loading, empty, and error feedback for reads and writes.
- Failed writes do not silently appear as successful changes.
- The browser's network panel can be used to inspect the requests, methods, payloads, and responses for the CRUD operations.
- Setup and run instructions are available in the project README before the demo is presented to learners.

## Teaching notes

- Demonstrate one request at a time and relate the UI action to the HTTP method.
- Keep request construction close enough to the feature that learners can find it; extract a small API helper only when it improves clarity.
- Explain that the Playground API is an external learning service and may have availability, CORS, or persistence limitations. Verify its current behavior before class and do not promise durable or private data.
- Prefer explicit, readable handling of non-2xx responses over clever abstractions.

## Dependencies and implementation checks

- The API's documented error responses include `404` for missing users/todos and `422` for validation errors. Check `response.ok` and handle non-2xx responses; account for successful `204` deletes that have no response body.
- Verify that browser requests from the app's development and deployment origins are allowed by CORS before teaching the demo.
- Recheck the linked OpenAPI documentation if the API changes; the request and response contract is external to this repository.
- A transfer consists of two requests and cannot be made atomic with the documented API. The interface must explain the partial-success case where destination creation succeeds but source deletion fails.
