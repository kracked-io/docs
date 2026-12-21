---
sidebar_position: 9
title: Uploading assets
---

# Uploading assets

Upload your own models, textures, sounds and animations, then use them in your games. Unlike a mod, an asset adds something new instead of replacing the game's files.

## Upload

In the editor, open **File → My Files** and the tab for the type: **Models**, **Textures**, **Sounds** or **Animations**. Click **Upload**, then give it a **Name**, an optional **Category** and **Thumbnail**, and choose the file.

<img src="/img/editor/upload.jpg" alt="The upload window for a model" width="600" />

| Type | File | Max size | Categories |
|---|---|---|---|
| Model | `.glb` | 10 MB | Environment, Props, Vehicles, Characters, Weapons, Other |
| Texture | `.webp` | 4 MB, 4096 px | Terrain, Materials, Interface, Other |
| Sound | `.mp3` | 5 MB | Weapons, Environment, Voices, Music, Other |
| Animation | `.glb` | 10 MB | Movement, Actions, Poses, Other |
| Thumbnail | `.webp` | 512 KB | |

Your account holds up to 250 assets and 100 MB in all. The bar at the top of each tab shows how much you've used.

## Model rules

The server checks every model:

- **No compression:** export without Draco or Meshopt.
- **Self-contained:** textures embedded, no links to other files.
- At least one mesh.
- Up to 500,000 triangles (a mesh used twice counts twice), 2,000 nodes, 32 images and 2,000 primitives.

Models are centered on their bounding box when placed, unless you tick **Dont Auto Center** on the Mesh.

An animation `.glb` must contain at least one clip.

## Use them in a game {/* #use-them-in-a-map */}

- **Models:** add a **Mesh** and pick your model with the button next to **Model**. Vehicles take uploaded models too: see [Your own vehicle model](./vehicles#your-own-vehicle-model).
- **Textures:** pick them in a [Material](./components#material) or the terrain's texture slots.
- **Sounds:** pick them in [GlobalAudio or PositionalAudio](./components#sound).
- **Animations** can drive a [character](./entities) or an [item action](./weapons#make-a-fireball). Match the skeleton of the character using the clip.

The pickers list your own uploads. When you publish, the game keeps its own copy of every file it uses.

## Replace and delete

- **Replace** on an asset swaps in a new file, keeping its name. Games that already use it keep the old file until you pick it again and republish.
- **Delete** asks first. Games that already use the file keep their copy.

## Who can see your uploads

Models, textures, sounds and animations are listed only for you. Mods and games are listed for everyone. A file used in a published game is downloaded by everyone who plays it.
