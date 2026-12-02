"""PPTX後処理：グラフと既定テーマの東アジア文字（日本語）の書体を Noto Sans JP にそろえる。
pptxgenjs はグラフの文字に欧文書体（a:latin）しか書かないため、日本語が別の書体で表示されるのを防ぐ。"""
import re, sys, zipfile, shutil, os

def fix(path):
    tmp = path + ".tmp"
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename.startswith("ppt/charts/chart") and item.filename.endswith(".xml"):
                s = data.decode("utf-8")
                s = re.sub(r'(<a:latin typeface="([^"]+)"[^>]*/>)(?!<a:ea)', lambda m: f'{m.group(1)}<a:ea typeface="{m.group(2)}"/><a:cs typeface="{m.group(2)}"/>', s)
                data = s.encode("utf-8")
            elif item.filename.startswith("ppt/theme/theme") and item.filename.endswith(".xml"):
                s = data.decode("utf-8")
                s = re.sub(r'(<a:majorFont>.*?)<a:ea typeface="[^"]*"/>', r'\1<a:ea typeface="Noto Serif JP SemiBold"/>', s, count=1, flags=re.S)
                s = re.sub(r'(<a:minorFont>.*?)<a:ea typeface="[^"]*"/>', r'\1<a:ea typeface="Noto Sans JP"/>', s, count=1, flags=re.S)
                data = s.encode("utf-8")
            zout.writestr(item, data)
    shutil.move(tmp, path)

for p in sys.argv[1:]:
    fix(p); print("fixed", os.path.basename(p))
