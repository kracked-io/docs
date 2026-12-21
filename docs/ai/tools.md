---
sidebar_position: 5
title: Tool reference
---

# Tool reference

Every tool the editor offers. Inputs ending in `*` are required. `[x, y, z]` positions are in meters; rotations are in degrees. The editor's own descriptions (in `window.editorTools.tools`) have the full input schema.

## Read the game {/* #read-the-map */}

| Tool | What it does |
|---|---|
| `get_map()` | Summary: settings, components, object counts by type, bounds, limits and undo depth. Start here. |
| `list_types()` | Every object type, every component (and which types it works on) and every blueprint |
| `describe_types(names*)` | The options of object types or components: `prop` (the key to use), `label`, type, default, range, values. `"Map"` describes the game settings. |
| `find_objects(type, component, parent, near, radius, offset, limit)` | Find objects by type, component, parent Grouper, or distance from a point. Paged: 100 by default, 500 at most. |
| `get_objects(ids*)` | Full detail of objects: transform, parent, children, options that differ from the default, components |
| `sample_surface(points*, terrain)` | Height of the topmost surface under each `[x, z]` and the object hit. `terrain: true` looks at the terrain only. |
| `view_map(id, position, target, top, width, helpers, shading, navmesh)` | Picture of the viewport. Can first frame an object (`id`), look from `position` at `target`, or look straight down (`top`, north up). The camera stays where it moved. |
| `validate_map()` | Runs the checks a game must pass to be published and reports the first problem |
| `render_minimap()` | The colored and grey minimap images that publishing creates |

## Build

| Tool | What it does |
|---|---|
| `add_objects(objects*)` | Add many objects in one undo step. Each has a `type` and optional `position`, `rotation`, `scale`, `options`, `components` and `parent` (a Grouper id, or the index of a Grouper earlier in the same call). Returns the new ids in order. |
| `update_objects(objects*)` | Change transforms, options and components. Only what you give changes; a component set to `null` is removed. Id `"map"` changes the game settings. |
| `remove_objects(ids*)` | Remove objects. Removing a Grouper removes what's in it. |
| `duplicate_objects(ids*, offset)` | Copy objects, Groupers with their contents. `offset` moves the copies. |
| `set_parent(ids*, parent)` | Move objects into a Grouper, or out with `null`. World position is kept. |
| `reorder_component(id*, component*, index*)` | Move a component in an object's list. Components run in list order. |
| `snap_to_terrain(ids*, align)` | Drop objects onto the terrain, tilted to the slope unless `align` is false |
| `snap_points(ids*)` | Lay the points of Roads, Ropes, Zones and SplineMeshes onto the terrain |
| `attach_rope(id*, attachments*)` | Attach a Rope's points to objects, or free them |

### Option values

- Options are keyed by `prop`, such as `snapDistance`, not the label shown in the editor.
- A select option takes its label or its number.
- Colors are `"#rrggbb"`; vectors are arrays.
- `null` puts an option back to its default.
- Point lists are `[[x, y, z], ...]` relative to the object.
- Uploaded models, textures and sounds are referred to by the `value` that `list_assets` returns.
- A Trigger's `actionData` takes the chosen action's options, such as `{ "target": "All Players" }`. `describe_types` lists them per action. Put `actionId` before `actionData` in the same call.
- Components are keyed by name, so the tools reach only the first of a kind on an object, such as the first Trigger.

### Place an armed entity

Call `describe_types` for `Map`, `Entity`, `Inventory` and `AI` to check the choices in this game. The map's `playerDefinition` selects the player config. An Entity uses `definition` for its own config. The available names come from [GameObjects](../editor/gameobjects).

For example, pass this to `add_objects` to place a melee enemy. Replace the position with one on your terrain and choose a team hostile to the players.

```json
{
  "objects": [
    {
      "type": "Entity",
      "position": [0, 2, 0],
      "options": { "definition": "Zombie", "team": "RU", "rspwnTim": 5 },
      "components": { "Inventory": { "sltw0": "Hands" }, "AI": {} }
    }
  ]
}
```

