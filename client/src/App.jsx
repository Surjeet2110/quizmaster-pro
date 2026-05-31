import React from "react";
import { Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import AuthLayout from "./layouts/AuthLayout";

// Route Guards
import ProtectedRoute from "./components/common/ProtectedRoute";
import AdminRoute from "./components/common/AdminRoute";

// Public Pages
import LandingPage from "./pages/LandingPage";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminLogin from "./pages/auth/AdminLogin";

// Student Pages
import StudentDashboard from "./pages/dashboard/StudentDashboard";
import Profile from "./pages/dashboard/Profile";
import AttemptHistory from "./pages/dashboard/AttemptHistory";

import QuizList from "./pages/quiz/QuizList";
import QuizAttempt from "./pages/quiz/QuizAttempt";
import QuizResults from "./pages/quiz/QuizResults";
import Leaderboard from "./pages/quiz/Leaderboard";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import QuizManagement from "./pages/admin/QuizManagement";
import QuestionManagement from "./pages/admin/QuestionManagement";
import UserManagement from "./pages/admin/UserManagement";
import Analytics from "./pages/admin/Analytics";

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Authentication */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLogin />} />
      </Route>

      {/* Student Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/history" element={<AttemptHistory />} />

          <Route path="/quizzes" element={<QuizList />} />
          <Route path="/quizzes/:quizId" element={<QuizAttempt />} />
          <Route path="/results/:attemptId" element={<QuizResults />} />

          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/leaderboard/:quizId" element={<Leaderboard />} />
        </Route>
      </Route>

      {/* Admin Protected Routes */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />

          <Route path="/admin/quizzes" element={<QuizManagement />} />

          <Route
            path="/admin/quizzes/:quizId/questions"
            element={<QuestionManagement />}
          />

          <Route path="/admin/users" element={<UserManagement />} />

          <Route path="/admin/analytics" element={<Analytics />} />
          <Route path="/admin/analytics/:quizId" element={<Analytics />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-red-600">404</h1>
              <p className="mt-4 text-gray-600">
                Page Not Found
              </p>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default App;