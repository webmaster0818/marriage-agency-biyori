import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・年齢（5歳階級）別・男女別の未婚者数、男女別人口、死別・離別の人数：総務省統計局「令和２年国勢調査に関する不詳補完結果」
//   第２－３表「男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口及び平均年齢（15歳以上）－全国，都道府県，市区町村」
//   （e-Stat statInfId=000032144440、fileKind=0 で xlsx を取得）。全国・国籍総数の行を使用（外国人を含む）。
//   不詳補完値を使ったのは、当サイト /knowledge/tekireiki/ の未婚率（人口統計資料集 表6-24・不詳補完値）とそろえるため。この表から算出した未婚率は同ページの値と一致した。
//   未婚男性÷未婚女性×100（女性100人あたりの未婚男性の人数）、差、年齢をずらした比較、合算、未婚率、独身（未婚＋死別＋離別）の比はすべて当サイト算出
// ・IBJの会員の男女比（女性44.1%・男性55.9%、2026年9月時点）、男女別の年代の割合（2026年9月時点）：
//   IBJ「数字でIBJチェック！」。年代別の男女比は、男女比×年代の割合から当サイト算出（公表値は小数第1位で丸められているため目安）
// ・「いずれ結婚するつもり」と考える18〜34歳の未婚者（男性81.4%・女性84.3%、2021年6月）：国立社会保障・人口問題研究所「第16回出生動向基本調査」結果の概要ページ
// ・確認できなかったこと：婚活中の人全体の男女比（公的統計なし）、IBJ以外の結婚相談所・連盟の会員の男女比（本ページでは確認していない）、
//   IBJの年代別の男女別の会員数（割合のみの公表）、令和7年国勢調査の配偶関係別の結果（本ページでは確認・使用していない）、
//   結婚の意思がある未婚者を年齢別に数えた人数（出生動向基本調査は割合のみで、国勢調査とは年齢区分も時点も異なる）

const ES_T23 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032144440";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const JNFS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 令和2年国勢調査 不詳補完結果 第2-3表（全国・国籍総数）。m＝未婚男性、f＝未婚女性（人）、ratio＝未婚女性100人あたりの未婚男性（当サイト算出）、
// mr・fr＝未婚率（%、当サイト算出）
const byAge = [
  { age: "20〜24歳", m: 3095077, f: 2869517, ratio: "107.9", diff: 225560, mr: "95.7", fr: "93.0" },
  { age: "25〜29歳", m: 2505473, f: 2041557, ratio: "122.7", diff: 463916, mr: "76.4", fr: "65.8" },
  { age: "30〜34歳", m: 1776898, f: 1265092, ratio: "140.5", diff: 511806, mr: "51.8", fr: "38.5" },
  { age: "35〜39歳", m: 1463512, f: 965954, ratio: "151.5", diff: 497558, mr: "38.5", fr: "26.2" },
  { age: "40〜44歳", m: 1385680, f: 891023, ratio: "155.5", diff: 494657, mr: "32.2", fr: "21.3" },
  { age: "45〜49歳", m: 1491312, f: 933894, ratio: "159.7", diff: 557418, mr: "29.9", fr: "19.2" },
];

// 同表から合算（当サイト算出）
const combined = [
  { label: "20〜34歳", m: 7377448, f: 6176166, ratio: "119.5" },
  { label: "25〜39歳", m: 5745883, f: 4272603, ratio: "134.5" },
  { label: "35〜49歳", m: 4340504, f: 2790871, ratio: "155.5" },
  { label: "20〜49歳", m: 11717952, f: 8967037, ratio: "130.7" },
];

// 年齢をずらした比較（例示・当サイト算出）
const cross = [
  { pair: "男性25〜29歳 × 女性20〜24歳", m: 2505473, f: 2869517, ratio: "87.3" },
  { pair: "男性30〜34歳 × 女性25〜29歳", m: 1776898, f: 2041557, ratio: "87.0" },
  { pair: "男性35〜39歳 × 女性30〜34歳", m: 1463512, f: 1265092, ratio: "115.7" },
  { pair: "男性40〜44歳 × 女性35〜39歳", m: 1385680, f: 965954, ratio: "143.5" },
];

