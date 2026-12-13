# Database Setup Guide

How to configure the environment and connect the To-Do REST API to a MongoDB database, either on your own computer (local) or in the cloud (MongoDB Atlas).

## 1. Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18 or newer | https://nodejs.org |
| MongoDB Community Server (local option) | 7 or newer | https://www.mongodb.com/try/download/community |
| MongoDB Compass (optional, to view data) | latest | https://www.mongodb.com/try/download/compass |
| Postman | latest | https://www.postman.com/downloads |

## 2. Install the project

```bash
git clone https://github.com/SampadaSyangbo/todo-rest-api.git
cd todo-rest-api
npm install
```

## 3. Create the `.env` file

Copy the example file and edit it:

```bash
# Windows (PowerShell)
copy .env.example .env
# macOS / Linux
cp .env.example .env
```

| Variable | Meaning | Example |
|----------|---------|---------|
| `PORT` | Port the API listens on | `3000` |
| `MONGODB_URI` | MongoDB connection string, including the database name | see below |

`.env` is listed in `.gitignore`, so your connection string is never pushed to GitHub.

## 4a. Option A: local MongoDB

1. Install MongoDB Community Server and leave "Install MongoDB as a Service" ticked, so it starts automatically.
2. Open MongoDB Compass and connect to `mongodb://127.0.0.1:27017` to confirm it is running.
3. In `.env` set:

   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_api
   ```

The `todo_api` database and the `tasks` collection are created automatically the first time a task is saved.

## 4b. Option B: MongoDB Atlas (cloud)

1. Create a free M0 cluster at https://cloud.mongodb.com.
2. **Database Access**: add a database user with a username and password.
3. **Network Access**: add your IP address (or `0.0.0.0/0` for testing only).
4. **Connect, then Drivers**: copy the connection string and add the database name before the `?`:

   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/todo_api?retryWrites=true&w=majority
   ```

## 5. Start the server

```bash
npm run dev     # restarts automatically on file changes (nodemon)
# or
npm start
```

Expected output:

```
[db] Connected to MongoDB database "todo_api"
[server] Listening on http://localhost:3000
```

Open http://localhost:3000 in a browser. You should see `"To-Do REST API is running"`.

## 6. Test the live endpoints

- **Postman:** File, then Import, then choose `postman/Todo-REST-API.postman_collection.json`. Run **1. Create Task** first: it saves the new task's id into `{{taskId}}` automatically for the other requests.
- **VS Code:** install the *REST Client* extension, open `api.http`, and click **Send Request** above each block.

## 7. Troubleshooting

| Problem | Fix |
|---------|-----|
| `MONGODB_URI is missing` | The `.env` file is missing or not in the project root folder. |
| `connect ECONNREFUSED 127.0.0.1:27017` | The local MongoDB service is not running. Start it from Windows *Services* ("MongoDB Server"). |
| `bad auth` (Atlas) | Wrong username or password in the URI, or special characters in the password that need URL-encoding. |
| Atlas timeout | Your IP is not on the Network Access list. |
| `EADDRINUSE :3000` | Another program uses port 3000. Change `PORT` in `.env`. |
