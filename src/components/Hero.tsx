import { HERO_IMAGE, Product, ROAST_LABEL } from "../data/products";
import { ArrowDownIcon, ArrowRightIcon, BeanIcon, FlameIcon } from "./icons";
import { Reveal } from "./ui";

const STATS: Array<[string, string]> = [
  ["85+", "SCA 杯测评分"],
  ["48h", "下单即烘即发"],
  ["12kg", "每炉烘焙上限"],
];

export default function Hero({ featured, onOpen }: { featured: Product; onOpen: (id: string) => void }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-crema/10 bg-roast">
      {/* 环境层 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px 420px at 82% 18%, rgba(232,163,61,0.12), transparent 60%), radial-gradient(560px 400px at 8% 88%, rgba(217,107,47,0.1), transparent 60%)",
        }}
      />
      <BeanIcon size={520} strokeWidth={0.5} className="pointer-events-none absolute -bottom-28 -right-24 rotate-12 text-crema/[0.04]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-20">
        {/* 左：主张 */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.3em] text-amber">
            <span className="ember-pulse h-2 w-2 rounded-full bg-ember" />
            小批量烘焙所 · SMALL BATCH ROASTERY
          </div>

          <h1 className="mt-5 font-display text-[42px] font-extrabold leading-[1.06] sm:text-6xl xl:text-[74px]">
            山有本味，
            <br />
            <span className="text-amber">火</span>有耐心。
          </h1>

          <p className="mt-6 max-w-md leading-relaxed text-foam/75">
            每周一炉，只烘六支当季好豆。从生豆甄选、烘焙曲线到杯测打分，全程可追溯——把一座山的风味，稳稳送进你的杯子。
          </p>

          {/* 烘焙曲线卡片 */}
          <div className="mt-8 max-w-md rounded-lg border border-crema/10 bg-espresso/60 p-4">
            <div className="flex items-center justify-between text-[11px] text-sand">
              <span className="flex items-center gap-1.5">
                <FlameIcon size={13} className="text-ember" />
                第 47 炉 · 耶加雪菲 烘焙曲线
              </span>
              <span>发展率 18.5%</span>
            </div>
            <svg viewBox="0 0 320 110" className="mt-2 w-full">
              <path d="M10 30h300M10 60h300M10 90h300" stroke="rgba(244,232,212,0.07)" strokeWidth="1" />
              <path d="M224 10v92" stroke="#c25b4e" strokeWidth="1" strokeDasharray="4 5" opacity="0.6" />
              <text x="216" y="20" fill="#c4ab89" fontSize="9" textAnchor="end">一爆 196°C</text>
              <path
                className="draw-path"
                d="M10 96 C 50 94, 84 88, 118 74 C 152 60, 186 40, 224 30 C 258 21, 292 16, 310 14"
                stroke="#e8a33d"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="310" cy="14" r="3.4" fill="#d96b2f" />
            </svg>
            <div className="mt-1 flex justify-between text-[10px] text-sand/80">
              <span>入豆 92°</span>
              <span>转黄 152°</span>
              <span>一爆 196°</span>
              <span>出豆 204°</span>
            </div>
          </div>

          <div className="mt-8 flex divide-x divide-crema/10">
            {STATS.map(([n, label], i) => (
              <div key={n} className={i === 0 ? "pr-6 sm:pr-8" : "px-6 sm:px-8"}>
                <div className="font-display text-2xl font-extrabold text-crema sm:text-3xl">{n}</div>
                <div className="mt-1 text-[11px] text-sand">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#shop"
              className="flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-honey active:scale-95"
            >
              挑一包豆子
              <ArrowDownIcon size={16} strokeWidth={2.2} />
            </a>
            <a
              href="#guide"
              className="flex items-center gap-1.5 text-sm text-latte underline decoration-crema/20 underline-offset-4 transition hover:text-amber"
            >
              看看冲煮指南
              <ArrowRightIcon size={15} />
            </a>
          </div>
        </div>

        {/* 右：画面 */}
        <Reveal className="relative lg:col-span-6" delay={120}>
          <div className="group relative overflow-hidden rounded-xl border border-crema/15 shadow-card">
            <img
              src={HERO_IMAGE}
              alt="手冲咖啡冲煮场景"
              className="h-[340px] w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05] sm:h-[440px] lg:h-[520px]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso/70 to-transparent" />
            {/* 蒸汽 */}
            <div className="pointer-events-none absolute left-[46%] top-[26%] flex gap-3">
              {[0, 0.8, 1.6].map((d) => (
                <span
                  key={d}
                  className="steam-puff h-9 w-3 rounded-full bg-crema/25 blur-[7px]"
                  style={{ animationDelay: `${d}s` }}
                />
              ))}
            </div>
          </div>

          {/* 今日主推浮卡 */}
          <div className="floaty absolute -bottom-5 left-4 flex items-center gap-3 rounded-lg border border-crema/15 bg-espresso/90 px-4 py-3 shadow-card sm:left-6">
            <img src={featured.image} alt={featured.name} className="h-14 w-11 rounded object-cover" />
            <div>
              <div className="text-[10px] font-medium tracking-[0.22em] text-amber">今日主推</div>
              <div className="font-display text-sm font-bold">{featured.name}</div>
              <div className="text-xs text-sand">
                ¥{featured.price} 起 · {ROAST_LABEL[featured.roast]}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpen(featured.id)}
              aria-label={`查看${featured.name}详情`}
              className="ml-2 grid h-9 w-9 place-items-center rounded-full bg-amber text-espresso transition hover:bg-honey active:scale-90"
            >
              <ArrowRightIcon size={16} strokeWidth={2.2} />
            </button>
          </div>

          {/* 旋转印章 */}
          <div className="absolute -top-6 right-1 h-24 w-24 sm:-right-4 sm:h-28 sm:w-28">
            <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
              <defs>
                <path id="stampCircle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fontSize="8.6" letterSpacing="2.4" fill="#c4ab89" fontWeight="600">
                <textPath href="#stampCircle">FRESH ROAST · SMALL BATCH · EMBER ·</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <FlameIcon size={26} className="text-amber" strokeWidth={1.6} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
