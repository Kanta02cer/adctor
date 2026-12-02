// Trillion Bank 会社案内（ホームページ掲載用・公開版）
// ・載せる情報：会社のサイト（trillion-bank.jp）で公開している内容、登記の情報、公的機関・調査会社の公開データ
// ・載せない情報：業績・売上計画・調達条件・評価額・他社ロゴ・提携先の社名・未公表の日程
// ・書体：見出し Noto Serif JP SemiBold／本文 Noto Sans JP（投資家向け資料と同じ）
const path = require("path");
const fs = require("fs");
const pptxgen = require("pptxgenjs");
const V = require("./build_rev_deck_v2.js");
const { C, SERIF, SANS, SANSM, P, L, R, CW, AS, T, rect, hline, vline, arrow, tag, tw, foot, headW, kpiW } = V;

const OUT = path.resolve(__dirname, "..", "TB_会社案内_公開版_v1.pptx");
const META = path.resolve(__dirname, "..", "web", "company-profile", "slides.json");
const pres = new pptxgen();
V.setPres(pres);
pres.layout = "LAYOUT_WIDE"; pres.title = "株式会社Trillion Bank 会社案内"; pres.company = "株式会社Trillion Bank";
const meta = [];
function S(bg, title, alt) { meta.push({ title, alt }); return V.slide(bg, `【公開版】${title}`); }
const symbolFaint = (s, x = 623, y = 261, w = 393) => s.addImage({ path: AS("tb_symbol_faint.png"), x: P(x), y: P(y), w: P(w), h: P(w * 435 / 652) });
const navyHead = (s, t, sub) => { T(s, t, L, 36, CW, 50, { font: SERIF, size: 32, color: C.white, ls: 1.1 }); if (sub) T(s, sub, L, 90, CW, 26, { size: 18, color: C.paleOnNavy, ls: 1 }); };
const SRC = { soumu: "総務省「情報通信白書」令和8年版", pew: "Pew Research Center（2025年7月、米国）", gmo: "GMO NIKKO（2026年）" };

// 1 表紙
{
  const s = S(C.navyP, "表紙", "株式会社Trillion Bank 会社案内。Measure to Return。AIから発信者に、還元をするインフラをつくる。");
  symbolFaint(s);
  vline(s, 36, 120, 420, C.white, 2);
  T(s, "COMPANY PROFILE", L, 120, 400, 22, { font: SERIF, size: 16, color: C.light, ls: 1 });
  T(s, "会社案内", L, 148, 420, 70, { font: SERIF, size: 56, color: C.white, ls: 1 });
  T(s, "Measure to Return", L, 236, 500, 30, { font: SERIF, size: 22, color: C.light, ls: 1 });
  T(s, "AIから発信者に、\n還元をするインフラをつくる", L, 272, 600, 96, { font: SERIF, size: 30, color: C.white, ls: 1.35 });
  s.addImage({ path: AS("tb_logo_white_p19.png"), x: P(L), y: P(388), w: P(200), h: P(200 * 316 / 1536) });
  T(s, "株式会社Trillion Bank　｜　2026年12月", L, 482, 500, 22, { size: 14, color: C.paleOnNavy, ls: 1 });
}

