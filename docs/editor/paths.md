---
sidebar_position: 7
title: Paths
---

# Paths

**Road**, **Rope**, **Zone** and **SplineMesh** objects follow a line of points you place. They share one point editor.

![A road and its point editor](/img/editor/road.jpg)

1. **Points:** the handles along the path. Click one to select it, then drag it with the gizmo.
2. **The type's options:** for a Road, its Texture, Width and Snap Distance (Road ID above them is a label).
3. **Add Direction:** whether new points go after or before the selected one.
4. **Rebuild** redraws the path. **Snap To Terrain** lays it on the ground. **Copy Points** and **Paste Points** copy the points, in world coordinates, between objects.

## Editing points

Select the object, then hold left **Alt**:

| Input | Action |
|---|---|
| Alt + left-click | Add a point |
| Alt + right-click | Remove the selected point |
| Click a point | Select it, then drag it with the gizmo |
| **Delete** or **Backspace** | Remove the selected point |

A Road or SplineMesh needs at least 2 points. Point edits can't be undone.

## Roads

A strip of road texture along the points. Options: **Texture**, **Width** (0.1–20, default 15) and **Snap Distance**. **Snap To Terrain** moves only the points within Snap Distance of the ground.

## Ropes

A cable that hangs between points: power lines, bridges, clotheslines. Options: **Radius**, **Sag**, **Hang Length**, **Dangle When Broken** and **Color**. A rope point clicked onto an object sticks to it; **Unlink Selected Point** frees it.

## Zones

A capture zone for objective modes. The points draw its outline on the ground. A new Zone is a single point: hold left **Alt** and click at least 3 points around the area, or no one can enter it. Options:

- **Zone ID:** A–J
- **Height** (default 15) and **Flag Height**
- **Optional**
- **Hardpoint Only:** leave this off. No current mode uses these Zones.
- **Points**

Zone points can only be moved, not rotated or scaled. Deleting a Zone asks first, and Zones can't be grouped. See [Zones](./game-setup#zones) for what each mode needs.

## SplineMeshes

Repeats a model along the points: fences, walls, pipes, rails. Options: **Model**, **Track ID**, **Closed Loop**, **Forward Axis** (Auto, X or Z), **Segment Length** and **Render Distance**.

### Trains

A **Train** runs on a SplineMesh track:

- Give the track a **Track ID**, and give every train car the same Track ID. Use exactly one track per ID.
- Number the cars with **Car ID** from 0, with no gaps.
- **Automatic Driving** drives the train on its own.
