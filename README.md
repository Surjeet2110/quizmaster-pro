<<<<<<< HEAD
# 🚀 QuizMaster Pro

A modern full-stack MERN (MongoDB, Express.js, React.js, Node.js) quiz and assessment platform designed for students, educators, and organizations.

---

## 🌟 Features

### 👨‍🎓 Student Features

* User Registration & Login
* Secure Authentication
* Quiz Dashboard
* Quiz Listing & Search
* Timed Quiz Attempts
* Instant Result Generation
* Leaderboard Rankings
* Attempt History Tracking
* Profile Management

### 👨‍💼 Admin Features

* Admin Dashboard
* User Management
* Quiz Management
* Question Management
* Analytics Dashboard
* CSV Question Upload
* Quiz Publishing Controls

---

## 🛠 Tech Stack

### Frontend

* React 18
* Vite
* React Router DOM
* Tailwind CSS
* Framer Motion
* React Icons
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* Multer
* Express Validator

---

## 📂 Project Structure

```text
quizmaster-pro/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── ui/
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   │
│   │   ├── layouts/
│   │   │   ├── MainLayout.jsx
│   │   │   ├── AdminLayout.jsx
│   │   │   └── AuthLayout.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   └── quiz/
│   │   │
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/quizmaster-pro.git
cd quizmaster-pro
```

### Install Backend

```bash
cd server
npm install
```

### Create Backend Environment File

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Start Backend

```bash
npm run dev
```

---

### Install Frontend

```bash
cd ../client
npm install
```

### Start Frontend

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

## 🔑 Available Routes

### Public

```text
/
/login
/register
/admin-login
```

### Student

```text
/dashboard
/profile
/history
/quizzes
/quizzes/:quizId
/results/:attemptId
/leaderboard
```

### Admin

```text
/admin
/admin/quizzes
/admin/users
/admin/analytics
/admin/quizzes/:quizId/questions
```

---

## 🚀 Deployment

### Frontend

Deploy on:

* Vercel
* Netlify

### Backend

Deploy on:

* Render
* Railway
* Cyclic

### Database

* MongoDB Atlas

---

## 📸 Screenshots

Add screenshots here after deployment:

```text
Landing Page
Student Dashboard
Quiz Page
Admin Dashboard
Analytics
```

---

## 👨‍💻 Author

**Surjeet Singh**

B.Tech (ECE)
Indian Institute of Information Technology (IIIT) Bhopal

GitHub:
https://github.com/Surjeet2110

LinkedIn:
https://www.linkedin.com/in/surjeet-singh-a089aa188/

---

## 📜 License

MIT License

Copyright (c) 2026 Surjeet Singh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...

---

⭐ If you found this project useful, please star the repository.
=======
# quizmaster-pro
>>>>>>> adaaa626195777487b25330af7915c6e53a0e9e5
