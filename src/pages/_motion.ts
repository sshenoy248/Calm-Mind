import type { Transition } from "framer-motion";

export const pageVariants = {
  initial: { opacity: 0, y: 12, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit:    { opacity: 0, y: -8, filter: "blur(2px)" },
};

export const pageTransition: Transition = {
  type: "spring",
  stiffness: 90,   // lower = softer
  damping: 16,     // higher = less bounce
  mass: 0.8,
};
