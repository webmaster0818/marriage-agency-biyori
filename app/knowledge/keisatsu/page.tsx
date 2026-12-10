import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-11 確認）。
// ・警察職員の定員：令和8年版警察白書 第7章第1節1(1) 図表7-1（2026年4月1日現在）。警察官の定員合計（263,651人）は当サイトによる計算。
// ・女性警察官数・割合の推移、女性の採用数、警部以上の女性警察官数：同 第7章第1節1(3) 図表7-2・7-3
// ・交番・駐在所の勤務制の改正、当直のブロック運用：同 第7章第3節1 図表7-25
// ・採用試験の受験者数・競争倍率、居住制限の見直し・待機宿舎：同 トピックスIII（40〜41頁）
// ・勤務制（交替制・駐在制・日勤制）、勤務準則：地域警察運営規則 第6条・第11条・第15条・第16条（e-Gov法令検索）
// ・都道府県警察、職権の範囲、地方警務官：警察法 第36条・第55条・第56条・第64条（e-Gov法令検索）
// ・小分類「警察官，海上保安官」の就業者数・年齢別・単独世帯の有配偶就業者数：令和2年国勢調査 抽出詳細集計 第9-1表・第10表。比率は当サイトによる計算。
// ・同 第7表（配偶関係×職業）は職業中分類「保安職業従事者」までのため、警察官単独の未婚率は算出していない。
// ・当サイトの相談所DB（data-agencies-*.json・data-area-agencies.json）に店舗名に「警察」を含む相談所は無し（2026-12-11 確認）。

const NPA_WP_CH7_PDF = "https://www.npa.go.jp/hakusyo/r08/pdf/10_dai7sho.pdf";
const NPA_WP_TOPICS_PDF = "https://www.npa.go.jp/hakusyo/r08/pdf/03_topics.pdf";
const CHIIKI_RULE_URL = "https://laws.e-gov.go.jp/law/344M50400000005";
const POLICE_LAW_URL = "https://laws.e-gov.go.jp/law/329AC0000000162";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";

const teiin = [
  { item: "警察庁の警察官", n: "2,466人" },
  { item: "都道府県警察の地方警務官（警視正以上）", n: "635人" },
  { item: "都道府県警察の地方警察官", n: "260,550人" },
  { item: "警察官の定員の合計（当サイト計算）", n: "263,651人" },
  { item: "（参考）警察職員の定員の合計（皇宮護衛官・一般職員を含む）", n: "297,894人" },
];

const women = [
  { year: "2017年度", all: "262,130人", f: "23,410人", r: "8.9%" },
  { year: "2020年度", all: "261,967人", f: "26,664人", r: "10.2%" },
  { year: "2023年度", all: "261,994人", f: "29,737人", r: "11.4%" },
  { year: "2025年度", all: "264,236人", f: "31,667人", r: "12.0%" },
  { year: "2026年度", all: "258,142人", f: "32,920人", r: "12.8%" },
];

const byAge = [
  { age: "20〜24歳", all: "21,030人", m: "16,220人", f: "4,810人", fr: "22.9%" },
  { age: "25〜29歳", all: "32,450人", m: "26,530人", f: "5,910人", fr: "18.2%" },
  { age: "30〜34歳", all: "34,690人", m: "30,300人", f: "4,390人", fr: "12.7%" },
  { age: "35〜39歳", all: "37,890人", m: "34,270人", f: "3,620人", fr: "9.6%" },
  { age: "40〜44歳", all: "37,330人", m: "33,920人", f: "3,400人", fr: "9.1%" },
  { age: "45〜49歳", all: "29,150人", m: "26,040人", f: "3,110人", fr: "10.7%" },
  { age: "総数（15歳以上）", all: "251,160人", m: "220,960人", f: "30,200人", fr: "12.0%" },
];

export const metadata: Metadata = {
  title: "警察官とのお見合い・婚活｜警察官約26万人・女性12.8%の内訳と、交替制勤務・居住制限の確認点",
  description:
    "令和8年版警察白書では、都道府県警察の女性警察官は32,920人で地方警察官の12.8%です（2026年4月1日現在）。交番の交替制勤務、居住制限と転居を伴う異動、国勢調査で見る年齢構成など、警察官とのお見合いで確認したい点を公的資料で整理しています。",
  alternates: { canonical: "/knowledge/keisatsu/" },
};

