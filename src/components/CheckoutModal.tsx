import { useState } from "react";
import type { CartItem } from "./CartDrawer";
import { CheckIcon, ChatPayIcon, CloseIcon, ScanPayIcon } from "./icons";
import { ModalShell } from "./ui";

interface CheckoutProps {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  onClose: () => void;
  onComplete: () => void; // 支付成功后清空购物车
}

const inputCls = (err?: string) =>
  `w-full rounded-lg border bg-mocha px-4 py-3 text-sm text-crema placeholder:text-sand/60 transition focus:outline-none ${
    err ? "border-clay" : "border-crema/15 focus:border-amber/60"
  }`;

export default function CheckoutModal({ items, itemCount, subtotal, shipping, total, onClose, onComplete }: CheckoutProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pay, setPay] = useState<"wechat" | "alipay">("wechat");
  const [processing, setProcessing] = useState(false);
  const [snapshot, setSnapshot] = useState<{ count: number; total: number; no: string } | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "请填写收货人姓名";
    if (!/^1[3-9]\d{9}$/.test(form.phone.trim())) e.phone = "请输入正确的 11 位手机号";
    if (form.address.trim().length < 5) e.address = "请填写至少 5 个字的详细地址";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const confirmPay = () => {
    setProcessing(true);
    setTimeout(() => {
      setSnapshot({ count: itemCount, total, no: `EMB-${Date.now().toString().slice(-8)}` });
      onComplete();
      setStep(3);
      setProcessing(false);
    }, 1500);
  };

  const steps = ["收货信息", "支付方式", "完成"];

  return (
    <ModalShell onClose={onClose} maxW="max-w-2xl">
      <div className="px-6 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-extrabold">{step === 3 ? "订单完成" : "确认订单"}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭结算"
            className="grid h-9 w-9 place-items-center rounded-full border border-crema/15 text-latte transition hover:border-amber/60 hover:text-amber active:scale-90"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {/* 步骤指示 */}
        <div className="mt-5 flex items-center gap-2">
          {steps.map((s, i) => {
            const n = i + 1;
            const done = step > n;
            const active = step === n;
            return (
              <div key={s} className={`flex items-center gap-2 ${i < steps.length - 1 ? "flex-1" : ""}`}>
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition ${
                    done
                      ? "bg-amber text-espresso"
                      : active
                        ? "border border-amber text-amber"
                        : "border border-crema/20 text-sand"
                  }`}
                >
                  {done ? <CheckIcon size={13} strokeWidth={2.6} /> : n}
                </span>
                <span className={`shrink-0 text-xs ${active ? "font-bold text-crema" : "text-sand"}`}>{s}</span>
                {i < steps.length - 1 && <span className={`h-px flex-1 ${done ? "bg-amber/50" : "bg-crema/15"}`} />}
              </div>
            );
          })}
        </div>
      </div>

      {step === 1 && (
        <div className="px-6 py-6">
          <div className="grid gap-4">
            <div>
              <label className="mb-1.5 block text-xs text-sand">收货人</label>
              <input
                className={inputCls(errors.name)}
                placeholder="怎么称呼你？"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p className="mt-1 text-[11px] text-clay">{errors.name}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-sand">手机号</label>
              <input
                className={inputCls(errors.phone)}
                placeholder="用于顺丰快递联系"
                maxLength={11}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
              />
              {errors.phone && <p className="mt-1 text-[11px] text-clay">{errors.phone}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-sand">收货地址</label>
              <textarea
                className={`${inputCls(errors.address)} resize-none`}
                rows={2}
                placeholder="省 / 市 / 区 + 详细地址"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              {errors.address && <p className="mt-1 text-[11px] text-clay">{errors.address}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-sand">备注（选填）</label>
              <input
                className={inputCls()}
                placeholder="例如：请放前台 / 周末送"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-crema/10 bg-espresso/40 p-4 text-sm">
            {items.map((it) => (
              <div key={it.key} className="flex justify-between py-1 text-foam/80">
                <span>
                  {it.name} · {it.size} × {it.qty}
                </span>
                <span className="font-display font-bold">¥{it.unitPrice * it.qty}</span>
              </div>
            ))}
            <div className="mt-2 flex justify-between border-t border-crema/10 pt-2">
              <span className="text-sand">共 {itemCount} 件 · 含运费 ¥{shipping}</span>
              <span className="font-display text-lg font-extrabold text-amber">¥{total}</span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button type="button" onClick={onClose} className="text-sm text-latte underline decoration-crema/20 underline-offset-4 transition hover:text-amber">
              返回再逛逛
            </button>
            <button
              type="button"
              onClick={() => validate() && setStep(2)}
              className="rounded-full bg-amber px-7 py-3 font-bold text-espresso transition hover:bg-honey active:scale-95"
            >
              下一步 · 选择支付
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="px-6 py-6">
          <div className="text-xs font-bold tracking-[0.2em] text-latte">选择支付方式</div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(
              [
                { key: "wechat", name: "微信支付", desc: "推荐 · 即时到账", Icon: ChatPayIcon, tone: "text-sage" },
                { key: "alipay", name: "支付宝", desc: "花呗可分期", Icon: ScanPayIcon, tone: "text-amber" },
              ] as const
            ).map(({ key, name, desc, Icon, tone }) => (
              <button
                key={key}
                type="button"
                onClick={() => setPay(key)}
                className={`relative flex items-center gap-3 rounded-lg border p-4 text-left transition active:scale-[0.97] ${
                  pay === key ? "border-amber bg-amber/10" : "border-crema/15 hover:border-amber/40"
                }`}
              >
                <Icon size={26} className={tone} strokeWidth={1.5} />
                <span>
                  <span className="block text-sm font-bold">{name}</span>
                  <span className="block text-xs text-sand">{desc}</span>
                </span>
                <span
                  className={`absolute right-3 top-3 h-4 w-4 rounded-full border-2 ${
                    pay === key ? "border-amber" : "border-crema/25"
                  }`}
                >
                  {pay === key && <span className="absolute inset-[3px] rounded-full bg-amber" />}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-crema/10 bg-espresso/40 p-4 text-sm">
            <div className="flex justify-between text-foam/85">
              <span>商品小计</span>
              <span className="font-display font-bold">¥{subtotal}</span>
            </div>
            <div className="mt-1.5 flex justify-between text-foam/85">
              <span>运费（顺丰）</span>
              <span className="font-display font-bold">{shipping === 0 ? "免运费" : `¥${shipping}`}</span>
            </div>
            <div className="mt-2.5 flex items-baseline justify-between border-t border-crema/10 pt-2.5">
              <span className="text-sand">应付总额</span>
              <span className="font-display text-2xl font-extrabold text-amber">¥{total}</span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button type="button" onClick={() => setStep(1)} className="text-sm text-latte underline decoration-crema/20 underline-offset-4 transition hover:text-amber">
              修改收货信息
            </button>
            <button
              type="button"
              disabled={processing}
              onClick={confirmPay}
              className="flex items-center gap-2 rounded-full bg-ember px-7 py-3 font-bold text-crema transition hover:bg-[#e07b39] active:scale-95 disabled:opacity-70"
            >
              {processing ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-crema/30 border-t-crema" />
                  支付处理中…
                </>
              ) : (
                <>确认支付 ¥{total}</>
              )}
            </button>
          </div>
          <p className="mt-3 text-center text-[11px] text-sand">演示环境 · 点击后模拟支付，不会产生真实扣款</p>
        </div>
      )}

      {step === 3 && snapshot && (
        <div className="px-6 py-10 text-center">
          <div className="pop-in mx-auto grid h-20 w-20 place-items-center rounded-full border border-sage/40 bg-sage/15">
            <CheckIcon size={36} strokeWidth={2.2} className="text-sage" />
          </div>
          <h4 className="mt-5 font-display text-2xl font-extrabold">支付成功，订单已入炉！</h4>
          <p className="mt-2 text-sm text-sand">
            订单号 <span className="font-display font-bold text-foam">{snapshot.no}</span>
          </p>
          <div className="mx-auto mt-6 max-w-sm space-y-2 rounded-lg border border-crema/10 bg-espresso/40 p-4 text-left text-sm">
            <div className="flex justify-between text-foam/85">
              <span className="text-sand">商品数量</span>
              <span>{snapshot.count} 件</span>
            </div>
            <div className="flex justify-between text-foam/85">
              <span className="text-sand">实付金额</span>
              <span className="font-display font-extrabold text-amber">¥{snapshot.total}</span>
            </div>
            <div className="flex justify-between text-foam/85">
              <span className="text-sand">配送方式</span>
              <span>顺丰陆运 · 预计 2–3 天送达</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-sand">烘焙师将在 48 小时内为你新鲜烘焙并发出，出炉短信会第一时间通知你。</p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 rounded-full bg-amber px-8 py-3 font-bold text-espresso transition hover:bg-honey active:scale-95"
          >
            继续逛逛
          </button>
        </div>
      )}
    </ModalShell>
  );
}
