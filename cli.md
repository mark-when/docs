# `mw` CLI

`mw` is the Markwhen command line interface.

## Desktop version 1.0.37 and earlier

These releases don’t include the bundled CLI. You can install the [standalone npm package](https://github.com/mark-when/mw#usage) and render a timeline with its original syntax.

```sh
npm install -g @markwhen/mw
mw project.mw timeline.html
```

## Bundled CLI preview

The rest of this guide covers the CLI in upcoming **Ante Meridiem** and **Meridiem** desktop builds. The commands `parse`, `render`, `serve`, `convert` and `check` run without launching the app.

All HTML output is self-contained; JavaScript and CSS are inlined with no external script requests.

### Installation

1. Install a macOS or Windows build of **Ante Meridiem** or **Meridiem** that includes the CLI.
2. Open the Command Palette (`Cmd+P` / `Ctrl+P`) and run **Install 'mw' command in PATH**.

To remove it later, run **Uninstall 'mw' command in PATH** from the Command Palette.

## Conventions

- All data commands write to **`stdout`** by default; pass `-o, --out <path>` to write to a file (parent directories are created automatically).
- Pass `-` as the input path to read from **`stdin`** (supported on `parse`, `render`, `convert`, and `check`).
- Diagnostics and logs are written to `stderr`.
- Exit codes: `0` success, `1` runtime/parse/check error, `2` invalid CLI usage.
- Global flags: `-h, --help`, `-v, --version`, `-q, --quiet`.

## Commands

### `mw parse <file|->`

Parse a `.mw` document and output JSON.

```sh
mw parse project.mw
mw parse project.mw --pretty -o project.json
mw parse project.mw --transformed --sort asc --tag work
cat project.mw | mw parse -
```

| Flag | Description |
| --- | --- |
| `-o, --out <path>` | Write output to a file instead of `stdout` |
| `--pretty` | Pretty-print JSON |
| `--transformed` | Include `{ parsed, transformed, colorMap }` |
| `--sort <none\|asc\|desc>` | Sort events chronologically (`asc`) or reverse chronologically (`desc`) |
| `--tag <name>` | Filter by tag (repeatable) |
| `--untagged` | Include untagged events when filtering by `--tag` |

### `mw render <file|->`

Render a `.mw` document to self-contained HTML (default), JSON, or iCalendar (`.ics`).

```sh
mw render project.mw -o timeline.html
mw render project.mw --view calendar --theme dark -o calendar.html
mw render project.mw --view resume -o resume.html
mw render project.mw --view ./custom-view.html -o custom.html
mw render project.mw --format ics -o calendar.ics
```

| Flag | Description |
| --- | --- |
| `--view <timeline\|calendar\|resume\|path>` | View to render (defaults to `header.preferredView` or `timeline`); accepts a custom HTML template path |
| `--format <html\|json\|ics>` | Output format (default: `html`) |
| `-o, --out <path>` | Write output to a file instead of `stdout` |
| `--theme <light\|dark>` | Initial theme for rendered views (default: `light`) |
| `--title <string>` | Override HTML `<title>` |
| `--favicon <url>` | Inject `<link rel="icon">` |
| `--sort <none\|asc\|desc>` | Sort events before rendering |
| `--tag <name>` | Filter by tag (repeatable) |
| `--untagged` | Include untagged events when filtering by `--tag` |

### `mw serve <file>`

Start a local single-port HTTP + WebSocket live-reload preview server for `<file>`.

```sh
mw serve project.mw
mw serve project.mw --view calendar --port 4000 --open
```

| Flag | Description |
| --- | --- |
| `--view <timeline\|calendar\|resume\|path>` | View to serve (defaults to `header.preferredView` or `timeline`) |
| `--port <number>` | Port to listen on (default: `3000`, `0` for an ephemeral port) |
| `--host <address>` | Bind address (default: `127.0.0.1`) |
| `--theme <light\|dark>` | Theme mode |
| `--open` | Open the preview URL in your default browser |
| `--sort`, `--tag`, `--untagged` | Filter/sort events before serving |

### `mw convert <file|->`

Convert between iCalendar (`.ics`/`.ical`) and Markwhen (`.mw`).

```sh
mw convert calendar.ics -o calendar.mw
mw convert project.mw -o project.ics
cat calendar.ics | mw convert - --from ics --to mw
```

| Flag | Description |
| --- | --- |
| `--from <ics\|mw>` | Input format (inferred from file extension when omitted) |
| `--to <mw\|ics>` | Output format (inferred from `--from` when omitted) |
| `-o, --out <path>` | Write output to a file instead of `stdout` |

### `mw check <file|->`

Validate a `.mw` document and report parser diagnostics (exits `1` if errors are found).

```sh
mw check project.mw
mw check project.mw --json
```

### `mw open [path...]`

Open one or more local files in Ante Meridiem (or Meridiem), launching the app if it is not already running.

```sh
mw open project.mw
mw open roadmap.mw notes.md
```
