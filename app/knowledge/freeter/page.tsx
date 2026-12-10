import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記・計算（2026-12-10 確認）。
// ・未婚率：総務省「令和4年就業構造基本調査」全国結果 第16表（男女、配偶関係、年齢、教育、従業者規模、従業上の地位・雇用形態・起業の有無別人口（有業者））。
//   教育＝「卒業者」・従業者規模＝「総数」の行で、「うち未婚」÷「総数」を当サイトが計算（2022年10月1日現在）。
// ・フリーター数：労働政策研究・研修機構「ユースフル労働統計2026」4.2（資料：総務省「労働力調査（詳細集計）」）。
//   総務省「労働力調査（詳細集計）」2025年平均 第I-A表から同じ定義で当サイトが再集計し、15〜24歳59万人・25〜34歳80万人と一致することを確認。
// ・結婚相談所の入会条件：各社公式サイト（2026-12-10 確認）。

const ESTAT_SHUGYO_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077274";
const ESTAT_LFS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040411336";
const JILPT_URL = "https://www.jil.go.jp/kokunai/statistics/kako/2026/documents/useful2026_04_p40_48.pdf";
const IBJM_FAQ_URL = "https://www.loungemembers.com/faq";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const MPRO_PRICE_URL = "https://prop-p.com/price/";
const KOMOCHI_FAQ_URL = "https://komochikon.jp/question";

// 第16表・卒業者・未婚率（当サイト計算）
const male = [
  { age: "20〜24歳", reg: "93.4%", non: "95.3%", part: "95.3%", arb: "96.1%" },
  { age: "25〜29歳", reg: "72.7%", non: "90.1%", part: "92.8%", arb: "93.6%" },
  { age: "30〜34歳", reg: "43.9%", non: "81.2%", part: "89.8%", arb: "89.9%" },
  { age: "35〜39歳", reg: "30.9%", non: "75.5%", part: "86.2%", arb: "82.3%" },
  { age: "40〜44歳", reg: "23.9%", non: "70.0%", part: "78.5%", arb: "77.6%" },
];

const female = [
  { age: "20〜24歳", reg: "94.7%", non: "90.8%", part: "77.4%", arb: "95.8%" },
  { age: "25〜29歳", reg: "72.9%", non: "62.5%", part: "37.7%", arb: "79.5%" },
  { age: "30〜34歳", reg: "45.1%", non: "36.7%", part: "20.4%", arb: "54.9%" },
  { age: "35〜39歳", reg: "35.1%", non: "22.8%", part: "13.7%", arb: "45.1%" },
  { age: "40〜44歳", reg: "30.0%", non: "15.8%", part: "9.3%", arb: "25.6%" },
];

const agencies = [
  {
    name: "IBJメンバーズ",
    href: "/review/ibj-members/",
    cond: "男性25〜44歳は店舗エリア・年齢別の年収基準（400万〜650万円以上、昨年度1年間の収入）。女性20〜39歳は年収250万円以上。基準に満たない場合でも資産3,000万円以上は対象。「男性のパートとアルバイトは対象外」と明記",
    doc: "収入証明書（昨年度の年収が確認できるもの）",
    url: IBJM_FAQ_URL,
  },
  {
    name: "エン婚活エージェント",
    href: "/review/en-konkatsu/",
    cond: "「定職に就いていて、安定した収入があること（男性の場合のみ）」",
    doc: "年収証明書（源泉徴収票・確定申告書・課税証明書など）。男性は必須、女性は収入のある方のみ",
    url: EN_FAQ_URL,
  },
  {
    name: "リングベル",
    href: "/review/ringbell/",
    cond: "男性は満20〜49歳で「年収500万円以上、かつ安定したご職業の方（収入証明書で確認）」。女性は満20〜39歳",
    doc: "収入証明書（男性は必須／女性は任意。女性も年収を公開する場合は必須）",
    url: RINGBELL_FAQ_URL,
  },
  {
    name: "マリッジプロ",
    href: "/review/marriage-pro/",
    cond: "料金ページに年収・雇用形態の条件の記載はありません",
    doc: "収入証明（前年度の源泉徴収票のコピー、自営業は確定申告書や納税証明書）。男性は必須、女性は任意（年収を公開する場合は提出）。勤務先確認書類（社員証・保険証など）も必要",
    url: MPRO_PRICE_URL,
  },
  {
    name: "子持ち婚",
    href: "/review/komochikon/",
    cond: "1人で子供を育てていることが条件。男性は「定職に就いている方」。女性に就業の条件はありません",
    doc: "年収証明書（源泉徴収票）は任意。身分証明書はお見合い開催日までに必須",
    url: KOMOCHI_FAQ_URL,
  },
];

