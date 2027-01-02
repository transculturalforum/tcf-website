import createGlobe from "cobe";
import { useEffect, useRef } from "react";

export type LatLng = [number, number];

// the turn that brings a place to the front
const angles = ([lat, lng]: LatLng) => ({
  phi: (3 * Math.PI) / 2 - (lng * Math.PI) / 180,
  theta: (lat * Math.PI) / 180,
});

// the globe wants 0-1 RGB; painting the token on a pixel converts any CSS colour
function token(name: string): [number, number, number] {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name);
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

const colours = () => ({
  baseColor: token("--secondary"),
  mapColor: token("--primary"),
  markerColor: token("--link"),
  glowColor: token("--background"),
});

/** A spinning globe with a dot per place. Drag to turn it; `focus` holds one place in front. */
export function Globe({ points, focus }: { points: LatLng[]; focus?: LatLng }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ points, focus });
  latest.current = { points, focus };

  useEffect(() => {
    const el = canvas.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let { phi, theta } = angles([15, 20]);
    let drag: number | undefined;
    let drawn: LatLng[] | undefined;
    const size = () => el.offsetWidth || 300;
    const globe = createGlobe(el, {
      width: size(),
      height: size(),
      devicePixelRatio: Math.min(devicePixelRatio, 2),
      phi,
      theta,
      dark: 0,
      diffuse: 1,
      shading: 0,
      mapSamples: 16000,
      mapBrightness: 6,
      markerElevation: 0,
      ...colours(),
    });

    let frame = 0;
    const tick = () => {
      const { points, focus } = latest.current;
      if (drag === undefined) {
        if (focus) {
          const to = angles(focus);
          const turn = Math.atan2(Math.sin(to.phi - phi), Math.cos(to.phi - phi));
          const ease = calm.matches ? 1 : 0.08;
          phi += turn * ease;
          theta += (to.theta - theta) * ease;
        } else if (!calm.matches) phi += 0.003;
      }
      // the list is new on every render, so only compare what it holds
      const changed = drawn?.join() !== points.join();
      drawn = points;
      globe.update({
        phi,
        theta,
        ...(changed && { markers: points.map((location) => ({ location, size: 0.09 })) }),
      });
      frame = requestAnimationFrame(tick);
    };
    tick();

    const down = (e: PointerEvent) => {
      drag = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag === undefined) return;
      phi += (e.clientX - drag) / 150;
      drag = e.clientX;
    };
    const up = () => (drag = undefined);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    const resize = new ResizeObserver(() => globe.update({ width: size(), height: size() }));
    resize.observe(el);
    const theme = new MutationObserver(() => globe.update(colours()));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      globe.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label="Globe with a dot where each culture shown below comes from"
      className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}
