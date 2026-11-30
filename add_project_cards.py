"""Rebuild slide 3 so the left panel and the right cards form one balanced composition.

Output is a .pptx that imports directly into Google Slides (File > Open).
"""
from copy import deepcopy
from pptx import Presentation

SRC = "/Users/akbota/Desktop/governance2/presentation.pptx"
OUT = "/Users/akbota/Desktop/governance2/Новая презентация_с_проектами.pptx"
ICON_DIR = "/Users/akbota/Desktop/governance2/icons"

NS = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
}
R_EMBED = "{%s}embed" % NS["r"]
EMU = 914400


def inch(v):
    return int(round(v * EMU))


prs = Presentation(SRC)
slide = prs.slides[2]

# Existing white card "ИИ-ассессмент": rounded rect, icon, title, description.
rect_tpl = slide.shapes[18]._element
pic_tpl = slide.shapes[19]._element
title_tpl = slide.shapes[20]._element
desc_tpl = slide.shapes[21]._element

def icon_rid(name):
    """Register a generated icon image on the slide and return its relationship id."""
    _, rid = slide.part.get_or_add_image_part(f"{ICON_DIR}/{name}.png")
    return rid

max_id = max(int(el.get("id")) for el in slide.shapes._spTree.iter()
             if el.tag.endswith("}cNvPr") and el.get("id"))


def next_id():
    global max_id
    max_id += 1
    return max_id


def set_geom(el, x, y, w, h):
    xfrm = el.find(".//a:xfrm", NS)
    off, ext = xfrm.find("a:off", NS), xfrm.find("a:ext", NS)
    off.set("x", str(inch(x)))
    off.set("y", str(inch(y)))
    ext.set("cx", str(inch(w)))
    ext.set("cy", str(inch(h)))


def set_text(el, text, size_pt=None):
    ts = el.findall(".//a:t", NS)
    ts[0].text = text
    for extra in ts[1:]:
        extra.text = ""
    if size_pt is not None:
        for rpr in el.findall(".//a:rPr", NS):
            rpr.set("sz", str(int(size_pt * 100)))


CARD_W, CARD_H = 2.60, 0.74
COLS = [4.12, 6.95]
ROWS = [1.73, 2.57, 3.41, 4.25]


def place(rect, pic, ttl, dsc, x, y, icon_name, title=None, desc=None, title_size=10):
    set_geom(rect, x, y, CARD_W, CARD_H)
    set_geom(pic, x + 0.13, y + 0.09, 0.28, 0.28)
    set_geom(ttl, x + 0.52, y + 0.07, 1.98, 0.28)
    set_geom(dsc, x + 0.13, y + 0.40, 2.34, 0.30)
    if title is not None:
        set_text(ttl, title, title_size)
    if desc is not None:
        set_text(dsc, desc)
    blip = pic.find(".//a:blip", NS)
    blip.set(R_EMBED, icon_rid(icon_name))


def add_card(x, y, title, desc, icon_name):
    parts = []
    for tpl in (rect_tpl, pic_tpl, title_tpl, desc_tpl):
        el = deepcopy(tpl)
        for cnv in el.iter():
            if cnv.tag.endswith("}cNvPr"):
                cnv.set("id", str(next_id()))
                cnv.set("name", "Project card")
                break
        parts.append(el)
    rect, pic, ttl, dsc = parts
    place(rect, pic, ttl, dsc, x, y, icon_name, title, desc,
          9 if len(title) > 25 else 10)
    for el in parts:
        slide.shapes._spTree.append(el)


# The two original cards keep their text, move into the balanced grid.
original = [
    ((18, 19, 20, 21), COLS[0], ROWS[0], "assessment"),
    ((22, 23, 24, 25), COLS[1], ROWS[0], "certification"),
]
for idxs, x, y, icon in original:
    rect, pic, ttl, dsc = [slide.shapes[i]._element for i in idxs]
    place(rect, pic, ttl, dsc, x, y, icon)

# Six project cards: 2nd row, 3rd row, 4th row (2 columns each).
projects = [
    ("Функциональный анализ", "анализ направлений госуслуг и процессов", "analysis"),
    ("ИИ-советник по управлению", "рекомендации для управленческих решений", "advisor"),
    ("Цифровой двойник", "моделирование процессов и сценариев управления", "twin"),
    ("Аналитика государственных услуг", "оценка качества, спроса и доступности услуг", "analytics"),
    ("Антикоррупционный мониторинг", "выявление рисков и аномалий в госпроцессах", "shield"),
    ("Отбор на госслужбу с ИИ", "оценка кандидатов и автоматизация отбора", "selection"),
]
for (title, desc, icon), (row, col) in zip(
    projects, [(1, 0), (1, 1), (2, 0), (2, 1), (3, 0), (3, 1)]
):
    add_card(COLS[col], ROWS[row], title, desc, icon)

prs.save(OUT)
print("saved:", OUT)

check = Presentation(OUT)
print("shapes on slide 3:", len(check.slides[2].shapes))
