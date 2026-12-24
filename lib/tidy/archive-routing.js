/**
 * 会话归档的内容分类目录。
 *
 * 分类是归档的“第二层索引”：DSH 自己的 archivedSessionIds 仍然是唯一
 * 的归档状态；本模块不改 workspace.json，只维护
 * <catalogDir>/archive-categories.json（sessionId → 分类）并生成
 * 按分类排列的 Markdown 目录与 CSV。
 *
 * 已有 147 条非空归档采用 2026-12-23 用户确认的分类（method: manual）。
 * 以后从 DSH 侧栏点「归档」或通过「会话整理」归档的新会话，由
 * classifyArchiveRow() 按标题 + 首句自动初分（method: auto）。
 * 分类错了可以直接改 archive-categories.json 的 category，再运行 build.mjs。
 *
 * 空会话不分类、不写进目录：它们原样留在 ~/.dsh/sessions。
 */

import fsp from 'node:fs/promises';
import path from 'node:path';

import { scanInventory } from './inventory.js';

export const ARCHIVE_CATEGORY_DEFS = Object.freeze([
  { label: '01-视频作品', file: '01-视频作品.md', hint: '视频、短片、分镜、成片' },
  { label: '02-视觉与交互作品', file: '02-视觉与交互作品.md', hint: 'three.js、WebGL、交互与动效' },
  { label: '03-DSH插件', file: '03-DSH插件.md', hint: 'DSH 插件开发、安装、修复' },
  { label: '04-研究笔记', file: '04-研究笔记.md', hint: 'DSH / TUI 评审、方法、审计、论文' },
  { label: '06-系统杂项', file: '06-系统杂项.md', hint: 'DSH 更新、配置、清理、记忆、环境' },
  { label: 'AI 资讯 / 新闻稿', file: 'AI资讯-新闻稿.md', hint: 'AI 动态、模型发布、新闻稿写作' },
  { label: '测试 / 验证型', file: '测试-验证型.md', hint: 'Test、确认、探针、验证请求' },
  { label: '闲聊', file: '闲聊.md', hint: '问候、开放闲聊、自我评价' },
  { label: '其他', file: '其他.md', hint: '不属于上面八类的真实对话' },
]);

export const ARCHIVE_CATEGORY_LABELS = Object.freeze(ARCHIVE_CATEGORY_DEFS.map((item) => item.label));
export const ARCHIVE_ROUTING_FILE = 'archive-categories.json';
export const ARCHIVE_INDEX_CSV = 'archive-index.csv';
export const ARCHIVE_CATALOG_README = 'README.md';
export const ARCHIVE_CATALOG = Object.freeze({
  root: '06-系统杂项/归档目录',
  emptySessionNote: '空会话不分类，原样留在 ~/.dsh/sessions/',
});

const CATEGORY_BY_COMPACT = new Map(
  ARCHIVE_CATEGORY_DEFS.map((item) => [item.label.replace(/\s+/g, ''), item.label])
);

/** 统一 category 的写法；无法识别时返回 null。 */
export function canonicalArchiveCategory(value) {
  const raw = String(value ?? '').trim().replace(/\s+/g, ' ');
  if (CATEGORY_BY_COMPACT.has(raw.replace(/\s+/g, ''))) return CATEGORY_BY_COMPACT.get(raw.replace(/\s+/g, ''));
  for (const item of ARCHIVE_CATEGORY_DEFS) {
    if (item.label === raw) return item.label;
  }
  return null;
}

/** 与 tidy 的空白判定一致：投影 blank，或 0 轮且没有首句。 */
export function isBlankArchiveRow(row) {
  return Boolean(row?.blank) || (Number(row?.turns || 0) === 0 && !String(row?.firstPrompt ?? '').trim());
}

/**
 * 按标题 + 首句给新归档做确定性的初分。
 * 这是启发式，不是模型；已确认的旧归档不受它影响（mapping 里已有 manual 值）。
 */
