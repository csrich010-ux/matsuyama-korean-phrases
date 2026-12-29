# QRコードを作る
#   pip install qrcode pillow
#   python3 tools/make_qr.py https://.../matsuyama-korean-phrases/
#   python3 tools/make_qr.py https://.../matsuyama-korean-phrases/all/ all
import json
import sys
from pathlib import Path

import qrcode
import qrcode.image.svg

if len(sys.argv) < 2:
    sys.exit("ページのURLを付けて実行してください")

base = sys.argv[1].rstrip("/") + "/"
folder = Path(__file__).resolve().parent.parent
if len(sys.argv) > 2:
    folder = folder / sys.argv[2]
out = folder / "qr"
out.mkdir(exist_ok=True)

# トップページ、場面、フレーズの順
items = [("top", base, "トップページ")]
for c in json.loads((folder / "phrases.json").read_text(encoding="utf-8"))["categories"]:
    items.append((c["id"], base + "#" + c["id"], c["title"]))
    for p in c["phrases"]:
        items.append((p["id"], base + "#" + p["id"], p["kana"] + "（" + p["ja"] + "）"))

html = ["<!DOCTYPE html>", '<html lang="ja">', "<head>", '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">', "<title>QRコード一覧</title>",
        "<style>", "body { font-family: Meiryo, sans-serif; font-size: 13px; }",
        "td { border: 1px solid #999; width: 170px; padding: 6px; text-align: center; vertical-align: top; }",
        "</style>", "</head>", "<body>", "<h1>QRコード一覧</h1>", "<table>"]
n = 0
for name, url, label in items:
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=10, border=2)
    qr.add_data(url)
    qr.make(fit=True)
    qr.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(out / (name + ".svg"))
    qr.make_image(fill_color="black", back_color="white").save(out / (name + ".png"))
    if n % 4 == 0:
        html.append("<tr>")
    html.append(f'<td><img src="{name}.svg" width="150" alt=""><br><b>{name}</b><br>{label}</td>')
    n += 1
    if n % 4 == 0 or n == len(items):
        html.append("</tr>")
html += ["</table>", "</body>", "</html>"]
(out / "index.html").write_text("\n".join(html) + "\n", encoding="utf-8")
print(len(items), "個作りました")
