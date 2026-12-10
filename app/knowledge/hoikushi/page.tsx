import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-11 確認）。
// ・保育士の就業者数・男女別・平均年齢：令和2年国勢調査 抽出詳細集計 第9-1表（職業小分類「163_保育士」、全国）
// ・未婚率：同 第7表（配偶関係×職業は中分類まで）。中分類「16_社会福祉専門職業従事者」と就業者総数の「未婚」÷（「総数（配偶関係）」−配偶関係「不詳」）を当サイトが計算。
//   保育士が中分類に占める割合（総数54.3%・女性63.4%・男性10.1%）も第9-1表から当サイトが計算。
// ・賃金：令和7年賃金構造基本統計調査（職種）第1表（職種小分類「保育士」、企業規模計10人以上、男女計・男・女）、第16表（職種特掲「保育士」、年齢階級別）
//   年収の目安（きまって支給する現金給与額×12＋年間賞与その他特別給与額）、男性の割合は当サイトによる計算。
// ・保育士登録者数・従事者数・有効求人倍率：こども家庭庁「保育人材の確保のための総合的な対策」【令和8年3月版】
// ・かぎしっぽ園：当サイト相談所DB（data-agencies-saitama.json、2026-09-02取得）と公式サイトのページタイトル・meta description（2026-12-11確認）

const CFA_PDF =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/e4b817c9-5282-4ccc-b0d5-ce15d7b5018c/68b815a7/20260401_policies_hoiku_212.pdf";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";
const WAGE_T16_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421131&fileKind=4";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const KAGI_URL = "https://kagishippo1150.com/";

const census = [
  { item: "総数", n: "634,080人", r: "100.0%", age: "41.7歳" },
  { item: "男性", n: "19,930人", r: "3.1%", age: "34.6歳" },
  { item: "女性", n: "614,150人", r: "96.9%", age: "41.9歳" },
];

const mikonF = [
  { age: "25〜29歳", sw: "65.5%", all: "69.1%" },
  { age: "30〜34歳", sw: "34.7%", all: "41.8%" },
  { age: "35〜39歳", sw: "22.1%", all: "27.8%" },
  { age: "40〜44歳", sw: "16.0%", all: "21.5%" },
];

const mikonM = [
  { age: "25〜29歳", sw: "67.7%", all: "71.9%" },
  { age: "30〜34歳", sw: "38.0%", all: "45.7%" },
  { age: "35〜39歳", sw: "23.4%", all: "32.2%" },
  { age: "40〜44歳", sw: "17.8%", all: "26.6%" },
];

const wage = [
  { item: "男女計", age: "40.3歳", years: "9.1年", kimatte: "28万5,700円", shotei: "27万9,200円", bonus: "84万7,900円", annual: "約427.6万円" },
  { item: "男性", age: "34.3歳", years: "7.3年", kimatte: "30万300円", shotei: "29万2,200円", bonus: "90万1,100円", annual: "約450.5万円" },
  { item: "女性", age: "40.6歳", years: "9.2年", kimatte: "28万5,000円", shotei: "27万8,600円", bonus: "84万5,500円", annual: "約426.6万円" },
];

const wageAge = [
  { age: "20〜24歳", f: "24万3,000円／51万3,600円", m: "24万4,700円／49万6,200円" },
  { age: "25〜29歳", f: "26万3,100円／76万4,100円", m: "26万8,600円／74万6,900円" },
  { age: "30〜34歳", f: "27万7,200円／79万3,700円", m: "29万4,300円／95万500円" },
  { age: "35〜39歳", f: "27万9,500円／82万2,200円", m: "30万3,400円／113万3,200円" },
  { age: "40〜44歳", f: "29万400円／96万3,300円", m: "32万1,300円／130万9,500円" },
];

export const metadata: Metadata = {
  title: "保育士は結婚できない？国勢調査の未婚率・女性96.9%の職場・年収の目安で確認",
  description:
    "令和2年国勢調査では保育士の96.9%が女性で、保育士を含む社会福祉専門職の30〜34歳女性の未婚率は34.7%と、就業者全体（41.8%）を下回っています。令和7年賃金構造基本統計調査の年収の目安と、婚活で確認したいことを整理しています。",
  alternates: { canonical: "/knowledge/hoikushi/" },
};

