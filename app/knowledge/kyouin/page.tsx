import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-11 確認）。
// ・教員数（本務者）・女性の人数と比率：文部科学省「令和7年度学校基本調査の公表について」表1（2025年5月1日現在・確定値）。小〜高・特別支援等の合計と女性割合は当サイトによる計算。
// ・平均年齢・年齢構成（公立）：文部科学省「令和7年度学校教員統計（中間報告）の公表」調査結果のポイント（2025年10月1日現在。確定値は2027年3月公表予定）
// ・在校等時間：文部科学省「教員勤務実態調査（令和4年度）【確定値】について（概要）」
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（職業中分類「19_教員」・全国）の未婚・有配偶・死別・離別の人数から当サイトが計算（配偶関係「不詳」を除く）。
// ・教職調整額・時間外勤務手当：公立の義務教育諸学校等の教育職員の給与等に関する特別措置法 第3条・附則第2項（e-Gov法令検索）
// ・人事異動：地方教育行政の組織及び運営に関する法律 第37条・第38条・第40条、市町村立学校職員給与負担法 第1条（e-Gov法令検索）
// ・当サイトの相談所DB（data-agencies-*.json）に店舗名に「教員」「教師」「先生」を含む相談所は無し（2026-12-11 確認）。

const KIHON_URL = "https://www.mext.go.jp/b_menu/toukei/chousa01/kihon/kekka/k_detail/2025.htm";
const KIHON_PDF = "https://www.mext.go.jp/content/20251226-mxt_chousa01-000044291_01.pdf";
const KYOUIN_URL = "https://www.mext.go.jp/b_menu/toukei/chousa01/kyouin/kekka/k_detail/2025.htm";
const KYOUIN_PDF = "https://www.mext.go.jp/content/20260722-mxt_chousa01-000050797_1.pdf";
const KINMU_URL = "https://www.mext.go.jp/a_menu/shotou/kyoshi-kankyo/1297093_00006.htm";
const KINMU_PDF = "https://www.mext.go.jp/content/20240404-mxt_zaimu01-100003067-1.pdf";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const KYUTOKU_URL = "https://laws.e-gov.go.jp/law/346AC0000000077";
const CHIKYO_URL = "https://laws.e-gov.go.jp/law/331AC0000000162";
const FUTAN_URL = "https://laws.e-gov.go.jp/law/323AC0000000135";

const teachers = [
  { type: "幼稚園", n: "80,188人", f: "74,930人", r: "93.4%" },
  { type: "小学校", n: "424,894人", f: "266,261人", r: "62.7%" },
  { type: "中学校", n: "247,305人", f: "111,273人", r: "45.0%" },
  { type: "義務教育学校", n: "9,083人", f: "4,880人", r: "53.7%" },
  { type: "高等学校", n: "221,713人", f: "75,644人", r: "34.1%" },
  { type: "中等教育学校", n: "2,926人", f: "1,044人", r: "35.7%" },
  { type: "特別支援学校", n: "89,842人", f: "56,590人", r: "63.0%" },
];

const ages = [
  { type: "公立小学校", avg: "41.8歳", u30: "20.6%", o50: "29.4%" },
  { type: "公立中学校", avg: "42.5歳", u30: "18.7%", o50: "31.6%" },
  { type: "公立高等学校", avg: "46.0歳", u30: "11.7%", o50: "43.0%" },
  { type: "公立幼稚園", avg: "42.5歳", u30: "17.3%", o50: "30.0%" },
];

const mikon = [
  { age: "25〜29歳", tm: "67.0%", am: "71.9%", tf: "69.9%", af: "69.1%" },
  { age: "30〜34歳", tm: "33.2%", am: "45.7%", tf: "38.6%", af: "41.8%" },
  { age: "35〜39歳", tm: "21.6%", am: "32.2%", tf: "26.8%", af: "27.8%" },
  { age: "40〜44歳", tm: "16.1%", am: "26.6%", tf: "21.4%", af: "21.5%" },
  { age: "45〜49歳", tm: "14.0%", am: "24.0%", tf: "19.5%", af: "18.4%" },
  { age: "50〜54歳", tm: "10.9%", am: "20.6%", tf: "17.7%", af: "15.4%" },
  { age: "55〜59歳", tm: "8.3%", am: "15.7%", tf: "15.3%", af: "11.1%" },
];

