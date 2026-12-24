# dsh-session-tidy — 会话整理

一个真实可装的 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件：**一键整理侧栏的会话列表**。

入口常驻在**输入框上方**：点「整理会话」，浮层里预览整理建议，一次应用，整批可撤销。

![会话整理](docs/preview.png)

## 它整理什么

| 规则 | 动作 | 默认 |
|---|---|---|
| **归档空白会话**：从未输入过提示词的会话（投影缓存 `blank` 或 0 轮次且无首条提示词） | 归档，不删除 | ✅ 勾选 |
| **整理标题**：去掉「你是一个/你是一位…」角色设定开头、代码块、URL、换行与截断省略号，压到 30 字以内 | 重命名 | ✅ 勾选 |
| **区分重名**：同名会话只留最近活跃的一个，其余在标题后补「（2）」，不改写内容 | 重命名 | ⬜ 按需勾选 |
| **每个工作区保留最近 N 条**（N 可选 1/3/5/8/12，默认 5；1 = 只留当前会话）：在每个工作区内按最后活动时间排序，排在后面的收进归档 | 归档，不删除 | ✅ 勾选 |
| **归档陈旧会话**：超过 N 天没有活动的会话（1/3/7/14/30/90 天可选，默认 7） | 归档，不删除 | ✅ 勾选 |

安全边界：

- 已归档、已置顶、正在运行（`openStep` 存在）、以及**子代理会话**一律跳过；
- **当前打开的会话与 5 分钟内还在活动的会话不碰**；
- 单次整理最多 40 条改名，其余留到下一批；
- 「保留最近 N 条」只作用于 `workspace.json` 里登记过的工作区，未归属的散会话不碰；
- 每批动作写进 `data/undo.json`，保留最近 5 批，浮层里一键「撤销上次整理」。

## 内容分类归档（v0.2.2）

`dsh-test/06-系统杂项/归档目录/` 是归档会话的**内容分类目录**（按标题 + 首句归类）。

- Host 半边监听 `domain/changed`（workspace 域）：在侧栏点「归档」或「会话整理」归档新会话后，
  自动按标题 + 首句初分，追加 `archive-categories.json`，并重写分类 Markdown 与 `archive-index.csv`；
- 侧栏新增「归档目录」入口（`sidebar.panellist` + `main`）：打开后按分类显示已归档对话的**名称**，
  支持搜索标题 / session ID、按分类筛选；workspace 归档集合变化时自动刷新；
- 空会话不参与分类，也不写进归档目录，继续留在 `~/.dsh/sessions/`；
- 已有 147 条非空归档采用 2026-12-23 用户确认的分类（`method: manual`）；
  自动初分只用于之后的未知归档（`method: auto`），拿不准落到「其他」；
- 改分类：编辑 `06-系统杂项/归档目录/archive-categories.json` 中该 sessionId 的 `category`，
  再运行 `node 06-系统杂项/归档目录/build.mjs`；
- 这一层只写 `06-系统杂项/归档目录/`，不改 `workspace.json`，也不移动会话日志。

## 安装

要求：DeepSeek Harness `>= 0.2.0`（桌面版 0.2.2 核对）、Node `>= 20`。

```sh
# 本地目录（本仓已在 desktop profile 装好这一条）
dsh plugin --profile <profile> add link:/绝对路径/dsh-session-tidy

# 或直接改 profile：package.json 的 dependencies 加 link，bundles 加 dsh-session-tidy
```

装好后**重启一次 DSH Desktop**（Host 半边在启动时加载；只改 Web 半边时刷新页面即可）。

> 桌面版的 profile 由应用独占管理；本仓的安装方式是写 `~/.dsh/profiles/desktop/package.json` 后用 pnpm `link:` 安装，再重启应用。

## 数据来源与隐私

| 数据源 | 用途 |
|---|---|
| `~/.dsh/storages/session_projcache/sessions/*.json` | 标题、首条提示词、轮次、空白标记、最近提示时间 |
| `~/.dsh/storages/workspace.json` | 工作区归属、归档与会话置顶状态 |

- 只读本机文件，不联网、不调用任何模型；
- 标题是**确定性清洗**，不是语义总结——改完长什么样，预览里逐条可见；
- 整理动作的写入只发生在你点「一键整理」之后，且只改标题与归档标记；
  归档分类目录由 workspace 归档变更被动触发更新（只写 `06-系统杂项/归档目录/`，不改宿主状态）。

## 本地 HTTP 接口

Host 半边在 DSH 自带 webServer 上注册同源前缀路由，供 Web 半边调用：

| 路径 | 方法 | 说明 |
|---|---|---|
| `/session-tidy-api/status` | GET | 插件健康状态、缓存状态、上次整理结果 |
| `/session-tidy-api/plan` | GET | 整理建议（`?refresh=1` 跳过 10 秒缓存） |
| `/session-tidy-api/archive-catalog` | GET | 按内容分类的归档目录（标题索引，只读） |
| `/session-tidy-api/apply` | POST | `{batchId?, actions:[{kind:'rename'\|'archive'\|'unarchive', sessionId, title?}]}` |
| `/session-tidy-api/undo` | GET | 撤销账本摘要（最近 5 批） |
| `/session-tidy-api/undo` | POST | 撤销最近一批 |

写操作走宿主服务：`sessionController.rename()` 与 `workspaceRegistry.archiveSession()` / `unarchiveSession()`。

访问控制（DSH >= 0.3）：`webServer.register({ auth: 'required' })` 由宿主做
Host / Origin / 浏览器凭据准入，handler 入口用 `applyPeerGuard(peer, res)`
要求 owner Peer；写操作额外要求 `content-type: application/json` 与
`x-dsh-session-tidy: 1` 头。DSH 0.3 已移除旧的 `connection.requestRejection`，
旧守卫会让所有请求 403（这就是“整理会话 / 归档目录 读取失败 forbidden”的原因）。

## 开发

```bash
cd "03-DSH插件/dsh-session-tidy"
node build.mjs            # 构建 lib/client.js（零依赖，产物可 node --check）
node verify/plan.test.mjs # 规则单测
node verify/routes.test.mjs
node verify/client.test.mjs
node verify/archive-routing.test.mjs
```

改 Host 代码后必须重启 DSH（Node ESM 按 URL 缓存）；只改 `src/runtime/` 时重跑 build 并刷新页面。

诊断通道：插件激活时写 `data/status.json`（phase / dataRoot / 最近 apply / 错误）与 `data/plugin.log`。

## 已知限制

- 不做语义总结：标题只从首条提示词做确定性清洗，长句仍可能偏长；
- 「重名」只补序号，不推断主题；
- 撤销只覆盖最近 5 批，且只有动作执行成功的条目会进账本；
- 改名需要宿主 resume 会话，批量改名会逐条进行（浮层里显示进度，每 6 条一次请求）。
