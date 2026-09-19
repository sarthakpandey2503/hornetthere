import { useEffect, useRef } from "react";

type Drop = {
  x: number;
  y: number;
  speed: number;
  chars: string[];
  flash: number;
};

const BINARY = "01";

function randomChar() {
  return BINARY[Math.floor(Math.random() * BINARY.length)]!;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let drops: Drop[] = [];
    const fontSize = 14;
    const colGap = 18;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(w / colGap);
      drops = Array.from({ length: cols }, (_, i) => ({
        x: i * colGap + 2,
        y: Math.random() * h,
        speed: 0.6 + Math.random() * 2.4,
        chars: Array.from({ length: 12 + Math.floor(Math.random() * 18) }, randomChar),
        flash: Math.random(),
      }));
    }

    function paintStatic() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx!.fillStyle = "#060806";
      ctx!.fillRect(0, 0, w, h);
      ctx!.font = `${fontSize}px "IBM Plex Mono", monospace`;
      ctx!.fillStyle = "rgba(109, 255, 87, 0.12)";
      for (let i = 0; i < 80; i++) {
        const x = (i * 97) % w;
        const y = (i * 53) % h;
        ctx!.fillText(randomChar(), x, y);
      }
    }

    function frame() {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx!.fillStyle = "rgba(6, 8, 6, 0.18)";
      ctx!.fillRect(0, 0, w, h);
      ctx!.font = `${fontSize}px "IBM Plex Mono", monospace`;

      for (const drop of drops) {
        drop.y += drop.speed;
        drop.flash += 0.04 + drop.speed * 0.02;
        if (drop.y - drop.chars.length * fontSize > h) {
          drop.y = -Math.random() * h * 0.3;
          drop.speed = 0.6 + Math.random() * 2.4;
          drop.chars = Array.from(
            { length: 12 + Math.floor(Math.random() * 18) },
            randomChar,
          );
        }

        for (let i = 0; i < drop.chars.length; i++) {
          const cy = drop.y - i * fontSize;
          if (cy < -fontSize || cy > h + fontSize) continue;

          if (Math.random() < 0.02) {
            drop.chars[i] = randomChar();
          }

          const head = i === 0;
          const flicker = 0.55 + 0.45 * Math.sin(drop.flash * 6 + i);
          if (head) {
            ctx!.fillStyle = `rgba(200, 255, 190, ${0.85 + 0.15 * flicker})`;
            ctx!.shadowColor = "#6dff57";
            ctx!.shadowBlur = 12;
          } else {
            const alpha = Math.max(0.08, (1 - i / drop.chars.length) * 0.55 * flicker);
            ctx!.fillStyle = `rgba(109, 255, 87, ${alpha})`;
            ctx!.shadowBlur = 0;
          }
          ctx!.fillText(drop.chars[i]!, drop.x, cy);
        }
        ctx!.shadowBlur = 0;
      }

      raf = window.requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);

    if (reduced) {
      paintStatic();
    } else {
      ctx.fillStyle = "#060806";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      raf = window.requestAnimationFrame(frame);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-binary" />
    </div>
  );
}