const hours = [
  { item: "教諭・平日", e28: "11:15", e4: "10:45", j28: "11:32", j4: "11:01", h4: "10:06" },
  { item: "教諭・土日", e28: "1:07", e4: "0:36", j28: "3:22", j4: "2:18", h4: "2:14" },
  { item: "副校長・教頭・平日", e28: "12:12", e4: "11:45", j28: "12:06", j4: "11:42", h4: "10:56" },
];

const chousei = [
  { term: "2026年1月〜12月", rate: "給料月額の5%" },
  { term: "2027年1月〜12月", rate: "6%" },
  { term: "2028年1月〜12月", rate: "7%" },
  { term: "2029年1月〜12月", rate: "8%" },
  { term: "2030年1月〜12月", rate: "9%" },
  { term: "2031年1月以降（本則）", rate: "10%（幼稚園の教育職員は4%）" },
];

export const metadata: Metadata = {
  title: "教員は結婚できない？国勢調査の未婚率（30〜34歳 男性33.2%・女性38.6%）と勤務時間・異動の制度",
  description:
    "令和2年国勢調査では、30〜34歳の教員の未婚率は男性33.2%・女性38.6%で、就業者全体（45.7%・41.8%）より低い水準です（当サイト計算）。教員数・女性比率・年齢構成、在校等時間、都道府県単位の人事異動を公的資料で整理しています。",
  alternates: { canonical: "/knowledge/kyouin/" },
};

