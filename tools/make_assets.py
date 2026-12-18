#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL, mirroring the UI:
dark premium dashboard, sky #38bdf8 magnets on a green pitch, lime ghosts."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
SKY = (56, 189, 248); LIME = (163, 230, 53); BG = (5, 13, 22)
CARD = (13, 30, 46); TEXT = (232, 246, 255); MUTED = (159, 198, 218)

def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for p in (f"/usr/share/fonts/truetype/dejavu/{name}", name):
        try: return ImageFont.truetype(p, size)
        except OSError: pass
    return ImageFont.load_default()

# Same geometry as src/formacao.ts (lines, width bias, height shift).
CATALOG = {
    "4-3-3": ([4, 3, 3], 1.12, 4, ["GK","LB","LCB","RCB","RB","LCM","CM","RCM","LW","ST","RW"]),
    "3-5-2": ([3, 5, 2], 1.05, 1, ["GK","LCB","CB","RCB","LM","LCM","CM","RCM","RM","LS","RS"]),
    "5-3-2": ([5, 3, 2], 0.92, -4, ["GK","LWB","LCB","CB","RCB","RWB","LCM","CM","RCM","LS","RS"]),
    "4-4-2": ([4, 4, 2], 1.00, 0, ["GK","LB","LCB","RCB","RB","LM","LCM","RCM","RM","LS","RS"]),
}

def positions(name):
    lines, width, height, roles = CATALOG[name]
    pts = [(50, 5)]
    for li, count in enumerate(lines):
        y = [20, 48, 76][li] + height
        span = min(88, (0 if count == 1 else 26 + count * 13) * width)
        for i in range(count):
            x = 50 if count == 1 else 50 - span / 2 + span * i / (count - 1)
            edge = abs(x - 50) / 50
            yy = y - edge * 5 if li == 2 else y + edge * 3 if li == 0 else y - edge * 2
            pts.append((x, yy))
    return list(zip(roles, pts))

def pitch(d, box):
    x0, y0, x1, y1 = box
    for i in range(10):
        c = (10, 46, 34) if i % 2 == 0 else (12, 56, 41)
        d.rectangle([x0, y0 + (y1 - y0) * i / 10, x1, y0 + (y1 - y0) * (i + 1) / 10], fill=c)
    m = 18
    d.rounded_rectangle(box, 18, outline=(232, 246, 255), width=3)
    d.rectangle([x0 + m, y0 + m, x1 - m, y1 - m], outline=(200, 230, 245), width=2)
    d.line([x0 + m, (y0 + y1) / 2, x1 - m, (y0 + y1) / 2], fill=(200, 230, 245), width=2)
    r = (x1 - x0) * 0.17
    d.ellipse([(x0 + x1) / 2 - r, (y0 + y1) / 2 - r, (x0 + x1) / 2 + r, (y0 + y1) / 2 + r],
              outline=(200, 230, 245), width=2)
    for top in (True, False):
        by0 = y0 + m if top else y1 - m - (y1 - y0) * 0.13
        d.rectangle([x0 + (x1 - x0) * 0.28, by0, x0 + (x1 - x0) * 0.72, by0 + (y1 - y0) * 0.13],
                    outline=(200, 230, 245), width=2)

def magnet(d, box, x, y, role, ghost=False, r=21):
    x0, y0, x1, y1 = box
    cx = x0 + 18 + (x / 100) * (x1 - x0 - 36)
    cy = y1 - 18 - (y / 100) * (y1 - y0 - 36)
    if ghost:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(30, 50, 20), outline=LIME, width=2)
        fill = (217, 249, 157)
    else:
        d.ellipse([cx - r, cy - r + 4, cx + r, cy + r + 4], fill=(0, 0, 0))
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(2, 132, 199), outline=TEXT, width=3)
        d.ellipse([cx - r * 0.55, cy - r * 0.75, cx - r * 0.05, cy - r * 0.3], fill=(186, 230, 253))
        fill = (255, 255, 255)
    f = font(11, True)
    tw = d.textlength(role, font=f)
    d.text((cx - tw / 2, cy - 7), role, font=f, fill=fill)

