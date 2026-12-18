---
sidebar_position: 10
title: Test your map
---

# Test your map

Click **Test** in the editor's top bar. The game opens in another tab with your map loaded, and you play it as a player would. Nothing is published: the test runs only in your browser.

![The test tab, with your map loaded behind the game menu](/img/editor/test-tab.jpg)

- The test uses your map's first ticked mode. See [Game modes](./game-setup#game-modes).
- In Search and Destroy you always attack, so you can carry and plant the bomb on your own.
- Click in the game to start playing.
- Keep the editor open. After a change, click **Test** again and the same tab reloads with the new version.
- If your browser blocks the new tab, allow pop-ups for kracked.io.

## Test commands

Press **T** to open the chat box at the bottom left of the test tab, then type a command. They work only in test mode.

| Command | Effect |
|---|---|
| `/spawn` or `/s` | Go back to a spawn point |
| `/noclip` | Fly through everything |
| `/unlimited` or `/u` | Unlimited ammo |
| `/tpshot` or `/tps` | Teleport to wherever you shoot |

## What to check

- **Spawns:** does every team spawn on solid ground, facing somewhere sensible?
- **Routes:** can you walk, climb and drive everywhere you meant to? Use `/tpshot` to reach far areas fast.
- **Gaps:** look for floating objects, objects sunk into the ground, and holes you can fall through.
- **Play area:** leave the bounds and check the warning.
- **Vehicles:** get in each one and drive it.
- **Zones:** walk into each Zone and check its outline and flag. Capturing zones, kill scores and Triggers only run in a hosted game. Search and Destroy rounds do run in a test.

The test has you alone in the map. To check bots and a full match, publish the map and host a game with **Fill with bots** on. See [Publishing](./publishing#after-publishing).

An AI agent can run these checks for you. See [Play-test with an agent](../ai/testing).
