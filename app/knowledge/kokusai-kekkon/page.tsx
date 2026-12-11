import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-12 確認）。
// ・婚姻件数：厚生労働省「人口動態統計（確定数）」令和7年（2025年）上巻 婚姻 第9.18表「夫妻の国籍別にみた年次別婚姻件数」
//   （e-Stat statInfId=000040503714、2026-09-30公開、CSV）。割合・構成比は同表の件数から当サイトが計算。
// ・婚姻の成立・方式：法の適用に関する通則法 第24条（e-Gov法令検索）
// ・婚姻適齢・重婚の禁止・婚姻の届出：民法 第731条・第732条・第739条（e-Gov法令検索）
// ・外国の方式による婚姻の証書の提出：戸籍法 第41条（e-Gov法令検索）
// ・婚姻届の手続：法務省「婚姻届」（行政手続の案内）
// ・外国人と婚姻する場合の必要書類：川崎市「日本人が外国人と結婚する場合の手続方法について知りたい。」（FAQ No.12342）
// ・日本人向けの婚姻要件具備証明書：岐阜地方法務局「婚姻要件具備証明書の請求について」
// ・在留資格「日本人の配偶者等」：出入国在留管理庁 在留資格のページ・配偶者の場合の提出書類ページ・在留資格認定証明書交付申請ページ
// ・特定継続的役務（結婚相手紹介サービス）：特定商取引に関する法律 第48条、同施行令 第24条・第25条・別表第四 第7号（e-Gov法令検索）
// ・IBJの入会書類：IBJ公式コラム「結婚相談所の入会審査とは？必要な条件と書類を徹底解説」
// ・当サイトの相談所DB（data-agencies-*.json・data-area-agencies.json）で店舗名に「国際」を含むのは4件（2026-12-12 確認）。
// ・外務省の証明関係ページは2026-12-12時点で当サイトの環境から取得できず（403）、本文では外務省の説明を引用していない。

const VITAL_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&query=%E5%A4%AB%E5%A6%BB%E3%81%AE%E5%9B%BD%E7%B1%8D%E5%88%A5%E3%81%AB%E3%81%BF%E3%81%9F%E5%A9%9A%E5%A7%BB%E4%BB%B6%E6%95%B0&layout=dataset&toukei=00450011";
const VITAL_CSV = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503714&fileKind=1";
const TSUSOKU_URL = "https://laws.e-gov.go.jp/law/418AC0000000078";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const KOSEKI_URL = "https://laws.e-gov.go.jp/law/322AC0000000224";
const MOJ_KONIN_URL = "https://www.moj.go.jp/ONLINE/FAMILYREGISTER/5-2.html";
const KAWASAKI_URL = "https://www.city.kawasaki.jp/templates/faq/250/0000012342.html";
const GIFU_URL = "https://houmukyoku.moj.go.jp/gifu/page000001_00015.html";
const ISA_SPOUSE_URL = "https://www.moj.go.jp/isa/applications/status/spouseorchildofjapanese.html";
const ISA_SPOUSE01_URL = "https://www.moj.go.jp/isa/applications/status/spouseorchildofjapanese01.html";
const ISA_COE_URL = "https://www.moj.go.jp/isa/applications/procedures/16-1.html";
const TOKUSHO_URL = "https://laws.e-gov.go.jp/law/351AC0000000057";
const TOKUSHO_REI_URL = "https://laws.e-gov.go.jp/law/351CO0000000295";
const IBJ_SHINSA_URL = "https://www.ibjapan.com/marriage/p_6101/";

const suii = [
  { year: "2006年（ピーク）", total: "730,973件", intl: "44,701件", rate: "6.1%", wife: "35,993件", husband: "8,708件" },
  { year: "2015年", total: "635,225件", intl: "20,984件", rate: "3.3%", wife: "14,815件", husband: "6,169件" },
  { year: "2019年", total: "599,007件", intl: "21,919件", rate: "3.7%", wife: "14,911件", husband: "7,008件" },
  { year: "2020年", total: "525,507件", intl: "15,452件", rate: "2.9%", wife: "9,229件", husband: "6,223件" },
  { year: "2024年", total: "485,092件", intl: "18,420件", rate: "3.8%", wife: "11,517件", husband: "6,903件" },
  { year: "2025年", total: "489,158件", intl: "18,687件", rate: "3.8%", wife: "11,507件", husband: "7,180件" },
];

