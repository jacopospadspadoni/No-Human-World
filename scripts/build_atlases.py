#!/usr/bin/env python3
"""
MODULO A — Generatore Atlanti Grafici 2D per "No Human World" (v157_Fix1).
Genera in modo deterministico 4 atlanti PNG-8 indicizzati con trasparenza e
atlas-manifest.json in ./assets/art/ usando esclusivamente Pillow e stdlib.
"""
import json
import math
import os
from PIL import Image


def hex_rgba(h, a=255):
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


PAL = {
    "room_base": hex_rgba("#161210"),
    "room_deep": hex_rgba("#0D0A09"),
    "stone_base": hex_rgba("#2D3138"),
    "stone_light": hex_rgba("#4B525E"),
    "stone_shadow": hex_rgba("#191C21"),
    "stone_recess": hex_rgba("#14110F"),
    "card_base": hex_rgba("#8C633E"),
    "card_light": hex_rgba("#B8895C"),
    "card_shadow": hex_rgba("#5C4028"),
    "paper": hex_rgba("#E7D3AE"),
    "brass_base": hex_rgba("#B58932"),
    "brass_light": hex_rgba("#E8C468"),
    "brass_shadow": hex_rgba("#694B18"),
    "parchment": hex_rgba("#F3EAD8"),
    "ink_dark": hex_rgba("#161210"),
    "att": hex_rgba("#FACC15"),
    "sap": hex_rgba("#4ADE80"),
    "echo": hex_rgba("#67E8F9"),
    "ash": hex_rgba("#94A3B8"),
    "war": hex_rgba("#EF4444"),
    "caprice": hex_rgba("#D946EF"),
    "out_earth": hex_rgba("#1F1410"),
    "out_ocean": hex_rgba("#0B2239"),
    "out_slate": hex_rgba("#1E242B"),
    "b0_border": hex_rgba("#22C55E"),
    "b0_soil": hex_rgba("#1B4D2E"),
    "b0_moss": hex_rgba("#286E40"),
    "b0_light": hex_rgba("#4CA358"),
    "b0_wood": hex_rgba("#5C3A22"),
    "b1_border": hex_rgba("#F59E0B"),
    "b1_earth": hex_rgba("#8A5624"),
    "b1_grass": hex_rgba("#C2842B"),
    "b1_light": hex_rgba("#E5B54F"),
    "b2_border": hex_rgba("#38BDF8"),
    "b2_abyss": hex_rgba("#12486B"),
    "b2_water": hex_rgba("#1D75A8"),
    "b2_foam": hex_rgba("#A8E4FF"),
    "b2_sand": hex_rgba("#E7D3AE"),
    "b3_border": hex_rgba("#CBD5E1"),
    "b3_rock": hex_rgba("#6B788A"),
    "b3_shadow": hex_rgba("#3F4956"),
    "b3_snow": hex_rgba("#E2E8F0"),
    "b4_border": hex_rgba("#A3E635"),
    "b4_sod": hex_rgba("#4D6924"),
    "b4_meadow": hex_rgba("#749C2F"),
    "b4_light": hex_rgba("#C4F065"),
    "kaos_coat": hex_rgba("#3B3942"),
    "kaos_stripe": hex_rgba("#232129"),
    "kaos_cream": hex_rgba("#E6DCC8"),
    "kaos_nose": hex_rgba("#D9776C"),
    "kaos_eye": hex_rgba("#FBBF24"),
}


class SpriteGrid:
    def __init__(self, w, h):
        self.w = w
        self.h = h
        self.buf = [[(0, 0, 0, 0) for _ in range(w)] for _ in range(h)]

    def in_bounds(self, x, y):
        return 0 <= x < self.w and 0 <= y < self.h

    def px(self, x, y, col):
        xi, yi = int(round(x)), int(round(y))
        if self.in_bounds(xi, yi):
            self.buf[yi][xi] = col

    def get(self, x, y):
        if self.in_bounds(x, y):
            return self.buf[y][x]
        return (0, 0, 0, 0)

    def rect(self, x, y, w, h, col):
        for py in range(int(y), int(y + h)):
            for p_x in range(int(x), int(x + w)):
                self.px(p_x, py, col)

    def line(self, x0, y0, x1, y1, col):
        x0, y0, x1, y1 = int(round(x0)), int(round(y0)), int(round(x1)), int(round(y1))
        dx = abs(x1 - x0)
        dy = -abs(y1 - y0)
        sx = 1 if x0 < x1 else -1
        sy = 1 if y0 < y1 else -1
        err = dx + dy
        while True:
            self.px(x0, y0, col)
            if x0 == x1 and y0 == y1:
                break
            e2 = 2 * err
            if e2 >= dy:
                err += dy
                x0 += sx
            if e2 <= dx:
                err += dx
                y0 += sy

    def ellipse(self, cx, cy, rx, ry, col):
        if rx <= 0 or ry <= 0:
            self.px(cx, cy, col)
            return
        for py in range(int(math.floor(cy - ry)), int(math.ceil(cy + ry)) + 1):
            for p_x in range(int(math.floor(cx - rx)), int(math.ceil(cx + rx)) + 1):
                nx = (p_x - cx) / rx
                ny = (py - cy) / ry
                if nx * nx + ny * ny <= 1.05:
                    self.px(p_x, py, col)

    def tri(self, p0, p1, p2, col):
        xs = [p0[0], p1[0], p2[0]]
        ys = [p0[1], p1[1], p2[1]]
        minx, maxx = int(math.floor(min(xs))), int(math.ceil(max(xs)))
        miny, maxy = int(math.floor(min(ys))), int(math.ceil(max(ys)))

        def edge(a, b, c):
            return (c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])

        area = edge(p0, p1, p2)
        if area == 0:
            self.line(p0[0], p0[1], p1[0], p1[1], col)
            self.line(p1[0], p1[1], p2[0], p2[1], col)
            return
        for py in range(miny, maxy + 1):
            for p_x in range(minx, maxx + 1):
                p = (p_x + 0.25, py + 0.25)
                w0 = edge(p1, p2, p)
                w1 = edge(p2, p0, p)
                w2 = edge(p0, p1, p)
                if area > 0:
                    if w0 >= 0 and w1 >= 0 and w2 >= 0:
                        self.px(p_x, py, col)
                else:
                    if w0 <= 0 and w1 <= 0 and w2 <= 0:
                        self.px(p_x, py, col)

    def shade_3tone(self, base_col, light_col, shadow_col):
        updates = []
        for y in range(self.h):
            for x in range(self.w):
                if self.buf[y][x] == base_col:
                    nw_empty = (
                        self.get(x - 1, y)[3] == 0
                        or self.get(x, y - 1)[3] == 0
                    )
                    se_empty = (
                        self.get(x + 1, y)[3] == 0
                        or self.get(x, y + 1)[3] == 0
                    )
                    if nw_empty and not se_empty:
                        updates.append((x, y, light_col))
                    elif se_empty and not nw_empty:
                        updates.append((x, y, shadow_col))
        for x, y, c in updates:
            self.buf[y][x] = c

    def outline(self, col, broken=False):
        to_draw = []
        for y in range(self.h):
            for x in range(self.w):
                if self.buf[y][x][3] == 0:
                    has_neighbor = (
                        self.get(x - 1, y)[3] > 0
                        or self.get(x + 1, y)[3] > 0
                        or self.get(x, y - 1)[3] > 0
                        or self.get(x, y + 1)[3] > 0
                    )
                    if has_neighbor:
                        if broken and ((x + y) % 3 == 0):
                            continue
                        to_draw.append((x, y))
        for x, y in to_draw:
            self.buf[y][x] = col

    def blit_onto(self, img, ox, oy):
        px = img.load()
        for y in range(self.h):
            for x in range(self.w):
                c = self.buf[y][x]
                if c[3] > 0:
                    tx, ty = ox + x, oy + y
                    if 0 <= tx < img.width and 0 <= ty < img.height:
                        px[tx, ty] = c


