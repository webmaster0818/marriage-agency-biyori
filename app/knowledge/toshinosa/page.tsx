import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-07 確認）。統計はいずれも厚生労働省「人口動態統計（確定数）」2025年版で、e-Stat から CSV を取得して転記した。
// ・夫妻の平均婚姻年齢と夫妻の年齢差（全婚姻・初婚、1970〜2025年）：上巻 婚姻 第9.11表「全婚姻－初婚別にみた年次別夫妻の平均婚姻年齢及び夫妻の年齢差」（各年に同居し届け出たもの）。
//   「初婚」の年齢差は、初婚の夫の平均婚姻年齢と初婚の妻の平均婚姻年齢の差（公表値）で、初婚どうしの夫婦に限った平均ではない
// ・初婚夫妻の年齢差別の婚姻件数・百分率（1970〜2025年）：上巻 婚姻 第9.14表「初婚夫妻の年齢差別にみた年次別婚姻件数及び百分率（各届出年に結婚生活に入り届け出たもの）」。
//   区分は 妻年上（4歳以上・3歳・2歳・1歳）／夫妻同年齢／夫年上（1〜6歳・7歳以上）
// ・7歳差以上の内訳（7〜10歳差・11歳以上）、「夫が○歳以上年上」の累積割合、全婚姻（再婚を含む）の年齢差の分布：中巻 婚姻 第5表
//   「婚姻件数（当該年に結婚生活に入り届け出たもの），夫妻の初婚－再婚の組合せ・妻の結婚生活に入ったときの年齢（各歳）・夫の結婚生活に入ったときの年齢（各歳）別」から当サイト算出。
//   年齢差＝夫の年齢（各歳）－妻の年齢（各歳）。年齢不詳1組を除く（初婚どうし228,216組・全婚姻307,524組）。80歳以上は80歳として計算。
//   検算：同じ方法で算出した初婚どうしの「夫7歳以上年上」19,040組は第9.14表の公表値19,040組と一致。妻年上・同年齢・妻4歳以上は公表値と1組の差（80歳以上の扱いによるものとみられる）
// ・夫妻の組合せ別（再婚を含む）の妻が年上の割合・夫が10歳以上年上の割合：当サイト /knowledge/saikon-age/ に掲載済み（同じ中巻 第5表から算出）。本ページでは繰り返さず、リンクで案内する
// ・結婚相談所の成婚者の年齢差：当サイト /knowledge/40s/（IBJ「成婚白書」2023年度版を引用）へのリンクで案内し、本ページでは数値を転記しない
// ・確認できなかったこと：「年の差婚」の法令上・統計上の定義（存在しない）、年齢差別の離婚率や結婚満足度の公的統計、
//   月齢まで考慮した年齢差（統計は各歳の年齢による差で、学年差とは一致しない）、結婚相談所の成婚者全体の年齢差の分布

const ES = "https://www.e-stat.go.jp/stat-search/files?stat_infid=";
const T_9_11 = `${ES}000040503704`;
const T_9_14 = `${ES}000040503709`;
const T_C5 = `${ES}000040503722`;

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 夫妻の平均婚姻年齢と年齢差の推移（上巻 第9.11表）。fh・fw は初婚の夫・妻、ah・aw は全婚姻の夫・妻、gapF・gapA は表の「差」欄
const gapTrend = [
  { year: "1970年", ah: 27.6, aw: 24.6, gapA: 3.0, fh: 26.9, fw: 24.2, gapF: 2.7 },
  { year: "1985年", ah: 29.3, aw: 26.4, gapA: 2.9, fh: 28.2, fw: 25.5, gapF: 2.7 },
  { year: "1995年", ah: 29.8, aw: 27.3, gapA: 2.5, fh: 28.5, fw: 26.3, gapF: 2.2 },
  { year: "2005年", ah: 31.7, aw: 29.4, gapA: 2.3, fh: 29.8, fw: 28.0, gapF: 1.8 },
  { year: "2015年", ah: 33.3, aw: 31.1, gapA: 2.2, fh: 31.1, fw: 29.4, gapF: 1.7 },
  { year: "2020年", ah: 33.4, aw: 31.3, gapA: 2.1, fh: 31.0, fw: 29.4, gapF: 1.5 },
  { year: "2024年", ah: 33.8, aw: 31.9, gapA: 1.9, fh: 31.1, fw: 29.8, gapF: 1.4 },
  { year: "2025年", ah: 33.8, aw: 31.9, gapA: 1.9, fh: 31.0, fw: 29.7, gapF: 1.3 },
];

