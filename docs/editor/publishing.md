---
sidebar_position: 11
title: Publishing
---

# Publishing

Publishing puts your game in the **Games** browser for every player. Sign in first (**Account → Login**).

## Before you publish

1. Bake the [navmesh](./game-setup#navmesh) (**Tools → Navmesh → Bake**) so bots can move.
2. [Test](./testing) it.
3. Check that each [mode](./game-setup#game-modes) you picked has what it needs.
4. Frame a good view in the viewport: if you don't pick a thumbnail, the editor takes a picture of the current view.
5. Save a copy to a file (**File → Save → To File**).

## The Publish window

Click **Publish** in the top bar.

<img src="/img/editor/publish.jpg" alt="The Publish window" width="600" />

- **Name** (required, up to 100 characters). Names can't contain links.
- **Category:** Action, Adventure, Role-Playing, Parkour, Racing, Horror, Sports, Simulation, Puzzles, Arcade or Other.
- **Thumbnail:** a `.webp` image for the game's card (up to 512 KB and 1024 px). Leave it empty to use the current view.

Click **Upload**. The editor checks the game, makes its minimaps and uploads it with its terrain paint.

## Updating and deleting

Open your published game from **My Files → Games → My Games** and publish again. The window reads **Update Game** and replaces the published version under the same listing. A match already running the old version keeps going, but players who try to join it get an error until it ends.

**Delete** in the same window unpublishes the game. It asks first and can't be undone.

A published game keeps its own copy of every file it uses. Changing or deleting an upload later doesn't change the published game until you publish again.

## After publishing

Your game appears in **Games**. Clicking it joins a running match on it or starts a new one. **Host Game** starts a match with your choice of mode, up to 32 players, **Fill with bots** and **Private game**. Pick a mode your game supports.

Players can vote on your game from the main menu.

## Limits

| What | Limit |
|---|---|
| Objects (Groupers count) | 50,000 |
| Physics bodies (Physics, Destructibles, vehicles, characters) | 3,000 |
| Components per object | 20 |
| Terrains | 1 |
| Game data | 8 MB |
| Terrain paint | 16 MB, 4096 px |
| Thumbnail | 512 KB, 1024 px |
| Uploaded files used by one game | 500 |
| Total download for one game | 100 MB |
| Published games per account | 50 |
| Storage per account | 100 MB |

The stats in the viewport's corner show your counts against the first two limits and turn red when you go over.
