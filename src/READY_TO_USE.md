# Ready to Use 3D Lanyards

## What's Been Set Up

✅ **Lanyard.tsx** - Main 3D lanyard component with physics
✅ **Hero3D.tsx** - Hero section with 3 lanyards (one for each member)
✅ **Lanyard.css** - Styling for lanyard wrapper
✅ **global.d.ts** - TypeScript declarations for .glb and meshline
✅ **Component structure** - Ready to integrate

## When You Have Your Files

### 1. Create the folder structure:
```
/assets/
  /lanyards/
    edbert-card.glb
    richo-card.glb
    jonard-card.glb
    lanyard-texture.png
```

### 2. Update imports in `/components/Hero3D.tsx`:

**Uncomment these lines:**
```tsx
import edbertCard from '../assets/lanyards/edbert-card.glb';
import richoCard from '../assets/lanyards/richo-card.glb';
import jonardCard from '../assets/lanyards/jonard-card.glb';
import lanyardTexture from '../assets/lanyards/lanyard-texture.png';
```

**Comment out these placeholder lines:**
```tsx
// const edbertCard = '/assets/lanyards/edbert-card.glb';
// const richoCard = '/assets/lanyards/richo-card.glb';
// const jonardCard = '/assets/lanyards/jonard-card.glb';
// const lanyardTexture = '/assets/lanyards/lanyard-texture.png';
```

### 3. Switch to 3D Hero in `/App.tsx`:

**Replace:**
```tsx
import { Hero } from './components/Hero';
```

**With:**
```tsx
import { Hero3D } from './components/Hero3D';
```

**And replace:**
```tsx
<Hero />
```

**With:**
```tsx
<Hero3D />
```

### 4. Test and adjust

After integration, you can adjust:
- `position={[0, 0, 20]}` - Camera distance
- `gravity={[0, -40, 0]}` - Physics gravity
- Card scale and positioning in the component

## Current Design

For now, your portfolio uses the beautiful 2D lanyard cards which are working perfectly. When you're ready with the 3D models, just follow the steps above!

## Resources for Creating .glb Files

1. **Online Editor**: https://modelviewer.dev/editor/
2. **Blender** (Free): https://www.blender.org/
3. **Sample .glb files**: Search GitHub for "ID card glb" or "lanyard card 3d model"
4. **Texture creation**: Use Canva, Figma, or Photoshop to create the card design

Each card design should include:
- PALAWAN STATE UNIVERSITY
- Team BOMBAHYAH
- Member photo
- Member name
- Member role
