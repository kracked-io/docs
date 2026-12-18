---
sidebar_position: 3.5
title: Blender
---

# Blender

An agent can also make models for your game in Blender: props, buildings or a whole [vehicle](../editor/vehicles#your-own-vehicle-model). It connects to Blender through a Blender MCP server, then you upload the result and the agent places it with the editor's tools.

## Connect Blender to your agent

Kracked doesn't ship Blender tools. Use one of these servers and follow its own setup:

| Server | Made by | Setup |
|---|---|---|
| Blender MCP | Blender Lab (official) | [lab.blender.org/mcp-server](https://lab.blender.org/mcp-server/), or the [Blender connector](https://claude.com/connectors/blender) in Claude |
| MCP for Blender | Community | [github.com/ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender): Claude Code, Codex and others |

Both let the agent run Python inside Blender. Keep tool approval on, and save your `.blend` before you let it work.

## From Blender to your game {/* #from-blender-to-your-map */}

1. **Build:** tell the agent what the model is for and the rules it must follow. For a vehicle, point it at [Your own vehicle model](../editor/vehicles#your-own-vehicle-model), which lists every part name the game reads.
2. **Export:** a `.glb` that meets the [model rules](../editor/assets#model-rules): no Draco or Meshopt compression, textures embedded.
3. **Upload:** in **File → My Files → Models**. Agents can't upload, so do this step yourself. See [Uploading assets](../editor/assets).
4. **Place:** the agent calls `list_assets` with type `model` and uses the `value` it returns as the object's **Model**, on a Mesh or a vehicle. See [Option values](./tools#option-values).
5. **Check:** `view_map`, then [play-test](./testing): walk around it, and for a vehicle get in every seat and drive.

## A starter prompt

```text
In Blender, model a small two-seat off-road car for Kracked. Follow
https://docs.kracked.io/editor/vehicles#your-own-vehicle-model for the part names,
axes and collider. Keep it under 20,000 triangles and export a .glb without
compression. Tell me when it's ready to upload. After I upload it, add it to my
game in the Kracked editor as a Car, set Wheel Radius to the wheel size, and
play-test it.
```
