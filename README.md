
# Library Management (mini assignment)

This project implements a minimal in-memory library management service with TDD-style unit tests.

## What I implemented
- Models: `Book`, `User`
- Service: `LibraryService` (add/list/borrow/return)
- Tests: `tests/LibraryService.test.js` (Jest)

## Architectural decisions & assumptions
- In-memory data store (Maps) for simplicity and speed. This keeps the implementation small and focused for the assignment.
- `Book` objects include a `copies` count. When `copies` reaches 0 the book is removed from the library list (per the story requirement).
- `User` tracks borrowed book ids (a Set). Business rules enforced in `User`/`LibraryService`:
	- A user can borrow at most 2 books concurrently.
	- A user cannot borrow more than one copy of the same book at the same time.
- Error handling: methods throw `Error` with descriptive messages for invalid actions (book not found, limit reached, already borrowed, etc.).

## How to run
1. Install dependencies:

```powershell
npm install
```

2. Run tests:

```powershell
npm test
```

## Next steps / improvements (if extended)
- Persist data to a database (SQLite/Postgres) and add repository layer.
- Add HTTP API (Express) with request validation and authentication.
- Add more comprehensive tests for concurrency and edge cases.

## Notes
- Kept the implementation intentionally small and readable. Follows KISS and DRY.

# LibraryManagement