def save_png8(img_rgba, path):
    w, h = img_rgba.size
    src = img_rgba.load()
    colors = []
    color_to_idx = {}

    for y in range(h):
        for x in range(w):
            r, g, b, a = src[x, y]
            if a >= 128:
                rgb = (r, g, b)
                if rgb not in color_to_idx:
                    if len(colors) < 255:
                        idx = len(colors) + 1
                        colors.append(rgb)
                        color_to_idx[rgb] = idx

    if len(colors) < 255 and len(color_to_idx) == len(colors):
        out = Image.new("P", (w, h), 0)
        pal_flat = [0, 0, 0]
        for r, g, b in colors:
            pal_flat.extend([r, g, b])
        pal_flat.extend([0] * (768 - len(pal_flat)))
        out.putpalette(pal_flat)
        dst = out.load()
        for y in range(h):
            for x in range(w):
                r, g, b, a = src[x, y]
                if a >= 128:
                    dst[x, y] = color_to_idx[(r, g, b)]
                else:
                    dst[x, y] = 0
        out.save(path, format="PNG", optimize=True, transparency=0)
    else:
        rgb_img = img_rgba.convert("RGB")
        q = rgb_img.quantize(colors=255, method=Image.MEDIANCUT, dither=Image.NONE)
        q_pal = q.getpalette()[: 255 * 3]
        out = Image.new("P", (w, h), 0)
        pal_flat = [0, 0, 0] + q_pal
        pal_flat.extend([0] * (768 - len(pal_flat)))
        out.putpalette(pal_flat)
        q_px = q.load()
        dst = out.load()
        for y in range(h):
            for x in range(w):
                if src[x, y][3] >= 128:
                    dst[x, y] = q_px[x, y] + 1
                else:
                    dst[x, y] = 0
        out.save(path, format="PNG", optimize=True, transparency=0)


def draw_9slice_frame(base, light, shadow, recess, outline, rivets=False):
    g = SpriteGrid(24, 24)
    g.rect(1, 1, 22, 22, base)
    g.line(1, 1, 22, 1, light)
    g.line(1, 1, 1, 22, light)
    g.line(2, 2, 21, 2, light)
    g.line(2, 2, 2, 21, light)
    g.line(1, 22, 22, 22, shadow)
    g.line(22, 1, 22, 22, shadow)
    g.line(2, 21, 21, 21, shadow)
    g.line(21, 2, 21, 21, shadow)
    g.rect(5, 5, 14, 14, recess)
    g.line(5, 5, 18, 5, outline)
    g.line(5, 5, 5, 18, outline)
    g.line(5, 18, 18, 18, light)
    g.line(18, 5, 18, 18, light)
    g.line(0, 1, 0, 22, outline)
    g.line(23, 1, 23, 22, outline)
    g.line(1, 0, 22, 0, outline)
    g.line(1, 23, 22, 23, outline)
    if rivets:
        for rx, ry in [(3, 3), (20, 3), (3, 20), (20, 20)]:
            g.px(rx, ry, light)
            g.px(rx + 1 if rx < 12 else rx - 1, ry, shadow)
    return g


