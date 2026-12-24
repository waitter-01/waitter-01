"""Optional. Refresh the outline cache after changing the lettering. Requires fontTools and Fontsource .woff files."""
import json, string, sys, re, shutil
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]) / "@fontsource"
licenses = root / "tools" / "licenses"
licenses.mkdir(parents=True, exist_ok=True)
src = "".join(path.read_text(encoding="utf-8") for path in sorted((root / 'scripts').glob('*.mjs')))
han = set(re.findall(r"[\u3000-\u9fff，。·！、：—]", src)) | set("飞控系统开发嵌入式硬件行仿真无人机地面软件与测试导航设计板起爬升巡进近着陆公开贡献最近周次模拟高度剖记录活动我的方向从电路到场，。制造一块在做也写传感器驱动集成调试惯性解算回验证数据航迹程中把代码带上天空")
latin = set(string.ascii_letters + string.digits + " #*-+/.,:()%&@'_|·°")
families = [
    ("title", "space-grotesk", "latin", 700, latin),
    ("info", "ibm-plex-mono", "latin", 500, latin),
    ("bold", "noto-sans-sc", "chinese-simplified", 700, han),
    ("body", "noto-sans-sc", "chinese-simplified", 500, han),
]
cache = {}
for kind, family, subset, weight, chars in families:
    folder = source / family
    shutil.copyfile(folder / 'LICENSE', licenses / (family + '.txt'))
    font = TTFont(folder / 'files' / f'{family}-{subset}-{weight}-normal.woff')
    outlines = font.getGlyphSet()
    cmap = font.getBestCmap()
    entry = cache[kind] = dict(units=font['head'].unitsPerEm, glyphs={})
    for ch in sorted(chars):
        if ord(ch) not in cmap: continue
        glyph = outlines[cmap[ord(ch)]]
        pen = SVGPathPen(outlines)
        glyph.draw(pen)
        entry['glyphs'][ch] = (glyph.width, pen.getCommands())
(root/'data'/'lettering.json').write_text(json.dumps(cache, ensure_ascii=False, separators=(',',':')),encoding='utf-8')