const kokuseki = [
  { c: "韓国・朝鮮", w: "1,239件", wr: "10.8%", h: "1,714件", hr: "23.9%" },
  { c: "中国", w: "3,057件", wr: "26.6%", h: "1,033件", hr: "14.4%" },
  { c: "フィリピン", w: "2,241件", wr: "19.5%", h: "241件", hr: "3.4%" },
  { c: "タイ", w: "818件", wr: "7.1%", h: "35件", hr: "0.5%" },
  { c: "米国", w: "303件", wr: "2.6%", h: "1,171件", hr: "16.3%" },
  { c: "英国", w: "52件", wr: "0.5%", h: "202件", hr: "2.8%" },
  { c: "ブラジル", w: "262件", wr: "2.3%", h: "281件", hr: "3.9%" },
  { c: "ペルー", w: "96件", wr: "0.8%", h: "115件", hr: "1.6%" },
  { c: "その他の国", w: "3,439件", wr: "29.9%", h: "2,388件", hr: "33.3%" },
  { c: "合計", w: "11,507件", wr: "100%", h: "7,180件", hr: "100%" },
];

const agencies = [
  { name: "Clarence 国際結婚相談所", area: "東京都千代田区", note: "公式サイトのタイトルに「IBJ正規加盟店」と記載" },
  { name: "国際結婚アイムインターナショナル", area: "東京都品川区", note: "公式サイトに、中国大連市の日本語が話せる女性を中心に、東南アジアなど海外の女性と日本人男性を紹介する旨を記載" },
  { name: "国際結婚東京品川結婚相談所", area: "東京都大田区", note: "公式サイト（さくら国際結婚）に、在日中国女性との国際結婚を扱い、日本国内でお見合いから成婚まで完結する旨を記載" },
  { name: "シニア向け 国際結婚相談所", area: "大阪府東大阪市", note: "当サイトのデータベースに公式サイトの登録がなく、サービス内容は確認できていません" },
];

export const metadata: Metadata = {
  title: "外国人と結婚する出会い方と手続き｜国際結婚は2025年に18,687件・婚姻の3.8%",
  description:
    "厚生労働省の人口動態統計（2025年確定数）では、夫妻の一方が外国人の婚姻は18,687件で、全婚姻の3.8%です（当サイトが計算）。相手の国籍別の件数、婚姻届と在留資格「日本人の配偶者等」の手続き、結婚相談所での出会い方を公的資料で整理しています。",
  alternates: { canonical: "/knowledge/kokusai-kekkon/" },
};