// 2 私たちについて
{
  const s = S(C.white, "私たちについて", "AI検索で選ばれる企業を増やし、AIに使われた情報を価値へ変える。Trillion Bankは、AI検索とAIエージェントの時代の情報の流れを測り、記録するテクノロジー企業です。情報を整えて届ける、AIに使われる、対価が還る、の流れをつくります。");
  T(s, "AI検索で選ばれる企業を増やし、\nAIに使われた情報を価値へ変える", L, 40, CW, 96, { font: SERIF, size: 32, color: C.navyP, ls: 1.3 });
  T(s, "Trillion Bankは、AI検索とAIエージェントの時代の情報の流れを、測り、記録するテクノロジー企業です。AirReachで、AIの回答に届く入口をつくり、Adctorで、AIに使われた情報の価値が、つくり手へ還る仕組みを研究しています。", L, 148, CW, 84, { size: 18, color: C.ink, ls: 1.6 });
  const steps = [["01", "情報を整えて届ける", "AirReach", "AIが読みやすい形に情報を整え、AIの回答に届く入口をつくる"], ["02", "AIに使われる", "AI検索・AIエージェント", "整えられた情報が、AIの回答や判断の材料として使われる"], ["03", "対価が還る", "Adctor", "使われた情報の価値を記録し、つくり手へ還す仕組みを研究"]];
  const w = (CW - 2 * 36) / 3;
  steps.forEach(([n, h, b, d], i) => {
    const x = L + i * (w + 36), y = 262;
    rect(s, x, y, w, 214, { fill: i === 1 ? C.pale : C.white, lc: i === 1 ? undefined : C.rule, lw: 1 });
    T(s, n, x + 20, y + 18, 60, 30, { font: SERIF, size: 26, color: C.light, ls: 1 });
    T(s, h, x + 20, y + 56, w - 40, 32, { font: SERIF, size: 24, color: C.navyP, ls: 1 });
    T(s, b, x + 20, y + 94, w - 40, 22, { font: SANSM, size: 15, color: C.mid, ls: 1 });
    T(s, d, x + 20, y + 124, w - 40, 84, { size: 16, color: C.ink, ls: 1.45 });
    if (i < 2) T(s, "→", x + w, y + 80, 36, 36, { size: 24, color: C.navyP, align: "center", ls: 1 });
  });
}

// 3 企業理念
{
  const s = S(C.navyP, "企業理念", "Purpose 日本で最も大きな幸せをつくる。Vision AI時代の情報流通に、信頼と正当な対価を。Mission AI革命で、トリリオンの課題を担う。");
  symbolFaint(s, 600, 200, 420);
  navyHead(s, "企業理念");
  [["Purpose", "存在意義", "日本で最も大きな幸せをつくる"], ["Vision", "目指す姿", "AI時代の情報流通に、信頼と正当な対価を"], ["Mission", "使命", "AI革命で、トリリオンの課題を担う。"]].forEach(([en, ja, t], i) => {
    const y = 132 + i * 118;
    hline(s, L, R, y, C.mid, 1);
    T(s, en, L, y + 22, 180, 30, { font: SERIF, size: 24, color: C.light, ls: 1 });
    T(s, ja, L, y + 58, 180, 22, { size: 15, color: C.paleOnNavy, ls: 1 });
    T(s, t, L + 200, y + 18, CW - 200, 80, { font: SERIF, size: 32, color: C.white, valign: "middle", ls: 1.2 });
  });
  hline(s, L, R, 486, C.mid, 1);
}

// 4 大切にしていること
{
  const s = S(C.white, "大切にしていること", "大切にしていること。01 大きな課題にこそ挑む。02 流行語より、証拠で語る。03 信頼は、設計の中に組み込む。");
  T(s, "大切にしていること", L, 40, CW, 50, { font: SERIF, size: 32, color: C.navyP, ls: 1.1 });
  T(s, "Values", L, 94, 300, 24, { font: SERIF, size: 18, color: C.mid, ls: 1 });
  ["大きな課題にこそ挑む。", "流行語より、証拠で語る。", "信頼は、設計の中に組み込む。"].forEach((t, i) => {
    const y = 150 + i * 112;
    T(s, String(i + 1).padStart(2, "0"), L, y, 120, 90, { font: SERIF, size: 64, color: C.light, valign: "middle", ls: 1 });
    T(s, t, L + 140, y, CW - 140, 90, { font: SERIF, size: 36, color: C.navyP, valign: "middle", ls: 1 });
    hline(s, L + 140, R, y + 98, C.rule, 1);
  });
}

