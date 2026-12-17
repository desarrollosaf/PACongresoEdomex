"use client";

import { useEffect } from "react";

type Props = {
  /** Selector de los elementos con imagen de fondo a animar. */
  selector: string;
};

/*
 * Efecto parallax para imágenes de fondo (CSS background-image).
 * Mientras el bloque cruza la pantalla, actualiza la variable --parallax-y
 * de 100% a 0%, y el CSS la usa como background-position vertical.
 * Así la imagen se desplaza más lento que el bloque. La intensidad depende
 * de qué tanto más alta es la imagen que el bloque (ver globals.css).
 * No hace nada si el usuario pidió reducir movimiento en su sistema.
 */
export default function ParallaxBackgrounds({ selector }: Props) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elementos = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (elementos.length === 0) return;

    let frame = 0;
    const actualizar = () => {
      frame = 0;
      const alto = window.innerHeight;
      for (const el of elementos) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > alto) continue;
        const progreso = Math.min(1, Math.max(0, (alto - r.top) / (alto + r.height)));
        el.style.setProperty("--parallax-y", `${((1 - progreso) * 100).toFixed(2)}%`);
      }
    };
    const pedirFrame = () => {
      if (!frame) frame = requestAnimationFrame(actualizar);
    };

    actualizar();
    window.addEventListener("scroll", pedirFrame, { passive: true });
    window.addEventListener("resize", pedirFrame);
    return () => {
      window.removeEventListener("scroll", pedirFrame);
      window.removeEventListener("resize", pedirFrame);
      if (frame) cancelAnimationFrame(frame);
      elementos.forEach((el) => el.style.removeProperty("--parallax-y"));
    };
  }, [selector]);

  return null;
}
