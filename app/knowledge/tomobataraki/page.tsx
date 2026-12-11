import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-12 確認）。
// ・共働き世帯・専業主婦世帯：総務省統計局「労働力調査（詳細集計）2025年平均」第V-1表（statInfId=000040411373）総数シートの
//   「夫：非農林業・雇用者」列。共働き＝妻「雇用者」1,333万、妻 週1～34時間 695万・週35時間以上 559万（残り79万は休業者）、
//   専業主婦＝妻「失業者」22万＋「非労働力人口」454万＝476万。妻の年齢別（25～34歳・35～44歳）も同シートの年齢ブロックから。
//   JILPT「早わかり グラフでみる長期労働統計 図12 専業主婦世帯と共働き世帯」（2026年3月3日更新）の統計表（g0212.xlsx）の2025年値（476・1,333・695・559）と一致。
//   1980年～の推移は同 JILPT 統計表（資料出所：労働力調査特別調査・労働力調査（詳細集計））。
// ・ライフコース・結婚相手の条件：国立社会保障・人口問題研究所「第16回出生動向基本調査」報告書 第Ⅰ部 独身者調査の結果
//   3.1（図表3-1-1）・3.2（図表3-2-1）（JNFS16_Report03.pdf、報告書p.33～35）。図表3-2-1の2021年値は図中の数値ラベルを読み取り。
// ・第1子出産前後の妻の就業継続率・育児休業利用：同調査の公表ページ「主な集計結果【夫婦調査】」。
// ・育児休業取得率：厚生労働省「令和7年度雇用均等基本調査」事業所調査 結果概要・報道発表資料（令和8年7月31日）。
// ・IBJの検索条件・プロフィール項目：IBJ公式「会員検索システム」「プロフィール」ページ（2026-12-12 確認）。「共働き」「結婚後の仕事」の項目名は確認できず。

const LFS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040411373";
const JILPT_URL = "https://www.jil.go.jp/kokunai/statistics/timeseries/html/g0212.html";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";
const IPSS_R03_PDF = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16_Report03.pdf";
const KINTOU_URL = "https://www.mhlw.go.jp/toukei/list/71-r07.html";
const KINTOU_PDF = "https://www.mhlw.go.jp/toukei/list/dl/71-r07/02.pdf";
const KINTOU_PRESS_PDF = "https://www.mhlw.go.jp/toukei/list/dl/71-r07/05.pdf";
const IBJ_SYSTEM_URL = "https://www.ibjapan.com/system/";
const IBJ_PROFILE_URL = "https://www.ibjapan.com/success/profile/";

const suii = [
  { year: "1980年", sengyo: "1,114万世帯", tomo: "614万世帯" },
  { year: "1990年", sengyo: "897万世帯", tomo: "823万世帯" },
  { year: "2000年", sengyo: "916万世帯", tomo: "942万世帯" },
  { year: "2010年", sengyo: "797万世帯", tomo: "1,012万世帯" },
  { year: "2020年", sengyo: "574万世帯", tomo: "1,247万世帯" },
  { year: "2025年", sengyo: "476万世帯", tomo: "1,333万世帯" },
];

const tsumaAge = [
  { age: "妻25〜34歳", tomo: "204万世帯", part: "109万世帯", full: "95万世帯", sengyo: "43万世帯", share: "82.6%" },
  { age: "妻35〜44歳", tomo: "335万世帯", part: "198万世帯", full: "137万世帯", sengyo: "86万世帯", share: "79.6%" },
];

const lifecourse = [
  { course: "両立コース（結婚し子どもを持つが、仕事も続ける）", ideal: "34.0%", yosou: "28.2%", male: "39.4%" },
  { course: "再就職コース（結婚・出産の機会にいったん退職し、子育て後に再び仕事を持つ）", ideal: "26.1%", yosou: "22.7%", male: "29.0%" },
  { course: "専業主婦コース（結婚・出産の機会に退職し、その後は仕事を持たない）", ideal: "13.8%", yosou: "（図中の値を確認できず）", male: "6.8%" },
  { course: "非婚就業コース（結婚せず、仕事を続ける）", ideal: "12.2%", yosou: "33.3%", male: "（図中の値を確認できず）" },
  { course: "DINKsコース（結婚するが子どもは持たず、仕事を続ける）", ideal: "7.7%", yosou: "（図中の値を確認できず）", male: "（図中の値を確認できず）" },
];

