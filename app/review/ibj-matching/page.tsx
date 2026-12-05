import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-05 新設（12:00 成長ルーチン③・受け皿）：IBJ Matching（旧 PARTY☆PARTY・株式会社IBJ の婚活パーティー）の口コミ・評判。
// A8 提携（FOG・12/4 05e6bed で会場ページ8件に設置）の受け皿が無かったため作成。A8 の個別規約はこの機体から読めないため、
// 既存方針（料金は公式掲載額＋確認日・口コミは出典つき傾向のみ・自作の星なし）に従う。
// 事実は公式（partyparty.jp の /qa・/promise/・/party_types・/company/rule.html・初参加向け検索）と IBJ の決算説明資料・会社概要で 2026-12-05 に確認。
// 会場の Googleマップ口コミ件数は当サイトの店舗データ（2026年8月調査）の値。評価点は転記しない。
// 利用規約は 2026-12-09 に改定予定（公式告知）。規約由来の記載は改定後に再確認する。

const CHECKED = "2026年12月5日";
const OFFICIAL = "https://www.partyparty.jp";
const IR_PDF = "https://www.ibjapan.jp/information/wp-content/uploads/2026/11/0e920da591df742a327bed4efaeeaf58.pdf";

export const metadata: Metadata = {
  title: "IBJ Matching（旧PARTY☆PARTY）の口コミ・評判｜料金・参加者数・本人確認【2026年12月確認】",
  description:
    "IBJ Matching（旧PARTY☆PARTY）の口コミ・評判を出典つきで整理しました。参加条件・本人確認・料金とキャンセル料、IBJ決算資料のパーティー参加者数（2026年1〜9月 262,251人）、会場8か所の口コミ件数を2026年12月5日確認の公式情報で掲載しています。",
  alternates: { canonical: "/review/ibj-matching/" },
};

// IBJ 2026年12月期 第3四半期 決算説明資料「マッチング事業」KPI（2025年は四半期と通期、2026年は1〜3Q）
const KPI = {
  y2025: { participants: [68980, 74818, 91179, 78791], parties: [5695, 6038, 6792, 6045], total: 313768, partiesTotal: 24570 },
  y2026: { participants: [79959, 85704, 96588], parties: [6139, 7082, 8006] },
};
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const p25q3 = sum(KPI.y2025.participants.slice(0, 3));
const p26q3 = sum(KPI.y2026.participants);
const n25q3 = sum(KPI.y2025.parties.slice(0, 3));
const n26q3 = sum(KPI.y2026.parties);
const pct = (a: number, b: number) => (((a - b) / b) * 100).toFixed(1);
const fmt = (n: number) => n.toLocaleString("ja-JP");

// 当サイトの店舗データ（公式サイトが partyparty.jp の会場・2026年8月調査）
const VENUES: [string, string, number][] = [
  ["神戸", "IBJMatching-神戸-PARTY☆PARTY-b008", 127],
  ["梅田", "IBJMatching-梅田-6e8c", 113],
  ["大宮", "IBJMatching-大宮-PARTY☆PARTY-4880", 86],
  ["天神", "IBJMatching-天神-PARTY☆PARTY-73d9", 68],
  ["千葉", "IBJMatching-千葉-PARTY☆PARTY-1ef5", 41],
  ["栄", "IBJMatching-栄-PARTY☆PARTY-d724", 41],
  ["みなとみらい", "IBJMatching-みなとみらい-2377", 15],
  ["博多", "IBJMatching-博多-PARTY☆PARTY-7cbe", 12],
];

