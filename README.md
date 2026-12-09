# Little Rubber Duck
A silent, overhead pool built with native JavaScript modules, transparent object artwork, a muted sea-glass surface over fine quartz plaster, illustrated pool deck and Canvas 2D waves. No runtime dependencies.
## Run locally
From the repository root run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000.
## Deploy
Import the repository into Vercel using the Other framework preset. The included vercel.json selects dist as the output directory. There is no build step. The same directory works on any static host.
## Edit the pool
Edit dist/objects.js to change an object's ID, asset path, longest dimension in CSS pixels, relative mass, normalized starting coordinates or initial angle in degrees. To add an object, put its transparent PNG in dist/art and add an item to the array. Keep its ID unique. The default helper resolves art/<id>.png relative to the page.
## Links and actions
Set an object's url to a destination, or register a function in the actions map in dist/app.js and supply its key as the object's clickAction. A registered action takes precedence over a URL. The six-pixel movement threshold separates tapping from throwing. Actionable objects support native keyboard activation.
## Implementation
dist/physics.js integrates drift, drag, collisions, rotation and rotated boundary checks. dist/water.js simulates a damped 2D wave field with reflecting walls, overlapping waves and displacement from moving objects. dist/app.js handles pointer capture, responsive layout, animation and the native credit dialog. Reduced-motion preferences stop ambient drift, rotation and soften wave contrast. scripts/water.py regenerates the baked water textures with NumPy, SciPy and Pillow.
