/**
 * 站点可公开内容的单一事实源。
 *
 * GitHub 项目事实于 2026-12-07 从公开仓库、Release 与 README 核验；
 * 每件公开作品均对应一篇完整的工程案例博客（见 case-studies.ts）。
 */

export const PUBLIC_EVIDENCE_CHECKED_AT = '2026-12-07';

export const SITE_CONFIG = {
  domain: 'me.ccsert.top',
  url: 'https://me.ccsert.top',
  email: 'ccsert@foxmail.com',
} as const;

export const PORTFOLIO_PROFILE = {
  headline: 'Turning complex engineering work into tools people can actually use.',
  tagline: '把复杂的工程工作，做成真正能用的工具。',
  metadata: {
    title: `${SITE_CONFIG.domain}｜开发者工具、AI 辅助工程与自托管系统`,
    description: 'ccsert 的个人站：开发者工具、AI 辅助工程与自托管系统。四个可以直接上手试的开源作品，以及对应的深度工程博客与完整案例。',
  },
  domains: ['Developer tools', 'AI-assisted engineering', 'Self-hosted infrastructure'],
  throughLine: {
    zh: '少让使用者操心，尽量沿用原生协议，让状态看得见；构建通过和交付完成，是两回事。',
    en: 'Keep the operational surface small, integrate at native boundaries, make state visible, and separate a successful build from a verified release.',
  },
  principles: [
    'Small operational surfaces',
    'Native protocol boundaries',
    'Visible, inspectable state',
    'Verifiable releases',
  ],
  workingLoop: ['BUILD', 'VERIFY', 'SHIP', 'IMPROVE'],
} as const;

export interface EvidenceItem {
  label: string;
  value: string;
}

export type PublicProjectStatus = 'active' | 'released';

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  repositoryUrl: string;
  description: string;
  overview: string;
  capabilities: readonly string[];
  status: PublicProjectStatus;
  stage: string;
  stack: readonly string[];
  updated: string;
  evidence: readonly EvidenceItem[];
  /** Unified long-form engineering case study / blog post on this site. */
  caseStudy: string;
}

