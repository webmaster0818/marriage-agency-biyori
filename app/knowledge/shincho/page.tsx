import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-12 確認）。
// ・年代別の平均身長・標準偏差・人数：厚生労働省「令和6年 国民健康・栄養調査」第2部 身体状況調査の結果
//   第14表「身長・体重の平均値及び標準偏差 - 年齢階級、身長・体重別、人数、平均値、標準偏差 - 全国補正値、男性・女性、１歳以上〔体重は妊婦除外〕」
//   （e-Stat statInfId=000040502147、公開日 2026-09-11。fileKind=0 で xlsx を取得、fileKind=4 は HTML が返った）。
//   使用した行：（再掲）20-29歳、30-39歳、40-49歳、20歳以上。平均値・標準偏差は全国補正値（同表 注1）。
// ・身長の階級別の分布：国民健康・栄養調査の e-Stat 掲載表（令和6年および過去年）を「国民健康・栄養調査 身長」で検索し、
//   成人の身長を階級別に集計した表は見つからなかった（BMI の分布表のみ）。そのため本ページの「○cm以上の割合」は、
//   第14表の平均値と標準偏差から、身長が正規分布に従うと仮定して当サイトが推計した目安（整数%に四捨五入）。実測の分布ではない。
// ・IBJの男性の身長別成婚率・身長×年収の成婚率・成婚カップルの身長差の分布・成婚者/退会者の身長の中央値：
//   IBJ結婚みらい研究所「男性の身長『170cmの壁』は本当か?…」（2026-06-04 公開）本文と図表3点（2cm刻みの成婚率、身長×年収、身長差の分布）。
//   対象：成婚男性と退会した男性 計27,672名、成婚カップル9,427組。成婚率＝成婚者数÷（成婚者数＋退会者数）。外成婚を含む。
//   身長階層の両端は 160cm以下＝156-160cm の集約、174cm以上＝174cm以降の集約（同記事のデータ概要）。
// ・IBJ成婚者全体の平均身長（男性171.1cm・女性158.2cm）：IBJ結婚みらい研究所「結婚相談所における『真の超モテ層』を解剖…」（2026-10-01 公開）
//   図表「真の超モテ層と全体の属性比較」の「全体」列。対象は成婚退会者19,112名。
// ・身長・体重が会員の登録値であること：IBJ結婚みらい研究所「『痩せ＝モテる』は本当か。…」データ概要（BMI算出方法の注記）
// ・IBJの会員検索の主な検索条件に「身長」があること、入会時の身元確認書類の提出が必須であること：IBJ公式「会員検索システム」
// ・IBJ「数字でIBJチェック！」（2026年9月時点の会員データ）には身長の項目はない（2026-12-12 確認）。
// ・確認できなかったこと：お見合い申込みや検索で身長を条件に指定している会員の割合（IBJは公表していない）、
//   登録された身長を書類等で確認しているかどうか（公式に記載なし）、IBJの身長×年収クロス集計の各区分の人数、女性の身長別の成婚率。

const ES_T14 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040502147";
const IBJ_HEIGHT = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/706/";
const IBJ_MOTE = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1178/";
const IBJ_WEIGHT = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/738/";
const IBJ_SEARCH = "https://www.ibjapan.com/reason/method/system/";
const IBJ_DATA = "https://www.ibjapan.com/ibj/data/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 令和6年 国民健康・栄養調査 第14表（全国補正値）
const heights = [
  { age: "20〜29歳", mn: 360, mm: "171.4", ms: "5.5", fn: 468, fm: "158.0", fs: "5.0" },
  { age: "30〜39歳", mn: 533, mm: "171.6", ms: "4.8", fn: 601, fm: "158.0", fs: "4.4" },
  { age: "40〜49歳", mn: 829, mm: "171.6", ms: "4.4", fn: 953, fm: "158.2", fs: "4.1" },
  { age: "（参考）20歳以上", mn: 6041, mm: "168.4", ms: "5.2", fn: 7171, fm: "154.9", fs: "5.1" },
];

