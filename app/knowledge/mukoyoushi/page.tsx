import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-12 確認）。
// ・夫の氏・妻の氏別の婚姻件数：厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第3表
//   「婚姻件数（当該年に結婚生活に入り届け出たもの再掲），都道府県（特別区－指定都市再掲）・夫の氏－妻の氏別」（e-Stat CSV・「全国」行の「総数」列）。
//   statInfId：2025年=000040503825（2026-09-30公開）、2024年=000040320549、2023年=000040207287、2022年=000040101694、
//   2021年=000032239956、2020年=000032118700、2019年=000031981684、2018年=000031881484、2017年=000032025173、
//   2016年=000032025053、2015年=000032022239、2005年=000002616019（第2表）、1995年=000019476790（第2表）。
//   割合（妻の氏 ÷ 総数）は当サイトが計算。2025年の総数489,158件は上巻 第9.18表（000040503714）の婚姻総数と一致（夫妻の一方が外国の婚姻18,687件を含む）。
//   都道府県別の割合は2025年の同表の都道府県行（01〜47）から当サイトが計算。
// ・養子縁組届の届出件数：法務省「戸籍統計」令和7年度 第2表 種類別 届出事件数（平成28年度～令和7年度）（e-Stat statInfId=000040490920、xlsx）。
// ・条文：民法 第725条・第727条・第728条・第729条・第734条・第739条・第750条・第767条・第792条・第793条・第796条・
//   第799条・第809条・第810条・第811条・第816条・第817条の9・第887条・第889条・第890条・第900条、戸籍法 第16条・第18条・第66条・第74条、
//   相続税法 第15条・第18条（e-Gov法令API v2 law_data、asof=2026-12-12。民法は令和8年法律第45号による改正後の版、戸籍法は 322AC0000000224_20260903、
//   相続税法は 325AC0000000073_20260401）。民法・戸籍法の本文（附則を含む）に「婿」の語は無いことを確認。
// ・婚姻届の手続き：法務省「婚姻届」、養子縁組届の手続き：大阪市「養子縁組届」（2024年3月1日更新）。
// ・豊後高田市「愛ターンお婿（むこ）さん奨励金」（ページID 0002285、2024年4月1日更新）。
// ・当サイトの相談所DB（data-agencies-*.json 13ファイル・data-area-agencies.json、延べ1,795件・店舗名の重複を除き1,559件）で、
//   店舗名に「婿」「養子」を含む相談所は0件（2026-12-12 確認）。
// ・婿養子縁組そのもの（夫が妻の親の養子になる縁組）の件数は、人口動態統計・戸籍統計のいずれにも区分が無く、確認できていない。

const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503825";
const VITAL_2015_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032022239";
const KOSEKI_STAT_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040490920";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const KOSEKI_LAW_URL = "https://laws.e-gov.go.jp/law/322AC0000000224";
const SOUZOKU_LAW_URL = "https://laws.e-gov.go.jp/law/325AC0000000073";
const MOJ_KONIN_URL = "https://www.moj.go.jp/ONLINE/FAMILYREGISTER/5-2.html";
const OSAKA_YOUSHI_URL = "https://www.city.osaka.lg.jp/shimin/page/0000369878.html";
const BUNGOTAKADA_MUKO_URL = "https://www.city.bungotakada.oita.jp/soshiki/5/2285.html";

const ujiTrend = [
  { year: "1995年", total: "791,888件", wife: "20,980件", rate: "2.6%" },
  { year: "2005年", total: "714,265件", wife: "26,658件", rate: "3.7%" },
  { year: "2015年", total: "635,225件", wife: "25,406件", rate: "4.0%" },
  { year: "2016年", total: "620,707件", wife: "25,129件", rate: "4.0%" },
  { year: "2017年", total: "606,952件", wife: "25,056件", rate: "4.1%" },
  { year: "2018年", total: "586,481件", wife: "25,272件", rate: "4.3%" },
  { year: "2019年", total: "599,007件", wife: "26,741件", rate: "4.5%" },
  { year: "2020年", total: "525,507件", wife: "24,585件", rate: "4.7%" },
  { year: "2021年", total: "501,138件", wife: "25,050件", rate: "5.0%" },
  { year: "2022年", total: "504,930件", wife: "26,731件", rate: "5.3%" },
  { year: "2023年", total: "474,741件", wife: "26,344件", rate: "5.5%" },
  { year: "2024年", total: "485,092件", wife: "28,639件", rate: "5.9%" },
  { year: "2025年", total: "489,158件", wife: "30,532件", rate: "6.2%" },
];

