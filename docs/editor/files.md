---
sidebar_position: 3
title: Saving and files
---

# Saving and files

## My Files

**File → My Files** opens your games, uploads and blueprints. Tabs: **Games**, **Mods**, **Models**, **Textures**, **Sounds**, **Animations**, **Blueprints** and **Logic** (see [Weapons and effects](./weapons)).

![My Files, Games tab](/img/editor/my-files.jpg)

**My Games** shows your published games and the storage bar, plus:

1. **New:** start a new game.
2. **From File:** open a game `.json` file.
3. **From Clipboard:** open game JSON you copied.
4. **From Backup:** open one of your backups.
5. **Official:** open one of the official games as a starting point.
6. **Local:** work from a folder on your computer (below).

**Examples**, after Local, holds sample games to learn from, such as one set up for [Search and Destroy](./game-setup#search-and-destroy).

Opening a game replaces the one that's open. The open game is saved to your backups first if it has anything in it.

The asset tabs (Models, Textures, Sounds, Animations) hold the files you upload for your games. See [Uploading assets](./assets).

## Saving

| How | Where it goes | Use it for |
|---|---|---|
| **File → Save → To File** | A `.json` file you download | Keeping and sharing your work |
| **File → Save → To Clipboard** | Your clipboard | Pasting into another browser or a chat |
| **File → Save → As Backup** | This browser | Quick checkpoints |
| **File → Save → To Folder** | The local folder the game came from | Working in a folder, with version control |
| **Publish** | The game | Letting people play it. See [Publishing](./publishing). |

The game file holds everything in the game: objects, terrain, paint, settings and the baked navmesh. It doesn't hold your [blueprints](./objects#blueprints) or the files you uploaded; it points to the uploads.

## Backups

The editor saves a backup in your browser every 30 minutes (change it in [Settings](./controls#settings), or 0 to turn it off), and before opening another game.

**File → Backups** lists them by name and time, each with **Load** and **Delete**, plus **Delete All**. Backups stay until you delete them. They live in this browser only: clearing your browser's site data deletes them, so save important games to a file.

## Local folders

In Chrome and Edge, **My Files → Games → Local** lets you keep games as folders on your computer:

- **Open Folder** picks a folder. **Reconnect** restores access after the browser restarts, and **Change Folder** picks another.
- **New** makes a game folder inside it.
- Each game folder holds `data.json` (the game), `terrain.webp` (the paint), `meta.json`, `image.webp` and the minimaps.
- **File → Save → To Folder** saves back to it, and backups are also written there.

Folders work well with git: you can see what changed and go back to any version.

## Undo

**Edit → Undo** (**Ctrl+Z**) and **Redo** (**Ctrl+Y**). On a Mac, use Control, not Cmd. Quick repeated changes to the same value count as one step.

| Can be undone | Can't be undone |
|---|---|
| Adding and deleting objects | Sculpting and painting terrain |
| Moving, rotating and scaling | Editing points on paths and zones |
| Changing options | The grouping tools |
| Adding and removing components | Snap To Terrain, Flip XZ, Paste Options |
| Opening a game | Snap Objects To Grid, Assign Points |
| | Swapping a type with right-click |

Save a backup before using a tool that can't be undone.
