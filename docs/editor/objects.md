---
sidebar_position: 5
title: Objects
---

# Objects

Everything in a game is an object: a cube, a tree model, a car, a spawn marker. Each object has a **type**, which decides its shape and options, and up to 20 **[components](./components)**, which add behavior such as physics, sound or damage.

## Placing objects

The palette at the bottom has two tabs. **Objects** shows every type plus two built-in blueprints, *Spawnpoint* and *Pyramid*. **Blueprints** shows [the blueprints you saved](#blueprints).

| How | Result |
|---|---|
| **Drag** an item onto the viewport | Placed on the surface under the cursor |
| Drag with **Shift** held as you start | Placed at the center of the scene |
| Drag with **Ctrl** held as you start | Placed at the selected object's position |
| **Click** an item, then click in the scene | A preview follows the cursor; every click places a copy. Click the item again to stop. |
| **Right-click** an item while an object is selected | Replaces the selection with a copy of that type. This can't be undone. |

When you click items to place them, you can pick several: **R** switches between them and the **mouse wheel** turns the preview 15° per step. The placement settings ([random rotation, scale and embed depth](./controls#settings)) help scatter natural-looking copies.

## The Object tab

Select an object to see its options.

![The Object tab with a car selected](/img/editor/object-panel.jpg)

1. **Gizmo:** drag the arrows, rings or boxes to move, rotate or scale. Switch mode with **1**–**4** or the [toolbar](./controls#toolbar).
2. **Actions** for the selection (below).
3. **Position**, **Rotation** (degrees) and **Scale**. Type exact values, or use the buttons to copy and paste each row between objects.
4. **Model:** the type's main pick. Here it's the car's model. The arrow button opens [My Files](./files#my-files) to choose from your uploads.
5. **Options** for this type, in groups. See [Object types](#object-types).
6. **Components:** add behavior. See [Components](./components).

### Actions

![The object actions](/img/editor/object-actions.jpg)

1. **Reset Options:** put every option back to its default.
2. **Save as Blueprint:** save the selection for reuse. See [Blueprints](#blueprints).
3. **Group exact:** put every object with the same type, components and scale into one Grouper.
4. **Group similar:** the same, ignoring scale.
5. **Stencil:** mark the object for the terrain's **Raise To Stencils** tool. The mark isn't saved.
6. **Snap To Terrain:** drop the object onto the terrain and tilt it to the slope.
7. **Snap To Terrain Y:** drop it onto the terrain without tilting.
8. **Flip XZ:** swap its X and Z scale.
9. **Copy Options:** copy every option.
10. **Paste Options:** paste them onto another object of the same type.

## Grouping

A **Grouper** holds other objects so you can move, rotate and copy them as one. Big games stay manageable when each building, camp or area is a group.

- Select an object and **Ctrl+click** (left Ctrl) another to put both in a new Grouper.
- Select a Grouper and **Ctrl+click** (left Ctrl) objects to add them; **right Ctrl+click** takes them out.
- On the Grouper: **Group Inside** pulls in every object it overlaps, **Ungroup** frees its children, and **Export GLTF** downloads its children as a `.glb` model.
- Groupers scale evenly on every axis.
- Components on a Grouper have **Apply to group** and **Remove from group** buttons to copy them to, or remove them from, every child.

## Blueprints

A blueprint is a saved object or group you can place again and again, in any game.

- Select it and click **Save as Blueprint** in the actions. Saving with a name you already used replaces the old one.
- Your blueprints appear in the palette's **Blueprints** tab. Drag or click them like any object.
- The trash icon on a blueprint deletes it at once, without asking.
- Blueprints are stored in this browser only. They don't travel with the game file or to another browser, so keep the original in a game you save.

## Object types

### Primitives

Simple shapes. Give them a [Material](./components#material) to texture and color them, and [Physics](./components#physics) so players can stand on them.

| Type | Options |
|---|---|
| **Cube** | Geometry Sides: turn each face on or off |
| **Sphere** | Width Segments |
| **Plane** | Width and Height Segments |
| **Cylinder** | Radial Segments, Open-ended, Radius Top, Radius Bottom |
| **Cone** | Radial Segments, Open-ended |
| **Slope** | A ramp. Corner, and Stairs: Has Steps, Full Staircase, Riser height |
| **Lathe** | Segments |
| **Torus** | Tube Radius, Radial and Tubular Segments |
| **Ring** | Inner and Outer Radius, Theta and Phi Segments |
| **Ladder** | Variation, Climbable, Rail Scale, Rung Width and Gap, Warping. Climbable ladders join the navmesh. |

### Tools

| Type | What it's for |
|---|---|
| **Generic** | An invisible marker that carries components: a [spawn point](./game-setup#spawn-points), a sound, particles. It shows as a magenta box only in the editor. |
| **Grouper** | Holds other objects. See [Grouping](#grouping). |
| **MenuCamera** | A camera the game's main menu can show behind its buttons; it picks one at random. **Copy View** sets it to your current view. |
| **Area** | A red box visible only in the editor. |
| **Zone** | A capture point for objective modes. See [Zones](./game-setup#zones). Edit its outline with the [point editor](./paths). |
| **SphereLight** | A light: Color, Intensity, Glare Strength, Real Light. Scales evenly. |

### Vehicles

Place **Vehicle** and choose a **Config** such as Car, Tank, Turret, Boat, Helicopter, Walker, Train or Airplane. Players can get in and drive them. See [Vehicles](./vehicles) for their seats, options and how to make your own vehicle model in Blender.

### Models, characters and paths

| Type | What it's for |
|---|---|
| **Mesh** | A 3D model: one of the game's or [one you uploaded](./assets). Colorize, Dont Auto Center, Block Vegetation (keeps terrain grass and clutter off it), Force Material. |
| **Sprite** | A flat image that always faces the camera. Can play a flipbook animation (Frame Time, Frames). |
| **Terrain** | The ground. One per game. See [Terrain](./terrain). |
| **Entity** | Pick a **Config**, set Team and Respawn Time, then equip the character. See [Spawn an entity](./entities#spawn-an-entity). |
| **TextCanvas** | A panel of text: font, size, colors, outline and background. |
| **Road** | A road laid along points. See [Paths](./paths#roads). |
| **Rope** | A cable or rope between points. See [Paths](./paths#ropes). |
| **SplineMesh** | A model repeated along points: fences, walls, rails. See [Paths](./paths#splinemeshes). |

Most options show their effect in the viewport as soon as you change them, and **Ctrl+Z** puts them back.
