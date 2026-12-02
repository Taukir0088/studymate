# 📚 StudyMate – Student Study Planner & Study Notes

**StudyMate** is a full-stack web application designed to help students organize their academic activities, manage study tasks, create notes, and track their study progress in one place.

Built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**, StudyMate provides a simple and user-friendly platform to make studying more organized and productive.

🌐 **Live Demo:** [Visit StudyMate](https://studymate-frontend-225j.onrender.com)

📂 **GitHub Repository:** [StudyMate on GitHub](https://github.com/Taukir0088/studymate)

---

## ✨ Features

### 🔐 User Authentication
- Student Sign Up and Sign In.
- Secure password hashing.
- JWT-based authentication.
- Protected user-specific data.

### 📊 Dashboard
- Overview of study tasks.
- Track pending and completed tasks.
- Monitor study progress.
- Add, edit, and delete tasks.
- Filter tasks by priority and status.
- Manage task deadlines.

### 📝 Study Notes
- Create and save study notes.
- Edit existing notes.
- Delete unwanted notes.
- Search notes.
- Organize notes by subject.

### 📚 Subject Management
- View subjects based on existing tasks and notes.
- Track subject-wise study progress.
- Access related study materials.

### ⏱️ Study Timer
- Pomodoro-style study timer.
- 25-minute focus session.
- 5-minute short break.
- 15-minute long break.
- Start, pause, resume, and reset controls.

### 👤 Student Profile
- View and update profile information.
- Update course and semester.
- Edit personal bio.
- Manage profile photo.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Tailwind CSS | UI styling |
| Vite | Frontend build tool |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | Backend API |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| React Router | Frontend navigation |
| Lucide React | Icons |

---

## 📁 Project Structure

```text
StudyMate/
│
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Application pages
│   │   ├── App.jsx             # Main application
│   │   └── ...
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Node.js Backend
│   ├── config/
│   │   └── db.js               # Database connection
│   │
│   ├── middleware/
│   │   └── authMiddleware.js   # Authentication middleware
│   │
│   ├── models/                 # MongoDB models
│   │   ├── User.js
│   │   ├── Task.js
│   │   └── Note.js
│   │
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── noteRoutes.js
│   │
│   ├── server.js               # Express server
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run StudyMate locally on your computer.

### 1. Clone the Repository

```bash
git clone https://github.com/Taukir0088/studymate.git
```

Navigate to the project directory:

```bash
cd studymate
```

### 2. Setup Backend

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB connection string and JWT secret with your own values.

Start the backend server:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal and navigate to the client folder:

```bash
cd studymate/client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

### 4. Open the Application

Visit the following address in your browser:

```text
http://localhost:5173
```

Your StudyMate application should now be running locally!

---

## 🔗 API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/signin` | Login user |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update user profile |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all user tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Notes APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notes` | Get all user notes |
| POST | `/api/notes` | Create a new note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

### Health Check

```text
GET /api/health
```

---

## 🚀 Deployment

StudyMate is deployed using the following services:

| Service | Platform |
|---|---|
| Frontend | Render Static Site |
| Backend | Render Web Service |
| Database | MongoDB Atlas |
| Source Code | GitHub |

**Live Application:** [https://studymate-frontend.onrender.com](https://studymate-frontend-225j.onrender.com)

The application uses environment variables to configure the frontend API URL, backend database connection, JWT secret, and allowed frontend origin.

---

## 🔒 Environment Variables

For security reasons, never commit your `.env` files or expose sensitive credentials in your GitHub repository.

Required environment variables:

**Backend (`server/.env`)**

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

**Frontend (`client/.env`)**

- `VITE_API_URL`

Keep your actual database credentials and secret keys private.

---

## 🎯 Project Objective

The main objective of StudyMate is to provide students with a centralized platform for managing their academic activities.

It helps students stay organized, track their study goals, maintain subject-wise notes, and develop better study habits.

---

## 👨‍💻 Developed By

**Mo.Taukir Khan**

First Year MCA Student

Full Stack Development Project

---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub!

**Thank you for visiting StudyMate!** 📚🚀
