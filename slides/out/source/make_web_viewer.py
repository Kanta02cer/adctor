"""会社案内のWebビューア（index.html）・埋め込み例・組み込み手順を作る。"""
import json, html, sys, os
web = sys.argv[1]
# 公開するURL（設置場所を変えたらここを書き換える）。og:image と canonical に使う
BASE = sys.argv[2] if len(sys.argv) > 2 else "https://trillion-bank.jp/trillionbank/company/profile/"
meta = json.load(open(os.path.join(web, "slides.json"), encoding="utf-8"))
slides = [{"title": m["title"], "alt": m["alt"], "src": f"slides/s{i:02d}.webp", "thumb": f"thumbs/s{i:02d}.webp"} for i, m in enumerate(meta, 1)]
tpl = open(os.path.join(os.path.dirname(__file__), "web_viewer_template.html"), encoding="utf-8").read()
tpl = tpl.replace("/*__SLIDES__*/[]", json.dumps(slides, ensure_ascii=False)).replace("__BASE__", BASE)
tpl = tpl.replace("<!--__TRANSCRIPT__-->", "\n".join(f'<li><b>{html.escape(s["title"])}</b>：{html.escape(s["alt"])}</li>' for s in slides))
tpl = tpl.replace("<!--__NOSCRIPT__-->", "\n".join(f'<img src="{s["src"]}" alt="{html.escape(s["title"])}" style="width:100%;display:block;margin:0 0 12px">' for s in slides))
open(os.path.join(web, "index.html"), "w", encoding="utf-8").write(tpl)
print("index.html", len(slides), "slides")
