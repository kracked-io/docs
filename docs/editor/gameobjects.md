---
sidebar_position: 8.1
title: GameObjects
---

# GameObjects

GameObjects let you reuse a character, vehicle, item, projectile or effect across games. For example, you can give ten guards the same weapon, then change its projectile in one place. Each guard can still have its own name, team and position.

Click empty space, open **Game** and click **Edit** next to a category. You can also open **File → My Files → GameObjects**.

![The GameObjects library with Entities selected, the Player config locked and the Duplicate button on Zombie](/img/editor/gameobjects.jpg)

## How they connect

A guard carries a staff. Using the staff launches a fireball. The fireball gives off sparks in flight and explodes when it hits a wall.

![An Entity equips an Item through Inventory. The Item launches a Projectile. The Projectile links to a repeating flight Effect and a separate impact Effect.](/img/editor/gameobject-links.svg)

| Start with | Where to set the link | What to choose |
|---|---|---|
| [Entity](./entities) in the scene | **Inventory → Slot w0** | An Item for its primary weapon |
| [Vehicle](./vehicles) config | A seat's `slots` | Items that seat can use |
| [Item](./weapons) | `projectile` | The Projectile it fires |
| Item | `effect` | An Effect at the weapon when used |
| Projectile | `opts.visualEffect` | An Effect to repeat in flight or while resting |
| Projectile | `opts.effect` | An Effect when the projectile is destroyed |

Each link is optional. A melee weapon can work without a projectile. Two weapons can fire the same projectile. If only one should change, duplicate the projectile and point that weapon at the copy.

**Build from the last link back.** Save the impact effect first, pick it on the projectile, then pick the projectile on the item. Follow the [fireball walkthrough](./weapons#make-a-fireball).

## Create and edit

1. Sign in to save GameObjects to your library. Pick **New Item** (or the equivalent in another category) and choose a **Template**. To start with an existing entry, hover over its card and click **Duplicate**.
2. Give the copy a name. Change numbers and text directly. A gray `-` marks an unset field. Click an underlined value to pick a model, sound, animation or another GameObject. Hover over a thumbnail for a larger preview.
3. For a list such as `sounds`, click the underlined opening bracket to add a choice. Click an entry to replace it. Keep the brackets and commas when editing by hand.
4. Click **Save** in the library or **Save & Use** from a picker. Fix any field the editor flags. **Reset** restores the template in the open editor. **Cancel** discards unsaved changes.
5. Select the saved entry on the object that should use it, then [save the game](./files). Saving a library entry and saving the scene are separate steps.

## Enable, disable and reuse

- The check mark controls availability in this game. Disabling an entry keeps the library copy.
- A lock means something still uses the entry. Hover over the lock to see what needs it. Change those links first. For example, choose another **Player Config** before disabling the current one.
- Use the picker when moving a setup to another game. IDs belong to one category in one game. A projectile and an effect can both be number 100.
- [Publish](./publishing) again when you want players to get the updated game. Test a change on a copy first if other objects use the same entry.
