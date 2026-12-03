"""将旅行科普超宽封面（4865x484, 10.05:1）纵向扩展为精确 16:3（4864x912）。
扩展带 = 边缘拉伸模糊底（保持列色系）与 cover 模糊环境底（抑制竖向色痕）混合，
原图居中贴入，接缝长羽化融合，完整保留原图全部内容。"""
import os
import numpy as np
from PIL import Image, ImageFilter

SRC = "/tmp/team-travel-cover-original.jpg"
DST = "src/assets/team-travel-cover.jpg"

TARGET_W = 4864
TARGET_H = 912
FEATHER = 140
EDGE = 90

rng = np.random.default_rng(7)

im = Image.open(SRC).convert("RGB")
im = im.resize((TARGET_W, im.height), Image.LANCZOS)
ow, oh = im.size

top = round((TARGET_H - oh) * 0.62)  # 265
bottom = TARGET_H - oh - top         # 163

# 底 A：边缘条带拉伸 + 强模糊
edge_blur = 40
top_a = (
    im.crop((0, 0, TARGET_W, EDGE))
    .resize((TARGET_W, top + FEATHER), Image.LANCZOS)
    .filter(ImageFilter.GaussianBlur(edge_blur))
)
bot_a = (
    im.crop((0, oh - EDGE, TARGET_W, oh))
    .resize((TARGET_W, bottom + FEATHER), Image.LANCZOS)
    .filter(ImageFilter.GaussianBlur(edge_blur))
)

# 底 B：cover 缩放 + 强模糊，提供横向环境色
scale = max(TARGET_W / ow, TARGET_H / oh)
bw, bh = round(ow * scale), round(oh * scale)
base_b = im.resize((bw, bh), Image.LANCZOS)
x0 = (bw - TARGET_W) // 2
base_b = base_b.crop((x0, (bh - TARGET_H) // 2, x0 + TARGET_W, (bh - TARGET_H) // 2 + TARGET_H))
base_b = base_b.filter(ImageFilter.GaussianBlur(60))

MIX_A = 0.55  # 边缘拉伸占比

def blend_band(band_a, region_b):
    a = np.asarray(band_a).astype(np.float32)
    b = np.asarray(region_b).astype(np.float32)
    return Image.fromarray(np.uint8(a * MIX_A + b * (1 - MIX_A)))

top_band = blend_band(top_a, base_b.crop((0, 0, TARGET_W, top + FEATHER)))
bot_band = blend_band(
    bot_a,
    base_b.crop((0, TARGET_H - (bottom + FEATHER), TARGET_W, TARGET_H)),
)

canvas = Image.new("RGB", (TARGET_W, TARGET_H))
canvas.paste(top_band, (0, 0))
canvas.paste(bot_band, (0, TARGET_H - (bottom + FEATHER)))

# 羽化贴入原图
y = np.arange(oh, dtype=np.float32)
a = np.ones(oh, dtype=np.float32)
upper = y < FEATHER
a[upper] = (y[upper] / FEATHER) ** 0.9
lower = y > oh - FEATHER
a[lower] = ((oh - y[lower]) / FEATHER) ** 0.9
alpha = Image.fromarray((a * 255).astype(np.uint8)[:, None].repeat(TARGET_W, axis=1), "L")
canvas.paste(im, (0, top), alpha)

# 扩展带轻微噪声
arr = np.asarray(canvas).astype(np.int16)
band = np.ones(TARGET_H, dtype=bool)
band[top:top + oh] = False
noise = rng.integers(-2, 3, size=(TARGET_H, TARGET_W, 1), dtype=np.int16)
arr[band] = np.clip(arr[band] + noise[band], 0, 255)
out = Image.fromarray(arr.astype(np.uint8), "RGB")

out.save(DST, "JPEG", quality=88, optimize=True, progressive=True)
chk = Image.open(DST)
print("result:", chk.size, "ratio:", round(chk.size[0] / chk.size[1], 4))
print("bytes:", os.path.getsize(DST))
