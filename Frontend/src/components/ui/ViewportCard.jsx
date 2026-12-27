import { motion, useReducedMotion } from "framer-motion";

// Keep the server markup visible. Only play the reveal on viewport entry.
const reveal = {
  enter: index => ({
    opacity: [0, 1],
    y: [12, 0],
    transition: { duration: 0.36, delay: index * 0.065, ease: "easeOut" },
  }),
};

export default function ViewportCard({ as = "article", index, children, className }) {
  const reduced = useReducedMotion();
  const Card = as === "li" ? motion.li : motion.article;
  return (
    <Card
      className={className}
      initial={false}
      custom={index}
      variants={reveal}
      whileInView={reduced ? undefined : "enter"}
      viewport={{ once: false, amount: "some" }}
    >
      {children}
    </Card>
  );
}
