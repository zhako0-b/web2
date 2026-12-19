# Assignment 1 - Books API (Node.js)

**Full name:** Orynbasar Zharkynbek
**Group:** SE-2532
**Last digit of student ID:** 1
**Variant:** 1 - Books (`/api/books`)

A JSON REST API built with pure Node.js (no frameworks). Data is stored in `data/books.json`.

## Install and run

```bash
npm install
npm start        # starts the server on port 3000 (or process.env.PORT)
npm run dev      # starts with auto-restart (node --watch)
```

Requires Node.js 22 or newer. There are no runtime dependencies.

## Book fields

| Field | Rule |
|---|---|
| title | required, non-empty string |
| author | required, non-empty string |
| year | required, integer from 1450 to the current year |
| isRead | optional, boolean |

The server sets `id` (UUID), `createdAt` and `updatedAt`. Other fields sent by the client are ignored.

## Endpoints

| Method | Path | Description | Example |
|---|---|---|---|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/books` | List books, optional filter `?author=` (case-insensitive exact match) | `curl "http://localhost:3000/api/books?author=Frank%20Herbert"` |
| GET | `/api/books/:id` | Get one book | `curl http://localhost:3000/api/books/<id>` |
| POST | `/api/books` | Create a book (201 + Location) | `curl -X POST http://localhost:3000/api/books -H "Content-Type: application/json" -d '{"title":"Dune","author":"Frank Herbert","year":1965}'` |
| PUT | `/api/books/:id` | Replace a book | `curl -X PUT http://localhost:3000/api/books/<id> -H "Content-Type: application/json" -d '{"title":"Dune","author":"Frank Herbert","year":1965,"isRead":true}'` |
| PATCH | `/api/books/:id` | Update only the fields sent | `curl -X PATCH http://localhost:3000/api/books/<id> -H "Content-Type: application/json" -d '{"isRead":true}'` |
| DELETE | `/api/books/:id` | Delete a book (204) | `curl -X DELETE http://localhost:3000/api/books/<id>` |

On Windows PowerShell use `curl.exe` instead of `curl` and send JSON from a file (`--data "@body.json"`) to avoid quoting problems.

## Testing

Import `postman/assignment1.postman_collection.json` into Postman. It has one request for each endpoint plus four error cases (invalid JSON, validation error, 404, 405).

## Project structure

```
src/
  server.js     server, request logger, top-level error handling
  router.js     matches method and path to a handler (404, 405)
  handlers.js   one function per endpoint
  storage.js    readAll() / writeAll() with fs/promises
  validate.js   validation rules for books
  utils.js      sendJson(), parseBody(), HttpError
data/books.json
postman/assignment1.postman_collection.json
```