export const metadata: Metadata = {
  title: "フリーターの婚活｜30代前半男性の未婚率はアルバイト89.9%・正規43.9%、結婚相談所5社の入会条件",
  description:
    "令和4年就業構造基本調査を当サイトで集計すると、30〜34歳男性（卒業者）の未婚率は正規の職員・従業員43.9%、アルバイト89.9%です。フリーター数139万人（2025年）の根拠と、結婚相談所5社の収入・雇用形態に関する入会条件を公式サイトで確認して整理しています。",
  alternates: { canonical: "/knowledge/freeter/" },
};

const faqs = [
  {
    q: "フリーターでも結婚相談所に入会できますか？",
    a: "相談所によって異なります。当サイトが2026年12月10日に公式サイトで確認したところ、IBJメンバーズは「男性のパートとアルバイトは対象外」と明記しており、エン婚活エージェントは男性に「定職に就いていて、安定した収入があること」、リングベルは男性に「年収500万円以上、かつ安定したご職業」を入会資格として求めています。一方、マリッジプロの料金ページには年収・雇用形態の条件の記載がありません。入会できるかどうかは、各社の公式サイトと無料相談でご確認ください。",
  },
  {
    q: "「フリーター」の定義を教えてください。",
    a: "公的統計で用いられる定義では、15〜34歳で、男性は卒業者、女性は卒業者で未婚の者のうち、(1)雇用者で勤め先での呼称が「パート・アルバイト」の者、(2)失業者で探している仕事の形態が「パート・アルバイト」の者、(3)非労働力人口で家事も通学もしていない「その他」の者のうち、就業内定しておらず希望する仕事の形態が「パート・アルバイト」の者をフリーターとしています（平成29年版労働経済白書の定義。労働政策研究・研修機構「ユースフル労働統計2026」に掲載）。この定義による2025年の人数は139万人です。",
  },
  {
    q: "収入証明書は何を提出すればよいですか？",
    a: "エン婚活エージェントは源泉徴収票・確定申告書・課税証明書などを挙げています。リングベルは源泉徴収票・確定申告書・所得証明書のほか、直近12ヶ月分の給与明細と賞与明細でも可とし、「給与明細数ヶ月分から計算した見込み年収は使えません」と案内しています（いずれも2026年12月10日確認）。複数の勤め先で働いている場合などに使える書類は相談所によって異なる可能性があるため、入会前にご確認ください。",
  },
  {
    q: "非正規で働く男性は結婚しにくいのですか？",
    a: "令和4年就業構造基本調査を当サイトで集計すると、30〜34歳の男性（卒業者）の未婚率は、正規の職員・従業員で43.9%、アルバイトで89.9%と差があります。ただし、この数値は2022年10月時点の雇用形態と配偶関係を同時に集計したもので、雇用形態が結婚のしやすさを決めていることを示すものではありません。結婚後に働き方を変えた人も含まれるため、目安としてご覧ください。",
  },
  {
    q: "女性のフリーターにも入会条件はありますか？",
    a: "当サイトが確認した5社のうち、女性に収入の条件を設けているのはIBJメンバーズ（年収250万円以上）です。エン婚活エージェントは女性の年収証明書を「収入のある方のみ」、リングベルとマリッジプロは女性の収入証明を任意としています（2026年12月10日確認）。年齢などほかの条件もあるため、各社の公式サイトでご確認ください。",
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
  headline: "フリーターの婚活｜雇用形態別の未婚率と、結婚相談所の収入・雇用形態に関する入会条件",
  description: "令和4年就業構造基本調査から当サイトが計算した雇用形態別の未婚率、労働力調査（詳細集計）によるフリーター数、結婚相談所5社の入会条件（公式サイト確認）を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/freeter/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "フリーターの婚活", item: "https://mu-su-bi-ba.com/knowledge/freeter/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeFreeter() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "フリーターの婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          フリーターの婚活｜雇用形態別の未婚率と、結婚相談所の収入・雇用形態に関する入会条件
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月10日（統計は同日に e-Stat と労働政策研究・研修機構の公表資料で、入会条件は同日に各社公式サイトで確認。未婚率は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚相談所を検討する場合は、まず男性の雇用形態・収入の条件と、収入証明書の扱いを確認することをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>公的統計の定義によるフリーター（15〜34歳）は、2025年平均で<strong>139万人</strong>です（15〜24歳59万人・25〜34歳80万人）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳の男性（卒業者）の未婚率は、正規の職員・従業員<strong>43.9%</strong>に対し、アルバイト<strong>89.9%</strong>です（令和4年就業構造基本調査から当サイトが計算・2022年10月時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した5社のうち、IBJメンバーズは<strong>男性のパート・アルバイトを入会の対象外</strong>としており、エン婚活エージェント・リングベル・子持ち婚も男性に定職や安定した職業を求めています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>男性の収入証明書は、確認した5社のうち4社で必須です。見込み年収ではなく、1年分の年収がわかる書類が求められます。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">フリーターの定義と人数（2025年平均）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「フリーター」は日常的に使われる言葉ですが、公的統計では次の定義で集計されています。年齢は15〜34歳で、男性は卒業者、女性は卒業者で未婚の者が対象です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>フリーターに含まれる人</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>働いている人（雇用者）</td><td className={td}>勤め先での呼称が「パート・アルバイト」の者</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>仕事を探している人（失業者）</td><td className={td}>探している仕事の形態が「パート・アルバイト」の者</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>働いておらず仕事も探していない人（非労働力人口）</td><td className={td}>家事も通学もしていない「その他」の者のうち、就業内定しておらず、希望する仕事の形態が「パート・アルバイト」の者</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              この定義による2025年のフリーター数は<strong>139万人</strong>で、年齢別には15〜24歳が59万人、25〜34歳が80万人です。フリーター数は2003年の217万人をピークに減少傾向にあります。なお、年齢以外の要件を満たす人は、35〜44歳で49万人、45〜54歳で52万人とされています。
            </p>
            <p>
              当サイトでも、総務省「労働力調査（詳細集計）」2025年平均の第I-A表から同じ定義で人数を合計し、15〜24歳59万人・25〜34歳80万人と一致することを確認しました（表の値は万人単位で四捨五入されているため、合計には端数の誤差が生じることがあります）。総務省はフリーター数そのものを公表資料の見出しとしては掲載していないため、本ページでは上記の定義にもとづく集計値として掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JILPT_URL} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「ユースフル労働統計2026」4.2 フリーター数、若年無業者数</a>（資料：総務省統計局「労働力調査（詳細集計）」。定義は平成29年版労働経済白書による）、<a href={ESTAT_LFS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省「労働力調査（詳細集計）」2025年平均 第I-A表（e-Stat）</a>。いずれも2026年12月10日確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">雇用形態別の未婚率（2022年10月1日現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              総務省「令和4年就業構造基本調査」には、働いている人（有業者）の人数を、男女・配偶関係・年齢・教育・雇用形態別に集計した表があります。当サイトでは、在学中の人を除くため「卒業者」の行を使い、雇用形態ごとに「うち未婚」の人数を総数で割って未婚率を計算しました。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性（卒業者）の未婚率</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>正規の職員・従業員</th><th className={th}>非正規の職員・従業員（計）</th><th className={th}>うちパート</th><th className={th}>うちアルバイト</th></tr></thead>
                <tbody>
                  {male.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.reg}</td><td className={td}>{r.non}</td><td className={td}>{r.part}</td><td className={td}>{r.arb}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性では、20代前半はどの雇用形態でも9割以上が未婚ですが、年齢が上がるにつれて差が広がります。30〜34歳では正規の職員・従業員の未婚率が43.9%であるのに対し、アルバイトは89.9%、40〜44歳では正規23.9%に対しアルバイト77.6%です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">女性（卒業者）の未婚率</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>正規の職員・従業員</th><th className={th}>非正規の職員・従業員（計）</th><th className={th}>うちパート</th><th className={th}>うちアルバイト</th></tr></thead>
                <tbody>
                  {female.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.reg}</td><td className={td}>{r.non}</td><td className={td}>{r.part}</td><td className={td}>{r.arb}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性では、パートの未婚率が低く（30〜34歳で20.4%）、アルバイトの未婚率は正規の職員・従業員より高い（同54.9%）という傾向が見られます。女性の場合、結婚や出産を機にパートなどへ働き方を変える人が含まれると考えられるため、男性とは数値の意味合いが異なる点にご留意ください。
            </p>
            <p>
              これらの数値は、調査時点の雇用形態と配偶関係を同時に集計したものです。雇用形態が結婚に影響していることを示すものではなく、結婚後に働き方を変えた人も含まれます。また、標本調査にもとづく推計値です。目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_SHUGYO_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省「令和4年就業構造基本調査」全国結果 第16表 男女、配偶関係、年齢、教育、従業者規模、従業上の地位・雇用形態・起業の有無別人口（有業者）（e-Stat）</a>（2022年10月1日現在。2026年12月10日確認）。教育「卒業者」・従業者規模「総数」の値から、未婚率を当サイトで計算しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の入会条件：収入・雇用形態の扱い（2026年12月10日確認）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでレビューしている相談所のうち、公式サイトで収入・雇用形態に関する入会条件または収入証明書の扱いを確認できた5社を下表にまとめました。記載は各社公式サイトの表現にもとづいています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>収入・雇用形態に関する入会条件</th><th className={th}>収入証明書の扱い</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={a.href} className="text-[#A08447] underline">{a.name}</Link><br /><a href={a.url} target="_blank" rel="noopener noreferrer" className="text-xs underline text-[#2C2C2C]/55">公式サイト</a></td>
                      <td className={td}>{a.cond}</td>
                      <td className={td}>{a.doc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              確認できた範囲では、男性に定職・安定した収入・年収基準のいずれかを求める相談所が多く、収入証明書も男性は必須とする相談所が大半でした。一方で、女性に年収の条件を設けていたのはIBJメンバーズ（年収250万円以上）のみでした。IBJなどの連盟全体で一律の収入条件があるかどうかは、当サイトでは公式の記載を確認できていません。上記以外の相談所については、各社の公式サイトでご確認ください。
            </p>
            <p>
              収入証明書については、リングベルが「給与明細数ヶ月分から計算した見込み年収は使えません」と案内しており、源泉徴収票・確定申告書・所得証明書、または直近12ヶ月分の給与明細と賞与明細を求めています。エン婚活エージェントも、個人事業主の方であっても年収証明書の提出が必要で、確定申告書や課税証明書に記載のない収入は年収に換算できないとしています。複数の勤め先で働いている場合や、勤め始めて1年未満の場合にどの書類が使えるかは、無料相談で具体的に確認されることをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJM_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJメンバーズ「よくあるご質問」</a>、<a href={EN_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">エン婚活エージェント「よくあるご質問」</a>、<a href={RINGBELL_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">リングベル「よくあるご質問」</a>、<a href={MPRO_PRICE_URL} target="_blank" rel="noopener noreferrer" className="underline">マリッジプロ「料金」</a>、<a href={KOMOCHI_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">子持ち婚「よくあるご質問」</a>（いずれも2026年12月10日確認）。条件は変更されることがあるため、最新の内容は各社公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所を検討する前に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所では、入会条件のほかに、入会金・月会費・成婚料などの費用がかかります。当サイトで24社の料金を調べた結果は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>にまとめています。入会から成婚までの手続きや必要書類の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>をご覧ください。
            </p>
            <p>
              また、お相手の年収条件を考える際の参考として、未婚男性の年収分布を統計で整理した<Link href="/knowledge/income-male-600/" className="text-[#A08447] underline">年収600万円の男性と婚活</Link>も掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-male-600/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収600万円の男性と婚活</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/nyukai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所は何歳から入会できるか</Link>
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
