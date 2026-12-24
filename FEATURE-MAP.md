# Feature Map · dsh-session-tidy

> 给 agent 的共享词汇：用户说左边那句话时，指的是这里的功能。

| 用户可能这样说 | 功能 | 在哪 |
|---|---|---|
| 「侧栏太乱了」「帮我理一理」 | 一键整理：归档空会话、重写被截断/带指令前缀的标题、给重名会话加区分、可选归档陈旧会话 | 输入框上方的「整理会话」常驻按钮 |
| 「先看看要改什么再决定」 | 预览面板：列出所有拟改动，可逐条勾选 | 点击按钮后弹出的浮层 |
| 「刚才那批改错了，撤回去」 | 撤销上一批（保留最近 5 批） | 浮层里的撤销入口 |
| 「归档后自动分到视频/插件这些类别」「归档目录」「查看已归档对话名称」 | 内容分类归档：新归档（侧栏「归档」或一键整理）按标题+首句自动初分，并重写 `06-系统杂项/归档目录/`；空会话不分类。侧栏「归档目录」入口按分类列出已归档对话的**名称**（可搜索/筛选） | `lib/tidy/archive-routing.js`、`src/runtime/tidy.js` 的 `ArchivePanel` → 侧栏入口「归档目录」 |

**注意**：这是**唯一会写宿主状态**的插件——改标题走 `sessionController.rename()`，归档走 `workspaceRegistry.archiveSession()`。

**代码入口**：`lib/`（计划生成与应用）、`lib/tidy/archive-routing.js`（内容分类归档）、`data/undo.json`（撤销记录）、`verify/plan.test.mjs` + `verify/routes.test.mjs` + `verify/archive-routing.test.mjs`。
