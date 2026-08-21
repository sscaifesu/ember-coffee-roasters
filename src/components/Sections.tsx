import { FormEvent, useState } from "react";
import {
  DropIcon,
  FlameIcon,
  GrindIcon,
  LeafIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  RefreshIcon,
  ScaleIcon,
  TempIcon,
  TimerIcon,
  TruckIcon,
} from "./icons";
import { Reveal } from "./ui";

/* ---------- 山焰的坚持 ---------- */

const PROMISES = [
  {
    no: "01",
    Icon: LeafIcon,
    title: "当季精选生豆",
    copy: "每年产季亲赴产地杯测选样，只收 85 分以上的头批豆，到港后全程恒温恒湿仓储存放。",
  },
  {
    no: "02",
    Icon: FlameIcon,
    title: "12kg 小批量烘焙",
    copy: "小炉慢烘，每炉记录 200+ 数据点，烘焙曲线逐锅归档，随单可附寄你那一炉的曲线卡。",
  },
  {
    no: "03",
    Icon: TruckIcon,
    title: "养豆到位再发货",
    copy: "出炉后按豆性静置养豆，5 天内发出。附单向阀包装袋与冲煮建议卡，到手正是风味上升期。",
  },
  {
    no: "04",
    Icon: RefreshIcon,
    title: "风味不满意免费换",
    copy: "15 天内觉得风味不对，随时联系我们直接换一支。好咖啡不该让你为试错买单。",
  },
];

