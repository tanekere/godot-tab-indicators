const vscode = require('vscode');

let decoration;
let timer;

function cfg() {
  return vscode.workspace.getConfiguration('godotTabs');
}

// Godot's editor/icons/GuiTab.svg (MIT, Godot Engine contributors), used as a mask
// so the colour comes from the theme colour godotTabs.foreground.
const GODOT_TAB_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><path fill="#fff" d="M6 0v8h2V0zM1 0a1 1 0 0 0-.693 1.705L2.6 3.998.307 6.291A1 1 0 0 0 1.72 7.705l3-3a1 1 0 0 0 0-1.414l-3-3A1 1 0 0 0 1 0z"/></svg>';
const MASK_URL = 'url(data:image/svg+xml;base64,' + Buffer.from(GODOT_TAB_SVG).toString('base64') + ')';

function createDecoration() {
  if (decoration) decoration.dispose();
  const c = cfg();
  const size = Math.max(0.2, Math.min(2, Number(c.get('size')) || 0.55));
  // Absolutely positioned with no left offset: the marker sits where the tab
  // starts but takes no width, so indentation and the cursor are unchanged.
  // top:50% + translate centres it vertically in the line.
  const base = 'none; position: absolute; pointer-events: none; top: 50%; transform: translateY(-50%);';

  if (c.get('style') === 'text') {
    decoration = vscode.window.createTextEditorDecorationType({
      before: {
        contentText: c.get('glyph') || '⇥',
        color: new vscode.ThemeColor('godotTabs.foreground'),
        textDecoration: `${base} font-size: ${size * 1.5}em; line-height: 1;`,
      },
    });
    return;
  }

  decoration = vscode.window.createTextEditorDecorationType({
    before: {
      contentText: '',
      width: `${size}em`,
      height: `${size}em`,
      backgroundColor: new vscode.ThemeColor('godotTabs.foreground'),
      textDecoration:
        `${base} margin-left: 0.15em;` +
        ` -webkit-mask: ${MASK_URL} no-repeat center / contain;` +
        ` mask: ${MASK_URL} no-repeat center / contain;`,
    },
  });
}

function update(editor) {
  if (!editor || !decoration) return;
  if (!cfg().get('enabled')) {
    editor.setDecorations(decoration, []);
    return;
  }
  const leadingOnly = cfg().get('leadingOnly');
  const doc = editor.document;
  const ranges = [];
  for (const visible of editor.visibleRanges) {
    const start = Math.max(0, visible.start.line - 20);
    const end = Math.min(doc.lineCount - 1, visible.end.line + 20);
    for (let line = start; line <= end; line++) {
      const text = doc.lineAt(line).text;
      for (let i = 0; i < text.length; i++) {
        const ch = text.charCodeAt(i);
        if (ch === 9) {
          ranges.push(new vscode.Range(line, i, line, i + 1));
        } else if (leadingOnly && ch !== 32) {
          break;
        }
      }
    }
  }
  editor.setDecorations(decoration, ranges);
}

function updateAll() {
  for (const e of vscode.window.visibleTextEditors) update(e);
}

function schedule(editor) {
  clearTimeout(timer);
  timer = setTimeout(() => (editor ? update(editor) : updateAll()), 30);
}

function activate(context) {
  createDecoration();
  updateAll();

  context.subscriptions.push(
    vscode.window.onDidChangeVisibleTextEditors(() => schedule()),
    vscode.window.onDidChangeTextEditorVisibleRanges((e) => schedule(e.textEditor)),
    vscode.workspace.onDidChangeTextDocument((e) => {
      for (const ed of vscode.window.visibleTextEditors) {
        if (ed.document === e.document) schedule(ed);
      }
    }),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('godotTabs')) {
        createDecoration();
        updateAll();
      }
    }),
    vscode.commands.registerCommand('godotTabs.toggle', async () => {
      await cfg().update('enabled', !cfg().get('enabled'), vscode.ConfigurationTarget.Global);
    }),
    { dispose: () => decoration && decoration.dispose() }
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
