import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・制度はすべて一次情報から転記（2026-12-12 確認）。
// ・奨学金の受給割合：日本学生支援機構「令和6年度学生生活調査結果」調査結果の概要等 6．奨学金の受給状況（6－1表）
// ・貸与割合・要返還債権・代理返還の利用企業数：日本学生支援機構「IR資料（日本学生支援債券用）」令和8年11月（Page.9・Page.16・Page.19）
// ・返還者の母数：日本学生支援機構「令和6年度奨学金の返還者に関する属性調査結果【概要】」Ⅰ 5 回答受入状況の参考母数（令和6年度末）
// ・返還の負担感・結婚への影響：日本学生支援機構「元奨学生に対する奨学金の効果等に係る意識調査結果（詳細）」表3-1・表3-2・表3-4
// ・返還例：日本学生支援機構「返還例（大学）」
// ・保証人の選任条件・所得連動返還方式・改姓時の口座・個人信用情報：日本学生支援機構「令和8年度版 返還のてびき（詳細版）」13・16・17・20・21・30頁
// ・減額返還・返還期限猶予・産休育休の猶予・死亡による返還免除：日本学生支援機構の各制度ページ（2026-12-12 確認）
// ・新婚世帯への補助：こども家庭庁「令和8年度地域少子化対策重点推進交付金実施要領」別記2 1（2）（3）、同「概要について」
// ・結婚相談所の提出書類：IBJ公式「婚活の流れ」
// 割合のうち「当サイトが計算」と書いたものは、上記資料の人数から当サイトが計算。

const GAKUSEI_URL = "https://www.jasso.go.jp/statistics/gakusei_chosa/2024.html";
const GAKUSEI_PDF = "https://www.jasso.go.jp/statistics/gakusei_chosa/__icsFiles/afieldfile/2026/10/16/data24_1.pdf";
const IR_PDF = "https://www.jasso.go.jp/about/ir/saiken/__icsFiles/afieldfile/2026/11/27/86ir.pdf";
const ZOKUSEI_PDF = "https://www.jasso.go.jp/statistics/shogakukin_henkan_zokusei/__icsFiles/afieldfile/2026/01/20/01_r6zokuseichosa_gaiyo.pdf";
const ISHIKI_URL = "https://www.jasso.go.jp/statistics/ishikichosa.html";
const ISHIKI_PDF = "https://www.jasso.go.jp/statistics/__icsFiles/afieldfile/2026/07/17/02_syosai.pdf";
const SAMPLE_URL = "https://www.jasso.go.jp/shogakukin/henkan/houhou/henkan_hoshiki/kappu/sample/daigaku.html";
const TEBIKI_PDF = "https://www.jasso.go.jp/shogakukin/henkan/houhou/flow/__icsFiles/afieldfile/2026/11/20/r8_henkannotebiki_shosai.pdf";
const JUSHO_URL = "https://www.jasso.go.jp/shogakukin/henkan/todokede/jushoshimei.html";
const GENGAKU_URL = "https://www.jasso.go.jp/shogakukin/henkan_konnan/gengaku/seido.html";
const YUYO_URL = "https://www.jasso.go.jp/shogakukin/henkan_konnan/yuyo/index.html";
const SANKYU_URL = "https://www.jasso.go.jp/shogakukin/henkan_konnan/yuyo/ippan/teishutusyo/sankyu.html";
const MENJO_URL = "https://www.jasso.go.jp/shogakukin/henkan_konnan/ippan_menjyo.html";
const KIGYO_URL = "https://www.jasso.go.jp/shogakukin/kigyoshien/index.html";
const DAIRI_URL = "https://dairihenkan.jasso.go.jp/";
const CFA_YORYO_PDF =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/1a18aae8/20260611_policies_shoushika_koufukin_r8_03.pdf";
const CFA_GAIYO_PDF =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/c2e994df/20260611_policies_shoushika_koufukin_r8_01.pdf";
const CFA_URL = "https://www.cfa.go.jp/policies/shoushika/koufukin/r8";
const IBJ_FLOW_URL = "https://www.ibjapan.com/flow/";

