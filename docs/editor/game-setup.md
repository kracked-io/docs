---
sidebar_position: 8
title: Game setup
---

# Game setup

The **Game** tab holds settings for the whole game: which modes it plays, the lighting and weather, the play area and the camera. Click empty space to deselect, then open **Game**.

<img className="side" src="/img/editor/game-tab.jpg" alt="The Game tab" width="370" />

1. **Modes:** the game modes this game supports. Pick at least one.
2. **Add Component:** add game-wide components, such as GlobalAudio for music.
3. **Environment:** time of day, weather, sky, fog and ocean.
4. **MapBounds**, **Camera** and **Minimap.** These three and Environment are always there and can't be removed.

Under Modes, **Game Logic → Edit** changes the weapons, projectiles and effects in this game. See [Weapons and effects](./weapons).

## Game modes

| Mode | Teams | Win | Time | Needs |
|---|---|---|---|---|
| **Team Deathmatch** | 2 | 100 kills | 6 min | Spawn points |
| **Free For All** | None | 30 kills | 6 min | Spawn points |
| **Ground War** (GroundWar in the editor) | 2 | Capture the zones | 10 min | 3 or more Zones |
| **Conquest** | 2 | 100 points | 8 min | 1 or more Zones |
| **Search and Destroy** | 2 | 4 rounds | 2 min a round | Zones A and B |

Players who press play on your game, and **Test**, get the first ticked mode in this order: Team Deathmatch, GroundWar, Free For All, Conquest, Search and Destroy. A new game has Team Deathmatch ticked: untick it to play another mode first. Teams are drawn from US, RU, CN and DE; team modes use the first two.

### Spawn points

Players appear at objects with a [SpawnPoint](./components#spawn-points) component. Drag the *Spawnpoint* blueprint from the palette to add one.

- For team modes, give each team its own spawns: **Team** 0 for the first team, 1 for the second. Spawns with Team −1 are open to anyone, which suits Free For All.
- Tick **Main Spawn** on each team's base so the minimap marks it HQ.
- Use **Radius** and **Points In radius** to spread players out, and **Direction** to face them toward the action.
- Put spawns on solid ground, out of sight of the other team's spawn.

### Zones

Ground War, Conquest and Search and Destroy are played over [Zones](./paths#zones).

- **Ground War:** the zones are a front line, taken in order of **Zone ID**. The first zone starts owned by the first team and the third by the second team. Place at least 3, in order across the play area.
- **Conquest:** each kill scores a point, and a team holding most of the zones scores every second. The team with more players in a zone takes it.
- Zones marked **Optional** don't count toward the line in Ground War.
- **Tools → Other → Assign Points** numbers every Zone in order.

### Search and Destroy

One team attacks two bomb sites, the other defends them. Each player has one life a round.

- Place two Zones with **Zone ID** A and B. These are the bomb sites; a bomb case appears at the center of each.
- Spawns with **Team** 0 are the attackers' and 1 the defenders', whichever team is attacking. The bomb starts at the attackers' spawn.
- An attacker walks over the bomb to pick it up and holds **F** next to a site's bomb case to plant it. A defender holds **F** on it to defuse it.

| Rule | Value |
|---|---|
| Plant | 5 s |
| Defuse | 7.5 s |
| Bomb timer | 45 s after planting |
| Round | 2 min |
| Swap sides | After 3 rounds |
| Win | First to 4 rounds. At 3–3, one more round decides it, and the team with more kills attacks |
| Start | Once both teams have a player. To play alone, host with **Fill with bots** |

## Environment

| Setting | What it does |
|---|---|
| **World Times** | Time of day as `HH:MM`. List several, separated by commas, and each match picks one at random. |
| **Weather** | Random, clear, heavy rain or snow |
| **Global** | Sun and sky colors, light power, shadows, atmosphere, fog by day and night, god rays, sun size |
| **Ocean** | Turn the ocean on or off; its height, color and shore |
| **Skybox** | Stars |

## Map bounds

The play area. Players outside it are warned, killed, respawned or stopped, as you choose. It's drawn in green in the editor; **Toggle Helper** hides it.

![The play area drawn in the editor](/img/editor/map-bounds.jpg)

| Option | What it does |
|---|---|
| **Shape** | A box (Rectangular prism) or **Custom Points** |
| **Width**, **Length**, **Height**, **Offset** | Size and position of the box |
| **When Outside** | Warn Then Kill, Kill, Warn & Respawn, Respawn, or Invisible Wall |
| **Warning Time** | How long the warning lasts, in milliseconds |
| **Edit** | For Custom Points: edit the outline with the [point editor](./paths#editing-points). The points are kept when you deselect. |

## Camera

**Perspective:** Third Person or First Person, and the **Third Person Offset**.

## Navmesh

The navmesh marks where characters and vehicles can move. AI characters use it to find their way.

- **Tools → Navmesh → Bake** builds it. A progress window lets you cancel.
- It's built from objects with Physics that are fixed in place, solid and collide with players, the terrain, and Destructibles that break. Entities, vehicles and Zones are left out. Climbable ladders become links.
- It covers only the play area and the ground above the ocean.
- **Show/Hide** draws it: blue for walking, orange for vehicles.
- Bake again after changing the layout, then save the game.

If baking fails, the message says why: no play area, nothing solid inside it, or a play area too large to bake.
