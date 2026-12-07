"""
BkAnbani ships Georgian glyphs on Latin keys (keyboard layout: a=ა, T=თ ...).
This rebuilds it so real Georgian Unicode text (ა-ჰ, plus Mtavruli Ა-Ჰ) uses
those glyphs, and drops the Latin mappings so English text is never remapped.
Glyph outlines are eroded by THIN_UNITS so the very heavy face reads lighter.

Usage: python scripts/build-georgian-font.py
Needs: pip install fonttools brotli shapely
"""

from pathlib import Path

from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from shapely.geometry import Polygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'public/fonts/BkAnbani-Regular.ttf'
OUT_DIR = ROOT / 'public/fonts'

THIN_UNITS = 32
CURVE_STEPS = 12

LAYOUT = {
    'ა': 'a', 'ბ': 'b', 'გ': 'g', 'დ': 'd', 'ე': 'e', 'ვ': 'v', 'ზ': 'z',
    'თ': 'T', 'ი': 'i', 'კ': 'k', 'ლ': 'l', 'მ': 'm', 'ნ': 'n', 'ო': 'o',
    'პ': 'p', 'ჟ': 'J', 'რ': 'r', 'ს': 's', 'ტ': 't', 'უ': 'u', 'ფ': 'f',
    'ქ': 'q', 'ღ': 'R', 'ყ': 'y', 'შ': 'S', 'ჩ': 'C', 'ც': 'c', 'ძ': 'Z',
    'წ': 'w', 'ჭ': 'W', 'ხ': 'x', 'ჯ': 'j', 'ჰ': 'h',
}

MKHEDRULI_TO_MTAVRULI = 0x1C90 - 0x10D0


def _quad(p0, p1, p2, steps):
    return [
        (
            (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
            (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
        )
        for t in (i / steps for i in range(1, steps + 1))
    ]


def _contours(glyph_set, name):
    pen = DecomposingRecordingPen(glyph_set)
    glyph_set[name].draw(pen)
    contours, current = [], []
    for op, args in pen.value:
        if op == 'moveTo':
            current = [args[0]]
        elif op == 'lineTo':
            current.append(args[0])
        elif op == 'qCurveTo':
            pts = list(args)
            start = current[-1]
            for i, ctrl in enumerate(pts[:-1]):
                nxt = pts[i + 1]
                end = nxt if i == len(pts) - 2 else ((ctrl[0] + nxt[0]) / 2, (ctrl[1] + nxt[1]) / 2)
                current.extend(_quad(start, ctrl, end, CURVE_STEPS))
                start = end
        elif op == 'curveTo':
            raise ValueError('cubic outlines are not expected in this font')
        elif op in ('closePath', 'endPath'):
            if len(current) >= 3:
                contours.append(current)
            current = []
    return contours


def _thin(glyph_set, name):
    rings = [Polygon(c).buffer(0) for c in _contours(glyph_set, name)]
    if not rings:
        return None
    shape = rings[0]
    for ring in rings[1:]:
        shape = shape.symmetric_difference(ring)
    shape = unary_union(shape).buffer(-THIN_UNITS, join_style=1).simplify(1.5)
    polys = getattr(shape, 'geoms', [shape])

    pen = TTGlyphPen(None)
    for poly in polys:
        if poly.is_empty:
            continue
        poly = orient(poly, sign=-1.0)
        for ring in [poly.exterior, *poly.interiors]:
            pts = [(round(x), round(y)) for x, y in list(ring.coords)[:-1]]
            if len(pts) < 3:
                continue
            pen.moveTo(pts[0])
            for pt in pts[1:]:
                pen.lineTo(pt)
            pen.closePath()
    return pen.glyph()


def main() -> None:
    font = TTFont(SRC)
    latin = font.getBestCmap()
    glyph_set = font.getGlyphSet()

    used = {latin[ord(key)] for key in LAYOUT.values()}
    thinned = {name: _thin(glyph_set, name) for name in used}
    for name, glyph in thinned.items():
        if glyph is not None:
            font['glyf'][name] = glyph
    font['glyf'].compile(font)
    for name in thinned:
        g = font['glyf'][name]
        g.recalcBounds(font['glyf'])
        font['hmtx'][name] = (font['hmtx'][name][0], getattr(g, 'xMin', 0))

    mapping = {ord(' '): latin[ord(' ')]}
    for geo, key in LAYOUT.items():
        glyph = latin[ord(key)]
        mapping[ord(geo)] = glyph
        mapping[ord(geo) + MKHEDRULI_TO_MTAVRULI] = glyph

    for table in font['cmap'].tables:
        if table.isUnicode():
            table.cmap = dict(mapping)

    font['OS/2'].usWeightClass = 300
    font['name'].setName('BkAnbani Unicode', 1, 3, 1, 0x409)
    font['name'].setName('BkAnbani Unicode', 4, 3, 1, 0x409)
    font['name'].setName('BkAnbaniUnicode-Regular', 6, 3, 1, 0x409)
    if 'maxp' in font:
        font['maxp'].recalc(font)

    font.save(OUT_DIR / 'BkAnbani-Unicode.ttf')
    font.flavor = 'woff2'
    font.save(OUT_DIR / 'BkAnbani-Unicode.woff2')
    print(f'Mapped {len(mapping)} code points, thinned {len(thinned)} glyphs by {THIN_UNITS} units')


if __name__ == '__main__':
    main()