def build_ui_atlas():
    img = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
    sprites = {}

    f_stone = draw_9slice_frame(
        PAL["stone_base"], PAL["stone_light"], PAL["stone_shadow"],
        PAL["stone_recess"], PAL["out_slate"], rivets=True
    )
    f_stone.blit_onto(img, 0, 0)
    sprites["frame_stone"] = {"x": 0, "y": 0, "w": 24, "h": 24}

    f_card = draw_9slice_frame(
        PAL["card_base"], PAL["card_light"], PAL["card_shadow"],
        PAL["paper"], PAL["out_earth"], rivets=False
    )
    for y in range(2, 22, 3):
        f_card.px(3, y, PAL["card_shadow"])
        f_card.px(20, y, PAL["card_shadow"])
    f_card.blit_onto(img, 24, 0)
    sprites["frame_cardboard"] = {"x": 24, "y": 0, "w": 24, "h": 24}

    f_brass = draw_9slice_frame(
        PAL["brass_base"], PAL["brass_light"], PAL["brass_shadow"],
        PAL["stone_recess"], PAL["out_earth"], rivets=True
    )
    f_brass.blit_onto(img, 48, 0)
    sprites["frame_brass"] = {"x": 48, "y": 0, "w": 24, "h": 24}

    g = SpriteGrid(16, 16)
    g.ellipse(8, 8, 6, 4, PAL["parchment"])
    g.ellipse(8, 8, 3, 3, PAL["att"])
    g.rect(7, 6, 2, 4, PAL["ink_dark"])
    g.px(7, 6, PAL["parchment"])
    g.outline(PAL["out_earth"])
    g.blit_onto(img, 0, 24)
    sprites["res_att"] = {"x": 0, "y": 24, "w": 16, "h": 16}

    g = SpriteGrid(16, 16)
    g.tri((8, 2), (4, 9), (12, 9), PAL["sap"])
    g.ellipse(8, 10, 4, 3.5, PAL["sap"])
    g.shade_3tone(PAL["sap"], PAL["b4_light"], PAL["b0_moss"])
    g.px(6, 8, PAL["parchment"])
    g.outline(PAL["out_earth"])
    g.blit_onto(img, 16, 24)
    sprites["res_sap"] = {"x": 16, "y": 24, "w": 16, "h": 16}

    g = SpriteGrid(16, 16)
    pts = []
    for i in range(42):
        ang = i * 0.35
        r = 1.0 + i * 0.13
        pts.append((8 + r * math.cos(ang), 8 + r * math.sin(ang)))
    for i in range(len(pts) - 1):
        g.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], PAL["echo"])
    g.px(8, 8, PAL["parchment"])
    g.outline(PAL["out_ocean"])
    g.blit_onto(img, 32, 24)
    sprites["res_echo"] = {"x": 32, "y": 24, "w": 16, "h": 16}

    g = SpriteGrid(16, 16)
    g.ellipse(8, 10, 5, 3.5, PAL["ash"])
    g.shade_3tone(PAL["ash"], PAL["b3_snow"], PAL["stone_base"])
    g.tri((6, 9), (8, 3), (10, 9), PAL["war"])
    g.px(8, 6, PAL["att"])
    g.px(5, 4, PAL["ash"])
    g.px(11, 5, PAL["ash"])
    g.outline(PAL["out_slate"])
    g.blit_onto(img, 48, 24)
    sprites["res_ash"] = {"x": 48, "y": 24, "w": 16, "h": 16}

    g = SpriteGrid(16, 16)
    g.line(5, 7, 5, 4, PAL["brass_light"])
    g.line(5, 3, 10, 3, PAL["brass_light"])
    g.line(10, 4, 10, 7, PAL["brass_base"])
    g.rect(4, 7, 8, 6, PAL["brass_base"])
    g.shade_3tone(PAL["brass_base"], PAL["brass_light"], PAL["brass_shadow"])
    g.px(8, 9, PAL["ink_dark"])
    g.px(8, 10, PAL["ink_dark"])
    g.outline(PAL["out_earth"])
    g.blit_onto(img, 64, 24)
    sprites["die_lock"] = {"x": 64, "y": 24, "w": 16, "h": 16}

    g = SpriteGrid(24, 24)
    g.rect(4, 9, 16, 11, PAL["card_base"])
    g.shade_3tone(PAL["card_base"], PAL["card_light"], PAL["card_shadow"])
    g.tri((3, 9), (7, 5), (11, 9), PAL["card_light"])
    g.tri((20, 9), (16, 5), (12, 9), PAL["card_light"])
    g.rect(8, 13, 8, 4, PAL["paper"])
    g.outline(PAL["out_earth"])
    g.blit_onto(img, 0, 40)
    sprites["tab_kaos"] = {"x": 0, "y": 40, "w": 24, "h": 24}

    g = SpriteGrid(24, 24)
    g.ellipse(12, 13, 6, 6, PAL["b0_moss"])
    g.shade_3tone(PAL["b0_moss"], PAL["b0_light"], PAL["b0_soil"])
    g.line(12, 6, 12, 20, PAL["b0_light"])
    g.line(12, 11, 16, 9, PAL["b0_light"])
    g.line(12, 14, 8, 12, PAL["b0_light"])
    g.outline(PAL["out_earth"])
    g.blit_onto(img, 24, 40)
    sprites["tab_bioma"] = {"x": 24, "y": 40, "w": 24, "h": 24}

    g = SpriteGrid(24, 24)
    g.rect(4, 5, 5, 14, PAL["paper"])
    g.rect(9, 6, 6, 14, PAL["card_light"])
    g.rect(15, 5, 5, 14, PAL["paper"])
    g.line(6, 9, 17, 14, PAL["war"])
    g.px(17, 13, PAL["war"])
    g.px(16, 15, PAL["war"])
    g.outline(PAL["out_earth"])
    g.blit_onto(img, 48, 40)
    sprites["tab_mappa"] = {"x": 48, "y": 40, "w": 24, "h": 24}

    g = SpriteGrid(24, 24)
    g.rect(11, 11, 2, 8, PAL["b0_wood"])
    g.ellipse(8, 10, 4, 2.5, PAL["sap"])
    g.ellipse(15, 8, 4, 2.5, PAL["b4_light"])
    g.ellipse(12, 19, 5, 2, PAL["b0_soil"])
    g.outline(PAL["out_earth"])
    g.blit_onto(img, 72, 40)
    sprites["tab_sviluppo"] = {"x": 72, "y": 40, "w": 24, "h": 24}

    g = SpriteGrid(24, 24)
    g.rect(6, 4, 12, 2, PAL["brass_light"])
    g.rect(6, 18, 12, 2, PAL["brass_light"])
    g.tri((7, 6), (16, 6), (12, 12), PAL["echo"])
    g.tri((7, 18), (16, 18), (12, 12), PAL["paper"])
    g.line(12, 12, 12, 16, PAL["paper"])
    g.outline(PAL["out_slate"])
    g.blit_onto(img, 96, 40)
    sprites["tab_opzioni"] = {"x": 96, "y": 40, "w": 24, "h": 24}

    glyph_specs = [
        ("clim_serene", 0, 64),
        ("clim_unrest", 16, 64),
        ("clim_turmoil", 32, 64),
        ("evt_war", 48, 64),
        ("evt_caprice", 64, 64),
        ("pact_fragile", 80, 64),
        ("pact_truce", 96, 64),
        ("pact_support", 112, 64),
        ("glyph_monarch", 128, 64),
        ("glyph_prophet", 144, 64),
        ("glyph_dissident", 160, 64),
        ("glyph_champion", 176, 64),
        ("stage_0", 192, 64),
        ("stage_1", 208, 64),
        ("stage_2", 224, 64),
        ("stage_3", 240, 64),
        ("stage_4", 0, 80),
    ]

    for key, gx, gy in glyph_specs:
        g = SpriteGrid(16, 16)
        if key == "clim_serene":
            g.ellipse(8, 8, 3.5, 3.5, PAL["att"])
            for dx, dy in [(0, -5), (0, 5), (-5, 0), (5, 0), (-4, -4), (4, -4), (-4, 4), (4, 4)]:
                g.px(8 + dx, 8 + dy, PAL["brass_light"])
            g.outline(PAL["out_earth"])
        elif key == "clim_unrest":
            g.line(2, 5, 11, 5, PAL["echo"])
            g.px(12, 4, PAL["echo"])
            g.line(3, 8, 13, 8, PAL["parchment"])
            g.px(13, 7, PAL["parchment"])
            g.line(2, 11, 10, 11, PAL["echo"])
            g.px(11, 12, PAL["echo"])
            g.outline(PAL["out_ocean"])
        elif key == "clim_turmoil":
            g.line(9, 2, 5, 8, PAL["att"])
            g.line(5, 8, 10, 8, PAL["att"])
            g.line(10, 8, 6, 14, PAL["war"])
            g.px(3, 4, PAL["caprice"])
            g.px(13, 11, PAL["caprice"])
            g.outline(PAL["out_earth"])
        elif key == "evt_war":
            g.line(3, 12, 12, 3, PAL["b3_snow"])
            g.line(12, 12, 3, 3, PAL["b3_rock"])
            g.line(3, 10, 5, 12, PAL["brass_base"])
            g.line(12, 10, 10, 12, PAL["brass_base"])
            g.px(8, 8, PAL["war"])
            g.outline(PAL["out_slate"])
        elif key == "evt_caprice":
            g.ellipse(8, 10, 3.5, 2.5, PAL["caprice"])
            for tx, ty in [(4, 6), (7, 4), (10, 4), (12, 6)]:
                g.ellipse(tx, ty, 1, 1.5, PAL["caprice"])
            g.outline(PAL["out_earth"])
        elif key == "pact_fragile":
            g.rect(3, 6, 4, 4, PAL["brass_light"])
            g.rect(9, 6, 4, 4, PAL["brass_light"])
            g.px(7, 5, PAL["war"])
            g.px(8, 10, PAL["war"])
            g.outline(PAL["out_earth"])
        elif key == "pact_truce":
            g.ellipse(8, 8, 5, 5, PAL["sap"])
            g.line(5, 8, 7, 10, PAL["parchment"])
            g.line(7, 10, 11, 6, PAL["parchment"])
            g.outline(PAL["out_earth"])
        elif key == "pact_support":
            g.rect(3, 6, 5, 4, PAL["b2_border"])
            g.rect(8, 6, 5, 4, PAL["brass_light"])
            g.rect(6, 7, 4, 2, PAL["parchment"])
            g.outline(PAL["out_earth"])
        elif key == "glyph_monarch":
            g.rect(3, 9, 10, 4, PAL["brass_base"])
            g.tri((3, 9), (3, 4), (6, 9), PAL["brass_light"])
            g.tri((6, 9), (8, 3), (10, 9), PAL["brass_light"])
            g.tri((10, 9), (13, 4), (13, 9), PAL["brass_light"])
            g.px(8, 10, PAL["war"])
            g.outline(PAL["out_earth"])
        elif key == "glyph_prophet":
            g.line(8, 2, 8, 13, PAL["echo"])
            g.line(2, 8, 13, 8, PAL["echo"])
            g.line(5, 5, 11, 11, PAL["parchment"])
            g.line(11, 5, 5, 11, PAL["parchment"])
            g.px(8, 8, PAL["att"])
            g.outline(PAL["out_ocean"])
        elif key == "glyph_dissident":
            g.line(4, 3, 4, 13, PAL["b3_snow"])
            g.rect(5, 3, 7, 3, PAL["war"])
            g.rect(5, 7, 6, 2, PAL["caprice"])
            g.outline(PAL["out_slate"], broken=True)
        elif key == "glyph_champion":
            g.rect(4, 3, 8, 7, PAL["b2_border"])
            g.tri((4, 10), (11, 10), (8, 13), PAL["b2_border"])
            g.line(8, 4, 8, 11, PAL["parchment"])
            g.line(5, 7, 10, 7, PAL["parchment"])
            g.outline(PAL["out_slate"])
        elif key == "stage_0":
            g.ellipse(8, 9, 3, 4, PAL["parchment"])
            g.shade_3tone(PAL["parchment"], PAL["b3_snow"], PAL["card_light"])
            g.outline(PAL["out_earth"])
        elif key == "stage_1":
            g.rect(7, 8, 2, 5, PAL["sap"])
            g.ellipse(5, 7, 2, 1.5, PAL["b4_light"])
            g.ellipse(10, 7, 2, 1.5, PAL["sap"])
            g.outline(PAL["out_earth"])
        elif key == "stage_2":
            g.ellipse(8, 8, 4.5, 4.5, PAL["b0_border"])
            g.shade_3tone(PAL["b0_border"], PAL["b4_light"], PAL["b0_moss"])
            g.outline(PAL["out_earth"])
        elif key == "stage_3":
            g.ellipse(8, 8, 4.5, 4.5, PAL["brass_base"])
            g.shade_3tone(PAL["brass_base"], PAL["brass_light"], PAL["brass_shadow"])
            g.line(5, 8, 11, 8, PAL["parchment"])
            g.outline(PAL["out_earth"])
        elif key == "stage_4":
            g.ellipse(8, 9, 4, 3.5, PAL["ash"])
            g.shade_3tone(PAL["ash"], PAL["b3_snow"], PAL["stone_shadow"])
            g.px(7, 5, PAL["stone_light"])
            g.px(10, 4, PAL["ash"])
            g.outline(PAL["out_slate"])

        g.blit_onto(img, gx, gy)
        sprites[key] = {"x": gx, "y": gy, "w": 16, "h": 16}

    return img, sprites


