import { ReactNode, useEffect, useRef, useState } from "react";
import { ROAST_LABEL } from "../data/products";
import { MinusIcon, PlusIcon } from "./icons";

/* 滚动显现容器 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`rv ${inView ? "rv-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* 烘焙度色阶 */
export const ROAST_COLORS = ["#e8c98f", "#dda75f", "#c98a4b", "#a8663a", "#71421f"];

export function RoastMeter({ level, showLabel = true }: { level: number; showLabel?: boolean }) {
  return (
    <span className="inline-flex items-center">
      <span className="inline-flex items-center gap-[3px]">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className="h-1.5 w-4 rounded-full transition-colors"
            style={{ background: i <= level ? ROAST_COLORS[i - 1] : "rgba(244,232,212,0.12)" }}
          />
        ))}
      </span>
      {showLabel && <span className="ml-2 text-[11px] text-sand">{ROAST_LABEL[level]}</span>}
    </span>
  );
}

/* 风味强度条 */
export function TasteBar({
  label,
  value,
  color,
  delay = 0,
}: {
  label: string;
  value: number;
  color: string;
  delay?: number;
}) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), 80 + delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return (
    <div>
      <div className="flex items-baseline justify-between text-[11px]">
        <span className="text-foam/85">{label}</span>
        <span className="font-display font-bold text-latte">{value}</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-crema/10">
        <div
          className="h-full rounded-full transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${w}%`, background: color }}
        />
      </div>
    </div>
  );
}

/* 数量步进器 */
export function Stepper({
  qty,
  onChange,
  min = 1,
  max = 99,
  small = false,
}: {
  qty: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  small?: boolean;
}) {
  const btn = `grid place-items-center rounded-full border border-crema/15 text-foam transition hover:border-amber/60 hover:text-amber active:scale-90 disabled:opacity-30 disabled:hover:border-crema/15 disabled:hover:text-foam ${
    small ? "h-7 w-7" : "h-9 w-9"
  }`;
  return (
    <div className="inline-flex items-center gap-2.5">
      <button type="button" className={btn} disabled={qty <= min} onClick={() => onChange(qty - 1)} aria-label="减少数量">
        <MinusIcon size={small ? 13 : 15} />
      </button>
      <span className={`min-w-7 text-center font-display font-bold ${small ? "text-sm" : "text-base"}`}>{qty}</span>
      <button type="button" className={btn} disabled={qty >= max} onClick={() => onChange(qty + 1)} aria-label="增加数量">
        <PlusIcon size={small ? 13 : 15} />
      </button>
    </div>
  );
}

/* 弹窗外壳 */
export function ModalShell({
  onClose,
  children,
  maxW = "max-w-4xl",
}: {
  onClose: () => void;
  children: ReactNode;
  maxW?: string;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-espresso/85 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`rise-in relative max-h-[92vh] w-full ${maxW} overflow-y-auto rounded-xl border border-crema/15 bg-roast shadow-card`}
      >
        {children}
      </div>
    </div>
  );
}
