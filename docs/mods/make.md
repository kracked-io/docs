---
sidebar_position: 2
title: Make a mod
---

# Make a mod

A mod is a zip of the game's own files, changed. Start from the default mod, change what you want, zip it and upload it.

## 1. Download the default mod

Open the editor, then **File → My Files → Mods**.

![My Files, Mods tab](/img/editor/my-files-mods.jpg)

1. **Upload:** upload your finished mod.
2. **Default:** downloads `mod.zip`, the game's own files laid out the way a mod expects. Start from this.
3. **Guide:** the short version of this page, inside the editor.

## 2. Change the files you want

Edit or replace files in the default mod. **Keep each file's name and folder**: that's how the game knows what it replaces. Then delete every file you didn't change, so your mod stays small.

| Path | File | Replaces |
|---|---|---|
| `models/` | `.glb` | 3D models |
| `animations/` | `.glb` | Animation clips |
| `textures/` | `.webp` | Model, material and terrain textures |
| `images/` | `.webp` | Interface images and icons |
| `sounds/` | `.mp3` | Weapon sounds, voices and ambience |
| `fonts/` | `.woff2` | Fonts, used from `style.css` |
| `maps/<id>/` | `.webp` | One game's `terrain`, `minimap` and `minimap_colored` images. An agent finds a game's id with `list_assets` (`type: "map"`). |
| `style.css` | | Interface styles |
| `settings.json` | | Recommended game settings |

### Models

- Export as `.glb`, with textures embedded in the file.
- A model can be Draco or Meshopt compressed, or not.
- Keep it close to the original's size and orientation, and centered like it.
- An animated model should keep the original skeleton's bone names: animations find bones by name.

### Animations

The file must contain at least one clip. The game uses the first animation clip in the file, under the original's name. Keep the bone names of the original rig.

### Textures and images

`.webp` only. Keep the original's size where you can: a bigger texture loads slower and uses more memory.

### Sounds

`.mp3` only. Keep the folder the sound came from: `sounds/<folder>/<name>.mp3`.

### Replacing creators' uploads {/* #replacing-map-makers-uploads */}

To replace a file a creator uploaded, name yours after the file's hash, the SHA-256 of the uploaded file: `textures/<hash>.webp`, `models/<hash>.glb` or `sounds/uploads/<hash>.mp3`.

### `style.css`

Restyle the interface with CSS. Every `url()` must point to a file inside your zip, written from its root:

```css
@font-face {
    font-family: ModFont;
    src: url("fonts/custom.woff2") format("woff2");
}
body { font-family: ModFont, sans-serif; }
#crosshairH { background-image: url("images/crosshair.webp"); }
```

Links to other sites, `@import`, `image-set()` and `src()` aren't allowed. No backslashes anywhere, including `\` escapes in `content`. A `url()` must match a file in the zip exactly: no `./`, no `data:` and no query strings.

### `settings.json`

Recommended settings, applied once when a player first loads this version of your mod. Players can change them afterwards.

```json
{
  "Saturation": 1.2,
  "Bloom": 1,
  "FieldOfView": 90,
  "CrosshairColor": "#67bee1"
}
```

Values are numbers, except `CrosshairColor`, a string. On/off settings use `1` and `0`. A choice takes its position in the game's list, from 0: `Shadows` is 0 Off, 1 Throttled, 2 Dynamic. Sliders use the range shown in the game's settings. Allowed names:

| Group | Settings |
|---|---|
| Graphics | `ToneMapping` `ToneExposure` `Saturation` `Resolution` `LODMultiplier` `ParticleQuality` `Shadows` `ShadowResolution` `ShadowType` `GrassQuality` `ShaderQuality` `Decals` |
| Effects | `LightFlare` `Bloom` `Particles` `EnvClutter` `EnvironmentAnimations` `OceanReflections` `Clouds` `Normals` `WeaponBlur` `Blood` `DeathRagdolls` `ScreenShake` `CameraBobbing` |
| Audio | `MasterVolume` `IngameVolume` `MenuVolume` `AmbientVolume` `DialogueVolume` `MusicVolume` |
| Controls | `FieldOfView` `MouseSensitivityX` `MouseSensitivityY` `MouseADSSensitivityX` `MouseADSSensitivityY` |
| Interface | `UIScale` `ShowUI` `DamageNumbers` `KillFeedScale` `ScoreFeedScale` `CrosshairOpacity` `CrosshairScale` `CrosshairColor` `MinimapUpdateRate` `MinimapTheme` `MinimapGrid` |

## 3. Zip it

Zip the **contents** of your mod folder, so `models/`, `textures/` and the rest sit at the root of the zip, not inside another folder.

```bash
cd my-mod
zip -r ../mod.zip . -x '.*' -x '*/.*'
```

On a Mac, don't use Finder's **Compress**: it adds a `__MACOSX` folder and hidden files the server rejects.

On Windows, select the folders and files inside your mod folder, right-click, and choose **Compress to ZIP file**.

| Rule | Limit |
|---|---|
| Zip size | 25 MB |
| Unzipped size | 100 MB |
| Files | 2,000 entries, folders included |
| Root | Only the folders above, `style.css` and `settings.json`. No README or other loose files. |
| Paths | No backslashes, no leading `/`, no `..` |
| File types | Each file must really be the type its extension says |

## 4. Upload

In **My Files → Mods**, click **Upload**. Give it a **Name**, a **Category** (Graphics, Audio, Interface, Gameplay, Overhaul or Other) and a `.webp` **Thumbnail**, and choose your zip.

The server checks every file. If one fails, the message names it. Common ones:

| Message | Fix |
|---|---|
| File not allowed | Remove loose files from the root, or fix a file's folder or extension |
| Bad path | Rezip without backslashes or a parent folder |
| File does not match its type | Re-export the file in the right format; renaming isn't enough |
| File too large / Mod too large / Mod has too many files | Shrink textures or remove files: see the limits above |
| Setting not allowed: X | `X` isn't in the list above, or has the wrong type |
| Settings must be an object | `settings.json` must be one `{ }` object |
| CSS can't contain backslashes | Remove every `\` from `style.css` |
| CSS can't import | Remove `@import`, `image-set()` and `src()` |
| CSS has a broken url / CSS url not in the mod: X | Fix the `url()` so it names a file in the zip |
| Model loads from outside its file | Export the `.glb` with textures embedded |

Your mod appears in the **MODS** browser for everyone.

## Test your mod

1. Upload it, then pick it from **MODS** in the game.
2. Look at everything you changed, in more than one game.
3. Check the interface still reads well if you changed `style.css`.

## Updating

Click **Replace** on your mod in **My Files → Mods** and choose the new zip. Everyone using your mod gets the new version the next time they load the game. [Test it](#test-your-mod) before replacing it.