def draw_creature(bioma_idx, grade, size):
    g = SpriteGrid(size, size)
    s = size / 16.0

    def p(v):
        return v * s

    out_col = PAL["out_ocean"] if bioma_idx == 2 else (PAL["out_slate"] if bioma_idx == 3 else PAL["out_earth"])

    if bioma_idx == 0:
        coat, light, shadow = PAL["card_base"], PAL["card_light"], PAL["card_shadow"]
        if grade == 1:
            g.ellipse(p(7), p(9), p(4), p(3.5), coat)
            g.line(p(11), p(10), p(13), p(7), light)
            g.line(p(13), p(7), p(11), p(4), light)
            g.ellipse(p(5), p(6), p(1.5), p(1.5), light)
            g.px(p(4), p(8), PAL["ink_dark"])
        elif grade == 2:
            g.ellipse(p(8), p(10), p(4), p(3), coat)
            g.line(p(6), p(7), p(4), p(2), light)
            g.line(p(8), p(7), p(10), p(2), light)
            g.px(p(12), p(10), PAL["parchment"])
            g.px(p(5), p(9), PAL["ink_dark"])
        elif grade == 3:
            g.ellipse(p(9), p(10), p(4), p(2.5), coat)
            g.rect(p(6), p(11), p(1.5), p(3), shadow)
            g.rect(p(11), p(11), p(1.5), p(3), shadow)
            g.rect(p(5), p(5), p(2), p(5), coat)
            g.line(p(5), p(5), p(3), p(2), PAL["paper"])
            g.line(p(7), p(5), p(9), p(2), PAL["paper"])
            g.px(p(4), p(6), PAL["ink_dark"])
        elif grade == 4:
            g.ellipse(p(8), p(9), p(4.5), p(2.5), PAL["stone_light"])
            g.tri((p(3), p(7)), (p(6), p(6)), (p(6), p(9)), PAL["stone_light"])
            g.px(p(5), p(5), PAL["b3_snow"])
            g.line(p(12), p(9), p(14), p(12), PAL["stone_base"])
            g.rect(p(5), p(11), p(1.5), p(3), PAL["stone_shadow"])
            g.rect(p(10), p(11), p(1.5), p(3), PAL["stone_shadow"])
            g.px(p(4), p(7), PAL["att"])
        else:
            g.ellipse(p(8), p(9), p(4), p(4.5), coat)
            g.ellipse(p(8), p(6), p(3.5), p(2.5), PAL["paper"])
            g.px(p(5), p(3), shadow)
            g.px(p(11), p(3), shadow)
            g.px(p(6), p(6), PAL["att"])
            g.px(p(10), p(6), PAL["att"])
            g.px(p(8), p(7), PAL["brass_base"])

    elif bioma_idx == 1:
        coat, light, shadow = PAL["b1_grass"], PAL["b1_light"], PAL["b1_earth"]
        if grade == 1:
            g.ellipse(p(8), p(9), p(2.2), p(4.5), coat)
            g.ellipse(p(8), p(4.5), p(2.2), p(2), light)
            g.px(p(7), p(4), PAL["ink_dark"])
            g.px(p(9), p(4), PAL["ink_dark"])
            g.line(p(10), p(12), p(13), p(13), shadow)
        elif grade == 2:
            g.ellipse(p(8), p(10), p(4), p(2.2), coat)
            g.rect(p(5), p(6), p(2), p(4), light)
            g.line(p(5), p(5), p(4), p(2), shadow)
            g.line(p(7), p(5), p(8), p(2), shadow)
            g.rect(p(5), p(12), p(1), p(2.5), shadow)
            g.rect(p(10), p(12), p(1), p(2.5), shadow)
        elif grade == 3:
            g.ellipse(p(8), p(9), p(4.5), p(2.5), PAL["parchment"])
            g.rect(p(5), p(5), p(2), p(4), PAL["parchment"])
            for sx in [6, 8, 10]:
                g.line(p(sx), p(7), p(sx), p(11), PAL["ink_dark"])
            g.rect(p(5), p(11), p(1.5), p(3), PAL["parchment"])
            g.rect(p(10), p(11), p(1.5), p(3), PAL["parchment"])
        elif grade == 4:
            g.tri((p(4), p(6)), (p(12), p(9)), (p(5), p(11)), coat)
            g.ellipse(p(5), p(6), p(2.2), p(2), shadow)
            g.px(p(7), p(8), shadow)
            g.px(p(9), p(9), shadow)
            g.rect(p(5), p(11), p(1.5), p(3), shadow)
            g.rect(p(11), p(11), p(1.5), p(2.5), shadow)
        else:
            g.ellipse(p(9), p(10), p(4), p(2.5), light)
            g.rect(p(3), p(4), p(5), p(6), shadow)
            g.ellipse(p(5.5), p(6.5), p(1.8), p(1.8), light)
            g.px(p(5), p(6), PAL["ink_dark"])
            g.line(p(13), p(10), p(14), p(7), shadow)

    elif bioma_idx == 2:
        coat, light, shadow = PAL["b2_water"], PAL["b2_foam"], PAL["b2_abyss"]
        if grade == 1:
            g.ellipse(p(8), p(7), p(2), p(3.5), PAL["att"])
            g.line(p(6), p(4), p(3), p(5), PAL["att"])
            g.line(p(8), p(11), p(6), p(13), PAL["brass_base"])
            g.px(p(7), p(4), PAL["ink_dark"])
        elif grade == 2:
            g.ellipse(p(8), p(9), p(4.5), p(3), PAL["b0_moss"])
            g.ellipse(p(3.5), p(9), p(1.5), p(1.2), PAL["b4_meadow"])
            g.rect(p(5), p(12), p(2), p(2), PAL["b4_meadow"])
            g.rect(p(10), p(12), p(2), p(2), PAL["b4_meadow"])
            g.px(p(7), p(8), PAL["b0_light"])
            g.px(p(9), p(8), PAL["b0_light"])
        elif grade == 3:
            g.ellipse(p(8), p(8), p(5), p(2.2), coat)
            g.line(p(2), p(9), p(4), p(8), light)
            g.tri((p(7), p(6)), (p(9), p(3)), (p(10), p(6)), coat)
            g.line(p(12), p(8), p(14), p(6), shadow)
            g.line(p(12), p(8), p(14), p(10), shadow)
        elif grade == 4:
            g.ellipse(p(8), p(9), p(5.5), p(2.2), PAL["b3_rock"])
            g.tri((p(7), p(7)), (p(9), p(2)), (p(10), p(7)), PAL["b3_shadow"])
            g.tri((p(12), p(9)), (p(15), p(5)), (p(14), p(12)), PAL["b3_shadow"])
            g.px(p(5), p(8), PAL["ink_dark"])
        else:
            g.ellipse(p(8), p(9), p(5.5), p(2.8), PAL["stone_recess"])
            g.ellipse(p(8), p(10.5), p(3.5), p(1.2), PAL["parchment"])
            g.px(p(5), p(8), PAL["parchment"])
            g.tri((p(7), p(6)), (p(8), p(2)), (p(10), p(6)), PAL["stone_recess"])

    elif bioma_idx == 3:
        coat, light, shadow = PAL["b3_rock"], PAL["b3_snow"], PAL["b3_shadow"]
        if grade == 1:
            g.ellipse(p(8), p(10), p(3.8), p(3.5), PAL["card_base"])
            g.ellipse(p(8), p(6), p(2.5), p(2), PAL["card_light"])
            g.px(p(7), p(5.5), PAL["ink_dark"])
            g.px(p(9), p(5.5), PAL["ink_dark"])
        elif grade == 2:
            g.ellipse(p(8), p(10), p(4), p(2.5), coat)
            g.rect(p(5), p(6), p(2), p(4), coat)
            g.line(p(6), p(5), p(9), p(2), shadow)
            g.line(p(9), p(2), p(12), p(4), shadow)
            g.rect(p(5), p(12), p(1.5), p(2.5), shadow)
            g.rect(p(10), p(12), p(1.5), p(2.5), shadow)
        elif grade == 3:
            g.tri((p(2), p(5)), (p(8), p(9)), (p(5), p(10)), PAL["card_shadow"])
            g.tri((p(14), p(5)), (p(8), p(9)), (p(11), p(10)), PAL["card_shadow"])
            g.ellipse(p(8), p(9), p(2), p(3.5), PAL["card_base"])
            g.ellipse(p(8), p(5), p(1.8), p(1.5), light)
            g.px(p(7), p(5), PAL["att"])
        elif grade == 4:
            g.ellipse(p(8), p(9.5), p(4), p(2.5), light)
            g.ellipse(p(5), p(6.5), p(2.2), p(2), light)
            g.px(p(4), p(4), shadow)
            g.px(p(6), p(4), shadow)
            g.px(p(12), p(8), shadow)
            g.rect(p(5), p(12), p(1.5), p(2.5), coat)
            g.rect(p(10), p(12), p(1.5), p(2.5), coat)
        else:
            g.ellipse(p(8), p(9), p(5), p(3.8), PAL["b0_wood"])
            g.ellipse(p(5), p(6.5), p(3), p(2.5), PAL["card_shadow"])
            g.rect(p(4), p(11), p(2.5), p(3), PAL["b0_wood"])
            g.rect(p(10), p(11), p(2.5), p(3), PAL["b0_wood"])
            g.px(p(4), p(6), PAL["ink_dark"])

    else:
        if grade == 1:
            g.ellipse(p(8), p(12), p(5.5), p(2), PAL["card_shadow"])
            g.tri((p(4), p(10)), (p(8), p(6)), (p(11), p(10)), PAL["stone_base"])
            g.px(p(4), p(9), PAL["kaos_nose"])
        elif grade == 2:
            g.ellipse(p(8), p(9), p(3.5), p(2.5), PAL["card_light"])
            g.ellipse(p(6), p(6), p(2), p(2), PAL["paper"])
            g.line(p(6), p(4), p(8), p(2), PAL["card_shadow"])
            g.px(p(4), p(6), PAL["att"])
        elif grade == 3:
            g.ellipse(p(7), p(10), p(3.5), p(2.2), PAL["b1_border"])
            g.ellipse(p(12), p(9), p(3), p(2), PAL["b1_border"])
            g.px(p(14), p(9), PAL["parchment"])
            g.ellipse(p(5), p(7), p(2), p(2), PAL["b1_border"])
            g.px(p(4), p(5), PAL["ink_dark"])
            g.px(p(6), p(5), PAL["ink_dark"])
        elif grade == 4:
            g.ellipse(p(8), p(8.5), p(2.5), p(4.5), PAL["stone_light"])
            g.ellipse(p(8), p(4.5), p(2), p(1.8), PAL["stone_base"])
            g.px(p(6), p(4.5), PAL["att"])
            g.line(p(8), p(13), p(9), p(15), PAL["stone_shadow"])
        else:
            g.ellipse(p(9), p(9.5), p(4.5), p(3), PAL["card_shadow"])
            g.ellipse(p(5.5), p(8), p(3.5), p(3.5), PAL["b0_wood"])
            g.line(p(4), p(5), p(3), p(4), PAL["paper"])
            g.rect(p(4), p(11), p(2), p(3), PAL["b0_wood"])
            g.rect(p(11), p(11), p(2), p(3), PAL["card_shadow"])

    g.outline(out_col)
    return g


