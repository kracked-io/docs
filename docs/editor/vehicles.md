---
sidebar_position: 9.5
title: Vehicles
---

# Vehicles

Players can get in and drive **Car**, **Tank**, **Turret**, **Boat**, **Helicopter**, **Walker**, **Train** and **Airplane**. Drag **Vehicle** from **Objects**, then select its **Config**. To make a variant, open **Game → Vehicles → Edit**, duplicate a template and edit its settings. The [GameObjects](./gameobjects) picker links each seat to its items.

**Building a gunner seat?** [Add a custom turret](#add-a-custom-turret) shows where to put the pivots and how to connect them to a weapon.

## Types and seats

Press **F** near a vehicle to get in. The first seat drives. The table shows the default templates. You can change the seats and turret names in a copy.

| Type | Seats | Turret parts | Gun points |
|---|---|---|---|
| Car | 3: driver, passenger, gunner | `Turret` (gunner) | `wep_1` |
| Tank | 2: driver, gunner | `Cannon` (driver), `Turret` (gunner) | `wep_0`, `wep_1` |
| Turret | 1 | `Cannon` | `wep_0` |
| Boat | 2: driver, gunner | `Turret` (gunner) | `wep_0` |
| Helicopter | 2: pilot, passenger | None | `wep_1`, `wep_2` |
| Airplane | 1 | None | `wep_0`, `wep_1`, `wep_2` |
| Walker | 1 | `Turret` | `wep_0` |
| Train | 1 | None | None |

A seat that aims a turret exists only if the model has that part. A car without a `Turret` has 2 seats, and a turret without a `Cannon` can't be used.

## Add a custom turret

Give a helicopter a second player who can aim while the pilot flies. The same setup works for a gunner on a car or boat. **Blender controls what moves. The seat config controls who aims it and what it fires.**

### 1. Build the mount in Blender

Start with a helicopter that has a pilot (`seat_0`), a `collider` and an `interact` Empty. Here the **blue housing** turns with the gun. The **gold barrels** can also tilt. The colors are just for this walkthrough.

![Blender viewport showing the gun under the helicopter nose. The selected ChinTurret pivot is in the blue housing and the muzzle is between the gold barrel tips.](/img/editor/turret-mount.png)

**Match this Outliner.** The three-pronged icons are Empties. The triangles are meshes. Unrelated helicopter parts are hidden from this example.

![Blender Outliner with Origin_Chin first under ChinTurret. Barrel and wep_3 are inside Origin_Chin. YawHousing is alongside Origin_Chin and seat_1 is outside the mount.](/img/editor/turret-tree.png)

1. **Turn.** Use **Shift + A → Empty → Plain Axes** to create `ChinTurret` at the center of the mount. Its local **Z** axis points up. Point the barrels forward along Blender's **−Y** axis.
2. **Tilt.** Create `Origin_Chin` at the barrel hinge. Make it the **first direct child** of `ChinTurret`. Its local **X** axis runs across the barrels. The game checks only the first exported child for the word `Origin`.
3. **Attach the parts.** Parent the barrel mesh and the `wep_3` muzzle Empty to `Origin_Chin`. Parent the housing mesh directly to `ChinTurret`. Here it's named `YawHousing` so it sorts after `Origin_Chin`.
4. **Place the gunner.** Put the `seat_1` Empty at the pivot under the nose, outside the turret hierarchy. The game attaches it to the rotating mount. On this helicopter, shots start at the gunner's position and `wep_3` places the muzzle flash.

To parent objects in Blender, select the children first. **Shift-click the parent last**, then press **Ctrl + P → Object (Keep Transform)**.

### 2. Check both pivots in Blender

**Turn the whole mount.** Select only `ChinTurret`. Press **R**, **Z**, **Z** and move the mouse. Both the housing and barrels should turn. Press **Esc** to cancel the test rotation.

![Blender top view with the airframe hidden. The blue housing and gold barrels turn around ChinTurret.](/img/editor/turret-yaw.png)

**Tilt just the gun.** Select only `Origin_Chin`. Press **R**, **X**, **X** and move the mouse. The barrels and `wep_3` should tilt together while the blue housing stays level. Press **Esc**, then [export and upload the model](#your-own-vehicle-model).

![Blender side view showing the barrels tilted up around Origin_Chin. The wep_3 Empty is at the raised muzzle.](/img/editor/turret-pitch.png)

### 3. Connect the gunner in the editor

1. Open **Game → Vehicles → Edit** and duplicate **Helicopter**. Name the copy and click `model` to pick your upload.
2. Find `seats`. Keep the first entry for the pilot. Replace **only the second entry**, the one containing `Copter_copilot`, with the block below. Keep the comma between the two entries.

```json
{
  "icn": "",
  "turret": "ChinTurret",
  "hidePlr": true,
  "slots": { "w0": 27 },
  "helpers": { "w0": ["wep_3"] }
}
```

| In the seat | What to match |
|---|---|
| `turret` | The turning Empty's exact name, `ChinTurret`. You can choose another name if you change it in both places. |
| `slots.w0` | The gunner's weapon. Click `27` to open the [Item picker](./gameobjects). This example uses **Tank Turret**, which has a scope. |
| `helpers.w0` | The muzzle Empty `wep_3`. Both entries use `w0` because they belong to the same weapon slot. |
| `hidePlr` | Hides the gunner's character inside the mount. |

**Finish the setup.** For a first-person view through the gun when aiming, set `turretCam` to `true` at the **vehicle level**, alongside `seats`. Leave the gunner's `noCam` unset and keep the scoped weapon.

Click **Save**. Select the Vehicle in the scene, choose your new **Config** and save the game.

### 4. Test the gunner

Click **[Test](./testing)**, press **F** to enter, then press **2** for the gunner. Aim to the side, tilt down and fire. The pilot's controls should still be on **1**.

| Problem | Check |
|---|---|
| No second seat | Check that the placed Vehicle uses the new Config. The exported model needs an Empty named exactly `ChinTurret`, including capitals. |
| The gun turns but won't tilt | Inspect the exported hierarchy. `Origin_Chin` must be the first child of `ChinTurret`, with the barrel underneath it. |
| The gun rolls or swings in an arc | Check the Empty's position and local axes. Put the pivot at the hinge and export with **+Y Up**. |
| Nothing turns | Check **Turret Turn Speed** in the vehicle settings. A speed or seat multiplier (`turSpdMlt`) of zero stops rotation. |
| The flash stays behind | Check the spelling of `wep_3` in `helpers.w0` and parent it to the tilt Empty. |

**Adding another gunner?** Give each gunner a separate turning Empty, tilt Empty and muzzle. Add a seat entry for each one. The third entry uses `seat_2` and key **3**. Each seat can use its own `w0`.

## Options

Every vehicle has a **Model**, a **Team** (Neutral by default) and **Locked**. Each also has groups for physics (mass, damping), impact damage, camera and turret speed, plus its own:

| Vehicle | Extra options |
|---|---|
| Car | Wheels, Suspension, Drivetrain (FWD / AWD / RWD), Steering |
| Tank | Track steering power |
| Boat | Turn speed |
| Helicopter, Airplane | Flight, Engine, AI |
| Walker | Speed |
| Train | Car ID, Track ID, Automatic Driving, Decouple Angle, rail options. See [Trains](./paths#trains). |

## Your own vehicle model

1. Build the model in Blender and name its parts as below.
2. Export it with **File → Export → glTF 2.0** as **glTF Binary (.glb)**. Keep **+Y Up** ticked, leave compression off, and tick **Include → Custom Properties** if you set any.
3. Upload it in **File → My Files → Models**, in the **Vehicles** category. See [Uploading assets](./assets).
4. Open **Game → Vehicles → Edit**, duplicate the vehicle type and click its **model** value to pick the upload. Save it and choose that **Config** on the placed Vehicle.
5. [Test](./testing) it: get in every seat, drive, shoot, and check the wheels touch the ground.

An AI agent can do the Blender part for you: see [Blender](../ai/blender).

### Size and direction

- 1 unit is 1 metre.
- The front of the vehicle faces Blender's **−Y** axis, its left side faces **+X**, and **+Z** is up.
- The game centers the model on its bounding box, `collider` included.
- A part that turns (a wheel, turret or steering wheel) turns around its own origin only if it's an **Empty**. Put each moving mesh under an Empty placed at the hinge, and name the Empty. A mesh's own origin is moved to its center.

### Parts every vehicle can have

Name these exactly, including capitals. "Empty" means a Blender Empty, not a mesh.

| Name | Type | What it does |
|---|---|---|
| `collider` | Mesh | The vehicle's physics shape (1) |
| `interact` | Empty | Where players can get in (2) |
| `seat_0`, `seat_1`… | Empty | Where each seat's player sits (3) |
| `wep_0`, `wep_1`… | Empty | Weapon muzzle points (4) |
| `fire_0` | Empty | Where smoke and fire show when it's damaged |
| `flag` | Empty | Holds the team flag |
| `camera` | Empty | Where the driver's aim starts |
| `Steer` | Empty | The steering wheel; turns as you steer |
| `hand_l` and `hand_r` | Empty | Where the driver's hands hold the wheel (5) |
| `l_` … `_ff8800` | Empty | A light (6) |

1. **`collider`:** a simple, closed mesh around the body. It's invisible in the game. Physics uses its convex shape, and players and bullets hit its exact shape. Without it, the game builds the shape from the first mesh it finds, which is usually wrong. A Walker won't load without it.
2. **`interact`:** players can get in when they're inside a sphere around it, with a diameter equal to the Empty's scale. The game's vehicles use a scale of 5 to 10. Without it, nobody can get in. You can add more than one (`interact_0`, `interact_1`).
3. **`seat_N`:** N counts from 0 in the order of the seats table above. A seat with no Empty puts its player at the vehicle's center.
4. **`wep_N`:** match the names in the seat’s `helpers` to the Empties at the muzzles. The default helicopter pilot fires from `wep_1` and `wep_2` in turn.
5. **Hands:** add both or neither. With only `hand_l`, the driver's game throws an error.
6. **Lights:** `l_`, any name, then `_` and a 6-digit hex color, such as `l_head_fff1d4`. The Empty's scale sets the light's reach. A custom property `flicker` (0 to 1) makes it flicker.

### Wheels

For Car, Tank and Airplane.

- Name each wheel's Empty with `Wheel_` in it and put the wheel mesh under it. Place the Empty at the center of the hub.
- A Car needs `Wheel_FL` and `Wheel_FR`, the only wheels that steer, plus at least one more wheel, such as `Wheel_RL` and `Wheel_RR`. Without them it can't turn.
- A name ending in `L`, or with `_LS` in it, is a left wheel. Anything else is a right wheel.
- A name with `Fake` in it, such as `FakeWheel_0`, spins but doesn't touch the ground. Use it for a tank's extra road wheels.
- The game doesn't read the wheel's size from the model. Set the vehicle's **Wheel Radius** option to match.
- Don't use `Wheel_` in any other part's name: it would become a wheel.

### Turrets and moving parts

- **Turrets:** follow the [Blender screenshots](#add-a-custom-turret). The default turning Empties are `Turret` and `Cannon`.
- **Tank:** the material on the tracks needs `tracks` in its name, and both tracks must be one mesh, so they scroll as it drives.
- **Boat:** `Engine_F` spins with the throttle, for a propeller.
- **Helicopter:** `propeller` and `rotor_blur` spin around their up axis, and `stabalizer` (spelled this way) spins around its side axis. Parts named `Blade…` next to `rotor_blur` swap with it when the rotor is fast. The first child of `rotor_blur` must be a mesh.
- **Airplane:** `Gear_F`, `Gear_L` and `Gear_R` (landing gear), `Door_F`, `Door_L` and `Door_R`, `Aileron_L`, `Aileron_R`, `Elevator_L`, `Elevator_R` and `Rudder` fold and turn using custom properties: `axis` and `angle` on gear, `twist` on gear that has a wheel, `axis` on flaps and `open` on doors. Any of these parts without its properties throws an error, so leave them out if you don't set them. The wheels are `Wheel_FL` (steers), `Wheel_BL` and `Wheel_BR`. `jet_0` shows the engine flame.
- **Walker:** the model needs the animations `Idle`, `Run`, `Run_Backward`, `Run_Left`, `Run_Right`, `Run_Left_Forward`, `Run_Right_Forward`, `Run_Left_Backward` and `Run_Right_Backward`. Bones named `pelvis`, `ball_1_l`, `ball_1_r`, `ball_2_l` and `ball_2_r` keep its feet on the ground.
- **Train:** uses only the shared parts. The length of `collider` sets the gap between cars.

### What uploaded vehicles can't do

- **Break apart:** the game's own vehicles lose doors, wheels and rotors when damaged. Uploads can't, and a model with destruction data is refused.
- **Switch detail with distance:** uploads always draw at full detail, so keep them light.
- The [model rules](./assets#model-rules) apply: no compression, up to 500,000 triangles and 2,000 nodes.
