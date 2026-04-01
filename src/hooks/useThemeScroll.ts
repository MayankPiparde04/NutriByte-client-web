"use client";

import { useScroll, useTransform } from "framer-motion";

/**
 * Custom hook to calculate a background color shift 
 * from Soft Red (Coral) -> Amber -> Sage Green based on scroll.
 */
export const useThemeScroll = () => {
  const { scrollYProgress } = useScroll();

  const BACKGROUND_COLORS = ["#fb7185", "#f59e0b", "#647f63"]; // Red -> Amber -> Green
  
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    BACKGROUND_COLORS
  );

  return { backgroundColor, scrollYProgress };
};
