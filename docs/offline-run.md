# Run the kit offline or air-gapped

The calculators are static HTML, CSS and JavaScript. They load no external scripts, fonts or APIs, so they work with no network once the files are on the machine.

## Tested environment

- Linux, Google Chrome (headless mode), Node.js 24.24.0, Python 3.13.5, git.
- Opening `index.html` directly from disk (`file://`) rendered all seven calculators with their default results: the dropdown listed the six planners and showed "12 of 24" for the VMware migration wave, and the VM spare capacity section showed "Capacity shortfall" for its sample values.
- `python3 -m http.server 8000` served `index.html` and `assets/js/planners.js` with HTTP 200.
- Both Node.js test files passed.

Other modern browsers that open local files should work the same way, but only Chrome on Linux was tested here.

## Option 1: open the file directly

```sh
git clone https://github.com/thomasphall/openshift-architecture-tools.git
cd openshift-architecture-tools
google-chrome index.html
```

On macOS use `open index.html`; on Windows open `index.html` from File Explorer. You can also download the repository as a ZIP from GitHub (**Code > Download ZIP**) instead of cloning.

## Option 2: local web server

Use this if a browser policy blocks local scripts from `file://`.

```sh
cd openshift-architecture-tools
python3 -m http.server 8000
```

Then open <http://localhost:8000/> in a browser on the same machine. Press Ctrl+C to stop the server.

## Preparing an air-gapped laptop

1. On a connected machine, clone the repository or download the ZIP.
2. Copy the whole folder to the laptop (USB drive or internal transfer). Keep the folder structure: `index.html` loads `assets/css/` and `assets/js/` with relative paths.
3. On the laptop, open `index.html` or start the local server as above.
4. Optional: if Node.js is installed, run the formula tests:

```sh
node tools/test-planners.cjs && node tools/test-vm-capacity.cjs
```

Expected output:

```
Six planner models passed.
Capacity example, outage scenarios, CPU and memory limits, rounding, zero demand, and invalid inputs passed.
```

## Saving results offline

**Download estimate** on the dropdown calculators writes a text file to the browser's download folder. It does not need a network connection. The VM spare capacity results are shown on the page; copy them into your notes.
