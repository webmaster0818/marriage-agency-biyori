import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-11 確認）。
// ・仏教系の教師数（男女別）・寺院数：文化庁「宗教年鑑 令和7年版」第2表⑴ 系統別（34〜35頁、令和6年12月31日現在）、同「令和7年の宗教統計調査の結果」（概要）
// ・仏教系の系統別（天台系・真言系・浄土系・禅系・日蓮系）の教師数：同 第4表⑴ 文部科学大臣所轄宗教法人（51頁）。男性の割合は当サイトによる計算。
// ・新しい仏教教団の説明（真言系・日蓮系）：同 第1部 2「仏教と仏教系の諸教団」（15〜16頁）
// ・宗教家の就業者数・男女・年齢・平均年齢：令和2年国勢調査 抽出詳細集計 第9-1表（職業小分類「201 宗教家」・全国）
// ・従業上の地位：同 第10表（職業小分類「201 宗教家」・全国）
// ・未婚者の割合：同 第7表（総数・未婚・配偶関係「不詳」）、職業中分類「20 宗教家」。分母は総数−配偶関係不詳。割合は当サイトによる計算。
//   中分類「20 宗教家」は小分類「201 宗教家」1項目のみで構成されるため、宗教家全体の値になる（仏教の僧侶だけは区別できない）。
// ・宗教家の定義・内容例示：総務省統計局「令和2年国勢調査に用いる職業分類」41頁。複数の仕事がある場合の扱い：同「ユーザーズガイド Ⅲ 用語の解説」（職業）
// ・坊守・寺族：浄土真宗本願寺派「寺族規程」（平成16年宗則第11号、令和5年2月16日施行）第3条〜第5条、真宗大谷派 公式サイト「寺族関係」（坊守・僧侶の改姓）、
//   真宗大谷派宗憲（1981年宗達第3号・1986年改正、公式サイト掲載PDF）第75条。その他の宗派の規程は公式の条文を確認できていない。
// ・宗教法人：宗教法人法 第2条・第4条・第12条・第18条（e-Gov法令検索）。同法の全文に「婚姻」「配偶者」の語は無い（当サイトが全文検索で確認）。
// ・当サイトの相談所DB（data-agencies-*.json・data-area-agencies.json）に店舗名に「僧」「住職」を含む相談所は無し。寺院が運営すると公式サイトに記載のある相談所が1件（2026-12-11 確認）。

const NENKAN_URL = "https://www.bunka.go.jp/tokei_hakusho_shuppan/hakusho_nenjihokokusho/shukyo_nenkan/pdf/r07nenkan.pdf";
const NENKAN_GAIYO_URL = "https://www.bunka.go.jp/tokei_hakusho_shuppan/hakusho_nenjihokokusho/shukyo_nenkan/pdf/r07nenkan_gaiyo.pdf";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const OCC_CLASS_URL = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf";
const CENSUS_GUIDE_URL = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/ug_03.pdf";
const HONGWANJI_JIZOKU_URL = "https://www.hongwanji.or.jp/info/reiki_int/reiki_honbun/x034RG00000297.html";
const OTANI_JIZOKU_URL = "https://www.higashihonganji.or.jp/ohtaniha/jizoku/";
const OTANI_SHUKEN_URL = "https://www.higashihonganji.or.jp/assets/pdf/about/history/data01.pdf";
const SHUKYO_HOJIN_LAW_URL = "https://laws.e-gov.go.jp/law/326AC0000000126";

const kyoshi = [
  { item: "仏教系", all: "359,390人", m: "164,547人", f: "194,843人", mr: "45.8%" },
  { item: "神道系", all: "64,491人", m: "41,022人", f: "23,469人", mr: "63.6%" },
  { item: "キリスト教系", all: "35,511人", m: "30,846人", f: "4,665人", mr: "86.9%" },
  { item: "諸教", all: "182,175人", m: "70,665人", f: "111,510人", mr: "38.8%" },
  { item: "合計", all: "641,567人", m: "307,080人", f: "334,487人", mr: "47.9%" },
];

