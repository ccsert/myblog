/** Editorial explanations of the public capabilities in portfolio.ts, not execution reports. */
export interface ArchiveStory {
  takeaway: string;
  scene: string;
  sceneTitle: string;
  figureTitle: string;
  steps: readonly { title: string; detail: string }[];
  tradeoff: string;
  connections: Readonly<Record<string, string>>;
}

export const ARCHIVE_STORIES: Readonly<Record<string, ArchiveStory>> = {
  'omz-pm': {
    takeaway: '把选择、预览与真正的配置写入分开，让一次尝试有清楚的退路。',
    sceneTitle: '想换一套主题，先看它会改什么。',
    scene: '换终端主题看起来只是换个外观，其实会动到每天都在用的配置。omz-pm 把插件说明、主题试穿和写入前的 diff 放在一条路上，让“喜欢这个效果”和“决定保存”成为两次分开的选择。',
    figureTitle: '从试穿到写入，保留一个可以返回的起点。',
    steps: [
      { title: '理解与试穿', detail: '先读插件用法，再预览主题在终端里的样子。' },
      { title: '核对差异', detail: '写入之前展示 diff，确认配置会怎样变化。' },
      { title: '备份与写入', detail: '保留时间戳备份，再原子替换；需要时可以恢复。' },
    ],
    tradeoff: '多了一步确认，换来的是看得懂的变化和找得回的旧配置。主题再多，写配置的那一下本身也是体验的一部分。',
    connections: {
      'arka': '继续看另一个基础设施工具怎样保留用户熟悉的操作习惯与原生边界。',
      'opencode-review-gitea': '从“写入前先看 diff”，继续看“提交前先审草稿”的安全边界设计。',
    },
  },
  'DocBabel': {
    takeaway: '翻译是核心能力，围绕它的任务状态、术语和产物管理决定了工作流是否连贯。',
    sceneTitle: '一份 PDF 提交之后，还有一整段工作。',
    scene: '用户需要知道任务是在等待、处理中，还是已经可以下载；也需要维护专业术语、取消不再需要的任务。DocBabel 把这些环节和翻译能力连接起来，让文件从提交到交付都有可以追踪的位置。',
    figureTitle: '沿着一份文档，读懂工作台的职责。',
    steps: [
      { title: '准备任务', detail: '配置模型与术语，创建 PDF 翻译任务。' },
      { title: '管理过程', detail: '排队、追踪状态，并在需要时取消任务。' },
      { title: '保存产物', detail: '在文件库管理产物，下载结果并维护术语。' },
    ],
    tradeoff: '自托管意味着部署和资产也得自己管。单容器、Compose 和离线安装包对应不同环境；离线 profile 把“要准备哪些东西”变成一份可以检查的清单。',
    connections: {
      'arka': '从离线部署资产预检，继续看制品内容怎样被存储、扫描与签名验证。',
      'opencode-review-gitea': '同样面向内网自托管与自定义模型网关，看 AI 能力怎样嵌入团队流程。',
    },
  },
  'arka': {
    takeaway: '用格式无关的微内核守住架构边界，把 26 种客户端协议留给插件，把状态和字节各归其位。',
    sceneTitle: '换掉几 GB 的 JVM 制品库，但不让一条 CI 流水线停下来。',
    scene: '镜像、语言包、系统软件源和 AI 模型各有自己的原生客户端。Arka 通过 SPI 插件承接 26 种格式并保留 Nexus 3 的 /repository/{repo}/... 路径约定，用 PostgreSQL 管状态、事务型 Outbox、锁与搜索，用 S3 / RustFS / Azure Blob / GCS 或本地代理卸载保存和分发校验后的字节。',
    figureTitle: '多协议汇入微内核，控制面与字节面各走各的路。',
    steps: [
      { title: '26 种原生协议', detail: 'Maven、npm、PyPI、OCI（含 1.1 Referrers）、Go、Cargo、APT、RPM、Hugging Face 等插件彼此隔离。' },
      { title: '格式无关微内核', detail: '统一处理 Hosted / Proxy / Group、Workload OIDC、构建晋级、SPDX 许可证门禁与多源迁移对账。' },
      { title: '双层落盘与卸载', detail: 'PostgreSQL 负责事务、Webhook Outbox 与 O(1) 热索引；多云对象存储支持代际隔离 GC 与 302 预签名直出。' },
    ],
    tradeoff: '坚持微内核零格式分支与克制的依赖树，靠 archtest 在编译测试期拦截越界依赖；代价是新增协议与企业能力时必须把差异收敛在 SPI 契约里，同时用 26/26 官方 CLI 矩阵和真实切流脚本兜住兼容性。',
    connections: {
      'DocBabel': '继续看另一个自托管系统如何打磨离线交付包与可预检部署路径。',
      'omz-pm': '换一个更小的视角，看命令行工具如何通过差异预览与原子写入建立信任。',
    },
  },
  'opencode-review-gitea': {
    takeaway: '让反馈回到 PR 与具体代码行，审查范围、草稿把关和结论都能被继续处理。',
    sceneTitle: '一句审查请求，最后应落到可以行动的位置。',
    scene: '在 PR 中用 /oc 或 /opencode 发起请求，或用外部 Docker 草稿模式生成待审草稿。这个项目将完整或增量 diff、团队规范清单、行级评论和 review decision 接入已有的 Gitea / Forgejo 流程。',
    figureTitle: '从触发到反馈，始终围绕同一次代码变更。',
    steps: [
      { title: 'PR 内或外部触发', detail: '通过评论命令、Gitea Actions 或免改仓库的外部 Docker 草稿模式进入审查。' },
      { title: '确定范围与规范', detail: '按需读取完整或增量 diff，并加载团队编码规范与语言检查清单。' },
      { title: '提交或草稿把关', detail: '返回行级评论和 approve、request_changes、comment 结论，或存为人工草稿二次编辑。' },
    ],
    tradeoff: '结构化的输出让每条反馈都有位置、有结论，团队可以逐条核对。部署用的是独立 .opencode-review/ 配置，不会碰你已有的 OpenCode 工作区。',
    connections: {
      'DocBabel': '看另一个 AI 辅助工程工具如何适配自定义 OpenAI 兼容网关并融入团队工作流。',
      'omz-pm': '同样强调“给人留退路”，对比草稿审查与配置写入前的 diff 预览。',
    },
  },
};
