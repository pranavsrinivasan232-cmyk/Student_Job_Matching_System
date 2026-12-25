import { useState, useEffect } from 'react';

/**
 * Custom hook to smoothly animate a number from 0 to target value
 * @param {number} targetValue - Target number to count up to
 * @param {number} duration - Duration in milliseconds (default: 900ms)
 * @param {boolean} trigger - Whether the animation should trigger (default: true)
 * @returns {number} The current animated number
 */
export function useCountUp(targetValue, duration = 900, trigger = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animId = null;

    if (!trigger || targetValue === null || targetValue === undefined || isNaN(targetValue)) {
      animId = requestAnimationFrame(() => setCount(targetValue || 0));
      return () => {
        if (animId) cancelAnimationFrame(animId);
      };
    }

    const start = 0;
    const end = Number(targetValue);
    if (start === end) {
      animId = requestAnimationFrame(() => setCount(end));
      return () => {
        if (animId) cancelAnimationFrame(animId);
      };
    }

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out cubic curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * easeProgress);

      setCount(current);

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      }
    };

    animId = requestAnimationFrame(step);

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [targetValue, duration, trigger]);

  return count;
}