def build_creatures_atlas():
    img = Image.new("RGBA", (512, 256), (0, 0, 0, 0))
    sprites = {}

    for b in range(5):
        for gr in range(1, 6):
            gx = (gr - 1) * 16
            gy = b * 16
            sp = draw_creature(b, gr, 16)
            sp.blit_onto(img, gx, gy)
            sprites[f"sp16_{b}_{gr}"] = {"x": gx, "y": gy, "w": 16, "h": 16}

    for b in range(5):
        for gr in range(1, 6):
            gx = (gr - 1) * 24
            gy = 80 + b * 24
            sp = draw_creature(b, gr, 24)
            sp.blit_onto(img, gx, gy)
            sprites[f"sp24_{b}_{gr}"] = {"x": gx, "y": gy, "w": 24, "h": 24}

    roles = [
        ("role_monarch", 0),
        ("role_prophet", 16),
        ("role_dissident", 32),
        ("role_champion", 48),
    ]
    for rkey, rx in roles:
        g = SpriteGrid(16, 16)
        if rkey == "role_monarch":
            g.rect(4, 9, 8, 3, PAL["brass_base"])
            g.tri((4, 9), (4, 5), (6, 9), PAL["brass_light"])
            g.tri((6, 9), (8, 4), (10, 9), PAL["brass_light"])
            g.tri((10, 9), (12, 5), (12, 9), PAL["brass_light"])
            g.outline(PAL["out_earth"])
        elif rkey == "role_prophet":
            g.line(8, 2, 8, 13, PAL["echo"])
            g.line(3, 8, 13, 8, PAL["echo"])
            g.px(8, 8, PAL["parchment"])
            g.outline(PAL["out_ocean"])
        elif rkey == "role_dissident":
            g.line(4, 3, 4, 13, PAL["b3_snow"])
            g.rect(5, 3, 7, 3, PAL["war"])
            g.rect(5, 7, 6, 2, PAL["caprice"])
            g.outline(PAL["out_slate"], broken=True)
        elif rkey == "role_champion":
            g.rect(4, 3, 8, 6, PAL["b2_border"])
            g.tri((4, 9), (11, 9), (8, 13), PAL["b2_border"])
            g.line(8, 4, 8, 11, PAL["parchment"])
            g.outline(PAL["out_slate"])
        g.blit_onto(img, rx, 200)
        sprites[rkey] = {"x": rx, "y": 200, "w": 16, "h": 16}

    return img, sprites


