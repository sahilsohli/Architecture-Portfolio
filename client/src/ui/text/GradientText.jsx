import { useState, useCallback, useEffect, useRef } from "react";
import { motion, useMotionValue, useAnimationFrame, useTransform } from "motion/react";
import "./GradientText.css";

export default function GradientText({
  children,
  className = "",
  colors = ["#5227FF", "#FF9FFC", "#B19EEF"],
  animationSpeed = 8,
  showBorder = false,
  direction = "horizontal",
  pauseOnHover = false,
  yoyo = true,
  as = "div",
  onClick
}) {
  const Component = motion[as] || motion.div;

  const [isPaused, setIsPaused] = useState(false);
  const progress = useMotionValue(0);
  const elapsedRef = useRef(0);
  const lastTimeRef = useRef(null);

  const duration = animationSpeed * 1000;

  useAnimationFrame(time => {
    if (isPaused) {
      lastTimeRef.current = null;
      return;
    }

    if (lastTimeRef.current === null) {
      lastTimeRef.current = time;
      return;
    }

    const delta = time - lastTimeRef.current;
    lastTimeRef.current = time;
    elapsedRef.current += delta;

    if (yoyo) {
      const full = duration * 2;
      const cycle = elapsedRef.current % full;

      progress.set(
        cycle < duration
          ? (cycle / duration) * 100
          : 100 - ((cycle - duration) / duration) * 100
      );
    } else {
      progress.set((elapsedRef.current / duration) * 100);
    }
  });

  useEffect(() => {
    elapsedRef.current = 0;
    progress.set(0);
  }, [animationSpeed, progress, yoyo]);

  const backgroundPosition = useTransform(progress, p =>
    direction === "vertical"
      ? `50% ${p}%`
      : `${p}% 50%`
  );

  const gradientAngle =
    direction === "horizontal"
      ? "to right"
      : direction === "vertical"
      ? "to bottom"
      : "to bottom right";

  const gradientColors = [...colors, colors[0]].join(", ");

  const gradientStyle = {
    backgroundImage: `linear-gradient(${gradientAngle}, ${gradientColors})`,
    backgroundSize:
      direction === "horizontal"
        ? "300% 100%"
        : direction === "vertical"
        ? "100% 300%"
        : "300% 300%",
    backgroundRepeat: "repeat"
  };

  const enter = useCallback(() => pauseOnHover && setIsPaused(true), [pauseOnHover]);
  const leave = useCallback(() => pauseOnHover && setIsPaused(false), [pauseOnHover]);

  return (
    <Component
      onClick={onClick}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className={`animated-gradient-text inline-block ${className}`}
    >
      {showBorder && (
        <motion.div
          className="gradient-overlay"
          style={{ ...gradientStyle, backgroundPosition }}
        />
      )}

      <motion.span
        className="text-content"
        style={{ ...gradientStyle, backgroundPosition }}
      >
        {children}
      </motion.span>
    </Component>
  );
}