def print_png():
    img = Image.new("RGB", (1280, 800), BG)
    d = ImageDraw.Draw(img)
    d.ellipse([880, -260, 1500, 260], fill=(10, 42, 66))
    d.text((48, 36), "ARA 1701 · TACTICS BOARD", font=font(15, True), fill=SKY)
    d.text((48, 62), "Football Formation Lab", font=font(42, True), fill=TEXT)
    d.text((48, 116), "Pin two shapes on the magnet board and measure the space.", font=font(18), fill=MUTED)
    for i, (label, on) in enumerate([("EN", True), ("PT", False), ("ES", False)]):
        x = 1050 + i * 62
        d.rounded_rectangle([x, 44, x + 54, 82], 19, fill=SKY if on else CARD, outline=SKY)
        d.text((x + 14, 54), label, font=font(15, True), fill=(4, 38, 58) if on else MUTED)
    box = (48, 160, 500, 752)
    pitch(d, box)
    for role, (x, y) in positions("3-5-2"):
        magnet(d, box, x, y, role, ghost=True, r=18)
    for role, (x, y) in positions("4-3-3"):
        magnet(d, box, x, y, role)
    d.rounded_rectangle([540, 160, 1232, 752], 22, fill=CARD, outline=(30, 80, 110), width=2)
    d.text((576, 188), "Metric duel — 4-3-3 vs 3-5-2", font=font(24, True), fill=TEXT)
    for i, (name, score, note, color) in enumerate([
            ("4-3-3", "77.72", "wide front three", SKY), ("3-5-2", "73.42", "midfield overload", LIME)]):
        x = 576 + i * 330
        d.rounded_rectangle([x, 232, x + 300, 330], 16, fill=(20, 44, 66))
        d.text((x + 22, 246), score, font=font(44, True), fill=color)
        d.text((x + 22, 300), f"{name} · {note}", font=font(16), fill=MUTED)
    rows = [("Compactness", 42.68, 49.69), ("Width", 89.11, 89.76), ("Attack", 87.44, 64.77),
            ("Defence", 69.37, 62.88), ("Balance", 100, 100), ("Overall", 77.72, 73.42)]
    y = 372
    for label, a, b in rows:
        d.text((576, y), label, font=font(17), fill=MUTED)
        d.rounded_rectangle([760, y + 2, 1080, y + 16], 7, fill=(30, 52, 72))
        d.rounded_rectangle([760, y + 2, 760 + 320 * b / 100, y + 16], 7, fill=LIME)
        d.rounded_rectangle([760, y + 2, 760 + 320 * a / 100, y + 10], 5, fill=SKY)
        d.text((1096, y), f"{a:g} / {b:g}", font=font(15), fill=TEXT)
        y += 46
    d.text((576, y + 8), "Verdict: edge to 4-3-3 · local only 127.0.0.1:17010", font=font(17, True), fill=SKY)
    img.save(ASSETS / "print.png")

def demo_gif():
    names = ["4-3-3", "3-5-2", "5-3-2", "4-4-2", "4-3-3"]
    frames = []
    steps = 7
    for s in range(len(names) - 1):
        a, b = positions(names[s]), positions(names[s + 1])
        for k in range(steps):
            t = k / steps
            img = Image.new("RGB", (720, 540), BG)
            d = ImageDraw.Draw(img)
            d.text((32, 24), "ARA 1701 · Football Formation Lab", font=font(24, True), fill=TEXT)
            label = names[s] if t < 0.5 else names[s + 1]
            d.text((32, 60), f"magnet board: {label}", font=font(19, True), fill=SKY)
            box = (190, 100, 530, 516)
            pitch(d, box)
            roles = a if t < 0.5 else b
            for i in range(11):
                x = a[i][1][0] + (b[i][1][0] - a[i][1][0]) * t
                y = a[i][1][1] + (b[i][1][1] - a[i][1][1]) * t
                magnet(d, box, x, y, roles[i][0], r=19)
            d.text((32, 470), "spacing · roles ·", font=font(16), fill=MUTED)
            d.text((32, 494), "compactness", font=font(16), fill=MUTED)
            frames.append(img)
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=160, loop=0)

if __name__ == "__main__":
    ASSETS.mkdir(exist_ok=True)
    print_png()
    demo_gif()
    print("wrote assets/print.png and assets/demo.gif")
