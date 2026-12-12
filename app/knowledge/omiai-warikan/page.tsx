import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// お見合いのお茶代（飲食代）を誰が支払うかについて、連盟・結婚相談所の公式ページ（ルール＆マナー・よくある質問・利用規約・会員向け手引き・自社コラム）を
// 2026-12-12 に当サイトが直接取得して確認したもの（推測で埋めていない）。引用は原文どおり。
// ・IBJ（日本結婚相談所連盟）https://www.ibjapan.com/success/manners 〈時間とお会計〉〈婚活カウンセラーの同席〉〈デート費用〉、
//   https://www.ibjapan.com/success/omiai 〈当日のお会計〉
// ・NNR（日本仲人連盟）会員向け手引き「NNR お見合い・交際～ご成婚までの手引き」（男性用PDF）https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf
//   〈お見合い終わりに〉〈デート費用について〉（PDF作成日 2026-10-06）
// ・リングベル https://ringbell-marriage.com/faq 〈お見合い当日はどこで、どのくらい会いますか？お茶代は？〉〈月会費以外にかかる費用はありますか？お見合い料は？〉
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq 〈お見合いの費用はどうしたらいいですか?〉
// ・東京フォリパートナー（自社コラム 2026-10-29）https://folli.jp/matchmaking/24537/ 〈お見合いのお茶代は誰が払うべき？〉〈仮交際の初回デートは男性が奢るべき？〉
// ・エン婚活エージェント https://en-konkatsu.com/rule/ 会員規約 第17条（同意事項）(7)（2026年7月1日改定）
// ・naco-do https://naco-do.com/question/ 〈費用はいくらかかりますか？〉（JavaScript描画のため headless で取得）
// ・オーネット（自社コラム 2025-10-01）https://onet.co.jp/marriage_column/3499/ 〈会計を済ませ退店〉
//   オーネット調査（2026-04-28 ニュースリリース）https://onet.co.jp/announce/release/2026/20260428/
// ・パートナーエージェント（自社コラム 2018年）https://www.p-a.jp/word/2018/11-22/ 〈結婚相談所で知り合った場合は？〉、https://www.p-a.jp/sentence/datingbill.html 〈デート代に対する男性の心得〉
// ・記載を確認できなかったページ：IBJメンバーズ https://www.loungemembers.com/faq 、サンマリエ https://www.sunmarie.co.jp/qa/ 、ムスベル https://www.musbell.co.jp/faq/ 、
//   パートナーエージェント https://www.p-a.jp/visitor/questions/ 、スマリッジ https://s-marriage.jp/userpolicy/ 、TMS（全国結婚相談事業者連盟）https://www.nakoudonet.com/faq/
//   ツヴァイ https://www.zwei.com/faq/ は 2026-12-12 に curl（ブラウザ相当ヘッダー）・headless とも 403 で取得できず。
//   日本仲人協会・良縁ネット・コネクトシップは、公式の公開ページで記載を確認できず。
// ・喫茶店のコーヒー価格：総務省統計局 小売物価統計調査（動向編）2026年10月 第1表「主要品目の都市別小売価格」
//   e-Stat statInfId=000040527019（fileKind=0, xlsx）品目「コーヒー(外食)(喫茶店)」銘柄符号2162・1杯。
//   都道府県庁所在市47市（東京都区部を含む）の最低・最高・中央値・単純平均は当サイトが計算した値（全国平均は同表に掲載なし）。
// ・本文の「8件」は ruleRows の件数、「5件」はそのうち男性負担をルール・マナー・慣例として示した件数（IBJ・NNR・リングベル・P!っと縁結び・東京フォリパートナー。当サイトが数えた値）。行を変えたら本文の数も直す。

const CHECKED = "2026年12月12日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai";
const NNR_GUIDE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const ONET_SURVEY_URL = "https://onet.co.jp/announce/release/2026/20260428/";
const ESTAT_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040527019&fileKind=0";