// 独身（未婚＋死別＋離別）の女性100人あたりの男性（当サイト算出）
const single = [
  { age: "30〜34歳", ratio: "132.3" },
  { age: "35〜39歳", ratio: "133.7" },
  { age: "40〜44歳", ratio: "128.6" },
  { age: "45〜49歳", ratio: "122.8" },
];

// IBJ「数字でIBJチェック！」2026年9月時点。男性55.9%・女性44.1%、年代の割合（%）。ratio＝男女比×年代の割合から当サイト算出
const ibj = [
  { age: "20代", m: "8.3", f: "16.5", ratio: "63.8" },
  { age: "30代前半", m: "21.0", f: "27.9", ratio: "95.4" },
  { age: "30代後半", m: "23.9", f: "25.7", ratio: "117.9" },
  { age: "40代前半", m: "17.9", f: "14.8", ratio: "153.3" },
  { age: "40代後半", m: "11.9", f: "6.5", ratio: "232.1" },
  { age: "50代以上", m: "17.0", f: "8.6", ratio: "250.6" },
];

export const metadata: Metadata = {
  title: "婚活は女性余り？30代前半の未婚者は女性100人に男性140人【国勢調査】",
  description:
    "令和2年国勢調査では、30〜34歳の未婚男性は177.7万人、未婚女性は126.5万人で、女性100人あたり男性140.5人でした（当サイト算出）。年齢別の未婚者の男女比、年の差でみた比較、IBJの会員の男女比を整理しています。",
  alternates: { canonical: "/knowledge/mikon-danjohi/" },
};

