import { useEffect, useRef } from "react";

// Desplaza en bucle un contenedor cuyo contenido está duplicado.
// La posición se guarda aparte porque el navegador redondea scrollLeft
// y con avances menores a un píxel la cinta no se movería.
export function useAutoScroll(pxPerSecond) {
  const trackRef = useRef(null);
  const groupRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    let last = null;
    let paused = false;
    let position = track.scrollLeft;

    const step = (now) => {
      const elapsed = last === null ? 0 : Math.min(now - last, 100);
      last = now;

      if (!paused) {
        // Si la persona desplazó la cinta a mano, seguimos desde ahí.
        if (Math.abs(track.scrollLeft - position) > 2) position = track.scrollLeft;
        position += (pxPerSecond * elapsed) / 1000;
        const width = group.getBoundingClientRect().width;
        if (width > 0 && position >= width) position -= width;
        track.scrollLeft = position;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    const pause = () => (paused = true);
    const resume = () => (paused = false);

    track.addEventListener("pointerdown", pause);
    track.addEventListener("pointerup", resume);
    track.addEventListener("pointerleave", resume);
    track.addEventListener("touchstart", pause, { passive: true });
    track.addEventListener("touchend", resume);
    track.addEventListener("touchcancel", resume);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("pointerdown", pause);
      track.removeEventListener("pointerup", resume);
      track.removeEventListener("pointerleave", resume);
      track.removeEventListener("touchstart", pause);
      track.removeEventListener("touchend", resume);
      track.removeEventListener("touchcancel", resume);
    };
  }, [pxPerSecond]);

  return { trackRef, groupRef };
}
