# Ten Tide

A ten-second tide is carrying the crabs out to sea. Rescue them in the order they wash up.

[Open Ten Tide](https://winterlabs.srv1165436.hstgr.cloud/ten-tide/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/ten-tide/watch.html) · [Read the project notes](projects/ten-tide/README.md)

[![Ten Tide film poster](projects/ten-tide/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/ten-tide/watch.html)

Built for [Slapjam #4 · 10 Seconds](https://itch.io/jam/slapjam-ai-4). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/ten-tide/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/ten-tide/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py ten-tide
```

To test the hosted app and film playback, run `python test/flows.py ten-tide --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/ten-tide/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/projects/ten-tide/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/motion/ten-tide) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/ten-tide.mp4). The film’s SHA-256 digest is `47d6b9fd689f217de85b2898b2f6e696a21a578621fa58aec512b8cc8226b618`.
