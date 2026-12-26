import { motion, useReducedMotion, useSpring } from "framer-motion";

const spring = { stiffness: 150, damping: 15, mass: 0.1 };

export default function MagneticButton({
  children,
  className = "",
  as = "button",
  strength = 0.3,
  style,
  ...props
}) {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const handleMouse = (e) => {
    if (reducedMotion) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * strength);
    y.set(middleY * strength);
  };

  const handleReset = () => {
    x.set(0);
    y.set(0);
  };

  const Component = as === "a" ? motion.a : motion.button;

  return (
    <Component
      onMouseMove={handleMouse}
      onMouseLeave={handleReset}
      style={{ ...style, x, y }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