type RuleRow = {
  name: string;
  kind: string;
  /** お見合いのお茶代・飲食代についての記載（原文の要旨） */
  rule: string;
  /** 記載の位置づけ */
  status: string;
  doc: string;
  url: string;
};

const ruleRows: RuleRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    kind: "連盟",
    rule: "お見合い当日のお相手女性の「お茶代」は、男性が支払うのがルール。お茶代は当日その場で支払う。同席する婚活カウンセラーのお茶代は、事前に担当カウンセラーに確認する",
    status: "ルールとして明記",
    doc: "お見合いと交際のルール＆マナー〈時間とお会計〉、お見合いの仕組みと流れ〈当日のお会計〉",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR（日本仲人連盟）",
    kind: "連盟",
    rule: "お茶代は、男性が支払うのがルール＆マナー。オンラインの場合はお茶代の支払いはない。「お茶代を女性に払わせる」をお見合いでのNG行動に挙げている",
    status: "ルール＆マナーとして明記（会員向け手引き）",
    doc: "NNR お見合い・交際～ご成婚までの手引き（男性用PDF）",
    url: NNR_GUIDE_URL,
  },
  {
    name: "リングベル",
    kind: "相談所",
    rule: "お茶代は、慣例として男性会員が負担することが一般的（相談所への支払いではない）。お見合い当日のカフェ・ラウンジ代と交通費は実費",
    status: "慣例として記載",
    doc: "よくある質問〈お見合い当日はどこで、どのくらい会いますか？お茶代は？〉",
    url: "https://ringbell-marriage.com/faq",
  },
  {
    name: "P!っと縁結び",
    kind: "相談所",
    rule: "お見合いの際のお相手女性のお茶代は、男性が支払うのがルール＆マナー",
    status: "ルール＆マナーとして明記",
    doc: "よくある質問〈お見合いの費用はどうしたらいいですか?〉",
    url: "https://pi-enmusubi.pipjapan.co.jp/faq",
  },
  {
    name: "東京フォリパートナー",
    kind: "相談所",
    rule: "結婚相談所を通じたお見合いでは、多くの連盟・相談所で「お見合い時のお茶代は男性側の負担」というルールが設けられていると説明し、所属先にルールがある場合はルールを優先するよう案内",
    status: "自社コラムで説明",
    doc: "コラム「奢り・割り勘論争」の最終結論（2026年10月29日）",
    url: "https://folli.jp/matchmaking/24537/",
  },
  {
    name: "エン婚活エージェント",
    kind: "相談所",
    rule: "コンタクト（お見合い）や交際期間中に発生する交通費や飲食代などの費用は、全額自己負担。会員どうしでどう分担するかの定めは確認できず",
    status: "規約で自己負担と明記（分担の定めはなし）",
    doc: "会員規約 第17条(7)（2026年7月1日改定）",
    url: "https://en-konkatsu.com/rule/",
  },
  {
    name: "naco-do（ナコード）",
    kind: "相談所",
    rule: "入会金・月額利用料のほか、お見合い時の飲食代がかかる場合があると案内。誰が支払うかの記載は確認できず",
    status: "費用の発生のみ記載",
    doc: "よくある質問〈費用はいくらかかりますか？〉",
    url: "https://naco-do.com/question/",
  },
  {
    name: "オーネット",
    kind: "相談所",
    rule: "自社のお見合いでのルールの記載は確認できず。コラムでは「近年では割り勘をルールと定める結婚相談所が増えてきています」とし、支払いに不安があれば事前に相談所に相談するよう案内",
    status: "自社ルールは確認できず",
    doc: "コラム「お見合い当日はどう進める？」（2025年10月1日）",
    url: "https://onet.co.jp/marriage_column/3499/",
  },
];