// 5 事業：2つの事業で、ひとつの流れをつくる
{
  const s = S(C.navyP, "2つの事業", "2つの事業で、ひとつの流れをつくる。Reach & Return。AirReach（AI広告、提供中）：無料診断、AirReach Consulting、AirReach Tools。Adctor（AIの料金所、研究開発・限定実証）：AIに使われる情報を、合意と対価につなげる。");
  navyHead(s, "2つの事業で、ひとつの流れをつくる", "Reach & Return ── AIの回答に届く入口をつくり、AIに使われた情報の価値を、つくり手へ還す");
  const cols = [
    { logo: "airreach_logo_white_p32.png", r: 669 / 149, kind: "AI広告", st: ["実績", "提供中"], items: [["無料診断", "URLを入れるだけで、AI検索での見え方を確かめる"], ["AirReach Consulting", "質問づくりから改善・再計測まで、一緒に進める"], ["AirReach Tools", "チャットで進める、AI検索対策ツール"]] },
    { logo: "adctor_logo_white_p32.png", r: 1236 / 282, kind: "AIの料金所", st: ["予定", "研究開発・限定実証"], items: [["Adctor", "AIに使われる情報を、合意と対価につなげる"], ["提供元の方へ", "AIに使われた記事やデータに、記録と対価を残す"], ["AIをつくる会社の方へ", "権利のはっきりした日本語データを、安心して使う"]] },
  ];
  const cw = (CW - 40) / 2;
  cols.forEach((c, i) => {
    const x = L + i * (cw + 40), y = 140;
    rect(s, x, y, cw, 330, { fill: C.deep });
    s.addImage({ path: AS(c.logo), x: P(x + 24), y: P(y + 24), w: P(34 * c.r), h: P(34) });
    T(s, c.kind, x + 24, y + 70, 200, 24, { size: 16, color: C.paleOnNavy, ls: 1 });
    tag(s, c.st[0], x + cw - 24 - (tw(c.st[1], 16) + 18), y + 26, c.st[1], true);
    hline(s, x + 24, x + cw - 24, y + 106, C.mid, 1);
    c.items.forEach(([h, d], j) => {
      const yy = y + 120 + j * 68;
      T(s, h, x + 24, yy, cw - 48, 24, { font: SANSM, size: 18, color: C.white, ls: 1 });
      T(s, d, x + 24, yy + 26, cw - 48, 40, { size: 15, color: C.paleOnNavy, ls: 1.3 });
    });
  });
}

// 6 なぜ今
{
  const s = S(C.white, "なぜ今、AI検索対策なのか", "AIに聞いて選ぶ時代。日本の個人の生成AI利用経験は58.8%（総務省、2025年度）。AIの要約が出るとリンクのクリック率は15%から8%に（Pew Research Center、米国）。商品を調べる最初の手段に生成AIを使う人は31.3%（GMO NIKKO）。企業の担当者の93.5%がAI検索で接点を失うことに危機感（GMO NIKKO）。");
  headW(s, "AIに聞いて選ぶ時代。企業の見え方が、AIの回答で決まる", "日本でもAIで調べ、AIの回答で比べることが当たり前になりつつある");
  const items = [["58.8", "%", "日本の個人の生成AI利用経験（2025年度）", "総務省"], ["15→8", "%", "AIの要約が出たときの、検索結果のリンクのクリック率（米国）", "Pew Research Center"], ["31.3", "%", "商品・サービスを調べる最初の手段に生成AIを使う人（日本）", "GMO NIKKO"], ["93.5", "%", "AI検索で接点・流入を失うことに危機感をもつ企業担当者（日本）", "GMO NIKKO"]];
  const w = (CW - 3 * 20) / 4;
  items.forEach(([v, u, d, src], i) => {
    const x = L + i * (w + 20), y = 140;
    rect(s, x, y, w, 300, { fill: i === 0 ? C.navyP : C.pale });
    const fg = i === 0 ? C.white : C.navyP, fg2 = i === 0 ? C.paleOnNavy : C.ink;
    s.addText([{ text: v, options: { fontFace: SERIF, fontSize: 40, color: fg } }, { text: u, options: { fontFace: SERIF, fontSize: 20, color: fg } }], { x: P(x + 18), y: P(y + 28), w: P(w - 36), h: P(56), margin: 0, valign: "bottom", isTextBox: true, lang: "ja-JP" });
    T(s, d, x + 18, y + 104, w - 36, 120, { size: 16, color: fg2, ls: 1.5 });
    T(s, src, x + 18, y + 258, w - 36, 22, { size: 13, color: i === 0 ? C.light : C.sub, ls: 1 });
  });
  foot(s, "出典：総務省「情報通信白書」令和8年版、Pew Research Center（2025年7月、米国の成人900人の2025年3月の閲覧データ）、GMO NIKKO「生成AI時代の購買行動」（2026年5〜6月、n=1,667）・「企業のAI検索対応に関する調査」（2026年8月、n=1,003）", false, 476);
}