const faqs = [
  {
    q: "日本では外国人との結婚はどのくらいありますか？",
    a: "厚生労働省「人口動態統計（確定数）」によると、2025年に夫妻の一方が外国人である婚姻は18,687件でした。全婚姻489,158件に占める割合は3.8%で、およそ26組に1組です（当サイトが計算）。内訳は、夫が日本人・妻が外国人の婚姻が11,507件、妻が日本人・夫が外国人の婚姻が7,180件です。1965年以降で最も多かったのは2006年の44,701件（全婚姻の6.1%）で、2025年はその約4割の水準です。",
  },
  {
    q: "国際結婚の相手はどの国籍が多いですか？",
    a: "2025年の人口動態統計では、夫が日本人・妻が外国人の婚姻で多いのは中国（3,057件）、フィリピン（2,241件）、韓国・朝鮮（1,239件）、タイ（818件）の順です。妻が日本人・夫が外国人の婚姻では、韓国・朝鮮（1,714件）、米国（1,171件）、中国（1,033件）の順です。いずれも「その他の国」が約3割を占めており、この表では国籍の内訳はこれ以上確認できません。",
  },
  {
    q: "日本で外国人と婚姻届を出すには何が必要ですか？",
    a: "法の適用に関する通則法第24条により、婚姻の成立要件は各当事者の本国法によって判断されます。そのため、日本の方式で届け出る場合は、外国人の方が本国法上の婚姻要件を満たしていることを示す書類が必要になります。川崎市の案内では、外国人の方について婚姻要件具備証明書、パスポート、出生証明書、国籍証明書等が必要とされ、国によっては婚姻要件具備証明書が発行されない場合や、ほかの書類が必要な場合があるとされています。必要書類は届出先の市区町村によって異なることがあるため、事前に戸籍の窓口へお問い合わせください。",
  },
  {
    q: "結婚すれば外国人の配偶者は日本に住めますか？",
    a: "日本人の配偶者は、在留資格「日本人の配偶者等」の対象となります（出入国在留管理庁）。在留期間は5年、3年、1年または6月です。新たに入国する場合は在留資格認定証明書の交付申請を行い、配偶者（日本人）の戸籍謄本、外国の機関が発行した結婚証明書、滞在費用を証明する資料、身元保証書、住民票の写し、質問書、夫婦間の交流が確認できる資料（スナップ写真など）を提出します。標準処理期間は1か月〜3か月とされています。婚姻が成立していても、在留資格は審査を経て許可されるものである点にご留意ください。",
  },
  {
    q: "外国人と出会える結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「国際」を含む相談所は4件でした（東京都3件・大阪府1件、2026年12月12日確認）。IBJの公式コラムには、外国籍の方は独身証明書の代わりに大使館や領事館が発行する婚姻要件具備証明書が必要になると記載されています。ただし、各社の会員に外国籍の方がどの程度在籍しているかは、当サイトでは確認できていません。無料相談の際に、外国籍の会員の在籍状況と入会時の確認書類をお問い合わせください。",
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
  headline: "外国人と結婚する出会い方と手続き｜人口動態統計で見る国際結婚の件数・相手の国籍と、婚姻届・在留資格の手続き",
  description: "人口動態統計（2025年確定数）の夫妻の国籍別婚姻件数、法の適用に関する通則法などの条文、婚姻届と在留資格「日本人の配偶者等」の必要書類、結婚相談所で外国人と出会う際の確認事項を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kokusai-kekkon/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "外国人との結婚・出会い", item: "https://mu-su-bi-ba.com/knowledge/kokusai-kekkon/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKokusaiKekkon() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "外国人との結婚・出会い" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          外国人と結婚する出会い方と手続き｜人口動態統計で見る国際結婚の件数・相手の国籍と、婚姻届・在留資格の手続き
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月12日（件数・条文・手続は同日に厚生労働省「人口動態統計」（e-Stat）、e-Gov法令検索、法務省・出入国在留管理庁・法務局・川崎市の公表資料で確認。割合・構成比は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />国際結婚は全婚姻の約26組に1組です。出会いの場を選ぶ前に、婚姻届と在留資格の手続きを把握しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に夫妻の一方が外国人である婚姻は<strong>18,687件</strong>で、全婚姻の<strong>3.8%</strong>です（人口動態統計・割合は当サイトが計算）。2006年の44,701件（6.1%）がピークです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>夫が日本人・妻が外国人の婚姻は11,507件で、相手の国籍は中国・フィリピン・韓国・朝鮮の順に多くなっています。妻が日本人・夫が外国人の婚姻は7,180件で、韓国・朝鮮・米国・中国の順です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>婚姻の成立要件は各当事者の本国法によります（法の適用に関する通則法第24条）。日本で届け出る場合、外国人の方は<strong>婚姻要件具備証明書</strong>などの提出を求められるのが一般的です（川崎市の案内）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後に日本で暮らす場合は、在留資格「日本人の配偶者等」の申請が必要です。標準処理期間は<strong>1か月〜3か月</strong>です（出入国在留管理庁）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国際結婚の件数と推移（人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省「人口動態統計（確定数）」の「夫妻の国籍別にみた年次別婚姻件数」から、夫妻の一方が外国人である婚姻の件数を抜き出しました。全婚姻に占める割合は、同表の件数から当サイトが計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数（総数）</th><th className={th}>夫妻の一方が外国</th><th className={th}>割合（当サイト計算）</th><th className={th}>夫日本・妻外国</th><th className={th}>妻日本・夫外国</th></tr></thead>
                <tbody>
                  {suii.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.total}</td><td className={td}>{r.intl}</td><td className={td}>{r.rate}</td><td className={td}>{r.wife}</td><td className={td}>{r.husband}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              夫妻の一方が外国人である婚姻は、表に掲載されている1965年以降では2006年の44,701件が最も多く、その後は減少しました。2020年には15,452件（全婚姻の2.9%）まで減りましたが、2025年は18,687件で、全婚姻に占める割合は3.8%です。2006年は国際結婚の約8割（80.5%）が「夫日本・妻外国」でしたが、2025年は61.6%で、「妻日本・夫外国」の割合が高まっています（いずれも当サイトによる計算）。
            </p>
            <p>
              なお、この統計は日本で届け出られた婚姻を、日本国内の届出をもとに集計したものです。外国で婚姻し日本に届け出ていないケースの扱いや、夫妻の双方が外国人の婚姻は、上の表の「夫妻の一方が外国」には含まれていません。また、同表の注記によると、2004・2006・2009〜2017年は都道府県からの報告漏れによる再集計が行われており、2017年以前の報告書とは数値が一致しない箇所があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「人口動態統計（確定数）」令和7年 上巻 婚姻 第9.18表 夫妻の国籍別にみた年次別婚姻件数（政府統計の総合窓口 e-Stat）</a>（<a href={VITAL_CSV} target="_blank" rel="noopener noreferrer" className="underline">CSV</a>、2026年9月30日公開、2026年12月12日確認）。割合は同表の件数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">相手の国籍別の件数（2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相手の国籍</th><th className={th}>夫日本・妻外国</th><th className={th}>構成比</th><th className={th}>妻日本・夫外国</th><th className={th}>構成比</th></tr></thead>
                <tbody>
                  {kokuseki.map((r) => (
                    <tr key={r.c} className="border-t border-[#E5DCCF]"><td className={td}>{r.c}</td><td className={td}>{r.w}</td><td className={td}>{r.wr}</td><td className={td}>{r.h}</td><td className={td}>{r.hr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              夫が日本人の場合は、妻の国籍が中国・フィリピン・韓国・朝鮮・タイの4区分で全体の64.0%を占めています。妻が日本人の場合は、夫の国籍が韓国・朝鮮、米国、中国の順に多く、米国と英国を合わせると19.1%で、夫が日本人の場合（3.1%）より高い割合です（いずれも当サイトによる計算）。どちらも「その他の国」が約3割あり、この統計ではベトナムやインドネシアなど個別の国の件数は確認できません。
            </p>
            <p>
              国籍別の件数は、出会いの経路や個人の結婚のしやすさを示すものではありません。また、注記によると、フィリピン・タイ・英国・ブラジル・ペルーは1992年から個別に集計されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「人口動態統計（確定数）」令和7年 上巻 婚姻 第9.18表</a> 2025年の行（2026年12月12日確認）。構成比は同表の件数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">外国人と結婚する手続き（婚姻届）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国籍の異なる二人の婚姻にどの国の法律を適用するかは、法の適用に関する通則法が定めています。同法第24条では、婚姻の成立は各当事者についてその本国法によること、婚姻の方式は婚姻挙行地の法によることとされています。また、当事者の一方の本国法に適合する方式も有効とされていますが、日本で婚姻を挙行する場合に当事者の一方が日本人であるときは除かれています。つまり、日本で日本人と外国人が結婚する場合は、日本の方式（婚姻届の提出）によることになります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場面</th><th className={th}>主な手続き・書類</th><th className={th}>根拠・出典</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日本の方式で婚姻する（創設的届出）</td><td className={td}>婚姻届（成年の証人2名の署名）を市区町村に提出。外国人の方は婚姻要件具備証明書、パスポート、出生証明書、国籍証明書等が必要（国によって異なる）</td><td className={td}>民法第739条、法務省「婚姻届」、川崎市FAQ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>外国の方式で婚姻した（報告的届出）</td><td className={td}>婚姻証書とその訳文、パスポート等を提出。婚姻成立後3か月以内に届け出る</td><td className={td}>戸籍法第41条、川崎市FAQ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日本人が外国の方式で婚姻するための証明</td><td className={td}>法務局で、日本人の婚姻要件具備証明書を請求できる。本人が来庁し、戸籍謄本（発行日から1か月以内）と本人確認書類が必要。代理・郵送は原則不可</td><td className={td}>岐阜地方法務局</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日本法上の主な要件</td><td className={td}>18歳にならなければ婚姻できない（第731条）。配偶者のある者は重ねて婚姻できない（第732条）</td><td className={td}>民法</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              婚姻要件具備証明書は、婚姻する人が本国の法律上の要件（年齢や独身であることなど）を満たしていることを証明する書類です。川崎市の案内では、国によっては婚姻要件具備証明書が発行されない場合や、ほかの書類が必要になる場合があるため、あらかじめ戸籍の窓口に確認するよう求めています。なお、川崎市では、戸籍全部事項証明書（戸籍謄本）の添付は2024年3月1日から原則不要となっています（コンピューター化されていない戸籍を除く）。
            </p>
            <p>
              外国人の方の本国で必要な手続きや書類は国ごとに異なり、当サイトではすべての国の取扱いを確認できていません。外務省の証明に関するページは、2026年12月12日時点で当サイトの環境から内容を確認できなかったため、本ページでは引用していません。具体的な書類は、届出先の市区町村の戸籍窓口と、お相手の国の在日大使館・領事館にご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TSUSOKU_URL} target="_blank" rel="noopener noreferrer" className="underline">法の適用に関する通則法（e-Gov法令検索）</a> 第24条、<a href={MINPO_URL} target="_blank" rel="noopener noreferrer" className="underline">民法（e-Gov法令検索）</a> 第731条・第732条・第739条、<a href={KOSEKI_URL} target="_blank" rel="noopener noreferrer" className="underline">戸籍法（e-Gov法令検索）</a> 第41条、<a href={MOJ_KONIN_URL} target="_blank" rel="noopener noreferrer" className="underline">法務省「婚姻届」</a>、<a href={KAWASAKI_URL} target="_blank" rel="noopener noreferrer" className="underline">川崎市「日本人が外国人と結婚する場合の手続方法について知りたい。」</a>、<a href={GIFU_URL} target="_blank" rel="noopener noreferrer" className="underline">岐阜地方法務局「婚姻要件具備証明書の請求について」</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">在留資格「日本人の配偶者等」の申請</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              婚姻届とは別に、外国人の配偶者が日本で暮らすには在留資格が必要です。日本人の配偶者は在留資格「日本人の配偶者等」の対象で、在留期間は5年、3年、1年または6月とされています。新たに日本へ入国する場合は「在留資格認定証明書交付申請」、すでにほかの在留資格で日本に滞在している場合は「在留資格変更許可申請」を行います。
            </p>
            <p>出入国在留管理庁が示す、配偶者として在留資格認定証明書を申請する際の主な提出書類は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>在留資格認定証明書交付申請書・写真</li>
              <li>配偶者（日本人）の戸籍謄本（全部事項証明書。婚姻の記載がない場合は婚姻届出受理証明書も）</li>
              <li>申請人の国籍国（外国）の機関が発行した結婚証明書</li>
              <li>日本での滞在費用を証明する資料（住民税の課税・納税証明書など）</li>
              <li>配偶者（日本人）の身元保証書と、世帯全員が記載された住民票の写し</li>
              <li>質問書</li>
              <li>夫婦間の交流が確認できる資料（二人で写ったスナップ写真2〜3葉、SNSの記録、通話記録など）</li>
            </ul>
            <p>
              日本で発行される証明書は発行日から3か月以内のものを提出し、外国語の書類には日本語訳を添付するよう求められています。在留資格認定証明書交付申請の手数料はかからず、標準処理期間は1か月〜3か月です。審査の過程でこれ以外の資料を求められる場合もあると記載されています。夫婦間の交流を示す資料の提出が求められていることから、出会いから結婚までのやり取りの記録を残しておくことも、手続きの準備になると考えられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ISA_SPOUSE_URL} target="_blank" rel="noopener noreferrer" className="underline">出入国在留管理庁「在留資格『日本人の配偶者等』」</a>、<a href={ISA_SPOUSE01_URL} target="_blank" rel="noopener noreferrer" className="underline">同（外国人（申請人）の方が日本人の配偶者（夫又は妻）である場合）</a>、<a href={ISA_COE_URL} target="_blank" rel="noopener noreferrer" className="underline">同「在留資格認定証明書交付申請」</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">外国人との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）で、店舗名に「国際」を含む相談所は次の4件でした（2026年12月12日時点）。紹介内容は各社の公式サイトの記載によるもので、当サイトが会員構成やサービスの質を確認したものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>店舗名</th><th className={th}>所在地</th><th className={th}>公式サイトの記載</th></tr></thead>
                <tbody>
                  {agencies.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.area}</td><td className={td}>{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              一般的な結婚相談所でも、外国籍の方が入会できる場合があります。IBJの公式コラムでは、外国籍の方は独身証明書ではなく、大使館や領事館が発行する「婚姻要件具備証明書」が必要になると説明しています。ただし、各社の入会資格（国籍や在留資格の条件）や、外国籍の会員がどの程度在籍しているかは相談所ごとに異なり、当サイトでは確認できていません。
            </p>
            <p>
              結婚を希望する方への異性の紹介で、契約期間が2か月を超え、金額が5万円を超えるものは、特定商取引法の「特定継続的役務」に当たります（特定商取引法施行令第24条・第25条・別表第四）。この場合、契約書面を受け取った日から8日を経過するまでは書面または電磁的記録で契約を解除（クーリング・オフ）できます（特定商取引法第48条）。国際結婚を仲介する事業者との契約がこれに当たるかどうかは契約内容によるため、契約前に書面の内容をご確認ください。国際結婚の仲介業者に特化した公的機関の注意喚起は、当サイトでは確認できませんでした。
            </p>
            <p>外国人との出会いを希望して結婚相談所を利用する場合は、無料相談の際に次の点を確認されることをおすすめします。</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>外国籍の会員がどの程度在籍しているか、相手の国籍・居住地（日本在住か海外在住か）</li>
              <li>外国籍の会員の独身確認に、婚姻要件具備証明書などのどの書類を使っているか</li>
              <li>入会資格に国籍や在留資格の条件があるか（ご自身が外国籍の場合）</li>
              <li>お見合いや交際の際の言語、通訳の有無と費用</li>
              <li>婚姻届や在留資格の手続きを支援するか、支援する場合の範囲と費用</li>
            </ul>
            <p>
              料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>で、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_SHINSA_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「結婚相談所の入会審査とは？必要な条件と書類を徹底解説」</a>、<a href={TOKUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">特定商取引に関する法律（e-Gov法令検索）</a> 第48条、<a href={TOKUSHO_REI_URL} target="_blank" rel="noopener noreferrer" className="underline">特定商取引に関する法律施行令（e-Gov法令検索）</a> 第24条・第25条・別表第四、各社公式サイト（いずれも2026年12月12日確認）。※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/miai-renai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い結婚と恋愛結婚</Link>
            <Link href="/knowledge/saikon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">再婚の婚活</Link>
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
