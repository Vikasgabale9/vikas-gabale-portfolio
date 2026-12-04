export const EASE_TECH = [0.22, 1, 0.36, 1];

export const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const heroItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_TECH },
  },
};

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

export const cardRevealVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_TECH },
  },
};

export const sectionViewport = {
  once: true,
  amount: 0.12,
};

export const accordionVariants = {
  collapsed: { opacity: 0, height: 0, overflow: "hidden" },
  open: {
    opacity: 1,
    height: "auto",
    overflow: "visible",
    transition: { duration: 0.32, ease: EASE_TECH },
  },
};