// 7 AirReach（原本の紹介ページ）
meta.push({ title: "AirReach", alt: "AirReach。AI検索で企業情報が正しく推薦されるように対策する『AI検索マーケティング』。Start 始めるのは、アドレスを伝えるだけ。Ask わからない言葉は、その場で聞ける。Approve 入れるのは、承認したものだけ。Re-measure 同じ質問で、測り直す。" });
V.airreachIntro();

// 8 AirReach のサービス
{
  const s = S(C.white, "AirReachのサービス", "AIに聞かれたとき、あなたの会社は紹介されていますか。無料AI検索診断：URLを入れるだけ、約30秒。AirReach Consulting：質問づくりから改善・再計測まで一緒に進める、個別見積もり。AirReach Tools：チャットで進めるAI検索対策ツール、月19,800円（税別）から。");
  s.addImage({ path: AS("airreach_logo_p20.png"), x: P(L), y: P(22), w: P(104), h: P(104 * 177 / 517) });
  T(s, "AIに聞かれたとき、\nあなたの会社は紹介されていますか", L, 62, CW, 90, { font: SERIF, size: 32, color: C.navyP, ls: 1.25 });
  const items = [["無料AI検索診断", "まず確かめる", "URLを入れるだけ。約30秒で、AI検索での見え方が分かる", "無料"], ["AirReach Consulting", "一緒に進める", "質問づくりから改善・再計測まで、担当者が一緒に進める", "個別見積もり"], ["AirReach Tools", "自分で進める", "チャットで聞きながら進める、AI検索対策ツール。専門用語なし", "月19,800円（税別）〜"]];
  const w = (CW - 2 * 24) / 3;
  items.forEach(([h, k, d, price], i) => {
    const x = L + i * (w + 24), y = 176;
    rect(s, x, y, w, 230, { fill: C.white, lc: C.rule, lw: 1 });
    rect(s, x, y, w, 6, { fill: i === 0 ? C.light : i === 1 ? C.mid : C.navyP });
    T(s, k, x + 20, y + 22, w - 40, 22, { font: SANSM, size: 15, color: C.mid, ls: 1 });
    T(s, h, x + 20, y + 50, w - 40, 32, { font: SERIF, size: 20, color: C.navyP, ls: 1 });
    T(s, d, x + 20, y + 94, w - 40, 80, { size: 16, color: C.ink, ls: 1.5 });
    hline(s, x + 20, x + w - 20, y + 182, C.rule, 1);
    T(s, price, x + 20, y + 192, w - 40, 26, { font: SANSM, size: 17, color: C.navyP, ls: 1 });
  });
  T(s, "測る → 直す → 同じ質問で測り直す。AIの回答での見え方を、比べられる形で改善します。", L, 428, CW, 26, { font: SANSM, size: 17, color: C.navyP, ls: 1 });
  foot(s, "※ 料金はAirReachのサイトの表記（税別）。AirReachが測るのはAIの回答での見え方で、売上の増加を保証するものではありません。", false, 494);
}

// 9 Adctor（原本の紹介ページ）
meta.push({ title: "Adctor", alt: "Adctor。AIによるWebデータ利用に「通行料（データ利用対価）」を徴収できるサービス。情報提供者が条件を登録し、AI事業者が条件に合意して利用料を支払い、Adctorが記録して分配する流れの図。" });
V.adctorIntro();