export function classifyArchiveRow(row) {
  if (isBlankArchiveRow(row)) return null;
  const title = String(row?.title ?? '').trim();
  const first = String(row?.firstPrompt ?? '').slice(0, 1200);
  const tt = title.toLowerCase();
  const text = `${tt}\n${first.toLowerCase()}`;

  // 测试 / 验证型
  if (
    /^\s*test\b|test\s*session|session\s*title|test\s*query|test\s*message|generate session title|session skill command|^\s*test\s*$|^\s*测试\s*$|^\s*确认|^\s*收到|^\s*回复|^\s*请用中文|^\s*只回复|^\s*成功\s*$|^\s*正常\s*$/.test(tt) ||
    /只回复|不要调用任何工具|不调用任何工具|(?:请用|用)中文(?:写|说)一段|pwd|识图|识别图片内容是否|verification request|sweep-ok|alpha-shim|rc-ok|boot-ok|boot confirmation|欢迎语|产品介绍撰写/.test(text)
  ) {
    return '测试 / 验证型';
  }

  // 闲聊
  if (
    /^(?:哈喽|你好|您好|嗨|hi\b|hello\b|早上好|下午好|晚上好|在吗|在么|打招呼|会话问候|什么情况|当前情况|你好\s*[！!。]?)/.test(tt) ||
    /ai\s*理想活动|最想干的事|自我评价|你怎么评价自己|你是谁|在想什么/.test(text)
  ) {
    return '闲聊';
  }

  // “插件与 Skill 的区别”这类比较问题属于研究，不是插件实现会话
  if (/区别|有什么不同|有何不同/.test(tt) && /插件|skill|技能/.test(tt)) return '04-研究笔记';

  // DSH 插件
  if (
    /dsh[\s-]?plugin|dsh插件|dsh 插件|dsh-plugin|dshmarket|session-stats|session-tidy|skin-studio|session-dashboard|vision-toolkit|grok-bot|dsh-plugins|仪表盘|一键整理对话|视觉风格切换|token\s*成本统计|token\s*统计|token统计/.test(tt) ||
    (title.includes('插件') && !/区别|指南|攻略/.test(tt))
  ) {
    return '03-DSH插件';
  }

  // 带明显“研究/评审/指南”语气的标题先于资讯判断
  if (/概览|指南|攻略|区别|评审|审查|审计|论文|研究|分析|调研|评测|复盘|总结|标准|规范|原理|架构|缺点|tui|评分|思路|借鉴/.test(tt)) {
    return '04-研究笔记';
  }

  // AI 资讯 / 新闻稿
  const newsLike = /新闻稿|新闻|资讯|快讯|发布会|会议纪要|独家|报道|开源|模型介绍|模型发布|发布|上线|融资|收购|财报|ai\s*动态|动态整理|预训练|算力|推文|商业|产能|芯片|gpt|openai|anthropic|qwen|deepseek|siri|gemini|claude|grok|豆包|千问|通义|飞书|华为|苹果|网商银行|智象|agnes|mimo|cognition|swe|wevis|step code/;
  if (newsLike.test(text) && !(tt.includes('harness') && (tt.includes('更新') || tt.includes('update')))) {
    return 'AI 资讯 / 新闻稿';
  }
  if (first.length > 600 && (first.includes('\n\n') || first.length > 1000)) return 'AI 资讯 / 新闻稿';

  // 系统维护 / 环境 / 配置
  if (/dsh update|dsh-purge|update agent|升级|更新|安装|配置|设置|清理|整理|终端|定时|计划任务|部署|skill|技能|记忆|文件夹|目录.*(整理|用途)|崩溃|token|用量|消耗|上传|模型名|harness v/.test(tt)) {
    return '06-系统杂项';
  }

  // 视频作品
  if (/视频|短片|分镜|成片|片头|混剪|配音|字幕|remotion/.test(tt)) return '01-视频作品';

  // 视觉与交互作品
  if (/three\.?js|webgl|threejs|鹈鹕|弹幕|statechart|交互|网页|3d|可视化/.test(text)) return '02-视觉与交互作品';

  // 其余研究性线索
  if (/mcp|方案|为什么|深度|计划|策略|设计|渲染|推理|参数/.test(text)) return '04-研究笔记';

  return '其他';
}

export function archiveCategoryFile(label) {
  return ARCHIVE_CATEGORY_DEFS.find((item) => item.label === label)?.file ?? null;
}

function nowIso(now) {
  return new Date(now).toISOString();
}

function shanghaiTime(now) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(now));
}

function dayText(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return '—';
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(ms));
}

function activity(row) {
  return Number.isFinite(row.lastPromptAt) && row.lastPromptAt > 0 ? row.lastPromptAt : Number(row.createdAt) || 0;
}

function byActivity(a, b) {
  return activity(b) - activity(a) || String(a.sessionId).localeCompare(String(b.sessionId));
}

