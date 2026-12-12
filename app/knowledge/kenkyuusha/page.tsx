import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-12 確認）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数・全国）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）の「従業上の地位：0_総数」列、
//   地域「00000_全国」、職業「05_研究者」と「0_総数」から、未婚 ÷（総数 − 不詳）で当サイトが計算。
//   就業者全体の30〜34歳（男45.7%・女41.8%）は兄弟ページ（kyouin・koumuin）の値と一致することを確認済み。
//   研究者の総数103,910人・女性24,280人（23.4%）も同表（総数・00_総数・05_研究者）から。
// ・研究者の範囲：総務省「日本標準職業分類（平成21年12月統計基準設定）説明及び内容例示」中分類05 研究者・小分類198 大学教員
//   （大学教授・大学附属研究所教授は198 大学教員＝中分類19 教員に分類）
// ・研究者数・女性研究者数：総務省統計局「2025年（令和7年）科学技術研究調査結果」結果の要約（令和7年12月12日公表）、
//   結果の概要（表1－10 男女別研究者数の推移、表3－12・表4－12 任期無し研究者数）。2026年調査の結果は2026-12-12時点で未掲載（2026youyak.pdf は404）。
// ・労働契約法の特例：科学技術・イノベーション創出の活性化に関する法律 第15条の2、労働契約法 第18条（e-Gov法令検索）
// ・出産・育児からの復帰支援：日本学術振興会「特別研究員-RPD 制度の概要」
// ・研究者全体に占める任期付き雇用の割合は、当サイトでは一次資料で確認できていないため未掲載。
// ・当サイトの相談所DB（data-agencies-*.json・data-area-agencies.json）に店舗名に「研究者」「理系」「博士」を含む相談所は無し（2026-12-12 確認）。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const JSCO_URL = "https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/21index.htm";
const JSCO_PDF = "https://www.soumu.go.jp/main_content/000661290.pdf";
const KAGAKU_URL = "https://www.stat.go.jp/data/kagaku/kekka/index.html";
const KAGAKU_YOUYAKU_PDF = "https://www.stat.go.jp/data/kagaku/kekka/youyaku/pdf/2025youyak.pdf";
const KAGAKU_GAIYOU_PDF = "https://www.stat.go.jp/data/kagaku/kekka/kekkagai/pdf/2025ke_gai.pdf";
const KASSEIKA_URL = "https://laws.e-gov.go.jp/law/420AC0100000063";
const ROUDOU_URL = "https://laws.e-gov.go.jp/law/419AC0000000128";
const RPD_URL = "https://www.jsps.go.jp/j-pd/rpd_gaiyo.html";

const mikon = [
  { age: "25〜29歳", rm: "81.8%", am: "71.9%", rf: "80.0%", af: "69.1%" },
  { age: "30〜34歳", rm: "42.1%", am: "45.7%", rf: "40.0%", af: "41.8%" },
  { age: "35〜39歳", rm: "24.3%", am: "32.2%", rf: "32.8%", af: "27.8%" },
  { age: "40〜44歳", rm: "16.2%", am: "26.6%", rf: "27.8%", af: "21.5%" },
  { age: "45〜49歳", rm: "15.1%", am: "24.0%", rf: "23.6%", af: "18.4%" },
  { age: "50〜54歳", rm: "12.6%", am: "20.6%", rf: "24.9%", af: "15.4%" },
  { age: "55〜59歳", rm: "11.8%", am: "15.7%", rf: "13.5%", af: "11.1%" },
];

const ninki = [
  { org: "大学等", total: "134,100人", u40: "16,700人", r: "12.5%" },
  { org: "非営利団体・公的機関", total: "32,400人", u40: "9,600人", r: "29.5%" },
];

export const metadata: Metadata = {
  title: "研究者は結婚できない？国勢調査の未婚率（30〜34歳 男性42.1%・女性40.0%）と任期付き雇用・育児支援の制度",
  description:
    "令和2年国勢調査から当サイトが計算した30〜34歳の研究者の未婚率は男性42.1%・女性40.0%で、就業者全体（45.7%・41.8%）をやや下回ります。女性は35歳以上で全体より高い水準です。研究者数・女性比率、任期付き雇用の特例、出産・育児の支援制度を公的資料で整理しています。",
  alternates: { canonical: "/knowledge/kenkyuusha/" },
};

