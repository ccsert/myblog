import { PORTFOLIO_PROJECTS } from '../content/portfolio';

export type ArchiveKind = 'project';
export type ArchiveFilter = 'all' | ArchiveKind;

export interface ArchiveEntry {
  slug: string;
  number: string;
  kind: ArchiveKind;
  title: string;
  question: string;
  summary: string;
  body: string;
  tags: readonly string[];
  source: string;
  sourceLabel: string;
  caseStudy: string;
  path: string;
  updated: string;
  points: readonly string[];
  perspective: string;
  nextQuestion: string;
  related: readonly string[];
  evidence: readonly { label: string; value: string }[];
}

const PROJECT_ANGLES: Record<string, { question: string; perspective: string; nextQuestion: string; related: string[] }> = {
  'omz-pm': {
    question: '怎样让一个命令行工具，值得放心尝试？',
    perspective: '预览让修改可见，备份让原点可达。把这两件事放在写入之前，试用一个插件或主题就有了清楚的起点与退路。界面带来的信任，最终要由写入路径兑现。',
    nextQuestion: '哪些操作应该先展示结果，再让用户决定是否应用？',
    related: ['arka', 'opencode-review-gitea'],
  },
  'opencode-review-gitea': {
    question: 'AI 读完代码之后，回答应该落在哪里？',
    perspective: '行级评论把反馈留在变更发生的地方。完整与增量 diff 以及外部草稿模式，让审查范围和提交权成为明确的选择，帮助团队在原生 Forge 里自然接纳 AI 反馈。',
    nextQuestion: '当 AI 进入已有工具链，哪些工作习惯值得保留？',
    related: ['DocBabel', 'omz-pm'],
  },
  'arka': {
    question: '支持 26 种包协议，为什么内核里一行格式分支都不写？',
    perspective: 'Arka 把客户端兼容性拆成彻底独立的格式插件，微内核只管仓库、制品、资产、内容寻址字节与策略边界，再由自动化架构测试守住边界。客户端继续沿用原生命令甚至原有 /repository/{repo}/... 路径，迁移时不用重写流水线。',
    nextQuestion: '统一一个基础设施，应该统一外部接口，还是统一内核之下的职责模型？',
    related: ['DocBabel', 'omz-pm'],
  },
  'DocBabel': {
    question: '从一次 PDF 翻译，到一件产品，中间还缺什么？',
    perspective: '翻译能力之外，任务需要排队、取消与追踪，术语需要维护，产物需要保存和下载。把这些环节连接起来，才形成可持续使用的工作流；离线部署还需要可核验的资产集合。',
    nextQuestion: '当核心能力已经可用，哪一段流程最影响实际使用？',
    related: ['arka', 'opencode-review-gitea'],
  },
};

const projectOrder = ['omz-pm', 'DocBabel', 'arka', 'opencode-review-gitea'];

export const ARCHIVE_ENTRIES: ArchiveEntry[] = projectOrder.map((slug, index) => {
  const project = PORTFOLIO_PROJECTS.find(item => item.slug === slug)!;
  const angle = PROJECT_ANGLES[slug];
  return {
    slug,
    number: String(index + 1).padStart(2, '0'),
    kind: 'project' as const,
    title: project.title,
    question: angle.question,
    summary: project.description,
    body: project.overview,
    tags: project.stack,
    source: project.repositoryUrl,
    sourceLabel: '查看项目源码',
    caseStudy: project.caseStudy,
    path: `/home/visitor/projects/${slug}.md`,
    updated: project.updated,
    points: project.capabilities,
    perspective: angle.perspective,
    nextQuestion: angle.nextQuestion,
    related: angle.related,
    evidence: project.evidence,
  };
});

export function findArchiveEntry(slug: string | null | undefined) {
  return ARCHIVE_ENTRIES.find(entry => entry.slug === slug);
}

export function filterArchiveEntries(kind: ArchiveFilter, query: string) {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return ARCHIVE_ENTRIES.filter(entry => {
    if (kind !== 'all' && entry.kind !== kind) return false;
    const text = [entry.title, entry.question, entry.summary, entry.body, ...entry.tags].join(' ').toLocaleLowerCase();
    return terms.every(term => text.includes(term));
  });
}

export function archiveEntryHref(entry: ArchiveEntry) {
  return `#read=${encodeURIComponent(entry.slug)}`;
}

export function archiveEntryFromHash(hash: string) {
  try {
    return hash.startsWith('#read=') ? findArchiveEntry(decodeURIComponent(hash.slice(6))) : undefined;
  } catch { return undefined; }
}

export function archiveTerminalHref(entry: ArchiveEntry) {
  return `/?open=${encodeURIComponent(entry.path)}#workbench`;
}
