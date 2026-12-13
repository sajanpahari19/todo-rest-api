# To-Do List REST API

A REST API for a collaborative To-Do List application, built with **Node.js**, **Express** and **MongoDB (Mongoose)**.

## Features

- Full CRUD for tasks: create, list, get one, replace (PUT), partial update (PATCH), delete
- Filtering with `GET /api/tasks?completed=true|false`
- Request validation with clear `400 Bad Request` messages
- `404 Not Found` for missing tasks and unknown routes
- Global error handler: unexpected failures return a clean `500 Internal Server Error` and never expose stack traces
- Automatic `createdAt` / `updatedAt` timestamps

## Project structure

```
todo-rest-api/
├── src/
│   ├── server.js              # entry point: loads .env, connects DB, starts server
│   ├── app.js                 # Express app: middleware, routes, error handling
│   ├── config/database.js     # MongoDB connection
│   ├── models/task.model.js   # Task schema
│   ├── routes/task.routes.js  # /api/tasks route map
│   ├── controllers/task.controller.js
│   ├── middleware/validate.js
│   ├── middleware/errorHandler.js
│   └── utils/ (HttpError.js, asyncHandler.js)
├── postman/Todo-REST-API.postman_collection.json
├── api.http                   # same requests for the VS Code REST Client
├── SETUP.md                   # database and environment setup guide
└── .env.example
```

## Quick start

```bash
npm install
cp .env.example .env        # then set MONGODB_URI
npm run dev
```

See **[SETUP.md](SETUP.md)** for full local and MongoDB Atlas instructions.

## Endpoints

| Method | Endpoint | Description | Success |
|--------|----------|-------------|---------|
| POST | `/api/tasks` | Create a task (`title` required) | 201 |
| GET | `/api/tasks` | List tasks, optional `?completed=true\|false` | 200 |
| GET | `/api/tasks/:id` | Get one task | 200 |
| PUT | `/api/tasks/:id` | Replace a task (`title` required) | 200 |
| PATCH | `/api/tasks/:id` | Update some fields | 200 |
| DELETE | `/api/tasks/:id` | Delete a task | 204 |

### Task object

```json
{
  "id": "6759f1c2a1b2c3d4e5f60718",
  "title": "Finish Week 7 REST API report",
  "description": "Add screenshots and APA references",
  "isCompleted": false,
  "dueDate": "2026-12-20T00:00:00.000Z",
  "createdAt": "2026-12-13T10:15:00.000Z",
  "updatedAt": "2026-12-13T10:15:00.000Z"
}
```

### Error format

```json
{
  "success": false,
  "error": { "status": 400, "message": "Validation failed", "details": ["title is required"] }
}
```

## Author

Sajan Pahari, International American University
