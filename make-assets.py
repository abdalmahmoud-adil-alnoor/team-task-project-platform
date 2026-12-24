#!/usr/bin/env python3
"""Generate premium preview images.

Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
CREDIT = "Created by Abdalmahmoud Adil Alnoor Suliman"
CREDIT_AR = "من إعداد وتطوير عبدالمحمود عادل النور سليمان"
W, H = 1200, 750
PURPLE = (108, 92, 231)
TEAL = (0, 184, 148)
BLUE = (9, 132, 227)
ORANGE = (225, 112, 85)
RED = (214, 48, 49)
INK = (23, 32, 58)
MUTED = (104, 115, 143)
WHITE = (255, 255, 255)


def font(size, bold=False, arabic=False):
    if arabic:
        name = "NotoSansArabic-Bold.ttf" if bold else "NotoSansArabic-Regular.ttf"
        return ImageFont.truetype(f"/usr/share/fonts/truetype/noto/{name}", size)
    name = "NotoSans-Bold.ttf" if bold else "NotoSans-Regular.ttf"
    return ImageFont.truetype(f"/usr/share/fonts/truetype/noto/{name}", size)


def gradient():
    img = Image.new("RGB", (W, H))
    px = img.load()
    for y in range(H):
        for x in range(0, W, 4):
            r = int(238 + (x / W) * -30 + (y / H) * -12)
            g = int(241 + (x / W) * -18)
            b = int(251 - (y / H) * 18)
            for dx in range(4):
                if x + dx < W:
                    px[x + dx, y] = (r, g, b)
    draw = ImageDraw.Draw(img, "RGBA")
    draw.ellipse((-220, -260, 520, 360), fill=(108, 92, 231, 70))
    draw.ellipse((820, -220, 1420, 330), fill=(0, 184, 148, 60))
    draw.ellipse((900, 520, 1420, 980), fill=(9, 132, 227, 45))
    return img


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def text(draw, xy, value, size=20, bold=False, color=INK, arabic=False, anchor=None):
    draw.text(xy, value, font=font(size, bold, arabic), fill=color, anchor=anchor,
              direction="rtl" if arabic else None)


def credit_footer(draw):
    rounded(draw, (36, 682, 1164, 728), 16, (23, 32, 58, 235))
    text(draw, (58, 705), CREDIT, 21, True, WHITE, anchor="lm")
    text(draw, (1142, 705), CREDIT_AR, 21, True, (167, 243, 208), arabic=True, anchor="rm")


def chip(draw, x, y, label, color):
    width = int(draw.textlength(label, font=font(15, True))) + 26
    rounded(draw, (x, y, x + width, y + 30), 15, color)
    text(draw, (x + width / 2, y + 15), label, 15, True, WHITE, anchor="mm")
    return x + width + 10


def preview():
    img = gradient()
    d = ImageDraw.Draw(img, "RGBA")
    text(d, (48, 42), "Team Task and Project", 46, True)
    text(d, (48, 96), "Management Platform", 46, True, PURPLE)
    text(d, (48, 152), "Kanban · Gantt · Calendar · Workload · Analytics", 22, False, MUTED)
    text(d, (1152, 58), "منصة مهام ومشاريع الفريق", 34, True, TEAL, arabic=True, anchor="ra")
    text(d, (1152, 108), "لوحة كانبان وتحليلات إنتاجية بالعربية والإنجليزية", 21, False, MUTED, arabic=True, anchor="ra")
    # App window
    rounded(d, (48, 196, 1152, 662), 26, (255, 255, 255, 242), (210, 218, 240), 2)
    rounded(d, (48, 196, 268, 662), 26, (245, 246, 255, 255))
    d.rectangle((240, 196, 268, 662), fill=(245, 246, 255))
    rounded(d, (72, 222, 122, 272), 15, PURPLE)
    d.line((84,248,94,258), fill=WHITE, width=6); d.line((94,258,112,234), fill=WHITE, width=6)
    text(d, (134, 236), "Team Tasks", 19, True)
    text(d, (136, 260), "Abdalmahmoud Adil", 14, False, MUTED)
    nav = ["Dashboard", "Kanban Board", "Projects", "Timeline", "Calendar", "Workload", "Analytics", "Templates"]
    for i, label in enumerate(nav):
        y = 302 + i * 42
        if i == 1:
            rounded(d, (68, y - 8, 248, y + 28), 12, PURPLE)
            text(d, (88, y + 10), label, 17, True, WHITE, anchor="lm")
        else:
            text(d, (88, y + 10), label, 17, False, MUTED, anchor="lm")
    # KPI strip
    kpis = [("18", "Total tasks", PURPLE), ("22%", "Completed", TEAL),
            ("1", "Overdue", RED), ("40/100", "Productivity", BLUE)]
    for i, (value, label, color) in enumerate(kpis):
        x = 292 + i * 212
        rounded(d, (x, 220, x + 196, 292), 17, WHITE, (226, 231, 245), 1)
        d.rectangle((x, 220, x + 6, 292), fill=color)
        text(d, (x + 22, 242), value, 28, True)
        text(d, (x + 22, 272), label, 15, False, MUTED)
    # Kanban columns
    columns = [
        ("Backlog", (131, 149, 167), [("Test checkout", "Medium", BLUE), ("Beta group", "Low", TEAL)]),
        ("In progress", PURPLE, [("Design homepage", "Urgent", RED), ("Sales dashboard", "Urgent", RED)]),
        ("In review", (225, 161, 0), [("Bilingual copy", "High", ORANGE), ("Privacy wording", "High", ORANGE)]),
        ("Done", TEAL, [("Research rivals", "High", ORANGE), ("Clean dataset", "High", ORANGE)]),
    ]
    for i, (title, color, cards) in enumerate(columns):
        x = 292 + i * 212
        rounded(d, (x, 312, x + 196, 636), 18, (108, 92, 231, 18), (226, 231, 245), 1)
        d.ellipse((x + 16, 330, x + 29, 343), fill=color)
        text(d, (x + 38, 337), title, 17, True, anchor="lm")
        for j, (card_title, priority, pcolor) in enumerate(cards):
            y = 362 + j * 132
            rounded(d, (x + 12, y, x + 184, y + 116), 15, WHITE, (226, 231, 245), 1)
            chip(d, x + 24, y + 14, priority, pcolor)
            words = card_title.split()
            line1 = " ".join(words[:2])
            line2 = " ".join(words[2:])
            text(d, (x + 24, y + 58), line1, 16, True)
            if line2:
                text(d, (x + 24, y + 79), line2, 16, True)
            rounded(d, (x + 24, y + 96, x + 160, y + 104), 4, (226, 231, 245))
            rounded(d, (x + 24, y + 96, x + 24 + (90 if j == 0 else 55), y + 104), 4, color)
    credit_footer(d)
    img.save(ASSETS / "premium-preview.png")


def features():
    img = gradient()
    d = ImageDraw.Draw(img, "RGBA")
    text(d, (48, 44), "Everything a productive team needs", 38, True)
    text(d, (48, 96), "One premium platform, Arabic RTL and English, dark and light", 22, False, MUTED)
    text(d, (1152, 52), "كل ما يحتاجه فريق منتج", 34, True, TEAL, arabic=True, anchor="ra")
    items = [
        ("Kanban Board", "Drag and drop with touch move buttons", PURPLE, "K"),
        ("Gantt Timeline", "Planned work across every project", BLUE, "G"),
        ("Calendar", "Due dates in a clear month view", TEAL, "C"),
        ("Workload", "Capacity and utilization per person", ORANGE, "W"),
        ("Time Tracking", "Log minutes on every task", (214, 51, 132), "T"),
        ("Analytics", "Velocity, completion and productivity", RED, "A"),
        ("Templates", "Launch, sprint, campaign, onboarding", (0, 162, 168), "TP"),
        ("Roles and Security", "Admin, manager, member with hashed passwords", (92, 64, 214), "R"),
    ]
    for i, (title, desc, color, icon) in enumerate(items):
        col, row = i % 4, i // 4
        x, y = 48 + col * 278, 150 + row * 176
        rounded(d, (x, y, x + 262, y + 158), 22, (255, 255, 255, 244), (220, 226, 244), 1)
        rounded(d, (x + 20, y + 20, x + 72, y + 72), 16, color)
        text(d, (x + 46, y + 46), icon, 26, True, WHITE, anchor="mm")
        text(d, (x + 20, y + 92), title, 20, True)
        # wrap description manually at about 30 chars
        words, lines, current = desc.split(), [], ""
        for word in words:
            if len(current + " " + word) > 31:
                lines.append(current); current = word
            else:
                current = (current + " " + word).strip()
        if current:
            lines.append(current)
        for j, line in enumerate(lines[:2]):
            text(d, (x + 20, y + 118 + j * 22), line, 15, False, MUTED)
    # Bottom insight strip with mini bars
    rounded(d, (48, 518, 1152, 662), 24, (23, 32, 58, 242))
    text(d, (80, 548), "Productivity analytics at a glance", 25, True, WHITE)
    text(d, (80, 584), "Completion, overdue risk, velocity and logged hours, computed live from your tasks.", 18, False, (199, 210, 254))
    text(d, (80, 618), "Demo data is fictional and clearly labelled.", 17, True, (167, 243, 208))
    values = [42, 68, 55, 86, 74, 96]
    for i, value in enumerate(values):
        x = 850 + i * 44
        h = value
        rounded(d, (x, 632 - h, x + 30, 632), 8, TEAL if i % 2 else PURPLE)
    credit_footer(d)
    img.save(ASSETS / "premium-features.png")


if __name__ == "__main__":
    ASSETS.mkdir(parents=True, exist_ok=True)
    preview()
    features()
    print("Images created by Abdalmahmoud Adil Alnoor Suliman")
    print(ASSETS / "premium-preview.png")
    print(ASSETS / "premium-features.png")