const faqs = [
  {
    q: "研究者は結婚しにくい職業なのですか？",
    a: "当サイトが令和2年国勢調査（抽出詳細集計）の職業中分類「研究者」の人数から計算したところ、30〜34歳の未婚率は男性42.1%、女性40.0%で、就業者全体（男性45.7%、女性41.8%）をやや下回りました。男性の研究者は35歳以上のすべての年齢階級で就業者全体より未婚率が低い一方、女性の研究者は35〜54歳で就業者全体より5〜10ポイント程度高くなっています。25〜29歳は男女とも就業者全体より10ポイント以上高い水準です。統計上、男性については「研究者は結婚できない」とは言えませんが、未婚率は個人の結婚のしやすさを示すものではない点にご留意ください。",
  },
  {
    q: "大学の先生（大学教員）もこの統計の「研究者」に含まれますか？",
    a: "含まれません。総務省「日本標準職業分類」の説明では、中分類「研究者」は公的研究機関・大学附置研究所・企業の研究所などで研究に従事する人を指し、大学教授や大学附属研究所の教授は「大学教員」として中分類「教員」に分類されます。大学教員を含む教員の未婚率は、当サイトの「教員の結婚と婚活」のページで紹介しています。なお、大学教員だけの未婚率は、国勢調査の公表表では中分類までの集計のため算出していません。",
  },
  {
    q: "研究者は全国に何人いますか？女性の割合はどのくらいですか？",
    a: "総務省統計局「2025年（令和7年）科学技術研究調査」によると、2025年3月31日現在の研究者数は91万2800人で、過去最多です（企業・非営利団体・公的機関は研究業務に従事した割合で按分した人数）。女性研究者数（実数）は19万400人で、研究者全体に占める割合は19.0%と過去最高です。科学技術研究調査は大学教員も研究者に含めて集計しているため、国勢調査の職業分類「研究者」とは範囲が異なります。",
  },
  {
    q: "任期付きの研究者は、契約期間について何か特例がありますか？",
    a: "労働契約法第18条では、有期労働契約の通算期間が5年を超えると、労働者の申込みにより期間の定めのない労働契約に転換されます。ただし、研究開発法人や大学等と有期労働契約を結んだ研究者等については、科学技術・イノベーション創出の活性化に関する法律第15条の2により、この「5年」が「10年」に読み替えられます。個々の契約期間や更新の条件は勤務先によって異なるため、お相手に確認されることをおすすめします。",
  },
  {
    q: "研究者との出会いを探せる結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「研究者」「理系」「博士」を含む相談所は掲載されていません（2026年12月12日確認）。結婚相談所の会員に研究者がどの程度いるかは、当サイトでは確認できていません。無料相談の際に、希望する職業の会員の状況や、職業・学歴をどのような書類で確認しているかを直接お問い合わせください。",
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
  headline: "研究者は結婚できない？国勢調査で見る研究者の未婚率と、任期付き雇用・出産育児の支援制度",
  description: "令和2年国勢調査の職業別配偶関係から計算した研究者の年齢別未婚率、科学技術研究調査の研究者数・女性比率・任期無し研究者の年齢構成、労働契約法の特例と特別研究員-RPDの制度を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kenkyuusha/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "研究者の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/kenkyuusha/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKenkyuusha() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "研究者の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          研究者は結婚できない？国勢調査で見る研究者の未婚率と、任期付き雇用・出産育児の支援制度
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月12日（人数・制度は同日に総務省統計局の公表資料、総務省「日本標準職業分類」、e-Gov法令検索、日本学術振興会の公表資料で確認。未婚率と割合の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、30代前半の研究者の未婚率は就業者全体と同程度です。婚活では雇用の期間と勤務地の見通しを確認しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが計算した30〜34歳の研究者の未婚率は<strong>男性42.1%・女性40.0%</strong>で、就業者全体（男性45.7%・女性41.8%）をやや下回ります。男性は35歳以上で就業者全体より低く、女性は35〜54歳で就業者全体より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>研究者数は<strong>91万2800人</strong>（2025年3月31日現在）で、女性研究者（実数）は19万400人、割合は<strong>19.0%</strong>です（科学技術研究調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大学等の任期無し研究者13万4100人のうち、40歳未満は<strong>12.5%</strong>（1万6700人）です（同調査）。若い年代の研究者が任期の定めのない職に就いている割合は小さいことがうかがえます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大学等・研究開発法人と有期契約を結ぶ研究者は、無期転換の申込みができるまでの通算期間が<strong>5年ではなく10年</strong>です（科学技術・イノベーション創出の活性化に関する法律第15条の2）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">研究者の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計には、職業（中分類）と配偶関係を組み合わせた表があり、中分類に「研究者」の区分があります。当サイトでは、全国の研究者と就業者全体について、年齢階級ごとに「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>研究者・男性</th><th className={th}>就業者全体・男性</th><th className={th}>研究者・女性</th><th className={th}>就業者全体・女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.rm}</td><td className={td}>{r.am}</td><td className={td}>{r.rf}</td><td className={td}>{r.af}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              25〜29歳では、研究者の未婚率は男性81.8%・女性80.0%で、就業者全体（男性71.9%・女性69.1%）より10ポイント以上高くなっています。30〜34歳では男女とも就業者全体をやや下回ります。35歳以上をみると、男性の研究者はすべての年齢階級で就業者全体より低く、40〜44歳では16.2%（就業者全体26.6%）です。一方、女性の研究者は35〜39歳で32.8%（同27.8%）、50〜54歳で24.9%（同15.4%）と、35〜54歳で就業者全体を上回っています。
            </p>
            <p>
              25〜29歳の未婚率が高い理由について、国勢調査の表から直接読み取ることはできません。研究職には大学院を修了してから就く人が多いことが影響している可能性がありますが、これは当サイトの推測であり、統計で確認したものではありません。
            </p>
            <p>
              この統計の研究者（全年齢）は103,910人で、うち女性は24,280人（23.4%）です。人数は抽出による標本誤差を含み、10人単位に四捨五入されています。女性の研究者は年齢階級ごとの人数が数千人と少ないため、特に50歳以上の値は誤差が大きい可能性があります。未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（15歳以上）－全国（総数・未婚・配偶関係「不詳」の各表。2026年12月12日確認）。未婚率と女性の割合は同表の人数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国勢調査の「研究者」に大学教員は含まれません</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国勢調査の職業区分のもとになっている日本標準職業分類では、中分類「研究者」を、公的研究機関・大学附置研究所・企業の研究所などの試験・研究施設で、新たな理論・学説の発見や技術上の革新を目標とする専門的な仕事に従事する人と定めています。小分類には「自然科学系研究者」と「人文・社会科学系等研究者」があります。
            </p>
            <p>
              一方、大学教授や大学附属研究所の教授は「大学教員」として中分類「教員」に分類され、大学附置研究所などの研究者のうち講座を有する人も「教員」に分類されます。このため、上の表は主に企業や公的研究機関などで研究に従事する人の数値です。大学教員を含む教員全体の未婚率は<Link href="/knowledge/kyouin/" className="text-[#A08447] underline">教員の結婚と婚活</Link>のページで紹介しています。大学教員だけの未婚率は、公表表が中分類までの集計のため、当サイトでは算出していません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JSCO_PDF} target="_blank" rel="noopener noreferrer" className="underline">総務省「日本標準職業分類（平成21年12月統計基準設定）説明及び内容例示」</a> 中分類05 研究者・小分類051・052・198、<a href={JSCO_URL} target="_blank" rel="noopener noreferrer" className="underline">同 日本標準職業分類（平成21年12月統計基準設定）</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">研究者数と女性の割合、任期無し研究者の年齢構成</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              総務省統計局の科学技術研究調査によると、2025年3月31日現在の研究者数は91万2800人（対前年度比0.6%増）で、過去最多です。この人数は、企業と非営利団体・公的機関の研究者を研究業務に従事した割合で按分して算出し、大学等の研究者は実数を計上したものです。男女別の実数では、男性が81万2700人（81.0%）、女性が19万400人（19.0%）で、女性の割合は過去最高となっています。科学技術研究調査は大学教員も研究者に含めているため、国勢調査の「研究者」とは範囲が異なります。
            </p>
            <p>
              同調査では、任期の定めのない研究者（任期無し研究者）の人数と、そのうち40歳未満の人数を公表しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>研究主体</th><th className={th}>任期無し研究者数</th><th className={th}>うち40歳未満</th><th className={th}>40歳未満の割合</th></tr></thead>
                <tbody>
                  {ninki.map((r) => (
                    <tr key={r.org} className="border-t border-[#E5DCCF]"><td className={td}>{r.org}</td><td className={td}>{r.total}</td><td className={td}>{r.u40}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              大学等では、任期無し研究者のうち40歳未満は12.5%にとどまります。若い年代の研究者は任期付きの職に就いている人が多いと考えられますが、研究者全体のうち任期付きで雇用されている人の割合は、当サイトでは一次資料で確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KAGAKU_YOUYAKU_PDF} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「2025年（令和7年）科学技術研究調査結果」結果の要約</a>、<a href={KAGAKU_GAIYOU_PDF} target="_blank" rel="noopener noreferrer" className="underline">同 結果の概要</a> 表1－10 男女別研究者数の推移（実数）・表3－12・表4－12 組織・学問別任期無し研究者数（実数）、<a href={KAGAKU_URL} target="_blank" rel="noopener noreferrer" className="underline">同 調査の結果</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">任期付き雇用と出産・育児に関する制度</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              労働契約法第18条では、同じ使用者との有期労働契約の通算期間が5年を超える労働者が申し込むと、期間の定めのない労働契約（無期労働契約）に転換されます。ただし、研究開発法人や大学等を設置する者と有期労働契約を結んだ研究者等については、科学技術・イノベーション創出の活性化に関する法律第15条の2により、この「5年」が「10年」に読み替えられます。企業などが大学等と共同で行う研究開発に専ら従事する研究者等も対象です。
            </p>
            <p>
              また、日本学術振興会は、出産・育児で研究を中断した研究者の復帰を支援する「特別研究員-RPD」を2006年度（平成18年度）に創設しています。同会は、非常勤研究員や任期付きのポスドクには出産・育児休業制度が適用されない場合があり、出産・育児に際して職を辞めざるを得ないことがあると説明しています。
            </p>
            <p>
              結婚後の生活設計では、お相手の現在の契約期間や更新の見通し、育児休業の取得条件を確認しておくことが大切です。条件は勤務先や雇用の形態によって異なり、当サイトでは全国共通の基準を確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ROUDOU_URL} target="_blank" rel="noopener noreferrer" className="underline">労働契約法（e-Gov法令検索）</a> 第18条、<a href={KASSEIKA_URL} target="_blank" rel="noopener noreferrer" className="underline">科学技術・イノベーション創出の活性化に関する法律（e-Gov法令検索）</a> 第15条の2、<a href={RPD_URL} target="_blank" rel="noopener noreferrer" className="underline">日本学術振興会「特別研究員-RPD 制度の概要」</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">研究者との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と制度をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも勤務先や研究分野によって異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>勤務先の種類（企業の研究所・公的研究機関・大学など）と、任期の有無・現在の契約期間</li>
              <li>任期満了後や異動の際に、勤務地が変わる可能性と、その範囲</li>
              <li>実験や観測などで、平日夜間や土日に勤務する必要があるかどうか</li>
              <li>結婚後の住まいの場所と、出産・育児の時期に利用できる休業制度</li>
            </ul>
            <p>
              年齢別の未婚率の全体像は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで紹介しています。専門職の例として<Link href="/knowledge/ishi/" className="text-[#A08447] underline">医者（医師）との婚活</Link>・<Link href="/knowledge/yakuzaishi/" className="text-[#A08447] underline">薬剤師の婚活</Link>のページ、勤務先の制度が法律で定められている職業として<Link href="/knowledge/koumuin/" className="text-[#A08447] underline">公務員の婚活</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">研究者との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「研究者」「理系」「博士」を含む相談所は確認できませんでした（2026年12月12日時点）。結婚相談所の会員に研究者がどの程度在籍しているかについても、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>
              研究者との出会いを希望される場合や、ご自身が研究者で勤務の都合に合わせて活動したい場合は、無料相談の際に、希望する職業の会員の状況、お見合いの曜日・時間帯の調整のしやすさ、職業・学歴の確認方法を質問することをおすすめします。年収の条件で相手を探す場合は<Link href="/knowledge/income-male-600/" className="text-[#A08447] underline">年収600万円の男性の婚活</Link>のページ、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/mukoyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婿養子の婚活</Link>
            <Link href="/knowledge/shincho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">身長と婚活</Link>
            <Link href="/knowledge/tenkin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">転勤族の結婚と婚活</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/yakuzaishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">薬剤師の婚活</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員の婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/income-male-600/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収600万円の男性の婚活</Link>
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