// 10 Adctor の流れ
{
  const s = S(C.white, "Adctorのしくみ", "Adctorのしくみ。提供元が用途と単価を許諾し、Adctorが条件の範囲を買い手に提供、取得ごとに記録し、請求・入金を受けて提供元へ分配する。許諾は破線、データと記録は細い線、お金は太い線。研究開発・限定実証中で、共同実証のパートナーを募集している。");
  s.addImage({ path: AS("adctor_logo_h_p22.png"), x: P(L), y: P(22), w: P(104), h: P(104 * 398 / 1351) });
  T(s, "買い手は「使った分」を払い、\n提供元は「許諾した分」の対価を受け取る", L, 60, CW, 84, { font: SERIF, size: 30, color: C.navyP, ls: 1.25 });
  const nw = 160, ny = 170, nh = 160, xs = [L, 400, R - nw];
  [["提供元", "メディア・\n専門データベース"], ["Adctor", "許諾・記録・\n請求・分配"], ["買い手", "AI事業者・\nAIエージェント"]].forEach(([n, d], i) => {
    const hot = i === 1;
    rect(s, xs[i], ny, nw, nh, { fill: hot ? C.navyP : C.white, lc: hot ? undefined : C.navyP, lw: 1.5 });
    T(s, n, xs[i], ny + 34, nw, 30, { font: hot ? SERIF : SANSM, size: hot ? 24 : 20, color: hot ? C.white : C.navyP, align: "center", ls: 1 });
    T(s, d, xs[i], ny + 76, nw, 56, { size: 16, color: hot ? C.paleOnNavy : C.ink, align: "center", ls: 1.3 });
  });
  const g1a = L + nw + 8, g1b = 400 - 8, g2a = 400 + nw + 8, g2b = R - nw - 8;
  const lab = (t, x1, x2, y) => T(s, t, Math.min(x1, x2), y - 24, Math.abs(x2 - x1), 22, { size: 16, color: C.ink, align: "center", ls: 1 });
  arrow(s, g1a, 216, g1b, { dash: "dash" }); lab("① 用途と単価を許諾", g1a, g1b, 216);
  arrow(s, g1b, 300, g1a, { w: 4 }); lab("⑥ 分配", g1a, g1b, 300);
  arrow(s, g2a, 202, g2b); lab("② 条件の範囲を提供", g2a, g2b, 202);
  arrow(s, g2b, 244, g2a); lab("③ 取得ごとに記録", g2a, g2b, 244);
  arrow(s, g2a, 286, g2b, { w: 4 }); lab("④ 請求", g2a, g2b, 286);
  arrow(s, g2b, 324, g2a, { w: 4 }); lab("⑤ 入金", g2a, g2b, 324);
  let lx = L;
  [["dash", 1.25, "破線＝許諾"], ["solid", 1.25, "細い線＝データ・記録"], ["solid", 4, "太い線＝お金"]].forEach(([d, w, t]) => {
    s.addShape(pres.shapes.LINE, { x: P(lx), y: P(355), w: P(40), h: 0, line: { color: C.navyP, width: w, dashType: d } });
    T(s, t, lx + 48, 344, 200, 22, { size: 16, ls: 1 }); lx += 230;
  });
  rect(s, L, 392, CW, 76, { fill: C.pale });
  tag(s, "予定", L + 20, 404, "研究開発・限定実証");
  T(s, "記事・データを持つ方、AIサービスをつくる会社の方との共同実証を進めています。", L + 20, 436, CW - 40, 24, { font: SANSM, size: 16, color: C.navyP, ls: 1 });
  foot(s, "※ Adctorが記録するのは取得（アクセス）の事実で、引用や学習に使われたことを証明するものではありません。", false, 494);
}

