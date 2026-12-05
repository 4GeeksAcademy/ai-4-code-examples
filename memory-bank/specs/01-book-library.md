---
title: Book Library Index and Details
summary: Product specification for browsing the LibraryAPI book collection and viewing individual book details.
state: draft
---

# Book Library Index and Details

## Overview

Build a responsive, read-only book catalogue using the LibraryAPI at <https://library.dotlag.space/>. Visitors can browse the available books from an index and open a dedicated details page for a selected book. The app presents the API's catalogue data without creating a separate source of truth.

## Users and goals

- **Catalogue visitor:** Wants to scan available books and identify a title of interest.
- **Catalogue visitor:** Wants to inspect a book's metadata and reading-status flags before deciding whether it is relevant.

## User stories

1. As a visitor, I want to see the available books in one index so that I can browse the collection.
2. As a visitor, I want each book entry to show its cover (when available), title, and author (when available) so that I can recognize books quickly.
3. As a visitor, I want to open a book from the index so that I can see its full available information.
4. As a visitor, I want clear loading, empty, and error states so that I understand what is happening if the catalogue cannot be displayed.
5. As a visitor, I want a clear way back to the index from a book page so that I can continue browsing.

## Scope

### In scope

- A book index at `/`.
- A book details route at `/books/[id]`.
- Read-only data retrieval from the LibraryAPI.
- Responsive, accessible presentation of the fields returned by the API.
- Loading, empty, not-found, and API/network error handling.

### Out of scope

- Adding, editing, or deleting books, even though the API exposes write endpoints.
- Authentication, accounts, personal lists, reviews, or user-specific reading progress.
- Search, sorting, filtering, pagination, or recommendations. These features are not planned for this project.
- Enriching or correcting catalogue metadata from another source.

## Visual direction

- Use a very simple, uncluttered interface that keeps the books and their covers as the focus.
- Use a warm, pastel color palette for page backgrounds, surfaces, and accents, while maintaining readable text contrast.
- Keep visual styling consistent between the index and details page; avoid decorative complexity that competes with book covers.

## Functional requirements

### Book index

- **FR-1:** The home route must request the collection from `GET https://library.dotlag.space/library`.
- **FR-2:** The API responds with `{ "books": Book[], "count": number }`. Render the returned books and use `count` as the collection total when presenting one.
- **FR-3:** Each book item must provide a link to `/books/{id}`. Do not create a details link for a record without a usable `id`; handle this defensively even though current records have IDs.
- **FR-4:** Each item must show the title and, when available, the author and cover image. If the cover is missing or cannot load, show a neutral fallback rather than a broken-image indicator.
- **FR-4a:** Present the index as a cover-led responsive grid, with book covers as the primary visual element and the title and author as supporting information.
- **FR-5:** If the collection is valid but empty, show an empty-state message. If the request fails or the response cannot be used, show an error state with a retry action or a clear reload path.

### Book details

- **FR-6:** The details route must request the selected record from `GET https://library.dotlag.space/library/{id}`.
- **FR-7:** Present the available title, author, cover, publication year, page count, ISBN-10, ISBN-13, `have_read`, and `is_awesome` values. Omit unavailable optional values rather than rendering `null`, `undefined`, or fabricated data.
- **FR-8:** A missing record (HTTP 404) must produce a not-found state with a link back to `/`.
- **FR-9:** Other API/network failures must produce a recoverable error state with a route back to the index.
- **FR-10:** Provide a visible, keyboard-accessible link back to the book index.

### Accessibility and responsive behavior

- **FR-11:** All interactive links must be keyboard accessible and have meaningful accessible names.
- **FR-12:** Cover images must have alternative text that identifies the book; decorative fallback artwork must not add redundant screen-reader content.
- **FR-13:** Content must remain usable at narrow mobile widths and on larger screens, without requiring horizontal scrolling.
- **FR-14:** Status values must be conveyed in text, not by color alone.
- **FR-15:** Display `have_read` with the human-readable label “Read” or “Not read,” and `is_awesome` with “Marked awesome” or “Not marked awesome.”

## Data contract

The live OpenAPI document is available at <https://library.dotlag.space/openapi.json>. At the time of writing, the relevant schemas are:

- **Book:** `id` (integer or null), `title` (string, required), `author` (string or null), `cover` (string or null), `num_pages` (integer or null), `year_published` (integer or null), `isbn13` (string or null), `isbn10` (string or null), `is_awesome` (boolean; defaults to true), `have_read` (boolean; defaults to false).
- **Books:** `books` (array of `Book`) and `count` (integer).

Treat optional and nullable metadata as genuinely absent when null. Preserve the API field meanings: `have_read` describes whether the catalogue record is marked read, and `is_awesome` is an API-provided flag; do not infer ratings or user-specific opinions from either value.

The list endpoint currently returns the complete collection without pagination or query parameters. The API contract may change, so validate data at the integration boundary and avoid assuming a fixed number of records.

## Acceptance criteria

- Given a successful non-empty list response, the index displays the returned books and each usable record links to the matching details route.
- Given a book with missing author or cover data, the index and details page remain readable and do not show null-like values or broken image UI.
- Given a valid details response, the details page displays every available field from the data contract, including the two boolean flags in understandable text.
- Given an unknown ID, the details route displays a not-found state and a working link to the index.
- Given an API failure, the affected route displays an understandable error state instead of crashing or appearing to contain no books.
- Index and details routes remain navigable using a keyboard and usable on mobile and desktop viewports.
- The application makes only read requests to the LibraryAPI for this feature.

## Open questions

