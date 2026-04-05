import { motion } from "framer-motion";

// 🔥 Page Wrapper (for all pages)
export const Page = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

// 🔥 Card
export const Card = ({ children, style }) => (
  <motion.div
    style={style}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

// 🔥 Button
export const Button = ({ children, ...props }) => (
  <motion.button
    {...props}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: "spring", stiffness: 250 }}
  >
    {children}
  </motion.button>
);

// 🔥 List Wrapper (auto animation)
export const List = ({ children }) => (
  <motion.div layout>
    {children}
  </motion.div>
);