// 11 4つの入口
{
  const s = S(C.white, "課題から選ぶ4つの入口", "課題から選ぶ4つの入口。01 お店・会社の方：AIに聞かれたとき、うちの会社は紹介されている？（AirReach、提供中）。02 記事・データを持つ方：AIに使われた記事に、記録と対価を残したい（Adctor、研究開発・限定実証）。03 AIをつくる会社の方：権利のはっきりした日本語データを、安心して使いたい（Adctor、共同実証）。04 制作・広告会社の方：お客様のAI検索対策を、一緒に提案したい（AirReach、パートナー）。");
  headW(s, "課題から選ぶ、4つの入口", "お客様の立場ごとに、最初の一歩を用意しています");
  const cases = [["01", "お店・会社の方", "AIに聞かれたとき、\nうちの会社は紹介されている？", "AirReach", "提供中", "無料でAI検索診断（約30秒）"],
    ["02", "記事・データを持つ方", "AIに使われた記事に、\n記録と対価を残したい", "Adctor", "研究開発・限定実証", "Adctorのしくみを見る"],
    ["03", "AIをつくる会社の方", "権利のはっきりした日本語データを、\n安心して使いたい", "Adctor", "共同実証", "共同実証について相談する"],
    ["04", "制作・広告会社の方", "お客様のAI検索対策を、\n一緒に提案したい", "AirReach", "パートナー", "パートナーについて相談する"]];
  const w = (CW - 24) / 2, h = 150;
  cases.forEach(([n, who, q, prod, st, cta], i) => {
    const x = L + (i % 2) * (w + 24), y = 128 + Math.floor(i / 2) * (h + 20);
    rect(s, x, y, w, h, { fill: C.white, lc: C.rule, lw: 1 });
    T(s, n, x + 20, y + 16, 50, 30, { font: SERIF, size: 24, color: C.light, ls: 1 });
    T(s, who, x + 70, y + 20, w - 90, 24, { font: SANSM, size: 17, color: C.navyP, ls: 1 });
    T(s, `${prod}｜${st}`, x + 70, y + 44, w - 90, 20, { size: 14, color: C.mid, ls: 1 });
    T(s, q, x + 20, y + 68, w - 40, 52, { font: SERIF, size: 18, color: C.ink, ls: 1.3 });
    T(s, cta + "　→", x + 20, y + 124, w - 40, 20, { font: SANSM, size: 14, color: C.mid, ls: 1 });
  });
}

// 12 経営メンバー
{
  const s = S(C.navyP, "経営メンバー", "経営メンバー。取締役：CEO 井上 幹太（CEO・創業者／代表取締役社長）、CSO 芳賀 翔大（CSO／取締役 兼 営業統括室長）、COO 平川 凛乃丞（COO・共同創業者／取締役副社長 兼 事業推進室長）。執行役員・メンバー：一瀬 光希（執行役員 兼 社長室上席マネージャー）、増山 とみき（CTO／情報システム管理室長）、William Asai（CAIO／AI事業領域最高責任者）、山根 たいち（CTO室上席マネージャー）。");
  navyHead(s, "経営メンバー");
  const row = (label, y, people) => {
    T(s, label, L, y, 300, 22, { font: SERIF, size: 16, color: C.light, ls: 1 });
    const w = CW / 4, off = (4 - people.length) * w / 2;
    people.forEach(([photo, initial, role, name, title], i) => {
      const x = L + off + i * w, d = 84, cx = x + (w - d) / 2, cy = y + 28;
      if (photo) s.addImage({ path: AS(photo), x: P(cx), y: P(cy), w: P(d), h: P(d) });
      else { s.addShape(pres.shapes.OVAL, { x: P(cx), y: P(cy), w: P(d), h: P(d), fill: { color: C.mid }, line: { type: "none" } }); T(s, initial, cx, cy, d, d, { font: SERIF, size: 34, color: C.white, align: "center", valign: "middle", ls: 1 }); }
      T(s, `${role}　${name}`, x, cy + d + 8, w, 24, { font: SERIF, size: 17, color: C.white, align: "center", ls: 1 });
      T(s, title, x + 8, cy + d + 34, w - 16, 34, { size: 12, color: C.paleOnNavy, align: "center", ls: 1.3 });
    });
  };
  row("取締役", 98, [["ceo_circle.png", "", "CEO", "井上 幹太", "CEO・創業者／代表取締役社長"], ["mem_haga_circle.png", "", "CSO", "芳賀 翔大", "CSO／取締役 兼 営業統括室長"], [null, "平", "COO", "平川 凛乃丞", "COO・共同創業者／取締役副社長 兼 事業推進室長"]]);
  row("執行役員・メンバー", 300, [["mem_ichinose_circle.png", "", "執行役員", "一瀬 光希", "執行役員 兼 社長室上席マネージャー"], ["mem_masuyama_circle.png", "", "CTO", "増山 とみき", "CTO／情報システム管理室長"], ["mem_asai_circle.png", "", "CAIO", "William Asai", "CAIO／AI事業領域最高責任者"], [null, "山", "CTO室", "山根 たいち", "CTO室上席マネージャー"]]);
}

