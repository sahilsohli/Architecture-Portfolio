import { useInView, useMotionValue, useSpring } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

export default function CountUp({
  to = 0,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 2,
  className = "",
  startWhen = true,
  separator = "",
  onStart,
  onEnd
}) {
  const ref = useRef(null);

  // Ensure numbers
  const safeTo = Number(to) || 0;
  const safeFrom = Number(from) || 0;

  const motionValue = useMotionValue(direction === "down" ? safeTo : safeFrom);

  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);

  const springValue = useSpring(motionValue, { damping, stiffness });

  const isInView = useInView(ref, { once: true, margin: "0px" });

  // ---------- DECIMAL HANDLING ----------
  const getDecimalPlaces = num => {
    if (num === null || num === undefined) return 0;

    const str = String(num);
    if (!str.includes(".")) return 0;

    const decimals = str.split(".")[1];
    return parseInt(decimals) !== 0 ? decimals.length : 0;
  };

  const maxDecimals = Math.max(
    getDecimalPlaces(safeFrom),
    getDecimalPlaces(safeTo)
  );

  // ---------- FORMATTER ----------
  const formatValue = useCallback(
    latest => {
      const hasDecimals = maxDecimals > 0;

      const options = {
        useGrouping: !!separator,
        minimumFractionDigits: hasDecimals ? maxDecimals : 0,
        maximumFractionDigits: hasDecimals ? maxDecimals : 0
      };

      const formatted = Intl.NumberFormat("en-US", options).format(latest);

      return separator ? formatted.replace(/,/g, separator) : formatted;
    },
    [maxDecimals, separator]
  );

  // ---------- INITIAL VALUE ----------
  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = formatValue(
        direction === "down" ? safeTo : safeFrom
      );
    }
  }, [safeFrom, safeTo, direction, formatValue]);

  // ---------- START ANIMATION ----------
  useEffect(() => {
    if (isInView && startWhen) {
      if (typeof onStart === "function") onStart();

      const timeout = setTimeout(() => {
        motionValue.set(direction === "down" ? safeFrom : safeTo);
      }, delay * 1000);

      const endTimeout = setTimeout(() => {
        if (typeof onEnd === "function") onEnd();
      }, delay * 1000 + duration * 1000);

      return () => {
        clearTimeout(timeout);
        clearTimeout(endTimeout);
      };
    }
  }, [
    isInView,
    startWhen,
    motionValue,
    direction,
    safeFrom,
    safeTo,
    delay,
    duration,
    onStart,
    onEnd
  ]);

  // ---------- SPRING UPDATE ----------
  useEffect(() => {
    const unsubscribe = springValue.on("change", latest => {
      if (ref.current) {
        ref.current.textContent = formatValue(latest);
      }
    });

    return () => unsubscribe();
  }, [springValue, formatValue]);

  return <span ref={ref} className={className} />;
}