function cell(value) {
  return String(value ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();
}

function csvCell(value) {
  return `"${String(value ?? '').replace(/\r?\n/g, ' ').replace(/"/g, '""')}"`;
}

async function writeAtomic(file, text) {
  const temporary = `${file}.${process.pid}.tmp`;
  try {
    await fsp.writeFile(temporary, text, 'utf8');
    await fsp.rename(temporary, file);
  } finally {
    await fsp.rm(temporary, { force: true });
  }
}

export async function loadArchiveRouting(catalogDir) {
  const file = path.join(catalogDir, ARCHIVE_ROUTING_FILE);
  try {
    const raw = JSON.parse(await fsp.readFile(file, 'utf8'));
    const entries = raw && typeof raw.entries === 'object' && raw.entries !== null ? raw.entries : {};
    return { ...raw, version: 1, entries };
  } catch (error) {
    if (error?.code === 'ENOENT') {
      return { version: 1, updatedAt: null, entries: {} };
    }
    throw error;
  }
}

/**
 * 侧栏「归档目录」面板的只读数据：按分类分组的当前归档会话（只要标题等索引字段，
 * 不读取正文）。空会话不计入分类列表，但会报告总数。
 */
export async function archiveCatalogView({ dataRoot, catalogDir, now = Date.now() }) {
  const [inventory, routing] = await Promise.all([scanInventory(dataRoot), loadArchiveRouting(catalogDir)]);
  const archivedRows = inventory.rows.filter((row) => row.archived);
  const namedRows = archivedRows.filter((row) => !isBlankArchiveRow(row));
  const emptyRows = archivedRows.filter((row) => isBlankArchiveRow(row));
  const groups = new Map(ARCHIVE_CATEGORY_DEFS.map(({ label }) => [label, []]));

  for (const row of namedRows) {
    const entry = routing.entries[row.sessionId];
    const category =
      canonicalArchiveCategory(entry?.category ?? (typeof entry === 'string' ? entry : '')) ?? '其他';
    groups.get(category).push({
      sessionId: row.sessionId,
      title: row.title || '（无标题）',
      createdAt: row.createdAt ?? null,
      lastPromptAt: row.lastPromptAt ?? null,
      turns: row.turns ?? 0,
      cwd: row.cwd ?? '',
      method: typeof entry === 'object' ? entry?.method ?? null : null,
    });
  }
  for (const rows of groups.values()) rows.sort(byActivity);

  return {
    ok: true,
    generatedAt: now,
    updatedAt: routing.updatedAt ?? null,
    totals: {
      archived: archivedRows.length,
      classified: namedRows.length,
      empty: emptyRows.length,
    },
    categories: ARCHIVE_CATEGORY_DEFS.map(({ label, file, hint }) => ({
      label,
      file,
      hint,
      count: groups.get(label).length,
      items: groups.get(label),
    })),
  };
}

/**
 * 扫描当前归档 → 给缺分类的会话自动初分 → 重写分类目录。
 * 不修改 workspace.json，也不动任何会话文件。
 */
export async function reconcileArchiveCatalog({ dataRoot, catalogDir, now = Date.now(), classify = classifyArchiveRow }) {
  const inventory = await scanInventory(dataRoot);
  const archivedRows = inventory.rows.filter((row) => row.archived);
  const namedRows = archivedRows.filter((row) => !isBlankArchiveRow(row));
  const emptyRows = archivedRows.filter((row) => isBlankArchiveRow(row));

  const routing = await loadArchiveRouting(catalogDir);
  await fsp.mkdir(catalogDir, { recursive: true });
  const entries = routing.entries;
  let routingChanged = false;
  let autoClassified = 0;

  for (const row of namedRows) {
    const cached = entries[row.sessionId];
    const category = canonicalArchiveCategory(cached?.category ?? (typeof cached === 'string' ? cached : ''));
    if (cached && category) continue;
    const picked = canonicalArchiveCategory(classify(row)) ?? '其他';
    entries[row.sessionId] = {
      category: picked,
      method: 'auto',
      classifiedAt: nowIso(now),
    };
    routingChanged = true;
    autoClassified += 1;
  }

  if (routingChanged || !routing.updatedAt) {
    routing.version = 1;
    routing.updatedAt = nowIso(now);
    await writeAtomic(
      path.join(catalogDir, ARCHIVE_ROUTING_FILE),
      `${JSON.stringify(routing, null, 2)}\n`
    );
  }

  const groups = new Map(ARCHIVE_CATEGORY_DEFS.map(({ label }) => [label, []]));
  for (const row of namedRows) {
    const entry = entries[row.sessionId];
    const category = canonicalArchiveCategory(entry?.category ?? (typeof entry === 'string' ? entry : '')) ?? '其他';
    groups.get(category).push(row);
  }
  for (const rows of groups.values()) rows.sort(byActivity);

  const counts = Object.fromEntries(ARCHIVE_CATEGORY_DEFS.map(({ label }) => [label, groups.get(label).length]));
  const total = archivedRows.length;
  const classified = namedRows.length;
  const empty = emptyRows.length;
  const stamp = shanghaiTime(now);
  const generatedNote = `生成时间：${stamp}（Asia/Shanghai） · 归档口径：\`~/.dsh/storages/workspace.json\` → \`global.archivedSessionIds\``;

  const tableLines = [
    '| 分类 | 条数 | 文件 |',
    '|---|---:|---|',
    ...ARCHIVE_CATEGORY_DEFS.map(
      ({ label, file }) => `| ${cell(label)} | ${counts[label]} | [${file}](./${file}) |`
    ),
    `| **合计** | **${classified}** | [archive-index.csv](./${ARCHIVE_INDEX_CSV}) |`,
  ];

  const readme = [
    '# dsh-test · 归档目录（按内容分类）',
    '',
    `> ${generatedNote}`,
    '',
    `**${total} 条归档 = ${classified} 条已分类 + ${empty} 条空会话（不分类）**`,
    '',
    '| 分类 | 条数 | 文件 |',
    '|---|---:|---|',
    ...tableLines.slice(2),
    '',
    '空会话（无标题 / 无首句）不参与分类，也不写进本目录；它们原样留在 `~/.dsh/sessions/`。',
    '',
    '## 自动归档',
    '',
    '- 在 DSH 侧栏给会话点「归档」后，`dsh-session-tidy` 的 Host 半边监听 `domain/changed`（workspace 域）。',
    '- 新的归档会话按标题 + 首句自动初分，追加进 `archive-categories.json`，并按分类重写本目录的 Markdown 与 CSV。',
    '- 「会话整理」插件的归档动作走同一个 `workspaceRegistry.archiveSession()`，所以同样触发上面这条链路。',
    '- 自动初分是确定性的关键词规则；拿不准会落到「其他」。要纠正，改 `archive-categories.json` 里对应 sessionId 的 `category`，再运行 `node 06-系统杂项/归档目录/build.mjs`。',
    '',
    '## 文件',
    '',
    '- `README.md`：本页（自动生成）。',
    '- 每个分类一个 `.md`：标题、最后活动、创建时间、session ID。',
    '- `archive-index.csv`：一行一条，含首句，便于检索。',
    '- `archive-categories.json`：分类真相源（可手改 `category`）。',
    '- `build.mjs`：从当前 `~/.dsh` 状态重建本目录。',
    '',
  ].join('\n');

  await fsp.mkdir(catalogDir, { recursive: true });
  await writeAtomic(path.join(catalogDir, ARCHIVE_CATALOG_README), readme);

  for (const { label, file, hint } of ARCHIVE_CATEGORY_DEFS) {
    const rows = groups.get(label);
    const lines = [
      `# ${label} · 归档目录`,
      '',
      `> [← 返回总览](./${ARCHIVE_CATALOG_README}) · ${rows.length} 条 · ${hint}`,
      '>',
      `> ${generatedNote}`,
      '',
      '| # | 标题 | 最后活动 | 创建 | 会话 ID |',
      '|---:|---|---:|---:|---|',
      ...rows.map((row, index) => {
        const id = `\`${row.sessionId}\``;
        return `| ${index + 1} | ${cell(row.title) || '—'} | ${dayText(row.lastPromptAt)} | ${dayText(row.createdAt)} | ${id} |`;
      }),
      '',
    ];
    await writeAtomic(path.join(catalogDir, file), lines.join('\n'));
  }

  const csvRows = [
    ['category', 'title', 'last_active', 'created', 'turns', 'session_id', 'cwd', 'method', 'first_prompt'].map(csvCell).join(','),
  ];
  for (const { label } of ARCHIVE_CATEGORY_DEFS) {
    for (const row of groups.get(label)) {
      const entry = entries[row.sessionId];
      const method = typeof entry === 'object' ? entry?.method ?? '' : '';
      csvRows.push(
        [
          label,
          row.title,
          dayText(row.lastPromptAt),
          dayText(row.createdAt),
          row.turns,
          row.sessionId,
          row.cwd,
          method,
          String(row.firstPrompt ?? '').slice(0, 600),
        ]
          .map(csvCell)
          .join(',')
      );
    }
  }
  await writeAtomic(path.join(catalogDir, ARCHIVE_INDEX_CSV), `${csvRows.join('\n')}\n`);

  return {
    total,
    classified,
    empty,
    autoClassified,
    routingChanged,
    generatedAt: nowIso(now),
    counts,
  };
}
