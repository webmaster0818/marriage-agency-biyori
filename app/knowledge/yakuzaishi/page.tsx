import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-10 確認）。
// ・薬剤師数・男女別・施設/業務の種別・年齢階級・平均年齢：厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」（2024年12月31日現在、2025年12月23日公表）
//   結果の概要「3 薬剤師」表15・表16・表17、統計表2（施設・業務の種別ごとの男女の構成割合・平均年齢）
// ・賃金：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（職種（小分類）、性別、statInfId=000040421116）
//   第5表（職種（小分類）、年齢階級別、statInfId=000040421120）。企業規模計（10人以上）。2025年6月分の賃金、賞与は2024年1年間。
//   年収＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイトによる計算）
// ・国勢調査（令和2年）：「統計表・分類項目検索ファイル」（statInfId=000032145049）で確認したところ、配偶関係を含む表の職業は大分類（13区分）と中分類（70区分）までで、
//   薬剤師は中分類「保健医療従事者」に含まれる。小分類（302区分・薬剤師を含む）の表には配偶関係がないため、薬剤師だけの未婚率は算出していない。
// ・相談所データベース：data-agencies-*.json / data-area-agencies.json に「薬剤師」を含む店舗名は0件（2026-12-10 確認）

const MHLW_R6_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/index.html";
const MHLW_R6_YAKU_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_kekka-3.pdf";
const MHLW_R6_TABLE_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_toukeihyo.pdf";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";
const WAGE_T5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";
const WAGE_GAIYO_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html";
const CENSUS_INDEX_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032145049";

const workplace = [
  { item: "総数", n: "329,045人", share: "100.0%", f: "62.0%" },
  { item: "薬局", n: "197,437人", share: "60.0%", f: "64.8%" },
  { item: "病院", n: "57,595人", share: "17.5%", f: "63.8%" },
  { item: "医薬品関係企業（製薬会社・卸売販売業・店舗販売業など）", n: "34,184人", share: "10.4%", f: "42.7%" },
  { item: "衛生行政機関又は保健衛生施設", n: "6,906人", share: "2.1%", f: "49.0%" },
  { item: "診療所", n: "5,695人", share: "1.7%", f: "87.2%" },
  { item: "大学（研究・教育、大学院生等）", n: "5,011人", share: "1.5%", f: "29.2%" },
  { item: "介護保険施設", n: "1,217人", share: "0.4%", f: "75.2%" },
  { item: "その他（その他の業務・無職）", n: "20,976人", share: "6.4%", f: "66.6%" },
];

const ageSex = [
  { age: "29歳以下", total: "33,498人", m: "11,180人", f: "22,318人", fr: "66.6%" },
  { age: "30〜39歳", total: "69,367人", m: "28,079人", f: "41,288人", fr: "59.5%" },
  { age: "40〜49歳", total: "58,674人", m: "20,191人", f: "38,483人", fr: "65.6%" },
  { age: "50〜59歳", total: "51,227人", m: "15,169人", f: "36,058人", fr: "70.4%" },
  { age: "60〜69歳", total: "34,173人", m: "11,222人", f: "22,951人", fr: "67.2%" },
  { age: "70歳以上", total: "13,788人", m: "5,249人", f: "8,539人", fr: "61.9%" },
  { age: "総数", total: "260,727人", m: "91,090人", f: "169,637人", fr: "65.1%" },
];

const wageSex = [
  { item: "男女計", age: "40.1歳", kimatte: "398,700円", shotei: "369,700円", bonus: "883,500円", annual: "約567万円" },
  { item: "男性", age: "40.8歳", kimatte: "425,400円", shotei: "393,800円", bonus: "952,300円", annual: "約606万円" },
  { item: "女性", age: "39.7歳", kimatte: "379,900円", shotei: "352,800円", bonus: "835,000円", annual: "約539万円" },
];