const keitou = [
  { item: "浄土系", all: "62,846人", m: "48,279人", f: "14,567人", mr: "76.8%" },
  { item: "禅系", all: "21,275人", m: "20,613人", f: "662人", mr: "96.9%" },
  { item: "天台系", all: "17,521人", m: "8,750人", f: "8,771人", mr: "49.9%" },
  { item: "真言系", all: "132,152人", m: "38,696人", f: "93,456人", mr: "29.3%" },
  { item: "日蓮系", all: "96,397人", m: "33,002人", f: "63,395人", mr: "34.2%" },
];

const byAge = [
  { age: "20〜29歳", all: "4,370人", m: "3,640人", f: "730人", fr: "16.7%" },
  { age: "30〜39歳", all: "11,230人", m: "10,010人", f: "1,210人", fr: "10.8%" },
  { age: "40〜49歳", all: "17,890人", m: "15,580人", f: "2,310人", fr: "12.9%" },
  { age: "50〜59歳", all: "19,190人", m: "16,490人", f: "2,700人", fr: "14.1%" },
  { age: "60〜69歳", all: "22,390人", m: "19,080人", f: "3,320人", fr: "14.8%" },
  { age: "70歳以上", all: "25,250人", m: "21,200人", f: "4,020人", fr: "15.9%" },
  { age: "総数（15歳以上）", all: "100,390人", m: "86,070人", f: "14,330人", fr: "14.3%" },
];

const byStatus = [
  { item: "役員", all: "42,600人", m: "39,890人", f: "2,720人" },
  { item: "雇用者", all: "36,880人", m: "28,450人", f: "8,430人" },
  { item: "雇人のない業主", all: "12,580人", m: "11,290人", f: "1,290人" },
  { item: "雇人のある業主", all: "4,190人", m: "3,980人", f: "210人" },
  { item: "家族従業者", all: "3,410人", m: "1,890人", f: "1,520人" },
  { item: "従業上の地位「不詳」", all: "720人", m: "570人", f: "160人" },
];

const mikon = [
  { age: "25〜29歳", mS: "73.4%", mAll: "71.9%", fS: "79.2%", fAll: "69.1%" },
  { age: "30〜34歳", mS: "50.5%", mAll: "45.7%", fS: "44.4%", fAll: "41.8%" },
  { age: "35〜39歳", mS: "32.6%", mAll: "32.2%", fS: "19.4%", fAll: "27.8%" },
  { age: "40〜44歳", mS: "20.4%", mAll: "26.6%", fS: "19.1%", fAll: "21.5%" },
];

export const metadata: Metadata = {
  title: "僧侶（お坊さん）との結婚｜仏教系の教師は35.9万人、30代の男性宗教家の未婚率と坊守・寺族の規程を確認",
  description:
    "文化庁の宗教年鑑（令和7年版）では仏教系の教師は359,390人です。令和2年国勢調査の宗教家の人数・年齢・働き方と30代の未婚率、浄土真宗2派の坊守・寺族の規程を一次資料で整理しています。",
  alternates: { canonical: "/knowledge/souryo/" },
};

