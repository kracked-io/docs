---
sidebar_position: 8.5
title: Weapons and effects
---

# Weapons and effects

An **Item** controls what happens when you fire. A **Projectile** controls what flies through the world. An **Effect** can play particles and sound, cast light or deal area damage. See [how GameObjects connect](./gameobjects#how-they-connect).

## Make a fireball

Build a **Fire Staff** that launches a glowing ball with a fiery impact. Open **Game** and click **Edit** beside each category. Duplicate the entries below and change just the listed fields. Keep the template's other settings.

### 1. Make the impact

In **Effects**, duplicate **Impact Explosion**. Name it **Fireball Impact**.

| Field | Example | Result |
|---|---|---|
| `light.color` | `"#ff681f"` | Orange flash |
| `opts.dmg` | `60` | Base area damage |
| `opts.radius` | `4` | Damage radius in meters |
| `opts.craterRng` | `0` | No crater |

Keep the explosion's animated texture and sounds. To send orange embers up from the impact, replace just the dash after `"particles"` with this array. Keep the comma after the closing bracket.

```json
[
  {
    "texture": "spark_0",
    "hiRes": true,
    "color": "#ff8a32",
    "count": 18,
    "life": [0.25, 0.6],
    "fadeTime": 0.2,
    "velocityX": [-4, 4],
    "velocityY": [2, 9],
    "velocityZ": [-4, 4],
    "scale": [1, 2.5],
    "additive": true
  }
]
```

Save **Fireball Impact**. The positive Y velocity sends the sparks upward. Reduce the X and Z ranges to keep them closer to the hit.

### 2. Make the projectile

In **Projectiles**, duplicate **Rocket**. Name the copy **Fireball**.

<img className="side" src="/img/editor/fireball.jpg" alt="Fireball projectile with effect 100, an unset damage override and Flare 30 repeating every 0.05 seconds" width="360" />

1. Click `opts.effect` and pick **Fireball Impact**. The example shows ID 100. Use the picker to get the right ID in your game.
2. Replace the Rocket's `opts.effDmg` value of 1000 with `-`. Otherwise that number overrides the 60 damage you set on the effect.
3. Set `opts.visualEffect` to **Flare** and `opts.visualRate` to `0.05`. This adds sparks and light every 0.05 seconds while the projectile exists nearby.
4. Try `opts.spd` of `0.12`, `opts.mass` of `0` and `opts.life` of `4000`. The ball travels straight and expires after four seconds. Save it.

The trail, the repeated flare and the impact are independent. Turn off `hasTrail` if you only want sparks. The impact also fires when the projectile expires, so test a shot into open space.

### 3. Make the casting item

In **Items**, duplicate **RPG**. Its two-handed pose and secondary slot come from the template. Name the copy **Fire Staff**.

1. Pick **Fireball** for `projectile`. Clear the item's own `effect` with **None** to remove the RPG's firing effect. The impact stays on the projectile.
2. Pick a staff model for `mesh` or keep the launcher while testing. [Upload](./assets) a casting animation as a `.glb` under **Animations → Actions**. Use the same skeleton as the character.
3. Put the casting pose in the clip. Start in the template's grip, raise the staff, extend the hands at release and return to the grip. Pick the clip for `animations.use` and set `animations.rate` to `600` for a 600 ms action.
4. Set `stats.dmg` to `10` for the direct hit, `stats.rate` to `800` between shots and `stats.ammo` to `5`. Pick a casting sound under `sound`. Replace or clear `animations.reload` if the RPG reload looks wrong. Save the item.

:::note[Holding pose]
The editor exposes the use and reload clips. The standing and running grips are inherited from the template. For a different resting pose, start with an item that already holds its weapon the way you want. Uploading a clip under **Poses** alone won't change the grip.
:::

### 4. Try it

Enable the item and pick it in the secondary slot of a mode with a loadout, or give it to an [Entity through Inventory](./entities#spawn-an-entity) with a rig that matches your casting clip. Fire past a wall, then into it. You should see a moving flare followed by a single explosion. In a hosted match compare a direct hit with a shot at the ground beside the target.

## Common weapon stats

Times are in milliseconds. Use a template from the slot you want the new item to occupy.

| Stat | What it sets |
|---|---|
| `dmg` | Damage per hit |
| `rate` | Time between shots, at least 10 ms |
| `ammo` / `clips` | Rounds per magazine / spare magazines. Use `-1` for unlimited spare magazines. |
| `reload` | Reload time |
| `range` | Range |
| `shots` / `burst` | Pellets per shot / shots per burst |
| `spread` | Spread, 0 to 1 |
| `semi` | `true` for one shot per click |

## Tune an effect

- **Texture:** the top-level `texture` and `frames` describe an animated sheet. Each layer in `particles` has its own texture. Hover over a thumbnail to inspect it.
- **Layers:** copy a particle object inside `particles` and separate the copies with a comma. Keep `texture`, `count` and `life` on each layer. A life of `[0.2, 0.4]` picks a duration between those values in seconds.
- **Timing:** `repeats` adds visual repeats at `interval` milliseconds. Projectile `visualRate` uses seconds.
- **Sounds:** `soundMode` defaults to `random`. Choose `all` to play the list together or `loop` for a sustained sound.
- **Surfaces:** `extraEffects` adds visuals to a normal impact. `waterEffects` replaces the normal visuals on water. Try a shot at each surface.
