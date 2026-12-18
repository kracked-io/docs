---
sidebar_position: 1
title: AI agents
---

# AI agents

Kracked Studio exposes its editing tools to AI agents such as **Claude Code** and **OpenAI Codex**. An agent can build, paint, view and play-test your game. Each edit is one normal undo step.

These are the same operations you do by hand. The agent works in your browser, on the game you have open, and never publishes: publishing stays your call.

## How agents reach the tools

Agents that support [WebMCP](https://github.com/webmachinelearning/webmcp) see the editor's tools directly as MCP tools. Any other agent that can run JavaScript in the page calls them through `window.editorTools`, for example `await window.editorTools.call('get_map')`. Both run the same code.

`window.editorTools.tools` lists every tool with its description and input schema. The descriptions are written for agents: an agent should read a tool's description before its first use.

Set up your agent:

- [Claude Code](./claude-code)
- [OpenAI Codex](./codex)

To have an agent make models for your game too, connect it to [Blender](./blender).

## Rules every tool follows

- **Units:** meters, Y is up, north is −Z, rotations are XYZ in degrees, every transform is in world space.
- **One at a time:** calls run in order, never in parallel. A slow call such as `bake_navmesh` holds the ones after it.
- **Errors come back as results:** a failed call returns `{ "error": "..." }` instead of throwing. The message says how to fix the call.
- **One call, one undo step:** each editing call is a single step you can undo with **Ctrl+Z**. A call that fails partway leaves nothing behind.
- **Values are clamped:** options are kept to their allowed ranges. The result shows the values as applied, so read them back.

Some tools can't be undone. See [Tools that can't be undone](./tools#tools-that-cant-be-undone) and save a backup before using them.

## A good order of work

1. `get_map`: settings, counts and limits.
2. `new_map` with the `quickstart` template, or `load_map` to open an existing game.
3. `list_types` and `describe_types`: learn the object types and components before using them. Never guess an option name.
4. **Terrain:** size it, shape it coarsely with `set_terrain_heights`, refine with `sculpt_terrain`, then `paint_terrain`.
5. **Structures:** big pieces first with `add_blueprint` and `add_objects`, grouped under Groupers. Rest them on the ground with `snap_to_terrain`.
6. **Paths:** Roads, Ropes, Zones and SplineMeshes, then `snap_points`.
7. **Gameplay:** spawn points and the objects each game mode needs.
8. **Detail:** `scatter_blueprint` for rocks, trees and clutter, last.
9. **Finish:** `validate_map` until it passes, `bake_navmesh`, `render_minimap`.
10. **Play-test** with the [test tools](./testing), then `save_map`.

After every step, look at the result with `view_map`. A step isn't done until it looks right.

## Common mistakes

| Mistake | Instead |
|---|---|
| Placing objects one call at a time | Batch them in one `add_objects` call: one undo step, far faster |
| Guessing option names or values | `describe_types` first |
| Objects floating or buried | `snap_to_terrain` or `sample_surface` after placing |
| Scattering before building | Structures first, scatter last |
| Baking the navmesh early | Bake once the layout is final, and again after layout changes |
| Calling it done from the tool results | `view_map`, then play-test |

## A starter prompt

Paste this at the start of a session so your agent knows the ground rules:

```text
You are editing a game in Kracked Studio (the editor at kracked.io/editor.html) through its tools.
Call get_map first. Read each tool's description before you first use it, and use
describe_types instead of guessing option names. Batch edits into as few calls as you can.
After each step, check the result with view_map. Save a backup with save_map before using any
tool that can't be undone. Never publish: leave that to me.
```
