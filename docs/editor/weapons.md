---
sidebar_position: 8.5
title: Weapons and effects
---

# Weapons and effects

Change how the game's weapons, projectiles and effects behave on your map, or add new ones. Changes are saved in the map and apply only to it.

:::note[New]
This editor is new and still changing.
:::

## Open the editor

Click empty space, open the **Game** tab and click **Edit** next to **Game Logic**. You can also use the **Logic** tab in **File → My Files**.

Pick **Items** (weapons and equipment), **Projectiles** or **Effects** on the left. Each card is one entry:

- Click a card to edit it. A **!** marks an entry you've changed.
- **New Item** (or Projectile, Effect) adds an entry based on a **Template** you pick. Up to 156 new entries per kind. The template also sets a new item's loadout slot: start from a pistol for a sidearm, a rifle for a primary.
- The card's buttons copy its ID or remove it. Removing one of the game's own entries takes it off this map; **Reset All** brings it back.
- **Reset All** puts every entry of that kind back to the game's defaults and removes the new ones.

## Edit an entry

An entry opens as JSON with the template's values filled in.

1. Change the values you want. Highlighted values, such as models, sounds and textures, open a picker when clicked.
2. Click **Save**. If a value is out of range, the editor says which one and keeps the window open.
3. **Reset** fills the template's values back in. **Cancel** closes without saving.

Every change is one undo step.

## Common weapon stats

`name` is required: 1–40 letters, numbers, spaces and `. _ ' -`. Weapons keep their numbers in `stats`. Times are in milliseconds.

| Stat | What it sets |
|---|---|
| `dmg` | Damage per hit |
| `rate` | Time between shots. Required, 10 or more |
| `ammo` / `clips` | Rounds per magazine / spare magazines (`clips` −1: unlimited) |
| `reload` | Reload time |
| `range` | Range |
| `shots` / `burst` | Pellets per shot / shots per burst |
| `spread` | Spread, 0 to 1 |
| `semi` | `true` for one shot per click |

To link entries, set an item's `projectile` or `effect`, or a projectile's `opts.effect`, to the other entry's ID. Use −1 for none.

## Where they show up

- Players on your map see your items in their loadout. To try one, click **Test** and pick it in your loadout.
- The **Inventory** component and the **Destructible** component's effect options list your entries next to the game's own.
