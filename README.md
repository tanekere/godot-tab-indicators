# Godot Tab Indicators

Draws Godot's own tab marker icon (chevron + bar) on every tab character, just like Godot's script editor.

![VS Code with Godot Tab Indicators](images/screenshot.png)

![Close-up of the tab markers](images/closeup.png)

<sub>Screenshots: VS Code with editor colours matched to Godot 4.6's Modern theme, JetBrains Mono, and GDScript highlighting from the official godot-tools grammar. The colour theme is not part of this extension.</sub>

## Settings

| Setting | Default | |
| --- | --- | --- |
| `godotTabs.enabled` | `true` | Show the markers. |
| `godotTabs.style` | `"godot"` | `"godot"` for Godot's icon, `"text"` for a character. |
| `godotTabs.glyph` | `"⇥"` | Character used when `style` is `"text"`. |
| `godotTabs.size` | `0.55` | Marker size relative to the editor font (em). |
| `godotTabs.leadingOnly` | `false` | Only mark tabs used for indentation. |

Colour: set `godotTabs.foreground` under `workbench.colorCustomizations` (default `#ffffff33`, Godot's 20% white).

Command: **Godot Tab Indicators: Toggle**.

Set `"editor.renderWhitespace"` to `"none"` or `"selection"` so VS Code's own arrows don't draw on top.

For GDScript files, keep real tabs:

```jsonc
"[gdscript]": {
  "editor.insertSpaces": false,
  "editor.detectIndentation": false
}
```

## Install

Build the `.vsix` (see below), then in VS Code: Extensions panel → `...` → **Install from VSIX…**.

`tab_test.py` is a sample file indented with real tabs for trying it out.

## Build

```sh
npx @vscode/vsce package
```

## Credits

Tab icon from the Godot Engine (MIT licence, Godot Engine contributors).

## Releasing

GitHub Actions builds the `.vsix` on every push and pull request (download it from the run's **Artifacts**).

To release: bump `version` in `package.json`, commit, then push a matching tag:

```sh
git tag v0.2.1 && git push origin v0.2.1
```

That creates a GitHub release with the `.vsix` attached. If the repository has a `VSCE_PAT` secret (VS Code Marketplace token) or `OVSX_PAT` secret (Open VSX token), it also publishes there.
