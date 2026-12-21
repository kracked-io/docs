---
sidebar_position: 1
title: Kracked Studio
---

# Kracked Studio

Kracked Studio is the game editor. It runs in your browser at [kracked.io/editor.html](https://kracked.io/editor.html), or from **Game Editor** on the game's main menu. Sign in (**Account → Login**) to publish games and upload files.

When the editor opens, **My Files** opens too. Pick a game to start from or close it to keep the one that's open. See [Saving and files](./files).

## Layout

![The editor layout](/img/editor/layout.jpg)

1. **Menus:** File, Edit, Add, Tools and Account. See [Menus](./menus).
2. **Test** plays the game in a new tab ([Testing](./testing)). **Publish** puts it in the game for everyone ([Publishing](./publishing)).
3. **Settings:** snapping, camera speed, placement and backups. See [Controls and settings](./controls#settings).
4. **Toolbar:** gizmo mode, duplicate and snapping. See [Toolbar](./controls#toolbar).
5. **Shading:** solid, normals or wireframe. It changes only how the editor draws the scene.
6. **Stats:** objects, physics bodies, triangles and vertices in the game. A count turns red when it goes over its [limit](./publishing#limits).
7. **Sidebar** with four tabs:
   - **Game:** mode preset, [GameObjects](./gameobjects), lighting, weather and play area. See [Game setup](./game-setup).
   - **Object:** the options and components of the selected object. Selecting an object switches to this tab. See [Objects](./objects).
   - **Scene:** a searchable list of every object in the game.
   - **History:** review edits to the current scene.
8. **Palette:** every object type and blueprint, ready to drag into the scene. The arrow above its right edge hides and shows it.

### The Scene tab

<img src="/img/editor/scene-tab.jpg" alt="The Scene tab" width="400" />

Type part of an object's name, model or component and press **Search**. An empty search lists every object. The button at the start of each row frames the object and selects it; clicking the name only turns the camera toward it. The list clears each time you open the tab, so press **Search** again.

### Dropping files on the viewport

| File | What happens |
|---|---|
| `.json` | Loads it as the game. You can undo this. |
| `.webp` | Asks whether to import it as the terrain's paint (splat) texture. |
| `.glb` | Blocks the model out with one textured Cube per mesh, grouped under a new Grouper. Use this to trace a model in editable pieces. To place the model itself, [upload it](./assets) and use a Mesh. |

Every menu item is listed in [Menus](./menus).
