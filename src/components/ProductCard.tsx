import { Product, ROAST_LABEL } from "../data/products";
import { ArrowRightIcon, PlusIcon, StarIcon } from "./icons";
import { RoastMeter } from "./ui";

const BADGE_STYLE: Record<string, string> = {
  招牌: "bg-amber text-espresso",
  新品: "bg-sage text-espresso",
  限量: "bg-ember text-crema",
  经典: "bg-latte text-espresso",
};

export default function ProductCard({
  p,
  onOpen,
  onAdd,
}: {
  p: Product;
  onOpen: () => void;
  onAdd: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="group cursor-pointer overflow-hidden rounded-xl border border-crema/10 bg-roast transition duration-300 hover:-translate-y-1.5 hover:border-amber/40 hover:shadow-card"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-roast/90 to-transparent" />
        {p.badge && (
          <span className={`absolute left-3 top-3 rounded px-2.5 py-1 text-[11px] font-bold ${BADGE_STYLE[p.badge] ?? "bg-amber text-espresso"}`}>
            {p.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full border border-crema/15 bg-espresso/75 px-2.5 py-1 text-[11px] text-foam backdrop-blur-sm">
          {ROAST_LABEL[p.roast]}
        </span>
        {p.stock <= 10 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-clay/90 px-2.5 py-1 text-[11px] font-medium text-crema">
            本炉仅剩 {p.stock} 份
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-amber py-2 pl-3 pr-3.5 text-sm font-bold text-espresso shadow-lg transition hover:bg-honey active:scale-90 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          aria-label={`将${p.name}加入购物车`}
        >
          <PlusIcon size={15} strokeWidth={2.4} />
          加入
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-[0.2em] text-sand">
            {p.country} · {p.process}
          </span>
          <span className="flex items-center gap-1 text-xs font-bold text-honey">
            <StarIcon size={12} />
            {p.score.toFixed(1)}
          </span>
        </div>
        <h3 className="mt-2 font-display text-xl font-bold transition-colors group-hover:text-amber">{p.name}</h3>
        <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-sand">{p.en}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.notes.slice(0, 3).map((n) => (
            <span key={n} className="rounded-full border border-crema/12 px-2.5 py-0.5 text-[11px] text-foam/85">
              {n}
            </span>
          ))}
          {p.notes.length > 3 && <span className="px-1 py-0.5 text-[11px] text-sand">+{p.notes.length - 3}</span>}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-crema/8 pt-4">
          <div className="font-display text-[26px] font-extrabold leading-none text-amber">
            ¥{p.price}
            <span className="ml-1.5 text-[11px] font-normal text-sand">/ 200g 起</span>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <RoastMeter level={p.roast} showLabel={false} />
            <span className="flex items-center gap-1 text-xs text-latte transition-colors group-hover:text-amber">
              查看详情
              <ArrowRightIcon size={12} strokeWidth={2.2} />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
