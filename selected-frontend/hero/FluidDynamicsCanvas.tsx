"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

type Pointer = { x: number; y: number; active: boolean };

const colors = [
  [237, 28, 36],
  [255, 83, 94],
  [255, 176, 189],
  [250, 247, 241],
  [94, 190, 220],
  [128, 92, 210],
  [20, 20, 22]
];

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function FluidDynamicsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvasElement = canvasRef.current as HTMLCanvasElement;
    const contextValue = canvasElement.getContext("2d", { alpha: true });
    if (!contextValue) return;
    const context = contextValue as CanvasRenderingContext2D;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer: Pointer = { x: 0.5, y: 0.5, active: false };
    const sample = document.createElement("canvas");
    const sampleContextValue = sample.getContext("2d", { alpha: true });
    if (!sampleContextValue) return;
    const sampleContext = sampleContextValue as CanvasRenderingContext2D;

    function resize() {
      const rect = canvasElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvasElement.width = Math.floor(width * dpr);
      canvasElement.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      sample.width = Math.max(150, Math.floor(width / 4.5));
      sample.height = Math.max(140, Math.floor(height / 4.5));
    }

    function draw(timeMs: number) {
      const time = reduced ? 0.85 : timeMs * 0.00022;
      const sw = sample.width;
      const sh = sample.height;
      const image = sampleContext.createImageData(sw, sh);
      const data = image.data;
      const aspect = width / Math.max(height, 1);
      const mx = pointer.active ? pointer.x : 0.54 + Math.sin(time * 0.8) * 0.04;
      const my = pointer.active ? pointer.y : 0.48 + Math.cos(time * 0.7) * 0.035;

      for (let y = 0; y < sh; y += 1) {
        const v = y / sh;
        for (let x = 0; x < sw; x += 1) {
          const u = x / sw;
          const px = (u - 0.5) * aspect;
          const py = v - 0.5;

          const waveA = Math.sin((px * 4.6 + py * 1.7 + time * 2.8) * 2.2);
          const waveB = Math.cos((py * 5.2 - px * 2.5 - time * 2.1) * 1.8);
          const waveC = Math.sin((px * 8.5 + Math.sin(py * 6 + time * 2.5)) + time * 3.2);
          const distortion = (waveA * 0.05 + waveB * 0.035 + waveC * 0.024);

          const leftFlow = 1 - smoothstep(0.02, 0.54, u + distortion + Math.sin(v * 7 + time * 3) * 0.045);
          const bottomFlow = 1 - smoothstep(0.5, 0.98, v + distortion * 1.8 + Math.sin(u * 8 - time * 2.6) * 0.05);
          const rightFlow = smoothstep(0.62, 0.98, u + distortion + Math.cos(v * 9 + time * 1.8) * 0.04);
          const mouseRipple = pointer.active
            ? 1 - smoothstep(0.02, 0.42, Math.hypot(u - mx, v - my) + Math.sin(time * 6 + u * 12) * 0.018)
            : 0;

          const field = Math.max(leftFlow * 0.94, bottomFlow * 0.78, rightFlow * 0.68, mouseRipple * 0.42);
          const marble = (Math.sin((u * 12 + v * 6 + distortion * 18 + time * 5.5)) + 1) * 0.5;
          const edgeFade = Math.max(
            1 - smoothstep(0.18, 0.56, u),
            smoothstep(0.66, 1, u),
            smoothstep(0.56, 1, v)
          );
          const alphaField = Math.pow(field, 1.45) * edgeFade;

          const paletteIndex = Math.min(colors.length - 2, Math.floor(marble * (colors.length - 1)));
          const paletteMix = marble * (colors.length - 1) - paletteIndex;
          const c1 = colors[paletteIndex];
          const c2 = colors[paletteIndex + 1];
          const redBias = Math.max(leftFlow, bottomFlow) * 0.42;
          const iridescent = rightFlow * 0.18;

          const index = (y * sw + x) * 4;
          data[index] = mix(mix(c1[0], c2[0], paletteMix), 237, redBias);
          data[index + 1] = mix(mix(c1[1], c2[1], paletteMix), 28 + iridescent * 130, redBias);
          data[index + 2] = mix(mix(c1[2], c2[2], paletteMix), 36 + iridescent * 190, redBias);
          data[index + 3] = Math.max(0, Math.min(205, alphaField * 190));
        }
      }

      sampleContext.putImageData(image, 0, 0);
      context.clearRect(0, 0, width, height);
      context.imageSmoothingEnabled = true;
      context.filter = "blur(18px) saturate(1.12)";
      context.drawImage(sample, -28, -24, width + 56, height + 48);
      context.filter = "blur(0px)";

      if (!reduced) raf = requestAnimationFrame(draw);
    }

    function onPointerMove(event: PointerEvent) {
      const rect = canvasElement.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    resize();
    draw(0);
    if (!reduced) raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    canvasElement.addEventListener("pointermove", onPointerMove);
    canvasElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvasElement.removeEventListener("pointermove", onPointerMove);
      canvasElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="fluid-dynamics-canvas" aria-hidden="true" />;
}
