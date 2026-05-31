import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiUsers,
  FiBookOpen,
  FiBarChart2,
  FiActivity,
  FiArrowRight,
} from "react-icons/fi";
// import { analyticsService } from "../../services/analyticsService";
import StatCard from "../../components/ui/StatCard";
// import SkeletonCard from "../../components/ui/SkeletonCard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalQuizzes: 0,
    totalQuestions: 0,
    totalAttempts: 0,
  });

  const [userGrowth, setUserGrowth] = useState([]);
  const [attemptsTrend, setAttemptsTrend] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const response =
        await analyticsService.getDashboardAnalytics();

      const data = response?.data?.data || {};

      setStats(
        data.counts || {
          totalUsers: 0,
          totalQuizzes: 0,
          totalQuestions: 0,
          totalAttempts: 0,
        }
      );

      setUserGrowth(data.userGrowth || []);
      setAttemptsTrend(data.attemptsTrend || []);
      setRecentActivity(data.recentActivity || []);
    } catch (error) {
      console.error(
        "Error fetching dashboard data:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const formatChartData = (data) => {
    return data.map((item) => ({
      name: `${item?._id?.month}/${item?._id?.year}`,
      value: item?.count || 0,
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Overview of your quiz platform
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/admin/quizzes"
            className="btn-primary flex items-center gap-2"
          >
            <FiBookOpen className="w-5 h-5" />
            Manage Quizzes
          </Link>

          <Link
            to="/admin/users"
            className="btn-outline flex items-center gap-2"
          >
            <FiUsers className="w-5 h-5" />
            Manage Users
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
              title="Total Users"
              value={stats.totalUsers}
              icon={FiUsers}
              color="blue"
              trend="+12%"
            />

            <StatCard
              title="Total Quizzes"
              value={stats.totalQuizzes}
              icon={FiBookOpen}
              color="purple"
              trend="+5%"
            />

            <StatCard
              title="Total Questions"
              value={stats.totalQuestions}
              icon={FiBarChart2}
              color="green"
            />

            <StatCard
              title="Total Attempts"
              value={stats.totalAttempts}
              icon={FiActivity}
              color="orange"
              trend="+23%"
            />
          </>
        )}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* User Growth */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            User Growth
          </h2>

          <div className="h-64">
            {loading ? (
              <div className="h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : userGrowth.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formatChartData(userGrowth)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Attempts Trend */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quiz Attempts Trend
          </h2>

          <div className="h-64">
            {loading ? (
              <div className="h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : attemptsTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formatChartData(attemptsTrend)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />

                  <Bar
                    dataKey="value"
                    fill="#8b5cf6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500">
                No data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Activity
          </h2>

          <Link
            to="/admin/analytics"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1"
          >
            View All
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : recentActivity.length > 0 ? (
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity._id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                      <FiActivity className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>

                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {activity.userId?.name} completed{" "}
                        {activity.quizId?.title}
                      </p>

                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Score: {activity.percentage}% • Rank #
                        {activity.rank}
                      </p>
                    </div>
                  </div>

                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {activity.submittedAt
                      ? new Date(
                          activity.submittedAt
                        ).toLocaleDateString()
                      : "-"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No recent activity
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;

