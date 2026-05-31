import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color, trend }) => {
const colorClasses = {
blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
green: 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400',
purple: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
orange: 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
red: 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
<motion.div initial={{opacity: 0, y: 20 }}animate={{ opacity: 1, y: 0 }}className="card p-6">
<div className="flex items-center justify-between">
  <div>
  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
{trend && (<p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
  <span>↑</span> {trend} from last month</p>
)}</div>
<div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
  <Icon className="w-6 h-6" />
  </div>
  </div>
  </motion.div>
);
};

export default StatCard;