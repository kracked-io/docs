---
sidebar_position: 2
title: Claude Code
---

# Claude Code

Claude Code drives the editor through **Claude in Chrome**, Anthropic's Chrome extension. It runs in your own Chrome, signed in as you, and can run the editor's tools on the open page.

## Set up

1. Install Claude Code and the Claude in Chrome extension: see [Use Claude Code with Chrome](https://code.claude.com/docs/en/chrome). It works in Chrome, Edge and other Chromium browsers.
2. Start Claude Code with Chrome connected:
   ```sh
   claude --chrome
   ```
   To connect every session without the flag, run `/chrome` and pick **Enabled by default**.
3. Open the editor at [kracked.io/editor.html](https://kracked.io/editor.html) and open or create a game.
4. Ask Claude to check the connection:
   ```text
   In the Kracked Studio tab, run window.editorTools.call('get_map') and tell me what's in the game.
   ```

Depending on your extension settings, it may ask you to allow kracked.io first.

## Seeing the game {/* #seeing-the-map */}

`view_map` returns a picture of the viewport, but through the extension it comes back as text Claude can't see. Use `view_map` only to move the camera, then have Claude screenshot the tab. The same goes for `test_view`: screenshot the test tab instead.

```text
Call view_map with top: true, then take a screenshot of the tab and check the layout.
```

## Example requests

```text
Make a 200 m square island: raise the middle, sink the edges below the water,
paint sand around the shore and grass inland. After each step, move the camera with view_map and screenshot the tab to check it.
```

```text
Add a ring of 12 shipping containers around the spawn, 30 m out, snapped to the terrain,
grouped under one Grouper so I can move them together.
```

```text
Play-test the game: spawn, walk from the spawn to the north base, and tell me anything
the player can't get past or anything floating.
```

Start every session with the [starter prompt](./#a-starter-prompt).

## Using WebMCP instead

If your Chrome has WebMCP turned on, the editor also registers its tools there, and agent tools that support WebMCP list them as normal MCP tools. WebMCP is still experimental in Chrome, so the extension route above is the reliable one.
