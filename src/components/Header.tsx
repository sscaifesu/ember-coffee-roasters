import { BeanIcon, CartIcon, CloseIcon, SearchIcon } from "./icons";

const TICKER_ITEMS = [
  "每周三新鲜出炉",
  "满 ¥99 顺丰包邮",
  "下单后 48 小时内发货",
  "SCA 85+ 当季精选生豆",
  "出炉 5 天内风味最佳",
  "新客首单立减 ¥10",
];

export function Ticker() {
  const row = (
    <>
      {TICKER_ITEMS.map((t) => (
        <span key={t} className="mx-5 inline-flex items-center gap-2.5 text-xs font-bold tracking-wider">
          <BeanIcon size={13} strokeWidth={2} />
          {t}
        </span>
      ))}
    </>
  );
  return (
    <div className="overflow-hidden bg-amber py-2 text-espresso">
      <div className="marquee-track inline-flex whitespace-nowrap">
        <div className="inline-flex">{row}</div>
        <div className="inline-flex" aria-hidden>
          {row}
        </div>
      </div>
    </div>
  );
}

function LogoMark() {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="18.5" stroke="#e8a33d" strokeWidth="1.6" fill="none" />
      <path d="M8 27l7-11 4 6 4.5-7 6.5 12H8z" stroke="#f4e8d4" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
      <path
        d="M20 6.5c.7 2.1-2.6 3.2-2.6 5.8a2.6 2.6 0 0 0 5.2 0c0-1.1-.5-2-1.2-2.9-.2.6-.6 1.1-1.2 1.3.3-1.3-.2-2.9-.2-4.2z"
        fill="#e8a33d"
      />
    </svg>
  );
}

interface HeaderProps {
  query: string;
  setQuery: (q: string) => void;
  cartCount: number;
  pulse: number;
  onCartOpen: () => void;
}

function SearchBox({ query, setQuery, className = "" }: { query: string; setQuery: (q: string) => void; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <SearchIcon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sand" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="搜索豆子、产区、风味…"
        className="w-full rounded-full border border-crema/12 bg-mocha py-2.5 pl-10 pr-9 text-sm text-crema placeholder:text-sand/70 transition focus:border-amber/60 focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="清空搜索"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sand transition hover:text-amber"
        >
          <CloseIcon size={15} />
        </button>
      )}
    </div>
  );
}

export default function Header({ query, setQuery, cartCount, pulse, onCartOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-crema/10 bg-roast/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center gap-5">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <LogoMark />
            <span className="leading-none">
              <span className="block font-display text-lg font-extrabold tracking-wide">山焰咖啡</span>
              <span className="mt-1 block text-[9px] font-medium tracking-[0.32em] text-sand">EMBER ROASTERS</span>
            </span>
          </a>

          <nav className="ml-4 hidden items-center gap-6 text-sm text-latte lg:flex">
            <a href="#shop" className="transition hover:text-amber">豆单</a>
            <a href="#promise" className="transition hover:text-amber">我们的坚持</a>
            <a href="#guide" className="transition hover:text-amber">冲煮指南</a>
            <a href="#about" className="transition hover:text-amber">门店</a>
          </nav>

          <div className="ml-auto hidden w-64 md:block">
            <SearchBox query={query} setQuery={setQuery} />
          </div>

          <button
            type="button"
            onClick={onCartOpen}
            className="relative ml-auto flex items-center gap-2 rounded-full border border-crema/15 py-2 pl-3.5 pr-4 text-sm font-medium transition hover:border-amber/60 hover:bg-mocha active:scale-95 md:ml-0"
            aria-label="打开购物清单"
          >
            <CartIcon size={18} />
            <span className="hidden sm:inline">购物清单</span>
            {cartCount > 0 && (
              <span
                key={pulse}
                className="pop-in absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[11px] font-bold text-crema"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="pb-3 md:hidden">
          <SearchBox query={query} setQuery={setQuery} />
        </div>
      </div>
    </header>
  );
}
