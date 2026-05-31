import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
FiBookOpen,
FiAward,
FiClock,
FiTrendingUp,
FiArrowRight,
} from 'react-icons/fi';
// import { quizService } from '../../services/quizService';
// import { attemptService } from '../../services/attemptService';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/ui/StatCard';
// import QuizCard from '../../components/ui/QuizCard';
// import AttemptCard from '../../components/ui/AttemptCard';
// import SkeletonCard from '../../components/ui/SkeletonCard';

const StudentDashboard = () => {
const { user } = useAuth();
const [stats, setStats] = useState({
  totalQuizzes: 0,
  completedQuizzes: 0,
  averageScore: 0,
  totalTime: 0,
});
const [recentQuizzes, setRecentQuizzes] = useState([]);
const [recentAttempts, setRecentAttempts] = useState([]);
const [loading, setLoading] = useState(true);

  useEffect(() => {
  fetchDashboardData();}, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch recent quizzes
      const quizzesRes = await quizService.getQuizzes({ limit: 4, status: 'published' });
      setRecentQuizzes(quizzesRes.data.data.quizzes);
      // Fetch recent attempts
      const attemptsRes = await attemptService.getUserAttempts({ limit: 3 });
      setRecentAttempts(attemptsRes.data.data.attempts);
      // Calculate stats from attempts
      const attempts = attemptsRes.data.data.attempts;
      if (attempts.length > 0) {
        const totalScore = attempts.reduce((sum, a) => sum + a.percentage, 0);
        const totalTime = attempts.reduce((sum, a) => sum + a.timeTaken, 0);
        setStats({
          totalQuizzes: attempts.length,
          completedQuizzes: attempts.filter(a => a.isCompleted).length,
          averageScore: Math.round((totalScore / attempts.length) * 100) / 100,
          totalTime: Math.round(totalTime / 60), // Convert to minutes
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Welcome Section */}
      <motion.div variants={itemVariants} className="card p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              Welcome back, {user?.name?.split(' ')[0]}!
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Ready to test your knowledge today?
            </p>
          </div>
          <Link
            to="/quizzes"
            className="btn-primary inline-flex items-center gap-2"
          >
            <FiBookOpen className="w-5 h-5" />
            Browse Quizzes
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <StatCard
              title="Quizzes Taken"
              value={stats.totalQuizzes}
              icon={FiBookOpen}
              color="blue"
            />
            <StatCard
              title="Completed"
              value={stats.completedQuizzes}
              icon={FiTrendingUp}
              color="green"
            />
            <StatCard
              title="Average Score"
              value={`${stats.averageScore}%`}
              icon={FiTrophy}
              color="purple"
            />
            <StatCard
              title="Time Spent"
              value={`${stats.totalTime}m`}
              icon={FiClock}
              color="orange"
            />
          </>
        )}
      </motion.div>

      {/* Recent Quizzes */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Available Quizzes
          </h2>
          <Link
            to="/quizzes"
            className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-1"
          >
            View All <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            recentQuizzes.map((quiz) => (
              <QuizCard key={quiz._id} quiz={quiz} />
            ))
          )}
        </div>
      </motion.div>

      {/* Recent Attempts */}
      {recentAttempts.length > 0 && (
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Recent Attempts
            </h2>
            <Link
              to="/history"
              className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-1"
            >
              View All <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentAttempts.slice(0, 3).map((attempt) => (
              <AttemptCard key={attempt._id} attempt={attempt} />
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StudentDashboard;