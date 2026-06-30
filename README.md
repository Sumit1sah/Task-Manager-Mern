# TaskFlow — MERN Task Manager

A full-stack productivity web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) featuring JWT authentication, complete CRUD operations, filtering/searching/sorting, and a real-time statistics dashboard.

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| UI | Custom CSS — Dark Glassmorphism |
| Notifications | react-hot-toast |
| Icons | lucide-react |

## 📁 Project Structure

```
task/
├── backend/    ← Express REST API
└── frontend/   ← Vite + React SPA
```

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install

# Edit .env and set your MONGO_URI
cp .env.example .env

npm run dev   # Runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev   # Runs on http://localhost:3000
```

## 🔑 Environment Variables (backend/.env)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

## 🌐 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | ✗ | Register user |
| POST | /api/auth/login | ✗ | Login user |
| GET | /api/auth/me | ✓ | Get current user |
| GET | /api/tasks | ✓ | Get tasks (filter/search/sort) |
| POST | /api/tasks | ✓ | Create task |
| GET | /api/tasks/:id | ✓ | Get task by ID |
| PUT | /api/tasks/:id | ✓ | Update task |
| DELETE | /api/tasks/:id | ✓ | Delete task |
| PATCH | /api/tasks/:id/toggle | ✓ | Toggle completion |
| DELETE | /api/tasks/completed | ✓ | Delete all completed |
| GET | /api/tasks/stats | ✓ | Task statistics |

## ✨ Features

- ✅ JWT Authentication (Register / Login / Protected Routes)
- ✅ Password hashing with bcrypt
- ✅ Full CRUD task management
- ✅ Priority levels (High / Medium / Low) with color coding
- ✅ Due dates with overdue detection
- ✅ Toggle task completion
- ✅ Filter by: All / Pending / Completed
- ✅ Search tasks by title & description (debounced)
- ✅ Sort by: Newest / Oldest / Priority / Due Date
- ✅ Statistics dashboard (Total / Completed / Pending / Overdue)
- ✅ Completion rate progress bar
- ✅ Priority breakdown visualization
- ✅ Delete all completed tasks
- ✅ Toast notifications for all actions
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark glassmorphism UI
