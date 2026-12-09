"""Generate seamless fine quartz plaster seen through shallow water."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
rng = np.random.default_rng(27)
shape = (768, 768)
def field(radius):
    noise = gaussian_filter(rng.normal(size=shape), radius, mode="wrap")
    return noise / noise.std()
tone = 1.4*field(32) + .9*field(7) + 1.2*field(.65)
aggregate = gaussian_filter((rng.random(shape) > .993).astype(float), .7, mode="wrap")*19
rgb = np.array([158, 201, 192]) + (tone + aggregate)[:, :, None]
out = Path(__file__).resolve().parents[1] / "dist/art/plaster.webp"
Image.fromarray(rgb.clip(0, 255).astype("uint8")).save(out, lossless=True)
