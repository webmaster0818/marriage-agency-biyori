import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-11 確認）。
// ・農業従事者の未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（15歳以上）
//   全国・職業中分類「46_農業従事者」と職業「0_総数」の行。総数（配偶関係）statInfId=000032266803／未婚 000032266818／配偶関係「不詳」000032266805。
//   未婚率＝未婚÷（総数−配偶関係不詳）で当サイトが計算。従業上の地位別（雇用者・業主・家族従業者）も同表から当サイトが計算。
// ・基幹的農業従事者数（103万6千人・24.0%減）、年齢別構成、平均年齢67.7歳、役員・構成員、常雇い：農林水産省「2025年農林業センサス 調査結果の概要（農林業経営体調査）」表9・表10・図10
// ・基幹的農業従事者の男女別・年齢別（1,036,228人・男659,332人・女376,896人ほか）：同 第2 総括編 Ⅱ54(1)ア 年齢階層別の基幹的農業従事者数（statInfId=000040483794）。女性割合は当サイトによる計算。
// ・家族経営協定（59,731戸・取決め内容・締結理由）：農林水産省 経営局「家族経営協定締結農家数について」（令和7年12月26日、令和7年3月31日現在）
// ・帯広市農業者結婚推進協議会の構成：帯広市「帯広の農業青年との交流」。十勝の事業の詳細は当サイト /knowledge/obihiro/（2026年11月20日確認）
// ・当サイトの相談所DBに「農家」「農業」を店舗名に含み、農業者向けをうたう相談所は無かったため、相談所の紹介は掲載していない。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_TOTAL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const AFC_URL = "https://www.maff.go.jp/j/tokei/kouhyou/noucen/index.html";
const AFC_GAIYOU_PDF = "https://www.e-stat.go.jp/stat-search/files/data?sinfid=000040483733&ext=pdf";
const AFC_KIKAN_XLSX = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040483794&fileKind=0";
const KYOTEI_URL = "https://www.maff.go.jp/j/keiei/jyosei/kyoutei.html";
const KYOTEI_PDF = "https://www.maff.go.jp/j/keiei/jyosei/attach/pdf/kyoutei-25.pdf";
const OBIHIRO_URL = "https://www.city.obihiro.hokkaido.jp/sangyo/nougyou/nougyouiinkai/kouryu/index.html";

// 令和2年国勢調査 抽出詳細集計 第7表（全国・2020年10月1日現在）から当サイトが計算した未婚率（配偶関係不詳を除く）
const mikonMale = [
  { age: "25〜29歳", farm: "75.1%", all: "71.9%" },
  { age: "30〜34歳", farm: "55.8%", all: "45.7%" },
  { age: "35〜39歳", farm: "43.1%", all: "32.2%" },
  { age: "40〜44歳", farm: "36.4%", all: "26.6%" },
  { age: "45〜49歳", farm: "33.3%", all: "24.0%" },
  { age: "50〜54歳", farm: "30.9%", all: "20.6%" },
];

const mikonFemale = [
  { age: "25〜29歳", farm: "62.5%", all: "69.1%" },
  { age: "30〜34歳", farm: "30.6%", all: "41.8%" },
  { age: "35〜39歳", farm: "18.3%", all: "27.8%" },
  { age: "40〜44歳", farm: "13.0%", all: "21.5%" },
  { age: "45〜49歳", farm: "10.3%", all: "18.4%" },
  { age: "50〜54歳", farm: "8.0%", all: "15.4%" },
];

// 同表の男性・農業従事者を従業上の地位別にみた未婚率（当サイト計算）
const byStatus = [
  { age: "30〜34歳", emp: "57.1%", owner: "43.2%", family: "64.6%" },
  { age: "35〜39歳", emp: "46.5%", owner: "31.5%", family: "55.0%" },
  { age: "40〜44歳", emp: "39.9%", owner: "26.5%", family: "54.4%" },
  { age: "45〜49歳", emp: "37.8%", owner: "25.3%", family: "53.7%" },
];

