const {Plugin, MarkdownView, Notice} = require("obsidian");

function edits(s) {
  const result = [];
  const tokens = /^(?:[ \t]*>[ \t]?)*[ \t]*(`{3,}|~{3,})[^\n]*|`+|<!--|\\+[\[(]|\$+/gm;
  const front = /^\uFEFF?---[ \t]*\r?\n[\s\S]*?^(?:---|\.\.\.)[ \t]*\r?$/m.exec(s);
  if (front && !front.index) tokens.lastIndex = front[0].length;
  let m;
  while ((m = tokens.exec(s))) {
    const t = m[0], start = tokens.lastIndex;
    if (m[1]) {
      const f = m[1];
      const end = new RegExp("^(?:[ \\t]*>[ \\t]?)*[ \\t]*" + f[0] + "{" + f.length + ",}[ \\t]*\\r?$","gm");
      end.lastIndex = start;
      if (!end.exec(s)) break;
      tokens.lastIndex = end.lastIndex;
      continue;
    }
    if (t === "<!--") {
      const i = s.indexOf("-->",start);
      if (i < 0) break;
      tokens.lastIndex = i+3;
      continue;
    }
    if (t[0] === "`") {
      const close = new RegExp("(?<!`)" + t + "(?!`)", "g");
      close.lastIndex = start;
      if (close.exec(s)) tokens.lastIndex = close.lastIndex;
      continue;
    }
    if (t[0] === "$") {
      if (s[m.index-1] === "\\") continue;
      const end = t.length === 1 ? /(?=\S)(?:[^$\\\n]|\\[^\n])+\$(?!\$)/y : /(?<!\\)\$\$/g;
      end.lastIndex = start;
      if (end.exec(s)) tokens.lastIndex = end.lastIndex;
      continue;
    }
    const block = t.endsWith("[");
    const tail = t.slice(0,-1) + (block ? "]" : ")");
    const i = s.indexOf(tail,start);
    if (i < 0 || s[i-1] === "\\") continue;
    const raw = s.slice(start,i);
    if (!raw.trim() || /`|\\+[\[(]|\n[ \t]*\r?\n/.test(raw) || (!block && raw.includes("\n"))) continue;
    const d = block ? "$$" : "$";
    tokens.lastIndex = i + tail.length;
    result.push({from:m.index,to:tokens.lastIndex,text:d+raw.replace(/^[ \t]+|[ \t]+$/g,"")+d});
  }
  return result;
}

module.exports = class MathDelimiters extends Plugin {
  onload() {
    const name = "转换当前笔记公式";
    const run = () => {
      const view = this.app.workspace.getActiveViewOfType(MarkdownView);
      if (!view || view.getMode() !== "source") return new Notice("请先打开笔记并切换到编辑模式");
      const editor = view.editor;
      const changes = edits(editor.getValue()).map(({from,to,text}) => ({
        from:editor.offsetToPos(from), to:editor.offsetToPos(to), text
      }));
      if (!changes.length) return new Notice("没有需要转换的公式");
      editor.transaction({changes});
      new Notice("已转换 " + changes.length + " 处公式，可一次撤销");
    };
    this.addRibbonIcon("sigma",name,run);
    this.addCommand({id:"convert-note",name,callback:run});
    this.registerEvent(this.app.workspace.on("editor-menu",menu =>
      menu.addItem(item => item.setTitle(name).setIcon("sigma").onClick(run))));
  }
};
