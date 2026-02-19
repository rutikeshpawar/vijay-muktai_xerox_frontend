import { motion } from "framer-motion";

export function TricolorBar() {
  return (
    <motion.div
      className="h-1 w-full flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <span className="flex-1 bg-[#FF9933]" />
      <span className="flex-1 bg-white border-x border-slate-200" />
      <span className="flex-1 bg-[#138808]" />
    </motion.div>
  );
}
