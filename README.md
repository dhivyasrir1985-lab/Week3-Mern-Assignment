# Week 3 — Full Stack MERN Solutions

A complete starter implementation for the Week 3 assignment brief:
- React frontend connected to an Express API using Axios
- User registration/login with JWT authentication
- Protected React routes and Context API state
- MongoDB persistence with Mongoose
- Task CRUD, status/priority filtering, and search
- Image upload with Multer, plus client-side image preview
- User REST API and Postman collection

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm
- MongoDB running locally **or** a MongoDB Atlas connection string

## 1. Configure the backend

Open a terminal in `backend`:

```bash
npm install
```

Copy `.env.example` to `.env` and edit it:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/week3_task_manager
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_ORIGIN=http://localhost:5173
```

If local MongoDB installation is unavailable, create a free MongoDB Atlas cluster, create a database user, allow your current IP in Network Access, and paste the Atlas connection string as `MONGODB_URI`. Replace `<password>` and URL-encode special characters in the password.

Start the API:

```bash
npm run dev
```

Expected message: `API listening on port 5000`. Visit `http://localhost:5000/api/health`.

## 2. Configure the frontend

Open a second terminal in `frontend`:

```bash
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`).

## 3. Use the application

1. Register a new account.
2. Log in. The JWT is stored in localStorage for this learning project.
3. Create, edit, complete, and delete tasks.
4. Search tasks or filter by status and priority.
5. Use the profile image upload panel to upload an image and see its preview.

## API routes

All routes are prefixed with `/api`.

| Method | Route | Auth | Purpose |
|---|---|---:|---|
| GET | `/health` | No | API health check |
| POST | `/auth/register` | No | Register user |
| POST | `/auth/login` | No | Log in and receive JWT |
| GET | `/users/me` | Yes | Read current user |
| PUT | `/users/me` | Yes | Update current user's name |
| DELETE | `/users/me` | Yes | Delete current user and their tasks |
| GET | `/users` | Yes | List users (learning/demo endpoint) |
| GET | `/tasks` | Yes | List current user's tasks; supports `status`, `priority`, `search` |
| POST | `/tasks` | Yes | Create task |
| GET | `/tasks/:id` | Yes | Read one task |
| PUT | `/tasks/:id` | Yes | Update task |
| DELETE | `/tasks/:id` | Yes | Delete task |
| POST | `/upload` | Yes | Upload one image using field name `image` |

JWT header: `Authorization: Bearer YOUR_TOKEN`.

## Postman

Import `postman/Week3-MERN.postman_collection.json`. First register or log in, then copy the returned token into the collection variable `token`. The collection includes user, task CRUD, and upload requests.

## Project structure

```text
Week3-MERN-Solutions/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── middleware/auth.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/User.js
│   │   ├── models/Task.js
│   │   ├── routes/authRoutes.js
│   │   ├── routes/userRoutes.js
│   │   ├── routes/taskRoutes.js
│   │   ├── routes/uploadRoutes.js
│   │   └── server.js
│   ├── uploads/.gitkeep
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/axios.js
│   │   ├── context/AuthContext.jsx
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
└── postman/
```

## Notes
- This is an educational project, not a production-ready authentication system. For production, use secure httpOnly cookies, rate limiting, stricter validation, CSRF protections where relevant, and managed file storage.
- Uploaded files are stored locally in `backend/uploads`. This folder is ignored by Git except for `.gitkeep`.
- Do not commit `.env`, real database credentials, or JWT secrets.
- Test the API and application on your own machine before submitting. Be prepared to explain the routes, middleware, Mongoose models, JWT flow, React Context, and Multer upload flow.