const noneRows: { name: string; note: string; url: string; label: string }[] = [
  { name: "IBJメンバーズ", note: "公開ページで確認できず", url: "https://www.loungemembers.com/faq", label: "よくあるご質問" },
  { name: "パートナーエージェント", note: "お見合い（ファーストコンタクト）のお茶代は公開ページで確認できず（交際中のデート代のコラムは次章）", url: "https://www.p-a.jp/visitor/questions/", label: "Q&A" },
  { name: "サンマリエ", note: "公開ページで確認できず", url: "https://www.sunmarie.co.jp/qa/", label: "よくある質問" },
  { name: "ムスベル", note: "公開ページで確認できず", url: "https://www.musbell.co.jp/faq/", label: "よくあるご質問" },
  { name: "スマリッジ", note: "利用規約にお見合いのキャンセル料の定めはあるが、飲食代の負担の記載は確認できず", url: "https://s-marriage.jp/userpolicy/", label: "利用規約" },
  { name: "TMS（全国結婚相談事業者連盟）", note: "公開ページで確認できず（契約・支払いは加盟相談所が承ると案内）", url: "https://www.nakoudonet.com/faq/", label: "よくあるご質問" },
  { name: "ツヴァイ", note: "公式サイトが当サイトからの取得を受け付けず（403）、確認できず", url: "https://www.zwei.com/", label: "公式サイト" },
];

type DateRow = { name: string; rule: string; doc: string; url: string };

const dateRows: DateRow[] = [
  {
    name: "IBJ",
    rule: "毎回のデート代や食事代を男性がすべて負担するというルールはない。ただし、交際を円滑に進めるため男性が多めに支払うことをすすめ、食事代は男性・カフェ代は女性など、金額に応じたバランスの取り方を例示",
    doc: "お見合いと交際のルール＆マナー〈デート費用〉",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR（日本仲人連盟）",
    rule: "デートの費用はほどほどに抑える。年代によって感覚に差はあるが、基本的には男性が費用を負担する意識を持つことが望ましい",
    doc: "会員向け手引き（男性用PDF）〈デート費用について〉",
    url: NNR_GUIDE_URL,
  },
  {
    name: "エン婚活エージェント",
    rule: "交際期間中に発生する交通費や飲食代などの費用は、全額自己負担（会員間の分担の定めは確認できず）",
    doc: "会員規約 第17条(7)",
    url: "https://en-konkatsu.com/rule/",
  },
  {
    name: "パートナーエージェント",
    rule: "結婚相談所で知り合った相手とのデートについて、必ず割り勘でなければならないという決まりも、男性が払うという決まりもないと説明（2018年のコラム）。別のページでは、初回のデート代は男性が負担することで好感度が上がると案内",
    doc: "コラム「結婚相談所で知り合った相手とのデートは割り勘？それとも？」、「婚活中のデート代」",
    url: "https://www.p-a.jp/word/2018/11-22/",
  },
  {
    name: "東京フォリパートナー",
    rule: "仮交際に入ってからのデート代には、所属連盟の明確なルールがないケースがほとんどと説明",
    doc: "コラム「奢り・割り勘論争」の最終結論〈仮交際の初回デートは男性が奢るべき？〉",
    url: "https://folli.jp/matchmaking/24537/",
  },
];

const coffeeRows: { city: string; price: string }[] = [
  { city: "東京都区部", price: "641円" },
  { city: "札幌市", price: "545円" },
  { city: "仙台市", price: "570円" },
  { city: "横浜市", price: "530円" },
  { city: "名古屋市", price: "485円" },
  { city: "京都市", price: "603円" },
  { city: "大阪市", price: "470円" },
  { city: "広島市", price: "530円" },
  { city: "福岡市", price: "513円" },
];

export const metadata: Metadata = {
  title: "お見合いのお茶代は割り勘？結婚相談所・連盟の公式ルールを比較（IBJ・NNRほか）",
  description:
    "お見合いのお茶代を割り勘にしてよいかを、IBJ・日本仲人連盟と結婚相談所各社の公式ページで確認しました。お見合いは男性負担をルールとする連盟・相談所がある一方、交際後のデート代に男性負担の決まりはないとする案内もあります。喫茶店のコーヒー価格も掲載しています。",
  alternates: { canonical: "/knowledge/omiai-warikan/" },
};