const kibo = [
  { item: "何らかの奨学金を受給している学生の割合（大学学部・昼間部）", v: "51.1%（前回より3.9ポイント減）", src: "令和6年度学生生活調査 6－1表" },
  { item: "日本学生支援機構の給付・貸与奨学金の受給者の割合（大学学部・令和6年度支援実績ベース）", v: "31.7%", src: "令和6年度学生生活調査 6．奨学金の受給状況" },
  { item: "高等教育機関の学生のうち日本学生支援機構の貸与奨学金を利用している割合（令和7年度）", v: "30.0%（358万人中107万人）", src: "IR資料 Page.9" },
  { item: "返還を延滞していない返還者／3か月以上延滞している返還者（令和6年度末）", v: "4,570千人／127千人", src: "令和6年度 返還者に関する属性調査 参考母数" },
  { item: "要返還債権額（令和7年度末・第一種と第二種の合計）", v: "7兆3,745億円", src: "IR資料 Page.16" },
];

const henkanRei = [
  { type: "第一種（無利子）・国公立・自宅", lend: "月45,000円×48か月（2,160,000円）", month: "12,857円", period: "168回（14年）" },
  { type: "第一種（無利子）・私立・自宅外", lend: "月64,000円×48か月（3,072,000円）", month: "14,222円", period: "216回（18年）" },
  { type: "第二種（有利子・年利0.5%）", lend: "月50,000円×48か月（2,400,000円）", month: "13,874円", period: "180回（15年）・返還総額2,497,419円" },
  { type: "第二種（有利子・年利0.5%）", lend: "月80,000円×48か月（3,840,000円）", month: "16,855円", period: "240回（20年）・返還総額4,045,295円" },
];

const futan = [
  { item: "想定以上に順調に返還できている（繰上返還等）", n: "782人", p: "4.4%" },
  { item: "想定どおりに返還できている", n: "8,242人", p: "46.0%" },
  { item: "想定よりもやや負担に感じている", n: "5,399人", p: "30.1%" },
  { item: "想定以上に負担に感じている", n: "3,508人", p: "19.6%" },
];

const eikyo = [
  { item: "食費以外の固定費（家賃や光熱費等）", p: "61.5%" },
  { item: "食費", p: "58.7%" },
  { item: "貯蓄", p: "46.1%" },
  { item: "結婚", p: "24.9%" },
  { item: "出産", p: "19.3%" },
  { item: "持ち家取得", p: "13.8%" },
];

const kyusai = [
  { name: "減額返還制度", what: "月々の返還額を2分の1・3分の1・4分の1・3分の2に減らし、その分返還期間を延ばす", cond: "給与所得者は年間収入400万円以下が目安（扶養している子が2人なら500万円以下、3人以上なら600万円以下）。被扶養者1人につき38万円を控除して審査", limit: "1回12か月・通算15年（180か月）まで" },
  { name: "返還期限猶予（一般猶予・経済困難）", what: "一定期間、返還を先送りする（元金・利子は免除されない）", cond: "給与所得者は年間収入（税込）300万円以下が目安", limit: "通算10年（120か月）まで" },
  { name: "返還期限猶予（産前産後休業・育児休業）", what: "産休・育休で無収入・低収入のため返還が困難な期間、返還を先送りする", cond: "労働基準法・育児介護休業法による休業期間であること（専業主婦（夫）・自営業等は「経済困難」で申請）", limit: "1回最大12か月。事由が続く間は繰り返し願出可能で、年数の制限なし" },
];

export const metadata: Metadata = {
  title: "婚活と奨学金｜返還中の結婚で配偶者に返還義務はあるか・使える制度を公的資料で整理",
  description:
    "日本学生支援機構の資料をもとに、奨学金を返還中の人の婚活・結婚で気になる点を整理しています。配偶者は保証人になれないこと、扶養に入ると所得連動返還方式の月額が夫婦の所得で決まること、新婚世帯の補助で年間返済額を所得から控除できることなどを紹介します。",
  alternates: { canonical: "/knowledge/shougakukin/" },
};

