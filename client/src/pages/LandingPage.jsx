import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiClock,
  FiBarChart2,
  FiUsers,
  FiAward,
  FiShield,
} from "react-icons/fi";

const LandingPage = () => {
  const features = [
    {
      icon: FiCheckCircle,
      title: "Interactive Quizzes",
      description:
        "Engage with beautiful MCQ quizzes and instant feedback.",
    },
    {
      icon: FiClock,
      title: "Timed Assessments",
      description:
        "Practice under real exam conditions with timers.",
    },
    {
      icon: FiBarChart2,
      title: "Detailed Analytics",
      description:
        "Track progress and improve performance.",
    },
    {
      icon: FiUsers,
      title: "Leaderboard",
      description:
        "Compete with students globally.",
    },
    {
      icon: FiAward,
      title: "Certificates",
      description:
        "Earn certificates after successful completion.",
    },
    {
      icon: FiShield,
      title: "Secure Platform",
      description:
        "Protected using modern security standards.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Floating Navigation */}
      <div className="fixed right-6 top-24 z-50 flex flex-col gap-3">
        <Link
          to="/dashboard"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-full shadow-xl font-bold transition-all hover:scale-110"
        >
          Dashboard
        </Link>

        <Link
          to="/quizzes"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full shadow-xl font-bold transition-all hover:scale-110"
        >
          Quizzes
        </Link>

        <Link
          to="/admin"
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-full shadow-xl font-bold transition-all hover:scale-110"
        >
          Admin
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600 text-white py-28">

        <motion.div
          animate={{
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute inset-0 opacity-10"
        />

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">

          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold mb-6"
          >
            QuizMaster Pro
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl max-w-4xl mx-auto mb-10"
          >
            The Ultimate Online Quiz & Assessment Platform
            for Students, Educators and Organizations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/register"
              className="bg-white text-blue-700 font-bold px-8 py-4 rounded-xl shadow-lg hover:scale-105 transition"
            >
              Get Started Free
            </Link>

            <Link
              to="/login"
              className="border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-700 transition"
            >
              Sign In
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            <div>
              <h2 className="text-4xl font-extrabold text-blue-600">
                10K+
              </h2>
              <p className="font-semibold">Users</p>
            </div>

            <div>
              <h2 className="text-4xl font-extrabold text-green-600">
                500+
              </h2>
              <p className="font-semibold">Quizzes</p>
            </div>

            <div>
              <h2 className="text-4xl font-extrabold text-purple-600">
                50K+
              </h2>
              <p className="font-semibold">Attempts</p>
            </div>

            <div>
              <h2 className="text-4xl font-extrabold text-red-600">
                95%
              </h2>
              <p className="font-semibold">Success Rate</p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-16">
            Why Choose QuizMaster Pro?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                }}
                className="bg-white border rounded-2xl shadow-xl p-8"
              >
                <feature.icon className="w-12 h-12 text-blue-600 mb-4" />

                <h3 className="text-2xl font-bold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-purple-700 to-pink-600 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Ready To Begin?
          </h2>

          <p className="text-xl mb-10">
            Join thousands of students using QuizMaster Pro.
          </p>

          <Link
            to="/register"
            className="bg-white text-purple-700 font-bold px-10 py-4 rounded-xl shadow-lg hover:scale-105 transition"
          >
            Create Account
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-2">
            QuizMaster Pro
          </h3>

          <p className="text-gray-400">
            © 2026 QuizMaster Pro. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;