const faqs = [
  {
    q: "結婚相談所のお見合いで、お茶代を割り勘にしてもよいですか？",
    a: "当サイトが2026年12月12日に確認したところ、IBJは公式サイトで、お見合い当日のお相手女性のお茶代は「男性が支払うのがルール」と案内しています。日本仲人連盟（NNR）の会員向け手引きとP!っと縁結びのよくある質問も、男性が支払うのが「ルール＆マナー」と記載しています。所属する連盟・相談所がこのように定めている場合、割り勘はルールに沿わない扱いになります。一方、相談所によってはルールを明記していないところもあるため、入会前と初めてのお見合いの前に担当者へご確認ください。",
  },
  {
    q: "お見合いで女性が自分の分を払うと言ったら、どうすればよいですか？",
    a: "日本仲人連盟（NNR）の男性向け手引きは、女性の「私の分はお支払いします！」という言葉を真に受けず、男性がスマートに支払うよう案内しています。IBJも、女性は「ありがとうございます」の一言を忘れずに、と記載しています。所属先のルールが男性負担であれば、ルールに沿って男性が支払うのが基本です。",
  },
  {
    q: "仲人（カウンセラー）が同席する場合、そのお茶代は誰が払いますか？",
    a: "IBJは、同席する婚活カウンセラーのお茶代については事前に担当の婚活カウンセラーに確認するよう案内しています。地域が異なる場合はカウンセラーが遠方から来ることもあるため、お茶代の負担を事前に確認して準備しておくよう記載しています。具体的な負担者は相談所によって異なるため、当サイトでは一律の答えを示していません。",
  },
  {
    q: "仮交際に入った後のデート代も男性が払う決まりですか？",
    a: "IBJは、結婚相談所での交際では毎回のデート代や食事代を男性がすべて負担するというルールはないと案内しています。ただし、交際を円滑に進めるために男性が多めに支払うことをすすめ、食事代は男性・カフェ代は女性といった分け方を例に挙げています。日本仲人連盟（NNR）は、基本的には男性が費用を負担する意識を持つことが望ましいとしています。お見合いのお茶代とは扱いが異なる点にご注意ください。",
  },
  {
    q: "オンラインのお見合いでもお茶代はかかりますか？",
    a: "日本仲人連盟（NNR）の男性向け手引きは、オンラインの場合はお茶代の支払いはないと記載しています。その他の連盟・相談所については、当サイトが確認した公開ページにオンラインお見合いの費用負担の記載はありませんでした。",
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
  headline: "お見合いのお茶代は割り勘？結婚相談所・連盟の公式ルールを比較（IBJ・NNRほか）",
  description: "結婚相談所のお見合いのお茶代と仮交際後のデート代を誰が支払うかについて、IBJ・日本仲人連盟（NNR）と結婚相談所各社の公式ページの記載を比較し、小売物価統計調査の喫茶店のコーヒー価格とあわせて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-warikan/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合いのお茶代と割り勘", item: "https://mu-su-bi-ba.com/knowledge/omiai-warikan/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeOmiaiWarikan() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合いのお茶代と割り勘" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合いのお茶代は割り勘？結婚相談所・連盟の公式ルールを比較（IBJ・NNRほか）
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（記載は同日に各連盟・相談所の公式サイトのルール＆マナー・よくある質問・利用規約・会員向け手引き・コラム、e-Statの小売物価統計調査で確認。件数・価格の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />お見合いのお茶代は、男性が支払うことをルールとして明記している連盟・相談所があります。割り勘にする前に所属先のルールをご確認ください
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは、お見合い当日のお相手女性のお茶代は<strong>「男性が支払うのがルール」</strong>と公式サイトで案内しています。日本仲人連盟（NNR）の会員向け手引きとP!っと縁結びも、男性が支払うのが<strong>「ルール＆マナー」</strong>と記載しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した連盟・相談所のうち、お見合いのお茶代・飲食代の扱いに触れていたのは<strong>8件</strong>で、男性負担をルールやマナー、慣例として示していたのは<strong>5件</strong>でした。確認した範囲では、割り勘を自社のルールとして明記した公開ページはありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>仮交際以降のデート代について、IBJは<strong>「男性がすべて負担するというルールはありません」</strong>と案内しています。お見合いのお茶代とは扱いが異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>喫茶店のコーヒー1杯の価格（2026年10月）は、都道府県庁所在市47市で397円〜730円、中央値513円でした。2人分のお茶代はこの2倍程度が目安ですが、ホテルラウンジの料金はこの統計に含まれていないため、会場によって変わります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">連盟・結婚相談所ごとのお見合いのお茶代のルール</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>連盟・結婚相談所の公開ページで、お見合いのお茶代・飲食代を誰が支払うかの記載を確認し、原文の内容のまま整理しました。「記載の位置づけ」は、ルールとして明記しているのか、慣例やコラムでの説明なのかを当サイトが区別したものです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>区分</th><th className={th}>お見合いのお茶代・飲食代についての記載</th><th className={th}>記載の位置づけ</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {ruleRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.kind}</td><td className={td}>{r.rule}</td><td className={td}>{r.status}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJとNNRはいずれも、お見合いのお茶代を男性が支払うことを「ルール」として示しています。IBJの加盟相談所であるリングベルは「慣例として男性会員様にご負担いただくことが一般的」と、ルールではなく慣例として記載しています。エン婚活エージェントの規約は、飲食代などを会員の「全額自己負担」とするもので、相談所が費用を負担しないことを定めた条項です。男女のどちらが支払うかは定めていません。
            </p>
            <p>
              オーネットはコラムで「近年では割り勘をルールと定める結婚相談所が増えてきています」と記載していますが、どの相談所かは示されておらず、当サイトでも割り勘を自社のルールとして公開している相談所は確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いの仕組みと流れ」</a>〈当日のお会計〉（いずれも{CHECKED}確認）。NNRの手引きは会員向けに公開されているPDFです。naco-doのよくある質問はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お茶代の記載を確認できなかった連盟・相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の連盟・相談所は、公式サイトのよくある質問・規約などを確認しましたが、お見合いのお茶代を誰が支払うかの記載を確認できませんでした。会員向けの資料や担当者からの説明で定めている可能性があるため、「ルールがない」という意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>確認結果</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {noneRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.note}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.label}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              このほか、日本仲人協会・良縁ネット・コネクトシップについても、お見合いのお茶代の扱いを公開ページで確認できませんでした。これらの連盟・ネットワークを利用する相談所に入会する場合は、無料相談の際にご確認ください。各連盟の違いは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">男性が支払うとされている理由（公式の記載から）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>お見合いのお茶代を男性が支払う理由を詳しく説明している公式ページは多くありませんが、確認した文書には次の記載があります。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJは、男性が支払うことを「ルール」と位置づけたうえで、女性は「ありがとうございます」の一言を忘れずに、と双方の振る舞いを案内しています。</li>
              <li>日本仲人連盟（NNR）の男性向け手引きは、「男性がお茶代を出さなかったことで交際に発展しなかったケースもあります」と記載し、女性の申し出を真に受けずに男性が支払うよう案内しています。</li>
              <li>東京フォリパートナーはコラムで、お見合いのお茶代は「個人の価値観ではなく、所属する連盟・相談所の公式ルールとして定められているもの」と説明し、一般的なデートの会計とは位置づけが異なるとしています。</li>
            </ul>
            <p>
              このように、各社の記載は「所属先のルールだから」「交際に影響することがあるから」という説明にとどまっており、男性負担とされた経緯を示した公式の記載は確認できませんでした。当サイトでは、これ以外の理由を推測して記載することは控えています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いと交際のルール＆マナー」</a>、<a href={NNR_GUIDE_URL} target="_blank" rel="noopener noreferrer" className="underline">NNR お見合い・交際～ご成婚までの手引き（男性用）</a>、<a href="https://folli.jp/matchmaking/24537/" target="_blank" rel="noopener noreferrer" className="underline">東京フォリパートナー コラム</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合いのお茶代はいくらか（小売物価統計調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              総務省統計局の小売物価統計調査では、喫茶店のコーヒー1杯の価格を都市別に公表しています。2026年10月分の都道府県庁所在市47市（東京都区部を含む）の値を当サイトが集計したところ、最も低いのは福島市の397円、最も高いのは宮崎市の730円で、中央値は513円、単純平均は512.1円でした。主な都市の価格は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都市</th><th className={th}>コーヒー（喫茶店）1杯</th></tr></thead>
                <tbody>
                  {coffeeRows.map((r) => (
                    <tr key={r.city} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.city}</td><td className={td}>{r.price}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              お見合いでは男性が2人分を支払うことになるため、東京都区部の価格で計算すると1,282円が目安です。ただし、IBJはお見合い場所について「基本的にはシティホテルのラウンジで待ち合わせをしてお茶をする」と案内しており、ホテルラウンジの料金はこの統計の対象に含まれていません。会場の価格帯は相談所が指定することが多いため、事前に担当者へご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「小売物価統計調査（動向編）」2026年10月 第1表 主要品目の都市別小売価格（e-Stat）</a>、品目「コーヒー(外食)(喫茶店)」（{CHECKED}取得）。最低・最高・中央値・平均・2人分の金額は当サイトが計算した値で、全国平均は同表に掲載されていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仮交際以降のデート代の扱い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>お見合いの後、仮交際に進んでからのデート代については、お見合いのお茶代とは異なる案内をしている連盟・相談所があります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>交際中のデート代についての記載</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {dateRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.rule}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJ・パートナーエージェント・東京フォリパートナーは、交際中のデート代に男性負担の決まりはないと説明しています。一方、IBJは男性が多めに支払うことをすすめ、NNRは基本的に男性が負担する意識を持つことが望ましいとしており、「割り勘でよい」と言い切っている公式の記載は確認できませんでした。交際期間の目安は<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間</Link>、仮交際から先に進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className="text-[#A08447] underline">仮交際から真剣交際に進む確率</Link>のページで紹介しています。
            </p>
            <p>
              参考として、オーネットが2026年4月に全国の25〜34歳の独身男女373人を対象に行った調査では、初デートでレストランやカフェに行った際の支払いについて、「時と場合により対応を考える」が27.1%、「男性が支払うことが基本である」が26.0%、「割り勘で支払うことが基本である」が23.9%でした。この調査は結婚相談所のお見合いに限った質問ではないため、相談所のルールとは分けてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href={ONET_SURVEY_URL} target="_blank" rel="noopener noreferrer" className="underline">結婚相談所「オーネット」調査「初デート時の食事代支払いに関する意識調査」</a>（2026年4月28日公表。調査期間2026年4月8日〜15日、インターネット調査）（いずれも{CHECKED}確認）。パートナーエージェントのコラムは2018年の記事です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前とお見合いの前に相談所で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会前の無料相談や初めてのお見合いの前に、次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>所属する連盟・相談所で、お見合いのお茶代を誰が支払うルールになっているか</li>
              <li>お相手が別の連盟や別の相談所の会員の場合に、どちらのルールに従うか</li>
              <li>カウンセラーが同席する場合、カウンセラーのお茶代を誰が負担するか</li>
              <li>お見合いの会場（ホテルラウンジ・カフェなど）と、おおよその価格帯</li>
              <li>オンラインのお見合いや、仮交際以降のデート代についての相談所の考え方</li>
            </ul>
            <p>
              お茶代とは別に、お見合い1回ごとに相談所へ支払う「お見合い料」がかかるプランもあります。お見合い料やキャンセル料は<Link href="/knowledge/omiai-cancel/" className="text-[#A08447] underline">お見合いのキャンセル料</Link>、料金全体は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>のページで整理しています。お見合いから成婚までの流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、ルール・費用は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kenkyuusha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">研究者の結婚と婚活</Link>
            <Link href="/knowledge/mukoyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婿養子の婚活</Link>
            <Link href="/knowledge/shincho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">身長と婚活</Link>
            <Link href="/knowledge/tenkin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">転勤族の結婚と婚活</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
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
