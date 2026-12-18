---
sidebar_position: 1
title: Get started
---

# Get started

Make your own content for [Kracked](https://kracked.io):

- **Games:** build terrain, buildings, vehicles and game modes in Kracked Studio, the editor in your browser. Published games show up in the **Games** browser. [Editor](/editor)
- **Mods:** replace the game's models, textures and sounds with a `.zip`. [Mods](/mods)
- **AI agents:** let Claude Code or Codex build and test games for you. [AI agents](/ai)

## Your first game {/* #your-first-map */}

About ten minutes, start to finish. The [editor overview](./editor) explains every part of the screen.

1. Open the editor at [kracked.io/editor.html](https://kracked.io/editor.html), or **Game Editor** on the game's main menu. Sign in, or create an account, with **Account → Login** or **Register**.

   ![The editor](/img/editor/layout.jpg)

2. In **My Files**, click **New**. You get a floor and one spawn point. Save it straight away with **File → Save → To File**, and again as you go.
3. Drag **Terrain** from the palette into the scene. Select it, and in the **Object** tab under **Terrain Sculpting**, pick **RAISE/LOWER**. Hold left **Alt** while you drag to make hills. See [Terrain](./editor/terrain).
4. Drag objects from the palette. Press **1**, **2** and **3** to move, rotate and scale. Hold the **right mouse button** and use **W A S D** to fly around. See [Controls](./editor/controls).
5. Click empty space, open the **Game** tab and pick the **Modes** your game supports. See [Game modes](./editor/game-setup#game-modes).
6. Add spawns for the other side: drag the *Spawnpoint* blueprint where players should appear. For a team mode, in each **SpawnPoint** component, set **Team** to 0 on one side's spawns and 1 on the other's. See [Spawn points](./editor/game-setup#spawn-points).
7. For bots, bake the navmesh: **Tools → Navmesh → Bake**. See [Navmesh](./editor/game-setup#navmesh).
8. Click **Test** and play it. See [Test your game](./editor/testing).
9. Click **Publish**, name it, and click **Upload**. See [Publishing](./editor/publishing).

## Help improve these docs

Every page has an **Edit this page** link. Fix a mistake or add what's missing in a pull request on GitHub and we'll review it.