const faqs = [
  {
    q: "婚活は女性余りというのは本当ですか？",
    a: "統計上、同じ年齢どうしでみると、未婚者は女性より男性のほうが多くなっています。令和2年国勢調査から当サイトが算出したところ、未婚女性100人あたりの未婚男性は、25〜29歳で122.7人、30〜34歳で140.5人、35〜39歳で151.5人でした。ただし、国勢調査は結婚を希望していない方も含めた人数で、婚活をしている人の男女比そのものではありません。",
  },
  {
    q: "未婚の男性と女性の差は何人くらいですか？",
    a: "同調査では、25〜39歳の未婚男性は5,745,883人、未婚女性は4,272,603人で、男性が約147万人多い計算です（当サイト算出）。年齢別では、30〜34歳で約51万人、35〜39歳で約50万人、未婚男性のほうが多くなっています。",
  },
  {
    q: "年上の男性と年下の女性で比べると、男女比は変わりますか？",
    a: "変わります。例示として、男性30〜34歳の未婚者（1,776,898人）と女性25〜29歳の未婚者（2,041,557人）を比べると、女性100人あたり男性87.0人で、女性のほうが多くなります（当サイト算出）。男性35〜39歳と女性30〜34歳では115.7人です。どの年齢差で比べるかによって結論が変わるため、ご自身が希望するお相手の年齢で確認することをおすすめします。",
  },
  {
    q: "結婚相談所の会員は男性と女性のどちらが多いですか？",
    a: "IBJは「数字でIBJチェック！」で、会員の男女比を女性44.1%・男性55.9%と公表しています（2026年9月時点）。全体では男性のほうが多い一方、同ページの年代別の割合から当サイトが算出したところ、20代と30代前半は女性のほうが多く、30代後半以降は男性のほうが多い構成でした。IBJ以外の相談所の男女比は、各社に直接ご確認ください。",
  },
  {
    q: "結婚したい未婚者の割合は男女で違いますか？",
    a: "大きな差はありません。国立社会保障・人口問題研究所の第16回出生動向基本調査（2021年）では、「いずれ結婚するつもり」と答えた18〜34歳の未婚者は男性81.4%、女性84.3%でした。結婚の意思がある方に限っても、未婚者の男女比が大きく入れ替わるほどの差ではないとみられます。ただし、この割合と国勢調査は年齢区分・時点が異なるため、当サイトでは人数の推計はしていません。",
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
  headline: "婚活は女性余り？未婚者の男女比を年齢別に国勢調査で確認",
  description: "令和2年国勢調査にもとづき、年齢別の未婚者の男女比、年の差でみた比較、独身者の男女比、IBJの会員の男女比、結婚の意思がある未婚者の割合を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/mikon-danjohi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "未婚者の男女比（婚活は女性余り？）", item: "https://mu-su-bi-ba.com/knowledge/mikon-danjohi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeMikonDanjohi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "未婚者の男女比（婚活は女性余り？）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活は女性余り？未婚者の男女比を年齢別に国勢調査で確認しました
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月7日（統計値は同日に e-Stat の令和2年国勢調査の統計表と国立社会保障・人口問題研究所の公表資料で確認。結婚相談所の会員データは同日に IBJ の公式ページで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：同じ年齢どうしでは、未婚者は男性のほうが多くなっています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査では、<strong>30〜34歳の未婚男性は177.7万人、未婚女性は126.5万人</strong>で、未婚女性100人あたりの未婚男性は140.5人でした（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>この比は年齢が上がるほど大きく、<strong>25〜29歳で122.7人、40〜44歳で155.5人</strong>です。統計上、同年代どうしでは「女性が余っている」状況ではありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>一方、<strong>男性を5歳年上にして比べると</strong>、男性30〜34歳と女性25〜29歳では女性100人あたり男性87.0人となり、女性のほうが多くなります（例示・当サイト算出）。希望するお相手の年齢によって、男女比の見え方は変わります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所の例では、IBJの会員は<strong>男性55.9%・女性44.1%</strong>（2026年9月時点）です。ただし年代別にみると、20代と30代前半は女性のほうが多い構成でした（当サイト算出）。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          年齢別の未婚率や平均初婚年齢は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページで整理しています。本ページでは、同じ国勢調査の未婚者の<strong>人数</strong>を男女で比べ、「婚活は女性余り」「婚活は男性不足」といわれる状況が統計上どうなっているかを、当サイトが算出した値でご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別の未婚者数と男女比（2020年国勢調査）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            令和2年国勢調査（2020年10月1日現在）の、配偶関係が「未婚」（一度も結婚したことがない方）の人数です。年齢・配偶関係が不詳の方を統計局が按分した「不詳補完値」で、外国籍の方を含みます。男女比は、未婚女性100人に対して未婚男性が何人いるかを当サイトが算出したものです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚男性</th><th className={th}>未婚女性</th><th className={th}>未婚女性100人あたりの未婚男性</th><th className={th}>男性が多い人数</th><th className={th}>参考：未婚率（男性／女性）</th></tr>
              </thead>
              <tbody>
                {byAge.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.m)}人</td>
                    <td className={td}>{fmt(r.f)}人</td>
                    <td className={td}><strong>{r.ratio}人</strong></td>
                    <td className={td}>{fmt(r.diff)}人</td>
                    <td className={td}>{r.mr}%／{r.fr}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（合算）</th><th className={th}>未婚男性</th><th className={th}>未婚女性</th><th className={th}>未婚女性100人あたりの未婚男性</th></tr>
              </thead>
              <tbody>
                {combined.map((r) => (
                  <tr key={r.label} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.label}</td>
                    <td className={td}>{fmt(r.m)}人</td>
                    <td className={td}>{fmt(r.f)}人</td>
                    <td className={td}><strong>{r.ratio}人</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>20〜24歳では未婚女性100人あたり未婚男性107.9人と差は小さいものの、25〜29歳で122.7人、30〜34歳で140.5人、35〜39歳で151.5人と、年齢が上がるほど未婚男性の比率が高くなります。25〜39歳の合計では134.5人で、未婚男性が未婚女性より約147万人多い計算です（当サイト算出）。</p>
            <p>もともとの人口の男女比は、30〜34歳で男性3,431,250人・女性3,282,523人と、男性がわずかに多い程度です（女性100人あたり男性104.5人）。未婚者の男女比がこれより大きく開くのは、同じ年齢では女性のほうが未婚率が低い（30〜34歳で男性51.8%・女性38.5%）ためです。平均初婚年齢が夫31.1歳・妻29.8歳（2024年・厚生労働省）と、男性のほうが年上で結婚する傾向があることも、同年代の未婚者に男女差が生じる一因と考えられます。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省統計局「令和２年国勢調査に関する不詳補完結果」<a href={ES_T23} {...ext}>第２－３表「男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口及び平均年齢（15歳以上）－全国，都道府県，市区町村」</a>（全国・国籍総数、e-Stat、2026年12月7日確認）。人数は表の値で、男女比・差・合算・未婚率は当サイト算出です。平均初婚年齢は<Link href="/knowledge/tekireiki/" className="underline">結婚適齢期と平均初婚年齢</Link>のページに出典を記載しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年の差で比べた場合の男女比（例示）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            婚活では、同い年ではなく、男性が年上・女性が年下の組み合わせを希望される方も多くいます。そこで、同じ表から男性の年齢を5歳上にずらして比べた値を、例示として当サイトで算出しました。実際の希望年齢の分布を示すものではありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>組み合わせ（例示）</th><th className={th}>未婚男性</th><th className={th}>未婚女性</th><th className={th}>未婚女性100人あたりの未婚男性</th></tr>
              </thead>
              <tbody>
                {cross.map((r) => (
                  <tr key={r.pair} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.pair}</td>
                    <td className={td}>{fmt(r.m)}人</td>
                    <td className={td}>{fmt(r.f)}人</td>
                    <td className={td}><strong>{r.ratio}人</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>20代の女性が5歳年上の男性を探す場合（男性25〜29歳×女性20〜24歳、男性30〜34歳×女性25〜29歳）は、女性100人あたり男性が87人前後となり、女性のほうが多くなります。一方、30代の女性が5歳年上の男性を探す場合（男性35〜39歳×女性30〜34歳）は115.7人、30代後半の女性では143.5人と、男性のほうが多くなります（いずれも当サイト算出）。</p>
            <p>「婚活は女性余り」と感じられる場面は、20代後半の女性が30代前半の男性を希望するなど、特定の年齢の組み合わせに当てはまることがあります。同年代や年の差の小さいお相手まで範囲を広げると、統計上の男女比は大きく変わります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：同上 第２－３表（2026年12月7日確認）。組み合わせと比は当サイトが例示として算出したもので、実際の婚活での希望年齢の組み合わせを示すものではありません。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">離別・死別の方を含めた独身者の男女比</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            結婚相談所には再婚を希望する方も入会しています。同じ表の未婚・死別・離別を合わせた「現在配偶者がいない方」で男女比を算出すると、次のとおりです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>独身（未婚・死別・離別）の女性100人あたりの男性</th></tr></thead>
              <tbody>
                {single.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.ratio}人</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            離別・死別の方を含めても男性のほうが多いことに変わりはありませんが、40代では離別の女性が多いため、未婚者だけの比（40〜44歳155.5人・45〜49歳159.7人）より差が小さくなります（当サイト算出）。再婚については<Link href="/knowledge/saikon/" className="text-[#A08447] underline">再婚の婚活</Link>のページもご覧ください。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：同上 第２－３表（2026年12月7日確認）。比は「未婚＋死別＋離別」の人数から当サイト算出です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の会員の男女比（IBJの公表データ）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            国勢調査の未婚者には、結婚を希望していない方や婚活をしていない方も含まれます。実際に婚活をしている方の男女比の例として、IBJが「数字でIBJチェック！」で公表している会員データ（2026年9月時点）をご紹介します。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年代</th><th className={th}>男性会員に占める割合</th><th className={th}>女性会員に占める割合</th><th className={th}>女性100人あたりの男性（当サイト算出）</th></tr></thead>
              <tbody>
                {ibj.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{r.age}</td><td className={td}>{r.m}%</td><td className={td}>{r.f}%</td><td className={td}><strong>約{r.ratio}人</strong></td></tr>
                ))}
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>全体</td><td className={td}>男性 55.9%</td><td className={td}>女性 44.1%</td><td className={td}><strong>約126.8人</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>IBJの会員全体では男性が55.9%で、女性100人あたり男性約127人です。年代別の割合から算出すると、20代は約64人、30代前半は約95人と女性のほうが多く、30代後半は約118人、40代前半は約153人、40代後半は約232人と、年代が上がるほど男性の比率が高くなっています（当サイト算出）。</p>
            <p>国勢調査の同年代の未婚者（20代114.0人・30〜34歳140.5人）と比べると、IBJでは20代・30代前半の女性の比率が高く、40代以降は男性の比率が高い傾向です。結婚相談所を利用する年齢が男女で異なることがうかがえます。ただし、これは一つの結婚相談所連盟の会員構成であり、他の相談所やマッチングアプリには当てはまらない場合があります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>男女比・男女別年齢比（いずれも2026年9月時点、2026年12月7日確認）。年代別の「女性100人あたりの男性」は、男女比×年代の割合から当サイトが算出した目安です。公表値は小数第1位で丸められているため、実際の人数比とは誤差があります。国勢調査の20代の値は、同表の20〜24歳と25〜29歳を合算して当サイト算出（未婚男性5,600,550人・未婚女性4,911,074人）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚の意思がある未婚者の割合（出生動向基本調査）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            国立社会保障・人口問題研究所の第16回出生動向基本調査（2021年6月実施）によると、「いずれ結婚するつもり」と考える18〜34歳の未婚者は<strong>男性81.4%、女性84.3%</strong>でした（前回は男性85.7%、女性89.3%）。
          </p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            男女の差は3ポイントほどで、結婚の意思がある方に限っても、18〜34歳の未婚者の男女比が大きく入れ替わるほどの差ではないとみられます。ただし、この調査は国勢調査と年齢区分・時点が異なり、年齢別の割合を当てはめて人数を推計することは本ページでは行っていません。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS_URL} {...ext}>国立社会保障・人口問題研究所「第16回出生動向基本調査（結婚と出産に関する全国調査）」結果の概要</a>（2026年12月7日確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">統計を婚活に生かす際の注意点</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p><strong>国勢調査の男女比は「婚活市場」の男女比ではありません</strong>：国勢調査の未婚者には、結婚を希望していない方、婚活をしていない方、すでに交際相手がいる方も含まれます。統計上は未婚男性のほうが多くても、婚活の場に参加している男女の比率は、サービスや地域、年代によって異なります。</p>
            <p><strong>希望するお相手の年齢で見え方が変わります</strong>：同年代どうしでは未婚男性のほうが多い一方、男性が5歳年上の組み合わせでは、20代の女性にとって未婚男性のほうが少なくなります（当サイト算出）。お相手の年齢の希望を少し広げるだけで、統計上の人数は大きく変わります。</p>
            <p><strong>相談所ごとの会員構成を確認することをおすすめします</strong>：IBJのように会員の男女比や年代構成を公表している相談所・連盟もあります。ご自身の年代の異性会員がどのくらいいるかは、無料相談で確認できる場合があります。選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>、40代の方は<Link href="/knowledge/40s/" className="text-[#A08447] underline">40代の婚活</Link>のページもご覧ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかったこと</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
            <li>婚活をしている人全体の男女比を示す公的統計は見当たりませんでした。</li>
            <li>IBJ以外の結婚相談所・連盟の会員の男女比は、本ページでは確認していません。</li>
            <li>IBJの年代別の男女別会員数は公表されておらず、本ページの年代別の比は公表割合から算出した目安です。</li>
            <li>令和7年（2025年）国勢調査の配偶関係別の結果は、本ページでは確認・使用していません。2020年の値を使用しています。</li>
            <li>結婚の意思がある未婚者の人数を年齢別・男女別に示した統計は見当たりませんでした。</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/toshinosa/" className={pill}>年の差婚と夫婦の年齢差</Link>
            <Link href="/knowledge/income-male-600/" className={pill}>年収600万円の男性と婚活</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/50s/" className={pill}>50代の婚活の現状</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/mens/" className={pill}>男性の結婚相談所比較</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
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
