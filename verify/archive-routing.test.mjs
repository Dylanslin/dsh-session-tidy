/**
 * 归档分类路由单测：纯函数 + 临时 dataRoot 的端到端目录重建。
 * 不读写真实 ~/.dsh 或真实归档目录。
 */
import assert from 'node:assert/strict';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import {
  ARCHIVE_CATEGORY_DEFS,
  archiveCatalogView,
  canonicalArchiveCategory,
  classifyArchiveRow,
  isBlankArchiveRow,
  loadArchiveRouting,
  reconcileArchiveCatalog,
} from '../lib/tidy/archive-routing.js';

const NOW = Date.UTC(2026, 11, 23, 9, 45, 0);

assert.equal(ARCHIVE_CATEGORY_DEFS.length, 9);
assert.equal(new Set(ARCHIVE_CATEGORY_DEFS.map((item) => item.label)).size, 9);
assert.equal(canonicalArchiveCategory('AI资讯/新闻稿'), 'AI 资讯 / 新闻稿');
assert.equal(canonicalArchiveCategory(' 03-DSH插件 '), '03-DSH插件');
assert.equal(canonicalArchiveCategory('不存在的分类'), null);

assert.equal(isBlankArchiveRow({ blank: true, turns: 9, firstPrompt: 'x' }), true);
assert.equal(isBlankArchiveRow({ blank: false, turns: 0, firstPrompt: '' }), true);
assert.equal(isBlankArchiveRow({ blank: false, turns: 1, firstPrompt: '' }), false);

const classifyCases = [
  [{ title: '给团队做一个视频宣传片', firstPrompt: '请制作一个视频短片' }, '01-视频作品'],
  [{ title: '用 Three.js 做鹈鹕骑自行车网页', firstPrompt: '用 three.js 做个网页' }, '02-视觉与交互作品'],
  [{ title: 'dsh 会话仪表盘插件', firstPrompt: '做一个仪表盘插件' }, '03-DSH插件'],
  [{ title: 'dsh-tui的缺点分析', firstPrompt: '你觉得 dsh-tui 的缺点是什么' }, '04-研究笔记'],
  [{ title: '按文件类型整理项目文件夹', firstPrompt: '把文件夹划分类型' }, '06-系统杂项'],
  [{ title: '苹果 Siri AI 助理新闻稿', firstPrompt: '写一条新闻稿' }, 'AI 资讯 / 新闻稿'],
  [{ title: '智象未来发布 HD-V1 视频模型', firstPrompt: '一条模型发布新闻' }, 'AI 资讯 / 新闻稿'],
  [{ title: 'Test（3）', firstPrompt: 'test' }, '测试 / 验证型'],
  [{ title: '哈喽（3）', firstPrompt: '哈喽' }, '闲聊'],
  [{ title: '完全不相关的标题', firstPrompt: '嗯' }, '其他'],
];
for (const [input, expected] of classifyCases) {
  assert.equal(classifyArchiveRow({ blank: false, turns: 1, ...input }), expected, input.title);
}
assert.equal(classifyArchiveRow({ blank: true, turns: 0, firstPrompt: '' }), null);

function projection({ title = '', first = '', blank = false, createdAt = NOW - 100000, lastPromptAt = NOW - 50000 }) {
  return {
    record: {
      identity: { createdAt, cwd: '/tmp/archive-routing-fixture' },
      rows: {
        title: { val: title },
        titleInput: { val: { first: first ? { text: first } : null, count: first ? 1 : 0 } },
        sessionListMetadata: { val: { blank, lastPromptAt: blank ? null : lastPromptAt } },
        sessionStats: { val: { turns: blank ? 0 : 1, steps: 1 } },
        turnOutline: { val: { turns: [] } },
        workingDirectory: { val: '/tmp/archive-routing-fixture' },
      },
    },
  };
}