export const PORTFOLIO_PROJECTS = [
  {
    id: 'PROJ-001',
    slug: 'arka',
    title: 'Arka',
    repositoryUrl: 'https://github.com/ccsert/arka',
    description: '单二进制通用制品库：格式无关的 Go 微内核，原生承接 26 种包协议，平滑替代 Nexus 3。',
    overview: 'Arka 用单个 Go 静态二进制与 PostgreSQL 16 替代动辄数 GB 的 JVM 制品库：格式无关的微内核通过 SPI 接入 26 种包格式，S3 / RustFS / Azure Blob / GCS 与本地文件系统支持零拷贝下载卸载，内嵌 React 19 管理台与独立 Syft + Grype 扫描器，并覆盖无密钥 CI Workload OIDC、OCI 1.1 Referrers、不可变构建晋级、Webhook 2.0 以及 Nexus 3 / Artifactory / Harbor 迁移对账。',
    capabilities: [
      '26 种包格式全部实现 Hosted、Proxy、Group，26/26 官方客户端实测通过，支持 OCI 1.1 Referrers / ORAS',
      '锁、异步任务、Webhook 事务型 Outbox、LISTEN/NOTIFY 与 O(1) 热索引缓存全部收敛在 PostgreSQL 16',
      '支持 S3 / RustFS / Azure Blob / 纯 Go GCS 与 X-Accel-Redirect 零拷贝分发及代际隔离 Blob GC',
      '覆盖无密钥 CI Workload OIDC、不可变构建晋级、SPDX 2.3 许可证门禁与 Nexus 3 / Artifactory / Harbor 迁移',
    ],
    status: 'released',
    stage: 'Release · v1.1.0',
    caseStudy: '/work/arka',
    stack: ['Go', 'PostgreSQL', 'S3 / Azure / GCS', 'React'],
    updated: '2026-12-05',
    evidence: [
      { label: 'Release', value: 'v1.1.0' },
      { label: 'Formats', value: '26 / 26 CLIs verified' },
      { label: 'License', value: 'Apache-2.0' },
    ],
  },
  {
    id: 'PROJ-002',
    slug: 'DocBabel',
    title: 'DocBabel',
    repositoryUrl: 'https://github.com/ccsert/DocBabel',
    description: '基于 BabelDOC 的自托管 PDF 翻译工作台，把任务队列、术语库、模型配置与离线部署整合在一起。',
    overview: '翻译引擎来自 BabelDOC，DocBabel 补齐它外围的一整套团队工作流：多用户与权限隔离、可排队与取消的翻译任务、文件库、自动提取与人工维护的术语表、支持 extra_body 透传的 OpenAI 兼容模型配置、管理后台，以及单容器、Compose 多容器与纯离线部署包三种交付形态。',
    capabilities: [
      '创建、排队、取消与追踪 PDF 翻译任务，译文产物在文件库统一归档下载',
      '支持术语库维护，并可将翻译过程中自动提取的术语沉淀复用',
      'OpenAI 兼容模型配置支持 extra_body 参数透传与多模型切换',
      '提供单容器 All-in-One、Compose 多容器与可预检的离线安装包三种部署形态',
    ],
    status: 'released',
    stage: 'Release · v0.2.0',
    caseStudy: '/work/docbabel',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis'],
    updated: '2026-11-30',
    evidence: [
      { label: 'Release', value: 'v0.2.0' },
      { label: 'Deploy', value: 'All-in-One / Compose / Offline' },
      { label: 'License', value: 'AGPL-3.0' },
    ],
  },
  {
    id: 'PROJ-003',
    slug: 'opencode-review-gitea',
    title: 'OpenCode Gitea Review',
    repositoryUrl: 'https://github.com/ccsert/opencode-review-gitea',
    description: '把 AI 代码审查直接放进 Gitea / Forgejo 的 PR 里，支持草稿模式、增量 diff 与行级回写。',
    overview: '基于 OpenCode 插件体系构建的 Gitea / Forgejo PR 审查工具：既可以在 PR 里评论 /oc 或 /opencode 自动触发 Actions，也可以用外部 Docker 草稿模式在不改目标仓库工作流的前提下，以人工评审者身份保存待编辑草稿；支持增量 diff、结构化问题分类、团队规范清单、6 套审查模板与自定义 LLM 网关接入。',
    capabilities: [
      '支持 /oc、/opencode 自动触发，以及免改仓库的外部 Docker 草稿模式（先审后发）',
      '只读上次审查后的增量 diff，把 BUG / SECURITY / PERFORMANCE 评论精准落到代码行',
      '可加载团队编码规范与 6 套内置审查模板 / 语言清单，输出 approve、request_changes 或 comment',
      '配置隔离在 .opencode-review/ 目录，支持注册 9router、LiteLLM 等自建 OpenAI 兼容网关',
    ],
    status: 'active',
    stage: 'Public repository',
    caseStudy: '/work/opencode-review-gitea',
    stack: ['TypeScript', 'OpenCode', 'Gitea Actions', 'Docker'],
    updated: '2026-11-29',
    evidence: [
      { label: 'Trigger', value: '/oc · /opencode · Draft' },
      { label: 'Review', value: 'Incremental + inline' },
      { label: 'Install', value: 'Docker / source' },
    ],
  },
  {
    id: 'PROJ-004',
    slug: 'omz-pm',
    title: 'omz-pm',
    repositoryUrl: 'https://github.com/ccsert/omz-pm',
    description: '让 Oh My Zsh 的 359 个插件和 144 个主题搜得到、看得懂、能先预览，改坏了也能退回去。',
    overview: '一个用 Rust + Ratatui 写的终端界面与 CLI，编译内置覆盖全部 359 个插件的中文词典、用法指南、别名反查与全文翻译 README，并支持 144 个主题真彩提示符预览与真实子 shell 试穿、插件启动耗时基准测试与幽灵插件清理；每次修改 ~/.zshrc 都严格走 diff 预览 → 确认 → 时间戳备份 → 临时文件原子替换。',
    capabilities: [
      '编译内置 359 个插件中文词典、18 类筛选、别名反查（which）与 TUI 内全文翻译 README 阅读',
      '浏览 144 个主题，支持 print -P 真彩预览与交互式子 shell 实时试穿（退出即还原）',
      '写入 ~/.zshrc 前强制 diff 预览、自动留时间戳备份并原子替换，其余内容逐字节无损保留',
      '内置 omz-pm bench 启动耗时基准与幽灵插件清理，支持 TUI 交互与脚本化 CLI 双模式',
    ],
    status: 'released',
    stage: 'Release · v0.3.0',
    caseStudy: '/work/omz-pm',
    stack: ['Rust', 'Ratatui', 'Zsh', 'CLI / TUI'],
    updated: '2026-09-05',
    evidence: [
      { label: 'Release', value: 'v0.3.0' },
      { label: 'Dictionary', value: '359 plugins · 144 themes' },
      { label: 'Write path', value: 'Diff → backup → atomic' },
    ],
  },
] as const satisfies readonly PortfolioProject[];

