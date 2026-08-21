export type Category = "非洲" | "美洲" | "亚太" | "拼配";

export interface Product {
  id: string;
  name: string;
  en: string;
  country: string;
  region: string;
  category: Category;
  process: string;
  roast: 1 | 2 | 3 | 4 | 5;
  notes: string[];
  desc: string;
  price: number; // 200g
  score: number; // SCA
  altitude: string;
  variety: string;
  badge?: string;
  batch: string;
  stock: number;
  image: string;
  color: string; // 主题点缀色
  taste: { acidity: number; sweetness: number; body: number; aroma: number };
}

export const ROAST_LABEL: Record<number, string> = {
  1: "浅烘",
  2: "浅中烘",
  3: "中烘",
  4: "中深烘",
  5: "深烘",
};

export const SIZES = ["200g", "450g"] as const;
export type Size = (typeof SIZES)[number];

export const GRINDS = ["整豆", "手冲研磨", "意式研磨"] as const;
export type Grind = (typeof GRINDS)[number];

export function priceFor(p: Product, size: Size): number {
  return size === "450g" ? Math.round(p.price * 1.85) : p.price;
}

export const PRODUCTS: Product[] = [
  {
    id: "yirgacheffe",
    name: "耶加雪菲 G1",
    en: "Ethiopia Yirgacheffe",
    country: "埃塞俄比亚",
    region: "耶加雪菲 · 科契尔",
    category: "非洲",
    process: "日晒",
    roast: 1,
    notes: ["茉莉花", "蓝莓", "蜂蜜", "柑橘皮"],
    desc: "来自咖啡故乡的高海拔原生种，日晒处理让花果香毫无保留。入口是茉莉与蓝莓的清亮，尾韵带着蜂蜜般的甜感，像清晨的山雾散开。",
    price: 68,
    score: 88.5,
    altitude: "1,900 – 2,200 m",
    variety: "原生种 Heirloom",
    badge: "招牌",
    batch: "第 47 炉",
    stock: 26,
    image: "https://image.qwenlm.ai/generated-images/c810b01c-7daa-495d-bd0b-1f8085a24a4e/_result.png",
    color: "#e07b39",
    taste: { acidity: 82, sweetness: 74, body: 48, aroma: 88 },
  },
  {
    id: "huila",
    name: "慧兰庄园",
    en: "Colombia Huila",
    country: "哥伦比亚",
    region: "慧兰省 · 圣奥古斯丁",
    category: "美洲",
    process: "水洗",
    roast: 3,
    notes: ["焦糖", "红苹果", "烤榛子"],
    desc: "安第斯山脉脚下的经典水洗豆，甜感扎实、平衡圆润。焦糖与红苹果的酸甜在中段铺开，收口是烤榛子的干净余韵，怎么冲都不容易出错。",
    price: 58,
    score: 86.0,
    altitude: "1,500 – 1,800 m",
    variety: "卡杜拉 Caturra",
    badge: "经典",
    batch: "第 47 炉",
    stock: 34,
    image: "https://image.qwenlm.ai/generated-images/685c45fc-5c7b-4fe4-a8de-24ca3f7afe5d/_result.png",
    color: "#e8a33d",
    taste: { acidity: 62, sweetness: 78, body: 66, aroma: 70 },
  },
  {
    id: "cerrado",
    name: "喜拉多艳阳",
    en: "Brazil Cerrado",
    country: "巴西",
    region: "米纳斯吉拉斯 · 喜拉多",
    category: "美洲",
    process: "半日晒",
    roast: 4,
    notes: ["黑巧克力", "烤榛子", "红糖"],
    desc: "高原艳阳晒出的厚实甜感，半日晒带来糖浆般的触感。黑巧克力与烤榛子主导，红糖收尾，是奶咖爱好者和摩卡壶的安心之选。",
    price: 52,
    score: 84.5,
    altitude: "900 – 1,200 m",
    variety: "新世界 Mundo Novo",
    batch: "第 46 炉",
    stock: 41,
    image: "https://image.qwenlm.ai/generated-images/f4793e95-939f-49b5-b9c6-d522d124c641/_result.png",
    color: "#b4763a",
    taste: { acidity: 38, sweetness: 70, body: 82, aroma: 58 },
  },
  {
    id: "kenya-aa",
    name: "肯尼亚 AA TOP",
    en: "Kenya AA Top",
    country: "肯尼亚",
    region: "涅里产区 · 阿伯德尔山麓",
    category: "非洲",
    process: "双重水洗",
    roast: 2,
    notes: ["黑加仑", "西柚", "黑糖"],
    desc: "SL28 与 SL34 带来的标志性多汁酸质，双重水洗让风味透亮如宝石。黑加仑与西柚的明亮冲击之后，黑糖甜感缓缓托底，杯测桌上的常胜军。",
    price: 72,
    score: 89.0,
    altitude: "1,700 – 2,000 m",
    variety: "SL28 / SL34",
    badge: "新品",
    batch: "第 47 炉",
    stock: 18,
    image: "https://image.qwenlm.ai/generated-images/26ee5457-527f-4c7a-849c-7cce5a98e72a/_result.png",
    color: "#c25b4e",
    taste: { acidity: 86, sweetness: 68, body: 60, aroma: 80 },
  },
  {
    id: "lintong",
    name: "林东曼特宁",
    en: "Sumatra Lintong",
    country: "印度尼西亚",
    region: "苏门答腊 · 林东高原",
    category: "亚太",
    process: "湿刨法",
    roast: 4,
    notes: ["草本", "雪松", "黑巧克力"],
    desc: "多巴湖畔的湿刨法赋予它标志性的低酸与厚重口感。草本与雪松的沉稳气息层层展开，黑巧克力的苦甜扎实绵长，适合偏爱深沈风味的人。",
    price: 62,
    score: 85.5,
    altitude: "1,100 – 1,500 m",
    variety: "铁皮卡 Typica",
    batch: "第 46 炉",
    stock: 22,
    image: "https://image.qwenlm.ai/generated-images/30342dfd-c50f-4a97-b2df-63622fe71ec7/_result.png",
    color: "#7e8f6a",
    taste: { acidity: 34, sweetness: 62, body: 88, aroma: 66 },
  },
  {
    id: "midnight-ember",
    name: "午夜焰拼配",
    en: "Midnight Ember Blend",
    country: "多产区拼配",
    region: "巴西 60% · 埃塞 25% · 云南 15%",
    category: "拼配",
    process: "水洗 + 日晒",
    roast: 5,
    notes: ["可可", "烤焦糖", "烟熏"],
    desc: "为意式而生的深烘拼配，油脂丰厚、穿透力强。可可与烤焦糖的浓郁主体之下，一丝云南日晒的果酒香悄悄点亮尾段，做拿铁是它的舒适区。",
    price: 56,
    score: 85.0,
    altitude: "多海拔拼配",
    variety: "多豆种拼配",
    badge: "限量",
    batch: "第 47 炉",
    stock: 9,
    image: "https://image.qwenlm.ai/generated-images/b13b546a-afb4-4561-9aed-22f86191796a/_result.png",
    color: "#d96b2f",
    taste: { acidity: 26, sweetness: 66, body: 92, aroma: 72 },
  },
];

export const HERO_IMAGE =
  "https://image.qwenlm.ai/generated-images/33b8a1b1-d0ef-4079-aff1-e6cb3e8b6764/_result.png";
