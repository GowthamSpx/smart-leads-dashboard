# Smart Leads Dashboard

A full-stack MERN + TypeScript Lead Management Dashboard built for the Full Stack Internship Assignment.

## Features

- JWT authentication
- User registration and login
- Password hashing with bcrypt
- Protected routes
- Role-based access control: Admin and Sales User
- Lead CRUD
- Backend filtering by status and source
- Debounced search by name/email
- Latest/oldest sorting
- Backend pagination with 10 records per page
- CSV export
- Loading, empty, and error states
- Form validation
- Responsive dashboard UI
- Dark mode support
- Docker setup for MongoDB and backend

## Tech Stack

### Frontend
- React.js
- TypeScript
- TailwindCSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- Zod validation

## Folder Structure

```txt
smart-leads-dashboard/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      types/
      utils/
      validators/
  frontend/
    src/
      api/
      components/
      context/
      hooks/
      pages/
      types/
      utils/
  API_DOCUMENTATION.md
  docker-compose.yml
```

## Like I am 6: Setup Instructions

### Step 1: Install required tools

Install these on your laptop:

1. Node.js LTS
2. MongoDB Compass or MongoDB Community Server
3. VS Code
4. Git
5. Docker Desktop, optional but recommended

### Step 2: Open the project

Open VS Code, then open this folder:

```bash
smart-leads-dashboard
```

### Step 3: Start MongoDB

You have two options.

#### Option A: Without Docker

Start MongoDB locally. Your MongoDB URL will be:

```bash
mongodb://localhost:27017/smart_leads_dashboard
```

#### Option B: With Docker

From the project root, run:

```bash
docker compose up -d mongodb
```

### Step 4: Setup backend

Open a terminal in VS Code:

```bash
cd backend
npm install
```

Create a `.env` file inside `backend` and copy this:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart_leads_dashboard
JWT_SECRET=my_super_secret_key_change_later
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start backend:

```bash
npm run dev
```

Backend should run on:

```txt
http://localhost:5000
```

Check health:

```txt
http://localhost:5000/health
```

### Step 5: Setup frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend` and copy this:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Frontend should run on:

```txt
http://localhost:5173
```

### Step 6: Use the app

1. Open `http://localhost:5173`
2. Click Register
3. Create an admin account
4. Add leads
5. Try filters: status, source, search, sort
6. Export CSV
7. Create a sales user and check that delete button is not shown

## Docker Backend Setup

To run MongoDB and backend with Docker:

```bash
docker compose up --build
```

Then run frontend separately:

```bash
cd frontend
npm install
npm run dev
```

## GitHub Submission Checklist

Before submitting, make sure you have:

- GitHub repository URL
- Updated resume
- README.md
- `.env.example` in backend and frontend
- API_DOCUMENTATION.md
- Clean folder structure
- TypeScript code only
- No hardcoded production secrets
- Deployment link if possible



## Recommended Git Commits

Use clean commits like:

```bash
git init
git add .
git commit -m "Initial MERN TypeScript project setup"
git commit -m "Add JWT authentication and RBAC"
git commit -m "Add leads CRUD with filters and pagination"
git commit -m "Build responsive dashboard UI"
git commit -m "Add Docker setup and documentation"
```