const faqs = [
  {
    q: "結婚すると、配偶者に奨学金の返還義務はありますか？",
    a: "日本学生支援機構の貸与奨学金の返還義務を負うのは奨学生本人（人的保証の場合は連帯保証人・保証人も）です。同機構の「返還のてびき」では、連帯保証人・保証人の選任条件として「奨学生本人の配偶者（婚約者を含む）は認められません」と定めており、結婚によって配偶者が保証人になることはありません。ただし、所得連動返還方式を選んでいる人が配偶者の扶養（同一生計配偶者）に入った場合は、本人と扶養者の課税対象所得の合計で返還月額が算出されます。",
  },
  {
    q: "奨学金を返還していると、結婚に影響しますか？",
    a: "日本学生支援機構「元奨学生に対する奨学金の効果等に係る意識調査」（令和7年12月実施）では、返還中の回答者17,931人のうち、返還を「想定よりもやや負担」「想定以上に負担」と感じている人は8,907人でした。その8,907人に負担の影響先を尋ねたところ「結婚」を選んだ人は24.9%で、返還中の回答者全体に対しては12.4%です（当サイトが計算）。多い回答は「食費以外の固定費」61.5%、「食費」58.7%、「貯蓄」46.1%でした。影響の受け方は返還額や収入によって異なります。",
  },
  {
    q: "結婚して名字や住所が変わったら、どのような手続きが必要ですか？",
    a: "日本学生支援機構は、住所・氏名・勤務先などに変更があった場合は速やかに届け出るよう案内しています。住所・氏名（改名を除く）の変更は、インターネットの「スカラネット・パーソナル」で手続きできます。改姓で返還用の口座名義が変わる場合は、先に金融機関で名義変更をしてから、改めて口座振替（リレー口座）の加入手続きをする必要があります。届出をしないと重要な通知が届かず、延滞金が課される原因になることがあるとされています。",
  },
  {
    q: "出産・育児休業中も奨学金を返さなければなりませんか？",
    a: "産前産後休業・育児休業で無収入・低収入となり返還が難しい場合は、返還期限猶予を願い出ることができます。1回の願出で最大12か月、事由が続く間は繰り返し願い出ることができ、年数の制限はありません。休業証明書の原本が必要なため、インターネットからの申請はできません。猶予は返還を先送りする制度で、返還総額は減りません。専業主婦（夫）や自営業の方は「経済困難」の事由で申請することになります。",
  },
  {
    q: "結婚相談所に入会するとき、奨学金の返還状況を申告する必要はありますか？",
    a: "当サイトが確認した範囲では、奨学金の返還状況の申告を入会条件としている結婚相談所の公式記載は見当たりませんでした。たとえばIBJの公式サイト「婚活の流れ」に掲載されている提出書類は、独身証明書・収入証明書・本人確認書類・現住所証明書・卒業証明書（短大以上の卒業者）・国家資格免許証のコピー（国家資格が必要な職種のみ）で、借入や奨学金に関する書類は含まれていません（2026年12月12日確認）。ほかの相談所の取り扱いは、無料相談の際にご確認ください。",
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
  headline: "婚活と奨学金｜返還中の結婚で配偶者に返還義務はあるか・使える制度を公的資料で整理",
  description:
    "日本学生支援機構の学生生活調査・意識調査・返還のてびき、こども家庭庁の交付金実施要領をもとに、奨学金を返還中の人の婚活・結婚に関わる返還義務・手続き・救済制度・支援制度を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shougakukin/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活と奨学金", item: "https://mu-su-bi-ba.com/knowledge/shougakukin/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeShougakukin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活と奨学金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活と奨学金｜返還中の結婚で配偶者に返還義務はあるか・使える制度を公的資料で整理
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月12日（数値・制度は同日に日本学生支援機構・こども家庭庁の公表資料と、IBJの公式サイトで確認。「当サイトが計算」と記載した割合は、公表資料の人数から当サイトが計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />奨学金の返還義務は本人にあり、結婚しても配偶者が保証人になることはありません。結婚前に月額・残りの期間・返還方式を共有しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大学学部（昼間部）の学生の<strong>51.1%</strong>が何らかの奨学金を受給しています（日本学生支援機構「令和6年度学生生活調査」）。奨学金を返還中の人は珍しくなく、返還を延滞していない返還者は約457万人です（令和6年度末）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>日本学生支援機構は、連帯保証人・保証人に<strong>「奨学生本人の配偶者（婚約者を含む）は認められません」</strong>としています。ただし、所得連動返還方式で配偶者の扶養に入ると、夫婦の課税対象所得の合計で返還月額が決まります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>返還中の元奨学生のうち、返還の負担が「結婚」に影響していると答えた人は回答者全体の<strong>12.4%</strong>でした（同機構の意識調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、減額返還、育児休業中の返還期限猶予、勤務先の代理返還（<strong>5,369社</strong>が利用・令和8年8月末）などの制度があります。新婚世帯の住居費などを補助する国の交付金の制度では、<strong>奨学金の年間返済額を夫婦の所得から控除</strong>して判定します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所の入会時に奨学金の申告を求める公式の記載は、当サイトでは確認できませんでした（IBJの提出書類一覧にも含まれていません）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">奨学金を利用・返還している人の規模</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>日本学生支援機構の公表資料から、奨学金の利用と返還の規模を示す数値を抜き出しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>数値</th><th className={th}>資料</th></tr></thead>
                <tbody>
                  {kibo.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.item}</td><td className={td}>{r.v}</td><td className={td}>{r.src}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              学生生活調査の受給割合は、日本学生支援機構の給付・貸与奨学金と、それ以外の奨学金のうち1つ以上を受給したと回答した学生の割合です。返還者の人数は、属性調査で抽出の母数として示された参考値で、合計すると約470万人です（当サイトが計算。1〜2か月の延滞者がどちらに含まれるかは資料から確認できなかったため、目安としてご覧ください）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={GAKUSEI_PDF} target="_blank" rel="noopener noreferrer" className="underline">日本学生支援機構「令和6年度学生生活調査結果」調査結果の概要等</a> 6．奨学金の受給状況（6－1表）（<a href={GAKUSEI_URL} target="_blank" rel="noopener noreferrer" className="underline">掲載ページ</a>）、<a href={IR_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「IR資料（日本学生支援債券用）」令和8年11月</a> Page.9 奨学金の貸与状況・Page.16 貸付債権の状況、<a href={ZOKUSEI_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「令和6年度奨学金の返還者に関する属性調査結果【概要】」</a> Ⅰ 5 回答受入状況（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">月々の返還額と返還期間の例</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>日本学生支援機構が公表している大学（4年制）の返還例のうち、代表的なものを抜き出しました（定額返還方式・月賦返還の場合）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>奨学金の種類</th><th className={th}>貸与月額・月数（貸与総額）</th><th className={th}>返還月額</th><th className={th}>返還回数（年数）</th></tr></thead>
                <tbody>
                  {henkanRei.map((r) => (
                    <tr key={r.lend} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.type}</td><td className={td}>{r.lend}</td><td className={td}>{r.month}</td><td className={td}>{r.period}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              第一種奨学金の例は平成24年度の新規入学者に標準修業年限で貸与した場合、第二種奨学金は年利0.5%の場合です。第二種奨学金の返還額は利率によって変わり、同じ月5万円・48か月でも年利3%では返還月額16,769円になります。たとえば大学卒業後22〜23歳で返還が始まり、返還期間が15〜20年であれば、30代〜40代前半まで返還が続く計算になります（当サイトによる目安）。
            </p>
            <p>
              平成29年度以降に第一種奨学金で所得連動返還方式を選んだ場合は、前年の課税対象所得の9%を12で割った額が返還月額になります（最低2,000円）。「返還のてびき」には、年収200万円で月3,975円、年収300万円で月8,550円、年収400万円で月12,975円という例が掲載されています。返還者本人の子ども1人につき33万円が課税対象所得から控除されます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SAMPLE_URL} target="_blank" rel="noopener noreferrer" className="underline">日本学生支援機構「返還例（大学）」</a>、<a href={TEBIKI_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「令和8年度版 返還のてびき（詳細版）」</a> 16頁（所得連動返還方式の返還月額の算出）（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">返還中の人が感じている負担と、結婚への影響</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              日本学生支援機構は、平成16年以降に奨学金を利用した人から無作為に抽出した499,181人にSMSでアンケートを送り、37,175人から回答を得ています（令和7年12月実施）。このうち返還中の17,931人の回答は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>申込時の想定と比べた返還の負担感（返還中）</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {futan.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.p}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              負担を感じている8,907人（「やや負担」と「想定以上に負担」の合計）に、返還の負担が影響していると感じる点を複数選択で尋ねた結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>影響していると感じる点（抜粋）</th><th className={th}>割合（返還中・負担を感じている人）</th></tr></thead>
                <tbody>
                  {eikyo.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.p}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「結婚」を選んだ人は2,220人で、返還中の回答者全体（17,931人）に対しては<strong>12.4%</strong>です。返還を終えた人（16,578人）では1,638人で、全体に対して9.9%でした（いずれも当サイトが計算）。生活費や貯蓄への影響を挙げる人が多く、結婚への影響はそれに次ぐ位置づけです。また、返還中の人のうち94.5%は本人が返還しており、配偶者・パートナーが主に返還している人は0.8%でした。
            </p>
            <p>
              この調査は回答率が8.1%で、回答した人の傾向を示すものです。奨学金を返還している人全体の意識をそのまま表しているとは限らない点にご留意ください。なお、日本学生支援機構の「返還者に関する属性調査」も確認しましたが、婚姻状況や結婚への影響を尋ねた設問は見当たりませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ISHIKI_PDF} target="_blank" rel="noopener noreferrer" className="underline">日本学生支援機構「元奨学生に対する奨学金の効果等に係る意識調査結果（詳細）」</a> Ⅰ 調査の概要、表3-1・表3-2・表3-4（<a href={ISHIKI_URL} target="_blank" rel="noopener noreferrer" className="underline">掲載ページ</a>）（2026年12月12日確認）。全体に対する割合は同表の人数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚したら配偶者に返還義務はあるか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>日本学生支援機構の定め・案内</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配偶者が保証人になるか</td><td className={td}>連帯保証人・保証人の選任条件として「奨学生本人の配偶者（婚約者を含む）は認められません」（返還のてびき21頁）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>機関保証の「本人以外の連絡先」</td><td className={td}>本人と連絡が取れない場合に照会を受けることがあるが、債務者ではないため返還状況は知らされない（同21頁）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所得連動返還方式で配偶者の扶養に入った場合</td><td className={td}>返還者と扶養者の課税対象所得の合計で返還月額を算出。扶養者のマイナンバー提出書等の提出が必要（同17頁）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>本人が死亡した場合</td><td className={td}>願出により返還未済額の全部または一部の返還を免除できる制度がある（相続人・連帯保証人の連署で願い出る）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>延滞した場合</td><td className={td}>返還開始から6か月経過時点で延滞3か月以上の場合、個人信用情報機関（全国銀行個人信用情報センター）への登録対象となり、住宅ローン等が組めなくなる場合がある。登録情報は返還完了から5年後に削除（同30頁）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚によって配偶者に返還義務が生じる定めは、当サイトが確認した資料には見当たりませんでした。一方で、所得連動返還方式を選んでいる人が配偶者の扶養に入ると配偶者の所得も月額の算定に含まれること、延滞が続くと住宅ローンの審査などに影響しうることから、家計には関わります。結婚後の住宅購入などを考えている場合は、返還方式と延滞の有無をお相手と共有しておくことをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TEBIKI_PDF} target="_blank" rel="noopener noreferrer" className="underline">日本学生支援機構「令和8年度版 返還のてびき（詳細版）」</a> 17頁（被扶養者となった場合）・21頁（【参考1】連帯保証人・保証人の選任条件、本人以外の連絡先の変更）・30頁（個人信用情報機関への登録）、<a href={MENJO_URL} target="_blank" rel="noopener noreferrer" className="underline">同「死亡又は精神若しくは身体の障害による返還免除」</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚にともなう届出（改姓・住所変更）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>本人・連帯保証人・保証人・本人以外の連絡先の住所・氏名・電話番号・勤務先などが変わった場合は、速やかに届け出るよう案内されています。</li>
              <li>住所・氏名（改名を除く）・電話番号・勤務先の変更は、インターネットの「スカラネット・パーソナル」で手続きします（受付は午前8時〜午前1時）。利用できない場合や改名の場合は「転居・改氏名・勤務先（変更）届」を郵送します。</li>
              <li>改姓で返還用口座の名義が変わる場合は、先に金融機関で名義変更を届け出てから、改めて口座振替（リレー口座）の加入手続きをします。</li>
              <li>届出がないと重要な通知が届かず、延滞金が課される原因になることがあるとされています。</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">日本学生支援機構「改氏名・住所変更・勤務先の変更」</a>、<a href={TEBIKI_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「令和8年度版 返還のてびき（詳細版）」</a> 20頁（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚・出産後に返還が難しくなったときの制度</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>制度</th><th className={th}>内容</th><th className={th}>収入の目安・要件</th><th className={th}>期間</th></tr></thead>
                <tbody>
                  {kyusai.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.what}</td><td className={td}>{r.cond}</td><td className={td}>{r.limit}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              減額返還・返還期限猶予のいずれも、利子を含む返還予定総額は変わりません。減額返還は、延滞していないこと、口座振替（リレー口座）に加入していることなどが条件で、所得連動返還方式を選んでいる場合は利用できません。収入の基準を超えていても、被扶養者がいる場合などは一定額を控除した金額で判定されます。結婚して配偶者や子を扶養している場合は、控除の対象になるかを確認されることをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={GENGAKU_URL} target="_blank" rel="noopener noreferrer" className="underline">日本学生支援機構「減額返還制度の概要」</a>、<a href={YUYO_URL} target="_blank" rel="noopener noreferrer" className="underline">同「返還を待ってもらう（返還期限猶予）」</a>、<a href={SANKYU_URL} target="_blank" rel="noopener noreferrer" className="underline">同「産前休業・産後休業および育児休業（一般猶予の申請事由）」</a>、<a href={TEBIKI_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「令和8年度版 返還のてびき（詳細版）」</a> 26頁（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">奨学金の返還が考慮される支援制度（新婚世帯の補助・代理返還）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              こども家庭庁の「地域少子化対策重点推進交付金」には、自治体が新婚世帯の住宅取得・リフォーム・賃借・引越の費用を補助する取組（令和8年度は「結婚・妊娠・共育ての相談機会提供・支援プログラム」）が含まれています。実施要領では、対象を夫婦ともに婚姻日の年齢が39歳以下で、世帯の所得が500万円未満の世帯としたうえで、<strong>夫婦の双方または一方が貸与型奨学金を返済している場合は、夫婦の合計所得金額から年間返済額を控除する</strong>と定めています。補助上限額は、夫婦ともに29歳以下の世帯が60万円、それ以外の世帯が30万円です。指定の講座の受講などの要件もあります。
            </p>
            <p>
              たとえば、夫婦の合計所得金額が510万円で、一方が上の表の第二種奨学金（月13,874円）を返還している場合、年間返済額166,488円を控除すると4,933,512円となり、500万円未満の基準を満たす計算になります（当サイトによる計算例）。ただし、この補助は事業を実施している自治体でのみ利用でき、対象期間や要件は自治体ごとに異なります。お住まいの自治体の案内をご確認ください。
            </p>
            <p>
              また、日本学生支援機構には、企業等が従業員の奨学金の返還残額の一部または全額を機構へ直接送金する「奨学金返還支援（代理返還）制度」があります。利用企業等は令和8年3月末時点で4,852社、令和8年8月末現在で5,369社と公表されています。導入企業は同機構のサイトで地域・業種・企業名から検索できます。お相手やご自身の勤務先が制度を導入しているかは、家計の見通しに関わる情報です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CFA_YORYO_PDF} target="_blank" rel="noopener noreferrer" className="underline">こども家庭庁「令和8年度地域少子化対策重点推進交付金実施要領」</a> 別記2 1（2）ア（イ）世帯の所得の算出方法・（3）世帯への補助上限額、<a href={CFA_GAIYO_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「令和8年度地域少子化対策重点推進交付金の概要について」</a>（<a href={CFA_URL} target="_blank" rel="noopener noreferrer" className="underline">掲載ページ</a>）、<a href={KIGYO_URL} target="_blank" rel="noopener noreferrer" className="underline">日本学生支援機構「企業等の奨学金返還支援(代理返還)制度」</a>、<a href={DAIRI_URL} target="_blank" rel="noopener noreferrer" className="underline">同 企業等向けサイト</a>（令和8年3月末時点の社数）、<a href={IR_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「IR資料（日本学生支援債券用）」</a> Page.19（令和8年8月末現在の社数）（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">婚活・結婚相談所で奨学金の返還状況を伝えるか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの公式サイト「婚活の流れ」に掲載されている入会時の提出書類は、独身証明書・収入証明書・本人確認書類・現住所証明書・卒業証明書（短大以上の卒業者）・国家資格免許証のコピー（国家資格が必要な職種のみ）で、奨学金や借入に関する書類は含まれていません。オーネット・パートナーエージェント・サンマリエの公式サイトの入会・料金に関するページも確認しましたが、奨学金の申告に関する記載は見当たりませんでした（2026年12月12日確認）。当サイトでは、入会時に奨学金の返還状況の申告を求める相談所の公式記載を確認できていません。取り扱いは相談所によって異なる可能性があるため、気になる場合は無料相談の際にお問い合わせください。
            </p>
            <p>
              入会時に申告を求められなくても、結婚後の家計に関わる情報であるため、当サイトでは、交際が進み結婚を具体的に考える段階で、次の点をお相手と共有しておくことをおすすめします。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>奨学金の種類（第一種・第二種）と、残りの返還額・月々の返還額・返還が終わる予定の年月</li>
              <li>返還方式（定額返還方式か所得連動返還方式か）。所得連動返還方式の場合、扶養に入ると夫婦の所得で月額が決まること</li>
              <li>延滞の有無（延滞は住宅ローン等の審査に影響する場合があります）</li>
              <li>勤務先の代理返還制度や、自治体の返還支援・新婚世帯補助を利用できるか</li>
              <li>出産・育児休業の期間に返還期限猶予を利用するかどうか</li>
            </ul>
            <p>
              年収別の婚活の状況は<Link href="/knowledge/income-male-300/" className="text-[#A08447] underline">年収300万円の男性の婚活</Link>・<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性の婚活</Link>のページで、結婚相談所の費用は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_FLOW_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ公式「婚活の流れ」提出が必要になる書類</a>（2026年12月12日確認）。※掲載情報は変わることがあるため、入会条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/kokusai-kekkon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">外国人との結婚・国際結婚</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性の婚活</Link>
            <Link href="/knowledge/freeter/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">フリーターの婚活</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代の婚活</Link>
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