// 13 代表プロフィール
meta.push({ title: "代表プロフィール", alt: "CEO・代表取締役社長 井上 幹太。14歳でWeb開発の受託を開始。2025年にTrillion Bankを設立。ソフトバンクアカデミア17期。現在は経営と事業戦略を統括し、AirReachとAdctorを推進。" });
V.profile("ceo_circle.png", "CEO・代表取締役社長", "井上 幹太",
  "14歳でWeb開発の受託を開始。2025年にTrillion Bankを設立。ソフトバンクアカデミア17期。現在は経営と事業戦略を統括し、AI検索での企業の見え方を測り、改善するAirReachと、AIによる情報利用を記録し、発信者に対価を還元する仕組みを目指すAdctorを推進。",
  "【公開版】代表プロフィール");

// 14 沿革とメディア掲載
{
  const s = S(C.navyP, "沿革とメディア掲載", "沿革：2021.10 ウェブライター事業を創業。2023.12 金融教育事業を立ち上げ、経済産業省主催J-StarXに採択。2025.12 Regalis Japan Group株式会社を創業。2026.7 株式会社Trillion Bankに商号を変更。2026.11 AirReachを正式リリース。メディア掲載：令和の虎 CHANNEL（人財版）、令和の虎 CHANNEL（受験生版）、Nontitle Season 6、SBI証券ビジネスドライブ。");
  symbolFaint(s);
  navyHead(s, "沿革とメディア掲載");
  const items = [["2021.10", "ウェブライター事業を創業。アウトドア領域に特化したメディアを展開"], ["2023.12", "金融教育事業を立ち上げ、経済産業省主催 J-StarX に採択"], ["2025.12", "Regalis Japan Group株式会社を創業"], ["2026.7", "株式会社Trillion Bankに商号を変更"], ["2026.11", "AirReachを正式リリース"]];
  let y = 112;
  items.forEach(([d, t]) => {
    vline(s, L, y + 2, y + 44, C.light, 2);
    T(s, d, L + 16, y, 100, 24, { font: SERIF, size: 18, color: C.white, ls: 1 });
    T(s, t, L + 16, y + 24, 520, 24, { size: 15, color: C.paleOnNavy, ls: 1.2 });
    y += 66;
  });
  const rx = 640, rw = R - rx;
  T(s, "メディア掲載", rx, 112, rw, 26, { font: SERIF, size: 20, color: C.white, ls: 1 });
  hline(s, rx, R, 146, C.mid, 1);
  ["令和の虎 CHANNEL（人財版）", "令和の虎 CHANNEL（受験生版）", "Nontitle Season 6", "SBI証券ビジネスドライブ"].forEach((t, i) => {
    T(s, t, rx, 158 + i * 42, rw, 26, { size: 16, color: C.white, ls: 1 });
    hline(s, rx, R, 190 + i * 42, C.mid, 0.5);
  });
}

