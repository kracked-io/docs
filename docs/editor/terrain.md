---
sidebar_position: 4
title: Terrain
---

# Terrain

The terrain is the ground of your game: a height grid you sculpt and paint with up to five textures. A game has at most one terrain. It stays centered and can be scaled wider and longer, but not taller: sculpt it for height.

Add one from the palette (**Terrain**). A new terrain comes with [Grass, Clutter and Physics](#grass-and-clutter) components.

<img className="side" src="/img/editor/terrain.jpg" alt="The terrain's options" width="330" />

1. **Terrain options:**
   - **Inner Segments:** grid detail (up to 1500). More segments give finer shapes and cost more.
   - **Outer Segments:** a lower-detail ring around the playable middle for distant scenery.
   - **Inner Size:** how much of the terrain is the detailed middle.
   - **Splatmap Size:** paint resolution: 512, 1024 or 2048.
   - **Inner Splat Detail:** paint detail in the middle.
2. **Textures:** the five textures you paint with (Texture #1–#5) and how often each repeats (**Tiling**).
3. **Terrain Sculpting:** the brush. See below.
4. **Other Tools:** whole-terrain tools. See below.
5. **Components:** Grass, Clutter and Physics.

To size the terrain, change its **Scale** X and Z. Each segment is then wider, so add segments to keep detail.

## Sculpting and painting

Select the terrain, pick a **Tool**, then hold left **Alt** and click or drag on the ground.

| Tool | Left-click | Right-click |
|---|---|---|
| **PAINT** | Paints the picked texture | — |
| **RAISE/LOWER** | Raises | Lowers |
| **CLAY** | Builds up, leveling off as it goes | Digs |
| **SMOOTH** | Softens bumps and edges | — |
| **FLATTEN** | Flattens to a height | Flattens to the lowest point |
| **HOLES** | Cuts holes (for caves and tunnels) | Fills them |
| **SLOPE** | Evens the ground under the brush into a straight incline | — |
| **SPLINE** | Lays a model end to end (below) | Ends the line |

### Brush options

| Option | Range | What it does |
|---|---|---|
| **Shape** | Sphere or Box | Brush outline |
| **Intensity** | 0.01–5 (0.05) | Strength of each stroke |
| **Radius** | 0.1–150 (10) | Brush size |
| **Texture** | 5 swatches | PAINT only: the terrain texture to paint |
| **Opacity** | 0.01–1 | PAINT only: how strongly to paint |
| **Flatten To** | −100–100 | FLATTEN only: target height. 0 uses the height where the stroke starts. |
| **Continuous** | on/off | Keep applying while the mouse is held, even without moving |

:::warning
Sculpting and painting can't be undone. Save a backup first (**File → Save → As Backup**).
:::

### Spline tool

Lays copies of a model end to end, for walls, fences and curbs that follow the ground. Pick a **Mesh** and an **Offset Y**. Alt-click to set the start; each further click adds a piece. Right-click, **Esc** or **End Spline** stops. For a path you can reshape later, use a [SplineMesh](./paths#splinemeshes) instead.

## Whole-terrain tools

| Tool | What it does |
|---|---|
| **Import Terrain** | Builds terrain from a height map image, five texture masks and an optional CSV of meshes to scatter |
| **Subdivide** | Doubles Inner Segments, up to 1500 |
| **Clear Paint** | Removes all paint |
| **Raise To Stencils** | Raises the ground up to the objects marked **Stencil** in their [actions](./objects#actions) |
| **Mirror** | Copies one half of the terrain onto the other, mirrored, for symmetric layouts |
| **Expand / Shrink** | Adds or removes a band of ground around the edge, keeping what's in the middle |
| **Shift Left / Right / Up / Down** | Slides the terrain 5 cells. Objects move with it. |
| **Lift Up / Push Down** | Raises or lowers all of it by 5. Objects move with it. |
| **Bake AO / Clear AO** | Bakes soft shadows (ambient occlusion) into the ground |

## Grass and clutter

- **Grass** grows on the textures you choose in **Generate on**. Set two colors, wind, width and height.
- **Clutter** scatters a model (rocks, bushes, debris) over chosen textures: Count, Min/Max Scale, Radius, Y Offset, Shadows, Stand Up and Collision Scale. A terrain can have up to 10 Clutter components, one per model.
- A Mesh with **Block Vegetation** keeps grass and clutter from growing through it.

## Tips

- Shape the big landforms with a large radius first, then detail with a small one.
- Paint the main texture with a big brush at full opacity, then blend others at low opacity.
- Use **Snap To Terrain** in an object's [actions](./objects#actions) to sit objects on the ground after sculpting.
- For mountains, valleys and other natural landscapes, an agent can [start from a real elevation grid](../ai#mountains-and-valleys).
