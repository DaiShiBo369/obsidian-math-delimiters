![Math Delimiters · 复制 AI 对话，公式一键排版](demo.png)

<div align="center">

**[下载插件 ZIP](https://github.com/DaiShiBo369/obsidian-math-delimiters/releases/latest/download/math-delimiters.zip)**　 ·　[安装方法](#安装方法)　 ·　[反馈问题](https://github.com/DaiShiBo369/obsidian-math-delimiters/issues)

One click to fix LaTeX delimiters in AI chats pasted into Obsidian.

</div>

## 昨晚让 AI 讲了 JEPA，今天想好好读一遍

我把整段对话复制到 Obsidian，打开笔记，看到的却是 `\(s_t\)` 和 `\[ s_{t+1}=F(s_t,a_t) \]`。光这一篇就有 **38 处行内公式、80 处独立公式**。

问题出在复制过来的分隔符。AI 给出的 LaTeX 用反斜杠和括号标记公式，Obsidian 则用美元符号。装好插件后，**粘贴对话 → 点击左侧 ∑ → 继续读笔记**。

### 点一次，当前笔记里会改什么？

| 位置 | 从 AI 对话粘贴的文本 | 转换后的 Markdown |
| --- | --- | --- |
| 句子里 | `设状态为 \(s_t\)` | `设状态为 $s_t$` |
| 独立一行 | `\[ E = mc^2 \]` | `$$E = mc^2$$` |

多行公式也可以。比如 AI 在解释预测误差时给出这段文本：

```latex
\[
\mathcal{L} = \frac{1}{N}\sum_{i=1}^{N} \|z_i-\hat{z}_i\|^2
\]
```

转换后，Obsidian 会把它排成这样：

$$
\mathcal{L} = \frac{1}{N}\sum_{i=1}^{N} \|z_i-\hat{z}_i\|^2
$$

## 安装方法

1. [下载 math-delimiters.zip](https://github.com/DaiShiBo369/obsidian-math-delimiters/releases/latest/download/math-delimiters.zip)，解压得到 `math-delimiters` 文件夹。
2. 把文件夹放进笔记库的 `.obsidian/plugins/` 下。确认能找到 `.obsidian/plugins/math-delimiters/main.js`，同级还有 `manifest.json`。
3. 重启 Obsidian，在 **设置 → 第三方插件** 中启用 **公式格式转换**。需要 Obsidian 1.4.0 或更高版本。

## 三种用法

- **鼠标**　打开笔记，切到编辑模式，点击左侧工具栏的 **∑**。
- **右键**　在编辑区右键，选择 **转换当前笔记公式**。
- **键盘**　按 `Ctrl / Cmd + P`，搜索 **转换当前笔记公式**。经常整理 AI 对话的话，可以在设置里给这条命令绑定快捷键。

三个入口都会处理**当前整篇笔记**，即使你选中了部分文字。转换后会提示修改数量，按一次 `Ctrl / Cmd + Z` 即可撤销。

## 哪些内容会保留？

插件在本地运行，无需 API Key，不上传笔记。它会跳过常见的围栏代码块、行内代码、文首 YAML 属性和已有的美元公式。用上面那篇 JEPA 笔记的备份测试，第一次转换 **118** 处，再运行一次改动 **0** 处。

如果 AI 把公式包在三个反引号里，请先移除代码围栏。对于截图、已丢失分隔符的纯文本、含空行或嵌套分隔符的复杂公式，插件无法可靠还原。公式本身的 LaTeX 语法错误也需要手动修正。

---

遇到漏转或误转？欢迎[提交一个最小示例](https://github.com/DaiShiBo369/obsidian-math-delimiters/issues/new)，附上脱敏后的原文和预期结果即可。开发者可在仓库根目录运行 `node test.cjs` 检查转换逻辑。