// 15 会社概要
{
  const s = S(C.white, "会社概要", "会社概要。株式会社Trillion Bank。設立2025年12月23日。代表取締役社長 井上 幹太。資本金10,504,000円。事業内容：AI検索対策サービスAirReachの提供、AIによる情報利用の記録と対価の精算に関する研究開発（Adctor）。本社：東京都千代田区麹町6丁目2番1号 麹町サイトビル6階 ROOMZ。第二オフィス：東京都千代田区麹町5丁目3番地6 B1。URL https://trillion-bank.jp/");
  s.addImage({ path: AS("office_kojimachi_crop.jpg"), x: P(600), y: 0, w: P(360), h: P(540) });
  T(s, "会社概要", L, 40, 500, 50, { font: SERIF, size: 32, color: C.navyP, ls: 1.1 });
  const rows = [["会社名", "株式会社Trillion Bank"], ["設立", "2025年12月23日"], ["代表者", "代表取締役社長　井上 幹太"], ["資本金", "10,504,000円"], ["事業内容", "AI検索対策サービス「AirReach」の提供\nAIによる情報利用の記録・精算の研究開発（Adctor）"], ["本社", "〒102-0083 東京都千代田区麹町6丁目2番1号\n麹町サイトビル6階 ROOMZ"], ["第二オフィス", "〒102-0083 東京都千代田区麹町5丁目3番地6 B1"], ["URL", "https://trillion-bank.jp/"]];
  let y = 104;
  rows.forEach(([k, v]) => {
    const lines = v.split("\n").length, h = lines === 1 ? 40 : 16 + lines * 24;
    T(s, k, L, y + 9, 110, 24, { font: SANSM, size: 15, color: C.mid, ls: 1 });
    T(s, v, L + 116, y + 8, 410, h - 8, { size: 15, color: C.ink, ls: 1.4 });
    y += h; hline(s, L, 570, y, C.rule, 0.75);
  });
  foot(s, "※ 資本金は履歴事項全部証明書による。写真は本社（麹町）。", false, 500);
}

// 16 お問い合わせ
{
  const s = S(C.navyP, "お問い合わせ", "お問い合わせ。AI時代の情報の流れを、一緒につくりませんか。無料AI検索診断：URLを入れるだけ、約30秒で分かる（trillion-bank.jp/#diagnose）。商談を予約：AI検索での見え方の確認から、AirReachの導入、Adctorの共同実証まで（trillion-bank.jp/trillionbank/meeting/）。お問い合わせ（trillion-bank.jp/trillionbank/contact/）。");
  symbolFaint(s, 600, 270, 420);
  navyHead(s, "AI時代の情報の流れを、一緒につくりませんか", "まずはお気軽にご相談ください");
  const items = [["Free Check", "無料AI検索診断", "URLを入れるだけ。約30秒で分かります。", "trillion-bank.jp/#diagnose"], ["Meeting", "商談を予約", "AI検索での見え方の確認から、AirReachの導入、Adctorの共同実証まで。", "trillion-bank.jp/trillionbank/meeting/"], ["Contact", "お問い合わせ", "ご用件に近い窓口から、お気軽にご相談ください。", "trillion-bank.jp/trillionbank/contact/"]];
  const w = (CW - 2 * 22) / 3;
  items.forEach(([en, h, d, url], i) => {
    const x = L + i * (w + 22), y = 150;
    rect(s, x, y, w, 230, { fill: i === 0 ? C.white : C.deep });
    const fg = i === 0 ? C.navyP : C.white, fg2 = i === 0 ? C.ink : C.paleOnNavy;
    T(s, en, x + 20, y + 20, w - 40, 22, { font: SERIF, size: 16, color: i === 0 ? C.mid : C.light, ls: 1 });
    T(s, h, x + 20, y + 48, w - 40, 34, { font: SERIF, size: 26, color: fg, ls: 1 });
    T(s, d, x + 20, y + 96, w - 40, 76, { size: 16, color: fg2, ls: 1.5 });
    T(s, url, x + 20, y + 190, w - 40, 22, { font: SANSM, size: 13, color: i === 0 ? C.mid : C.light, ls: 1 });
  });
  s.addImage({ path: AS("tb_logo_white_p19.png"), x: P(L), y: P(430), w: P(190), h: P(190 * 316 / 1536) });
}

fs.mkdirSync(path.dirname(META), { recursive: true });
fs.writeFileSync(META, JSON.stringify(meta, null, 2));
pres.writeFile({ fileName: OUT }).then((f) => console.log("wrote", f, meta.length, "slides"));
