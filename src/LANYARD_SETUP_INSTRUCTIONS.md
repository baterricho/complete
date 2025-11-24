# 3D Lanyard Setup Instructions

## Files You Need to Create/Obtain

### For Each Team Member (3 total):

1. **card.glb files** - 3D model of ID card
   - `edbert-card.glb`
   - `richo-card.glb`
   - `jonard-card.glb`

2. **lanyard.png files** - Texture for lanyard band (can be same for all)
   - `lanyard-texture.png`

## How to Create .glb Files

### Option 1: Online Editor
1. Go to https://modelviewer.dev/editor/
2. Download a sample card.glb from GitHub repos like:
   - https://github.com/../../reactbits-lanyard
3. Upload and edit the texture to show each member's info
4. Export as .glb

### Option 2: Blender (Free 3D Software)
1. Download Blender: https://www.blender.org/
2. Create or import a card model
3. Add texture with member photo and details
4. Export as .glb format

## Card Design Specifications

Each card should include:
- **University**: PALAWAN STATE UNIVERSITY
- **Team**: BOMBAHYAH
- **Photo**: Team member photo
- **Name**: Member name
- **Role**: Member role

## File Structure

Place your files in:
```
/assets/
  /lanyards/
    edbert-card.glb
    richo-card.glb
    jonard-card.glb
    lanyard-texture.png
```

## Integration Steps (When Files Are Ready)

1. Place .glb and .png files in `/assets/lanyards/` folder
2. Update `/components/Hero3D.tsx` with correct file paths
3. Replace current Hero component in `/App.tsx`:

```tsx
// In App.tsx
import { Hero3D } from './components/Hero3D';

// Replace <Hero /> with:
<Hero3D />
```

## Current Status

✅ Component structure created
✅ TypeScript declarations added
✅ Physics and 3D rendering ready
⏳ Waiting for .glb model files
⏳ Waiting for lanyard texture

## Next Steps

1. Create/obtain the 3 .glb files for each member
2. Create lanyard texture PNG
3. Follow integration steps above
4. Test and adjust physics/positioning as needed