const faqs = [
  {
    q: "警察官は全国に何人いますか？女性の割合はどのくらいですか？",
    a: "令和8年版警察白書によると、2026年4月1日現在の警察官の定員は、警察庁2,466人、都道府県警察261,185人（地方警務官635人・地方警察官260,550人）で、合計263,651人です（合計は当サイトによる計算）。都道府県警察の女性警察官は32,920人で、地方警察官258,142人に占める割合は12.8%です。2017年度の8.9%から毎年上昇しています。",
  },
  {
    q: "警察官の勤務時間は不規則ですか？",
    a: "地域警察運営規則第6条は、交番や駐在所などで勤務する地域警察官を「交替制、駐在制又は日勤制」により運用すると定めています。交番は原則として交替制、駐在所は原則として駐在制で、必要がある場合はいずれも日勤制で運用できます（同第16条）。勤務時間などの具体的な定めは各警察本部長が勤務準則で定めることとされており（同第11条）、都道府県や部署によって異なります。お相手の現在の勤務制と、夜間や休日の勤務の頻度は直接確認されることをおすすめします。",
  },
  {
    q: "警察官と結婚すると、転勤や引っ越しはありますか？",
    a: "都道府県警察の警察官は、原則として所属する都道府県警察の管轄区域内で職権を行います（警察法第64条第2項）。令和8年版警察白書は、警察官採用試験の合格者のうち他の自治体などに就職する人の多くが「転居を伴う異動を忌避する傾向にある」と説明し、都道府県警察で居住制限の見直しを進め、有事に参集する職員とその家族向けの待機宿舎を整備する方針を示しています。異動の頻度や居住制限の具体的な内容について、当サイトでは全国共通の公表資料を確認できていないため、お相手を通じて所属先の扱いをご確認ください。",
  },
  {
    q: "警察官の未婚率はわかりますか？",
    a: "令和2年国勢調査の抽出詳細集計で配偶関係と職業を組み合わせた第7表を確認しましたが、職業の区分は中分類「保安職業従事者」までで、自衛官・消防員・警備員などと合わせた数値になっています。警察官だけの未婚率を算出できる公表表は確認できなかったため、本ページでは警察官の未婚率を掲載していません（2026年12月11日確認）。",
  },
  {
    q: "警察官と出会える結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「警察」を含む相談所は掲載されていません（2026年12月11日時点）。会員に警察官がどの程度いるかは相談所や加盟する連盟によって異なると考えられるため、無料相談の際に、希望する職業の会員の状況と、職業をどのような書類で確認しているかをお問い合わせいただくことをおすすめします。",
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
  headline: "警察官とのお見合い・婚活｜警察官の人数・女性の割合と、交替制勤務・居住制限・異動の確認点",
  description: "令和8年版警察白書の警察官の定員・女性警察官の推移と、地域警察運営規則の勤務制、居住制限の見直し、令和2年国勢調査の年齢別の就業者数を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/keisatsu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "警察官とのお見合い・婚活", item: "https://mu-su-bi-ba.com/knowledge/keisatsu/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKeisatsu() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "警察官とのお見合い・婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          警察官とのお見合い・婚活｜警察官の人数・女性の割合と、交替制勤務・居住制限・異動の確認点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（人数・制度は同日に令和8年版警察白書、e-Gov法令検索、令和2年国勢調査（e-Stat）で確認。比率・合計は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />警察官とのお見合いでは「勤務制」「住む場所」「異動の範囲」の3点を早めに確認することをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>警察官の定員は警察庁と都道府県警察を合わせて<strong>263,651人</strong>（2026年4月1日現在・当サイト計算）。都道府県警察の女性警察官は32,920人で、地方警察官の<strong>12.8%</strong>です（令和8年版警察白書）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>交番は原則として<strong>交替制</strong>、駐在所は原則として駐在制の警察官が担当します（地域警察運営規則第16条）。勤務時間の具体的な定めは都道府県ごとに異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>警察白書は、有事の参集のための<strong>居住制限</strong>の見直しと、職員とその家族向けの待機宿舎の整備を進める方針を示しています。結婚後の住まいは、お相手の所属先の扱いを確認したうえで考える必要があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国勢調査の小分類「警察官，海上保安官」の就業者は251,160人で、<strong>30〜44歳が約4割</strong>を占めます（令和2年・抽出詳細集計）。警察官だけの未婚率は公表表から算出できないため、掲載していません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">警察官の人数と女性の割合（2026年4月1日現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              警察には国の機関である警察庁と、各都道府県に置かれる都道府県警察があります（警察法第36条）。令和8年版警察白書に掲載された警察官の定員は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>定員</th></tr></thead>
                <tbody>
                  {teiin.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              警視正以上の階級にある都道府県警察の警察官（地方警務官）は一般職の国家公務員とされ、それ以外の都道府県警察の職員は地方警察職員として、任用や給与、勤務時間などの勤務条件が条例などで定められます（警察法第56条）。お見合いの相手となる警察官の多くは、都道府県警察に所属する地方警察官と考えられます。
            </p>
            <p>都道府県警察の女性警察官の人数と、地方警察官に占める割合の推移は次のとおりです（各年度4月1日現在）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>地方警察官数</th><th className={th}>女性警察官数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {women.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.all}</td><td className={td}>{r.f}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性警察官は2017年度から2026年度までの9年間で9,510人増え（当サイトによる計算）、割合は8.9%から12.8%へ上昇しています。2025年度に採用された女性警察官は1,962人で、新規採用者総数の25.8%でした。警部以上の階級にある女性警察官は、2017年度の447人から2026年度は949人に増えています。なお、2026年度の地方警察官数は集計方法が変更されているため（白書の注記による）、前年度との単純な比較にはご注意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NPA_WP_CH7_PDF} target="_blank" rel="noopener noreferrer" className="underline">警察庁「令和8年版警察白書」第7章第1節1 図表7-1 警察職員の定員、図表7-2 都道府県警察の女性警察官数及び地方警察官に占める女性警察官の割合の推移、図表7-3</a>（234〜235頁）、<a href={POLICE_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">警察法（e-Gov法令検索）</a> 第36条・第56条（いずれも2026年12月11日確認）。警察官の定員の合計と女性警察官の増加数は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別・男女別の人数（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              警察白書には年齢別の人数が掲載されていないため、令和2年（2020年10月1日現在）国勢調査の抽出詳細集計から、職業小分類「警察官，海上保安官」の就業者数を年齢別・男女別に掲載します。この区分には海上保安官も含まれます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {byAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30〜44歳の就業者は109,910人で、全体の約4割（43.8%）を占めます（当サイトによる計算）。平均年齢は男性40.7歳、女性35.9歳です。女性の割合は20〜24歳で22.9%、25〜29歳で18.2%と若い年代ほど高く、警察白書が示す女性警察官の増加と同じ傾向が見られます。
            </p>
            <p>
              また、同じ表には「単独世帯の有配偶就業者」（配偶者がいて一人で暮らしている就業者）の人数も掲載されています。「警察官，海上保安官」の男性では12,730人で、男性就業者全体に対する割合は5.8%でした。全職業の男性（617,680人・2.0%）と比べると高い割合です（いずれも当サイトによる計算）。この統計からは一人で暮らしている理由まではわからないため目安にとどまりますが、勤務地と家族の住まいが離れる可能性について、交際の段階で話し合っておくことをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数，単独世帯の有配偶就業者及び自衛隊営舎内居住の単独有配偶就業者数及び平均年齢、第10表 男女，従業上の地位，職業（小分類）別就業者数（全国、2026年12月11日確認）。結果数値は10人単位に四捨五入され、抽出による標本誤差を含みます。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">勤務の形態（交替制・駐在制・日勤制と当直）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              交番や駐在所、パトカーなどで勤務する地域警察官の勤務の形態は、国家公安委員会規則である地域警察運営規則で次のように定められています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>規則の定め</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤務制</td><td className={td}>地域警察は、交替制、駐在制又は日勤制の地域警察官により運用する（第6条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>交番</td><td className={td}>原則として都市部の地域に設け、交替制の地域警察官により運用する。必要があると認める場合は日勤制で運用できる（第15条・第16条第1項）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>駐在所</td><td className={td}>原則として都市部以外の地域に設け、駐在制の地域警察官により運用する。必要があると認める場合は日勤制で運用できる（第15条・第16条第2項）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤務時間</td><td className={td}>警察本部長が勤務制・勤務種別ごとの勤務時間などの準則を定め、警察署長が交番・駐在所ごとの基準を定める（第11条）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              交番の日勤制による運用を可能とする改正は2024年9月に行われました（令和8年版警察白書）。同白書では、近隣の警察署で当直勤務を集約する「ブロック運用」など、警察署の業務を効率化する取組も紹介されています。
            </p>
            <p>
              交替制の1回あたりの勤務時間や当直の頻度は、規則で全国一律に定められているものではなく、都道府県警察や部署によって異なります。当サイトでは全国共通の数値を確認できていないため、お相手の現在の勤務制と、夜間・休日の勤務や呼び出しの頻度を直接確認されることをおすすめします。刑事や交通など地域警察以外の部署では、勤務の形態が異なる場合があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CHIIKI_RULE_URL} target="_blank" rel="noopener noreferrer" className="underline">地域警察運営規則（e-Gov法令検索）</a> 第6条・第11条・第15条・第16条、<a href={NPA_WP_CH7_PDF} target="_blank" rel="noopener noreferrer" className="underline">令和8年版警察白書 第7章第3節1 図表7-25 業務の効率化・合理化のための取組</a>（253頁）（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">住む場所と異動（居住制限・待機宿舎）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              都道府県警察の警察官は、法律に特別の定めがある場合を除き、所属する都道府県警察の管轄区域内で職権を行います（警察法第64条第2項）。職員の任免は、警視正以上を除き、警視総監または警察本部長が行います（同第55条第3項）。
            </p>
            <p>
              令和8年版警察白書は、警察官採用試験に最終合格したものの他の自治体などに就職する人の多くは「転居を伴う異動を忌避する傾向にある」と説明しています。そのうえで警察庁は、有事における参集が真に必要となる職員の範囲を整理し、都道府県警察で<strong>居住制限の見直し</strong>を進めるとともに、居住制限の対象となる職員とその家族が安心して暮らせるよう<strong>待機宿舎</strong>を整備する方針を示しています。
            </p>
            <p>
              居住制限の範囲や異動の頻度・範囲について、当サイトでは全国共通の公表資料を確認できていません。結婚後の住まいや共働きの勤務地を考える際は、お相手を通じて、居住制限の対象になっているか、宿舎への入居が必要か、今後の異動の見通しはどうかを確認されることをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={POLICE_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">警察法（e-Gov法令検索）</a> 第55条・第64条、<a href={NPA_WP_TOPICS_PDF} target="_blank" rel="noopener noreferrer" className="underline">令和8年版警察白書 トピックスIII「優秀な人材の安定的な確保に向けた取組」2(2)居住環境の改善等</a>（41頁）（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">警察官の未婚率について（公表統計で確認できる範囲）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが確認した令和2年国勢調査の抽出詳細集計では、配偶関係と職業を組み合わせた第7表の職業区分は中分類「保安職業従事者」までです。この区分の就業者1,104,210人のうち、「警察官，海上保安官」は251,160人（22.7%）で、警備員（374,690人・33.9%）や自衛官（230,380人・20.9%）、消防員（148,580人・13.5%）なども含まれます（割合は当サイトによる計算）。警察官以外の職業が大半を占めるため、この区分の未婚率を警察官の未婚率として扱うことは適切でないと判断し、本ページでは掲載していません（2026年12月11日確認）。
            </p>
            <p>
              年齢別の未婚率や平均初婚年齢は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで紹介しています。同じく勤務や居住の制度に特徴がある職業として、<Link href="/knowledge/jieikan/" className="text-[#A08447] underline">自衛隊員との婚活</Link>のページもあわせてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">参照：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数、第10表（全国、2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">警察官との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「警察」を含む相談所は掲載されていません（2026年12月11日時点）。また、結婚相談所の会員に警察官がどの程度在籍しているかについて、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>警察官とのお見合いを希望される場合は、無料相談の際に次の点を確認されることをおすすめします。</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>希望する職業（警察官・公務員など）の会員がどの程度在籍しているか</li>
              <li>会員の職業や勤務先を、どのような書類で確認しているか</li>
              <li>お見合いの日程調整で、交替制勤務など不規則な勤務の会員に配慮した運用があるか</li>
              <li>お相手の勤務地の範囲（都道府県内か）と、ご自身の住まい・勤務地との距離</li>
            </ul>
            <p>
              料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>で、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/jieikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自衛隊員との婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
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
