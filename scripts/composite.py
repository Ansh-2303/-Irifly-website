# Places the real crm-dashboard screenshot onto the blank laptop screen of crm-device-mockup.
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance
mock_p, shot_p, out_p = sys.argv[1:4]
mock = Image.open(mock_p).convert("RGB")
shot = Image.open(shot_p).convert("RGB").crop((0, 28, 1899, 895))  # drop the browser bookmarks bar and scrollbar
quad = [(833, 569), (1662, 569), (1667, 1096), (829, 1096)]  # TL TR BR BL of the blank screen
qw = ((quad[1][0]-quad[0][0]) + (quad[2][0]-quad[3][0])) / 2
qh = ((quad[3][1]-quad[0][1]) + (quad[2][1]-quad[1][1])) / 2
ratio = qw / qh
cw = round(shot.height * ratio)
shot = shot.crop((0, 0, min(cw, shot.width), shot.height))
S = 3  # supersample
big = shot.resize((shot.width, shot.height), Image.LANCZOS)
def coeffs(dst, src):
    A = []; B = []
    for (x, y), (u, v) in zip(dst, src):
        A += [[x, y, 1, 0, 0, 0, -u*x, -u*y], [0, 0, 0, x, y, 1, -v*x, -v*y]]
        B += [u, v]
    return np.linalg.solve(np.array(A, float), np.array(B, float)).tolist()
x0 = min(p[0] for p in quad); y0 = min(p[1] for p in quad)
x1 = max(p[0] for p in quad); y1 = max(p[1] for p in quad)
bw, bh = (x1-x0)*S, (y1-y0)*S
dst = [((x-x0)*S, (y-y0)*S) for x, y in quad]
src = [(0, 0), (big.width, 0), (big.width, big.height), (0, big.height)]
warped = big.transform((bw, bh), Image.PERSPECTIVE, coeffs(dst, src), Image.BICUBIC)
mask = Image.new("L", (bw, bh), 0)
ImageDraw.Draw(mask).polygon(dst, fill=255)
warped = warped.resize((x1-x0, y1-y0), Image.LANCZOS)
mask = mask.resize((x1-x0, y1-y0), Image.LANCZOS)
warped = ImageEnhance.Brightness(warped).enhance(0.96)  # sit in the room's light
mock.paste(warped, (x0, y0), mask)
mock.save(out_p)
print("ok", shot.size)