const prefRate = [
  { pref: "岩手県", total: "3,234件", wife: "298件", rate: "9.2%" },
  { pref: "山形県", total: "2,906件", wife: "261件", rate: "9.0%" },
  { pref: "茨城県", total: "9,235件", wife: "825件", rate: "8.9%" },
  { pref: "東京都", total: "79,510件", wife: "5,789件", rate: "7.3%" },
  { pref: "愛知県", total: "32,321件", wife: "1,814件", rate: "5.6%" },
  { pref: "大阪府", total: "40,655件", wife: "2,251件", rate: "5.5%" },
  { pref: "佐賀県", total: "2,668件", wife: "102件", rate: "3.8%" },
  { pref: "宮崎県", total: "3,419件", wife: "125件", rate: "3.7%" },
  { pref: "鹿児島県", total: "5,017件", wife: "155件", rate: "3.1%" },
];

const youshiTodoke = [
  { fy: "2016年度（平成28年度）", n: "78,910件" },
  { fy: "2019年度（令和元年度）", n: "72,737件" },
  { fy: "2022年度（令和4年度）", n: "55,958件" },
  { fy: "2024年度（令和6年度）", n: "54,102件" },
  { fy: "2025年度（令和7年度）", n: "51,617件" },
];

export const metadata: Metadata = {
  title: "婿養子の婚活｜妻の氏を選ぶ婚姻は2025年に30,532件（6.2%）・婿入りとの違いと養子縁組の手続き",
  description:
    "2025年の婚姻のうち妻の氏を選んだのは30,532件（6.2%）で、2015年の4.0%から増えています（人口動態統計）。婿入りと婿養子（妻の親との養子縁組）の違い、氏・相続・離婚時の扱い、養子縁組届の手続きを民法の条文で整理しています。",
  alternates: { canonical: "/knowledge/mukoyoushi/" },
};