Read the returned IDs with `get_objects` to check the applied settings. Bake a navmesh and check the AI in a hosted match. For automatic waves, use the [Zombies preset](../editor/game-setup#zombies) instead of placing each attacker.

## Blueprints

| Tool | What it does |
|---|---|
| `add_blueprint(name*, position, scale)` | Place a blueprint with its center at `position` |
| `scatter_blueprint(name*, count*, x, z, radius, on, scale, rotation, tilt, embed)` | Scatter up to 1000 copies over the terrain, or within `radius` of `x`, `z`, with random scale, rotation, tilt and sinking |
| `save_blueprint(id*, name*)` | Save an object or Grouper as a blueprint. The same name replaces the old one. Blueprints are kept in this browser, not in the game file. |
| `delete_blueprint(name*)` | Delete a saved blueprint |

## Terrain

For realistic landscapes, [prepare a real elevation grid](/ai#mountains-and-valleys) before calling `set_terrain_heights`. Pass at least two rows of equal length with at least two numeric samples per row. Use `set` for absolute heights and `add` for offsets.

| Tool | What it does |
|---|---|
| `get_terrain(resolution)` | Extents, height range, the 5 paint textures, and a grid of heights (rows along +Z, columns along +X) |
| `set_terrain_heights(heights*, mode)` | Shape the whole terrain from a coarse grid of heights, smoothly filled in. `mode: "add"` raises or lowers instead. |
| `sculpt_terrain(strokes*)` | Brush strokes: `raise`, `flatten`, `smooth`, `clay` and `slope`. Strokes fade to the edge unless `hard`. |
| `paint_terrain(strokes*)` | Paint texture slots 1-5 in discs, or squares with `box`. New terrain is all slot 3. |
| `cut_terrain_holes(holes*)` | Cut holes for caves and tunnels, or fill them |
| `terrain_tool(action*, stencils)` | Whole-terrain actions: `subdivide`, `mirror`, `expand`, `shrink`, `shift_left`/`right`/`up`/`down`, `lift`, `push_down`, `clear_paint`, `raise_to_stencils`, `bake_ao`, `clear_ao` |

Sculpt strokes:

| `op` | Effect of `amount` |
|---|---|
| `raise` | Metres added at the center; negative digs |
| `flatten` | Pulls the ground to `height` |
| `smooth` | 0-1, how much to even it out |
| `clay` | Metres built up toward the local surface; negative carves |
| `slope` | 0-1, how far to blend toward an even ramp |

## Files

| Tool | What it does |
|---|---|
| `new_map(template)` | Start an empty game or the `quickstart` template (a floor and a spawn). The open game goes to Backups first. |
| `load_map(data, map, backup, folder)` | Open a game from JSON text (`data`), a published game (`map`), a backup (`backup`) or a local folder (`folder`). Give exactly one. |
| `list_assets(type*, filter, name)` | `type` is `model`, `texture`, `sound`, `animation`, `map`, `backup` or `folder`. For `map`, `filter` is `mine` (default) or `official`, and each game's `map` is its id. |
| `save_map(to, paint)` | Save to Backups (`backup`), back to the local folder it came from (`folder`), as a download (`download`), or return the JSON (`text`) |
| `delete_backup(backup, all)` | Delete one backup, or all of them |
| `history(action*, steps)` | Undo, redo, or clear the undo history |
| `bake_navmesh()` | Bake the navigation mesh bots walk on. Run it once the layout is final. |

## Play-test

| Tool | What it does |
|---|---|
| `test_map(mode)` | Open the game in a test tab, or reload the open one, and report its status once loaded |
| `test_status()` | Whether it loaded, errors, mode, players, objects, and the player's position, team and health |
| `test_spawn()` | Spawn the player and turn on keyboard and mouse input |
| `test_teleport(position, facing)` | Move the player and turn it to face `[yaw, pitch]` in degrees |
| `test_input(keys*, ms, facing)` | Hold keys for `ms` (0–10000, default 500), then report how far the player moved |
| `test_view(width)` | Picture of what the player sees, 256–1920 wide |
| `test_wait(ms*)` | Let the game run for up to 30000 ms, then report its status |
| `test_command(command*)` | Run a test command: `spawn`, or toggle `noclip`, `unlimited` ammo or `tpshot` |

See [Play-test with an agent](./testing) for how these work together.

## Tools that can't be undone

Save a backup with `save_map` before you use these:

- `paint_terrain`, `cut_terrain_holes`, and every `terrain_tool` action. `shift_*`, `lift` and `push_down` also move every object.
- `delete_blueprint` and `delete_backup`. `save_blueprint` replaces a blueprint of the same name.
- `new_map` and `load_map` clear the undo history. The open game goes to Backups first if it has any objects.
- `bake_navmesh` replaces the previous navmesh.
- `save_map` with `text` leaves out the terrain paint unless `paint` is true.

Undoing a height edit made before `subdivide`, `expand` or `shrink` does nothing: the terrain grid has changed size.
