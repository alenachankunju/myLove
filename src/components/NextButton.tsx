import { motion } from "framer-motion";

export default function NextButton({
  onClick,
  children,
  className = "",
}: {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={
        "relative inline-flex items-center gap-2 rounded-full px-8 py-3 font-semibold text-sm sm:text-base text-[#2a0f1e] shadow-[0_0_30px_rgba(255,143,171,0.45)] " +
        className
      }
      style={{
        background: "linear-gradient(120deg, var(--rose), var(--gold), var(--rose))",
        backgroundSize: "200% 100%",
        animation: "shimmer 4s ease-in-out infinite",
      }}
    >
      {children}
    </motion.button>
  );
}