const wageAge = [
  { age: "25〜29歳", kimatte: "357,600円", bonus: "656,400円", annual: "約495万円" },
  { age: "30〜34歳", kimatte: "364,700円", bonus: "955,500円", annual: "約533万円" },
  { age: "35〜39歳", kimatte: "410,600円", bonus: "1,052,800円", annual: "約598万円" },
  { age: "40〜44歳", kimatte: "414,400円", bonus: "979,200円", annual: "約595万円" },
];

export const metadata: Metadata = {
  title: "薬剤師の婚活｜薬剤師32.9万人のうち女性62.0%、勤務先・年齢と年収の目安【2024年統計】",
  description:
    "令和6年医師・歯科医師・薬剤師統計によると、届出薬剤師は329,045人で、女性が62.0%を占めます。勤務先は薬局が60.0%で最も多く、年齢は30〜39歳が最多です。賃金構造基本統計調査（令和7年）から当サイトで計算した年収の目安は男性約606万円・女性約539万円です。",
  alternates: { canonical: "/knowledge/yakuzaishi/" },
};

const faqs = [
  {
    q: "薬剤師は女性と男性のどちらが多いですか？",
    a: "厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計」によると、2024年12月31日現在の届出薬剤師数は329,045人で、男性125,066人（38.0%）、女性203,979人（62.0%）です。薬局・医療施設に従事する30〜39歳の薬剤師に限ると、男性28,079人に対し女性41,288人で、女性の割合は59.5%です。",
  },
  {
    q: "薬剤師の年収はどのくらいですか？",
    a: "厚生労働省「令和7年賃金構造基本統計調査」の職種「薬剤師」（企業規模10人以上の一般労働者）の値から、当サイトで「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として計算すると、男性は約606万円、女性は約539万円、男女計は約567万円です。調査の対象は2025年6月分の給与と2024年1年間の賞与で、標本調査のため勤務先や地域によって実際の金額は異なります。目安としてご覧ください。",
  },
  {
    q: "薬剤師の未婚率はわかりますか？",
    a: "当サイトでは、薬剤師だけの未婚率を公的統計から確認できていません。令和2年国勢調査で配偶関係と職業を組み合わせた表は、職業が大分類・中分類までで、薬剤師は看護師などと同じ中分類「保健医療従事者」に含まれます。年齢別の未婚率の全体の傾向は、結婚適齢期のページでご確認いただけます。",
  },
  {
    q: "薬剤師はどのような職場で働いていますか？",
    a: "2024年12月31日現在、主に従事する施設・業務の種別は、薬局が197,437人（60.0%）、病院が57,595人（17.5%）、医薬品関係企業が34,184人（10.4%）、衛生行政機関又は保健衛生施設が6,906人（2.1%）、診療所が5,695人（1.7%）、大学が5,011人（1.5%）です。平均年齢は薬局46.8歳、病院42.5歳、医薬品関係企業49.1歳で、職場によって年齢構成が異なります。",
  },
  {
    q: "薬剤師との出会いを探せる結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「薬剤師」を含む相談所は掲載されていません（2026年12月10日確認）。また、各相談所の会員に薬剤師がどの程度いるかは、当サイトでは確認できていません。希望する職業の会員の状況は、無料相談の際に各相談所へ直接お問い合わせください。",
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
  headline: "薬剤師の婚活｜薬剤師32.9万人の男女比・勤務先・年齢と年収の目安【2024年統計】",
  description: "令和6年医師・歯科医師・薬剤師統計の薬剤師数（男女別・施設の種別・年齢階級別）と、令和7年賃金構造基本統計調査の職種「薬剤師」の給与から計算した年収の目安を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/yakuzaishi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "薬剤師の婚活", item: "https://mu-su-bi-ba.com/knowledge/yakuzaishi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeYakuzaishi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "薬剤師の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          薬剤師の婚活｜薬剤師32.9万人の男女比・勤務先・年齢と、年収の目安
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月10日（人数は令和6年医師・歯科医師・薬剤師統計、給与は令和7年賃金構造基本統計調査で同日に確認。年収は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />薬剤師は女性が6割を超える職業で、勤務先の6割は薬局です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>届出薬剤師数は<strong>329,045人</strong>。うち女性は203,979人（<strong>62.0%</strong>）、男性は125,066人（38.0%）です（2024年12月31日現在・厚生労働省「医師・歯科医師・薬剤師統計」）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>主な勤務先は<strong>薬局が60.0%</strong>、病院が17.5%、医薬品関係企業が10.4%です。医薬品関係企業では男性が57.3%と、男性の割合が高くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年齢は30〜39歳が83,436人（25.4%）で最も多く、平均年齢は46.9歳です。薬局・医療施設で働く30代では、男性28,079人に対し女性41,288人です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年賃金構造基本統計調査から当サイトで計算した年収の目安は、<strong>男性約606万円・女性約539万円</strong>です（企業規模10人以上の一般労働者）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">薬剤師の人数と勤務先・男女比（2024年12月31日現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              医師・歯科医師・薬剤師統計は、薬剤師法にもとづき2年ごとに行われる届出を集計した統計です。最新の令和6年（2024年12月31日現在）の結果では、届出薬剤師数は前回（2022年）から5,355人（1.7%）増えて329,045人となりました。主に従事している施設・業務の種別ごとの人数と、そのうち女性が占める割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>施設・業務の種別</th><th className={th}>薬剤師数</th><th className={th}>構成割合</th><th className={th}>うち女性の割合</th></tr></thead>
                <tbody>
                  {workplace.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.share}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              薬局（64.8%）、病院（63.8%）、診療所（87.2%）では女性が多数を占める一方、医薬品関係企業では女性が42.7%、大学では29.2%と、男性の割合が高くなっています。総数に占める割合で見ると、男性薬剤師の15.7%、女性薬剤師の7.2%が医薬品関係企業に従事しています。平均年齢は薬局46.8歳、病院42.5歳、医薬品関係企業49.1歳、診療所58.4歳です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_YAKU_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」結果の概要 3 薬剤師</a>（表15・表16）、<a href={MHLW_R6_TABLE_URL} target="_blank" rel="noopener noreferrer" className="underline">同 統計表2 薬剤師数、構成割合及び平均年齢，性・年齢階級、施設・業務の種別</a>（2024年12月31日現在、2025年12月23日公表。2026年12月10日確認）。「総数」には施設・業務の種別の不詳を含みます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢階級別・男女別の薬剤師数（薬局・医療施設に従事する薬剤師）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              全体の年齢構成は、30〜39歳が83,436人（25.4%）で最も多く、40〜49歳が74,118人（22.5%）、50〜59歳が66,799人（20.3%）と続きます。平均年齢は男性46.9歳、女性47.0歳です。薬局・医療施設（病院・診療所）に従事する薬剤師については、年齢階級別・男女別の人数が公表されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合</th></tr></thead>
                <tbody>
                  {ageSex.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.total}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              どの年齢階級でも女性が多数を占めますが、30〜39歳は女性の割合が59.5%と最も低く、男性の割合（40.5%）が最も高い年齢層です。男女とも、30〜39歳が最も多い年齢階級となっています（男性の30.8%、女性の24.3%）。婚活の年代にあたる30代でも、同じ職場や同業の中では同年代の男性より女性が多い構成であることがわかります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_YAKU_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」結果の概要 3 薬剤師</a>（表16・表17）、<a href={MHLW_R6_TABLE_URL} target="_blank" rel="noopener noreferrer" className="underline">同 統計表2</a>（2024年12月31日現在。2026年12月10日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">薬剤師の給与と年収の目安（令和7年賃金構造基本統計調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の賃金構造基本統計調査では、職種（小分類）の一つとして「薬剤師」の給与が男女別に公表されています。下表は企業規模10人以上の事業所で働く一般労働者（短時間労働者を除く）の値です。給与は2025年6月分、賞与は2024年1年間の支給額です。年収は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として当サイトで計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>平均年齢</th><th className={th}>きまって支給する現金給与額（月）</th><th className={th}>うち所定内給与額（月）</th><th className={th}>年間賞与その他特別給与額</th><th className={th}>年収の目安（当サイト計算）</th></tr></thead>
                <tbody>
                  {wageSex.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.age}</td><td className={td}>{r.kimatte}</td><td className={td}>{r.shotei}</td><td className={td}>{r.bonus}</td><td className={td}>{r.annual}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢階級別の値は男女計のみ公表されています。婚活の中心となる年代について、同じ方法で計算すると次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級（男女計）</th><th className={th}>きまって支給する現金給与額（月）</th><th className={th}>年間賞与その他特別給与額</th><th className={th}>年収の目安（当サイト計算）</th></tr></thead>
                <tbody>
                  {wageAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.kimatte}</td><td className={td}>{r.bonus}</td><td className={td}>{r.annual}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              この調査は事業所を抽出して行う標本調査です。職種・年齢階級まで細かく分けると集計対象の人数が少なくなるため、年ごとに値が上下することがあります。また、勤務先（薬局・病院・企業など）や地域、役職によって実際の給与は異なります。上の金額は統計上の平均にもとづく目安としてご覧ください。女性の年収の分布については、<Link href="/knowledge/income-female-500/" className="text-[#A08447] underline">年収500万円以上の女性の割合</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額</a>、<a href={WAGE_T5_URL} target="_blank" rel="noopener noreferrer" className="underline">同 第5表 職種（小分類）、年齢階級別</a>（いずれも産業計・企業規模計（10人以上）、e-Stat）、<a href={WAGE_GAIYO_URL} target="_blank" rel="noopener noreferrer" className="underline">同 結果の概況</a>（調査対象期間の説明）。いずれも2026年12月10日確認。年収は当サイトによる計算で、1万円未満を四捨五入しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">薬剤師の未婚率について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              職業別の未婚率は国勢調査で集計されていますが、令和2年国勢調査で配偶関係と職業を組み合わせた統計表は、職業の区分が大分類（13区分）と中分類（70区分）までです。薬剤師は看護師などとともに中分類「保健医療従事者」に含まれ、薬剤師を単独で表章する小分類（302区分）の表には配偶関係が含まれていません。そのため、当サイトでは薬剤師だけの未婚率を算出していません。
            </p>
            <p>
              年齢別・男女別の未婚率の全体的な傾向は、<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページでご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_INDEX_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 統計表・分類項目検索ファイル」</a>（e-Stat。2026年12月10日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">薬剤師の方・薬剤師との結婚を考える方が確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              統計からは、薬剤師の勤務先が薬局・病院・企業などに分かれ、職場ごとに男女比や平均年齢が大きく異なることがわかります。勤務日や勤務時間、休日の取り方も勤務先によって異なると考えられるため、お相手の勤務先の種類と働き方を交際の早い段階で確認しておくと、結婚後の生活を具体的に話し合いやすくなります。
            </p>
            <p>
              女性の薬剤師の方にとっては、30代の薬局・医療施設でも同年代の男性薬剤師は女性の約7割（28,079人に対し41,288人）にとどまります。職場以外での出会いを広げたい場合は、結婚相談所や紹介など、異業種の方と出会える方法を併せて検討することも一つの選択肢です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">薬剤師との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「薬剤師」を含む相談所は掲載されていません（2026年12月10日時点）。また、当サイトがレビューしている24社のページでも、薬剤師を対象とした専用プランや割引は掲載しておりません（各社の最新の取り扱いは公式サイトでご確認ください）。
            </p>
            <p>
              各相談所の会員に占める薬剤師の人数など、会員の職業構成は当サイトでは確認できていません。希望する職業の会員がどの程度いるかは相談所や加盟する連盟によって異なると考えられるため、無料相談の際に直接質問することをおすすめします。入会金・月会費・成婚料の目安は、<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>のページで24社を比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-female-500/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収500万円以上の女性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/jieikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自衛隊員との婚活</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/kangoshi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">看護師の出会いと婚活</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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
