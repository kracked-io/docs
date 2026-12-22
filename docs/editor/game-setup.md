---
sidebar_position: 8
title: Game setup
---

# Game setup

Click empty space to deselect, then open **Game**.

<img className="side" src="/img/editor/game-tab.jpg" alt="Game tab with Mode Preset, Player Config and GameObject categories" width="330" />

1. **Mode Preset** sets the rules for this game. Pick one.
2. **Player Config** sets the health and movement of players. See [Players and entities](./entities).
3. **Edit** opens the [GameObjects](./gameobjects) library for Entities, Vehicles, Items, Projectiles or Effects.
4. **Components** holds Environment, MapBounds and Camera. Click **+** to add game-wide components such as GlobalAudio. In Custom, the **Minimap** switch controls the minimap.

## Game modes

| Mode | Teams | Win | Time | Needs |
|---|---|---|---|---|
| **Team Deathmatch** | 2 | 100 kills | 6 min | Spawn points |
| **Free For All** | None | 30 kills | 6 min | Spawn points |
| **Rush** | 2 | Clear every sector or exhaust attacker tickets | 45 s per charge | Pairs of Zones and team spawns |
| **Conquest** | 2 | 100 points | 8 min | 1 or more Zones |
| **Search and Destroy** | 2 | 4 rounds | 2 min a round | Zones A and B |
| **Parkour** | Friendly | Checkpoints | 30 min | A starting spawn and checkpoint triggers |
| **Custom** | None | 30 kills | 6 min | Spawn points |
| **Battle Royale** | Solo | Last survivor | Shrinking play area | At least 2 players and map bounds |
| **Zombies** | Survivors vs zombies | Survive waves | Until the team falls | Separate spawns for teams 0 and 1 |

**Test** uses the selected preset. A new game defaults to **Custom**. For a team game, add spawn points for both teams before testing.

### Spawn points

Players appear at objects with a [SpawnPoint](./components#spawn-points) component. Drag the *Spawnpoint* blueprint from the palette to add one.

- For team modes, give each team its own spawns: **Team** 0 for the first team, 1 for the second. Spawns with Team −1 are open to anyone, which suits Free For All.
- Tick **Main Spawn** on each team's base so the minimap marks it HQ.
- Use **Radius** and **Points In radius** to spread players out, and **Direction** to face them toward the action.
- Put spawns on solid ground, out of sight of the other team's spawn.

### Zones

Rush, Conquest and Search and Destroy are played over [Zones](./paths#zones).

- **Conquest:** each kill scores a point, and a team holding most of the zones scores every second. The team with more players in a zone takes it.
- **Tools → Other → Assign Points** numbers every Zone in order.

### Rush

Team 0 attacks and Team 1 defends. Destroying either site moves both teams' spawns to the next sector. Living players stay where they are. The attackers win by clearing the last sector.

1. Place two **Zones** per sector. Set **Zone ID** to A and B for sector 1, C and D for sector 2, and so on up to I and J. Keep the center of each Zone clear for the case.
2. Place a **Spawn Point** for each team in each sector. Set **Team** to 0 or 1 and **Rush Sector** to the sector number. Leave **Rush Sector** at 0 only for spawns that should work throughout the match.
3. Hold **F** at either case for 5 seconds to plant. Any attacker can plant. Defenders have 45 seconds to get there and hold **F** for 7.5 seconds. Defusing reopens both sites.

Attackers start each sector with 75 tickets and lose one per death. At zero tickets defenders win unless a charge is ticking. If it detonates, the attackers still take the sector.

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

### Zombies

1. Set **Mode Preset** to **Zombies**. Leave **Player Config** on **Player** or your survivor config.
2. Place a **Spawnpoint** blueprint for survivors with **Team** 0. Put several more around the arena with **Team** 1 for zombies. Leave a clear route from each entrance.
3. [Bake the navmesh](#navmesh), save and host a match. Check that each entrance works and the zombies can reach the players.

The first round sends four zombies, then each round adds two. The time between spawns drops from two seconds to half a second over successive rounds. Up to 16 zombies can be alive at once. Players have one life. The match ends when no survivors remain. To add an independent enemy, [place an Entity](./entities#spawn-an-entity).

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
