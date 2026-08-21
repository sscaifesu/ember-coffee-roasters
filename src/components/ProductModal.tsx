import { useEffect, useState } from "react";
import { GRINDS, Grind, Product, ROAST_LABEL, SIZES, Size, priceFor } from "../data/products";
import { CheckIcon, CloseIcon, StarIcon } from "./icons";
import { ModalShell, RoastMeter, Stepper, TasteBar } from "./ui";

const TASTE_META: Array<{ key: keyof Product["taste"]; label: string; color: string }> = [
  { key: "acidity", label: "酸度", color: "#c25b4e" },
  { key: "sweetness", label: "甜感", color: "#e8a33d" },
  { key: "body", label: "醇厚", color: "#b4763a" },
  { key: "aroma", label: "香气", color: "#9db08c" },
];

const SPECS: Array<{ label: string; key: keyof Product }> = [
  { label: "产区", key: "region" },
  { label: "处理法", key: "process" },
  { label: "海拔", key: "altitude" },
  { label: "豆种", key: "variety" },
];

export default function ProductModal({
  product: p,
  onClose,
  onAdd,
}: {
  product: Product;
  onClose: () => void;
  onAdd: (p: Product, size: Size, grind: Grind, qty: number) => void;
}) {
  const [size, setSize] = useState<Size>("200g");
  const [grind, setGrind] = useState<Grind>("整豆");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(t);
  }, [added]);

  const unit = priceFor(p, size);

  return (
    <ModalShell onClose={onClose} maxW="max-w-4xl">
      <button
        type="button"
        onClick={onClose}
        aria-label="关闭详情"
        className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-crema/15 bg-espresso/70 text-latte backdrop-blur-sm transition hover:border-amber/60 hover:text-amber active:scale-90"
      >
        <CloseIcon size={16} />
      </button>

      <div className="grid md:grid-cols-2">
        {/* 左：图像 */}
        <div
          className="relative flex items-center justify-center overflow-hidden border-b border-crema/10 bg-mocha p-8 md:border-b-0 md:border-r"
          style={{ background: `linear-gradient(160deg, ${p.color}30, rgba(45,29,19,0.4) 55%), #2d1d13` }}
        >
          <span className="absolute left-4 top-4 rounded-full border border-crema/15 bg-espresso/80 px-3 py-1 text-[11px] font-medium text-honey">
            {p.batch} · {p.process}
          </span>
          <img
            src={p.image}
            alt={p.name}
            className="max-h-[380px] w-auto rounded-lg object-contain drop-shadow-2xl md:max-h-[560px]"
          />
        </div>

        {/* 右：信息 */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 pr-10">
            {p.badge && (
              <span className="rounded bg-amber px-2 py-0.5 text-[11px] font-bold text-espresso">{p.badge}</span>
            )}
            <span className="rounded border border-crema/15 px-2 py-0.5 text-[11px] text-latte">{p.category}</span>
            <span className="flex items-center gap-1 text-xs font-bold text-honey">
              <StarIcon size={12} />
              SCA {p.score.toFixed(1)}
            </span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold">{p.name}</h2>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-sand">{p.en}</p>
          <p className="mt-1 text-sm text-latte">
            {p.country} · {p.region}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foam/75">{p.desc}</p>

          {/* 杯测风味 */}
          <div className="mt-5 rounded-lg border border-crema/10 bg-espresso/40 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.2em] text-latte">杯测风味档案</span>
              <RoastMeter level={p.roast} />
            </div>
            <div className="grid gap-3">
              {TASTE_META.map((t, i) => (
                <TasteBar key={t.key} label={t.label} value={p.taste[t.key]} color={t.color} delay={i * 120} />
              ))}
            </div>
          </div>

          {/* 规格信息 */}
          <div className="mt-5 grid grid-cols-2 gap-x-8">
            {SPECS.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between border-t border-crema/8 py-2.5 text-sm">
                <span className="text-sand">{s.label}</span>
                <span className="text-right text-foam">{String(p[s.key])}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.notes.map((n) => (
              <span key={n} className="rounded-full border border-crema/12 px-3 py-1 text-xs text-foam/85">
                {n}
              </span>
            ))}
          </div>

          {/* 规格选择 */}
          <div className="mt-6">
            <div className="mb-2 text-xs text-sand">规格</div>
            <div className="flex gap-2.5">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`flex-1 rounded-lg border px-4 py-2.5 text-left transition active:scale-[0.97] ${
                    size === s
                      ? "border-amber bg-amber/10 text-crema"
                      : "border-crema/15 text-latte hover:border-amber/40"
                  }`}
                >
                  <span className="block font-display font-bold">{s}</span>
                  <span className="block text-xs text-sand">¥{priceFor(p, s)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-2 text-xs text-sand">研磨方式</div>
            <div className="flex flex-wrap gap-2">
              {GRINDS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrind(g)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition active:scale-95 ${
                    grind === g
                      ? "border-amber bg-amber font-bold text-espresso"
                      : "border-crema/15 text-latte hover:border-amber/50"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* 数量与加入 */}
          <div className="mt-6 flex items-center justify-between">
            <Stepper qty={qty} onChange={setQty} max={Math.min(p.stock, 20)} />
            <span className={`text-xs ${p.stock <= 10 ? "font-medium text-clay" : "text-sand"}`}>
              本炉剩 {p.stock} 份
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              onAdd(p, size, grind, qty);
              setAdded(true);
            }}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-3.5 font-bold transition active:scale-[0.98] ${
              added ? "bg-sage text-espresso" : "bg-amber text-espresso hover:bg-honey"
            }`}
          >
            {added ? (
              <>
                <CheckIcon size={18} strokeWidth={2.4} />
                已加入烘焙清单
              </>
            ) : (
              <>加入购物车 · ¥{unit * qty}</>
            )}
          </button>
          <p className="mt-2.5 text-center text-[11px] text-sand">
            {ROAST_LABEL[p.roast]} · 满 ¥99 顺丰包邮 · 48 小时内发货
          </p>
        </div>
      </div>
    </ModalShell>
  );
}
