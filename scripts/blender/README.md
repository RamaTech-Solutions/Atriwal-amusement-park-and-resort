# Blender conceptual park pipeline

Blender is optional. Customer pages never show primitive placeholder geometry.

```bash
blender --background --python scripts/blender/build_park.py
```

Outputs:

- `public/models/atriwal-park.glb`
- `public/media/blender-poster.png`

If the export is missing or not presentation-ready, `/explore` uses cinematic stills and an HTML zone map.
