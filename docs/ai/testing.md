---
sidebar_position: 4
title: Play-test with an agent
---

# Play-test with an agent

An agent can play your map the way a player would: spawn, walk the routes, jump to far corners, and look around, without you touching the keyboard.

## How it works

`test_map` opens the game in a second tab at **kracked.io/?testing** with your open map loaded. The editor and the test tab talk to each other inside your browser, so both must be open in the same browser and on the same site. The `test_` tools are called through the editor like any other tool and act in the test tab. The test tab also offers them directly, as `window.gameTools`.

Test mode runs the map only in your browser, with you as the only player. Check bots and a full match in a hosted game.

If the browser blocks the new tab, click **Test** in the editor once (or open `kracked.io/?testing` yourself), then call `test_map` again.

## A test run

1. `test_map`: loads the map and returns its status. Pass `mode` to test a game mode other than the map's first: `Team Deathmatch`, `GroundWar`, `Free For All`, `Conquest`, `Search and Destroy`, or 0–4.
2. `test_spawn`, then `test_view`: what does the player see at the spawn?
3. Walk the main routes with `test_input`, and jump to far areas with `test_teleport`. Take a `test_view` at each stop. Can the player get there? Is anything floating, sunk or in the way?
4. `test_status` for errors.

## Keys for `test_input`

Keys are keyboard codes. With the default controls:

| Key | Action |
|---|---|
| `KeyW` `KeyA` `KeyS` `KeyD` | Move |
| `Space` | Jump |
| `ShiftLeft` | Sprint |
| `KeyC` | Crouch |
| `KeyR` | Reload |
| `KeyF` | Interact |
| `KeyQ` / `KeyE` | Utility / lethal |
| `Digit1`-`Digit4` | Switch slot |
| `M0` | Fire (left mouse) |
| `M2` | Aim (right mouse) |

`test_input` holds the keys for `ms` milliseconds (up to 10 seconds), releases them, and reports how far the player moved.

## Test commands

`test_command` takes `spawn`, `noclip`, `unlimited` or `tpshot`: the same helpers as the [chat commands](../editor/testing#test-commands).

## Testing by hand

Click **Test** in the editor's top bar to open the same test tab and play it yourself. See [Test your map](../editor/testing).