/**
 * “最近在做”。非公开工作只写方向，不写项目或单位名称；更新时同步修改月份。
 */
export const NOW = {
  updated: '2026-12',
  items: [
    { kind: '开源', text: 'Arka 持续打磨企业级供应链能力：已完成无密钥 CI Workload OIDC、OCI 1.1 Referrers、GCS 存储池、不可变构建晋级、Webhook 2.0 与 Artifactory / Harbor 迁移。' },
    { kind: '工作', text: '企业 Agent 平台：让任务可靠地执行和回调，中断之后还能接着跑。' },
    { kind: '工作', text: '研发交付流水线：多平台构建，用源码 SHA 和镜像摘要对上每一个版本。' },
  ],
} as const;

export const CAPABILITY_GROUPS = [
  {
    category: '公开作品',
    items: ['Go', 'Rust', 'TypeScript', 'Python'],
    state: 'public',
  },
  {
    category: '产品与服务',
    items: ['React', 'Next.js', 'FastAPI', 'PostgreSQL', 'S3 protocols'],
    state: 'public',
  },
  {
    category: '后端与微服务',
    items: ['Java', 'Spring Boot', 'Spring Cloud', 'MyBatis', 'RESTful / RPC APIs'],
    state: 'toolbox',
  },
  {
    category: '中间件与数据',
    items: ['MySQL', 'Redis', 'Kafka / RocketMQ', 'Nacos', 'Elasticsearch'],
    state: 'toolbox',
  },
  {
    category: '部署与运维',
    items: ['Docker', 'Kubernetes', 'Linux', 'Jenkins', 'Gitea Actions'],
    state: 'toolbox',
  },
  {
    category: '正在研究',
    items: ['RAG & knowledge systems', 'Voice agents', 'Linux & OCI runtime', 'Model gateways'],
    state: 'research',
  },
] as const;

/** Engineering practices behind the tools; shown in the Skills ticker. */
export const ENGINEERING_PRACTICES = [
  ['服务拆分与边界', '接口幂等', '分布式事务', '限流 · 熔断 · 降级', '缓存一致性', '消息可靠投递', '配置中心与服务发现', '分库分表'],
  ['灰度与回滚', '链路追踪', '日志与指标', '容器化交付', 'CI/CD 流水线', '自托管基础设施', '可复现构建', 'AI 辅助工程'],
] as const;

export function getPortfolioProject(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find(project => project.slug === slug);
}
