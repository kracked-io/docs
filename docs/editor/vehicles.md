---
sidebar_position: 9.5
title: Vehicles
---

# Vehicles

Players can get in and drive **Car**, **Tank**, **Turret**, **Boat**, **Helicopter**, **Walker**, **Train** and **Airplane**. Drag **Vehicle** from **Objects**, then select its **Config**. To make a variant, open **Game → Vehicles → Edit**, duplicate a template and edit its settings. The [GameObjects](./gameobjects) picker links each seat to its items.

A vehicle can use one of the game's models or [one you uploaded](./assets). The game finds the wheels, seats, guns and lights in your model by their names, so a model set up in Blender works with no extra setup in the editor.

## Types and seats

Press **F** near a vehicle to get in. The first seat drives.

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
| `wep_0`, `wep_1`… | Empty | Where guns fire from (4) |
| `fire_0` | Empty | Where smoke and fire show when it's damaged |
| `flag` | Empty | Holds the team flag |
| `camera` | Empty | Where the driver's aim starts |
| `Steer` | Empty | The steering wheel; turns as you steer |
| `hand_l` and `hand_r` | Empty | Where the driver's hands hold the wheel (5) |
| `l_` … `_ff8800` | Empty | A light (6) |

1. **`collider`:** a simple, closed mesh around the body. It's invisible in the game. Physics uses its convex shape, and players and bullets hit its exact shape. Without it, the game builds the shape from the first mesh it finds, which is usually wrong. A Walker won't load without it.
2. **`interact`:** players can get in when they're inside a sphere around it, with a diameter equal to the Empty's scale. The game's vehicles use a scale of 5 to 10. Without it, nobody can get in. You can add more than one (`interact_0`, `interact_1`).
3. **`seat_N`:** N counts from 0 in the order of the seats table above. A seat with no Empty puts its player at the vehicle's center.
4. **`wep_N`:** each type uses the names in the seats table. Put them at the muzzles, under the turret part if the seat has one. A Helicopter fires from `wep_1` and `wep_2` in turn.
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

- **`Turret` and `Cannon`** turn left and right around their own up axis, starting from facing the front of the vehicle. Add an Empty with `Origin` in its name as their first child to tilt the gun up and down. Name it so it sorts first, such as `Origin_0`.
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
