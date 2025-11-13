import React, { useEffect, useRef, useState } from "react";
import "./Marquee.css";

export default function Marquee({
  children,
  baseSpeed = 120,
  baseDirection = "left",
  smoothness = 0.12, // lower = smoother easing
}) {
  const wrapperRef = useRef(null);
  const groupRef = useRef(null);
  const startedRef = useRef(false);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const [repeat, setRepeat] = useState(1);
  const singleWidthRef = useRef(0);

  const offsetRef = useRef(0); // current offset (rendered)
  const targetOffsetRef = useRef(0); // where we want to go

  const directionMap = { left: -1, right: 1 };
  const baseDirValue = directionMap[baseDirection] ?? -1;
  const oppositeDirValue = baseDirValue * -1;

  const directionRef = useRef(baseDirValue);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    requestAnimationFrame(() => {
      const group = groupRef.current;
      if (!group) return;
      const groupWidth = group.offsetWidth;
      singleWidthRef.current = groupWidth || 1;
      const windowWidth = window.innerWidth;
      const repeatCount = Math.ceil(windowWidth / groupWidth) + 2;
      setRepeat(repeatCount);
    });
  }, []);

  // ✅ Smooth wheel listener
  useEffect(() => {
    const handleWheel = (e) => {
      const dy = e.deltaY;
      if (dy === 0) return;

      // Direction based on scroll wheel
      directionRef.current = dy > 0 ? oppositeDirValue : baseDirValue;

      // Add target offset change instead of immediate offset
      const boostStrength = Math.abs(dy) * 0.8; // 0.8 for stronger feel
      targetOffsetRef.current += directionRef.current * boostStrength;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [baseDirValue, oppositeDirValue]);

  // ✅ Animation loop (Lenis-style interpolation)
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const step = (now) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      // Base movement
      targetOffsetRef.current += directionRef.current * baseSpeed * dt;

      // Smooth interpolation between current and target
      offsetRef.current +=
        (targetOffsetRef.current - offsetRef.current) * smoothness;

      const singleW = singleWidthRef.current;
      const firstChild = wrapper.firstElementChild;
      const lastChild = wrapper.lastElementChild;

      // move left
      if (directionRef.current === -1 && firstChild) {
        const rect = firstChild.getBoundingClientRect();
        if (rect.right <= 0) {
          wrapper.appendChild(firstChild);
          targetOffsetRef.current += singleW;
          offsetRef.current += singleW;
        }
      }

      // move right
      if (directionRef.current === 1 && lastChild) {
        const rect = lastChild.getBoundingClientRect();
        if (rect.left >= window.innerWidth) {
          wrapper.prepend(lastChild);
          targetOffsetRef.current -= singleW;
          offsetRef.current -= singleW;
        }
      }

      wrapper.style.transform = `translateX(${offsetRef.current}px)`;
      rafRef.current = requestAnimationFrame(step);
    };

    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafRef.current);
  }, [repeat, baseSpeed, smoothness]);

  return (
    <div className="main-marquee" aria-hidden="true">
      <div className="marquee-inner" ref={wrapperRef}>
        {[...Array(repeat)].map((_, i) => (
          <div
            className="marquee-group"
            key={i}
            ref={i === 0 ? groupRef : null}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
