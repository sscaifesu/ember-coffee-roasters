import { ArrowRightIcon, CartIcon, CloseIcon, CupIcon, TrashIcon, TruckIcon } from "./icons";
import { Stepper } from "./ui";

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  en: string;
  image: string;
  size: string;
  grind: string;
  unitPrice: number;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  onClose: () => void;
  onCloseAndGoShop: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}

export const FREE_SHIPPING = 99;

export default function CartDrawer({
  open,
  items,
  count,
  subtotal,
  shipping,
  total,
  onClose,
  onCloseAndGoShop,
  onUpdateQty,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100));
  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-espresso/70 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-crema/12 bg-roast shadow-card transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="烘焙清单"
      >
        <div className="flex items-center justify-between border-b border-crema/10 px-5 py-4">
          <h3 className="flex items-center gap-2.5 font-display text-lg font-extrabold">
            <CartIcon size={19} className="text-amber" />
            烘焙清单
            <span className="text-sm font-normal text-sand">({count})</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭清单"
            className="grid h-9 w-9 place-items-center rounded-full border border-crema/15 text-latte transition hover:border-amber/60 hover:text-amber active:scale-90"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {/* 包邮进度 */}
        <div className="border-b border-crema/8 px-5 py-4">
          {subtotal >= FREE_SHIPPING ? (
            <div className="flex items-center gap-2 text-xs font-medium text-sage">
              <TruckIcon size={15} />
              已享顺丰包邮，豆子马上出发
            </div>
          ) : (
            <div className="text-xs text-foam/80">
              还差 <span className="font-display font-bold text-amber">¥{FREE_SHIPPING - subtotal}</span> 享顺丰包邮
            </div>
          )}
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-crema/10">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: "linear-gradient(90deg,#e8a33d,#d96b2f)" }}
            />
          </div>
        </div>

        {items.length === 0 ? (
          <div className="grid flex-1 place-items-center px-8 text-center">
            <div>
              <CupIcon size={52} strokeWidth={1.2} className="mx-auto text-sand/50" />
              <p className="mt-5 font-display text-lg font-bold">清单还空着</p>
              <p className="mt-1.5 text-sm text-sand">六支豆子正在架子上等你</p>
              <a
                href="#shop"
                onClick={onCloseAndGoShop}
                className="mt-6 inline-block rounded-full bg-amber px-6 py-2.5 text-sm font-bold text-espresso transition hover:bg-honey active:scale-95"
              >
                去挑豆子
              </a>
            </div>
          </div>
        ) : (
          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
            {items.map((it) => (
              <div key={it.key} className="rise-in flex gap-3.5">
                <img
                  src={it.image}
                  alt={it.name}
                  className="h-20 w-16 rounded-lg border border-crema/10 object-cover"
                />
                <div className="flex-1">
                  <div className="font-display text-sm font-bold">{it.name}</div>
                  <div className="mt-0.5 text-xs text-sand">
                    {it.size} · {it.grind}
                  </div>
                  <div className="mt-0.5 text-xs text-latte">¥{it.unitPrice} / 包</div>
                  <div className="mt-2">
                    <Stepper small qty={it.qty} onChange={(n) => onUpdateQty(it.key, n - it.qty)} />
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between pb-0.5">
                  <button
                    type="button"
                    onClick={() => onRemove(it.key)}
                    aria-label={`移除${it.name}`}
                    className="text-sand transition hover:text-clay active:scale-90"
                  >
                    <TrashIcon size={16} />
                  </button>
                  <div className="font-display font-extrabold text-amber">¥{it.unitPrice * it.qty}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 结算区 */}
        <div className="space-y-2.5 border-t border-crema/10 bg-espresso/40 px-5 py-4">
          <div className="flex justify-between text-sm text-foam/85">
            <span>小计</span>
            <span className="font-display font-bold">¥{subtotal}</span>
          </div>
          <div className="flex justify-between text-sm text-foam/85">
            <span>运费</span>
            {shipping === 0 ? <span className="font-medium text-sage">免运费</span> : <span className="font-display font-bold">¥{shipping}</span>}
          </div>
          <div className="flex items-baseline justify-between border-t border-crema/10 pt-2.5">
            <span className="text-sm text-latte">合计</span>
            <span className="font-display text-2xl font-extrabold text-amber">¥{total}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-ember py-3.5 font-bold text-crema transition hover:bg-[#e07b39] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            去结算 · ¥{total}
            <ArrowRightIcon size={16} strokeWidth={2.2} />
          </button>
          <p className="text-center text-[11px] text-sand">模拟结算 · 不会真实扣款</p>
        </div>
      </aside>
    </div>
  );
}