// 初婚夫妻の年齢差別 百分率（上巻 第9.14表・2025年）。件数・百分率とも公表値
const dist2025 = [
  { label: "妻が4歳以上年上", n: 13484, pct: "5.9" },
  { label: "妻が3歳年上", n: 7485, pct: "3.3" },
  { label: "妻が2歳年上", n: 12574, pct: "5.5" },
  { label: "妻が1歳年上", n: 25922, pct: "11.4" },
  { label: "同い年（夫妻同年齢）", n: 52265, pct: "22.9" },
  { label: "夫が1歳年上", n: 33500, pct: "14.7" },
  { label: "夫が2歳年上", n: 21787, pct: "9.5" },
  { label: "夫が3歳年上", n: 15940, pct: "7.0" },
  { label: "夫が4歳年上", n: 11516, pct: "5.0" },
  { label: "夫が5歳年上", n: 8395, pct: "3.7" },
  { label: "夫が6歳年上", n: 6308, pct: "2.8" },
  { label: "夫が7歳以上年上", n: 19040, pct: "8.3" },
];

// 「夫が○歳以上年上」の累積割合（中巻 第5表の各歳別件数から当サイト算出・2025年）。ff＝初婚どうし、all＝全婚姻（再婚を含む）
const cumulative = [
  { gap: 3, ffN: 61199, ff: "26.8", allN: 99216, all: "32.3" },
  { gap: 5, ffN: 33743, ff: "14.8", allN: 62730, all: "20.4" },
  { gap: 7, ffN: 19040, ff: "8.3", allN: 40824, all: "13.3" },
  { gap: 8, ffN: 14490, ff: "6.3", allN: 33346, all: "10.8" },
  { gap: 9, ffN: 11101, ff: "4.9", allN: 27375, all: "8.9" },
  { gap: 10, ffN: 8538, ff: "3.7", allN: 22527, all: "7.3" },
  { gap: 12, ffN: 5175, ff: "2.3", allN: 15395, all: "5.0" },
  { gap: 15, ffN: 2471, ff: "1.1", allN: 8972, all: "2.9" },
  { gap: 20, ffN: 742, ff: "0.3", allN: 3621, all: "1.2" },
];

// 初婚夫妻の年齢差別 百分率の推移（上巻 第9.14表）
const distTrend = [
  { year: "1970年", hOlder: "79.5", same: "10.1", wOlder: "10.3", h7: "11.3", w4: "1.8" },
  { year: "1985年", hOlder: "73.7", same: "14.3", wOlder: "12.1", h7: "12.6", w4: "2.0" },
  { year: "1995年", hOlder: "64.6", same: "17.6", wOlder: "17.7", h7: "10.9", w4: "3.5" },
  { year: "2005年", hOlder: "57.5", same: "19.1", wOlder: "23.4", h7: "10.1", w4: "5.7" },
  { year: "2015年", hOlder: "55.0", same: "21.0", wOlder: "24.0", h7: "11.4", w4: "6.5" },
  { year: "2024年", hOlder: "51.7", same: "22.8", wOlder: "25.5", h7: "8.7", w4: "5.9" },
  { year: "2025年", hOlder: "51.0", same: "22.9", wOlder: "26.1", h7: "8.3", w4: "5.9" },
];

export const metadata: Metadata = {
  title: "年の差婚は何歳から？夫が10歳以上年上は3.7%｜夫婦の年齢差の平均と分布【2025年人口動態統計】",
  description:
    "「年の差婚」に法律上の定義はありません。2025年の人口動態統計では、初婚どうしの夫婦で夫が7歳以上年上は8.3%、10歳以上年上は3.7%（当サイト算出）でした。平均の年齢差や同い年・妻が年上の割合の推移も整理しています。",
  alternates: { canonical: "/knowledge/toshinosa/" },
};

