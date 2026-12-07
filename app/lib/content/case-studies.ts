import { SITE_CONFIG } from './portfolio';

export interface CaseStudySourceLink {
  label: string;
  href: string;
}

export interface CaseStudyContrast {
  kind: 'before' | 'after';
  eyebrow: string;
  title: string;
  points: readonly string[];
}

export interface CaseStudyDiagramNode {
  kind: 'client' | 'gateway' | 'control' | 'bytes';
  eyebrow: string;
  name: string;
  points: readonly string[];
}

export interface CaseStudyDecision {
  index: string;
  title: string;
  choice: string;
  gaveUp: string;
  why: string;
  sources: readonly CaseStudySourceLink[];
}

export interface CaseStudyReflection {
  index: string;
  domain: string;
  title: string;
  whyNow: string;
  hardEdge: string;
  principle: string;
  sources: readonly CaseStudySourceLink[];
}

export interface CaseStudyImplementation {
  index: string;
  title: string;
  problem: string;
  approach: string;
  cost: string;
  sources: readonly CaseStudySourceLink[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  note: string;
}

export interface CaseStudyGate {
  label: string;
  body: string;
}

export interface CaseStudyLinkGroup {
  title: string;
  links: readonly {
    label: string;
    href: string;
    external: boolean;
  }[];
}

export interface CaseStudyPost {
  slug: string;
  projectSlug: string;
  href: string;
  projectName: string;
  shortTitle: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  pageTitle: string;
  pageDescription: string;
  eyebrow: string;
  title: string;
  lede: string;
  summary: string;
  accentColor: string;
  accentColorLight: string;
  cover: {
    src: string;
    alt: string;
    caption: string;
  };
  repoUrl: string;
  docsUrl?: string;
  playHref: string;
  metaItems: readonly { label: string; value: string }[];
  stackItems: readonly string[];
  problem: {
    paragraphs: readonly string[];
    contrasts: readonly CaseStudyContrast[];
  };
  architecture: {
    intro: string;
    ariaLabel: string;
    ingress: CaseStudyDiagramNode;
    core: CaseStudyDiagramNode;
    outputs: readonly [CaseStudyDiagramNode, CaseStudyDiagramNode];
    note: string;
  };
  constraints: {
    intro: string;
    sourceLink?: CaseStudySourceLink;
    items: readonly { index: string; title: string; body: string }[];
  };
  decisions: {
    intro: string;
    items: readonly CaseStudyDecision[];
  };
  reflections: {
    sectionTitle: string;
    tocLabel: string;
    intro: string;
    items: readonly CaseStudyReflection[];
  };
  implementations: {
    intro: string;
    items: readonly CaseStudyImplementation[];
  };
  verification: {
    intro: string;
    metrics: readonly CaseStudyMetric[];
    highlights: readonly string[];
    gatesIntro: string;
    gates: readonly CaseStudyGate[];
    closingNote: string;
  };
  status: {
    boundaries: readonly string[];
    closingNote: string;
    closingLink?: CaseStudySourceLink;
  };
  linkGroups: readonly CaseStudyLinkGroup[];
  tocNote: string;
}

export const CASE_STUDIES: readonly CaseStudyPost[] = [
  {
    slug: 'arka',
    projectSlug: 'arka',
    href: '/work/arka',
    projectName: 'Arka',
    shortTitle: 'Arka：用 Go 微内核接住 26 种制品协议',
    category: '系统架构 · 通用制品库',
    publishedAt: '2026-12-07',
    readingTime: '12 min',
    pageTitle: `Arka 案例：用格式无关的 Go 微内核接住 26 种制品协议｜${SITE_CONFIG.domain}`,
    pageDescription:
      'Arka 是一个公开的 Go 通用制品库，面向平滑替代 Sonatype Nexus Repository 3：PostgreSQL 16 管状态、Outbox 与检索，S3 / RustFS / Azure Blob / GCS / 本地代理卸载管字节，26 种包格式以隔离插件接入并通过官方 CLI 矩阵。这篇案例记录它的约束、架构决策、近期企业级能力演进的思考以及可复现验证。',
    eyebrow: '// BLOG · CASE STUDY · ARKA',
    title: '用格式无关的 Go 微内核接住 26 种制品协议',
    lede:
      'Arka 是一个采用洁净室方式实现的云原生通用制品库，目标是平滑替代动辄占用数 GB 内存的 Sonatype Nexus Repository 3。它用单个 Go 二进制、PostgreSQL 16 与四后端零拷贝对象存储承接 26 种原生包协议，并逐步补齐无密钥 CI 联邦、不可变构建晋级、OCI 1.1 Referrers、许可证门禁、Webhook 2.0 与多源迁移对账。',
    summary:
      '单个 Go 静态二进制 + PostgreSQL 16 + 四后端零拷贝存储承接 26 种原生协议，并在零新增外部 Go 依赖红线下演进出 Workload OIDC、不可变构建晋级、OCI 1.1 Referrers 与 Webhook 2.0。',
    accentColor: '#f4f1e9',
    accentColorLight: '#6b7466',
    cover: {
      src: '/projects/arka/cover.jpg',
      alt: 'Arka 封面：多条协议流汇入极简拱门，再分流到数据库与对象存储块',
      caption: '26 NATIVE PROTOCOLS → FORMAT-AGNOSTIC KERNEL → PG 16 CONTROL PLANE + ZERO-COPY BLOB POOLS',
    },
    repoUrl: 'https://github.com/ccsert/arka',
    docsUrl: 'https://ccsert.github.io/arka/zh-CN/',
    playHref: '/archive#play=arka',
    metaItems: [
      { label: 'Status', value: 'Open Source · GA' },
      { label: 'Formats', value: '26 / 26 CLIs' },
      { label: 'Footprint', value: '35 MiB Idle RSS' },
      { label: 'Storage', value: 'S3 · Azure · GCS · FS' },
      { label: 'License', value: 'Apache-2.0' },
    ],
    stackItems: [
      'Go',
      'PostgreSQL 16',
      'S3 / RustFS / Azure / GCS',
      'React 19 Console',
      'OpenAPI 3.1',
      'Syft + Grype',
    ],
    problem: {
      paragraphs: [
        '通用制品库真正难驯服的地方，往往不在协议本身，而在「膨胀的运行时」和「脆弱的迁移成本」。',
        '传统 JVM 制品库常驻就要吃掉 4–8 GB 内存，升级和冷启动沉重；而另起炉灶重写一个仓库时，团队又容易陷入两种极端：要么为了覆盖更多生态在核心代码和数据库里写满格式特判，最后演变成难以维护的大泥球；要么堆进 Redis、MQ、Elasticsearch 一整套中间件，顺带把所有现有 CI 流水线的仓库地址全部推翻重来。',
        'Arka 想验证的是另一条路径：能不能只保留单个 Go 二进制 + PostgreSQL 16 + 对象存储，用严格隔离的 SPI 插件承接 26 种原生包格式，同时原生兼容 /repository/{repo}/... 路径，让存量制品库能够带着校验凭证平滑切流，并在不把系统做成分布式大拼盘的前提下，一路演化出企业级的供应链治理与交付血缘能力？',
      ],
      contrasts: [
        {
          kind: 'before',
          eyebrow: '常见痛点 · 传统制品库或草率重写',
          title: '重运行时、紧耦合、切流风险高',
          points: [
            'JVM 常驻动辄占用 4–8 GB 内存，升级与冷启动沉重，小规模团队维护成本过高。',
            '为了支持多格式在核心层堆满 if / switch 分支与格式专表，或者外挂 Redis、MQ、ES 整套中间件。',
            '存量迁移缺少校验闭环，权限规则静默丢失，业务团队被迫重写所有 CI 流水线地址。',
          ],
        },
        {
          kind: 'after',
          eyebrow: 'Arka 的收敛路径 · 微内核 + 单一状态层',
          title: '35 MiB 单二进制、边界可检验、平滑接管',
          points: [
            '单个 Go 静态二进制 + PostgreSQL 16 + 对象存储，副本完全无状态，扩容和排障表面积极小。',
            '26 种协议全部收敛在隔离的 SPI 插件中，34 份 SQL 迁移零格式枚举，靠 AST 架构测试自动守门。',
            '数据面原生兼容 /repository/{repo}/... 与 /v2/*，内置 Nexus 3 / Artifactory / Harbor 迁移对账闭环。',
          ],
        },
      ],
    },
    architecture: {
      intro:
        '整套系统刻意收口在三层清晰边界之内：无状态微内核只负责协议路由、权限策略与业务编排，PostgreSQL 16 承担唯一权威状态与协调，对象存储和隔离扫描边车分别承接大字节直出与高波动计算。',
      ariaLabel: '26 种原生客户端与无密钥 CI 经由 Arka 无状态微内核访问 PostgreSQL 16 控制面、四后端对象存储字节面与隔离扫描边车',
      ingress: {
        kind: 'client',
        eyebrow: 'INGRESS · 入口层',
        name: '26 种原生客户端 & CI',
        points: [
          '/repository/* · /v2/*（含 OCI 1.1 Referrers / ORAS）',
          'Maven · npm · PyPI · Go · Cargo · APT · RPM · HF · …',
          'Keyless Workload OIDC · Console · arkactl · 可选 Nexus REST',
        ],
      },
      core: {
        kind: 'gateway',
        eyebrow: 'KERNEL · 单个 Go 静态二进制',
        name: 'Arka Micro-Kernel',
        points: [
          '26 Format SPI · Hosted / Proxy / Group',
          'RBAC / Portable CSEL · SPDX 2.3 许可证门禁',
          'Custom Properties · Builds & 不可变晋级',
          'Migration SPI（Nexus 3 / Artifactory / Harbor）· Webhook 2.0',
        ],
      },
      outputs: [
        {
          kind: 'control',
          eyebrow: 'STATE · 权威控制面与协调层',
          name: 'PostgreSQL 16',
          points: [
            '34 份格式无关迁移 · pg_trgm 检索 · O(1) 热索引修订',
            'SKIP LOCKED 任务队列 / Webhook Outbox · LISTEN/NOTIFY',
          ],
        },
        {
          kind: 'bytes',
          eyebrow: 'DATA PLANE · 零拷贝字节面 & 隔离边车',
          name: 'S3 / RustFS · Azure · GCS · FS',
          points: [
            'SHA-256 代际隔离 GC · backend_identity · 302 预签名 / X-Accel',
            '旁路零出网边车：arka-scanner（Syft SBOM + Grype 离线库）',
          ],
        },
      ],
      note: 'Arka 副本本身完全无状态：事务、分布式租约、Webhook Outbox 与检索全部留在 PostgreSQL 16，已校验的不可变字节由对象存储或可信代理零拷贝直出。',
    },
    constraints: {
      intro: '动手之前先把不可妥协的工程红线写进工程宪法，再交给自动化架构测试在每次提交时盯着执行。',
      sourceLink: { label: 'AGENTS.md', href: 'https://github.com/ccsert/arka/blob/main/AGENTS.md' },
      items: [
        {
          index: '01',
          title: '格式无关的微内核，由自动化测试强制守护',
          body: 'internal/core、internal/protocol、internal/httpapi 与 internal/store/postgres 严禁出现 switch repo.Format 或硬编码格式名；26 种格式插件完全自包含，不能互引也不能直接碰数据库。这组红线由 internal/archtest 对 Go AST 和 Console TypeScript AST 自动检查。',
        },
        {
          index: '02',
          title: 'PostgreSQL 16 是唯一的持久状态与协调层',
          body: '仓库、制品、资产、构建血缘、自定义属性、RBAC / Portable CSEL 权限、保留策略、分布式租约、事务型 Outbox / 异步队列（FOR UPDATE SKIP LOCKED）、跨副本失效通知（LISTEN/NOTIFY）与 trigram 检索，全部收敛在单一 pgxpool 上，没有 Redis、Kafka 或 Elasticsearch，也没有平行 MemoryStore。',
        },
        {
          index: '03',
          title: '字节不经过应用堆，尽可能零拷贝直出',
          body: '上传侧单遍流式计算 SHA-256 / SHA-1 / MD5 并按代际隔离去重落盘，下载侧按存储后端分别支持 S3 / RustFS 302 预签名重定向、Azure Blob、Google Cloud Storage（GCS V4 预签名）与本地文件系统 X-Accel-Redirect / X-Sendfile 卸载，同时保留完整的鉴权、审计与 206 Range / 304 ETag 语义。',
        },
        {
          index: '04',
          title: '代码优先的单一 API 契约（/api/v1）',
          body: '所有管理与认证接口通过 Huma v2 注册在 /api/v1，Go 结构体即单一真相源，自动导出 OpenAPI 3.1，同时生成 Go SDK（pkg/client）、arkactl CLI 与前端 TypeScript + Zod SDK，CI 检查生成物零漂移。',
        },
        {
          index: '05',
          title: '面向真实存量环境的平滑切流，而非说服团队重造流水线',
          body: '数据面原生挂载 /repository/{repo}/... 与 /v2/*，可选开启 12 条受控白名单路由的 Nexus 3 REST 兼容适配器；通过统一 MigrationSource SPI 支持 Nexus 3、Artifactory、Harbor 与 Arka 源端预检、断点 SHA-256 同步、单项重试与切流门禁。',
        },
      ],
    },
    decisions: {
      intro: '每张卡片只写三件事：选了什么、放弃了什么、为什么这样选。',
      items: [
        {
          index: 'D1',
          title: '用 SPI 插件隔离 26 种格式，不改核心表结构',
          choice:
            '每个包生态实现 spi.FormatDriver，在 cmd/arka/main.go 一行注册；PostgreSQL 迁移里禁止 CHECK (format IN (...)) 或按格式分表，由 34 个顺序嵌入式迁移统一建模。',
          gaveUp: '按格式建专用表、在核心服务里按格式写特判分支。',
          why: '每新增一种协议只需 3–4 个文件，不会引发核心层和前端管理台的散弹式修改；从最早 9 种核心格式一路扩到 26 种（含 APT、RPM、NuGet、Helm、Hugging Face、Terraform、Swift、OHPM 等），微内核与表结构始终保持稳定。',
          sources: [
            { label: 'AGENTS.md', href: 'https://github.com/ccsert/arka/blob/main/AGENTS.md' },
            { label: 'docs/ARCHITECTURE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/ARCHITECTURE.md' },
          ],
        },
        {
          index: 'D2',
          title: '把控制面、队列、Outbox 与检索全部交给 PostgreSQL 16',
          choice:
            '会话级 pg_advisory_lock 串行迁移与维护任务，FOR UPDATE SKIP LOCKED 驱动多副本异步 Worker 与 Webhook Outbox，LISTEN/NOTIFY 广播策略与缓存失效，pg_trgm + 物化增量统计支撑百万资产检索。',
          gaveUp: '外挂 Redis、独立消息队列、搜索引擎和旁路缓存集群。',
          why: '部署和排障表面积直接降到「无状态 Go 副本 + PostgreSQL + 对象存储」。即使丢了一条通知，持久任务表、策略版本号与租约心跳依然能兜底恢复；100 万资产规模下低频搜索实测 p95 3.96 ms。',
          sources: [
            { label: 'docs/PERFORMANCE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md' },
            { label: 'docs/OPERATIONS.md', href: 'https://github.com/ccsert/arka/blob/main/docs/OPERATIONS.md' },
          ],
        },
        {
          index: 'D3',
          title: '扫描器独立成零出网边车（arka-scanner）',
          choice:
            '通过 EventBus 触发异步扫描任务，把 Syft SBOM 生成与 Grype 离线漏洞匹配拆进独立容器 arka-scanner，配合只读漏洞库 PVC、双阶段自动轮换、零出网 NetworkPolicy 和并发/磁盘背压保护；Group 成员之间按 SHA-256 复用扫描证据。',
          gaveUp: '在主服务进程里直接执行外部扫描工具或在线拉取漏洞库。',
          why: '解包和漏洞扫描是 CPU、内存和临时磁盘波动最大的环节，拆成独立边车能守住主服务 ~35–51 MiB 的低内存水位；离线只读库和默认拒绝（fail-closed）隔离也更贴合内网合规环境。',
          sources: [
            { label: 'docs/zh-CN/guides/scanner.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/guides/scanner.md' },
            { label: 'docs/zh-CN/security-and-governance.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/security-and-governance.md' },
          ],
        },
        {
          index: 'D4',
          title: '原生兼容 /repository/{repo}/... + 多源迁移 SPI',
          choice:
            '数据面直接沿用 /repository/{repo}/... 与 /v2/* 路径语义，受控白名单适配器 internal/compat/nexus3 默认关闭；同时把迁移抽象成 MigrationSource SPI，统一承接 Nexus 3、Artifactory、Harbor 与 Arka 互迁。',
          gaveUp: '全量复刻 Nexus 3 私有 Groovy/管理 API，或把迁移逻辑硬编码成一次性脚本。',
          why: '绝大部分流水线只需切换域名即可继续工作；把历史 REST 兼容收口成可审计薄层，再把源端差异隔离到迁移驱动里，既不污染 /api/v1，也能复用到 Artifactory 和 Harbor 切换场景。',
          sources: [
            { label: 'docs/zh-CN/migration-nexus3.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/migration-nexus3.md' },
            { label: 'ADR 0001', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/adr/0001-nexus3-compat-adapter.md' },
          ],
        },
        {
          index: 'D5',
          title: '发行制品与离线验签一并纳入自动化门禁',
          choice:
            'Release 流水线同步产出血统一致的 arka 主镜像、arka-scanner 边车镜像、OCI Helm Chart、服务端与独立 arkactl 归档，并附带 release-manifest.json、SHA256SUMS.txt 与 Sigstore Cosign 3 离线验签脚本。',
          gaveUp: '只推二进制不签章、把构建通过等同于可交付。',
          why: '一个主打供应链扫描、许可证门禁与签名校验的制品库，自身的发布链路也应该经得起纯断网环境的独立校验。',
          sources: [
            { label: 'docs/zh-CN/release-verification.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/release-verification.md' },
            { label: 'docs/API_STABILITY.md', href: 'https://github.com/ccsert/arka/blob/main/docs/API_STABILITY.md' },
          ],
        },
        {
          index: 'D6',
          title: '企业级能力扩张坚持「零新增 Go 依赖」与 Fail-Closed',
          choice:
            '进入 GA 后的企业级能力（Workload OIDC、OCI 1.1 Referrers、纯 Go GCS 驱动、SPDX 2.3 引擎、Webhook 2.0、Artifactory/Harbor 迁移）全部基于标准库与现有 13 个直接依赖实现，所有安全与配额边界默认拒绝。',
          gaveUp: '每加一个云驱动或合规特性就引入整套第三方重型 SDK，或对异常配置采取静默放行。',
          why: '依赖树越克制，安全审计、离线构建和镜像体积越可控；宁可在配置缺失、云元数据 SSRF 或策略越界时明确报错，也绝不留下静默绕过的隐性漏洞。',
          sources: [
            { label: 'CHANGELOG.md', href: 'https://github.com/ccsert/arka/blob/main/CHANGELOG.md' },
            { label: 'docs/ROADMAP.md', href: 'https://github.com/ccsert/arka/blob/main/docs/ROADMAP.md' },
          ],
        },
      ],
    },
    reflections: {
      sectionTitle: '近期演进思考',
      tocLabel: '近期演进思考',
      intro:
        '完成 26 种格式原生矩阵和 GA 基线之后，Arka 真正面临的考验从「能不能跑通协议」变成了「能不能接住企业级供应链、多云存储与长期演进的复杂度」。下面六条记录了最近一轮能力更新背后最关键的取舍与反思——它们都在零新增外部 Go 依赖、核心层零格式分支的红线内完成。',
      items: [
        {
          index: 'R1',
          domain: '无密钥身份联邦',
          title: 'CI Workload OIDC：为什么必须把静态 Token 从流水线拿掉',
          whyNow:
            '早期版本已经提供了带 read/write/admin 作用域上限的长期 API Token，但在真实多团队 CI/CD 里，静态密钥依然是隐患重灾区：需要人工轮换、容易在不同流水线间复制粘贴，一旦泄漏很难界定最小影响面。用 GitHub Actions、GitLab CI 或 Kubernetes ServiceAccount 的短生命周期 OIDC JWT 现场换取短期受限令牌（TTL ≤ 3600s），才能真正做到零静态密钥。',
          hardEdge:
            '真正棘手的不是验签 JWT，而是防止「联邦换票接口」本身变成攻击面或性能瓶颈：不能允许宽泛的通配符信任策略，必须强制具体身份声明约束；拉取外部 OIDC Discovery / JWKS 必须做拨号级 IP 固定防 SSRF 与 singleflight 合并；换出的短期令牌必须与个人 /api/v1/tokens 隔离，且高频 CI 换票绝不能触发全局 RBAC 缓存失效风暴；一旦停用或删除信任提供方，已签发令牌要立刻全部失效。',
          principle: '无密钥联邦不是为了省事，而是把「凭证生命周期」绑定到一次具体的构建执行上，并让信任边界可瞬时吊销。',
          sources: [
            { label: '安全治理与 Workload OIDC', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/security-and-governance.md' },
            { label: 'CHANGELOG (0032)', href: 'https://github.com/ccsert/arka/blob/main/CHANGELOG.md' },
          ],
        },
        {
          index: 'R2',
          domain: '制品血缘与不可变晋级',
          title: 'Custom Properties + Builds & Promotion：制品库不该只是文件桶',
          whyNow:
            '只做上传和下载时，团队跨 dev → staging → prod 环境往往会重新打包，导致线上跑的制品和通过测试的并不是同一个 SHA-256。补上格式无关的自定义属性（?property=key=value 检索）、Build Info 血缘记录与不可变构建晋级（POST /api/v1/builds/{id}/promote）后，Arka 才从「包存储」跨进「可审计的软件交付账本」。',
          hardEdge:
            '不可变晋级在实现上藏着三道暗坑：同存储池晋级必须做到零拷贝元数据引用，跨池晋级则要带写意向租约原子提交，避免半截晋级；晋级前默认开启漏洞隔离与 SPDX 许可证门禁，并提供 Dry-Run 预览让发布人先看到阻断项；最容易忽略的是配额临界点——晋级触发 HTTP 507 拦截的同时，像 npm 这类需要重新合成 packument 索引的格式，必须在紧配额下依然保证元数据一致性。',
          principle: '「一次构建，到处晋级」成立的前提是：晋级操作本身原子、可预演、受安全门禁约束，并且绝不破坏目标仓的协议索引。',
          sources: [
            { label: 'ROADMAP & v1.1 演进', href: 'https://github.com/ccsert/arka/blob/main/docs/ROADMAP.md' },
            { label: 'CHANGELOG (0033)', href: 'https://github.com/ccsert/arka/blob/main/CHANGELOG.md' },
          ],
        },
        {
          index: 'R3',
          domain: '内生供应链证据',
          title: 'OCI 1.1 Referrers / ORAS 与纯 Go SPDX 2.3 许可证门禁',
          whyNow:
            '如果 SBOM、签名与证明文件只存在制品库自己的附属表里，一旦镜像跨库同步或触发清理，证据链就会断掉。支持 OCI Distribution 1.1 Referrers API 与 ORAS 制品，让供应链附件原生挂靠在目标镜像摘要上（兼容旧上游的 sha256-<hex> 标签回退），并接入图感知保留策略，避免 GC 误删仍在被引用的证据。',
          hardEdge:
            '同一套思路也体现在 SBOM 许可证门禁上：纯 Go 实现的 SPDX 2.3 表达式引擎最怕「机械关键词匹配」带来的误杀。例如 MIT OR GPL-3.0-only 在允许 MIT 时应该放行（使用方可合法选择 MIT 分支），而 AND 与 WITH 例外条款必须严格求值；更重要的是提供 off → audit → enforce 三态灰度，以及强制写明原因和到期时间的豁免机制——会在第一天误杀正常构建的安全门禁，最终一定会被团队关掉。',
          principle: '供应链治理能否在团队落地，取决于两件事：证据是否原生绑定在不可变摘要上，以及门禁是否允许先观测、再精准收口。',
          sources: [
            { label: 'OCI 1.1 & ORAS 指南', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/guides/oci.md' },
            { label: 'SPDX 2.3 许可证门禁', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/security-and-governance.md' },
          ],
        },
        {
          index: 'R4',
          domain: '并发存储与多云抽象',
          title: '代际隔离 Blob GC、物理 backend_identity 与纯 Go GCS 驱动',
          whyNow:
            '按 SHA-256 去重在单机时代很简单，到了多副本与多存储池并存时，并发边界立刻暴露：副本 A 正在上传某个摘要，副本 B 的定时 GC 恰好判定该摘要无引用并将其物理删除；或者运维无意间把两个存储池配置到了同一个物理 S3 / GCS Bucket 或本地目录，互相把对方的活对象清掉。',
          hardEdge:
            '为了彻底封死这类竞态，GA 阶段把物理对象升级为「不可变代际键（blob generation keys）+ PostgreSQL 写意向租约（带后台续期）」，再叠加不含凭据的 storage_pools.backend_identity（统一覆盖 S3、Azure、FS 以及新增的纯 Go GCS 与 S3-interop），在 PG 锁保护下确认无跨池共享才清扫孤儿代际。与此同时，新增的 GCS 存储池驱动直接用纯 Go 写完 ADC、信封加密 Service Account JSON 与 V4 预签名重定向，连一个外部 GCP SDK 依赖都没有引入。',
          principle: '存储层的可靠性不能靠「并发窗口很小」去赌；把上传意向、代际身份和物理后端归属全部显式写进事务与锁，才能放心让多副本并行跑。',
          sources: [
            { label: '系统架构 · 存储可靠性', href: 'https://github.com/ccsert/arka/blob/main/docs/ARCHITECTURE.md' },
            { label: 'GCS 存储池指南', href: 'https://github.com/ccsert/arka/blob/main/docs/guides/gcs.md' },
          ],
        },
        {
          index: 'R5',
          domain: '事件可靠性与投递安全',
          title: 'Webhook 2.0 事务型 Outbox、范围过滤与目标变更防重放',
          whyNow:
            '企业把制品库接入 CD、审计或 IM 通知时，最怕两件事：发包成功了但回调丢了，或者下游慢接口拖死发包线程。把 Webhook 升级为 PostgreSQL 事务型 Outbox（0028 + 0034），让 asset.published、build.promoted、asset.deleted 等 34 类标准事件与元数据变更在同一个事务里落盘，再用稳定 X-Arka-Event-Id 供接收端做幂等去重。',
          hardEdge:
            '真正做出「生产级 Webhook」靠的是不起眼的防御细节：支持按仓库与格式做 Fail-Closed 订阅过滤（不带仓库上下文的全局事件绝不误发）；自定义请求头用静态信封密钥加密落库，API 只暴露 headerNames；修改订阅的目标 URL 时递增 target_version，阻断历史失败事件在重试或手动重放时被错误发往新地址；默认开启公网出站 SSRF 防护，即便运维显式允许内网回调，仍硬拦截 169.254.0.0/16 等云元数据网段。',
          principle: '可靠的事件系统不仅要保证「发得出、不丢消息」，更要保证「订阅改了不乱发、内网地址不被借道探测」。',
          sources: [
            { label: 'Webhooks 与事件目录', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/guides/webhooks.md' },
            { label: 'CHANGELOG (0028 / 0034)', href: 'https://github.com/ccsert/arka/blob/main/CHANGELOG.md' },
          ],
        },
        {
          index: 'R6',
          domain: '抽象成色检验',
          title: '多源迁移（Artifactory / Harbor）与热索引 O(1) 修订缓存',
          whyNow:
            '只对接一个 Nexus 3 时，很难判断 MigrationSource SPI 到底是「真抽象」还是「给 Nexus 穿了件接口马甲」。把 JFrog Artifactory（LOCAL / REMOTE / VIRTUAL 拓扑、File List 深度流式导入）与 Harbor v2.0（项目、机器人账号、OCI 附件导入）也接进同一套迁移编排与 --since 增量水位线之后，才真正验证了微内核边界没有向单一来源过拟合。',
          hardEdge:
            '在高频读路径上也有一次很值得记录的收敛：此前 APT / RPM / PyPI 生成热索引时，逐资产校验策略会导致 SQL 往返随资产数线性增长（128 个资产触发 641 次查询）。引入跨副本可读的 catalog revision 指纹与批量下载策略求值（0029–0031）后，单仓热读降到 O(1)（3–4 次查询），8 叶子嵌套 Group 也收敛到 8 次查询；而在整个 v1.1 的六大企业能力落地过程中，go.mod 保持 0 新增依赖、核心层保持 0 格式分支。',
          principle: '检验架构抽象最诚实的办法，是在不破坏红线、不膨胀依赖的前提下，把第二、第三个异构来源和更严苛的读路径压力直接放进去跑。',
          sources: [
            { label: '系统架构 · 热索引与迁移', href: 'https://github.com/ccsert/arka/blob/main/docs/ARCHITECTURE.md' },
            { label: '运维与 CLI（Artifactory / Harbor）', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/operations-and-cli.md' },
          ],
        },
      ],
    },
    implementations: {
      intro: '下面是几个决定系统能否长期跑稳的底层工程细节，每一条都能在公开仓库里直接对照源码与脚本核验。',
      items: [
        {
          index: '01',
          title: '动态 Go + TypeScript AST 架构测试守住微内核边界',
          problem: '26 种包格式持续叠加、管理台页面不断扩展时，很容易在核心层写进 format 特判、跨格式引用，或者把敏感字段直接序列化到 HTTP 响应。',
          approach:
            '在 internal/archtest 里用 Go AST 与 Console TypeScript AST 做自动化门禁：动态扫描全部 26 种格式，禁止 core/httpapi/protocol/postgres 出现格式分支，禁止格式插件互引或直连 pgx，禁止 domain 模型挂 json tag 或出现 map[string]any；同时强制 34 份 SQL 迁移严格递增且无格式枚举，并同步校验 OpenAPI 3.1 与 Go/TS SDK 零漂移。',
          cost: '每次改动只要越界，单测直接失败，必须回到 SPI 抽象层解决，不能图省事在核心层打补丁。',
          sources: [
            { label: 'AGENTS.md', href: 'https://github.com/ccsert/arka/blob/main/AGENTS.md' },
            { label: 'API_STABILITY.md', href: 'https://github.com/ccsert/arka/blob/main/docs/API_STABILITY.md' },
          ],
        },
        {
          index: '02',
          title: '大包流式发布与四后端零拷贝下载卸载',
          problem: '传统制品库在并发发布大体积 npm tarball / OCI layer 或高频拉取时，内存会随请求数线性暴涨，GC 抖动明显。',
          approach:
            '上传路径通过流式哈希、池外分片暂存与并行 SectionReader 写入对象存储（32 MiB 并行 PUT 实测 304.28 MB/s），把 128 MiB npm 包发布时的堆内存从 892 MB 压降到 132 KB；下载路径在完成 RBAC、Portable CSEL、漏洞隔离与 SPDX 许可证门禁校验后，按后端能力签发 S3/RustFS、Azure Blob、GCS V4 短期 302 预签名地址或本地代理 X-Accel-Redirect，同时支持 Range 206 与 ETag 304。',
          cost: '需要正确配置外部可达的对象存储 publicEndpoint 或可信反向代理网段；对需要扫码门禁的流式代理下载，必须在放行前完成缓冲与校验。',
          sources: [
            { label: 'PERFORMANCE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md' },
            { label: 'README.zh-CN.md', href: 'https://github.com/ccsert/arka/blob/main/README.zh-CN.md' },
          ],
        },
        {
          index: '03',
          title: 'O(1) 目录修订缓存与微秒级 304 再验证',
          problem: 'APT、RPM、Helm、PyPI、npm 客户端高频拉取索引，若每次逐资产查权限或回源对象存储，会迅速打满数据库连接与 I/O。',
          approach:
            '在 internal/spi/metadata_cache.go 实现按仓库修订号索引的 singleflight 元数据缓存，并叠加密钥/策略敏感的跨副本 catalog revision 指纹与批量下载策略求值（0029–0031）及 PostgreSQL LISTEN/NOTIFY 失效广播：热态 SQL 往返从 O(assets)（641 次）降至 O(1)（3–4 次），If-None-Match 304 再验证只需 3.41–4.17 µs，对象存储打开次数为 0。',
          cost: '所有写入、晋级与保留策略清理路径必须严格推进仓库修订号并触发失效广播，且写出响应体前必须复核目录修订与令牌状态。',
          sources: [
            { label: 'PERFORMANCE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md' },
            { label: 'ARCHITECTURE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/ARCHITECTURE.md' },
          ],
        },
        {
          index: '04',
          title: '多源零停机迁移与 Fail-Closed 切流对账闭环',
          problem: '存量 Nexus 3 / Artifactory / Harbor 往往混着多格式拓扑、复杂权限规则（如 JEXL）、私有可见性边界和偶发上游 502，一次性全量导入极易半途报废或悄悄放开私有包。',
          approach:
            '把迁移拆成五段：预检与拓扑探测（preserve_topology）→ 按格式规划器跳过可再生元数据并断点 SHA-256 同步 → 单项失败重试（retry-failed，不重复拉取已成功资产）→ 增量水位线同步（--since）→ 校验与抽样字节流影子读对账（arkactl migration cutover-check）。无法自动翻译的权限规则显式标为 manual_required 或 blocked，私有源默认阻断匿名暴露，跨源重定向做 SSRF 校验。',
          cost: '实机切换前必须正视所有 manual_required / blocked 与 parityBlockers 项，不能靠静默跳过凑「100% 迁移成功」。',
          sources: [
            { label: 'migration-nexus3.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/migration-nexus3.md' },
            { label: 'OPERATIONS.md', href: 'https://github.com/ccsert/arka/blob/main/docs/OPERATIONS.md' },
          ],
        },
        {
          index: '05',
          title: '多副本无状态高可用、代际隔离 GC 与优雅停机排空',
          problem: '多副本同时执行上传、定时清理、Webhook 投递和滚动重启时，既可能重复扫描，也可能在并发上传瞬间误删物理字节或截断事件。',
          approach:
            '定时任务用 PostgreSQL 会话级 advisory lock 与 scheduler_leases 保证单点执行；物理对象采用不可变代际键 + 写意向租约（0022–0025）+ 跨池 backend_identity（0027）两阶段防竞态回收，配合语义级 Maven Build 与 OCI Manifest / Referrers 图保留策略避免删断引用链；收到 SIGTERM 时执行分阶段排空：先停入口、再排空 Webhook Outbox 与后台任务，最后关闭 PostgreSQL 连接池。',
          cost: '对大仓库的清理与孤儿代际清扫需要控制批大小、监控长事务，并在停机窗口内留足 terminationGracePeriodSeconds。',
          sources: [
            { label: 'OPERATIONS.md', href: 'https://github.com/ccsert/arka/blob/main/docs/OPERATIONS.md' },
            { label: 'security-and-governance.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/security-and-governance.md' },
          ],
        },
      ],
    },
    verification: {
      intro:
        '下面的实测数据来自仓库内可复现的黑盒脚本与 PERFORMANCE.md，测试环境为 Apple Silicon 宿主机上的 Linux 容器、PostgreSQL 16.14 与 RustFS 1.0.4。它们用于记录回归基线与瓶颈优化前后对比，不替代目标生产集群的容量压测。',
      metrics: [
        { label: 'Idle / Migration RSS', value: '35 / 50.95 MiB', note: 'Linux Arka 二进制 + 5 个异步 worker，3,356 项实时迁移峰值内存。' },
        { label: '1M Assets · SHA-256', value: 'p95 1.58 ms', note: '1,000 仓库 / 100 万资产，PostgreSQL 16.14，773.6 ops/s。' },
        { label: 'Global Search · 1M', value: 'p95 3.96 ms', note: 'Trigram + RBAC 过滤检索，较加索引前提速 261 倍。' },
        { label: 'Hot Index · SQL Trips', value: '641 → 3–4', note: 'APT / RPM / PyPI 热索引由 O(assets) 降至 O(1)，304 再验证 3.41–4.17 µs。' },
      ],
      highlights: [
        '在真实大型项目验收中，754 节点的 npm ci 在双并发热缓存下耗时 6.55 s，彻底断网的隔离模式下耗时 3.79 s（上游调用 0 次）；26 种包格式全部通过隔离 Quickstart 实例上的官方原生客户端读写验证，真实 Nexus 3.76.1 切流实测 3,376 / 3,376 资产 100% SHA-256 校验通过（增量同步 4.64 s，失败重试 0 重复拉取）。',
      ],
      gatesIntro: '每次提交与发版主要依赖这五道自动化闸门：',
      gates: [
        {
          label: 'make verify && pnpm --dir console test',
          body: 'Go -race 单测、动态 26 格式 Go AST 与 Console TypeScript AST 架构守卫、OpenAPI 3.1 与 Go/TS SDK 零漂移校验、Console Vitest 与按路由拆包构建、部署清单渲染与 3 个二进制编译。',
        },
        {
          label: 'make db-up && make test-e2e && make test-s3',
          body: '真实 PostgreSQL 16 + RustFS（及 CI 实时 Azurite）集成测试，覆盖认证、Workload OIDC、构建晋级、Webhook Outbox、多格式协议、分片与 302 预签名、迁移与扫描闭环。',
        },
        {
          label: './scripts/cli-matrix-all.sh --wave all',
          body: '26 / 26 官方原生包管理器矩阵验收（0 失败 / 0 跳过），覆盖发布、冷拉取、Proxy / Group、ORAS 1.3.3 Referrers 与字节一致性。',
        },
        {
          label: './scripts/verify-real-projects.sh & verify-nexus3-live-migration.sh',
          body: '754 节点 npm/pnpm/Yarn + Go sumdb + PyPI + Maven 真实工程离线安装，以及真实 sonatype/nexus3:3.76.1 故障注入、3,376 / 3,376 SHA-256 校验与切流实机验证。',
        },
        {
          label: './scripts/perf/run_ab_bench.sh & ./scripts/backup-drill.sh',
          body: '100 万资产 / 1,000 仓库可复现基准，以及 PostgreSQL + RustFS + 凭据密钥整套备份与裸机恢复演练。',
        },
      ],
      closingNote:
        '发行产物同样遵循「构建通过 ≠ 交付完成」：每个正式发行版的服务端归档、独立 arkactl、arka 与 arka-scanner 多架构镜像以及 OCI Helm Chart 均附带 release-manifest.json 与 Sigstore Cosign 3 签名包，可通过 scripts/verify-release-offline.sh 在纯隔离环境独立校验。',
    },
    status: {
      boundaries: [
        '项目已进入 GA 阶段并完成企业供应链与多云能力波次（许可证 Apache-2.0），后续路线聚焦跨区域复制、边缘节点、官方 Terraform Provider 与 SAML / SCIM 联邦。',
        '26 种格式全部在隔离 Quickstart 环境通过官方原生 CLI 验证，但长尾生态的冷门客户端参数仍需按实际工作负载持续回归。',
        '100 万资产基准和 Nexus 3.76.1 实机迁移均在隔离本地容器栈（Apple Silicon / Linux 容器、PostgreSQL 16.14、RustFS 1.0.4）上可复现测得，不替代目标生产集群的容量压测。',
        'Nexus 3 兼容适配器默认关闭，仅覆盖 12 条核心 CI 路由，不打算复刻 Nexus 3 私有管理接口或 Groovy 脚本体系。',
        '离线漏洞扫描边车要求外部运维提供定期更新的只读 Grype 漏洞库（或启用 Helm 双阶段 dbUpdater CronJob），过期后会按策略拒绝放行，不会偷偷联网拉取。',
      ],
      closingNote: '中文在线文档包含全部 26 种格式的客户端接入配置、Webhook 事件目录、安全治理以及 Nexus 3 / Artifactory / Harbor 迁移与灾备恢复脚本。',
      closingLink: { label: 'ccsert.github.io/arka/zh-CN/', href: 'https://ccsert.github.io/arka/zh-CN/' },
    },
    linkGroups: [
      {
        title: '项目与发行',
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/ccsert/arka', external: true },
          { label: 'GitHub Releases', href: 'https://github.com/ccsert/arka/releases', external: true },
          { label: '变更日志 (CHANGELOG)', href: 'https://github.com/ccsert/arka/blob/main/CHANGELOG.md', external: true },
          { label: '中文在线文档', href: 'https://ccsert.github.io/arka/zh-CN/', external: true },
          { label: '中文 README', href: 'https://github.com/ccsert/arka/blob/main/README.zh-CN.md', external: true },
        ],
      },
      {
        title: '这份案例引用的文档',
        links: [
          { label: '工程宪法 (AGENTS.md)', href: 'https://github.com/ccsert/arka/blob/main/AGENTS.md', external: true },
          { label: '系统架构说明', href: 'https://github.com/ccsert/arka/blob/main/docs/ARCHITECTURE.md', external: true },
          { label: '安全治理、OIDC 与许可证门禁', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/security-and-governance.md', external: true },
          { label: 'Webhooks 与事件目录指南', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/guides/webhooks.md', external: true },
          { label: '百万资产性能与调优', href: 'https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md', external: true },
          { label: '运维与灾备手册', href: 'https://github.com/ccsert/arka/blob/main/docs/OPERATIONS.md', external: true },
          { label: 'Nexus 3 迁移与切换指南', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/migration-nexus3.md', external: true },
          { label: '发行离线验签指南', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/release-verification.md', external: true },
        ],
      },
      {
        title: '本站',
        links: [
          { label: '全部博客与案例', href: '/blog', external: false },
          { label: '首页项目区', href: '/#projects', external: false },
          { label: '实验场动手试', href: '/archive#play=arka', external: false },
        ],
      },
    ],
    tocNote: '事实核对自 Arka 公开仓库、架构文档与变更日志，持续随核心能力演进同步。',
  },

  {
    slug: 'docbabel',
    projectSlug: 'DocBabel',
    href: '/work/docbabel',
    projectName: 'DocBabel',
    shortTitle: 'DocBabel：把 PDF 翻译引擎补成自托管工作台',
    category: '全栈工程 · 自托管工作台',
    publishedAt: '2026-11-30',
    readingTime: '9 min',
    pageTitle: `DocBabel 案例：把 PDF 翻译引擎补成可排队、可离线交付的自托管工作台｜${SITE_CONFIG.domain}`,
    pageDescription:
      'DocBabel 基于 BabelDOC 引擎构建自托管 PDF 翻译平台：补齐多用户隔离、任务队列、术语库沉淀、OpenAI 兼容模型配置以及单容器、Compose 与纯离线部署包三种交付形态。这篇案例记录它从工具封装到可交付产品的架构取舍与工程思考。',
    eyebrow: '// BLOG · CASE STUDY · DOCBABEL',
    title: '把 PDF 翻译引擎补成可排队、可离线交付的自托管工作台',
    lede:
      '命令行翻译引擎解决了「能不能把一份 PDF 翻出来」，但真正放到团队内网长期使用时，真正卡人的往往是排队与取消、术语一致性、模型参数兼容以及无外网环境的离线资产准备。DocBabel 把 BabelDOC 外围的这一整段产品链路补齐成了一套可自托管的完整工作台。',
    summary:
      '基于 BabelDOC 与 FastAPI / React / PostgreSQL / Redis，把命令行 PDF 翻译补齐为支持任务队列、术语库、extra_body 模型透传与纯离线安装包的自托管工作台。',
    accentColor: '#c7baf1',
    accentColorLight: '#6953a3',
    cover: {
      src: '/projects/DocBabel/cover.jpg',
      alt: 'DocBabel 封面：中英文文档页面并置对照，译文结构与版式保持连贯',
      caption: 'BABELDOC ENGINE → QUEUE & GLOSSARY WORKSPACE → ALL-IN-ONE / COMPOSE / AIR-GAPPED PACK',
    },
    repoUrl: 'https://github.com/ccsert/DocBabel',
    playHref: '/archive#play=DocBabel',
    metaItems: [
      { label: 'Status', value: 'Open Source · Released' },
      { label: 'Engine', value: 'BabelDOC' },
      { label: 'Deploy', value: 'All-in-One · Compose · Offline' },
      { label: 'Stack', value: 'FastAPI · React · PG · Redis' },
      { label: 'License', value: 'AGPL-3.0' },
    ],
    stackItems: ['Python', 'FastAPI', 'SQLAlchemy', 'React', 'PostgreSQL', 'Redis', 'BabelDOC'],
    problem: {
      paragraphs: [
        '开源社区里从来不缺优秀的文档翻译引擎（比如 BabelDOC），但拿到真实团队里落地时，从「本地跑通一条命令」到「所有人都能稳定用上」之间隔着很厚一层工程工作。',
        '科研论文、技术规范与业务手册往往体量很大、包含大量领域专有名词，且涉及敏感资料不能上传到公有云 SaaS。如果直接让使用者跑脚本，每人要单独配 API Key、忍受前台阻塞、重复翻译同一批术语，一旦进入隔离内网，字体与模型离线依赖缺失更会让部署直接卡死。',
        'DocBabel 的出发点非常务实：不重复发明排版与翻译算法，把核心引擎尊重地留给 BabelDOC，把精力全部投入在「让团队放心自托管」的周边系统——账号隔离、可观测的任务队列、术语闭环、灵活的模型网关适配与可校验的离线交付包。',
      ],
      contrasts: [
        {
          kind: 'before',
          eyebrow: '常见痛点 · 直接把 CLI 引擎搬进团队',
          title: '状态不可见、术语难复用、内网难部署',
          points: [
            '长文档翻译耗时数分钟，缺乏任务队列、进度追踪与随时取消机制，只能盯着终端等待。',
            '专业术语每次靠提示词临时拼凑，译后提取出的高质量对照无法沉淀给下一次任务。',
            '离线环境缺少字体、模型缓存或运行时资产，往往要等到任务跑一半才突然报错。',
          ],
        },
        {
          kind: 'after',
          eyebrow: 'DocBabel 的补齐路径 · 引擎外围产品化',
          title: '队列可控、术语可沉淀、三档部署开箱即用',
          points: [
            'FastAPI + PostgreSQL + Redis 管理账号隔离、任务状态机、取消操作与文件库产物归档。',
            '内建术语库 CRUD 与自动提取保存机制，支持 OpenAI 兼容端点及 extra_body 参数透传。',
            '提供单容器 All-in-One、多容器 Compose 与附带离线资产预检的纯离线安装包。',
          ],
        },
      ],
    },
    architecture: {
      intro:
        'DocBabel 采用清晰的前后端分离与异步任务架构：Web 工作台负责文档提交、高级参数、术语与管理后台；FastAPI 控制面管鉴权、任务编排与文件库；底层异步执行层调用 BabelDOC 并回写进度与产物。',
      ariaLabel: '浏览器经由 React 工作台与 FastAPI 控制面调度 PostgreSQL、Redis 队列与 BabelDOC 翻译和离线资产层',
      ingress: {
        kind: 'client',
        eyebrow: 'WORKSPACE · Web 工作台',
        name: 'React + Vite + Tailwind UI',
        points: [
          '登录 / 权限隔离与管理员控制台（系统统计、全局任务总览）',
          '翻译控制台、高级参数面板、任务状态追踪与文件库下载',
          '术语库管理与 OpenAI 兼容模型配置界面',
        ],
      },
      core: {
        kind: 'gateway',
        eyebrow: 'CONTROL PLANE · FastAPI 后端',
        name: 'FastAPI + SQLAlchemy + Alembic',
        points: [
          '用户体系、任务生命周期（创建 / 排队 / 取消 / 重试）',
          '术语提取沉淀与 OpenAI extra_body 参数透传',
          '离线资产三档预检（full / core / minimal）与导出恢复',
        ],
      },
      outputs: [
        {
          kind: 'control',
          eyebrow: 'STATE & QUEUE · 状态与异步队列',
          name: 'PostgreSQL + Redis',
          points: [
            'Alembic 迁移管理用户、任务记录、术语表与模型配置',
            'Redis 承担异步任务排队、状态缓存与执行解耦',
          ],
        },
        {
          kind: 'bytes',
          eyebrow: 'EXECUTION & DELIVERY · 翻译与交付包',
          name: 'BabelDOC + 三形态容器交付',
          points: [
            '调用 BabelDOC 引擎保留原 PDF 版式并输出双语 / 译文产物',
            '单容器 All-in-One（80 端口）/ 多容器 Compose / 离线安装包',
          ],
        },
      ],
      note: '翻译引擎本身保持清晰解耦：控制面管人、任务、术语和模型凭据，交付层通过镜像与离线资产预检把内网部署的不确定性前置消除。',
    },
    constraints: {
      intro: '做自托管工具最容易失控的是部署门槛和模型适配碎片化，因此从一开始定下了四条边界。',
      items: [
        {
          index: '01',
          title: '尊重底层引擎边界，不魔改 BabelDOC 核内逻辑',
          body: 'DocBabel 专注于任务调度、多用户隔离、术语管理和运维体验，翻译与 PDF 版式还原由 BabelDOC 承担，降低上游升级时的维护摩擦。',
        },
        {
          index: '02',
          title: '数据不出内网，离线资产必须可预检、可校验',
          body: '面向隔离机房场景，离线所需的镜像、字体与资产不能靠文档里列一长串手工步骤，而是提供按 profile 划分的自动检查、导出、恢复与打包脚本。',
        },
        {
          index: '03',
          title: '不绑定单一模型厂商，完整兼容自建与第三方网关',
          body: '不同私有化部署使用不同的 OpenAI 兼容网关，因此模型配置原生支持自定义 Base URL 与 extra_body 透传，避免为了某个厂商特有开关反复改代码。',
        },
        {
          index: '04',
          title: '小团队零门槛上手与正式环境可拆分解耦兼得',
          body: '既提供把 PostgreSQL、后端与前端打进单一镜像、只暴露 80 端口的 All-in-One 方案，也保留各组件独立容器编排的 Compose 路径。',
        },
      ],
    },
    decisions: {
      intro: '把命令行引擎做成团队能长期用的 Web 平台，核心是这四个取舍。',
      items: [
        {
          index: 'D1',
          title: '同时提供 All-in-One 单容器与多容器 Compose',
          choice:
            '除标准的 PostgreSQL + Redis + Backend + Frontend 四容器 Compose 外，额外维护单容器 All-in-One 镜像，仅暴露 80 端口即可启动完整服务。',
          gaveUp: '只提供拆分良好的标准微服务编排、要求试用者自己处理多容器网络和端口映射。',
          why: '个人评估或单台内网虚机最需要的是「拉一个镜像、跑起来立刻能用」；而真正上团队生产时，又能无缝切回独立数据库和队列容器。',
          sources: [{ label: 'README.md · Docker Deployment', href: 'https://github.com/ccsert/DocBabel/blob/main/README.md' }],
        },
        {
          index: 'D2',
          title: '离线部署用 profile 预检替代「跑起来看缺啥」',
          choice:
            '把离线资产拆为 full / core / minimal 三档校验与恢复流程，并将镜像、Compose 配置与一键安装脚本打进 babeldoc-offline 离线压缩包。',
          gaveUp: '假设目标机器至少在首次启动时能短暂连通外网下载字体和资源。',
          why: '真正的内网交付现场往往彻底断网；把「需要带什么资产进机房」变成确定性的预检清单，是离线可用与不可用的分水岭。',
          sources: [{ label: 'README.md · Offline Package', href: 'https://github.com/ccsert/DocBabel/blob/main/README.md' }],
        },
        {
          index: 'D3',
          title: '模型配置保留 extra_body 透传能力',
          choice:
            '在标准 OpenAI-compatible 的 URL / Key / Model 字段之外，直接开放结构化的 extra_body 透传给推理后端。',
          gaveUp: '为每家推理引擎或兼容网关硬编码专属开关（如 thinking budget、reasoning effort 等）。',
          why: '大模型接口的扩展参数演进极快，留出受控的透传口子，能让运维在新模型上线当天就配通，不必等平台发新版。',
          sources: [{ label: 'README.md · Features', href: 'https://github.com/ccsert/DocBabel/blob/main/README.md' }],
        },
        {
          index: 'D4',
          title: '把自动提取的术语接回持久化术语库',
          choice:
            '不仅支持手动维护术语表，还允许把单次 PDF 翻译任务中自动提取出的术语一键保存回团队术语库。',
          gaveUp: '把术语表当成静态导入文件，每次翻译结束后丢弃上下文产出。',
          why: '团队翻译往往围绕同一批规范、手册和论文系列展开；让每一次翻译都顺手反哺术语库，后续文档的译文一致性会越用越高。',
          sources: [{ label: 'README.md · Glossaries', href: 'https://github.com/ccsert/DocBabel/blob/main/README.md' }],
        },
      ],
    },
    reflections: {
      sectionTitle: '产品化与工程思考',
      tocLabel: '产品化思考',
      intro: '从最初能跑通翻译到 v0.2.0 持续完善体验，做 DocBabel 最大的体会是：AI 应用真正拉开体验差距的，大多是模型调用之外的「工程胶水层」。',
      items: [
        {
          index: 'R1',
          domain: '交付形态设计',
          title: '为什么一定要为自托管工具做单容器 All-in-One 与离线包',
          whyNow:
            '很多开源自托管项目在 README 里给出一份包含 5 个服务和 20 个环境变量的 Compose 文件，劝退了一大半只想先试五分钟的开发者，也卡住了内网交付团队。',
          hardEdge:
            '同时维护单容器、多容器和纯离线包，意味着构建流水线与初始化脚本必须共用同一套数据库迁移（Alembic）和资产预检逻辑，不能让单容器成为无人维护的特殊分支。',
          principle: '试用路径越短、离线边界越显式，自托管工具越容易在真实团队里活下来。',
          sources: [{ label: 'DocBabel README', href: 'https://github.com/ccsert/DocBabel/blob/main/README.md' }],
        },
        {
          index: 'R2',
          domain: '长任务交互体验',
          title: 'PDF 翻译不是一次同步 HTTP 请求，而是带取消与归档的作业流',
          whyNow:
            '动辄上百页的论文或技术手册，翻译过程需要分块、排版重建与多次模型请求，任何网络抖动或误传错文件都需要明确的队列状态、取消入口与产物文件库。',
          hardEdge:
            '任务取消不能只改数据库状态，还得和队列及底层执行进程协同收尾；同时要让用户明确区分「正在排队」「翻译中」「已取消」和「可在文件库复下」。',
          principle: '只要操作耗时超过几秒钟，就应该把它当成可见、可取消、可追溯的作业状态机来设计。',
          sources: [{ label: 'DocBabel Releases', href: 'https://github.com/ccsert/DocBabel/releases' }],
        },
        {
          index: 'R3',
          domain: '模型网关现实',
          title: '企业内网里的 OpenAI 兼容接口从来不完全“标准”',
          whyNow:
            '现实中团队接的可能是私有 vLLM、SGLang、LiteLLM 或各大云厂商兼容端点，经常需要传入特定的推理或采样扩展字段。',
          hardEdge:
            '如果前端只做死板的三个输入框，遇到带扩展参数的模型就会直接不可用；反过来如果彻底不校验，错误 JSON 又会让任务静默失败。开放结构化 extra_body 并在配置侧提前校验格式是最平衡的解法。',
          principle: '在 AI 工具里留出受控的协议逃生舱，比追着每家模型 API 打补丁更长久。',
          sources: [{ label: 'DocBabel README', href: 'https://github.com/ccsert/DocBabel/blob/main/README.md' }],
        },
      ],
    },
    implementations: {
      intro: '围绕稳定运行与内网交付，落地的几项核心工程细节：',
      items: [
        {
          index: '01',
          title: 'FastAPI + Alembic + Redis 异步作业闭环',
          problem: 'PDF 翻译属于高耗时 I/O 与算力混合任务，直接在 Web 进程同步处理会阻塞并发访问并丢失状态。',
          approach: '用 PostgreSQL + Alembic 持久化用户、任务元数据、文件库索引与术语记录，借助 Redis 解耦异步队列，支持任务排队、状态追踪、取消与管理员全局观测。',
          cost: '需要维护前后端一致的任务状态枚举与异常清理路径，确保中断任务不会长期滞留在处理中状态。',
          sources: [{ label: 'DocBabel 仓库', href: 'https://github.com/ccsert/DocBabel' }],
        },
        {
          index: '02',
          title: '离线资产三档预检与一键离线压缩包',
          problem: '纯断网机房部署时，缺失任一字体或离线模型资源都会导致上线后翻译报错，排查极慢。',
          approach: '把离线资产划分为 full / core / minimal 三档，提供检查、导出与恢复能力；发布时将全部镜像、docker-compose.yml 与 install.sh 打包成独立离线包。',
          cost: '离线包体积较大，需要在发版阶段提前演练离线导入与资产校验，把问题留在发版前而不是客户现场。',
          sources: [{ label: 'README · Offline Package', href: 'https://github.com/ccsert/DocBabel/blob/main/README.md' }],
        },
        {
          index: '03',
          title: '多用户权限隔离与管理后台',
          problem: '团队共用一台翻译服务时，个人上传的敏感文档与模型配置不能互相串看，但管理员又需要全局资源视图。',
          approach: '按用户隔离文件库、翻译任务与术语表，独立提供 Admin 控制台展示系统统计、用户管理与全局任务总览。',
          cost: '所有文件下载、任务取消与术语引用接口都需要严格校验归属权，防止越权访问。',
          sources: [{ label: 'DocBabel 仓库', href: 'https://github.com/ccsert/DocBabel' }],
        },
      ],
    },
    verification: {
      intro: 'DocBabel 的交付验证聚焦在三种部署路径可用性、核心翻译工作流闭环与离线资产完整性检查：',
      metrics: [
        { label: 'Deploy Profiles', value: '3 Modes', note: 'All-in-One 单容器、多容器 Compose、纯离线安装压缩包。' },
        { label: 'Offline Preflight', value: 'full / core / min', note: '按三档配置在启动前校验离线资产完整性，拒绝隐性缺件。' },
        { label: 'Workspace Views', value: '8 Core Pages', note: '登录、翻译台、高级参数、任务、文件库、术语、模型与管理后台。' },
        { label: 'Model Compat', value: 'OpenAI + extra_body', note: '支持标准兼容端点与自定义扩展字段透传。' },
      ],
      highlights: [
        '所有界面与流程均可基于 All-in-One 单容器在本地 80 端口快速拉起验证，离线交付包可通过解压与 install.sh 在断网环境中完整复现。',
      ],
      gatesIntro: '部署与开发主要通过以下标准路径验证：',
      gates: [
        {
          label: 'docker compose -f docker-compose.allinone.yml up -d',
          body: '验证单容器 All-in-One 交付形态：PostgreSQL、后端与前端在单一容器 80 端口完整启动。',
        },
        {
          label: 'docker compose up -d && uv run alembic upgrade head',
          body: '验证多容器编排下的数据库迁移、Redis 队列连接以及前后端联调。',
        },
        {
          label: 'tar xzf babeldoc-offline-v*.tar.gz && ./install.sh',
          body: '验证离线安装包镜像加载、离线资产三档预检与无外网启动流程。',
        },
      ],
      closingNote: '完整截图、Compose 编排模板与最新离线包可在 GitHub Releases 页面直接获取。',
    },
    status: {
      boundaries: [
        '底层版式还原与翻译质量取决于所配置的 LLM 模型能力与上游 BabelDOC 引擎表现，DocBabel 负责其外围的团队工作台与交付链路。',
        '单容器 All-in-One 适合个人主机、快速试用与轻负载内网；高并发多人场景建议切至多容器 Compose 并挂载独立数据库卷。',
        '离线安装包需与对应版本镜像配套使用，跨大版本升级前请先备份 PostgreSQL 数据与文件库目录。',
      ],
      closingNote: '项目采用 AGPL-3.0 协议开源，可在仓库查看完整中文文档、界面截图与各版本发行包。',
      closingLink: { label: 'github.com/ccsert/DocBabel', href: 'https://github.com/ccsert/DocBabel' },
    },
    linkGroups: [
      {
        title: '项目与发行',
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/ccsert/DocBabel', external: true },
          { label: 'GitHub Releases（含离线包）', href: 'https://github.com/ccsert/DocBabel/releases', external: true },
          { label: '中文 README', href: 'https://github.com/ccsert/DocBabel/blob/main/README.zh-CN.md', external: true },
        ],
      },
      {
        title: '部署模板',
        links: [
          { label: 'All-in-One 单容器编排', href: 'https://github.com/ccsert/DocBabel/blob/main/docker-compose.allinone.yml', external: true },
          { label: '多容器 Docker Compose', href: 'https://github.com/ccsert/DocBabel/blob/main/docker-compose.yml', external: true },
          { label: '上游 BabelDOC 引擎', href: 'https://github.com/funstory-ai/BabelDOC', external: true },
        ],
      },
      {
        title: '本站',
        links: [
          { label: '全部博客与案例', href: '/blog', external: false },
          { label: '首页项目区', href: '/#projects', external: false },
          { label: '实验场动手试', href: '/archive#play=DocBabel', external: false },
        ],
      },
    ],
    tocNote: '事实核对自 DocBabel 公开仓库、部署编排与 Release 说明。',
  },

  {
    slug: 'opencode-review-gitea',
    projectSlug: 'opencode-review-gitea',
    href: '/work/opencode-review-gitea',
    projectName: 'OpenCode Gitea Review',
    shortTitle: 'OpenCode Review：把 AI 审查留在 PR 现场',
    category: 'AI 工程 · 代码审查',
    publishedAt: '2026-11-29',
    readingTime: '8 min',
    pageTitle: `OpenCode Gitea Review 案例：把 AI 代码审查留在 PR 发生的地方｜${SITE_CONFIG.domain}`,
    pageDescription:
      'OpenCode Gitea Review 基于 OpenCode 插件体系，把结构化 AI 代码审查直接嵌入 Gitea / Forgejo PR：支持 /oc 自动触发、免改仓库的外部 Docker 草稿模式、增量 diff、行级评论、团队规范清单与自定义 LLM 网关接入。',
    eyebrow: '// BLOG · CASE STUDY · OPENCODE REVIEW',
    title: '把 AI 代码审查留在 PR 发生的地方',
    lede:
      '团队用自托管 Gitea 或 Forgejo 时，大多数 AI Review 工具要么只支持 GitHub，要么强迫工程师跳到另一个 Web 面板看一大段脱离上下文的总结。OpenCode Gitea Review 把审查直接放回 PR 行内，并补上增量 diff、外部草稿模式与团队规范注入，让 AI 真正成为协作现场的一员。',
    summary:
      '面向 Gitea / Forgejo 的 OpenCode PR 审查工具：支持 /oc 自动触发与外部 Docker 草稿模式、增量 diff 行级回写、团队编码规范与自定义网关接入。',
    accentColor: '#ff5834',
    accentColorLight: '#c43e21',
    cover: {
      src: '/projects/opencode-review-gitea/cover.jpg',
      alt: 'OpenCode Gitea Review 封面：代码变更差异与精准落到具体代码行的评审反馈',
      caption: 'PR DIFF & TEAM STANDARDS → OPENCODE REVIEW AGENT → INLINE COMMENTS / DRAFT REVIEW IN GITEA',
    },
    repoUrl: 'https://github.com/ccsert/opencode-review-gitea',
    playHref: '/archive#play=opencode-review-gitea',
    metaItems: [
      { label: 'Status', value: 'Open Source · Active' },
      { label: 'Forge', value: 'Gitea / Forgejo' },
      { label: 'Modes', value: 'Actions · External Draft' },
      { label: 'Diff Scope', value: 'Full + Incremental' },
      { label: 'License', value: 'MIT' },
    ],
    stackItems: ['TypeScript', 'OpenCode', 'Gitea Actions', 'Docker', 'Custom LLM Gateways'],
    problem: {
      paragraphs: [
        '在 PR 里引入 AI 代码审查，最常见也最容易流于形式的做法，是在评论区贴一段几百字的通用总结——既没有落到具体代码行，每次推送新提交还会把旧问题反复再说一遍，看两次就没人愿意再读了。',
        '另一方面，很多企业或团队使用自托管的 Gitea / Forgejo，且不希望为了试用 AI 审查就立刻去改动受保护仓库的 CI 工作流，或者担心机器人直接以自动评论刷屏打扰同事。',
        'OpenCode Gitea Review 聚焦把三件事做顺：反馈必须精准落回 PR 具体代码行并带明确结论；重复推送只审增量变更；同时提供「Actions 自动触发」与「免改仓库的外部 Docker 草稿模式」，让人工评审者先在原生 UI 里编辑筛选再决定是否发出。',
      ],
      contrasts: [
        {
          kind: 'before',
          eyebrow: '常见痛点 · 脱离协作现场的 AI 审查',
          title: '全量刷屏、脱离代码行、接入成本高',
          points: [
            '把整段分析贴在 PR 底部，评审者还得自己对照文件找具体位置，信噪比低。',
            'PR 追加新提交后重复审查整份 diff，旧评论反复出现，很快沦为被忽略的噪音。',
            '许多工具只面向 GitHub，且接入必须改目标仓库工作流，难以先小范围试跑。',
          ],
        },
        {
          kind: 'after',
          eyebrow: 'OpenCode Review 的接入路径 · 留在原生 Forge 内',
          title: '精准行级回写、增量审查、草稿先审后发',
          points: [
            '通过 /oc 或 /opencode 触发，按 BUG / SECURITY / PERFORMANCE 与严重级别精准落行。',
            '记录上次审查位置，PR 更新后仅审查增量 diff，并输出 approve / request_changes / comment 结论。',
            '外部 Docker 草稿模式无需改动仓库工作流或挂载代码，以人工评审者草稿形态在原生 UI 二次编辑。',
          ],
        },
      ],
    },
    architecture: {
      intro:
        '整个运行链路围绕 Gitea / Forgejo 原生 PR API 与 OpenCode Agent 展开：隔离的运行配置避免污染本地工作区，模型层原生兼容主流云模型与自建 OpenAI 兼容网关。',
      ariaLabel: 'Gitea PR 事件或外部 Docker 草稿模式经由 OpenCode Review 插件与团队规范清单，将行级评论或草稿写回 PR',
      ingress: {
        kind: 'client',
        eyebrow: 'TRIGGER · 两种触发入口',
        name: 'Gitea / Forgejo PR & CLI',
        points: [
          'PR 评论 /oc 或 /opencode 触发 Gitea Actions 工作流',
          '外部 Docker 草稿模式：免工作流、免 checkout、免挂载代码',
          '按需加载基线分支 / 共享仓库 / URL 的团队编码规范',
        ],
      },
      core: {
        kind: 'gateway',
        eyebrow: 'RUNTIME · 隔离 OpenCode 插件运行时',
        name: 'OpenCode Review Agent',
        points: [
          '独立 .opencode-review/ 配置目录，不触碰已有 .opencode/',
          '完整 / 增量 diff 提取与 6 套内置审查模板 + 语言清单',
          '结构化问题分类（BUG / SECURITY / PERFORMANCE）与严重度分级',
        ],
      },
      outputs: [
        {
          kind: 'control',
          eyebrow: 'MODELS · 灵活模型接入层',
          name: 'Built-in & Custom LLM Gateways',
          points: [
            '内置 DeepSeek / Claude / OpenAI / OpenCode Go 接入',
            '支持在 opencode.json 显式注册 9router、LiteLLM、Together AI 等自建网关',
          ],
        },
        {
          kind: 'bytes',
          eyebrow: 'FEEDBACK · 原生 PR 写回',
          name: 'Inline Comments & Draft Reviews',
          points: [
            '精准写回代码行级评论与 approve / request_changes / comment 结论',
            '草稿模式下落入人工评审者待提交草稿，在 Gitea 原生界面审阅发布',
          ],
        },
      ],
      note: 'Docker 镜像 ghcr.io/ccsert/opencode-review:latest 预装完整运行依赖，单份 workflow 文件即可启用；需要深度定制提示词和工具时再切换源码模式。',
    },
    constraints: {
      intro: '为了不给团队现有工作流添乱，项目守住了四条明确的接入边界。',
      items: [
        {
          index: '01',
          title: '配置彻底隔离，绝不污染开发者现有 OpenCode 工作区',
          body: '所有审查专用配置与自定义 provider 集中在 .opencode-review/ 目录，与用户日常开发使用的 .opencode/ 互不干扰。',
        },
        {
          index: '02',
          title: 'Docker 模式最小侵入：单份 workflow，零安装脚本依赖',
          body: '标准接入只需复制一份 .gitea/workflows/opencode-review.yaml 并配置密钥；外部草稿模式更是连目标仓库的 workflow 都不用改。',
        },
        {
          index: '03',
          title: '结构化输出而非自由散文，便于人机共同决策',
          body: '每条评论绑定具体文件行号、类型标签（BUG / SECURITY / PERFORMANCE）与严重度，并映射到 Gitea 原生审查状态，避免泛泛而谈。',
        },
        {
          index: '04',
          title: '自定义网关显式注册，避免隐式兼容陷阱',
          body: '针对不在内置目录里的自建网关与模型 ID，通过 .opencode-review/opencode.json 明确声明 provider 与端点，行为可预期、易排障。',
        },
      ],
    },
    decisions: {
      intro: '围绕“让团队真正愿意长期用下去”，做了四项关键取舍。',
      items: [
        {
          index: 'D1',
          title: '新增「外部 Docker 草稿模式」，先当副驾驶再当自动门禁',
          choice:
            '支持在目标仓库之外直接运行 Docker 容器抓取指定 PR 的 diff，把待发布评论以 Pending Draft 形式存到人工评审者名下，由人在原生 UI 编辑后提交。',
          gaveUp: '强制所有团队一开始就配置仓库级机器人自动公开评论。',
          why: 'AI 审查最怕误报破坏团队信任。草稿模式零仓库侵入，人可以对每条 AI 建议删改把关，是团队建立信任的最佳落地方式。',
          sources: [{ label: 'README · Draft Reviews', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/README.md' }],
        },
        {
          index: 'D2',
          title: '支持增量审查，避免反复提醒旧变更',
          choice:
            '在 PR 追加提交后识别上次审查基线，只针对新增 diff 发起新一轮分析。',
          gaveUp: '每次触发都无脑重审整个 PR 从头到尾的全部变更。',
          why: '既节省 Token 与等待时间，也避免同一个已讨论过的问题在每轮 commit 后反复冒出来干扰阅读。',
          sources: [{ label: 'README · Features', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/README.md' }],
        },
        {
          index: 'D3',
          title: '提供 Docker 极简模式与 Source 定制模式双轨交付',
          choice:
            '常规使用只需一份引用 ghcr.io/ccsert/opencode-review:latest 的 workflow；需要改写 Agent 提示词或工具时再选用 --source 完整源码模式。',
          gaveUp: '只有一种重型源码安装方式，或者把所有提示词写死在镜像里完全不给定制出口。',
          why: '80% 的仓库追求 3 分钟配完且 CI 跑得快（命中镜像缓存），20% 的深度团队需要掌控提示词与工具链，双轨方案各自清爽。',
          sources: [{ label: 'README · Installation Comparison', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/README.md' }],
        },
        {
          index: 'D4',
          title: '按需加载团队编码规范、模板与语言清单',
          choice:
            '允许从目标仓库基线分支、共享规范仓库或外部 URL 读取团队标准，并内置 6 套审查模板与语言检查清单按需装配。',
          gaveUp: '依赖一份固定不变的通用大提示词审查所有技术栈。',
          why: '脱离团队约定的审查容易变成审美争论；把团队真实规范和对应语言清单注入上下文，反馈才会贴近日常代码评审标准。',
          sources: [{ label: 'README · Team Standards', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/README.md' }],
        },
      ],
    },
    reflections: {
      sectionTitle: '实践中的迭代思考',
      tocLabel: '迭代思考',
      intro: '把 AI 代码审查真正跑在日常 Gitea PR 里之后，很多原先以为是「模型能力」的问题，其实都是工作流交互边界的问题。',
      items: [
        {
          index: 'R1',
          domain: '人机协作边界',
          title: '为什么「草稿优先」往往比「全自动回复」更有价值',
          whyNow:
            '在真实团队里，哪怕 AI 的准确率有 85%，剩下 15% 的噪音如果直接公开发到 PR 里，很快就会让同事对所有 AI 评论产生条件反射式的无视。',
          hardEdge:
            '草稿模式需要准确调用 Gitea 的 Pending Review 与 timeline 权限（read:user + write:repository + write:issue），并且保证外部运行容器不依赖本地代码挂载也能精准对齐行号。',
          principle: '让 AI 先把 80% 的脏活累活整理成可编辑草稿，把最终点击提交的签名权留给人类评审者，往往是 AI 融入团队摩擦最小的路径。',
          sources: [{ label: 'Draft Review Validation', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/docs/draft-review-validation.md' }],
        },
        {
          index: 'R2',
          domain: '上下文信噪比',
          title: '规范注入与增量范围，比换更贵的模型更直接提升质量',
          whyNow:
            '同一个模型，在丢给它整包历史 diff 且没有任何团队约束时，很容易挑一堆无关紧要的命名小刺；一旦限定到本次增量改动并加载语言清单与团队规范，命中真实 Bug 和安全隐患的比例会明显提高。',
          hardEdge:
            '规范文件本身如果太长也会稀释上下文，因此模板和语言清单需要按改动涉及的文件类型按需加载，而不是一股脑全塞进系统提示词。',
          principle: '好的 AI 工程工具核心竞争力不在调用了什么模型，而在「在正确时机喂入最小、最精准的上下文」。',
          sources: [{ label: 'README · Templates & Standards', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/README.md' }],
        },
      ],
    },
    implementations: {
      intro: '让整套审查流程稳定嵌入 Gitea / Forgejo 的几处关键实现：',
      items: [
        {
          index: '01',
          title: '基于 OpenCode 插件与隔离目录的运行包装',
          problem: '直接复用全局 OpenCode 配置容易与开发者个人配置冲突，且在 CI 环境中难以保证行为可复现。',
          approach: '将审查代理配置与自定义网关声明隔离在 .opencode-review/ 中，Docker 镜像预装 OpenCode 运行时与工具依赖，CI 直接按固定镜像运行。',
          cost: '需要同步维护镜像周度构建与版本固定建议，避免上游依赖变动影响稳定流水线。',
          sources: [{ label: 'Docker Workflow Template', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/templates/workflow-docker.yaml' }],
        },
        {
          index: '02',
          title: '显式自定义 Provider 注册支持私有网关',
          problem: '简单的 OPENAI_BASE_URL 往往只对官方目录内已知模型 ID 生效，遇到企业内网 9router、LiteLLM 等自定义模型名就会报错。',
          approach: '通过 .opencode-review/opencode.json 显式注册自定义 provider、端点与模型映射，让私有化网关与内置厂商拥有同等一等公民支持。',
          cost: '使用非内置模型 ID 时需要额外填写一次 provider 声明，但换来了彻底可预测的路由行为。',
          sources: [{ label: 'README · Custom Gateways', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/README.md' }],
        },
        {
          index: '03',
          title: '行级位置映射与结构化审查决策',
          problem: '模型生成的修改建议如果偏离 diff hunk 范围，Gitea API 会拒绝创建行内评论或落错位置。',
          approach: '在分析阶段结合 diff 上下文约束评论锚点，按问题类型与严重度输出结构化评论，再按模式选择直接提交决策或保存为人工草稿。',
          cost: '需针对 Gitea 与 Forgejo 不同版本的 Review API 细节做验证与权限声明。',
          sources: [{ label: 'Draft Review Validation', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/docs/draft-review-validation.md' }],
        },
      ],
    },
    verification: {
      intro: '围绕真实 Gitea / Forgejo PR 流程，验证覆盖 Docker Actions 触发、外部草稿模式与自定义网关接入：',
      metrics: [
        { label: 'Trigger Modes', value: 'Actions + Draft', note: '支持 /oc、/opencode 评论触发与外部 Docker 免侵入草稿模式。' },
        { label: 'Templates', value: '6 Built-in', note: '内置 6 套审查模板 + 按需加载的语言检查清单与团队规范。' },
        { label: 'Workspace Isolation', value: '.opencode-review/', note: '独立配置目录，零冲突共存于现有 .opencode/ 环境。' },
        { label: 'Delivery', value: 'GHCR Prebuilt', note: '单份 workflow 接入预构建镜像，免脚本安装与依赖编译。' },
      ],
      highlights: [
        '外部 Docker 草稿模式已附带完整的端到端验证记录与原生界面截图（docs/draft-review-validation.md），可在不改动目标仓库的情况下完成真实 PR 草稿写入与人工二次提交。',
      ],
      gatesIntro: '接入与验证的主要入口：',
      gates: [
        {
          label: 'templates/workflow-docker.yaml',
          body: '单文件接入 Gitea Actions，配置 OPENCODE_GIT_TOKEN 与模型密钥后通过 PR 或 /oc 评论触发。',
        },
        {
          label: 'ghcr.io/ccsert/opencode-review:latest (Draft Mode)',
          body: '从外部直接对指定仓库与 PR 生成待审草稿，无需修改目标仓库工作流或挂载源码。',
        },
        {
          label: 'install.sh --docker | --source | --both',
          body: '按团队需求选择极简镜像模式或完全可定制的源码模式安装。',
        },
      ],
      closingNote: '如需生产环境固定版本，建议在 workflow 中将镜像与模板引用锁定到具体 Tag 或完整 Commit SHA。',
    },
    status: {
      boundaries: [
        '面向 Gitea 与 Forgejo 的 PR 工作流设计；使用草稿模式时需要为 Token 授予 read:user、write:repository 与 write:issue 权限。',
        'AI 代码审查定位是辅助发现明显 Bug、安全隐患与规范偏离，不替代人工对业务语义和架构演进的最终拍板。',
        '使用自建或非内置模型 ID 时，需在 .opencode-review/opencode.json 中显式注册自定义 provider。',
      ],
      closingNote: '项目采用 MIT 协议开源，完整中英文配置说明、模板与草稿验证文档均在公开仓库维护。',
      closingLink: { label: 'github.com/ccsert/opencode-review-gitea', href: 'https://github.com/ccsert/opencode-review-gitea' },
    },
    linkGroups: [
      {
        title: '项目与文档',
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/ccsert/opencode-review-gitea', external: true },
          { label: '中文文档 (README_zh.md)', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/README_zh.md', external: true },
          { label: '草稿模式验证与截图', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/docs/draft-review-validation.md', external: true },
        ],
      },
      {
        title: '模板与镜像',
        links: [
          { label: 'Docker Workflow 模板', href: 'https://github.com/ccsert/opencode-review-gitea/blob/main/templates/workflow-docker.yaml', external: true },
          { label: 'GHCR 预构建镜像', href: 'https://ghcr.io/ccsert/opencode-review', external: true },
          { label: 'OpenCode 插件体系', href: 'https://opencode.ai', external: true },
        ],
      },
      {
        title: '本站',
        links: [
          { label: '全部博客与案例', href: '/blog', external: false },
          { label: '首页项目区', href: '/#projects', external: false },
          { label: '实验场动手试', href: '/archive#play=opencode-review-gitea', external: false },
        ],
      },
    ],
    tocNote: '事实核对自 opencode-review-gitea 公开仓库、工作流模板与草稿验证文档。',
  },

  {
    slug: 'omz-pm',
    projectSlug: 'omz-pm',
    href: '/work/omz-pm',
    projectName: 'omz-pm',
    shortTitle: 'omz-pm：用 Rust 做可预览、可回退的 OMZ 管理器',
    category: '终端体验 · Rust CLI / TUI',
    publishedAt: '2026-09-05',
    readingTime: '8 min',
    pageTitle: `omz-pm 案例：怎样让一个命令行配置工具值得放心尝试｜${SITE_CONFIG.domain}`,
    pageDescription:
      'omz-pm 是一个用 Rust + Ratatui 构建的 Oh My Zsh 插件与主题管理器：编译内置 359 个插件中文词典与全文翻译 README、144 个主题真彩预览与子 shell 试穿、启动耗时 bench，以及 diff → 确认 → 时间戳备份 → 原子替换的零损写入路径。',
    eyebrow: '// BLOG · CASE STUDY · OMZ-PM',
    title: '怎样让一个命令行配置工具值得放心尝试',
    lede:
      'Oh My Zsh 自带 359 个插件和 144 个主题，但绝大多数人只用过其中三五个——因为查文档太费劲、试主题太麻烦，而且谁都不想把每天干活的 ~/.zshrc 改坏。omz-pm 用一个零外网依赖的 Rust TUI / CLI，把发现、预览、测速与原子安全写入串成了一条有退路的工作流。',
    summary:
      'Rust + Ratatui 构建的 Oh My Zsh 管理器：内置 359 插件中文词典与翻译 README、144 主题实时试穿、启动耗时 bench，以及逐字节保真的 diff → 备份 → 原子写入。',
    accentColor: '#dfff63',
    accentColorLight: '#5a7016',
    cover: {
      src: '/projects/omz-pm/cover.jpg',
      alt: 'omz-pm 封面：在终端里预览插件与主题，并在写入前展示清晰的差异与备份路径',
      caption: '359 CURATED PLUGINS + 144 THEMES → LIVE PREVIEW & BENCH → DIFF → BACKUP → ATOMIC WRITE',
    },
    repoUrl: 'https://github.com/ccsert/omz-pm',
    playHref: '/archive#play=omz-pm',
    metaItems: [
      { label: 'Status', value: 'Open Source · Released' },
      { label: 'Built-in Dict', value: '359 Plugins · 144 Themes' },
      { label: 'Write Path', value: 'Diff → Backup → Atomic' },
      { label: 'Network', value: 'Zero Runtime Telemetry' },
      { label: 'License', value: 'MIT' },
    ],
    stackItems: ['Rust', 'Ratatui', 'Zsh', 'Oh My Zsh', 'CLI / TUI'],
    problem: {
      paragraphs: [
        '每个用 Zsh 的开发者几乎都装过 Oh My Zsh，但它的 359 个内置插件和 144 个主题就像藏在深井里的工具箱：想知道某个插件到底做什么、定义了哪些快捷别名，得去翻冗长的英文 Wiki；想换个主题，得反复改 ~/.zshrc 再重开终端。',
        '更现实的心理障碍来自信任：~/.zshrc 里通常攒了几年手写的环境变量、代理函数、路径钩子和注释。任何企图“帮你自动重写配置文件”的工具，只要有一次误删注释或者把多行数组写乱，用户立刻就会卸载它。',
        'omz-pm 的核心问题其实很简单：能不能把「搜得到、看得懂、先试穿、测耗时」做得足够顺手，同时用严格的差异预览、时间戳备份和逐字节保真的解析器，让每一次改动都看得清、退得回？',
      ],
      contrasts: [
        {
          kind: 'before',
          eyebrow: '常见痛点 · 手工管理 Oh My Zsh',
          title: '盲翻英文 Wiki、试错慢、怕改坏 ~/.zshrc',
          points: [
            '359 个插件散落在目录和英文文档里，记不住别名来自哪个插件，也不敢随便开启拖慢启动。',
            '换主题需要改配置、重新加载、看效果、不满意再改回去，试三五个就没耐心了。',
            '很多配置工具粗暴重写整份 rc 文件，容易弄丢原有注释、条件判断或自定义数组写法。',
          ],
        },
        {
          kind: 'after',
          eyebrow: 'omz-pm 的设计路径 · 可理解、可试穿、可回退',
          title: '内置完整中文词典、真实子 shell 试穿、原子保真写入',
          points: [
            '编译内置 359 插件中文摘要、用法、别名索引与全文翻译 README，支持别名反查与 18 类筛选。',
            '144 个主题支持 print -P 真彩预览，按 i 直接起真实子 shell 试穿，退出即回到原状。',
            '所有修改强制走 diff 预览 → 确认 → 时间戳备份 → 临时文件原子替换，其余内容逐字节原样保留。',
          ],
        },
      ],
    },
    architecture: {
      intro:
        'omz-pm 编译为单个原生 Rust 二进制：运行时完全不联网，内嵌词典与翻译文档、直接解析本地 Oh My Zsh 目录与 ~/.zshrc，同时对外暴露 Ratatui 交互式 TUI 与可脚本化 CLI。',
      ariaLabel: 'omz-pm 单二进制同时提供 Ratatui TUI 与 CLI，读取编译内置词典与本地 OMZ 目录，并通过保真解析与原子安全写入管理 ~/.zshrc',
      ingress: {
        kind: 'client',
        eyebrow: 'INTERFACE · 双模式入口',
        name: 'Ratatui TUI & Scriptable CLI',
        points: [
          'TUI：实时搜索、18 类筛选、README 渲染阅读、主题试穿、备份回滚',
          'CLI：list / info / which / aliases / readme / theme / bench / restore',
          '全命令支持 --zshrc <path> 隔离测试与自定义路径',
        ],
      },
      core: {
        kind: 'gateway',
        eyebrow: 'ENGINE · 原生 Rust 单二进制',
        name: 'omz-pm Core（零运行时联网）',
        points: [
          '保真 ~/.zshrc 解析器：兼容单/多行数组、plugins+=、注释、引号与 $var',
          '源码级别名提取器 + 幽灵插件检测（已配置但磁盘缺失）',
          '隔离 zsh 子进程执行器：print -P 真彩预览、交互试穿与去预热中位数 bench',
        ],
      },
      outputs: [
        {
          kind: 'control',
          eyebrow: 'KNOWLEDGE · 编译内置知识层',
          name: '359 插件中文词典 & 全文翻译',
          points: [
            '摘要、实用指南、带注释别名与全文翻译 README 编译进二进制',
            '支持 ~/.config/omz-pm/translations.json 免重编覆盖或补充自定义插件',
          ],
        },
        {
          kind: 'bytes',
          eyebrow: 'SAFETY NET · 原子写入安全网',
          name: 'Diff → Backup → Atomic Rename',
          points: [
            '写入前强制展示 diff，确认后生成时间戳备份，通过临时文件原子重命名落盘',
            '回滚前自动快照当前 ~/.zshrc，确保任何一次恢复本身也可再次撤销',
          ],
        },
      ],
      note: '除了安装脚本下载 SHA-256 校验的预编译二进制之外，omz-pm 运行时从不向外部发起任何网络请求，开箱即离线可用。',
    },
    constraints: {
      intro: '开发一个直接修改用户核心 shell 配置文件的工具，容错率和克制感比堆砌功能重要得多。',
      items: [
        {
          index: '01',
          title: '~/.zshrc 除目标片段外必须逐字节无损保留',
          body: '解析器必须正确识别单行与多行 plugins=(...)、plugins+=、行内注释、引号和 $var 变量项，绝不格式化或改写文件里的其他任何一行。',
        },
        {
          index: '02',
          title: '任何写盘都不可跳过「差异预览 + 自动备份 + 原子替换」',
          body: '无论在 TUI 里批量开关插件、清理幽灵插件还是切换主题，都统一走 diff 预览 → 确认 → 时间戳备份 → 临时文件 atomic rename，甚至连执行 restore 回滚前也会先快照当前文件。',
        },
        {
          index: '03',
          title: '运行时零网络依赖，文档体验开箱即秒开',
          body: '全部 359 条中文词典与全文翻译 README 编译进二进制，翻看文档和按别名搜索毫秒级响应，无需在线拉取也不产生任何遥测。',
        },
        {
          index: '04',
          title: '预览即真实：不用假样式模拟 Zsh 主题',
          body: '主题预览直接通过真实 zsh 的 print -P 渲染真彩提示符，试穿模式直接派生临时交互式 zsh，所见即所得，退出后环境干干净净。',
        },
      ],
    },
    decisions: {
      intro: '围绕“让尝试没有心理负担”，项目做了四项关键设计决策。',
      items: [
        {
          index: 'D1',
          title: '把 359 份中文词典与翻译 README 编译进二进制，同时留本地覆盖口',
          choice:
            '内嵌覆盖全部 359 个内置插件的精选中文条目与全文翻译，同时允许用户通过 ~/.config/omz-pm/translations.json 免重编扩展自定义插件说明。',
          gaveUp: '运行时请求外部翻译 API 或在线抓取 GitHub README。',
          why: '终端工具的爽感建立在“零延迟”之上；内嵌保证离线秒开，外部 JSON 覆盖则照顾到自定义插件与个人术语偏好。',
          sources: [{ label: 'README · Customizing translations', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
        {
          index: 'D2',
          title: '把「喜欢效果」和「写入配置」拆成两步（试穿 vs 启用）',
          choice:
            '主题界面区分预览（print -P 真彩输出）、试穿（i 启动完整交互式子 zsh）与启用（Enter 走 diff-backup 改写 ZSH_THEME=）。',
          gaveUp: '选中主题就立刻修改 ~/.zshrc 并要求用户手动 source。',
          why: '把探索成本降到零，用户才敢一口气试穿十几个主题；真正满意之后再进入受保护的写入链路。',
          sources: [{ label: 'README · Theme management', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
        {
          index: 'D3',
          title: '内置隔离 zsh 基准测试（omz-pm bench）',
          choice:
            '在隔离 zsh 子进程中排除预热轮次、取 N 轮中位数，量化每个已启用插件对 shell 启动耗时的真实贡献，TUI 内按 B 即可实时查看分布。',
          gaveUp: '只管开插件，不管越装越多之后终端打开变慢的副作用。',
          why: '“装了太多插件导致终端卡顿”是 Oh My Zsh 最经典的抱怨；给用户一把量化尺子，才能有依据地做减法。',
          sources: [{ label: 'README · Benchmarks', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
        {
          index: 'D4',
          title: 'TUI 与完整 CLI 共享同一套内核与安全写入管道',
          choice:
            '所有高频操作（list / info / which / aliases / theme / bench / backups / restore / enable / disable）既可在 TUI 交互完成，也可通过 CLI 写进 dotfiles 自动化脚本。',
          gaveUp: '只做纯交互界面而忽略自动化与快捷命令行查询场景。',
          why: '想随手查一句 `omz-pm which gco` 或在初始化脚本里批量启用插件时，CLI 比打开 TUI 更顺手；共用内核保证了行为和备份策略 100% 一致。',
          sources: [{ label: 'README · CLI', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
      ],
    },
    reflections: {
      sectionTitle: '终端工具的设计思考',
      tocLabel: '设计思考',
      intro: 'omz-pm 体量不大，却最直观地印证了一个信念：工具给用户的安全感，不是靠文案喊出来的，而是靠每一个可见状态和可逆动作兑现出来的。',
      items: [
        {
          index: 'R1',
          domain: '信任机制',
          title: '为什么「回滚操作本身也要先备份」',
          whyNow:
            '很多人做完备份恢复功能就觉得安全了，但真实使用中经常出现「手滑点错了一份更早的备份，结果把刚刚改好的配置覆盖没了」。',
          hardEdge:
            '回滚前自动给当前 ~/.zshrc 再打一个快照，再走临时文件原子重命名替换，才能保证任何一步操作都不会把用户推入死胡同。',
          principle: '真正的安全网不是「允许撤销一次」，而是让「撤销」本身也成为可撤销的安全动作。',
          sources: [{ label: 'README · Safety net', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
        {
          index: 'R2',
          domain: '发现与诊断',
          title: '从源码提取别名与幽灵插件检测：工具要主动帮人发现隐性问题',
          whyNow:
            '许多用户并不知道自己 ~/.zshrc 里早已堆着几个磁盘上已删除的“幽灵插件”，或者记不住 `gst` / `gco` 究竟是哪个插件定义的。',
          hardEdge:
            '不依赖静态手工表，直接从插件源码提取别名索引（连自定义插件也生效），并在启动时扫描配置与磁盘差异，在顶栏标出幽灵插件数量并支持按 x 走统一 diff 流程一键清理。',
          principle: '好的配置工具不仅被动响应点击，还能把配置文件里隐藏的熵增清楚地摆到台面上。',
          sources: [{ label: 'README · Plugin management', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
      ],
    },
    implementations: {
      intro: '支撑安全写入与流畅终端体验的三个核心实现细节：',
      items: [
        {
          index: '01',
          title: '逐字节保真的 ~/.zshrc 语法切片修改',
          problem: '用户的 ~/.zshrc 写法千奇百怪（多行 plugins 数组、plugins+= 追加、行内注释、带引号或环境变量条目），正则暴力替换极易误伤。',
          approach: '编写专用解析器精准定位 plugins 与 ZSH_THEME 片段的字节范围，仅替换目标区段并完整保留其余所有字节、注释与缩进，最后通过 diff 渲染给用户逐行确认。',
          cost: '需要针对各种边角 zsh 写法补充解析单测，远比整文件重新生成更花功夫，但这是零误伤的底线。',
          sources: [{ label: 'omz-pm 仓库', href: 'https://github.com/ccsert/omz-pm' }],
        },
        {
          index: '02',
          title: 'TUI 内 Markdown 渲染与源码级别名反查',
          problem: '终端里看纯文本 README 表格错位、层级不清；而用户常常只记得缩写别名却不知道对应哪个插件。',
          approach: '内置终端 Markdown 渲染器（对齐表格、样式化标题、链接与代码块）阅读全文翻译 README，并从每个插件脚本源码提取别名，支持直接搜索 `gst` 或执行 `omz-pm which gco`。',
          cost: '需要维护 359 条中文翻译质量并在不同终端宽度下保持 Markdown 排版可读。',
          sources: [{ label: 'README · Features', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
        {
          index: '03',
          title: '跨平台预编译分发与校验安装脚本',
          problem: '很多 Zsh 用户机器上没有安装 Rust 工具链，源码编译门槛高；国内网络拉取 GitHub Release 也常不稳定。',
          approach: '发布 macOS / Linux（aarch64 & x86_64）预编译归档，install.sh 自动识别平台、校验 SHA-256 并安装到 ~/.local/bin，同时提供 --cn 镜像与自定义 OMZ_PM_MIRROR 前缀。',
          cost: '需要维护跨架构 CI 构建矩阵与校验和清单，确保二进制可独立核验。',
          sources: [{ label: 'README · Install', href: 'https://github.com/ccsert/omz-pm/blob/main/README.md' }],
        },
      ],
    },
    verification: {
      intro: '围绕配置解析安全性、跨平台构建与真实 Zsh 运行环境，项目保持持续集成与隔离验证：',
      metrics: [
        { label: 'Plugin Dictionary', value: '359 / 359', note: '覆盖 Oh My Zsh 全部内置插件的中文摘要、用法、别名与翻译 README。' },
        { label: 'Theme Preview', value: '144 + Custom', note: '支持全部内置主题与 $ZSH_CUSTOM/themes 真彩预览及交互试穿。' },
        { label: 'Write Safety', value: 'Atomic + Backup', note: '每次写盘强制 diff 确认、时间戳备份、临时文件原子重命名。' },
        { label: 'Release Targets', value: '4 Prebuilt Bins', note: 'aarch64 / x86_64 × macOS / Linux，安装脚本自动校验 SHA-256。' },
      ],
      highlights: [
        '所有 CLI 命令均支持 --zshrc <path> 传入临时配置文件进行隔离回归测试，不触碰宿主机真实环境；CI 流水线覆盖 Rust 测试与多架构发行包构建。',
      ],
      gatesIntro: '日常验证与测速常用入口：',
      gates: [
        {
          label: 'omz-pm --zshrc /tmp/test.zshrc',
          body: '指向隔离配置文件验证解析、diff 预览、时间戳备份与原子写入行为。',
        },
        {
          label: 'omz-pm bench --runs 5',
          body: '在隔离 zsh 中排除预热后统计各插件加载中位数耗时，量化启动瓶颈。',
        },
        {
          label: 'omz-pm backups && omz-pm restore <index>',
          body: '验证备份管理、自动清理保留策略（--keep N）以及恢复前自动快照回滚闭环。',
        },
      ],
      closingNote: '安装脚本支持 --version 固定版本、--build 源码编译与 --uninstall 干净卸载。',
    },
    status: {
      boundaries: [
        '面向使用 Oh My Zsh 的 Zsh 环境（macOS / Linux），不面向 Bash、Fish 或非 OMZ 框架（如 Zim、Zinit）管理。',
        '359 条内置中文词典与翻译 README 针对 Oh My Zsh 官方内置插件整理；第三方自定义插件可通过 ~/.config/omz-pm/translations.json 自行补充说明。',
        '如果 ~/.zshrc 中通过极其动态的 shell 条件逻辑拼接 plugins 变量，写入前请仔细核对 diff 预览结果。',
      ],
      closingNote: '项目采用 MIT 协议开源，可在 GitHub 仓库查看界面截图、全部快捷键说明与各平台预编译发行包。',
      closingLink: { label: 'github.com/ccsert/omz-pm', href: 'https://github.com/ccsert/omz-pm' },
    },
    linkGroups: [
      {
        title: '项目与发行',
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/ccsert/omz-pm', external: true },
          { label: 'GitHub Releases', href: 'https://github.com/ccsert/omz-pm/releases', external: true },
          { label: '中文 README', href: 'https://github.com/ccsert/omz-pm/blob/main/README.zh-CN.md', external: true },
        ],
      },
      {
        title: '快捷参考',
        links: [
          { label: '安装脚本 (install.sh)', href: 'https://github.com/ccsert/omz-pm/blob/main/install.sh', external: true },
          { label: 'CI 构建流水线', href: 'https://github.com/ccsert/omz-pm/actions/workflows/ci.yml', external: true },
        ],
      },
      {
        title: '本站',
        links: [
          { label: '全部博客与案例', href: '/blog', external: false },
          { label: '首页项目区', href: '/#projects', external: false },
          { label: '实验场动手试', href: '/archive#play=omz-pm', external: false },
        ],
      },
    ],
    tocNote: '事实核对自 omz-pm 公开仓库、CLI 文档与 Release 说明。',
  },
];

export const LATEST_CASE_STUDY = CASE_STUDIES[0];

export function getCaseStudy(slug: string): CaseStudyPost | undefined {
  const normalized = slug.toLowerCase();
  return CASE_STUDIES.find(
    study => study.slug.toLowerCase() === normalized || study.projectSlug.toLowerCase() === normalized,
  );
}

export function getCaseStudyByProjectSlug(projectSlug: string): CaseStudyPost | undefined {
  return CASE_STUDIES.find(study => study.projectSlug === projectSlug);
}

export function getAdjacentCaseStudies(slug: string): {
  previous: CaseStudyPost | null;
  next: CaseStudyPost | null;
} {
  const index = CASE_STUDIES.findIndex(study => study.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? CASE_STUDIES[index - 1] : null,
    next: index < CASE_STUDIES.length - 1 ? CASE_STUDIES[index + 1] : null,
  };
}