const faqs = [
  {
    q: "僧侶（お坊さん）は全国に何人いますか？",
    a: "文化庁の宗教年鑑（令和7年版）によると、2024年12月31日現在の仏教系の教師は359,390人（男性164,547人、女性194,843人）です。教師は各宗教団体が定める教師資格を持つ人で、団体に共通する基準はありません。また、令和2年国勢調査で職業が「宗教家」に分類された就業者は100,390人（男性86,070人、女性14,330人）で、この区分には神職や牧師なども含まれます。仏教の僧侶だけを数えた公的統計は、当サイトでは確認できていません。",
  },
  {
    q: "僧侶は結婚できるのですか？",
    a: "宗教法人法には「婚姻」「配偶者」について定めた規定はありません（当サイトが全文を検索して確認）。宗派の規程では、浄土真宗本願寺派の寺族規程が住職の配偶者などを「坊守」と定め、真宗大谷派も住職の配偶者を「坊守」と称すると公式サイトで説明しており、住職に配偶者がいることを前提とした定めがあります。その他の宗派の戒律や規程については、当サイトでは公式の条文を確認できていないため、お相手の所属する宗派の考え方を直接ご確認ください。",
  },
  {
    q: "僧侶と結婚すると、お寺の仕事をする必要がありますか？",
    a: "宗派の規程によって異なります。浄土真宗本願寺派の寺族規程では、坊守は「住職と協働し、寺院の持続的な発展に努める」とされ、坊守式を受けること、その前に所定の研修を経ることが定められています（第4条）。真宗大谷派では、住職の配偶者は坊守として得度式を受け、坊守籍簿に登録する必要があると公式サイトで案内しています。どこまでの役割を担うかは寺院ごとの事情にもよるため、交際の段階でお相手とご家族に確認されることをおすすめします。",
  },
  {
    q: "僧侶の未婚率はわかりますか？",
    a: "令和2年国勢調査で配偶関係と職業を組み合わせた表は職業中分類までですが、中分類「宗教家」は小分類「宗教家」と同じ範囲のため、宗教家全体の未婚者の割合は算出できます。配偶関係が不詳の人を除いて当サイトが計算すると、宗教家の男性は30〜34歳で50.5%、35〜39歳で32.6%、40〜44歳で20.4%で、同年代の男性就業者全体（45.7%、32.2%、26.6%）と比べて30代前半はやや高く、40代前半は低くなっています。ただし神職・牧師なども含む値で、仏教の僧侶だけの未婚率ではありません。",
  },
  {
    q: "僧侶と出会える結婚相談所はありますか？",
    a: "当サイトの相談所データベースには、店舗名に「僧侶」「住職」を含む相談所は掲載されていません（2026年12月11日確認）。寺院が運営していると公式サイトに記載している相談所は1件（名古屋市）ありますが、僧侶の会員がどの程度在籍しているかは確認できていません。無料相談の際に、希望する職業の会員の状況と、職業をどのような書類で確認しているかをお問い合わせいただくことをおすすめします。",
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
  headline: "僧侶（お坊さん）との結婚｜僧侶の人数・年齢と未婚率、坊守・寺族の規程、婚活で確認したいこと",
  description: "文化庁「宗教年鑑」の仏教系の教師数（男女別）、令和2年国勢調査の宗教家の就業者数・年齢・従業上の地位・未婚者の割合、浄土真宗本願寺派・真宗大谷派の坊守・寺族の規程、宗教法人法の定めを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/souryo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "僧侶（お坊さん）との結婚", item: "https://mu-su-bi-ba.com/knowledge/souryo/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeSouryo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "僧侶（お坊さん）との結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          僧侶（お坊さん）との結婚｜僧侶の人数・年齢と未婚率、坊守・寺族の規程、婚活で確認したいこと
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（人数は同日に文化庁「宗教年鑑」令和7年版・令和2年国勢調査（e-Stat）、坊守・寺族は浄土真宗本願寺派・真宗大谷派の公式サイト、法令はe-Gov法令検索で確認。割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />僧侶との結婚では、お相手の宗派と、配偶者が寺院でどのような立場になるかを早めに確認することをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>仏教系の教師は<strong>359,390人</strong>（男性164,547人・女性194,843人）、仏教系の寺院は76,332です（文化庁「宗教年鑑」令和7年版、2024年12月31日現在）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査で職業が「宗教家」（僧侶のほか神職・牧師なども含む）の就業者は100,390人で、<strong>30〜39歳の男性は10,010人</strong>、平均年齢は57.6歳です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>宗教家の男性の未婚者の割合は、30〜34歳で<strong>50.5%</strong>、35〜39歳で32.6%です（配偶関係不詳を除いて当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>浄土真宗本願寺派・真宗大谷派では、住職の配偶者を<strong>「坊守」</strong>と定め、坊守式や得度式、名簿への登録などを求めています。宗派によって定めが異なるため、お相手の宗派の扱いを確認する必要があります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">僧侶の人数：宗教年鑑の「教師」数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              文化庁は毎年、宗教法人数・教師数・信者数などを調べる宗教統計調査を行い、「宗教年鑑」として公表しています。宗教年鑑の「教師」は、それぞれの宗教団体が決める教師資格を持つ人で、団体に共通する基準はなく、各団体が教師と考える人の数が掲載されています。そのため、教師数は「僧侶の人数」と完全に一致するものではありませんが、仏教系の宗教者の規模を知る目安になります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>系統</th><th className={th}>教師数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>男性の割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {kyoshi.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.mr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              仏教系の教師は359,390人で、全教師の56.0%を占めます（当サイトによる計算）。前回調査（2023年12月31日現在）の348,804人から10,586人増えています。仏教系の寺院（宗教法人でないものを含む）は76,332で、そのうち宗教法人の寺院は75,113です。
            </p>
            <p>
              仏教系全体では女性の教師が男性より多くなっていますが、系統別にみると状況は大きく異なります。文部科学大臣所轄の包括宗教法人に属する団体について、系統別の教師数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>系統</th><th className={th}>教師数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>男性の割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {keitou.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.mr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              浄土系では76.8%、禅系では96.9%が男性の教師です。一方、真言系と日蓮系では女性の教師が多数を占めます。宗教年鑑は、真言系の主な教団として真如苑・辯天宗などを挙げ、日蓮系には「新宗教団体が非常に多い」と説明しており、系統の数値にはこうした近代以降に設立された教団も含まれます。寺院の住職を想定する場合と、教団の教師を想定する場合とでは、男女の構成が異なる点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NENKAN_URL} target="_blank" rel="noopener noreferrer" className="underline">文化庁「宗教年鑑 令和7年版」</a> 第2表 全国社寺教会等宗教団体・教師・信者数 ⑴系統別（34〜35頁）、第4表 包括宗教団体の被包括宗教団体・教師・信者数 ⑴文部科学大臣所轄宗教法人（51頁）、第1部 2「仏教と仏教系の諸教団」（15〜16頁）、<a href={NENKAN_GAIYO_URL} target="_blank" rel="noopener noreferrer" className="underline">文化庁「令和7年の宗教統計調査の結果」</a>（いずれも2024年12月31日現在、2026年12月11日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別・男女別の人数（令和2年国勢調査「宗教家」）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              宗教年鑑には年齢別の人数が掲載されていないため、令和2年国勢調査（抽出詳細集計）の職業小分類「宗教家」を使います。この区分は、神道・仏教・キリスト教またはその他の宗教の布教、伝道、法要、式典などの祭式の執行などに従事する人で、住職・副住職・僧侶のほか、宮司・神主・牧師・神父なども含みます。また、国勢調査では仕事が二つ以上ある場合、主に従事した仕事で職業を分類するため、会社員などと兼業していて主な仕事が宗教家でない人は含まれません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {byAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢階級は、統計表の5歳階級を当サイトが10歳ごとに合算したものです（総数には15〜19歳の90人を含みます）。統計表は10人単位で表章されており、抽出による標本誤差を含むため、合計は総数と一致しない場合があります。
            </p>
            <p>
              平均年齢は57.6歳（男性57.4歳、女性58.9歳）で、60歳以上が47,640人と全体の47.5%を占めます（当サイトによる計算）。宗教家の85.7%は男性で、婚活の対象となりやすい30〜39歳では男性10,010人、女性1,210人です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数…及び平均年齢</a>（職業小分類「201 宗教家」・全国）、<a href={OCC_CLASS_URL} target="_blank" rel="noopener noreferrer" className="underline">同「令和2年国勢調査に用いる職業分類」</a>（41頁）、<a href={CENSUS_GUIDE_URL} target="_blank" rel="noopener noreferrer" className="underline">同「ユーザーズガイド Ⅲ 国勢調査の結果で用いる用語の解説」</a>（職業）（いずれも2026年12月11日確認）。割合・10歳階級の人数は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">働き方：「役員」が4割強</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同じ国勢調査で、宗教家の就業者を従業上の地位別にみると次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>従業上の地位</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  {byStatus.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も多いのは「役員」で全体の42.4%、次いで「雇用者」が36.7%、業主（雇人のある業主と雇人のない業主の合計）が16.7%です。男性では役員が46.3%と最も多く、女性では雇用者が58.8%と最も多くなっています。女性は家族従業者の割合（10.6%）も男性（2.2%）より高くなっています（いずれも当サイトによる計算）。
            </p>
            <p>
              宗教法人法は、宗教法人に3人以上の責任役員を置き、そのうち1人を代表役員とすることを定めています（第18条）。代表役員の資格や任免は各宗教法人の規則で定めることとされており（第12条）、たとえば真宗大谷派の宗憲は、普通寺院の住職が宗教法人たる寺院の代表役員となると定めています（第75条）。国勢調査の「役員」には、このように寺院の役員として働く人が含まれている可能性がありますが、統計表からは内訳はわかりません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（職業小分類「201 宗教家」・全国）、<a href={SHUKYO_HOJIN_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">宗教法人法（e-Gov法令検索）</a> 第12条・第18条、<a href={OTANI_SHUKEN_URL} target="_blank" rel="noopener noreferrer" className="underline">真宗大谷派宗憲</a>（1981年宗達第3号・1986年改正、同派公式サイト掲載）第75条（いずれも2026年12月11日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">住職の配偶者の位置づけ（坊守・寺族の規程）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              住職の家族の位置づけは、国の法令ではなく各宗派の規程で定められています。宗教法人法には「婚姻」「配偶者」について定めた規定はありません（当サイトが全文を検索して確認）。当サイトが公式の条文・説明を確認できた2つの宗派の定めは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>宗派</th><th className={th}>項目</th><th className={th}>規程・公式サイトの定め</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>浄土真宗本願寺派</td><td className={td}>寺族</td><td className={td}>住職または住職であった者と同じ戸籍にある者などで、寺院備付の寺族名簿に登録された者（寺族規程 第3条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>浄土真宗本願寺派</td><td className={td}>坊守</td><td className={td}>寺族のうち、住職の配偶者および住職であった者の配偶者、または住職が適当と認めた20歳以上の寺族で、坊守名簿に登録された者。住職と協働し、寺院の持続的な発展に努める。所定の研修を経て坊守式を受けなければならない（同 第4条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>浄土真宗本願寺派</td><td className={td}>寺族代表者</td><td className={td}>寺院に1人置き、坊守または責任役員の過半数の同意を得た20歳以上の寺族から選ぶ。住職の任命申請などへの同意を行う（同 第5条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>真宗大谷派</td><td className={td}>坊守</td><td className={td}>住職（教会主管者）の配偶者は「坊守」と称し、住職とともに門徒の教化に携わるため得度式を受け、寺院の興隆発展に努める。申請により坊守籍簿に登録する必要がある（同派公式サイト「寺族関係」）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>真宗大谷派</td><td className={td}>僧侶の改姓</td><td className={td}>僧侶が結婚等により姓・名を改めた場合は、改姓（名）届を提出する（同）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このように、浄土真宗の2派では住職の配偶者が「坊守」として寺院の運営や教化に関わることが規程上想定されており、得度式・坊守式や研修、名簿への登録といった手続きがあります。結婚後に寺院へ入る場合、配偶者にも一定の役割や手続きが求められる可能性があるため、交際の段階でお相手とご家族に確認しておくことをおすすめします。
            </p>
            <p>
              曹洞宗・浄土宗・天台宗・真言宗・日蓮宗など、その他の宗派の寺族に関する規程については、当サイトでは公式の条文を確認できていません（2026年12月11日時点）。宗派ごとに定めや慣行が異なると考えられるため、お相手の所属する宗派・寺院の扱いを直接ご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HONGWANJI_JIZOKU_URL} target="_blank" rel="noopener noreferrer" className="underline">浄土真宗本願寺派「寺族規程」</a>（平成16年宗則第11号、令和5年2月16日施行）第3条〜第5条、<a href={OTANI_JIZOKU_URL} target="_blank" rel="noopener noreferrer" className="underline">真宗大谷派（東本願寺）「寺族関係」</a>（僧侶の改姓・坊守）、<a href={SHUKYO_HOJIN_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">宗教法人法（e-Gov法令検索）</a>（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宗教家の未婚率（公表統計で確認できる範囲）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計で配偶関係と職業を組み合わせた第7表は、職業中分類までの表です。中分類「宗教家」は小分類「宗教家」1項目のみで構成されているため、宗教家全体の未婚者の割合は算出できます。ただし、僧侶・神職・牧師などを区別することはできないため、仏教の僧侶だけの未婚率はわかりません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性（宗教家）</th><th className={th}>男性（就業者全体）</th><th className={th}>女性（宗教家）</th><th className={th}>女性（就業者全体）</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.mS}</td><td className={td}>{r.mAll}</td><td className={td}>{r.fS}</td><td className={td}>{r.fAll}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              割合は、配偶関係が不詳の人を除いた就業者数に占める未婚者の割合として当サイトが計算したものです。宗教家の男性は、20代後半・30代前半では就業者全体よりやや高く、30代後半はほぼ同じ、40代前半は低くなっています。女性の宗教家は各年齢の人数が数百人程度と少なく、抽出による誤差の影響が大きいため、目安としてご覧ください。
            </p>
            <p>
              年齢別の未婚率や平均初婚年齢は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで紹介しています。家業の承継と結婚が関わる職業として<Link href="/knowledge/nouka/" className="text-[#A08447] underline">農家の結婚と婚活</Link>のページも、同じ統計で職業別に整理した<Link href="/knowledge/zeirishi/" className="text-[#A08447] underline">税理士との婚活</Link>・<Link href="/knowledge/keisatsu/" className="text-[#A08447] underline">警察官とのお見合い・婚活</Link>のページもあわせてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>）（職業中分類「20 宗教家」・全国、2026年12月11日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">僧侶との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認したいこと</th><th className={th}>理由（本ページの統計・規程との関係）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所属する宗派と、配偶者に求められる手続き・役割</td><td className={td}>本願寺派・大谷派では坊守の登録や坊守式・得度式、研修が定められており、宗派によって定めが異なるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>住職か、副住職・寺院勤務か、他の仕事との兼業か</td><td className={td}>宗教家の就業者は役員42.4%・雇用者36.7%・業主16.7%と働き方が分かれ、立場によって生活が異なると考えられるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>寺院の後継の予定と、ご家族との同居の有無</td><td className={td}>本願寺派の寺族規程では寺族代表者が住職の任命申請への同意を行うなど、家族が寺院の運営に関わる定めがあるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ご自身の信仰や宗教行事への関わり方</td><td className={td}>坊守は住職と協働し、門徒の教化に携わるものと定められている宗派があるため</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              これらは統計や規程から考えられる一般的な確認事項です。実際の役割や生活は寺院の規模や地域、ご家族の事情によって異なるため、交際の段階でお相手と率直に話し合うことをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">僧侶との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「僧侶」「住職」を含む相談所は掲載されていません。寺院が運営していると公式サイトに記載している相談所は1件（名古屋市）ありますが、僧侶の会員がどの程度在籍しているか、僧侶との縁組を専門としているかは確認できていません（いずれも2026年12月11日確認）。
            </p>
            <p>
              僧侶との出会いを希望される場合は、無料相談の際に、希望する職業の会員がどの程度いるか、職業をどのような書類で確認しているかを質問することをおすすめします。相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員との婚活・お見合い</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後の結婚と成婚料</Link>
            <Link href="/knowledge/nouka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">農家の結婚と婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/knowledge/keisatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">警察官とのお見合い・婚活</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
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
