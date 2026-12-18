---
sidebar_position: 12
title: Menus
---

# Menus

Every item in the menu bar at the top of the editor.

## File

<img src="/img/editor/menu-file.jpg" alt="The File menu with Save open" width="480" />

| Item | What it does |
|---|---|
| **My Files** | Opens your games, uploads and blueprints. See [Saving and files](./files#my-files). |
| **New** | Starts a new game from the quickstart template: a floor, a spawn point and the default game settings. Unsaved changes are lost. |
| **Save → To Folder** | Saves back to the local folder the game was opened from. |
| **Save → To File** | Saves the game as a `.json` file. |
| **Save → To Clipboard** | Copies the game's JSON. |
| **Save → As Backup** | Saves a backup in this browser now. |
| **Backups** | Lists your backups to load or delete. |

## Edit

**Undo**, **Redo** and **Clear History**. Some actions can't be undone: see [Undo](./files#undo).

## Add

Every object type, grouped by category. Objects added from this menu appear at the center of the scene (0, 0, 0). To place an object where you want it, drag it from the palette instead. See [Placing objects](./objects#placing-objects).

## Tools

| Item | What it does |
|---|---|
| **Render → Minimap** | Downloads the game's minimaps (`minimap.webp` and `minimap_colored.webp`, 1024 × 1024), framed to the play area. Publishing makes them for you. |
| **Navmesh → Bake** | Works out where characters and vehicles can move. See [Navmesh](./game-setup#navmesh). |
| **Navmesh → Clear** | Removes the baked navmesh. |
| **Navmesh → Show/Hide** | Draws the navmesh: walking in blue, vehicles in orange. |
| **Other → Create Camera** | Adds a menu camera at your current view. See [MenuCamera](./objects#tools). |
| **Other → Assign Points** | Numbers every Zone in order. |
| **Other → Snap Objects To Grid** | Rounds the position and scale of every primitive to your snapping settings. |
| **Grouping → Group All Objects** | Puts every object into Groupers. |
| **Grouping → Group Dupes** | Puts objects with exactly the same type and transform into one Grouper. |
| **Grouping → Ungroup All** | Takes every object out of its Grouper. |
| **Grouping → Remove Empty** | Deletes Groupers with nothing in them. |

## Account

**Login** or **Register** when signed out. **My Files** and **Logout** when signed in.