// 上表の平均値・標準偏差から正規分布を仮定して当サイトが推計した割合（%）
const maleShare = [
  { age: "20〜29歳", v: ["88", "60", "26", "6"] },
  { age: "30〜39歳", v: ["92", "63", "24", "4"] },
  { age: "40〜49歳", v: ["93", "64", "22", "3"] },
];
const femaleShare = [
  { age: "20〜29歳", v: ["73", "35", "8"] },
  { age: "30〜39歳", v: ["75", "33", "6"] },
  { age: "40〜49歳", v: ["78", "33", "5"] },
];

// IBJ結婚みらい研究所：男性の身長（2cm刻み）と成婚率
const ibjRate = [
  { h: "160cm以下", r: "27.6" },
  { h: "162cm", r: "32.3" },
  { h: "164cm", r: "33.1" },
  { h: "166cm", r: "33.2" },
  { h: "168cm", r: "34.5" },
  { h: "170cm", r: "34.3" },
  { h: "172cm", r: "37.4" },
  { h: "174cm以上", r: "36.4" },
];

// 同：身長×年収の成婚率（%）
const ibjCross = [
  { inc: "年収450万円以下", v: ["10.7", "21.4", "23.6"] },
  { inc: "年収550万〜750万円", v: ["33.1", "38.9", "41.3"] },
  { inc: "年収850万円以上", v: ["41.8", "44.9", "43.9"] },
];

export const metadata: Metadata = {
  title: "身長と婚活｜30代の平均身長は男性171.6cm・女性158.0cm、IBJ成婚者の平均と身長差の分布【統計】",
  description:
    "厚生労働省の令和6年国民健康・栄養調査では、30〜39歳の平均身長は男性171.6cm・女性158.0cmです。IBJが公表した成婚者の平均身長、男性の身長別の成婚率、成婚カップルの身長差の分布と、検索条件の仕組みを整理しています。",
  alternates: { canonical: "/knowledge/shincho/" },
};