// 2025年農林業センサス 第2 総括編 Ⅱ54(1)ア（2025年2月1日現在・個人経営体の基幹的農業従事者）
const kikan = [
  { age: "20〜29歳", all: "12,185人", m: "9,797人", f: "2,388人", fr: "19.6%" },
  { age: "30〜39歳", all: "39,539人", m: "28,682人", f: "10,857人", fr: "27.5%" },
  { age: "40〜49歳", all: "77,868人", m: "53,189人", f: "24,679人", fr: "31.7%" },
  { age: "50〜59歳", all: "99,790人", m: "61,403人", f: "38,387人", fr: "38.5%" },
  { age: "60〜64歳", all: "85,002人", m: "49,663人", f: "35,339人", fr: "41.6%" },
  { age: "65歳以上", all: "721,311人", m: "456,202人", f: "265,109人", fr: "36.8%" },
  { age: "総数（15歳以上）", all: "1,036,228人", m: "659,332人", f: "376,896人", fr: "36.4%" },
];

export const metadata: Metadata = {
  title: "農家は結婚できない？農業従事者の未婚率（30代後半男性43.1%）と男女比、婚活で確認したいこと",
  description:
    "令和2年国勢調査では、35〜39歳の男性の未婚率は農業従事者で43.1%、就業者全体で32.2%です（当サイト計算）。2025年農林業センサスの基幹的農業従事者の男女・年齢構成、自治体の農業青年交流会、婚活で確認したい家族経営協定の内容を整理しています。",
  alternates: { canonical: "/knowledge/nouka/" },
};

