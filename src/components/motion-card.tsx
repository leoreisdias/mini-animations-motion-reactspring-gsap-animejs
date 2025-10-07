import { motion } from "motion/react";
import { Card } from "./card";

export function MotionCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1.05 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 10,
        restDelta: 0.0005,
        restSpeed: 0.0005,
      }}
    >
      <Card>Motion</Card>
    </motion.div>
  );
}
