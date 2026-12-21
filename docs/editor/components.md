---
sidebar_position: 6
title: Components
---

# Components

<img className="side" src="/img/editor/components.jpg" alt="A cube's Material and Physics components" width="360" />

Components add behavior to an object: make it solid, breakable, noisy, animated or a spawn point. Add one from **Add Component** at the bottom of the Object tab. The list shows only the components that fit the selected object.

- Each component has buttons to collapse it, move it up or down, copy it, and remove it (removing asks first).
- The two buttons beside **Add Component** copy and paste all of an object's components at once.
- An object holds up to **20 components**. Most can be added once per object; the exceptions are listed below.

1. **Add Component**, and buttons to copy and paste all components.
2. Move the component up or down, copy it, or remove it.
3. The component's options. This is Physics.
4. More option groups. Click one to open it.

## Physics

Makes an object solid, or lets it move and fall. Any object can have it.

| Option | What it does |
|---|---|
| **Shape** | The collision shape: Box, Sphere, Cylinder, Capsule, Convex, Heightfield or TriMesh. Simple shapes are cheapest. |
| **Mass** | 0 keeps the object fixed in place. Above 0 it moves, falls and can be pushed. |
| **Phys Group** | What it collides with (below). |
| **Surface** | The surface material, for footsteps and impacts. |
| **Only Sensor** | Detects contact without blocking anything. |
| **Start Fixed** / **Init Sleep** | A moving object starts held still, or at rest until something touches it. |

More groups:

- **Mass:** Mass Offset, Density, Grav Mult (gravity), Buoyancy, Simple Buoyancy
- **Gameplay:** Impact Damage, Impact Mult
- **Collision:** Impact Sound, Ignore Character Collision, Bounce, Friction, Penetration
- **Damping:** Water, Linear and Angular Damping
- **Networking:** Sync Distance

| Phys Group | Collides with |
|---|---|
| 0 | Nothing |
| 1 | Everything (default) |
| 2 | Not players or shots |
| 4 | Only shots and characters |

Every physics body counts toward the game's [3,000 physics limit](./publishing#limits).

## Destructible

Lets players destroy the object. Not available on Terrain.

- **Health** (default 100) and **Hit By**: Projectile, Effect or Melee.
- **On Destroy:** Remove, StartPhys (starts falling), Break, SwapMesh, Burn or Nothing.
- **Respawn Time**, plus groups for camera shake, grouping, effects and timing.

## Material

Colors and textures primitives, ladders, sprites, lights, Generics and Groupers. Options: Texture, Normal Texture, Tiling, Rotation, ScaleUV, Color, Emissive, Side, Opacity, Fog, Blending, Roughness and Metalness.

## Spawn points

**SpawnPoint** marks where players appear. Put it on a Generic, or drag the built-in *Spawnpoint* blueprint from the palette.

| Option | What it does |
|---|---|
| **Direction** | Which way players face, 0–360° |
| **Radius** | Spread players across this radius |
| **Points In radius** | How many spawn spots in the radius (1–10) |
| **Team** | −1: any team. 0 or more: only that team. |
| **Main Spawn** | The team's base. Shown as HQ on the minimap. |

See [Game setup](./game-setup#spawn-points) for what each mode needs.

## Characters

For an **Entity** (and some for Groupers and vehicles):

- **AI:** Combat, Behavior, Sounds and Pathing groups. AI moves on the [navmesh](./game-setup#navmesh).
- **Animation:** Ragdoll, FPS, and a pick for each animation.
- **Inventory:** pick an [Item](./weapons) for each slot. See [Spawn an entity](./entities#spawn-an-entity) for a guard you can equip.
- **Nametag:** the text over its head. Text, Color, Font Size, Icon Size, View Dist, Offset, Show Healthbar, Ignore Team, Hide Vis.

## Sound

| Component | Per object | What it does |
|---|---|---|
| **GlobalAudio** | up to 10 | Plays everywhere: music, ambience. Volume, Rate, Loop, Secondary Audio, Play Randomly. Also on the Game tab for game-wide sound. |
| **PositionalAudio** | up to 20 | Plays from the object and fades with distance: RefDistance, Distance Model, Rolloff Factor, Max Distance, Delay, On Server. |

## Triggers

**Trigger** (up to 5 per object) does something to the player who hits, damages or touches the object.

- **Event:** Hit, Damage, Collision Contact, Collision Enter or Collision Exit. Hit fires on any hit, Damage only when it does damage.
- **Action Chance (%)** (0 or 100: always), **Uses Limit** (0: no limit, up to 100) and **Limit Type** (Global or Per Player).
- **Action:** what happens. Its settings appear in the **Action** group below.

| Action | What it does |
|---|---|
| **Kill** | Kills the player. **Target** widens it: Current Team, Oppositing Team, Other Players or All Players |
| **Respawn** | Moves the player (or **Target**) back to a spawn point |
| **Give Score** | Adds one of the chosen **Stat** |
| **Change Health** | Sets the player's health to **Amount** |
| **Change Team** | Meant to swap or set the player's team and respawn them. Not reliable yet |
| **Teleport XYZ** | Moves the player to **Position**, or by it when **Relative** is on |
| **Save Checkpoint** | Records this object as the player's checkpoint and scores a Checkpoint |
| **Teleport To Checkpoint** | Moves the player to their last checkpoint |
| **Clear Checkpoints** | Forgets the player's checkpoints |
| **End Round** | Ends the match |
| **Launch Player (WIP)** | Pushes the player up by **Power** |

Triggers run only in a hosted game, not in a [test](./testing).

## Effects, motion and interaction

| Component | What it does |
|---|---|
| **ParticleEmitter** (up to 5) | Smoke, fire, sparks. Count, View Dist, Color, Opacity, Fade, Blending. Press **Refresh Particles** to see changes. |
| **MoveTexture** | Scrolls the texture: water, conveyor belts |
| **Spinning** | Spins the object (Speed 0–100) |
| **Bobbing** | Bobs it up and down: Speed, Position, Rotation |
| **Cloth** | Makes it cloth-like: flags, banners |
| **MeshOffset** | Offsets a Mesh or Grouper's model from its origin |
| **Foliage** | Marks a Mesh or Grouper as foliage |
| **Interact** | Adds a volume players can interact with: Padding, Offset |

## Minimap and performance {/* #map-and-performance */}

| Component | What it does |
|---|---|
| **MapMarker** | Shows an Icon, Image or Text on the minimap |
| **LOD** | Swaps in simpler versions of a model with distance: Levels, Material Levels, Distance (120), Cut Off Distance (1600, hides it beyond) |
| **Clutter** (up to 10) | Scatters a model over the terrain. See [Terrain](./terrain#grass-and-clutter). |
| **Grass** | Grows grass on the terrain. See [Terrain](./terrain#grass-and-clutter). |