const faqs = [
  {
    q: "年の差婚は何歳差からを指しますか？",
    a: "法律や公的統計に「年の差婚」の定義はなく、何歳差からを年の差婚と呼ぶかは人によって異なります。目安として、厚生労働省の人口動態統計（2025年・確定数）で初婚どうしの夫婦をみると、夫が5歳以上年上は14.8%、7歳以上年上は8.3%、10歳以上年上は3.7%でした（7歳以上は公表値、5歳以上・10歳以上は当サイト算出）。",
  },
  {
    q: "夫婦の年齢差の平均は何歳ですか？",
    a: "2025年の人口動態統計では、全婚姻の平均婚姻年齢は夫33.8歳・妻31.9歳で、その差は1.9歳でした。初婚の平均婚姻年齢は夫31.0歳・妻29.7歳で、差は1.3歳です。いずれも夫と妻それぞれの平均年齢の差で、1970年（全婚姻3.0歳・初婚2.7歳）から縮小が続いています（上巻 第9.11表）。",
  },
  {
    q: "10歳差の夫婦はどのくらいいますか？",
    a: "2025年に結婚生活に入り届け出た初婚どうしの夫婦のうち、夫がちょうど10歳年上の夫婦は1,884組（0.8%）、夫が10歳以上年上の夫婦は8,538組（3.7%）でした。再婚を含む全婚姻では、夫が10歳以上年上は7.3%、妻が10歳以上年上は1.2%です（いずれも中巻 第5表の各歳別件数から当サイト算出）。",
  },
  {
    q: "妻が年上の夫婦はどのくらいいますか？",
    a: "2025年の初婚どうしの夫婦では、妻が年上の夫婦が26.1%で、1970年の10.3%から上昇しています。内訳は妻が1歳年上11.4%、2歳年上5.5%、3歳年上3.3%、4歳以上年上5.9%でした（上巻 第9.14表）。同い年の夫婦は22.9%です。",
  },
  {
    q: "再婚の場合は年齢差が大きくなりますか？",
    a: "再婚を含む全婚姻では、夫が10歳以上年上の夫婦は7.3%で、初婚どうしの3.7%より高くなっています（当サイト算出）。夫妻の初婚・再婚の組合せ別の年齢差は、当サイトの「再婚の平均年齢」のページで整理しています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "年の差婚は何歳から？夫婦の年齢差の平均と、何歳差の夫婦がどのくらいいるか【2025年人口動態統計】",
  description: "厚生労働省の人口動態統計（2025年確定数）にもとづき、夫婦の平均の年齢差の推移、初婚どうしの夫婦の年齢差別の割合、夫が○歳以上年上の夫婦の割合（当サイト算出）を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/toshinosa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "年の差婚と夫婦の年齢差", item: "https://mu-su-bi-ba.com/knowledge/toshinosa/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeToshinosa() {
  const latest = gapTrend[gapTrend.length - 1];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "年の差婚と夫婦の年齢差" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          年の差婚は何歳から？夫婦の年齢差の平均と、何歳差の夫婦がどのくらいいるか【2025年人口動態統計】
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月7日（統計値は同日に e-Stat の人口動態統計（確定数）の統計表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：定義はありませんが、夫が10歳以上年上の夫婦は初婚どうしの3.7%です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>「年の差婚」に<strong>法律上・統計上の定義はありません</strong>。何歳差からを年の差婚と呼ぶかは人によって異なるため、本ページでは何歳差の夫婦がどのくらいいるかを統計でお示しします。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に結婚した初婚どうしの夫婦のうち、<strong>夫が5歳以上年上は14.8%（約7組に1組）、7歳以上年上は8.3%（約12組に1組）、10歳以上年上は3.7%（約27組に1組）</strong>でした（7歳以上は公表値、ほかは当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>夫婦の平均の年齢差は、<strong>全婚姻で1.9歳、初婚で1.3歳</strong>です（2025年）。1970年の3.0歳・2.7歳から縮小が続いています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>初婚どうしの夫婦では、<strong>夫が年上51.0%・同い年22.9%・妻が年上26.1%</strong>です。1970年には夫が年上の夫婦が79.5%を占めていました。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページの数値は、厚生労働省の人口動態統計（確定数）の統計表から転記したもの、または同統計の各歳別の件数から当サイトが算出したものです。年齢は、結婚式を挙げたときと同居を始めたときのうち早いほうの年齢（満年齢）で、年齢差はその年齢どうしの差です。生まれ月によっては、学年の差とは1歳ずれることがあります。再婚する方の年齢については<Link href="/knowledge/saikon-age/" className="text-[#A08447] underline">再婚の平均年齢</Link>、平均初婚年齢と年齢別の初婚率は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページで整理しています。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">「夫が○歳以上年上」の夫婦の割合（2025年）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2025年に結婚生活に入り、その年のうちに婚姻届を提出した夫婦について、夫が何歳以上年上かの割合を当サイトが算出しました。「初婚どうし」は夫妻とも初婚の夫婦、「全婚姻」は再婚を含むすべての夫婦です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>夫婦の年齢差</th><th className={th}>初婚どうし（組数）</th><th className={th}>初婚どうし（割合）</th><th className={th}>全婚姻（組数）</th><th className={th}>全婚姻（割合）</th></tr>
              </thead>
              <tbody>
                {cumulative.map((r) => (
                  <tr key={r.gap} className={`border-t border-[#E5DCCF]${r.gap === 10 ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td} font-medium`}>夫が{r.gap}歳以上年上</td>
                    <td className={td}>{fmt(r.ffN)}組</td><td className={`${td} font-medium`}>{r.ff}%</td>
                    <td className={td}>{fmt(r.allN)}組</td><td className={`${td} font-medium`}>{r.all}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>初婚どうしの夫婦では、夫が7歳以上年上の夫婦は8.3%、10歳以上年上は3.7%、15歳以上年上は1.1%でした。再婚を含む全婚姻では、それぞれ13.3%・7.3%・2.9%と、初婚どうしより高くなります。</p>
            <p>妻が年上の側では、初婚どうしの夫婦で妻が5歳以上年上は3.9%、10歳以上年上は0.6%でした。全婚姻ではそれぞれ5.3%・1.2%です。夫と妻のどちらが年上かを問わず年齢差が10歳以上の夫婦は、初婚どうしで4.3%、全婚姻で8.5%でした（いずれも当サイト算出）。</p>
            <p>なお、夫がちょうど7歳年上の初婚どうしの夫婦は2.0%、8歳年上は1.5%、9歳年上は1.1%、10歳年上は0.8%で、年齢差が1歳広がるごとに割合は小さくなります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_C5} {...ext}>中巻 婚姻 第5表「婚姻件数（当該年に結婚生活に入り届け出たもの），夫妻の初婚－再婚の組合せ・妻の結婚生活に入ったときの年齢（各歳）・夫の結婚生活に入ったときの年齢（各歳）別」</a>（2025年版、e-Stat、2026年12月7日確認）。
            夫と妻の各歳の年齢の差から当サイトが集計・算出しました。年齢不詳の1組を除く初婚どうし22万8,216組・全婚姻30万7,524組が対象です。80歳以上は80歳として計算しているため、高齢の夫婦の年齢差はわずかに小さく集計されている可能性があります。「夫が7歳以上年上」の初婚どうしの組数（1万9,040組）は、上巻 第9.14表の公表値と一致することを確認しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">初婚どうしの夫婦の年齢差別の割合（2025年・公表値）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            厚生労働省が公表している、初婚どうしの夫婦の年齢差別の件数と割合です。公表表では、夫が年上の場合は7歳以上、妻が年上の場合は4歳以上がまとめて集計されています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>夫婦の年齢差</th><th className={th}>婚姻件数</th><th className={th}>割合</th></tr>
              </thead>
              <tbody>
                {dist2025.map((r) => (
                  <tr key={r.label} className={`border-t border-[#E5DCCF]${r.label.startsWith("同い年") ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={td}>{r.label}</td><td className={td}>{fmt(r.n)}組</td><td className={`${td} font-medium`}>{r.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>もっとも多いのは<strong>同い年の夫婦（22.9%）</strong>で、次いで夫が1歳年上（14.7%）、妻が1歳年上（11.4%）です。夫婦の年齢差が前後1歳以内の夫婦は、合わせて49.0%とほぼ半数を占めます（当サイト算出）。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_9_14} {...ext}>上巻 婚姻 第9.14表「初婚夫妻の年齢差別にみた年次別婚姻件数及び百分率（各届出年に結婚生活に入り届け出たもの）」</a>（2025年版、e-Stat、2026年12月7日確認）。総数は22万8,217組（不詳を含む）です。「前後1歳以内」の合計は当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">夫婦の平均の年齢差の推移</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            夫と妻それぞれの平均婚姻年齢と、その差の推移です。「初婚」は初婚の夫の平均と初婚の妻の平均を比べた値で、初婚どうしの夫婦に限った平均ではありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>全婚姻（夫／妻）</th><th className={th}>全婚姻の差</th><th className={th}>初婚（夫／妻）</th><th className={th}>初婚の差</th></tr>
              </thead>
              <tbody>
                {gapTrend.map((r) => (
                  <tr key={r.year} className={`border-t border-[#E5DCCF]${r === latest ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r === latest ? " font-medium" : ""}`}>{r.year}</td>
                    <td className={td}>{r.ah.toFixed(1)}歳／{r.aw.toFixed(1)}歳</td><td className={`${td} font-medium`}>{r.gapA.toFixed(1)}歳</td>
                    <td className={td}>{r.fh.toFixed(1)}歳／{r.fw.toFixed(1)}歳</td><td className={`${td} font-medium`}>{r.gapF.toFixed(1)}歳</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>夫婦の平均の年齢差は、1970年の全婚姻3.0歳・初婚2.7歳から、2025年には全婚姻1.9歳・初婚1.3歳に縮まりました。この間、平均婚姻年齢は夫婦とも上がっていますが、妻の平均年齢の上昇幅が夫より大きいため、差が小さくなっています。</p>
            <p>全婚姻の差が初婚の差より大きいのは、再婚の夫婦では夫婦の年齢差が開きやすいことを反映していると考えられます。初婚・再婚の組合せ別の年齢は<Link href="/knowledge/saikon-age/" className="text-[#A08447] underline">再婚の平均年齢</Link>のページをご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_9_11} {...ext}>上巻 婚姻 第9.11表「全婚姻－初婚別にみた年次別夫妻の平均婚姻年齢及び夫妻の年齢差」</a>（2025年版、e-Stat、2026年12月7日確認）。各年に同居し届け出たものについての集計です。年齢差は表の「差」欄の公表値で、表示している夫・妻の平均年齢の引き算とは小数点以下で一致しない場合があります。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">夫が年上・同い年・妻が年上の割合の推移</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>夫が年上</th><th className={th}>同い年</th><th className={th}>妻が年上</th><th className={th}>うち夫が7歳以上年上</th><th className={th}>うち妻が4歳以上年上</th></tr>
              </thead>
              <tbody>
                {distTrend.map((r) => (
                  <tr key={r.year} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.year}</td><td className={td}>{r.hOlder}%</td><td className={td}>{r.same}%</td><td className={td}>{r.wOlder}%</td><td className={td}>{r.h7}%</td><td className={td}>{r.w4}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>初婚どうしの夫婦で夫が年上の割合は、1970年の79.5%から2025年には51.0%に下がりました。一方で、同い年の夫婦は10.1%から22.9%に、妻が年上の夫婦は10.3%から26.1%に上がっています。</p>
            <p>夫が7歳以上年上の夫婦の割合は、2015年は11.4%、2019年は11.2%でしたが、2020年以降は毎年下がり、2025年は8.3%でした（2020年10.6%、2021年10.1%、2022年9.7%、2023年9.3%、2024年8.7%）。統計からは割合の変化は分かりますが、その理由までは判断できません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_9_14} {...ext}>上巻 婚姻 第9.14表「初婚夫妻の年齢差別にみた年次別婚姻件数及び百分率（各届出年に結婚生活に入り届け出たもの）」</a>（2025年版、e-Stat、2026年12月7日確認）。同表は2017年以前の数値を再集計しており、過去の報告書の数値とは一致しない箇所があると注記されています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で年齢差のあるお相手を探す場合</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>本ページの統計は、その年に結婚した夫婦全体の分布です。結婚相談所で成婚した方の年齢差の分布を示すものではありません。</p>
            <p>結婚相談所の成婚者の年齢差については、IBJが「成婚白書」で男女別・年代別の傾向を公表しており、当サイトでは<Link href="/knowledge/40s/" className="text-[#A08447] underline">40代の婚活</Link>のページでその内容をご紹介しています。年代ごとの状況は<Link href="/knowledge/20s/" className="text-[#A08447] underline">20代女性の婚活</Link>・<Link href="/knowledge/50s/" className="text-[#A08447] underline">50代の婚活</Link>、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>のページもご覧ください。年齢差のあるお相手の紹介を希望できるかどうかは相談所や連盟によって異なりますので、無料相談の際にご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトで確認できなかったこと</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
            <li>「年の差婚」を何歳差からとするかの法令上・統計上の定義（2026年12月7日時点で確認できず、定義は存在しないものとして扱っています）。</li>
            <li>夫婦の年齢差別の離婚率や結婚生活の満足度を示す公的統計（人口動態統計の婚姻の表には含まれていません）。</li>
            <li>生まれ月を考慮した年齢差（統計は満年齢の各歳どうしの差で集計されています）。</li>
            <li>結婚相談所で成婚した方全体の年齢差の分布（相談所・連盟による網羅的な公表は確認できませんでした）。</li>
            <li>夫が7歳以上年上の夫婦の割合が2020年以降に下がっている理由（統計からは判断できません）。</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/50s/" className={pill}>50代の婚活</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="border border-[#E5DCCF] rounded-xl">
                <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-[#2C2C2C]">{f.q}</summary>
                <p className="px-5 pb-5 text-sm text-[#2C2C2C]/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}