const temp = await fsp.mkdtemp(path.join(os.tmpdir(), 'dsh-archive-routing-test-'));
try {
  const dataRoot = path.join(temp, 'data');
  const catalogDir = path.join(temp, 'catalog');
  const sessionsDir = path.join(dataRoot, 'storages', 'session_projcache', 'sessions');
  const slugDir = path.join(dataRoot, 'sessions', '--tmp-fixture--');
  await fsp.mkdir(sessionsDir, { recursive: true });
  await fsp.mkdir(slugDir, { recursive: true });

  const fixtures = {
    'test-video': projection({ title: '给团队做一个视频宣传片', first: '请制作一个视频短片' }),
    'test-blank': projection({ blank: true }),
    'test-kind': projection({ title: 'Test（3）', first: 'test' }),
  };
  for (const [key, value] of Object.entries(fixtures)) {
    await fsp.writeFile(path.join(sessionsDir, `session-${key}.json`), JSON.stringify(value));
    await fsp.mkdir(path.join(slugDir, `session-${key}`));
  }
  await fsp.writeFile(
    path.join(dataRoot, 'storages', 'workspace.json'),
    JSON.stringify({
      unit: { name: 'workspace', version: 2 },
      global: { initialized: true, workspaceIds: [], archivedSessionIds: Object.keys(fixtures).map((key) => `session-${key}`), pinnedSessionIds: [] },
      tables: { workspaces: {} },
    })
  );

  const first = await reconcileArchiveCatalog({ dataRoot, catalogDir, now: NOW });
  assert.equal(first.total, 3);
  assert.equal(first.classified, 2);
  assert.equal(first.empty, 1);
  assert.equal(first.autoClassified, 2);
  assert.equal(first.counts['01-视频作品'], 1);
  assert.equal(first.counts['测试 / 验证型'], 1);

  const view = await archiveCatalogView({ dataRoot, catalogDir, now: NOW + 5 });
  assert.equal(view.totals.archived, 3);
  assert.equal(view.totals.classified, 2);
  assert.equal(view.totals.empty, 1);
  const videoGroup = view.categories.find((category) => category.label === '01-视频作品');
  assert.equal(videoGroup.count, 1);
  assert.equal(videoGroup.items[0].title, '给团队做一个视频宣传片');
  assert.equal(view.categories.some((category) => category.items.some((item) => item.sessionId === 'test-blank')), false);

  const routing = await loadArchiveRouting(catalogDir);
  assert.equal(routing.entries['test-video'].category, '01-视频作品');
  assert.equal(routing.entries['test-video'].method, 'auto');
  assert.equal(routing.entries['test-kind'].category, '测试 / 验证型');
  assert.equal(routing.entries['test-blank'], undefined);

  const readme = await fsp.readFile(path.join(catalogDir, 'README.md'), 'utf8');
  assert.match(readme, /3 条归档 = 2 条已分类 \+ 1 条空会话/);
  const csv = await fsp.readFile(path.join(catalogDir, 'archive-index.csv'), 'utf8');
  assert.equal(csv.trimEnd().split('\n').length, 3);
  assert.equal(await fsp.readFile(path.join(catalogDir, '01-视频作品.md'), 'utf8').then((text) => text.includes('给团队做一个视频宣传片')), true);

  // 人工改 mapping 后，再 reconcile 不覆盖 manual 分类
  routing.entries['test-kind'].category = '04-研究笔记';
  routing.entries['test-kind'].method = 'manual';
  await fsp.writeFile(path.join(catalogDir, 'archive-categories.json'), JSON.stringify(routing));
  const second = await reconcileArchiveCatalog({ dataRoot, catalogDir, now: NOW + 1000 });
  assert.equal(second.autoClassified, 0);
  assert.equal(second.counts['04-研究笔记'], 1);
  assert.equal(second.counts['测试 / 验证型'], 0);
  const after = await loadArchiveRouting(catalogDir);
  assert.equal(after.entries['test-kind'].category, '04-研究笔记');
  assert.equal(after.entries['test-kind'].method, 'manual');
} finally {
  await fsp.rm(temp, { recursive: true, force: true });
}

console.log('archive-routing 测试通过');
