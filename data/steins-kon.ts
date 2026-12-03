/*
 * シュタインズ株式会社が運営する専門婚活サービス4ブランド（子持ち婚・R婚・田舎婚・ピュア婚）の共通情報（2026-12-03 新設）。
 *
 * 4ブランドは同じ運営会社・同じシステム（kon.network）で運営されており、料金・利用規約・特定商取引法に基づく表示・
 * トップページの「活動会員数」表示が共通である（2026-12-03 に4サイトの /traninfo・/question・/price・/success・/userpolicy・トップを取得して突き合わせ）。
 * 値はすべて公式サイトの記載どおりで、当サイトが計算したのは「1ヶ月あたり」と「12ヶ月続けた場合」の金額のみ。
 * 4ブランドとも data/fees.ts（24社の料金比較）には入れていない（初期費用・成婚料のない月額制で、比較の前提が異なるため）。
 */

export const KON_CHECKED = "2026年12月3日";

export const KON_OPERATOR = {
  name: "シュタインズ株式会社",
  address: "〒150-0021 東京都渋谷区恵比寿西2-9-8 大澤ビル2F",
  tel: "03-6455-1417",
  representative: "代表取締役社長 小山大貴",
  founded: "2015年4月1日",
  capital: "300万円",
  employees: "15名（インターン及び個人事業主を含む）",
  business: "ゲームアプリ事業・婚活サービス事業",
  url: "https://steins.co.jp/",
};

/** 有料会員プラン（税込・自動更新）。公式「特定商取引法に基づく表示」「よくあるご質問」の記載 */
export const KON_PLANS = [
  { name: "1ヶ月プラン", price: 21780, months: 1 },
  { name: "3ヶ月プラン", price: 54780, months: 3 },
  { name: "6ヶ月プラン", price: 98780, months: 6 },
] as const;

/** 4サイトのトップに同じ値で表示されていた「今月の実績」（2026-12-03 確認） */
export const KON_MONTHLY_STAT = { activeMembers: 118792, matchings: 3306 };

export type KonBrand = "komochikon" | "rkon" | "inakakon" | "purekon";

export const KON_BRANDS: Record<KonBrand, { name: string; site: string; path: string; target: string; eligibility: string }> = {
  komochikon: {
    name: "子持ち婚",
    site: "https://komochikon.jp/",
    path: "/review/komochikon/",
    target: "子持ち・子連れの男女（シングルマザー・シングルファザー・離婚歴のある方など）",
    eligibility: "離婚/未婚問わず。1人で子供を育てていること。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
  },
  rkon: {
    name: "R婚",
    site: "https://rkon.jp/",
    path: "/review/rkon/",
    target: "中高年の男女",
    eligibility: "男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
  },
  inakakon: {
    name: "田舎婚",
    site: "https://inakakon.jp/",
    path: "/review/inakakon/",
    target: "地方（田舎）に住む男性と、地方（田舎）への移住を希望する女性",
    eligibility: "田舎（地方）在住、もしくは地方（田舎）への移住を希望していること。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
  },
  purekon: {
    name: "ピュア婚",
    site: "https://purekon.jp/",
    path: "/review/purekon/",
    target: "恋愛経験が少ない男女",
    eligibility: "恋愛経験が少ないこと。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
  },
};

export const konUrl = (brand: KonBrand, page: "" | "price" | "traninfo" | "question" | "member" | "service" | "success" | "userpolicy") =>
  `${KON_BRANDS[brand].site}${page}`;
