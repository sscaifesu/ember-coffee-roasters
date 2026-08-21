import { Product } from "../data/products";
import { CupIcon } from "./icons";
import ProductCard from "./ProductCard";
import { Reveal } from "./ui";

export type CategoryFilter = "全部" | "非洲" | "美洲" | "亚太" | "拼配";
export type RoastFilter = "全部" | "浅" | "中" | "深";
export type SortKey = "推荐" | "价格低到高" | "价格高到低" | "评分优先";

const CATEGORIES: CategoryFilter[] = ["全部", "非洲", "美洲", "亚太", "拼配"];
const ROASTS: Array<{ key: RoastFilter; label: string }> = [
  { key: "全部", label: "全部烘焙" },
  { key: "浅", label: "浅烘 · 花果" },
  { key: "中", label: "中烘 · 平衡" },
  { key: "深", label: "深烘 · 醇厚" },
];
const SORTS: SortKey[] = ["推荐", "价格低到高", "价格高到低", "评分优先"];

interface ShopProps {
  products: Product[];
  total: number;
  query: string;
  category: CategoryFilter;
  roast: RoastFilter;
  sort: SortKey;
  setCategory: (c: CategoryFilter) => void;
  setRoast: (r: RoastFilter) => void;
  setSort: (s: SortKey) => void;
  onReset: () => void;
  onOpen: (id: string) => void;
  onQuickAdd: (p: Product) => void;
}

function Pill({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm transition active:scale-95 ${
        active
          ? "border-amber bg-amber font-bold text-espresso"
          : "border-crema/15 text-latte hover:border-amber/50 hover:text-crema"
      }`}
    >
      {children}
    </button>
  );
}

export default function ShopSection({
  products,
  total,
  query,
  category,
  roast,
  sort,
  setCategory,
  setRoast,
  setSort,
  onReset,
  onOpen,
  onQuickAdd,
}: ShopProps) {
  const filtering = query !== "" || category !== "全部" || roast !== "全部";
  return (
    <section id="shop" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[11px] font-medium tracking-[0.3em] text-amber">THE SHELF · 当季豆单</div>
            <h2 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">
              六支豆子，<span className="text-latte">六种山野</span>。
            </h2>
          </div>
          <p className="text-sm text-sand">
            {filtering ? (
              <>
                匹配 <span className="font-display font-bold text-amber">{products.length}</span> / {total} 支豆子
              </>
            ) : (
              <>共 {total} 支豆子 · 每支均可溯源</>
            )}
          </p>
        </div>
      </Reveal>

      {/* 筛选栏 */}
      <Reveal delay={80}>
        <div className="mt-9 flex flex-col gap-4 border-y border-crema/10 py-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-sand">产区</span>
            {CATEGORIES.map((c) => (
              <Pill key={c} active={category === c} onClick={() => setCategory(c)}>
                {c === "全部" ? "全部产区" : c}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs text-sand">烘焙度</span>
              {ROASTS.map((r) => (
                <Pill key={r.key} active={roast === r.key} onClick={() => setRoast(r.key)}>
                  {r.label}
                </Pill>
              ))}
            </div>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="cursor-pointer appearance-none rounded-full border border-crema/15 bg-mocha py-2 pl-4 pr-9 text-sm text-crema transition focus:border-amber/60 focus:outline-none"
                aria-label="排序方式"
              >
                {SORTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sand">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 商品网格 */}
      {products.length > 0 ? (
        <div className="mt-9 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <ProductCard p={p} onOpen={() => onOpen(p.id)} onAdd={() => onQuickAdd(p)} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <CupIcon size={56} strokeWidth={1.2} className="mx-auto text-sand/50" />
          <h3 className="mt-5 font-display text-xl font-bold">没有找到匹配的豆子</h3>
          <p className="mt-2 text-sm text-sand">试试清空搜索关键词，或切换产区与烘焙度</p>
          <button
            type="button"
            onClick={onReset}
            className="mt-6 rounded-full border border-amber/60 px-6 py-2.5 text-sm font-bold text-amber transition hover:bg-amber hover:text-espresso active:scale-95"
          >
            重置全部筛选
          </button>
        </div>
      )}
    </section>
  );
}
