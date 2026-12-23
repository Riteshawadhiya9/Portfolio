import { useEffect, useRef } from "react";

const ProjectMotionSurface = ({ children }) => {
  const surfaceRef = useRef(null);
  const frameRef = useRef(null);
  const pointRef = useRef(null);

  const handlePointerMove = (event) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    ) return;

    const surface = surfaceRef.current;
    if (!surface) return;

    const bounds = surface.getBoundingClientRect();
    pointRef.current = {
      x: Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
      y: Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)),
    };

    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      if (!surfaceRef.current || !pointRef.current) return;

      const { x, y } = pointRef.current;
      surfaceRef.current.style.setProperty("--spot-x", `${x * 100}%`);
      surfaceRef.current.style.setProperty("--spot-y", `${y * 100}%`);
      surfaceRef.current.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
      surfaceRef.current.style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
    });
  };

  const resetSurface = () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    pointRef.current = null;
    const surface = surfaceRef.current;
    if (!surface) return;
    ["--spot-x", "--spot-y", "--tilt-x", "--tilt-y"].forEach((property) => {
      surface.style.removeProperty(property);
    });
  };

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div
      ref={surfaceRef}
      className="project-motion-surface card-glow"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetSurface}
      onPointerCancel={resetSurface}
    >
      {children}
    </div>
  );
};

export default ProjectMotionSurface;
