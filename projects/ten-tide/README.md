# Ten Tide

A ten-second tide is carrying the crabs out to sea. Rescue them in the order they wash up.

## How to play

Tap the nearest crab’s color. Save the whole line in ten seconds. First tap starts the tide. A wrong tap ends the run.

Use the on-screen buttons or their number keys. Undo takes back one decision while the clock keeps running. The top row reads left to right and continues on the next row. Each shell also carries a letter. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.



## Development

Made for [Slapjam #4 · 10 Seconds](https://itch.io/jam/slapjam-ai-4). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_ten_tide.py` also covers touch, keyboard, undo, restart and replay.