const faqs = [
  {
    q: "保育士は結婚できないというのは本当ですか？",
    a: "公表統計で確認できる範囲では、そのような傾向は確認できません。令和2年国勢調査の配偶関係と職業を組み合わせた表は職業中分類までのため、保育士だけの未婚率は算出できませんが、保育士を含む中分類「社会福祉専門職業従事者」の女性の未婚率は、30〜34歳で34.7%と就業者全体の女性（41.8%）より低く、25〜44歳の各年齢階級でも就業者全体を下回っています（当サイトによる計算）。ただし、この中分類には保育士以外の職業も含まれるため、目安としてご覧ください。",
  },
  {
    q: "保育士の男女比はどのくらいですか？",
    a: "令和2年国勢調査（抽出詳細集計）では、保育士として働く人は634,080人で、男性19,930人（3.1%）、女性614,150人（96.9%）です。令和7年賃金構造基本統計調査（企業規模10人以上）でも、保育士の労働者に占める男性の割合は4.4%です（当サイトによる計算）。職場で異性と知り合う機会は、他の職業と比べて限られると考えられます。",
  },
  {
    q: "保育士の年収はどのくらいですか？",
    a: "令和7年賃金構造基本統計調査では、保育士（男女計、企業規模10人以上）のきまって支給する現金給与額は月28万5,700円、年間賞与その他特別給与額は84万7,900円です。これをもとに当サイトで計算した年収の目安は約427.6万円（男性約450.5万円、女性約426.6万円）です。勤務先の規模や地域、経験年数によって差があります。",
  },
  {
    q: "保育士の資格を持っている人は何人いますか？",
    a: "こども家庭庁の資料によると、2024年10月1日現在の保育士登録者数は約191万人（1,905千人）、社会福祉施設等の従事者数は約68万人（675千人）です。社会福祉施設等で従事していない約123万人には、幼稚園や認可外保育施設に勤務する人や、資格喪失の届出がされていない人も含まれるとされています。",
  },
  {
    q: "保育士専門の結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「保育士」を含む相談所が1件（埼玉県朝霞市のかぎしっぽ園）掲載されています。同所の公式サイトでは、保育士専門の結婚相談所であること、元保育士の婚活カウンセラーが対応すること、IBJ正規加盟店であることが案内されています（2026年12月11日確認）。料金や会員の状況は無料面談で直接ご確認ください。",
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
  headline: "保育士は結婚できない？国勢調査で見る未婚率・男女比と、年収の目安・婚活で確認したいこと",
  description: "令和2年国勢調査の保育士の就業者数・男女比と社会福祉専門職の未婚率、令和7年賃金構造基本統計調査の保育士の賃金、こども家庭庁の保育士登録者数を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hoikushi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "保育士の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/hoikushi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeHoikushi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "保育士の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          保育士は結婚できない？国勢調査で見る未婚率・男女比と、年収の目安・婚活で確認したいこと
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（人数・未婚率は同日に令和2年国勢調査、賃金は令和7年賃金構造基本統計調査、登録者数はこども家庭庁の資料で確認。未婚率・年収の目安・割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、保育士を含む職業の未婚率は就業者全体より低く、「結婚できない」傾向は確認できません。課題は職場での出会いの少なさと考えられます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>保育士を含む「社会福祉専門職業従事者」の女性の未婚率は、<strong>30〜34歳で34.7%</strong>と、就業者全体の女性（41.8%）より低くなっています（令和2年国勢調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>保育士として働く人は634,080人で、<strong>女性が96.9%</strong>を占めます（令和2年国勢調査）。職場で異性と知り合う機会は限られると考えられます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年賃金構造基本統計調査による保育士の年収の目安は<strong>約427.6万円</strong>（男女計、当サイトによる計算）、平均年齢は40.3歳、平均勤続年数は9.1年です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>保育士の有効求人倍率は3.10倍（2025年10月、全職種平均1.20倍）と、求人が多い状況です（こども家庭庁）。結婚に伴う転居後の再就職を考える際の目安になります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">保育士の人数と男女比（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計では、職業小分類「保育士」の就業者数と平均年齢が男女別に公表されています。男女の割合は当サイトが計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>就業者数</th><th className={th}>割合（当サイト計算）</th><th className={th}>平均年齢</th></tr></thead>
                <tbody>
                  {census.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td><td className={td}>{r.age}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              保育士の約97%が女性で、男性の保育士は約2万人です。男性の平均年齢は34.6歳と、女性（41.9歳）より7歳ほど若くなっています。保育所などの職場では同僚の大半が女性となるため、職場内で異性と知り合う機会は、男女比の偏りが小さい職業と比べて少ないと考えられます。
            </p>
            <p>
              また、こども家庭庁の資料によると、2024年10月1日現在の保育士登録者数は1,905千人（約191万人）、社会福祉施設等に従事する保育士は675千人（約68万人）です。社会福祉施設等で従事していない1,230千人には、認可外保育施設や幼稚園に勤務する人、死亡に伴う資格喪失の届出がされていない人も含まれると注記されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数…及び平均年齢（全国）、<a href={CFA_PDF} target="_blank" rel="noopener noreferrer" className="underline">こども家庭庁「保育人材の確保のための総合的な対策」【令和8年3月版】</a>「保育士の登録者数と従事者数の推移」（いずれも2026年12月11日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">保育士を含む職業の未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国勢調査で配偶関係と職業を組み合わせた表（抽出詳細集計 第7表）は、職業中分類までの集計です。保育士は中分類「社会福祉専門職業従事者」に含まれ、この中分類の就業者1,166,790人のうち保育士は54.3%（女性では63.4%）を占めます（当サイトによる計算）。保育士だけの未婚率は算出できないため、本ページではこの中分類の未婚率を目安として掲載します。
            </p>
            <p className="font-medium text-[#2C2C2C]">女性の未婚率（年齢階級別）</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>社会福祉専門職業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonF.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.sw}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-medium text-[#2C2C2C]">男性の未婚率（年齢階級別・参考）</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>社会福祉専門職業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonM.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.sw}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性では、25〜44歳のどの年齢階級でも、社会福祉専門職業従事者の未婚率は就業者全体を下回っています。30〜34歳では34.7%と、就業者全体（41.8%）より7.1ポイント低い水準です。公表統計で確認できる範囲では、保育士を含む職業の未婚率が高いという傾向は見られません。
            </p>
            <p>
              男性の表も同様の傾向ですが、この中分類の男性のうち保育士は10.1%にとどまり、多くは保育士以外の社会福祉の専門職です。男性保育士の未婚率の目安としては参考程度にご覧ください。なお、未婚率は配偶関係が不詳の人を除いて計算しています（「未婚」÷（「総数（配偶関係）」−配偶関係「不詳」））。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（15歳以上）の「総数（配偶関係）」「未婚」「配偶関係「不詳」」（全国・従業上の地位総数）、第9-1表（2026年12月11日確認）。未婚率と保育士の占める割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">保育士の賃金と働き方（令和7年賃金構造基本統計調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の賃金構造基本統計調査（令和7年）では、職種「保育士」の賃金が男女別に公表されています（企業規模10人以上、短時間労働者を除く）。年収の目安は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」で当サイトが計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>平均年齢</th><th className={th}>勤続年数</th><th className={th}>きまって支給する現金給与額（月）</th><th className={th}>うち所定内給与額</th><th className={th}>年間賞与等</th><th className={th}>年収の目安（当サイト計算）</th></tr></thead>
                <tbody>
                  {wage.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.age}</td><td className={td}>{r.years}</td><td className={td}>{r.kimatte}</td><td className={td}>{r.shotei}</td><td className={td}>{r.bonus}</td><td className={td}>{r.annual}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              月の所定内実労働時間は163時間、超過実労働時間は3時間です（男女計）。同調査の保育士の労働者に占める男性の割合は4.4%（当サイトによる計算）で、国勢調査と同じく大半が女性です。
            </p>
            <p className="font-medium text-[#2C2C2C]">年齢階級別の所定内給与額（月）／年間賞与等</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>女性</th><th className={th}>男性</th></tr></thead>
                <tbody>
                  {wageAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.f}</td><td className={td}>{r.m}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の保育士は集計の対象となった人数が少なく（30〜34歳で推計2,350人など）、年齢階級別の値は振れが大きい可能性があります。女性の所定内給与額は、25〜29歳の26万3,100円から40〜44歳の29万400円まで緩やかに上がっています。
            </p>
            <p>
              こども家庭庁の資料では、保育士の有効求人倍率は3.10倍（2025年10月実績、全職種平均1.20倍）とされています。求人が多い状況は、結婚に伴う転居や共働きの計画を立てるうえでの目安になります。一方、同資料は保育士を退職した理由として、仕事量が多いことや労働時間が長いことが挙げられていると説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）</a>、<a href={WAGE_T16_URL} target="_blank" rel="noopener noreferrer" className="underline">同 第16表 職種（特掲）、性、年齢階級、経験年数階級別所定内給与額及び年間賞与その他特別給与額（産業計）</a>（いずれも企業規模計10人以上・政府統計の総合窓口 e-Stat）、<a href={CFA_PDF} target="_blank" rel="noopener noreferrer" className="underline">こども家庭庁「保育人材の確保のための総合的な対策」【令和8年3月版】</a>（いずれも2026年12月11日確認）。年収の目安と男性の割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">保育士の方・保育士との結婚を考える方が婚活で確認したいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認したいこと</th><th className={th}>理由</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>職場以外の出会いの場</td><td className={td}>保育士の96.9%が女性であり（令和2年国勢調査）、職場内で異性と知り合う機会は限られると考えられるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤務時間と休日の合わせ方</td><td className={td}>勤務時間や休日の取り方は勤務先によって異なると考えられるため、お見合いや交際の日程を組みやすい曜日・時間帯を早めに伝えておくと進めやすくなります</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後の働き方と家計</td><td className={td}>年収の目安は約427.6万円（男女計）です。共働きを続けるか、転居後に再就職するかなど、家計の見通しを話し合っておくことをおすすめします</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚相談所の会員層</td><td className={td}>希望する年齢・職業の会員がどの程度いるかは相談所や加盟する連盟によって異なるため、無料相談で直接確認することをおすすめします</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              勤務時間や休日の取り方については、当サイトでは保育士の勤務形態を職種別に集計した公的統計を確認できていません。上記は一般的な確認項目として掲載しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">保育士専門の結婚相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成、2026年9月2日取得）では、店舗名に「保育士」を含む相談所は<Link href="/agency/かぎしっぽ園-保育士専門の結婚相談所-埼玉県朝霞市-7776/" className="text-[#A08447] underline">かぎしっぽ園</Link>（埼玉県朝霞市）の1件でした。
            </p>
            <p>
              <a href={KAGI_URL} target="_blank" rel="noopener noreferrer" className="text-[#A08447] underline">同所の公式サイト</a>では、ページタイトルで「埼玉県朝霞市の結婚相談所（IBJ正規加盟店）」と案内されているほか、サイトの説明文で、保育士専門の結婚相談所であること、元保育士の婚活カウンセラーが対応すること、保育士会員には絵本専門士による絵本講座が付くこと、無料面談から入会手続きまでオンラインで対応していることが記載されています（2026年12月11日確認）。料金や会員の状況は当サイトでは確認できていないため、無料面談で直接お問い合わせください。
            </p>
            <p>
              当サイトの各社紹介ページには、保育士を対象とした専用プランや割引の掲載はありません（2026年12月11日時点。各社の最新の取り扱いは公式サイトでご確認ください）。料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の婚活</Link>
            <Link href="/knowledge/kangoshi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">看護師の出会いと婚活</Link>
            <Link href="/knowledge/keisatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">警察官とのお見合い・婚活</Link>
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/knowledge/nouka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">農家の結婚と婚活</Link>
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