const faqs = [
  {
    q: "農家（農業従事者）の男性は未婚率が高いのですか？",
    a: "令和2年国勢調査（抽出詳細集計）の職業中分類「農業従事者」で当サイトが未婚率を計算したところ、男性は30〜34歳で55.8%、35〜39歳で43.1%、40〜44歳で36.4%でした。同じ年齢の就業者全体（45.7%・32.2%・26.6%）と比べると、30代・40代ではおおむね10ポイント前後高い水準です。ただし、これは2020年10月1日時点の統計であり、個々の方が結婚できるかどうかを示すものではありません。",
  },
  {
    q: "女性の農業従事者の未婚率はどうですか？",
    a: "同じ表で計算すると、女性の農業従事者の未婚率は30〜34歳で30.6%、35〜39歳で18.3%で、就業者全体の女性（41.8%・27.8%）より低くなっています。女性の農業従事者約66.7万人のうち約44.1万人は家族従業者であり、結婚後に家族の農業に従事している方が含まれることが影響している可能性がありますが、統計から理由を特定することはできません。",
  },
  {
    q: "農業で働く人の男女比はどのくらいですか？",
    a: "2025年農林業センサスによると、個人経営体の基幹的農業従事者は1,036,228人で、男性659,332人、女性376,896人です。女性の割合は全体で36.4%ですが、20〜49歳に限ると29.3%（当サイトによる計算）で、若い年代ほど男性の割合が高くなっています。平均年齢は67.7歳です（2025年2月1日現在）。",
  },
  {
    q: "農家の方と結婚する前に話し合っておきたいことはありますか？",
    a: "農林水産省は、家族で農業を営む世帯が経営方針・役割分担・労働時間や休日・報酬などを話し合って文書で取り決める「家族経営協定」の締結を推進しています。令和7年3月31日現在の締結農家数は59,731戸で、令和6年度に締結された協定の取決め内容は「労働時間・休日」が95.4%、「労働報酬（日給・月給）」が74.1%、「生活面の役割分担（家事、育児、介護）」が46.8%でした。結婚後に農業に関わるかどうか、関わる場合の働き方や報酬、休日の取り方について、交際の段階で話し合っておくことをおすすめします。",
  },
  {
    q: "農業者向けの公的な婚活支援はありますか？",
    a: "市町村や農業委員会、農協などが農業後継者向けの交流会を開いている地域があります。たとえば帯広市では、帯広市・帯広市農業委員会・市内2農協で組織する帯広市農業者結婚推進協議会が、農業に興味のある独身女性と独身農業青年の交流事業を行っています（2026年12月11日確認）。国（農林水産省）が農業者向けにお相手を紹介する事業は、当サイトでは確認できていません。お住まいの市町村の農政担当課や農業委員会にお問い合わせください。",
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
  headline: "農家は結婚できない？農業従事者の年齢別未婚率と男女構成、農業者向けの婚活支援と結婚前に確認したいこと",
  description: "令和2年国勢調査の職業別配偶関係から計算した農業従事者の未婚率、2025年農林業センサスの基幹的農業従事者の男女・年齢構成、自治体の農業青年交流会、家族経営協定を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nouka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "農家の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/nouka/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeNouka() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "農家の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          農家は結婚できない？統計で見る農業従事者の未婚率と男女構成、農業者向けの婚活支援と結婚前に確認したいこと
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（未婚率は同日に総務省統計局「令和2年国勢調査 抽出詳細集計」から当サイトが計算。従事者数は農林水産省「2025年農林業センサス」、家族経営協定は農林水産省の調査結果、交流会は帯広市の公式ページで同日に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30代・40代の男性農業従事者の未婚率は就業者全体より約10ポイント高い一方、結婚している方も多数います
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査で、<strong>35〜39歳の男性の未婚率は農業従事者で43.1%</strong>、就業者全体で32.2%でした（当サイトによる計算）。言い換えると、この年代の男性農業従事者の半数以上は結婚しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>男性農業従事者を働き方別にみると、35〜39歳の未婚率は<strong>自ら経営する業主で31.5%</strong>、雇用者で46.5%、<strong>家族従業者で55.0%</strong>と差があります（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年農林業センサスの基幹的農業従事者は<strong>1,036,228人</strong>で、平均年齢は67.7歳です。<strong>20〜49歳では女性が29.3%</strong>にとどまり、若い年代ほど男性の割合が高くなっています（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>帯広市など、自治体・農業委員会・農協が<strong>農業青年との交流会</strong>を開いている地域があります。結婚前には、農林水産省が推進する<strong>家族経営協定</strong>の項目（労働時間・休日、報酬、役割分担）を参考に話し合っておくことをおすすめします。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">農業従事者の年齢別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計には、男女・年齢・配偶関係・職業（中分類）を組み合わせた就業者数の表（第7表）があり、職業中分類に「農業従事者」が設けられています。当サイトでは、この表の全国の値から、未婚の就業者数を配偶関係「不詳」を除いた就業者数で割って未婚率を計算しました。比較のため、同じ年齢の就業者全体（すべての職業）の未婚率を並べています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性・年齢</th><th className={th}>農業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonMale.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.farm}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>女性・年齢</th><th className={th}>農業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonFemale.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.farm}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の農業従事者は、30〜34歳から50〜54歳までのすべての年齢階級で就業者全体より未婚率が高く、その差はおおむね10ポイント前後です。たとえば35〜39歳の男性農業従事者は50,200人で、うち未婚は21,590人でした。一方、女性の農業従事者は30歳以上の各年齢階級で就業者全体より未婚率が低くなっています。女性の農業従事者667,250人のうち441,060人（約66%）は家族従業者で、結婚後に家族の農業に従事している方が含まれることが影響している可能性がありますが、統計から理由を特定することはできません。
            </p>
            <p>
              国勢調査の職業は、調査期間中に主に従事した仕事で分類されています。また、抽出詳細集計は標本による集計で、結果は10人単位に丸められているため、数値は目安としてご覧ください。2025年（令和7年）国勢調査の職業別の配偶関係の結果は、2026年12月11日時点では確認できていないため、本ページでは令和2年の値を使用しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（15歳以上）の<a href={CENSUS_T7_TOTAL} {...ext}>総数（配偶関係）</a>・<a href={CENSUS_T7_MIKON} {...ext}>未婚</a>・<a href={CENSUS_T7_FUSHO} {...ext}>配偶関係「不詳」</a>（全国、2020年10月1日現在、いずれも2026年12月11日確認）。未婚率・割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">働き方（経営者・雇用者・家族従業者）による違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同じ第7表には従業上の地位の区分もあるため、男性の農業従事者について、雇用者（農業法人などに雇われて働く方）、業主（雇人のある業主と雇人のない業主の合計で、自ら農業を経営する方）、家族従業者（家族が営む農業に従事する方）に分けて未婚率を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性・年齢</th><th className={th}>雇用者</th><th className={th}>業主</th><th className={th}>家族従業者</th></tr></thead>
                <tbody>
                  {byStatus.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.emp}</td><td className={td}>{r.owner}</td><td className={td}>{r.family}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              35〜39歳では、業主の未婚率（31.5%）は就業者全体の男性（32.2%）とほぼ同じ水準で、家族従業者の未婚率（55.0%）が高くなっています。家族従業者には、親が経営する農業を手伝いながら経営の継承を待つ立場の方が含まれると考えられます。「農家」と一口にいっても、経営者として働く方、法人に雇われて働く方、家族の農業に従事する方では統計上の傾向が異なるため、職業名だけで判断しないことが大切です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：前掲 令和2年国勢調査 抽出詳細集計 第7表（従業上の地位別、全国、2026年12月11日確認）。未婚率は配偶関係「不詳」を除いて当サイトが計算しました。役員は人数が少ないため表から省いています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">基幹的農業従事者の人数・年齢・男女（2025年農林業センサス）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              農林水産省の2025年農林業センサス（2025年2月1日現在）によると、個人経営体の基幹的農業従事者（自営農業を主な仕事としている世帯員）は103万6千人で、5年前に比べ32万7千人（24.0%）減少しました。平均年齢は67.7歳で、65歳以上が69.6%を占めます。年齢階級別・男女別の人数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {kikan.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性の割合は60〜64歳で41.6%と高い一方、30〜39歳では27.5%、20〜29歳では19.6%です。20〜49歳の基幹的農業従事者は男性91,668人、女性37,924人で、女性の割合は29.3%でした（当サイトによる計算）。若い世代の農業者の多くは男性であり、同じ地域・同じ職業の中で結婚相手と出会う機会は限られやすいと考えられます。
            </p>
            <p>
              一方、団体経営体（農業法人など）の役員・構成員は9万8千人で5年前より21.0%増え、農業経営体の常雇いは24万2千人で54.4%増えています。農業法人に雇われて働く方も増えており、働き方は家族経営に限らず多様になっています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AFC_GAIYOU_PDF} {...ext}>農林水産省「2025年農林業センサス 調査結果の概要（農林業経営体調査）」</a> 表9 農業労働力、表10 年齢別基幹的農業従事者数、図10、<a href={AFC_KIKAN_XLSX} {...ext}>同 第2 総括編 Ⅱ54(1)ア 年齢階層別の基幹的農業従事者数（e-Stat）</a>、<a href={AFC_URL} {...ext}>農林水産省「農林業センサス」</a>（いずれも2026年12月11日確認）。表の年齢階級は5歳階級の値を当サイトが合計し、女性の割合を計算しました。15〜19歳（533人）は表から省いているため、各行の合計は総数と一致しません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">農業者向けの公的な婚活支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              農業後継者の結婚支援は、主に市町村・農業委員会・農協などが地域ごとに行っています。帯広市では、帯広市、帯広市農業委員会、帯広市川西農業協同組合、帯広大正農業協同組合で組織する帯広市農業者結婚推進協議会が、農業に興味のある独身女性と独身農業青年の交流事業を行っています（2026年12月11日確認）。
            </p>
            <p>
              当サイトの<Link href="/knowledge/obihiro/" className="text-[#A08447] underline">帯広市・十勝の婚活支援</Link>のページでは、帯広市の交流会の参加条件・参加費のほか、北海道が取りまとめた十勝16市町村の結婚支援事業（令和7年5月時点の計画）を整理しています。十勝では、主な対象者を農業従事者とする交流会や、女性の交通費を助成して農業男性を紹介する事業などが計画されていました（2026年11月20日確認）。
            </p>
            <p>
              国（農林水産省）が農業者向けにお相手を紹介する事業は、当サイトでは確認できていません。お住まいの地域で農業者向けの交流会が開かれているかは、市町村の農政担当課や農業委員会、地元の農協にお問い合わせください。交流会は開催が年に数回の地域が多いため、継続的にお相手の紹介を受けたい場合は、民間の結婚相談所も選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={OBIHIRO_URL} {...ext}>帯広市「帯広の農業青年との交流」</a>（2026年12月11日確認）。十勝の事業は当サイト「帯広市・十勝の婚活支援」のページ（北海道の公表資料で2026年11月20日確認）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">農家の方との婚活で確認したいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              農林水産省は、家族で農業を営む世帯が、経営方針や役割分担、働きやすい就業環境などを家族で話し合って取り決める「家族経営協定」を推進しています。令和7年3月31日現在の締結農家数は59,731戸です。令和6年度に締結された協定の取決め内容と締結の理由は次のとおりで、結婚前に話し合う項目の参考になります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>取決め内容（複数回答）</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>労働時間・休日</td><td className={td}>95.4%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>農業経営の方針決定</td><td className={td}>93.3%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>農業面の役割分担（作業分担、簿記記帳等）</td><td className={td}>88.1%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>労働報酬（日給・月給）</td><td className={td}>74.1%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>収益の配分（日給・月給以外の利益の分配）</td><td className={td}>67.4%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>経営移譲（継承を含む）</td><td className={td}>54.3%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>生活面の役割分担（家事、育児、介護）</td><td className={td}>46.8%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              締結の理由は「新規認定農業者制度・認定農業者制度の共同申請のため」が23.7%、「親世代からの経営継承のため（経営主の世代交代）」が20.9%、「新規就農（結婚就農、前職退職等を含む）」が16.3%でした。
            </p>
            <p>
              これらを踏まえると、交際の段階では次の点を確認しておくと、結婚後の生活を具体的に考えやすくなります。
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>結婚後に配偶者が農業に従事することを想定しているか、別の仕事を続けてよいか</li>
              <li>農業に従事する場合の労働時間・休日と、報酬（日給・月給）や収益の配分の考え方</li>
              <li>経営の形態（自ら経営している・親が経営している・農業法人に雇用されている）と、経営継承の予定</li>
              <li>住まい（親世帯との同居の有無）と、家事・育児・介護の分担</li>
              <li>繁忙期の時期と、旅行や帰省など休みの取り方</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KYOTEI_PDF} {...ext}>農林水産省 経営局「家族経営協定締結農家数について」（令和7年12月26日公表、令和7年3月31日現在）</a>、<a href={KYOTEI_URL} {...ext}>農林水産省「家族経営協定」</a>（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">農家の方との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所の会員に農業を営む方がどの程度在籍しているかについて、当サイトでは各社の会員構成を確認できていません。会員の職業や居住地の内訳は、相談所や加盟する連盟によって異なると考えられます。
            </p>
            <p>
              農業に従事している方、または農業を営む方との出会いを希望される場合は、無料相談の際に、希望する地域・職業の会員がどの程度いるか、地方在住の会員とのお見合いをどのように進めるか（オンラインお見合いの可否など）を質問することをおすすめします。料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/obihiro/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">帯広市・十勝の婚活支援</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/mikon-danjohi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">未婚者の男女比</Link>
            <Link href="/knowledge/keisatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">警察官とのお見合い・婚活</Link>
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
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