const faqs = [
  {
    q: "教員は結婚しにくい職業なのですか？",
    a: "当サイトが令和2年国勢調査（抽出詳細集計）の職業中分類「教員」の人数から計算したところ、30〜34歳の未婚率は男性33.2%、女性38.6%で、就業者全体（男性45.7%、女性41.8%）より低い水準でした。男性の教員はいずれの年齢階級でも就業者全体より未婚率が低く、女性の教員は40〜44歳までは就業者全体とほぼ同じ水準で、45歳以上では就業者全体よりやや高くなっています。統計上は「教員は結婚できない」とは言えませんが、未婚率は個人の結婚のしやすさを示すものではない点にご留意ください。",
  },
  {
    q: "教員は全国に何人いますか？女性の割合はどのくらいですか？",
    a: "文部科学省「令和7年度学校基本調査」によると、2025年5月1日現在の本務教員数は小学校424,894人（うち女性62.7%）、中学校247,305人（同45.0%）、高等学校221,713人（同34.1%）、特別支援学校89,842人（同63.0%）です。小学校から高等学校・特別支援学校までの合計（義務教育学校・中等教育学校を含む）は995,763人で、女性の割合は51.8%です（合計と割合は当サイトによる計算）。",
  },
  {
    q: "教員の勤務時間はどのくらいですか？",
    a: "文部科学省「教員勤務実態調査（令和4年度）」によると、10・11月の教諭の1日当たりの在校等時間は、平日が小学校10時間45分、中学校11時間01分、土日が小学校36分、中学校2時間18分でした（高等学校は参考値で平日10時間06分、土日2時間14分）。2016年度の前回調査より短くなっていますが、1週間当たりの正規の勤務時間は38時間45分とされており、文部科学省は依然として長時間勤務の教師が多い状況と説明しています。",
  },
  {
    q: "公立学校の教員は、どの範囲で異動がありますか？",
    a: "市町村立の小学校・中学校などの教職員の多くは「県費負担教職員」で、任命権は都道府県教育委員会にあります（地方教育行政の組織及び運営に関する法律第37条）。同法第40条により、都道府県内の他の市町村の学校へ転任することがあります。指定都市が設置する学校の教職員は県費負担教職員から除かれています（市町村立学校職員給与負担法第1条）。異動の頻度や範囲の具体的な運用は自治体ごとに異なるため、お相手に確認されることをおすすめします。",
  },
  {
    q: "教員との出会いを探せる結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「教員」「教師」を含む相談所は掲載されていません（2026年12月11日確認）。結婚相談所の会員に教員がどの程度いるかは、当サイトでは確認できていません。無料相談の際に、希望する職業の会員の状況や、職業をどのような書類で確認しているかを直接お問い合わせください。",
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
  headline: "教員は結婚できない？国勢調査で見る教員の未婚率と、勤務時間・人事異動の制度",
  description: "令和2年国勢調査の職業別配偶関係から計算した教員の年齢別未婚率、令和7年度学校基本調査の教員数・女性比率、学校教員統計の年齢構成、教員勤務実態調査の在校等時間、人事異動と教職調整額の制度を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kyouin/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "教員の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/kyouin/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKyouin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "教員の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          教員は結婚できない？国勢調査で見る教員の未婚率と、勤務時間・人事異動の制度
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（人数・時間・制度は同日に文部科学省の公表資料、総務省統計局「令和2年国勢調査」、e-Gov法令検索で確認。未婚率・合計・割合の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、教員の未婚率は就業者全体と同じか低い水準です。婚活では勤務時間と異動の範囲を確認しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが計算した30〜34歳の教員の未婚率は<strong>男性33.2%・女性38.6%</strong>で、就業者全体（男性45.7%・女性41.8%）より低い水準です。女性は45歳以上で就業者全体をやや上回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>小学校から高等学校・特別支援学校までの本務教員は<strong>995,763人</strong>で、女性の割合は51.8%です（2025年5月1日現在・学校基本調査。合計と割合は当サイトによる計算）。小学校は女性が62.7%、高等学校は34.1%です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>10・11月の教諭の在校等時間は、平日1日当たり<strong>小学校10時間45分・中学校11時間01分</strong>、土日は中学校で2時間18分です（教員勤務実態調査 令和4年度）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市町村立の小中学校などの教職員の多くは任命権が<strong>都道府県教育委員会</strong>にあり、都道府県内の他の市町村の学校へ転任することがあります（地方教育行政の組織及び運営に関する法律第37条・第40条）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">教員の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計には、職業（中分類）と配偶関係を組み合わせた表があり、中分類に「教員」の区分があります。当サイトでは、全国の教員と就業者全体について、年齢階級ごとに「未婚の人数 ÷（未婚＋有配偶＋死別・離別の人数）」で未婚率を計算しました（配偶関係が不詳の人は除いています）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>教員・男性</th><th className={th}>就業者全体・男性</th><th className={th}>教員・女性</th><th className={th}>就業者全体・女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.tm}</td><td className={td}>{r.am}</td><td className={td}>{r.tf}</td><td className={td}>{r.af}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の教員は、表のすべての年齢階級で就業者全体より未婚率が低く、35〜39歳では21.6%（就業者全体32.2%）です。女性の教員は、25〜44歳では就業者全体とほぼ同じ水準で、45〜49歳では19.5%（同18.4%）、55〜59歳では15.3%（同11.1%）と、45歳以上で就業者全体を上回っています。
            </p>
            <p>
              この統計の「教員」には、小・中・高等学校の教員のほか、幼稚園や大学などの教員も含まれます（保育士は別の区分です）。また、抽出による標本誤差を含み、人数は10人単位に四捨五入されています。未婚率は2020年10月1日時点の状態を示すもので、教員になる前後のどの時点で結婚したかや、個人の結婚のしやすさを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（15歳以上）－全国（未婚・有配偶・死別・離別・配偶関係「不詳」の各表。2026年12月11日確認）。未婚率は同表の人数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">学校種別の教員数と女性の割合（2025年5月1日現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>学校種</th><th className={th}>本務教員数</th><th className={th}>うち女性</th><th className={th}>女性の比率</th></tr></thead>
                <tbody>
                  {teachers.map((r) => (
                    <tr key={r.type} className="border-t border-[#E5DCCF]"><td className={td}>{r.type}</td><td className={td}>{r.n}</td><td className={td}>{r.f}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              小学校・中学校・義務教育学校・高等学校・中等教育学校・特別支援学校の本務教員を合計すると995,763人、うち女性は515,692人（51.8%）、男性は480,071人です（当サイトによる計算）。文部科学省は、教員に占める女性の割合が中学校（45.0%）、高等学校（34.1%）、特別支援学校（63.0%）でそれぞれ過去最高になったと公表しています。
            </p>
            <p>
              学校種によって男女の構成は大きく異なり、小学校と特別支援学校では女性が6割を超え、高等学校では男性が約3分の2を占めます。お相手の学校種によって、職場の男女構成も異なると考えられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KIHON_PDF} target="_blank" rel="noopener noreferrer" className="underline">文部科学省「令和7年度学校基本調査の公表について」表1 初等中等教育機関、専修学校・各種学校の学校数、在学者数、教員数</a>、<a href={KIHON_URL} target="_blank" rel="noopener noreferrer" className="underline">同 結果の概要</a>（いずれも2026年12月11日確認）。合計・男性の人数・合計の女性割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公立学校の教員の平均年齢と年齢構成（2025年10月1日現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>学校種</th><th className={th}>平均年齢</th><th className={th}>30歳未満の比率</th><th className={th}>50歳以上の比率</th></tr></thead>
                <tbody>
                  {ages.map((r) => (
                    <tr key={r.type} className="border-t border-[#E5DCCF]"><td className={td}>{r.type}</td><td className={td}>{r.avg}</td><td className={td}>{r.u30}</td><td className={td}>{r.o50}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              令和7年度学校教員統計（中間報告）によると、公立小学校・中学校・高等学校では、前回調査（令和4年度）と比べて30歳未満の比率が上がり、50歳以上の比率が下がっています。公立小学校の本務教員375,340人のうち、25〜29歳が14.3%、30〜34歳が14.3%、35〜39歳が13.4%で、20代後半から30代が4割を超えています。
            </p>
            <p>
              なお、この資料は中間報告であり、確定値は2027年3月に公表される予定です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KYOUIN_PDF} target="_blank" rel="noopener noreferrer" className="underline">文部科学省「令和7年度学校教員統計（中間報告）の公表」調査結果のポイント（1）年齢 ①平均年齢・②年齢構成</a>、<a href={KYOUIN_URL} target="_blank" rel="noopener noreferrer" className="underline">同 結果の概要</a>（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">教員の勤務時間（教員勤務実態調査 令和4年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              文部科学省が2022年度に実施した調査で、10・11月のフルタイムの常勤教員の1日当たりの在校等時間は次のとおりです（時間:分。1分未満切り捨て）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種・曜日</th><th className={th}>小学校 2016年度</th><th className={th}>小学校 2022年度</th><th className={th}>中学校 2016年度</th><th className={th}>中学校 2022年度</th><th className={th}>高等学校 2022年度（参考値）</th></tr></thead>
                <tbody>
                  {hours.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.e28}</td><td className={td}>{r.e4}</td><td className={td}>{r.j28}</td><td className={td}>{r.j4}</td><td className={td}>{r.h4}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2016年度の前回調査と比べて、平日・土日ともにすべての職種で在校等時間は減少しましたが、文部科学省は「依然として長時間勤務の教師が多い状況」と説明しています。1週間当たりの正規の勤務時間は38時間45分です。中学校の教諭の土日の在校等時間2時間18分のうち、部活動・クラブ活動が1時間29分を占めています。
            </p>
            <p>
              夏季休業期間（8月）の平日20日のうち、教諭が所定の勤務時間を勤務した日数は小学校で5.6日、中学校で8.4日で、年休等は小学校12.5日、中学校8.7日でした。学期中と長期休業中で働き方が大きく異なる点は、結婚後の休暇の取り方を考える際の参考になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KINMU_PDF} target="_blank" rel="noopener noreferrer" className="underline">文部科学省「教員勤務実態調査（令和4年度）【確定値】について（概要）」</a>、<a href={KINMU_URL} target="_blank" rel="noopener noreferrer" className="underline">同「教員勤務実態調査について」</a>（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公立学校の教員の給与と人事異動の制度</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              公立学校の教育職員（校長・副校長・教頭などを除く）には、時間外勤務手当・休日勤務手当は支給されず、代わりに給料月額に一定の割合を掛けた「教職調整額」が支給されます（公立の義務教育諸学校等の教育職員の給与等に関する特別措置法第3条）。2025年の法改正により、割合は次のとおり段階的に引き上げられます（同法附則第2項）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>期間</th><th className={th}>教職調整額の基準</th></tr></thead>
                <tbody>
                  {chousei.map((r) => (
                    <tr key={r.term} className="border-t border-[#E5DCCF]"><td className={td}>{r.term}</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              人事異動については、市町村立の小学校・中学校・義務教育学校・特別支援学校などの教職員の多くが「県費負担教職員」にあたり、その任命権は都道府県教育委員会に属します（地方教育行政の組織及び運営に関する法律第37条）。都道府県教育委員会は市町村教育委員会の内申を受けて任免などを行い（同第38条）、県費負担教職員を同じ都道府県内の他の市町村の学校へ転任させることができます（同第40条）。一方、指定都市が設置する学校の教職員は県費負担教職員から除かれています（市町村立学校職員給与負担法第1条）。
            </p>
            <p>
              このため、公立の小中学校の教員は、結婚後も勤務地が同じ都道府県内で変わる可能性があります。異動の頻度や通勤距離への配慮などの運用は、各都道府県・指定都市の教育委員会が定めており、当サイトでは全国共通の基準を確認できていません。私立学校の教員の場合は、学校法人ごとの規程によります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KYUTOKU_URL} target="_blank" rel="noopener noreferrer" className="underline">公立の義務教育諸学校等の教育職員の給与等に関する特別措置法（e-Gov法令検索）</a> 第3条・附則第2項、<a href={CHIKYO_URL} target="_blank" rel="noopener noreferrer" className="underline">地方教育行政の組織及び運営に関する法律（e-Gov法令検索）</a> 第37条・第38条・第40条、<a href={FUTAN_URL} target="_blank" rel="noopener noreferrer" className="underline">市町村立学校職員給与負担法（e-Gov法令検索）</a> 第1条（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">教員との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と制度をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも勤務先や担当業務によって異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>公立・私立の別と学校種（公立の小中学校であれば、異動の範囲が都道府県内か指定都市内か）</li>
              <li>平日の帰宅時間の目安と、部活動の顧問などによる土日の勤務の有無</li>
              <li>長期休業中（夏季など）の勤務の状況と、休暇を取りやすい時期</li>
              <li>結婚後の住まいの場所と、異動があった場合の通勤や共働きの続け方</li>
            </ul>
            <p>
              年齢別の未婚率の全体像は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで紹介しています。同じく子どもに関わる職業として<Link href="/knowledge/hoikushi/" className="text-[#A08447] underline">保育士の婚活</Link>のページ、勤務時間の制度が特徴的な職業として<Link href="/knowledge/ishi/" className="text-[#A08447] underline">医者（医師）との婚活</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">教員との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「教員」「教師」を含む相談所は確認できませんでした（2026年12月11日時点）。結婚相談所の会員に教員がどの程度在籍しているかについても、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>
              教員との出会いを希望される場合や、ご自身が教員で勤務時間に合わせて活動したい場合は、無料相談の際に、希望する職業の会員の状況、お見合いの曜日・時間帯の調整のしやすさ、職業の確認方法を質問することをおすすめします。料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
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