const faqs = [
  {
    q: "「婿入り」と「婿養子」は何が違いますか？",
    a: "当サイトでは、婚姻の際に夫が妻の氏を称することを「婿入り」、それに加えて夫が妻の父母と養子縁組をすることを「婿養子」として説明しています。民法には「婿養子」という用語はありません。婿入りだけの場合、夫と妻の父母は姻族（民法第725条）の関係で、夫は妻の父母の相続人にはなりません。養子縁組をすると、夫は縁組の日から妻の父母の嫡出子の身分を取得し（第809条）、子として相続人になります（第887条第1項）。",
  },
  {
    q: "妻の氏を選んで結婚する夫婦はどのくらいいますか？",
    a: "厚生労働省「人口動態統計（確定数）」によると、2025年の婚姻489,158件のうち、妻の氏を選んだ婚姻は30,532件で、割合は6.2%でした（当サイトによる計算）。2015年の4.0%（25,406件）から、件数・割合ともに増えています。ただし、このうち夫が妻の父母と養子縁組をした件数は統計に区分がなく、当サイトでは確認できていません。",
  },
  {
    q: "婿養子になると、自分の両親の相続人ではなくなりますか？",
    a: "民法で実方の父母との親族関係が終了すると定めているのは特別養子縁組（第817条の9）で、成人が妻の父母の養子になる縁組はこれにあたりません。そのため、実の父母との親子関係は続くと考えられます。相続や相続税の具体的な扱いは家族構成によって異なるため、弁護士・税理士などの専門家にご相談ください。",
  },
  {
    q: "離婚すると、妻の父母との養子縁組も解消されますか？",
    a: "解消されません。離婚によって終了するのは姻族関係で（民法第728条第1項）、養子縁組による親族関係が終了するのは離縁によります（第729条）。離婚とは別に、協議上の離縁（第811条第1項）などの手続きが必要です。婚姻で氏を改めた夫は、協議上の離婚によって婚姻前の氏に復し（第767条第1項）、養子は離縁によって縁組前の氏に復します（第816条第1項）。",
  },
  {
    q: "婿入りや婿養子を前提にした結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成した1,559件）で、店舗名に「婿」「養子」を含む相談所はありませんでした（2026年12月12日確認）。各社の会員のうち婿入りや養子縁組を希望する方がどの程度いるかも、当サイトでは確認できていません。無料相談の際に、プロフィールで氏や同居の希望をどのように伝えられるかをお問い合わせください。",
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
  headline: "婿養子の婚活｜妻の氏を選ぶ婚姻の件数と、婿入り・婿養子の違い、養子縁組の手続き",
  description: "人口動態統計の夫の氏・妻の氏別婚姻件数（1995〜2025年）、戸籍統計の養子縁組届の件数、婿入りと婿養子の違い（氏・相続・離婚時の扱い）、婚姻届と養子縁組届の手続きを、民法などの条文で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/mukoyoushi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婿養子の婚活", item: "https://mu-su-bi-ba.com/knowledge/mukoyoushi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeMukoyoushi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婿養子の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婿養子の婚活｜妻の氏を選ぶ婚姻の件数と、婿入り・婿養子の違い、養子縁組の手続き
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月12日（件数は同日に厚生労働省「人口動態統計」・法務省「戸籍統計」（e-Stat）で、条文はe-Gov法令検索で確認。割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：「妻の氏を選ぶだけ」か「妻の父母と養子縁組もするか」で、相続や離婚時の扱いが変わります。交際の早い段階で希望を確認しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の婚姻489,158件のうち、<strong>妻の氏を選んだ婚姻は30,532件（6.2%）</strong>でした。2015年の4.0%から10年続けて上昇しています（人口動態統計から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>夫婦は婚姻の際に<strong>夫又は妻の氏</strong>を称します（民法第750条）。妻の氏を選ぶだけでは、夫と妻の父母は姻族の関係で、夫は妻の父母の相続人になりません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>夫が妻の父母と<strong>養子縁組</strong>をすると、縁組の日から嫡出子の身分を取得し（第809条）、子として相続人になります（第887条）。離婚しても縁組は終わらず、別に<strong>離縁</strong>の手続きが必要です（第729条）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>養子縁組届は、成年の証人2人以上が署名した書面で市区町村に届け出ます（第799条で第739条を準用）。2025年度の養子縁組届は51,617件でしたが、そのうち婿養子の件数は統計に区分がなく、確認できていません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">妻の氏を選んだ婚姻の件数と割合（人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省「人口動態統計（確定数）」には、婚姻届で夫婦が称する氏として夫の氏・妻の氏のどちらを選んだかを集計した表があります。当サイトでは、各年の表の「全国」の件数から、妻の氏を選んだ婚姻の割合を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数（総数）</th><th className={th}>うち妻の氏</th><th className={th}>妻の氏の割合</th></tr></thead>
                <tbody>
                  {ujiTrend.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.total}</td><td className={td}>{r.wife}</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻件数の総数は2015年から2025年にかけて約23%減った一方で、妻の氏を選んだ婚姻は25,406件から30,532件に増えています。割合は2015年の4.0%から2025年の6.2%まで、毎年上昇しています（2015年と2016年は表では同じ4.0%ですが、小数第2位まで計算すると4.00%から4.05%に上昇しています。いずれも当サイトによる計算）。なお、この表の総数は夫妻の一方が外国籍である婚姻（2025年は18,687件）を含む婚姻の総数と一致しており、外国籍の方との婚姻がどちらの氏に計上されているかは、当サイトでは確認できていません。
            </p>
            <p>2025年の都道府県別では、妻の氏を選んだ割合に次のような差がありました（47都道府県のうち上位3県・下位3県と、婚姻件数の多い3都府県を抜粋）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都道府県</th><th className={th}>婚姻件数</th><th className={th}>うち妻の氏</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {prefRate.map((r) => (
                    <tr key={r.pref} className="border-t border-[#E5DCCF]"><td className={td}>{r.pref}</td><td className={td}>{r.total}</td><td className={td}>{r.wife}</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              岩手県・山形県・茨城県では1割近くが妻の氏を選んでいる一方、九州の一部の県では4%を下回っています。ただし、件数が少ない県では年ごとの変動が大きくなる可能性があり、また取得した集計表には、都道府県を夫・妻のどちらの住所で区分しているかの記載がありませんでした。地域の傾向を示す目安としてご覧ください。
            </p>
            <p>
              この統計は「婚姻の際にどちらの氏を選んだか」を示すもので、夫が妻の父母と養子縁組をしたかどうかは分かりません。妻の氏を選んだ婚姻のうち婿養子にあたる件数は、当サイトでは確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「人口動態統計（確定数）」令和7年 保管統計表 婚姻 第3表 婚姻件数，都道府県・夫の氏－妻の氏別（政府統計の総合窓口 e-Stat）</a>（2026年9月30日公開）、<a href={VITAL_2015_URL} target="_blank" rel="noopener noreferrer" className="underline">同 平成27年 保管統計表 婚姻 第3表</a>ほか各年の同種の表（1995年・2005年は第2表）（いずれも2026年12月12日確認）。割合は同表の件数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">婿入りと婿養子の違い（民法の定め）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              現行の民法・戸籍法には「婿入り」「婿養子」という用語はありません。当サイトでは、婚姻の際に夫が妻の氏を称することを「婿入り」、それに加えて夫が妻の父母の養子となる縁組をすることを「婿養子」として、民法の定めを次のように整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>婿入り（妻の氏を選ぶ婚姻のみ）</th><th className={th}>婿養子（妻の父母との養子縁組もする）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要な届出</td><td className={td}>婚姻届で「夫婦が称する氏」を妻の氏とする（民法第750条・戸籍法第74条）</td><td className={td}>婚姻届に加えて養子縁組届（戸籍法第66条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>夫と妻の父母の関係</td><td className={td}>3親等内の姻族（第725条第3号）。妻の父母は1親等の姻族</td><td className={td}>縁組の日から、養子と養親・その血族の間に血族間と同一の親族関係が生じる（第727条）。養親の嫡出子の身分を取得（第809条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>妻の父母の相続</td><td className={td}>夫は相続人にならない（相続人は子・直系尊属・兄弟姉妹と配偶者。第887条・第889条・第890条）</td><td className={td}>子として相続人になる（第887条第1項）。子が複数いるときの相続分は相等しい（第900条第4号）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>夫の氏</td><td className={td}>婚姻により妻の氏を称する</td><td className={td}>養子は養親の氏を称する。ただし婚姻によって氏を改めた者は、婚姻の際に定めた氏を称すべき間はこの限りでない（第810条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>離婚したとき</td><td className={td}>姻族関係は離婚によって終了（第728条第1項）。婚姻で氏を改めた夫は婚姻前の氏に復する（第767条第1項）</td><td className={td}>離婚だけでは養親子関係は終わらない。親族関係は離縁によって終了（第729条）。協議上の離縁は縁組の当事者の協議で行う（第811条第1項）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>戸籍</td><td className={td}>婚姻届で夫婦の新戸籍を編製。ただし妻の氏を称する場合に妻が筆頭者であるときは、夫が妻の戸籍に入る（戸籍法第16条）</td><td className={td}>養子は養親の戸籍に入る（戸籍法第18条第3項）。婚姻との前後関係で扱いが変わるため、届出先の市区町村で確認が必要</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              縁組の順序にも注意が必要です。民法第734条は直系血族・3親等内の傍系血族の間の婚姻を禁止していますが、ただし書で「養子と養方の傍系血族との間では、この限りでない」と定めています。このため、先に妻の父母の養子となり、その後に養親の子である女性と婚姻することも、条文上は可能です。どちらの届出を先にするかによって戸籍の記載や氏の扱いが変わるため、法務省も婚姻届の記載方法について、養子縁組をしている場合などは市区町村に問い合わせるよう案内しています。
            </p>
            <p>
              また、民法で実方の父母及びその血族との親族関係が終了すると定めているのは特別養子縁組（第817条の9）です。成人の夫が妻の父母の養子となる縁組はこれにあたらないため、実の父母との親子関係は続くと考えられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MINPO_URL} target="_blank" rel="noopener noreferrer" className="underline">民法（e-Gov法令検索）</a> 第725条・第727条・第728条・第729条・第734条・第750条・第767条・第809条・第810条・第811条・第816条・第817条の9・第887条・第889条・第890条・第900条、<a href={KOSEKI_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">戸籍法（e-Gov法令検索）</a> 第16条・第18条・第66条・第74条、<a href={MOJ_KONIN_URL} target="_blank" rel="noopener noreferrer" className="underline">法務省「婚姻届」</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">相続税での養子の扱い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>相続税法の定め</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>遺産に係る基礎控除額</td><td className={td}>3,000万円＋600万円×相続人の数（第15条第1項）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相続人の数に算入する養子の数</td><td className={td}>被相続人に実子がある場合、または実子がなく養子が1人の場合は1人まで。実子がなく養子が2人以上の場合は2人まで（第15条第2項）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相続税額の2割加算</td><td className={td}>一親等の血族及び配偶者以外の者は相続税額に2割を加算。被相続人の直系卑属（孫など）が養子となっている場合は、代襲相続人である場合を除き一親等の血族に含まない（第18条）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              婿養子は養親の一親等の血族となるため、孫を養子とする場合とは扱いが異なります。一方で、妻（養親の実子）がいる場合、基礎控除の計算で相続人の数に算入できる養子は1人までです。相続税の額や遺産分割の具体的な判断は、財産の内容や家族構成によって異なります。当サイトでは個別のケースについて判断することはできませんので、税理士・弁護士などの専門家にご相談ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SOUZOKU_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">相続税法（e-Gov法令検索）</a> 第15条・第18条（2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">養子縁組届の手続きと届出件数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>養親の要件</td><td className={td}>20歳に達していること（民法第792条）。尊属又は年長者を養子とすることはできない（第793条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配偶者の同意</td><td className={td}>配偶者のある者が縁組をするには、配偶者の同意が必要。配偶者とともに縁組をする場合を除く（第796条）。夫が養子になる場合は妻の同意、妻の父母の一方だけが養親になる場合は他方の同意が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>届出の方式</td><td className={td}>当事者双方及び成年の証人2人以上が署名した書面、又は口頭で届け出る（第799条で第739条を準用）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>届出人・届出先（大阪市の案内）</td><td className={td}>届出人は養親及び養子となる方。届出先は養親又は養子となる方の本籍地又は所在地の市区町村役所。本人確認書類が必要</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              婚姻届も、当事者双方と成年の証人2人以上が署名した書面で届け出ます（民法第739条第2項）。法務省の案内では、届出先は届出人の本籍地又は所在地の市区町村役場で、手数料はかかりません。必要な添付書類は市区町村や個別の事情によって異なるため、事前に届出先の窓口でご確認ください。
            </p>
            <p>法務省「戸籍統計」による、全国の市区町村に届け出られた養子縁組届の件数は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>養子縁組届の件数</th></tr></thead>
                <tbody>
                  {youshiTodoke.map((r) => (
                    <tr key={r.fy} className="border-t border-[#E5DCCF]"><td className={td}>{r.fy}</td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              養子縁組届は2016年度から2025年度にかけて約35%減っています（当サイトによる計算）。この件数には、婿養子のほか、再婚相手の子との縁組や孫との縁組など、あらゆる養子縁組が含まれます。また、本籍地以外で届け出た件数（非本籍人届出）を含む届出の件数で、人数とは一致しない可能性があります。婿養子にあたる縁組の件数は、当サイトでは確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MINPO_URL} target="_blank" rel="noopener noreferrer" className="underline">民法（e-Gov法令検索）</a> 第739条・第792条・第793条・第796条・第799条、<a href={OSAKA_YOUSHI_URL} target="_blank" rel="noopener noreferrer" className="underline">大阪市「養子縁組届」</a>（2024年3月1日更新）、<a href={MOJ_KONIN_URL} target="_blank" rel="noopener noreferrer" className="underline">法務省「婚姻届」</a>、<a href={KOSEKI_STAT_URL} target="_blank" rel="noopener noreferrer" className="underline">法務省「戸籍統計」令和7年度 第2表 種類別 届出事件数（政府統計の総合窓口 e-Stat）</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">婿入り・婿養子を考える婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と制度をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。「妻の氏を名乗ってほしい」という希望と「妻の父母の養子になってほしい」という希望は法律上の効果が異なるため、どちらを希望しているのかを分けて確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>希望しているのは、婚姻時に妻の氏を選ぶことだけか、妻の父母との養子縁組までか</li>
              <li>妻の父母との同居や、家業・農地・家屋などを引き継ぐ予定があるか</li>
              <li>夫の実家の父母やきょうだいが、氏の変更や養子縁組をどのように受け止めているか</li>
              <li>氏の変更に伴う、勤務先・運転免許証・銀行口座・資格などの名義変更の手間</li>
              <li>相続や相続税の見通しについて、専門家に相談する予定があるか</li>
            </ul>
            <p>
              家業の後継ぎが関係する場合は、<Link href="/knowledge/nouka/" className="text-[#A08447] underline">農家の結婚と婚活</Link>や<Link href="/knowledge/jieigyou/" className="text-[#A08447] underline">自営業の結婚と婚活</Link>のページもご覧ください。自治体の支援の例として、大分県豊後高田市は、妻の実家がある市へ県外から転入する夫に10万円を交付する「愛ターンお婿（むこ）さん奨励金」を設けています（転勤等による転入は対象外、夫又は妻が50歳未満などの要件あり。<Link href="/knowledge/bungotakada/" className="text-[#A08447] underline">豊後高田市の婚活</Link>のページで紹介しています）。この奨励金の要件に、妻の氏を選ぶことや養子縁組は含まれていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={BUNGOTAKADA_MUKO_URL} target="_blank" rel="noopener noreferrer" className="underline">豊後高田市「愛ターンお婿（むこ）さん奨励金」</a>（2024年4月1日更新、2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で婿入り・婿養子のお相手を探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成した1,559件）で、店舗名に「婿」「養子」を含む相談所はありませんでした（2026年12月12日確認）。婿入りや養子縁組を希望する会員がどの程度在籍しているかについても、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>婿入りや婿養子を条件に含めてお相手を探す場合は、無料相談の際に次の点を確認されることをおすすめします。</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>プロフィールに、氏の希望や親との同居の希望を記載できるか</li>
              <li>お見合いの申し込み前に、こうした条件を相手に伝えてもらえるか</li>
              <li>長男・長女であることや家業の有無を、検索条件や紹介の際にどのように扱っているか</li>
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
            <Link href="/knowledge/kenkyuusha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">研究者の結婚と婚活</Link>
            <Link href="/knowledge/shincho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">身長と婚活</Link>
            <Link href="/knowledge/tenkin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">転勤族の結婚と婚活</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/single-father/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">シングルファザーの再婚と養子縁組</Link>
            <Link href="/knowledge/saikon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">離婚後の再婚</Link>
            <Link href="/knowledge/kokusai-kekkon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">外国人との結婚と手続き</Link>
            <Link href="/knowledge/nouka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">農家の結婚と婚活</Link>
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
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
