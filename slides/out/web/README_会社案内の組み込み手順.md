# 会社案内（Web掲載用）— 組み込み手順

サイトに置くのは `company-profile/` フォルダの中身（このファイルは置かない）。

株式会社Trillion Bankの会社案内（公開版・16枚）を、サイトの中でスライドとして見せるための一式です。

## 中身

| ファイル | 役割 |
|---|---|
| `index.html` | スライドビューア本体。単独のページとしても、iframe での埋め込みとしても使える |
| `slides/s01.webp`〜`s16.webp` | スライド画像（1920×1080） |
| `thumbs/` | 一覧表示用の小さな画像 |
| `TrillionBank_company_profile.pdf` | ダウンロード用のPDF |
| `og-image.jpg` | SNSで共有されたときの画像（表紙） |
| `slides.json` | 各スライドの題名と説明文（画像の代替テキスト・文字の内容に使用） |
| `embed-demo.html` | サイトに埋め込んだときの見本（確認用。公開しなくてよい） |

## ビューアでできること

- 前へ・次へのボタン（スライドの左右の矢印と、下の操作バー）
- スライドを押して送る（右側で次へ、左側で前へ）、スマートフォンのスワイプ
- 全画面表示（右下のボタン、または F キー）。全画面中は操作がないとボタンが自動で隠れる。全画面に対応していない端末では画面いっぱいの表示に切り替わる
- スライド一覧（G キー）から好きなページへ移動
- キーボード操作：← → / PageUp PageDown / スペース / Home End / Esc
- `#5` のようにURLの末尾に番号を付けると、そのページから開く
- 画像ごとの代替テキストと「スライドの内容を文字で読む」欄（読み上げ・検索向け）
- PDFのダウンロード

## サイトへの組み込み

1. このフォルダごと、サイトの `/trillionbank/company/profile/` に置く（別の場所に置く場合は手順3を参照）
2. 会社情報ページ（`/trillionbank/company/`）の載せたい位置に、次を貼り付ける

```html
<div class="tb-deck" style="position:relative;width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#001D86">
  <iframe src="/trillionbank/company/profile/?embed=1" title="Trillion Bank 会社案内（スライド）"
          loading="lazy" allow="fullscreen" allowfullscreen
          style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>
</div>
<p><a href="/trillionbank/company/profile/">大きな画面で見る</a> ／
   <a href="/trillionbank/company/profile/TrillionBank_company_profile.pdf" download>PDFをダウンロード</a></p>
```

- `?embed=1` を付けると、見出しなどを省いたスライドだけの表示になる（操作バーはマウスを乗せると表示）
- iframe の `allow="fullscreen" allowfullscreen` は、埋め込み先で全画面ボタンを使うために必要
- 見本は `embed-demo.html` を参照

3. 別の場所に置く場合は、`source/make_web_viewer.py` の `BASE`（公開URL）を書き換えて作り直す（SNS共有用の画像と正規URLに使う）

## 作り直し

```bash
slides/out/source/build_public_profile.sh
```

`build_public_profile.js`（スライドの内容）を直してから実行すると、PPTX・PDF・スライド画像・`index.html` がまとめて更新される。

## 公開前の確認

- 経営メンバーの写真・氏名・肩書の掲載について、各メンバーの了承
- 氏名の表記：サイトの表記（芳賀 翔大、平川 凛乃丞）に合わせた。登記簿の表記（芳賀 翔太、平川 凜乃丞）と異なる
- 料金（AirReach Tools 月19,800円・税別〜）が最新か
- 外部データ（総務省・Pew Research Center・GMO NIKKO）の出典の記載