const faqs = [
  {
    q: "IBJ Matching と PARTY☆PARTY は同じサービスですか？",
    a: "同じサービスです。公式サイトには「PARTY☆PARTYからサービス名を変更いたしました」と記載されており、運営会社の株式会社IBJの2024年12月期決算説明資料でも、サービス名を「IBJ Matching」に変更したと説明されています。名称変更の正確な日付は、公式サイト・IR資料では確認できませんでした（2026年12月5日確認）。",
  },
  {
    q: "IBJ Matching の参加費はいくらですか？",
    a: "参加費はパーティーごとに異なり、各パーティーのページに表示されます（公式の特定商取引法に基づく表記）。初めて参加する方は、対象のパーティーで「女性無料・男性3,000円」とする初参加限定の料金が案内されています。会員登録は無料で、月会費はかかりません（2026年12月5日確認）。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "公式FAQでは、お客様都合のキャンセルは参加費分のキャンセル料がかかり、無料のパーティーは一律1,000円と案内されています。支払いはクレジットカードまたはコンビニ払いで、当日会場での支払いはできません（2026年12月5日確認）。",
  },
  {
    q: "独身であることの確認はありますか？",
    a: "参加資格は「男女共に18歳以上の独身の方」で、参加には顔写真付きの公的身分証による本人確認が必要です。公式FAQでは、身分証以外の提出物は原則不要とされており、独身証明書の提出は求められていません（パーティーごとの条件で別途必要な場合を除く）。独身であることは自己申告にもとづく点にご留意ください（2026年12月5日確認）。",
  },
  {
    q: "一人で参加する人は多いですか？年齢層は？",
    a: "公式FAQでは、一人で参加する方は大人数パーティーで約8割、プチお見合いパーティーで約9割と案内されています。公式の「お約束」ページでは、参加者は男性30代〜40代前半、女性20代後半〜30代が多いとしています。服装のドレスコードはありません（2026年12月5日確認）。",
  },
  {
    q: "結婚相談所とどちらがよいですか？",
    a: "IBJ Matching はパーティー単位で参加費を支払う形で、月会費や成婚料はかかりません。一方、独身証明書の提出は原則不要で、収入などの条件も自己申告です。結婚相談所（IBJ加盟店など）は入会時に独身証明書などの書類提出を求めるのが一般的で、費用は高くなります。まずは出会いの機会を増やしたい方はパーティー、書類で確認された相手と結婚前提で活動したい方は結婚相談所が向いています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "IBJ Matching（旧PARTY☆PARTY）の口コミ・評判", item: "https://mu-su-bi-ba.com/review/ibj-matching/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const P = "text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const NOTE = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const TD = "p-3 border-b border-[#E5DCCF] align-top leading-relaxed";
const A = "underline";

export default function IbjMatchingReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "IBJ Matching（旧PARTY☆PARTY）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          IBJ Matching（旧PARTY☆PARTY）の口コミ・評判｜料金・参加条件・本人確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（参加条件・料金・本人確認は同日に<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式サイト</a>で確認）／当ページは提携広告（PR）を含みます
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：IBJ Matching の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：東証プライム上場の株式会社IBJが運営する婚活パーティーです。「PARTY☆PARTY」から名称を変更しました。半個室スタイルの会場で全員と1対1で話す形式が中心で、オンラインのマッチングもあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>規模</strong>：IBJの決算説明資料によると、パーティー参加者数は2025年が{fmt(KPI.y2025.total)}人、2026年1〜9月が{fmt(p26q3)}人で、前年同期比{pct(p26q3, p25q3)}%増でした（<a href="#scale" className="underline text-[#A08447]">詳細</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：会員登録・月会費は無料で、参加費はパーティーごとに異なります。初参加の方は対象パーティーで「女性無料・男性3,000円」です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>口コミ・評判</strong>：第三者の口コミサイトでは「真剣な参加者が多い」という声と、「直前に参加条件が緩和された」「男女の人数が告知と違った」という声の両方が見られます（<a href="#reviews" className="underline text-[#A08447]">詳細</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：月会費をかけずに、まず出会いの数を増やしたい方に適しています。独身証明書の提出は原則不要で条件は自己申告のため、書類で確認された相手を求める方は結婚相談所との併用をおすすめします。</span></li>
          </ul>
          <p className={`${NOTE} mt-4`}>※本ページの料金・条件は公式サイトの公表情報にもとづきます（{CHECKED}確認）。公式は利用規約を2026年12月9日に改定すると告知しています。お申し込み前に、各パーティーのページで最新の条件をご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className={H2}>IBJ Matching の基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["運営会社", "株式会社IBJ（東京都新宿区西新宿1-23-7 新宿ファーストウエスト12F・東京証券取引所プライム市場 証券コード6071）"],
                  ["サービス名", "IBJ Matching（公式サイトに「PARTY☆PARTYからサービス名を変更いたしました」と記載。会社の沿革では、婚活パーティー事業を2006年に承継）"],
                  ["届出", "インターネット異性紹介事業 届出受理番号 30090228000"],
                  ["パーティーの形式", "全員と1対1で約8分ずつ話す8対8、約5分ずつ話す12対12など。プロフィールの確認やカップリングは参加者自身のスマートフォンで行います"],
                  ["所要時間・人数", "1.5〜2時間程度。最少開催人数は4対4"],
                  ["会場", "公式サイトのフッターの表記は「全国56店舗の直営店舗」（当サイトの店舗データでは、公式サイトが partyparty.jp の会場8か所を掲載）"],
                  ["オンライン・アプリ", "オンラインマッチングあり。iOS・Android のアプリあり"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[28%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式「よくある質問」</a>／<a href={`${OFFICIAL}/party_types`} target="_blank" rel="noopener noreferrer" className={A}>パーティーの種類</a>／<a href={`${OFFICIAL}/company/rule.html`} target="_blank" rel="noopener noreferrer" className={A}>特定商取引法に基づく表記</a>／<a href="https://www.ibjapan.jp/corporate/overview.html" target="_blank" rel="noopener noreferrer" className={A}>株式会社IBJ 会社概要</a>（{CHECKED}確認）。会場数は、公式サイト内の会場一覧・IBJの会社概要ではそれぞれ異なる数が記載されているため、フッターの表記を掲載しています。
          </p>
        </section>

        <section className="mb-12" id="scale">
          <h2 className={H2}>パーティー参加者数・開催本数（IBJ 決算説明資料）</h2>
          <p className={P}>
            株式会社IBJの決算説明資料（2026年12月期 第3四半期）に掲載されている「マッチング事業」の指標を、当サイトで年・期間ごとに集計しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">期間</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">パーティー参加者数</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">パーティー開催本数</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">1本あたりの参加者（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={TD}>2025年 通期</td><td className={TD}>{fmt(KPI.y2025.total)}人</td><td className={TD}>{fmt(KPI.y2025.partiesTotal)}本</td><td className={TD}>約{(KPI.y2025.total / KPI.y2025.partiesTotal).toFixed(1)}人</td></tr>
                <tr><td className={TD}>2025年 1〜9月</td><td className={TD}>{fmt(p25q3)}人</td><td className={TD}>{fmt(n25q3)}本</td><td className={TD}>約{(p25q3 / n25q3).toFixed(1)}人</td></tr>
                <tr><td className={TD}>2026年 1〜9月</td><td className={TD}>{fmt(p26q3)}人（前年同期比 {pct(p26q3, p25q3)}%増）</td><td className={TD}>{fmt(n26q3)}本（同 {pct(n26q3, n25q3)}%増）</td><td className={TD}>約{(p26q3 / n26q3).toFixed(1)}人</td></tr>
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={IR_PDF} target="_blank" rel="noopener noreferrer" className={A}>株式会社IBJ 2026年12月期 第3四半期 決算説明資料</a>（{CHECKED}確認）。1〜9月の値は四半期の値を当サイトで合計したものです。参加者数は延べ人数で、同じ方が複数回参加した場合はそれぞれ数えられていると考えられます。公式サイトは「累計動員数510万人突破」と記載しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>料金・支払い・キャンセル料</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["会員登録・月会費", "無料（公式「会員登録は無料で月会費はかかりません」）"],
                  ["参加費", "パーティーごとに設定し、各パーティーのページに表示（特定商取引法に基づく表記）。男女で金額が異なるパーティーが多く見られます"],
                  ["初参加の料金", "対象パーティーで「女性無料・男性3,000円」（初めて参加する方限定）"],
                  ["支払い方法", "クレジットカード（VISA・MasterCard・JCB・AMEX）・コンビニ払い。当日会場での支払いはできません"],
                  ["キャンセル料", "お客様都合のキャンセルは参加費分。無料のパーティーは一律1,000円"],
                  ["遅刻", "開始から30分以上遅れた場合は参加できず、返金・振替もありません（公式FAQ）"],
                  ["主催者都合の中止", "参加費は振替金として事務局で預かり、次回の申し込みに使えます（返金の扱いは公式FAQ・利用規約をご確認ください）"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[30%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式「よくある質問」</a>・<a href={`${OFFICIAL}/promise/`} target="_blank" rel="noopener noreferrer" className={A}>お約束</a>・<a href={`${OFFICIAL}/party_hope_search/ppbeginner/search`} target="_blank" rel="noopener noreferrer" className={A}>初めての方向けパーティー</a>（{CHECKED}確認）。特定商取引法に基づく表記には支払い方法として「現金」の記載もありますが、FAQでは当日会場での支払いはできないと案内されています。結婚相談所の費用との比較は<Link href="/knowledge/cost/" className={A}>結婚相談所の料金相場</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>参加条件と本人確認</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4 list-disc pl-5">
            <li>参加資格は「男女共に18歳以上の独身の方」。既婚の方（内縁関係・同棲中を含む）は参加できません。</li>
            <li>顔写真付きの公的身分証による本人確認が必要です。公式は「本人確認を100%実施」としています。</li>
            <li>身分証以外の提出物は原則不要で、独身証明書や収入証明の提出は求められていません。年収などの条件は自己申告です。</li>
            <li>参加者の年齢層は、男性30代〜40代前半、女性20代後半〜30代が多いと公式が案内しています。</li>
            <li>一人での参加は、大人数パーティーで約8割、プチお見合いパーティーで約9割です。ドレスコードはありません。</li>
          </ul>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式「よくある質問」</a>・<a href={`${OFFICIAL}/promise/`} target="_blank" rel="noopener noreferrer" className={A}>お約束</a>（{CHECKED}確認）。カップリング率・成婚率は、サービス全体の数値としては公表されていません（公式サイトにはパーティーごとの成立組数の報告が掲載されています）。
          </p>
        </section>

        <section className="mb-12" id="reviews">
          <h2 className={H2}>IBJ Matching の口コミ・評判（傾向）</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div className="border border-[#E5DCCF] rounded-xl p-5">
              <p className="text-sm font-medium text-[#A08447] mb-2">良い口コミの傾向</p>
              <ul className="space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
                <li>結婚を真剣に考えている参加者が多いという声</li>
                <li>パーティーをきっかけに交際・結婚したという声</li>
                <li>条件の合うパーティーを選べば出会いにつながるという声</li>
              </ul>
            </div>
            <div className="border border-[#E5DCCF] rounded-xl p-5">
              <p className="text-sm font-medium text-[#A08447] mb-2">気になる口コミの傾向</p>
              <ul className="space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
                <li>開催直前に参加条件（年齢・年収など）が緩和されたという声</li>
                <li>男女の参加人数が告知と違ったという声</li>
                <li>年収などが自己申告で、確認されていない点を不安視する声</li>
              </ul>
            </div>
          </div>
          <p className={P}>
            男女の人数差について、公式FAQでは「男女比は±2~3名様までになるよう徹底管理」と記載されています。人数や条件が気になる場合は、申し込み前に各パーティーの詳細ページで確認することをおすすめします。
          </p>
          <h3 className="text-base font-medium mb-3 text-[#2C2C2C]">会場ごとのGoogleマップ口コミ件数（当サイトの店舗ページ）</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">会場</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">口コミ件数</th>
                </tr>
              </thead>
              <tbody>
                {VENUES.map(([name, slug, count]) => (
                  <tr key={slug}>
                    <td className={TD}><Link href={`/agency/${encodeURIComponent(slug)}/`} className="text-[#A08447] underline">IBJ Matching {name}</Link></td>
                    <td className={TD}>{count}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            口コミの出典（本文は転載せず、傾向のみを要約しています）：<a href="https://minhyo.jp/partyparty" target="_blank" rel="noopener noreferrer nofollow" className={A}>みん評「PARTY☆PARTY」</a>（{CHECKED}確認時点で353件の投稿。同サイトは厳しい意見が集まりやすい旨を明記しています）。会場の口コミ件数は当サイトの店舗データ（2026年8月調査）の値で、8会場の合計は{fmt(VENUES.reduce((s, v) => s + v[2], 0))}件です。当サイトでは各媒体の評価点は転記していません。
          </p>
        </section>

        <A8Banner ad="ibjmatching" />

        <section className="mb-12">
          <h2 className={H2}>よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-[#FAFAF8] rounded-xl border border-gray-100">
                <summary className="cursor-pointer px-6 py-4 font-normal text-[#2C2C2C] flex items-center justify-between tracking-wider">
                  <span className="pr-4">{f.q}</span>
                  <span className="text-[#A08447] text-xl group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-[#2C2C2C]/60 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/review/ibj-members/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">IBJメンバーズ（IBJ直営の結婚相談所）</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/compare/cheap/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">費用が安い結婚相談所</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金相場</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・IBJ Matching 公式サイト「よくある質問」「お約束」「パーティーの種類」「特定商取引法に基づく表記」「初めての方向けパーティー」（partyparty.jp・{CHECKED}確認）</li>
            <li>・株式会社IBJ「会社概要」「沿革」・2026年12月期 第3四半期 決算説明資料・2024年12月期 決算説明資料（{CHECKED}確認）</li>
            <li>・みん評「PARTY☆PARTY」（{CHECKED}確認）</li>
            <li>・会場のGoogleマップ口コミ件数：当サイトの店舗データ（2026年8月調査）</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}