const jouken = [
  { item: "仕事への理解と協力", mJ: "42.0%", mT: "88.5%", fJ: "55.9%", fT: "93.4%" },
  { item: "家事・育児の能力や姿勢", mJ: "42.1%", mT: "91.5%", fJ: "70.2%", fT: "96.5%" },
  { item: "経済力", mJ: "4.7%", mT: "48.2%", fJ: "36.3%", fT: "91.6%" },
];

export const metadata: Metadata = {
  title: "婚活で共働きを希望する方へ｜共働き世帯は専業主婦世帯の2.8倍、未婚男性の39.4%が相手に「両立」を希望",
  description:
    "2025年の共働き世帯は1,333万世帯で、専業主婦世帯（476万世帯）の約2.8倍です（労働力調査・当サイト計算）。未婚男性がパートナーに望む生き方は「両立コース」が39.4%で最多でした。結婚相手の条件の重視割合、男性の育休取得率、IBJのプロフィール項目も公的資料で整理しています。",
  alternates: { canonical: "/knowledge/tomobataraki/" },
};

const faqs = [
  {
    q: "婚活で共働きを希望するのは少数派ですか？",
    a: "公的統計を見る限り、少数派ではありません。総務省「労働力調査（詳細集計）」によると、2025年の共働き世帯（夫婦ともに非農林業雇用者の世帯）は1,333万世帯で、専業主婦世帯（夫が非農林業雇用者で妻が非就業者の世帯）の476万世帯を大きく上回っています。また、国立社会保障・人口問題研究所「第16回出生動向基本調査」（2021年）では、18〜34歳の未婚男性がパートナーに望むライフコースは「両立コース」が39.4%で最多でした。ただし、統計は全体の傾向であり、個々のお相手の考え方は異なるため、お見合いや交際の中で確認することが大切です。",
  },
  {
    q: "共働き世帯の妻はフルタイムで働いている人が多いのですか？",
    a: "2025年の共働き世帯1,333万世帯のうち、妻の月末1週間の就業時間が週35時間以上の世帯は559万世帯、週1〜34時間の世帯は695万世帯で、週35時間未満の世帯のほうが多くなっています（残りの79万世帯は妻が休業者）。当サイトが計算した割合は、週35時間以上が41.9%、週1〜34時間が52.1%です。週35時間以上の世帯は2013年の441万世帯から増加しています。統計上の「共働き」には短時間勤務も含まれるため、婚活では「共働き」の中身（フルタイムかどうか、出産後も続けるか）まで話し合うことをおすすめします。",
  },
  {
    q: "結婚相手に「仕事への理解」を求める人はどのくらいいますか？",
    a: "第16回出生動向基本調査（2021年）で、いずれ結婚するつもりの18〜34歳の未婚者のうち、結婚相手の条件として「自分の仕事に対する理解と協力」を重視または考慮すると答えた割合は、男性88.5%、女性93.4%でした（報告書図表3-2-1の数値。うち「重視する」は男性42.0%、女性55.9%）。男女とも、「人柄」に次いで「家事・育児の能力や姿勢」「仕事への理解と協力」が重視されています。",
  },
  {
    q: "男性の育児休業はどのくらい取得されていますか？",
    a: "厚生労働省「令和7年度雇用均等基本調査」によると、2023年10月1日から2024年9月30日までの1年間に配偶者が出産した男性のうち、2025年10月1日までに育児休業（産後パパ育休を含む）を開始した人の割合は50.9%で、前回調査（40.5%）から10.4ポイント上昇しました。女性は88.3%です。取得期間の長さはこの数値には反映されていないため、お相手の勤務先での実際の運用もあわせて確認されることをおすすめします。",
  },
  {
    q: "結婚相談所のプロフィールで共働き希望を伝えられますか？",
    a: "IBJの公式サイトでは、プロフィールで「家事分担」「育児分担」についての考え方（積極的に自分がしたい／二人で分担したい／相手に任せたい／お相手と相談したい等）を確認できると案内されています（2026年12月12日確認）。一方で、「共働き」や「結婚後の仕事」という名称の項目があるかどうかは、公式サイトの公開ページでは確認できませんでした。共働きを希望される場合は、自己紹介文への記載や担当カウンセラーへの相談で伝えられるかを、入会前の無料相談で確認されることをおすすめします。",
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
  headline: "婚活で共働きを希望する方へ｜共働き世帯・専業主婦世帯の推移と、未婚者が望むライフコース・結婚相手の条件",
  description:
    "労働力調査（詳細集計）による共働き世帯・専業主婦世帯の推移と妻の就業時間の内訳、第16回出生動向基本調査の理想のライフコースと結婚相手の条件、雇用均等基本調査の育児休業取得率、IBJのプロフィール項目を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tomobataraki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "共働きを希望する方の婚活", item: "https://mu-su-bi-ba.com/knowledge/tomobataraki/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeTomobataraki() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "共働きを希望する方の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活で共働きを希望する方へ｜共働き世帯・専業主婦世帯の推移と、未婚者が望むライフコース・結婚相手の条件
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月12日（世帯数・割合・制度の利用状況は同日に総務省統計局「労働力調査」（e-Stat）、労働政策研究・研修機構、国立社会保障・人口問題研究所、厚生労働省の公表資料で確認。IBJの項目は同日に公式サイトで確認。一部の割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />共働きは多数派で、未婚男性も「両立」を望む人が最多です。婚活では「共働き」の中身まで確認することをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の共働き世帯は<strong>1,333万世帯</strong>で、専業主婦世帯（476万世帯）の約2.8倍です（労働力調査・倍率は当サイトが計算）。1980年は専業主婦世帯が1,114万世帯、共働き世帯が614万世帯でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>共働き世帯のうち、妻が<strong>週35時間以上</strong>働く世帯は559万世帯（41.9%）、週1〜34時間は695万世帯（52.1%）です（割合は当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>18〜34歳の未婚男性がパートナーに望むライフコースは「両立コース」が<strong>39.4%</strong>で最多、未婚女性の理想も「両立コース」が34.0%で最多です（第16回出生動向基本調査・2021年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相手の条件として「仕事への理解と協力」を重視・考慮する割合は男性88.5%・女性93.4%です。男性の育児休業取得率は<strong>50.9%</strong>です（令和7年度雇用均等基本調査）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">共働き世帯と専業主婦世帯の推移（労働力調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              労働力調査では、夫婦ともに非農林業雇用者の世帯を「共働き世帯」、夫が非農林業雇用者で妻が非就業者（非労働力人口および失業者）の世帯を「専業主婦世帯」として集計しています。主な年の世帯数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>専業主婦世帯</th><th className={th}>共働き世帯</th></tr></thead>
                <tbody>
                  {suii.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.sengyo}</td><td className={td}>{r.tomo}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              共働き世帯は1992年に初めて専業主婦世帯を上回りました。その後一時的に逆転した年もありますが、1997年以降は毎年共働き世帯のほうが多くなっています。2025年の共働き世帯は、共働き世帯と専業主婦世帯の合計の73.7%にあたります（当サイトが計算）。
            </p>
            <p>
              なお、この統計の「共働き世帯」は夫婦ともに雇用者の世帯に限られ、自営業の夫婦などは含まれません。また、2011年は岩手県・宮城県・福島県を除く結果であり、調査方法の変更などにより時系列の数値は厳密には接続しない年があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LFS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「労働力調査（詳細集計）2025年平均」第V-1表（政府統計の総合窓口 e-Stat）</a>、<a href={JILPT_URL} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「早わかり グラフでみる長期労働統計 図12 専業主婦世帯と共働き世帯」</a>（統計表。資料出所は総務省「労働力調査特別調査」「労働力調査（詳細集計）」）（いずれも2026年12月12日確認）。2025年の値は第V-1表の数値と一致することを確認しました。倍率・割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">妻の就業時間の内訳と、若い夫婦の状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2025年の共働き世帯1,333万世帯を妻の月末1週間の就業時間で分けると、週35時間以上が559万世帯、週1〜34時間が695万世帯、休業者が79万世帯です。週35時間以上の世帯は、内訳が掲載されている2013年の441万世帯から118万世帯増えました。
            </p>
            <p>夫が非農林業雇用者の世帯について、妻の年齢別に見ると次のとおりです（2025年）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>妻の年齢</th><th className={th}>共働き世帯</th><th className={th}>うち妻 週0〜34時間</th><th className={th}>うち妻 週35時間以上</th><th className={th}>専業主婦世帯</th><th className={th}>共働きの割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {tsumaAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.tomo}</td><td className={td}>{r.part}</td><td className={td}>{r.full}</td><td className={td}>{r.sengyo}</td><td className={td}>{r.share}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「共働きの割合」は、共働き世帯 ÷（共働き世帯＋専業主婦世帯）で当サイトが計算した値です。妻が25〜34歳の世帯では、共働きの割合は82.6%でした。年齢別の表では、休業者は「週0〜34時間」に含まれます。統計上の「共働き」には短時間勤務も多く含まれるため、婚活で「共働き希望」と伝える場合は、フルタイムを想定しているのか、出産・育児期の働き方をどう考えているのかまで共有しておくと、認識の違いを防ぎやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LFS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「労働力調査（詳細集計）2025年平均」第V-1表</a>、<a href={JILPT_URL} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「専業主婦世帯と共働き世帯」統計表</a>（いずれも2026年12月12日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚者が望むライフコース（第16回出生動向基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の「第16回出生動向基本調査」（2021年6月実施）では、18〜34歳の未婚女性に理想のライフコースと実際になりそうなライフコースを、未婚男性にパートナーとなる女性に望むライフコースをたずねています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>ライフコース</th><th className={th}>女性の理想</th><th className={th}>女性の予想</th><th className={th}>男性がパートナーに望む</th></tr></thead>
                <tbody>
                  {lifecourse.map((r) => (
                    <tr key={r.course} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.course}</td><td className={td}>{r.ideal}</td><td className={td}>{r.yosou}</td><td className={td}>{r.male}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性の理想では「両立コース」が前回調査（2015年）の32.3%から34.0%に増え、初めて最多になりました。男性がパートナーに望むライフコースでも「両立コース」が33.9%から39.4%に増えて最多となり、「専業主婦コース」は10.1%から6.8%に減っています。一方、女性が実際になりそうだと考えるライフコースでは「両立コース」は28.2%で前回と同じ水準にとどまり、「非婚就業コース」が33.3%で最多でした。理想と予想の間には差がある点にも留意が必要です。
            </p>
            <p>
              同調査の夫婦調査では、第1子出産前後の妻の就業継続率が上昇し、2015〜19年に出産した妻では69.5%に達しています。その就業継続者の79.2%が育児休業制度を利用していました。
            </p>
            <p>
              表中で「図中の値を確認できず」とした項目は、報告書の図で数値ラベルが重なっており、当サイトでは正確な値を読み取れなかったものです。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_R03_PDF} target="_blank" rel="noopener noreferrer" className="underline">国立社会保障・人口問題研究所『現代日本の結婚と出産―第16回出生動向基本調査（独身者調査ならびに夫婦調査）報告書』第Ⅰ部 独身者調査の結果 3.1（図表3-1-1）</a>、<a href={IPSS_URL} target="_blank" rel="noopener noreferrer" className="underline">同 調査の公表ページ（主な集計結果）</a>（いずれも2026年12月12日確認）。対象は18〜34歳の未婚者です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相手に求める条件（仕事への理解・家事育児・経済力）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同調査では、いずれ結婚するつもりの18〜34歳の未婚者に、結婚相手を決めるときに各項目をどの程度重視するか（重視する／考慮する／あまり関係ない）をたずねています。共働きに関係の深い3項目の2021年の結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>男性：重視する</th><th className={th}>男性：重視＋考慮</th><th className={th}>女性：重視する</th><th className={th}>女性：重視＋考慮</th></tr></thead>
                <tbody>
                  {jouken.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.mJ}</td><td className={td}>{r.mT}</td><td className={td}>{r.fJ}</td><td className={td}>{r.fT}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              報告書では、男女とも「人柄」に次いで「家事・育児の能力や姿勢」「仕事への理解と協力」が重視されていると説明されています。1990年代以降の変化として、男性が相手の「経済力」を重視・考慮する割合は1992年の26.7%から2021年の48.2%に、女性が相手の「家事・育児の能力や姿勢」を重視する割合は1997年の43.6%から2021年の70.2%に上昇しました。
            </p>
            <p>
              共働きを希望する方にとっては、ご自身の仕事への理解を相手に求めるだけでなく、相手の仕事への理解や家事・育児の分担について、ご自身の考えを示すことも大切だと当サイトでは考えています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_R03_PDF} target="_blank" rel="noopener noreferrer" className="underline">国立社会保障・人口問題研究所「第16回出生動向基本調査」報告書 第Ⅰ部 3.2（図表3-2-1 調査別にみた、結婚相手の条件として重視・考慮する割合）</a>（2026年12月12日確認）。表の数値は図表3-2-1に記載された2021年の値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">育児休業の取得状況（令和7年度雇用均等基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省「令和7年度雇用均等基本調査」によると、2023年10月1日から2024年9月30日までの1年間に配偶者が出産した男性のうち、2025年10月1日までに育児休業（産後パパ育休を含む）を開始した人（申出をしている人を含む）の割合は<strong>50.9%</strong>で、前回調査（令和6年度）の40.5%から10.4ポイント上昇しました。同じ期間に在職中に出産した女性では88.3%です。
            </p>
            <p>
              この数値は育児休業を開始した人の割合で、取得した期間の長さは表していません。共働きで子育てをする場合は、お互いの勤務先の両立支援制度と、その実際の利用状況を交際の段階で確認しておくことをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KINTOU_PDF} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年度雇用均等基本調査」事業所調査 結果概要</a>、<a href={KINTOU_PRESS_PDF} target="_blank" rel="noopener noreferrer" className="underline">同 報道発表資料（令和8年7月31日）</a>、<a href={KINTOU_URL} target="_blank" rel="noopener noreferrer" className="underline">同 結果の概要ページ</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所のプロフィールで確認できること</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの公式サイトでは、会員検索システムの主な検索条件として、年齢・居住地・年収・職業・最終学歴のほか、「結婚のスタイル」「結婚後の子供の希望」「家族との同居」などが挙げられています。また、プロフィールでは結婚観として「趣味などへのお金の使い方」「家事分担」「育児分担」の3項目を確認できると案内されており、家事分担・育児分担は「積極的に自分がしたい」「二人で分担したい」「相手に任せたい」「お相手と相談したい」などから選ぶ形式です（2026年12月12日確認）。
            </p>
            <p>
              一方で、「共働き」や「結婚後の仕事」という名称のプロフィール項目・検索条件があるかどうかは、IBJ公式サイトの公開ページでは確認できませんでした。「結婚のスタイル」の具体的な選択肢も公開ページには記載がなく、当サイトでは内容を確認できていません。他の結婚相談所・連盟の項目についても、本ページでは確認していません。
            </p>
            <p>共働きを希望される場合は、入会前の無料相談で次の点を確認されることをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>結婚後の働き方の希望を、プロフィールの項目や自己紹介文でどのように伝えられるか</li>
              <li>家事分担・育児分担の考え方を、お相手の検索や紹介の条件に反映できるか</li>
              <li>担当カウンセラーが、お見合い前にお相手の結婚後の働き方の希望を確認してくれるか</li>
            </ul>
            <p>
              お見合いや交際では、「共働きを続けたい」という希望に加えて、勤務地や転勤の可能性、出産・育児期の働き方、家事の分担方法を具体的に話し合うことで、結婚後の生活のイメージを共有しやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_SYSTEM_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ公式「会員検索システム」</a>、<a href={IBJ_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ公式「プロフィール」</a>（いずれも2026年12月12日確認）。※掲載内容は変わることがあるため、各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収・年齢から考える場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              共働きを前提に、お相手やご自身の年収の位置づけを確認したい場合は、<Link href="/knowledge/income-female-500/" className="text-[#A08447] underline">年収500万円以上の女性と結婚</Link>、<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>のページで統計を紹介しています。年齢別の未婚率は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>、出会い方の割合は<Link href="/knowledge/miai-renai/" className="text-[#A08447] underline">お見合い結婚と恋愛結婚の割合</Link>でご確認いただけます。料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>をご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shougakukin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活と奨学金</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kokusai-kekkon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">外国人との結婚・国際結婚</Link>
            <Link href="/knowledge/income-female-500/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収500万円以上の女性と結婚</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性と結婚</Link>
            <Link href="/knowledge/miai-renai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員との婚活・お見合い</Link>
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
