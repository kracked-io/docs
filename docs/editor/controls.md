---
sidebar_position: 2
title: Controls and settings
---

# Controls and settings

On a Mac, **Alt** is the left Option key and **Ctrl** is Control, not Cmd.

## Camera

| Input | Action |
|---|---|
| Hold **right mouse** and move | Look around |
| **W A S D** or arrow keys | Fly |
| **E** / **Q** | Fly up / down |
| **Shift** | Fly faster |
| **Mouse wheel** | Change fly speed. Set **Scroll Behavior** to *Move Forward* to fly with the wheel instead. |
| **Double-click** an object | Focus the camera on it |

## Selecting and editing

| Input | Action |
|---|---|
| **Click** | Select an object. Click empty space to deselect. |
| **1** **2** **3** **4** | Translate, Rotate, Scale, BoundingBox gizmo |
| **X** | Duplicate the selection |
| **Delete** or **Backspace** | Delete the selection |
| **Esc** | Cancel the drag in progress |
| **Ctrl+Z** / **Ctrl+Y** | Undo / redo |
| Hold left **Alt** | Use the [terrain brush](./terrain#sculpting-and-painting) or [point editor](./paths) |
| **Ctrl+click** (left Ctrl) | With a Grouper selected: add the clicked object to it. With another object selected: put both in a new Grouper |
| **Ctrl+click** (right Ctrl) | With a Grouper selected: take the clicked object out of it |
| **R** | While placing from the palette: switch to the next picked item |

Shortcuts don't work while a text field has focus. Click the viewport first.

## Toolbar

<img className="side" src="/img/editor/toolbar.jpg" alt="The toolbar" width="62" />

1. **Translate:** move along an axis or plane.
2. **Rotate:** turn around an axis.
3. **Scale:** resize along an axis.
4. **BoundingBox:** drag one side of the object's box, leaving the opposite side where it is.
5. **Duplicate:** copy the selection.
6. **World Space:** on, the gizmo follows the world axes; off, it follows the object's own axes.
7. **Grid:** show or hide the grid.
8. **Snapping:** turn snapping on or off. Step sizes are in [Settings](#settings).
9. **Snap To Object Size:** each move steps by the object's own size, so copies line up edge to edge.

## Settings

**Settings**, top right, has a **Settings** tab and a **Keybinds** tab. Click **Settings** again to close it. Each row has a button to reset it.

### Snapping

| Setting | Default | What it does |
|---|---|---|
| Rotation Snapping | 5° | Step for the Rotate gizmo |
| Translation Snapping | 0.025 | Step for the Translate gizmo |
| Scale Snapping | 0.05 | Step for the Scale gizmo |
| BoundingBox Snapping | 0.1 | Step for the BoundingBox gizmo |

### Movement

| Setting | Default | What it does |
|---|---|---|
| Fly Speed Mlt | 1 | Camera speed |
| Fly Sprint Speed Mlt | 1 | Camera speed while holding Shift |
| Scroll Behavior | Change Fly Speed | What the mouse wheel does |
| Fly Speed Change | 0.2 | How much each wheel step changes the speed |

### Object Placement

| Setting | Default | What it does |
|---|---|---|
| Single Action | On | Off: holding the mouse keeps placing copies |
| Random Rotation | Off | Rotate each placed copy: Y Axis, Full Random or Surface Random |
| Random Scale Min / Max | 1 / 1 | Scale each placed copy by a random amount in this range |
| Embed Depth (%) | 0 | Sink placed copies into the surface |

### Other

| Setting | Default | What it does |
|---|---|---|
| Resolution Scale | | Renders the viewport at a lower resolution to run faster |
| Move Camera To Spawn | Off | Start the camera at the first spawn point when a game loads |
| Group Large Objects | Off | Off: the grouping tools skip objects scaled 100 or more in X or Z |
| Backup Frequency (Minutes) | 30 | How often to save a backup. 0 turns it off. |

### Debug

| Setting | Default | What it does |
|---|---|---|
| Show Helpers | On | Show editor-only helpers such as the play area outline |
| Show Colliders | On | Show the collision shapes inside models |
