---
sidebar_position: 8.2
title: Players and entities
---

# Players and entities

Use **Game → Player Config** to change the people playing your game. Place an **Entity** in the scene to add a separate character, such as a guard. Both pick from the same **Entities** library.

## Change the player

<img className="side" src="/img/editor/game-tab.jpg" alt="Game tab with Player Config and the five GameObject categories" width="320" />

1. Open **Game → Entities → Edit** and duplicate **Player**.
2. Name the copy **Scout**. Set `health` to `80` and `settings.speedMlt` to `1.1`. Leave the other values in place.
3. Save the copy. Under **Game → Player Config**, select **Scout**.
4. Click **Test**, spawn and check your health. Run the same route with **Player** and **Scout** to compare speed.

The stock Player has 100 health and a speed multiplier of 0.95. Other settings include `playerHeight`, `jumpForce`, `sprintMlt` and `crouchMlt`. Change one at a time. After changing height, try low doorways and cover.

Player Config supplies health and movement settings. The player keeps the player model and animation system. Choosing **Zombie** here won't turn on waves or give players the zombie mesh.

## Make a character config

Duplicate **Zombie** in **Entities** to start with a working model and clips. Name the copy **Guard**, set its health, then save it.

<img src="/img/editor/entity-config.jpg" alt="Zombie copy with 200 health, the zombie model, idle and walking clips, a melee animation and footsteps" width="560" />

| Field | Use |
|---|---|
| `model` | Character mesh. Pick animations rigged for that model. |
| `health`, `settings` | Starting health and movement |
| `animation.fps` | How often the animation updates |
| `animation.a_idle`, `a_run`, `a_melee_0` | Lists of idle, movement and melee clips |
| `stepSound`, `idleSound`, `attackSound`, `deathSound` | Footsteps and character sounds |

## Spawn an entity

1. Drag **Entity** from the **Objects** palette onto solid ground. A saved config alone puts nothing in the scene.
2. In **Object → Config**, choose **Guard**. Set **Name** and **Team** on the placed character. Give it a different team from its targets in a team game.
3. Leave **Health** at 100 to use the config's health. A different value overrides it for this character. Leave **Model** at its default to use the config's model.
4. Under **Add Component**, add **Inventory**. Choose **Hands** in **Slot w0** for melee, or equip the [Fire Staff](./weapons#make-a-fireball) for a ranged guard.
5. Add **AI** to make it act on its own. Check **View Distance**, **Engage Distance** and **Line of Sight**. If you add a separate **Animation** component, its clips take precedence over the config.
6. Set **Respawn Time** to `5` for a five-second delay after death, or leave it at `-1` for no automatic respawn.
7. [Bake the navmesh](./game-setup#navmesh) after laying out the paths. Save the game and host a match to check targeting, attacks and respawns.

## Spawn waves instead

For [Zombies](./game-setup#zombies), place **SpawnPoint** components for the survivors and enemies. The mode creates the attackers from the built-in Zombie entry. A guard you placed by hand is independent of the wave count. Duplicating Zombie doesn't change which config the mode uses.
