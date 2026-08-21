import { useEffect, useMemo, useState } from "react";
import CartDrawer, { CartItem, FREE_SHIPPING } from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import Header, { Ticker } from "./components/Header";
import Hero from "./components/Hero";
import ProductModal from "./components/ProductModal";
import { BrewGuide, Footer, PromiseStrip } from "./components/Sections";
import ShopSection, { CategoryFilter, RoastFilter, SortKey } from "./components/ShopSection";
import { CheckIcon } from "./components/icons";
import { Grind, PRODUCTS, Product, Size, priceFor } from "./data/products";

const CART_KEY = "ember-roasters-cart-v1";

interface Toast {
  id: number;
  title: string;
  sub?: string;
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  /* ---------- 购物车 ---------- */
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const [pulse, setPulse] = useState(0);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (title: string, sub?: string) => setToast({ id: Date.now(), title, sub });

  const addToCart = (p: Product, size: Size, grind: Grind, qty: number) => {
    const unitPrice = priceFor(p, size);
    const key = `${p.id}-${size}-${grind}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 99) } : i));
      }
      return [
        ...prev,
        { key, productId: p.id, name: p.name, en: p.en, image: p.image, size, grind, unitPrice, qty },
      ];
    });
    setPulse((x) => x + 1);
    showToast("已加入烘焙清单", `${p.name} · ${size} × ${qty}`);
  };

  const updateQty = (key: string, delta: number) =>
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));

  const removeItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
    showToast("已从清单移除");
  };

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const shipping = count === 0 || subtotal >= FREE_SHIPPING ? 0 : 8;
  const total = subtotal + shipping;

  /* ---------- 搜索 / 筛选 ---------- */
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("全部");
  const [roast, setRoast] = useState<RoastFilter>("全部");
  const [sort, setSort] = useState<SortKey>("推荐");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchQ =
        !q ||
        [p.name, p.en, p.country, p.region, p.process, ROAST_TEXT[p.roast], ...p.notes].some((s) =>
          s.toLowerCase().includes(q)
        );
      const matchC = category === "全部" || p.category === category;
      const matchR =
        roast === "全部" || (roast === "浅" ? p.roast <= 2 : roast === "中" ? p.roast === 3 : p.roast >= 4);
      return matchQ && matchC && matchR;
    });
    if (sort === "价格低到高") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "价格高到低") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "评分优先") list = [...list].sort((a, b) => b.score - a.score);
    return list;
  }, [query, category, roast, sort]);

  const resetFilters = () => {
    setQuery("");
    setCategory("全部");
    setRoast("全部");
    setSort("推荐");
  };

  /* ---------- 弹层 ---------- */
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const activeProduct = PRODUCTS.find((p) => p.id === activeId) ?? null;

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const startCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const completeOrder = () => {
    setCart([]);
    showToast("支付成功", "订单已入炉，将为你新鲜烘焙");
  };

  return (
    <div className="min-h-screen">
      <Ticker />
      <Header
        query={query}
        setQuery={setQuery}
        cartCount={count}
        pulse={pulse}
        onCartOpen={() => setCartOpen(true)}
      />

      <main>
        <Hero featured={PRODUCTS[0]} onOpen={setActiveId} />

        <ShopSection
          products={filtered}
          total={PRODUCTS.length}
          query={query}
          category={category}
          roast={roast}
          sort={sort}
          setCategory={setCategory}
          setRoast={setRoast}
          setSort={setSort}
          onReset={resetFilters}
          onOpen={setActiveId}
          onQuickAdd={(p) => addToCart(p, "200g", "整豆", 1)}
        />

        <PromiseStrip />
        <BrewGuide />
      </main>

      <Footer onToast={showToast} />

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveId(null)}
          onAdd={(p, size, grind, qty) => addToCart(p, size, grind, qty)}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        count={count}
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        onClose={() => setCartOpen(false)}
        onCloseAndGoShop={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={startCheckout}
      />

      {checkoutOpen && (
        <CheckoutModal
          items={cart}
          itemCount={count}
          subtotal={subtotal}
          shipping={shipping}
          total={total}
          onClose={() => setCheckoutOpen(false)}
          onComplete={completeOrder}
        />
      )}

      {/* Toast */}
      {toast && (
        <div
          key={toast.id}
          className="toast-in fixed bottom-6 right-4 z-[80] flex items-center gap-3 rounded-lg border border-amber/40 bg-mocha px-4 py-3 shadow-card sm:right-6"
          role="status"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber/15 text-amber">
            <CheckIcon size={16} strokeWidth={2.4} />
          </span>
          <span>
            <span className="block text-sm font-bold text-crema">{toast.title}</span>
            {toast.sub && <span className="block text-xs text-sand">{toast.sub}</span>}
          </span>
        </div>
      )}
    </div>
  );
}

const ROAST_TEXT: Record<number, string> = {
  1: "浅烘",
  2: "浅中烘",
  3: "中烘",
  4: "中深烘",
  5: "深烘",
};
