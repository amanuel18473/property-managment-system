import { motion } from "framer-motion";
import { Package, Search, RefreshCw } from "lucide-react";

export default function EmptyState({
  title = "No items found",
  description = "We couldn't find any machinery items matching your criteria.",
  actionLabel = "Clear filters",
  onAction = () => {},
}) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center"
    >
      {/* Animated illustration */}
      <motion.div variants={itemVariants} className="relative mb-6">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="bg-blue-100 rounded-full p-6"
        >
          <Package size={48} className="text-blue-500" />
        </motion.div>
        <motion.div
          animate={{
            x: [0, 10, -10, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="absolute -right-4 -top-2"
        >
          <Search size={24} className="text-gray-400" />
        </motion.div>
      </motion.div>

      {/* Text content */}
      <motion.h3
        variants={itemVariants}
        className="text-xl font-semibold text-gray-900 mb-2"
      >
        {title}
      </motion.h3>

      <motion.p variants={itemVariants} className="text-gray-500 mb-8 max-w-md">
        {description}
      </motion.p>

      {/* Action button */}
      <motion.button
        variants={itemVariants}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAction}
        className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        <RefreshCw size={20} />
        {actionLabel}
      </motion.button>

      {/* Background decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-transparent to-blue-50" />
        <div className="absolute h-px w-full top-1/2 bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      </motion.div>
    </motion.div>
  );
}
