---
sidebar_position: 3
title: OpenAI Codex
---

# OpenAI Codex

Codex drives the editor through the [Chrome DevTools MCP server](https://github.com/ChromeDevTools/chrome-devtools-mcp), which lets it open pages, run JavaScript in them and take screenshots.

## Set up

1. Add the server to Codex:
   ```sh
   codex mcp add chrome-devtools -- npx chrome-devtools-mcp@latest
   ```
2. Start Codex and ask it to open the editor:
   ```text
   Open https://kracked.io/editor.html with chrome-devtools and wait for it to load.
   ```
3. Check the connection. Codex runs the editor's tools with `evaluate_script`:
   ```js
   async () => await window.editorTools.call('get_map')
   ```

The DevTools server starts its own Chrome profile, so you aren't signed in there. Sign in to Kracked in that window if you need your uploads or published games. To reuse your everyday Chrome instead, see the server's README.

## Seeing the game {/* #seeing-the-map */}

`view_map` returns the picture as base64 text through `evaluate_script`. Let `view_map` frame the camera, then use the server's `take_screenshot`:

```js
async () => await window.editorTools.call('view_map', { top: true })
```

## Example requests

```text
List every Car in the game with find_objects, then move them all 2 m up and snap them to the terrain.
```

```text
Scatter 300 pine trees over the north half of the terrain, keeping 20 m clear of every road.
```

Start every session with the [starter prompt](./#a-starter-prompt).