def draw_biome_tile(bioma_idx, var_idx):
    g = SpriteGrid(16, 16)
    pal_sets = [
        (PAL["b0_soil"], PAL["b0_moss"], PAL["b0_light"]),
        (PAL["b1_earth"], PAL["b1_grass"], PAL["b1_light"]),
        (PAL["b2_abyss"], PAL["b2_water"], PAL["b2_foam"]),
        (PAL["b3_shadow"], PAL["b3_rock"], PAL["b3_snow"]),
        (PAL["b4_sod"], PAL["b4_meadow"], PAL["b4_light"]),
    ]
    dark, base, light = pal_sets[bioma_idx]
    g.rect(0, 0, 16, 16, base)

    seed = bioma_idx * 31 + var_idx * 17
    for y in range(16):
        for x in range(16):
            h = (x * 7 + y * 13 + seed) % 19
            if h in (0, 1):
                g.px(x, y, dark)
            elif h == 2:
                g.px(x, y, light)
    if bioma_idx == 2:
        for wx in range(2 + var_idx * 2, 14, 5):
            g.line(wx, 4 + var_idx * 3, wx + 2, 4 + var_idx * 3, light)
    return g


def build_world_atlas():
    img = Image.new("RGBA", (512, 256), (0, 0, 0, 0))
    sprites = {}

    for b in range(5):
        gy = b * 16
        for v in range(3):
            gx = v * 16
            t = draw_biome_tile(b, v)
            t.blit_onto(img, gx, gy)
            sprites[f"tile_{b}_{v}"] = {"x": gx, "y": gy, "w": 16, "h": 16}
        if b == 0:
            gw = SpriteGrid(16, 16)
            gw.rect(5, 0, 6, 16, PAL["b0_wood"])
            gw.line(5, 0, 5, 15, PAL["card_light"])
            gw.line(10, 0, 10, 15, PAL["card_shadow"])
            gw.blit_onto(img, 48, 0)
            sprites["div_wood"] = {"x": 48, "y": 0, "w": 16, "h": 16}

            gr = SpriteGrid(16, 16)
            for y in range(1, 15, 3):
                gr.line(6, y, 10, y + 1, PAL["war"])
                gr.line(10, y, 6, y + 1, PAL["war"])
            gr.blit_onto(img, 64, 0)
            sprites["div_war"] = {"x": 64, "y": 0, "w": 16, "h": 16}

            gt = SpriteGrid(16, 16)
            gt.rect(4, 1, 8, 14, PAL["paper"])
            gt.line(4, 1, 4, 14, PAL["parchment"])
            gt.line(11, 1, 11, 14, PAL["card_light"])
            gt.blit_onto(img, 80, 0)
            sprites["div_tape"] = {"x": 80, "y": 0, "w": 16, "h": 16}

    cap_funcs = ["cap_0", "cap_1", "cap_2", "cap_3", "cap_4"]
    for idx, ckey in enumerate(cap_funcs):
        cx = idx * 32
        g = SpriteGrid(32, 32)
        if idx == 0:
            g.rect(8, 12, 16, 15, PAL["b0_wood"])
            g.ellipse(16, 12, 8, 3, PAL["card_light"])
            g.ellipse(16, 22, 3, 4, PAL["ink_dark"])
            g.ellipse(11, 10, 5, 3, PAL["b0_moss"])
            g.ellipse(21, 10, 5, 3, PAL["b0_light"])
            g.outline(PAL["out_earth"])
        elif idx == 1:
            g.rect(14, 14, 4, 13, PAL["b1_earth"])
            g.ellipse(16, 10, 12, 4, PAL["b1_grass"])
            g.shade_3tone(PAL["b1_grass"], PAL["b1_light"], PAL["b1_earth"])
            g.outline(PAL["out_earth"])
        elif idx == 2:
            g.ellipse(16, 17, 10, 9, PAL["b2_foam"])
            g.ellipse(16, 19, 5, 6, (0, 0, 0, 0))
            g.rect(11, 19, 10, 8, (0, 0, 0, 0))
            g.ellipse(16, 10, 3, 2, PAL["b2_water"])
            g.outline(PAL["out_ocean"])
        elif idx == 3:
            g.tri((4, 27), (12, 6), (16, 27), PAL["b3_rock"])
            g.tri((16, 27), (21, 8), (28, 27), PAL["b3_shadow"])
            g.tri((9, 12), (12, 6), (14, 12), PAL["b3_snow"])
            g.tri((19, 14), (21, 8), (23, 14), PAL["b3_snow"])
            g.outline(PAL["out_slate"])
        else:
            g.rect(6, 14, 4, 13, PAL["b3_rock"])
            g.rect(22, 14, 4, 13, PAL["b3_rock"])
            g.rect(5, 10, 22, 4, PAL["b3_snow"])
            g.ellipse(16, 24, 6, 3, PAL["b4_meadow"])
            g.outline(PAL["out_earth"])
        g.blit_onto(img, cx, 80)
        sprites[ckey] = {"x": cx, "y": 80, "w": 32, "h": 32}

    era_cols = [PAL["b0_border"], PAL["b1_border"], PAL["b2_border"], PAL["b3_border"], PAL["b4_border"]]
    for eidx in range(5):
        ex = 160 + eidx * 32
        g = SpriteGrid(32, 32)
        g.ellipse(16, 16, 12, 12, PAL["brass_base"])
        g.shade_3tone(PAL["brass_base"], PAL["brass_light"], PAL["brass_shadow"])
        g.ellipse(16, 16, 8, 8, era_cols[eidx])
        for bar in range(eidx + 1):
            bx = 16 - (eidx * 2) + bar * 4
            g.rect(bx - 1, 12, 2, 8, PAL["ink_dark"])
        g.outline(PAL["out_earth"])
        g.blit_onto(img, ex, 80)
        sprites[f"era_{eidx}"] = {"x": ex, "y": 80, "w": 32, "h": 32}

    tools = [
        ("tool_laser", 0),
        ("tool_blanket", 24),
        ("tool_tape", 48),
        ("tool_spray", 72),
    ]
    for tkey, tx in tools:
        g = SpriteGrid(24, 24)
        if tkey == "tool_laser":
            g.line(4, 19, 15, 8, PAL["b3_rock"])
            g.line(5, 20, 16, 9, PAL["b3_snow"])
            g.px(16, 8, PAL["war"])
            g.px(19, 5, PAL["war"])
            g.px(20, 4, PAL["att"])
            g.outline(PAL["out_slate"])
        elif tkey == "tool_blanket":
            g.rect(4, 7, 16, 11, PAL["b2_water"])
            g.rect(4, 7, 8, 5, PAL["war"])
            g.rect(12, 12, 8, 6, PAL["brass_light"])
            g.shade_3tone(PAL["b2_water"], PAL["b2_foam"], PAL["b2_abyss"])
            g.outline(PAL["out_earth"])
        elif tkey == "tool_tape":
            g.ellipse(12, 12, 8, 8, PAL["paper"])
            g.ellipse(12, 12, 4, 4, (0, 0, 0, 0))
            g.rect(12, 16, 8, 3, PAL["parchment"])
            g.outline(PAL["out_earth"])
        elif tkey == "tool_spray":
            g.rect(8, 10, 8, 10, PAL["b2_border"])
            g.shade_3tone(PAL["b2_border"], PAL["b2_foam"], PAL["b2_water"])
            g.rect(10, 6, 4, 4, PAL["parchment"])
            g.line(6, 7, 14, 7, PAL["parchment"])
            g.px(4, 6, PAL["echo"])
            g.px(3, 8, PAL["echo"])
            g.outline(PAL["out_ocean"])
        g.blit_onto(img, tx, 112)
        sprites[tkey] = {"x": tx, "y": 112, "w": 24, "h": 24}

    return img, sprites


