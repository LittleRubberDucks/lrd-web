"""Bake refracted daylight and glazed pool tile textures. Requires numpy, scipy, Pillow."""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
out = Path(__file__).resolve().parents[1] / 'dist/art'
rng=np.random.default_rng(18)
n=1200
y,x=np.mgrid[:n,:n]
def waves(scale):
    a=gaussian_filter(rng.normal(size=(n,n)),scale,mode='wrap')
    return a/a.std()
u=x+waves(38)*5
v=y+waves(42)*5
tile=75
ix=np.floor(u/tile).astype(int)%16
iy=np.floor(v/tile).astype(int)%16
edge=np.minimum(np.minimum(u%tile,tile-u%tile),np.minimum(v%tile,tile-v%tile))
tone=rng.normal(0,2.5,(16,16))[iy,ix]+waves(35)*1.7+rng.normal(0,1,(n,n))-9*np.exp(-edge**2/2)+4*np.exp(-(edge-2)**2/2)
img=np.array([115,204,218])+tone[:,:,None]*np.array([1,.78,.65])
Image.fromarray(img.clip(0,255).astype('uint8')).save(out/'tiles.webp',quality=90)
# Photon density builds the bright, folded filaments that sunlight casts on a pool floor.
a=waves(25)*750+waves(52)*2200
dy,dx=np.gradient(a)
dx[:,[0,-1]]=(np.roll(a,-1,1)-np.roll(a,1,1))[:,[0,-1]]/2
dy[[0,-1],:]=(np.roll(a,-1,0)-np.roll(a,1,0))[[0,-1],:]/2
ids=((y+dy).round().astype(int)%n)*n+(x+dx).round().astype(int)%n
light=gaussian_filter(np.bincount(ids.ravel(),minlength=n*n).reshape(n,n).astype(float),1.7,mode='wrap')
Image.fromarray((light*48).clip(0,225).astype('uint8')).save(out/'light.webp',quality=91)