export function PromiseStrip() {
  return (
    <section id="promise" className="scroll-mt-24 border-y border-crema/10 bg-roast/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <div className="text-[11px] font-medium tracking-[0.3em] text-amber">OUR PROMISE · 山焰的坚持</div>
          <h2 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">
            慢一点，<span className="text-latte">才好喝</span>。
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-x-14 md:grid-cols-2">
          {PROMISES.map(({ no, Icon, title, copy }, i) => (
            <Reveal key={no} delay={i * 90}>
              <div className="group flex gap-6 border-t border-crema/10 py-8">
                <span className="font-display text-5xl font-extrabold leading-none text-crema/10 transition-colors duration-300 group-hover:text-amber/60">
                  {no}
                </span>
                <div>
                  <Icon size={24} strokeWidth={1.5} className="text-amber" />
                  <h3 className="mt-2.5 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foam/70">{copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 冲煮指南 ---------- */

const V60_STEPS = ["温杯润纸，倒掉纸味", "闷蒸 30 秒，注水约 2 倍粉重", "中心注水至 120g，等液面下降", "绕圈注完 225g，2:30 前滴完"];

const GUIDES = [
  {
    Icon: DropIcon,
    color: "#e8a33d",
    name: "手冲 V60",
    copy: "最能呈现产地风味的冲法，层次感清晰，花果香完整。",
    big: true,
    steps: V60_STEPS,
    params: [
      { Icon: TempIcon, k: "水温", v: "92°C" },
      { Icon: ScaleIcon, k: "粉水比", v: "1:15" },
      { Icon: GrindIcon, k: "研磨", v: "中细" },
      { Icon: TimerIcon, k: "时间", v: "2:00–2:30" },
    ],
  },
  {
    Icon: GrindIcon,
    color: "#9db08c",
    name: "法压壶",
    copy: "浸泡式萃取，醇厚饱满，操作宽容，新手友好。",
    big: false,
    params: [
      { Icon: TempIcon, k: "水温", v: "94°C" },
      { Icon: ScaleIcon, k: "粉水比", v: "1:14" },
      { Icon: GrindIcon, k: "研磨", v: "粗" },
      { Icon: TimerIcon, k: "时间", v: "4:00" },
    ],
  },
  {
    Icon: FlameIcon,
    color: "#d96b2f",
    name: "意式浓缩",
    copy: "高压快萃，油脂丰厚，是拿铁与Dirty的灵魂。",
    big: false,
    params: [
      { Icon: TempIcon, k: "水温", v: "93°C" },
      { Icon: ScaleIcon, k: "粉液比", v: "1:2" },
      { Icon: GrindIcon, k: "研磨", v: "极细" },
      { Icon: TimerIcon, k: "时间", v: "25–30s" },
    ],
  },
  {
    Icon: TimerIcon,
    color: "#c25b4e",
    name: "冷萃",
    copy: "冷水长时间浸泡，低酸顺滑，夏日的快乐水。",
    big: false,
    params: [
      { Icon: TempIcon, k: "水温", v: "冷水" },
      { Icon: ScaleIcon, k: "粉水比", v: "1:12" },
      { Icon: GrindIcon, k: "研磨", v: "中粗" },
      { Icon: TimerIcon, k: "时间", v: "12–16h" },
    ],
  },
];

export function BrewGuide() {
  return (
    <section id="guide" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="text-[11px] font-medium tracking-[0.3em] text-amber">BREW GUIDE · 冲煮指南</div>
        <h2 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">
          把豆子<span className="text-latte">冲明白</span>。
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-foam/70">
          每包豆子都附冲煮建议卡，这里是最常用的四套参数。从手冲到冷萃，照着做，风味不会差太远。
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {GUIDES.map((g, i) => (
          <Reveal key={g.name} delay={i * 80} className={g.big ? "md:col-span-2 lg:row-span-2" : ""}>
            <div
              className={`group flex h-full flex-col rounded-xl border border-crema/10 bg-roast p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7 ${
                g.big ? "" : ""
              }`}
            >
              <span
                className="grid h-11 w-11 place-items-center rounded-lg transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${g.color}1f`, color: g.color }}
              >
                <g.Icon size={22} strokeWidth={1.5} />
              </span>
              <h3 className={`mt-4 font-display font-extrabold ${g.big ? "text-2xl" : "text-lg"}`}>{g.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foam/70">{g.copy}</p>

              {g.big && g.steps && (
                <ol className="mt-5 space-y-3">
                  {g.steps.map((s, idx) => (
                    <li key={s} className="flex items-start gap-3 text-sm text-foam/85">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber/15 font-display text-xs font-bold text-amber">
                        {idx + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              )}

              <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                {g.params.map((prm) => (
                  <span
                    key={prm.k}
                    className="flex items-center gap-2 rounded-full border border-crema/12 px-3 py-1.5 text-xs text-foam/85"
                  >
                    <prm.Icon size={14} className="shrink-0" />
                    <span className="text-sand">{prm.k}</span>
                    <span className="ml-auto font-display font-bold">{prm.v}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- 页脚 ---------- */

export function Footer({ onToast }: { onToast: (title: string, sub?: string) => void }) {
  const [email, setEmail] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || email.length < 5) {
      onToast("邮箱格式不对", "请检查后重新输入");
      return;
    }
    onToast("订阅成功", "每周三出炉时第一时间通知你");
    setEmail("");
  };

  return (
    <footer id="about" className="scroll-mt-24 border-t border-crema/10 bg-espresso">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden>
                <circle cx="20" cy="20" r="18.5" stroke="#e8a33d" strokeWidth="1.6" fill="none" />
                <path d="M8 27l7-11 4 6 4.5-7 6.5 12H8z" stroke="#f4e8d4" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
                <path
                  d="M20 6.5c.7 2.1-2.6 3.2-2.6 5.8a2.6 2.6 0 0 0 5.2 0c0-1.1-.5-2-1.2-2.9-.2.6-.6 1.1-1.2 1.3.3-1.3-.2-2.9-.2-4.2z"
                  fill="#e8a33d"
                />
              </svg>
              <span className="font-display text-lg font-extrabold">山焰咖啡 EMBER ROASTERS</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-foam/70">
              一间藏在老街二楼的小烘焙室。每周一炉，只烘六支豆子；炉火不熄，山的味道就不会走远。
            </p>
            <p className="mt-4 text-xs text-sand">周一至周日 9:00 – 21:00 · 每周三为出炉日</p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold tracking-[0.25em] text-sand">找到我们</h4>
            <ul className="mt-4 space-y-3.5 text-sm text-foam/85">
              <li className="flex items-start gap-2.5">
                <PinIcon size={16} className="mt-0.5 shrink-0 text-amber" />
                上海市徐汇区永康路 47 号 2F
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon size={16} className="shrink-0 text-amber" />
                021-5466-0047
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon size={16} className="shrink-0 text-amber" />
                hello@emberroast.cn
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-[0.25em] text-sand">快速导航</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-foam/85">
              <li><a href="#shop" className="transition hover:text-amber">当季豆单</a></li>
              <li><a href="#promise" className="transition hover:text-amber">我们的坚持</a></li>
              <li><a href="#guide" className="transition hover:text-amber">冲煮指南</a></li>
              <li><a href="#top" className="transition hover:text-amber">回到顶部</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold tracking-[0.25em] text-sand">订阅出炉通知</h4>
            <p className="mt-4 text-sm text-foam/70">每周三新炉上架，第一时间告诉你。</p>
            <form onSubmit={subscribe} className="mt-3.5 flex">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="你的邮箱"
                className="w-full min-w-0 flex-1 rounded-l-full border border-r-0 border-crema/15 bg-mocha px-4 py-2.5 text-sm text-crema placeholder:text-sand/60 transition focus:border-amber/60 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-r-full bg-amber px-5 text-sm font-bold text-espresso transition hover:bg-honey active:scale-95"
              >
                订阅
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-crema/8 pt-6 text-[11px] text-sand">
          <span>© 2026 山焰咖啡 EMBER ROASTERS · 演示应用，商品与价格均为虚构</span>
          <span>沪ICP备2026047号-1 · 用心烘焙，用爱发货</span>
        </div>
      </div>
    </footer>
  );
}
