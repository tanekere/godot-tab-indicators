# Godot Tab Indicators

Draws Godot's own tab marker icon (chevron + bar) on every tab character, like Godot's script editor.

Settings (`godotTabs.*`): `enabled`, `style` (`godot` icon or `text`), `glyph` (for text style), `size`, `leadingOnly`.
Colour: set `godotTabs.foreground` under `workbench.colorCustomizations` (default `#ffffff33`, Godot's 20% white).
Command: **Godot Tab Indicators: Toggle**.

Set `"editor.renderWhitespace"` to `"none"` or `"selection"` so VS Code's own arrows don't overlap.

Tab icon from the Godot Engine (MIT licence, Godot Engine contributors).

## Install

Download the `.vsix` from [Releases](https://github.com/tanekere/godot-tab-indicators/releases), then in VS Code: Extensions panel → `...` → **Install from VSIX…**.

`tab_test.py` is a sample file indented with real tabs for trying it out.

## Build

```sh
npx @vscode/vsce package
```