const faqs = [
  {
    q: "20代・30代・40代の平均身長はどのくらいですか？",
    a: "厚生労働省の令和6年国民健康・栄養調査（身体状況調査で計測した値の全国補正値）では、平均身長は20〜29歳で男性171.4cm・女性158.0cm、30〜39歳で男性171.6cm・女性158.0cm、40〜49歳で男性171.6cm・女性158.2cmです。20代から40代までの平均値の差は、男女とも1cm未満です。",
  },
  {
    q: "身長170cm以上の男性はどのくらいいますか？",
    a: "国民健康・栄養調査では身長の階級別の分布は公表されていないため、当サイトでは平均値と標準偏差から、身長が正規分布に従うと仮定して推計しました。その結果、170cm以上の男性は20代で約60%、30代で約63%、40代で約64%、175cm以上は30代で約24%という目安になりました。実測の分布ではなく、標本数も20代男性で360人と多くないため、おおよその目安としてご覧ください。",
  },
  {
    q: "結婚相談所では身長が低いと成婚しにくいのですか？",
    a: "IBJ結婚みらい研究所の公表データ（成婚男性と退会した男性 計27,672名）では、男性の成婚率は160cm以下で27.6%、162cmで32.3%、170cmで34.3%、172cmで37.4%、174cm以上で36.4%でした。ただし、年収850万円以上の層では160cm以下が41.8%、162〜170cmが44.9%、172cm以上が43.9%と、身長による差は小さくなっています。成婚率は年収・年齢・活動量など多くの要因の影響を受けるため、身長だけで成婚のしやすさが決まるものではありません。",
  },
  {
    q: "成婚したカップルの身長差はどのくらいですか？",
    a: "IBJ結婚みらい研究所が成婚カップル9,427組の身長差（夫−妻）を集計したデータでは、最も多いのは13〜14cm差で全体の11.0%、次いで11〜12cm差が10.9%でした。9〜16cm差の範囲に全体の42.3%が含まれています。一方で、16cmを超える差や8cm以下の差のカップルも合わせて半数以上います。",
  },
  {
    q: "結婚相談所のプロフィールに身長は載りますか？",
    a: "IBJは公式サイトの「会員検索システム」で、主な検索条件として年齢・居住地・年収・職業・最終学歴とともに「身長」「体重」を挙げています。また、IBJ結婚みらい研究所は分析に使った身長・体重を「会員の登録値」と説明しています。登録された身長を書類などで確認しているかどうかは公式サイトに記載がなく、当サイトでは確認できていません。IBJ以外の相談所・連盟の項目は、入会前の無料相談でご確認ください。",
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
  headline: "身長と婚活｜年代別の平均身長と分布の目安、結婚相談所の公表データ",
  description: "厚生労働省の令和6年国民健康・栄養調査による年代別・男女別の平均身長と標準偏差、当サイトが推計した身長の分布の目安、IBJ結婚みらい研究所が公表した成婚者の平均身長・男性の身長別成婚率・成婚カップルの身長差、検索条件としての身長の扱いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shincho/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "身長と婚活", item: "https://mu-su-bi-ba.com/knowledge/shincho/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeShincho() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "身長と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          身長と婚活｜年代別の平均身長と分布の目安、結婚相談所の公表データ
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月12日（平均身長は同日に e-Stat の令和6年国民健康・栄養調査の統計表で確認。結婚相談所のデータは同日に IBJ の公式サイトで確認。分布の割合は当サイトによる推計）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30代の平均身長は男性171.6cm・女性158.0cmです。身長を条件にする場合は、該当する方の割合を目安として確認しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>厚生労働省の令和6年国民健康・栄養調査では、平均身長は<strong>30〜39歳で男性171.6cm・女性158.0cm</strong>です。20代・40代も男女それぞれ1cm未満の差にとどまります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同調査の平均値と標準偏差から当サイトが推計すると、30代男性で170cm以上は<strong>約63%</strong>、175cm以上は約24%です（正規分布を仮定した目安）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ結婚みらい研究所の公表データでは、成婚者全体の平均身長は<strong>男性171.1cm・女性158.2cm</strong>で、成婚カップルの身長差は9〜16cmの範囲に42.3%が含まれています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの男性の成婚率は160cm以下27.6%、172cm 37.4%と身長で差がある一方、年収850万円以上の層では身長による差は3ポイント程度でした。身長だけで成婚のしやすさが決まるものではありません。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページでは、婚活で条件に挙がることの多い<strong>身長</strong>について、官公庁の統計と結婚相談所の連盟が公表したデータで分かることを整理します。年齢差や年収については<Link href="/knowledge/toshinosa/" className="text-[#A08447] underline">夫婦の年齢差</Link>・<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>のページをご覧ください。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年代別・男女別の平均身長（令和6年 国民健康・栄養調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国民健康・栄養調査は、健康増進法にもとづいて厚生労働省が毎年実施している調査で、身長は身体状況調査の会場で計測した値です。平均値と標準偏差は、全国の人口構成に合わせて補正した値（全国補正値）が公表されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性 平均</th><th className={th}>男性 標準偏差</th><th className={th}>男性 人数</th><th className={th}>女性 平均</th><th className={th}>女性 標準偏差</th><th className={th}>女性 人数</th></tr></thead>
                <tbody>
                  {heights.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{r.age}</td><td className={td}><strong>{r.mm}cm</strong></td><td className={td}>{r.ms}cm</td><td className={td}>{fmt(r.mn)}人</td><td className={td}><strong>{r.fm}cm</strong></td><td className={td}>{r.fs}cm</td><td className={td}>{fmt(r.fn)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20〜49歳では、男性の平均は171.4〜171.6cm、女性は158.0〜158.2cmで、年代による差はほとんどありません。20歳以上全体の平均（男性168.4cm・女性154.9cm）が低いのは、平均身長が低い高齢の年代を含むためです。婚活の年代のお相手を考える際は、20歳以上全体ではなく、年代別の値を目安にすることをおすすめします。
            </p>
            <p>
              標準偏差は、平均からのばらつきの大きさを示す値です。30代男性の場合、平均171.6cm・標準偏差4.8cmで、身長が正規分布に近い形で分布していれば、およそ3人に2人が166.8〜176.4cm（平均±標準偏差）の範囲に入る計算になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「令和6年 国民健康・栄養調査」<a href={ES_T14} {...ext}>第14表 身長・体重の平均値及び標準偏差（年齢階級、身長・体重別、人数、平均値、標準偏差 - 全国補正値、男性・女性、１歳以上）</a>（政府統計の総合窓口 e-Stat、2026年12月12日確認）。20〜29歳と20歳以上は同表の（再掲）欄の値です。人数は計測を受けた人数で、平均値・標準偏差は全国補正値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">身長の分布の目安（当サイトによる推計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国民健康・栄養調査の e-Stat 掲載表を確認したところ、成人の身長を「165cm以上170cm未満」のような階級別に集計した表は公表されていませんでした（2026年12月12日時点）。そこで当サイトでは、上の表の平均値と標準偏差を使い、<strong>身長が正規分布に従うと仮定して</strong>、各年代で一定の身長以上の方の割合を推計しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性の年齢</th><th className={th}>165cm以上</th><th className={th}>170cm以上</th><th className={th}>175cm以上</th><th className={th}>180cm以上</th></tr></thead>
                <tbody>
                  {maleShare.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{r.age}</td>{r.v.map((x, i) => <td key={i} className={`${td}${i === 1 ? " bg-[#FAF7F2] font-medium" : ""}`}>約{x}%</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>女性の年齢</th><th className={th}>155cm以上</th><th className={th}>160cm以上</th><th className={th}>165cm以上</th></tr></thead>
                <tbody>
                  {femaleShare.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{r.age}</td>{r.v.map((x, i) => <td key={i} className={td}>約{x}%</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              推計では、170cm以上の男性は20代〜40代のいずれの年代でも6割前後、175cm以上は2割台、180cm以上は数%です。女性は、160cm以上が3割台、165cm以上が1割未満でした。たとえば30代の男性に「175cm以上」という条件を設けると、該当する方は「170cm以上」の場合の半分以下（約63%から約24%）になる目安です。
            </p>
            <p>
              この推計は、実際に計測された人の分布を数えたものではありません。実際の身長の分布は正規分布から多少ずれることがあり、また20代男性の計測人数は360人と多くないため、割合は数ポイント程度の幅をもってご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">計算方法：各年代・男女の平均値（m）と標準偏差（s）を用い、「x cm以上」の割合を 1 − Φ((x − m) ÷ s)（Φは標準正規分布の累積分布関数）で計算し、整数%に四捨五入しました。元データ：<a href={ES_T14} {...ext}>令和6年 国民健康・栄養調査 第14表</a>（e-Stat、2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の公表データ（IBJ結婚みらい研究所）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所の連盟のうち、IBJは研究機関「IBJ結婚みらい研究所」で、会員の活動実績をもとにした身長のデータを公表しています。2026年12月12日に当サイトが確認した内容は次のとおりです。なお、IBJの「数字でIBJチェック！」（2026年9月時点の会員データ）には年齢・年収・学歴などの分布が掲載されていますが、身長の項目はありませんでした。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">成婚者の平均身長</h3>
            <p>
              2025年の成婚者（19,112名）全体の平均身長は、<strong>男性171.1cm・女性158.2cm</strong>と公表されています。国民健康・栄養調査の30〜39歳の平均（男性171.6cm・女性158.0cm）とほぼ同じ水準です。ただし、IBJの値は会員が登録した身長、国民健康・栄養調査は計測した値で、対象の年齢構成も異なります（IBJの成婚者の年齢の中央値は男性36歳・女性34歳）。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性の身長別の成婚率</h3>
            <p>
              成婚男性と退会した男性（計27,672名）の活動データから、IBJが2cm刻みで算出した成婚率は次のとおりです。成婚率は「成婚者数 ÷（成婚者数＋退会者数）」で、結婚相談所以外で知り合った方との成婚退会も含みます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left">{ibjRate.map((r) => <th key={r.h} className={th}>{r.h}</th>)}</tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]">{ibjRate.map((r) => <td key={r.h} className={td}>{r.r}%</td>)}</tr>
                </tbody>
              </table>
            </div>
            <p>
              成婚率は160cm以下の27.6%から174cm以上の36.4%まで、身長が高い層ほどおおむね高い傾向ですが、162〜170cmの各区分は32.3〜34.5%の範囲で、区分ごとの差は大きくありません。IBJは、成婚者の身長の中央値は172cm、退会者は170cmと公表しています。なお、160cm以下は156〜160cm、174cm以上は174cm以上をまとめた区分です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">身長と年収を組み合わせた成婚率</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年収</th><th className={th}>160cm以下</th><th className={th}>162〜170cm</th><th className={th}>172cm以上</th></tr></thead>
                <tbody>
                  {ibjCross.map((r) => (
                    <tr key={r.inc} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{r.inc}</td>{r.v.map((x, i) => <td key={i} className={td}>{x}%</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年収450万円以下の層では、160cm以下の成婚率が10.7%、172cm以上が23.6%と差が開いています。一方、年収850万円以上の層では、160cm以下41.8%・162〜170cm 44.9%・172cm以上43.9%で、身長による差は3ポイント程度でした。成婚率には年収のほか年齢や活動量なども関係しており、このデータは身長と成婚の因果関係を示すものではありません。また、各区分の人数は公表されていないため、当サイトでは確認できていません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">成婚カップルの身長差</h3>
            <p>
              成婚カップル9,427組の身長差（夫−妻）の分布では、最も多いのが13〜14cm差で11.0%、次いで11〜12cm差が10.9%でした。<strong>9〜16cm差の範囲に全体の42.3%</strong>が含まれます。言い換えると、残りの半数以上はこの範囲の外にあり、身長差が8cm以下や17cm以上のカップルも多く成婚しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_HEIGHT} {...ext}>IBJ結婚みらい研究所「男性の身長『170cmの壁』は本当か?」（2026年6月4日公開）</a> 本文・図表（男性の身長（2cm刻み）と成婚率の推移、身長×年収の成婚率クロス集計、成婚カップルの身長差（夫−妻）の分布）・データ概要、<a href={IBJ_MOTE} {...ext}>同「結婚相談所における『真の超モテ層』を解剖」（2026年10月1日公開）</a> 図表「真の超モテ層と全体の属性比較」の「全体」欄、<a href={IBJ_DATA} {...ext}>IBJ「数字でIBJチェック！」</a>（いずれも2026年12月12日確認）。数値はいずれも IBJ の公表値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">プロフィールと検索条件での身長の扱い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは公式サイトの「会員検索システム」のページで、主な検索条件（会員の属性）として、年齢・居住地・年収・職業・最終学歴とともに<strong>身長・体重</strong>を挙げています。また、IBJ結婚みらい研究所は、BMIの算出に使った身長・体重について「会員の登録値を使用」と説明しています。入会時には身元確認書類の提出が必須とされていますが、登録された身長を書類などで確認しているかどうかは公式サイトに記載がなく、当サイトでは確認できていません。
            </p>
            <p>
              お見合いの申込みや検索で、身長を条件に指定している会員の割合は、IBJの公表資料では確認できませんでした（2026年12月12日時点）。IBJ以外の相談所・連盟のプロフィール項目や検索条件についても、各社で異なる可能性があります。
            </p>
            <p>上記をふまえ、当サイトでは、身長を条件にする場合に次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>希望する年代で、条件に該当する方がどの程度いるか（上の推計表で、170cm以上と175cm以上では該当する方の割合が大きく変わります）</li>
              <li>身長以外の条件（年齢・年収・居住地など）を重ねたときに、検索結果の人数がどの程度になるか</li>
              <li>利用する相談所で、身長が検索条件やプロフィールにどのように表示されるか、条件を後から変更できるか</li>
              <li>担当カウンセラーから、条件の範囲外の方を紹介してもらうことができるか</li>
            </ul>
            <p>
              婚活の年代の未婚者の男女比は<Link href="/knowledge/mikon-danjohi/" className="text-[#A08447] underline">未婚者の男女比</Link>、お見合いから交際に進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className="text-[#A08447] underline">仮交際から真剣交際の確率</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_SEARCH} {...ext}>IBJ「会員検索システム」</a>、<a href={IBJ_WEIGHT} {...ext}>IBJ結婚みらい研究所「『痩せ＝モテる』は本当か。データで読み解く、過度なダイエット信仰と女性の成婚率」</a> データ概要（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kenkyuusha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">研究者の結婚と婚活</Link>
            <Link href="/knowledge/mukoyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婿養子の婚活</Link>
            <Link href="/knowledge/tenkin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">転勤族の結婚と婚活</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/toshinosa/" className={pill}>夫婦の年齢差の平均と分布</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className={pill}>仮交際から真剣交際の確率</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と未婚率</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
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