def draw_kaos_frame(mood, frame_idx):
    g = SpriteGrid(64, 48)
    coat = PAL["kaos_coat"]
    stripe = PAL["kaos_stripe"]
    cream = PAL["kaos_cream"]
    nose = PAL["kaos_nose"]
    eye = PAL["kaos_eye"]

    g.rect(4, 38, 56, 8, PAL["card_base"])
    g.line(4, 38, 59, 38, PAL["card_light"])
    g.line(4, 45, 59, 45, PAL["card_shadow"])

    bob = [0, -1, 0, 1][frame_idx]
    tail_dx = [-3, 0, 3, 0][frame_idx]

    if mood == "bored":
        g.ellipse(32, 31 + bob, 14, 8, coat)
        g.ellipse(32, 23 + bob, 9, 7, coat)
        g.ellipse(32, 26 + bob, 5, 3.5, cream)
        g.tri((22, 21 + bob), (17, 18 + bob), (25, 18 + bob), coat)
        g.tri((42, 21 + bob), (47, 18 + bob), (39, 18 + bob), coat)
        g.line(29, 18 + bob, 29, 21 + bob, stripe)
        g.line(32, 17 + bob, 32, 21 + bob, stripe)
        g.line(35, 18 + bob, 35, 21 + bob, stripe)
        g.line(27, 23 + bob, 30, 23 + bob, eye)
        g.line(34, 23 + bob, 37, 23 + bob, eye)
        g.px(32, 25 + bob, nose)
        g.line(46, 33, 52 + tail_dx, 28, coat)
        g.line(52 + tail_dx, 28, 50 + tail_dx, 24, stripe)

    elif mood == "curious":
        g.ellipse(32, 30, 12, 9, coat)
        g.ellipse(32, 34, 6, 4, cream)
        hx = 31 + (1 if frame_idx % 2 else 0)
        g.ellipse(hx, 20, 9, 7, coat)
        g.tri((hx - 7, 16), (hx - 9, 9), (hx - 2, 14), coat)
        g.tri((hx + 7, 16), (hx + 9, 9), (hx + 2, 14), coat)
        g.ellipse(hx, 23, 4.5, 3, cream)
        g.ellipse(hx - 3.5, 20, 1.8, 1.8, eye)
        g.ellipse(hx + 3.5, 20, 1.8, 1.8, eye)
        g.px(hx - 3, 20, PAL["ink_dark"])
        g.px(hx + 3, 20, PAL["ink_dark"])
        g.px(hx, 22, nose)
        g.ellipse(24, 37, 3.5, 2.5, cream)

    elif mood == "lively":
        g.ellipse(32, 29 + bob, 11, 10, coat)
        g.ellipse(32, 31 + bob, 5, 6, cream)
        g.ellipse(32, 17 + bob, 8.5, 7, coat)
        g.tri((25, 13 + bob), (23, 6 + bob), (29, 11 + bob), coat)
        g.tri((39, 13 + bob), (41, 6 + bob), (35, 11 + bob), coat)
        g.ellipse(32, 20 + bob, 4, 2.5, cream)
        g.ellipse(29, 17 + bob, 1.6, 1.6, eye)
        g.ellipse(35, 17 + bob, 1.6, 1.6, eye)
        g.px(32, 19 + bob, nose)
        paw_y = 26 if frame_idx in (1, 2) else 29
        g.line(23, 30, 18, paw_y, coat)
        g.ellipse(17, paw_y, 2.5, 2, cream)
        g.line(43, 32, 50, 24, coat)
        g.line(50, 24, 49 + tail_dx // 2, 16, stripe)

    elif mood == "content":
        g.ellipse(32, 31, 15, 8, coat)
        g.ellipse(32, 22 + bob, 9, 7, coat)
        g.tri((24, 18 + bob), (23, 12 + bob), (28, 16 + bob), coat)
        g.tri((40, 18 + bob), (41, 12 + bob), (36, 16 + bob), coat)
        g.ellipse(32, 25 + bob, 4.5, 2.8, cream)
        g.line(27, 22 + bob, 28, 21 + bob, eye)
        g.line(28, 21 + bob, 29, 22 + bob, eye)
        g.line(35, 22 + bob, 36, 21 + bob, eye)
        g.line(36, 21 + bob, 37, 22 + bob, eye)
        g.px(32, 24 + bob, nose)
        g.line(20, 36, 44, 36, stripe)

    else:
        g.ellipse(32, 32, 14, 7, coat)
        g.ellipse(30, 30 + (1 if frame_idx >= 2 else 0), 8.5, 6, coat)
        g.tri((23, 27), (21, 23), (26, 25), coat)
        g.tri((37, 27), (39, 23), (34, 25), coat)
        g.ellipse(30, 33, 4, 2, cream)
        g.line(26, 30, 28, 30, PAL["ink_dark"])
        g.line(32, 30, 34, 30, PAL["ink_dark"])
        g.px(30, 32, nose)
        g.rect(37, 36, 4, 6, cream)

    g.outline(PAL["out_slate"])
    return g


def build_kaos_atlas():
    img = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
    sprites = {}

    moods = ["bored", "curious", "lively", "content", "sleeping"]
    for mood in moods:
        gy = {"bored": 0, "curious": 48, "lively": 96, "content": 144, "sleeping": 192}[mood]
        frames = []
        for f in range(4):
            gx = f * 64
            sp = draw_kaos_frame(mood, f)
            sp.blit_onto(img, gx, gy)
            frames.append({"x": gx, "y": gy, "w": 64, "h": 48})
        sprites[mood] = {
            "x": 0,
            "y": gy,
            "w": 64,
            "h": 48,
            "frames": frames,
        }

    paw_frames = []
    for f in range(4):
        gx = f * 16
        gy = 240
        g = SpriteGrid(16, 16)
        col = PAL["kaos_cream"] if f < 2 else PAL["caprice"]
        scale = 0.7 + f * 0.12
        g.ellipse(8, 10, 3.5 * scale, 2.5 * scale, col)
        for tx, ty in [(4, 6), (7, 4), (10, 4), (12, 6)]:
            g.ellipse(tx, ty, 1.1 * scale, 1.4 * scale, col)
        if f >= 2:
            g.line(2, 2, 5, 5, PAL["parchment"])
            g.line(13, 2, 10, 5, PAL["parchment"])
        g.outline(PAL["out_slate"])
        g.blit_onto(img, gx, gy)
        frame_obj = {"x": gx, "y": gy, "w": 16, "h": 16}
        sprites[f"paw_{f}"] = frame_obj
        paw_frames.append(frame_obj)

    sprites["paw_swipe"] = {
        "x": 0,
        "y": 240,
        "w": 16,
        "h": 16,
        "frames": paw_frames,
    }

    return img, sprites


def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.dirname(script_dir)
    if os.path.basename(script_dir) != "scripts":
        project_root = os.getcwd()

    out_dir = os.path.join(project_root, "assets", "art")
    os.makedirs(out_dir, exist_ok=True)

    builders = [
        ("atlas-ui", 256, 256, build_ui_atlas),
        ("atlas-creatures", 512, 256, build_creatures_atlas),
        ("atlas-world", 512, 256, build_world_atlas),
        ("atlas-kaos", 256, 256, build_kaos_atlas),
    ]

    manifest = {}
    total_bytes = 0

    for name, w, h, fn in builders:
        img_rgba, sprites = fn()
        png_path = os.path.join(out_dir, f"{name}.png")
        save_png8(img_rgba, png_path)
        size_b = os.path.getsize(png_path)
        total_bytes += size_b
        manifest[name] = {
            "file": f"./assets/art/{name}.png",
            "width": w,
            "height": h,
            "sprites": sprites,
        }

    manifest_path = os.path.join(out_dir, "atlas-manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print(f"Generati 4 atlanti PNG-8 + manifest in {out_dir}")
    print(f"Peso totale PNG-8: {total_bytes / 1024:.2f} KB (limite < 450 KB)")


if __name__ == "__main__":
    main()
