import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONFIG } from '@/app/lib/content/portfolio';
import styles from './page.module.css';

const pageTitle = `Arka 案例：用格式无关的 Go 微内核接住 26 种制品协议｜${SITE_CONFIG.domain}`;
const pageDescription =
  'Arka 是一个公开的 Go 通用制品库，面向平滑替代 Sonatype Nexus Repository 3：PostgreSQL 16 管状态与检索，S3 / RustFS / Azure Blob / 本地代理卸载管字节，26 种包格式以隔离插件接入并全部通过官方 CLI 矩阵。这篇案例记录它的约束、关键决策、实现难点和实测验证。';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/work/arka' },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/work/arka',
    siteName: SITE_CONFIG.domain,
    locale: 'zh_CN',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
  },
};

const metaItems = [
  { label: 'Version', value: 'v1.0.0-rc.2' },
  { label: 'Released', value: '2026-11-29' },
  { label: 'Licence', value: 'Apache-2.0' },
  { label: 'Formats', value: '26 / 26 CLIs' },
  { label: 'Checked', value: '2026-11-29' },
];

const stackItems = ['Go 1.26', 'PostgreSQL 16', 'S3 / RustFS / Azure Blob', 'React 19 Console', 'OpenAPI 3.1', 'Syft + Grype'];

const tocItems = [
  { id: 'problem', label: '问题' },
  { id: 'constraints', label: '约束' },
  { id: 'decisions', label: '关键决策' },
  { id: 'implementation', label: '实现要点' },
  { id: 'verification', label: '怎么验证' },
  { id: 'status', label: '现在的状态与边界' },
  { id: 'links', label: '相关链接' },
];

const constraintItems = [
  {
    title: '格式无关的微内核，由自动化测试强制守护',
    body: 'internal/core、internal/protocol、internal/httpapi 与 internal/store/postgres 严禁出现 switch repo.Format 或硬编码格式名；26 种格式插件完全自包含，不能互引也不能直接碰数据库。这组红线由 internal/archtest 在每次 go test 时自动检查。',
  },
  {
    title: 'PostgreSQL 16 是唯一的持久状态与协调层',
    body: '仓库、制品、资产、内容寻址索引、RBAC / Portable CSEL 权限、保留策略、分布式租约、异步任务队列（FOR UPDATE SKIP LOCKED）、跨副本失效通知（LISTEN/NOTIFY）与 trigram 全文搜索，全部收敛在单一 pgxpool 上，没有 Redis、Kafka 或 Elasticsearch，也没有平行 MemoryStore。',
  },
  {
    title: '字节不经过应用堆，尽可能零拷贝直出',
    body: '上传侧单遍流式计算 SHA-256 / SHA-1 / MD5 并内容寻址去重，下载侧按存储后端分别支持 S3 / RustFS 302 预签名重定向、Azure Blob 与本地文件系统 X-Accel-Redirect / X-Sendfile 卸载，同时保留完整的鉴权、审计与 206 Range / 304 ETag 语义。',
  },
  {
    title: '代码优先的单一 API 契约（/api/v1）',
    body: '所有管理与认证接口通过 Huma v2 注册在 /api/v1，Go 结构体即单一真相源，自动导出 OpenAPI 3.1，同时生成 Go SDK（pkg/client）、arkactl CLI 与前端 TypeScript + Zod SDK，CI 检查生成物零漂移。',
  },
  {
    title: '面向 Nexus 3 零停机切换，而非从零说服团队改流水线',
    body: '数据面原生挂载 /repository/{repo}/... 与 /v2/*，并可选开启 12 条受控白名单路由的 Nexus 3 REST 兼容适配器；内置预检、拓扑保留、断点 SHA-256 同步、失败项重试与 CI 切换门禁。',
  },
];

const decisions = [
  {
    index: 'D1',
    title: '用 SPI 插件隔离 26 种格式，不改核心表结构',
    choice:
      '每个包生态实现 spi.FormatDriver，在 cmd/arka/main.go 一行注册；PostgreSQL 迁移里禁止 CHECK (format IN (...)) 或按格式分表，由 20 个顺序嵌入式迁移统一建模。',
    gaveUp: '按格式建专用表、在核心服务里按格式写特判分支。',
    why: '每新增一种协议只需 3–4 个文件，不会引发核心层和前端管理台的散弹式修改；从最早 9 种核心格式一路扩到 26 种（含 APT、RPM、NuGet、Helm、Hugging Face、Terraform、Swift、OHPM 等），微内核与数据库表结构几乎零改动。',
    sources: ['AGENTS.md', 'docs/ARCHITECTURE.md'],
  },
  {
    index: 'D2',
    title: '把控制面、队列与检索全部交给 PostgreSQL 16',
    choice:
      '会话级 pg_advisory_lock 串行迁移与维护任务，FOR UPDATE SKIP LOCKED 驱动多副本异步 Worker，LISTEN/NOTIFY 广播策略与缓存失效，pg_trgm + 物化增量统计支撑百万资产检索。',
    gaveUp: '外挂 Redis、消息队列、独立搜索引擎和旁路缓存集群。',
    why: '部署和排障表面积直接降到「无状态 Go 副本 + PostgreSQL + 对象存储」。即使丢了一条通知，持久任务表与租约心跳依然能兜底恢复；通过基准脚本在 100 万资产 / 1,000 仓库规模下把低频搜索压到 p95 3.96 ms。',
    sources: ['docs/PERFORMANCE.md', 'docs/OPERATIONS.md'],
  },
  {
    index: 'D3',
    title: '扫描器独立成无出网边车（arka-scanner）',
    choice:
      '通过 EventBus 触发异步扫描任务，把 Syft SBOM 生成与 Grype 离线漏洞匹配拆进独立容器 arka-scanner，配合只读漏洞库 PVC、零出网 NetworkPolicy 和并发/磁盘背压保护；Group 成员之间按 SHA-256 复用扫描证据。',
    gaveUp: '在主服务进程里直接执行外部扫描工具或在线拉取漏洞库。',
    why: '解包和漏洞扫描是 CPU、内存和临时磁盘波动最大的环节，拆成独立边车能守住主服务 ~35–51 MiB 的低内存水位；离线只读库和默认拒绝（fail-closed）下载隔离也更贴合内网合规环境。',
    sources: ['docs/zh-CN/guides/scanner.md', 'docs/zh-CN/security-and-governance.md'],
  },
  {
    index: 'D4',
    title: '原生兼容 /repository/{repo}/... + 可选受限 Nexus REST 适配器',
    choice:
      '数据面直接沿用 Nexus 3 的 /repository/{repo}/... 路径约定和 Hosted / Proxy / Group 语义；需要兼容旧 CI 脚本时，显式开启默认关闭的 internal/compat/nexus3（仅暴露 12 条只读/上传白名单路由）。',
    gaveUp: '全量复刻 Nexus 3 私有 Groovy/管理 API，或要求用户先改完所有构建脚本再切流。',
    why: '绝大部分流水线只需要把域名切到 Arka 就能继续跑；把历史 REST 兼容收口成独立、可审计、默认关闭的薄适配层，既能平滑渡过切换期，又不会污染 /api/v1 的长期契约。',
    sources: ['docs/zh-CN/migration-nexus3.md', 'docs/zh-CN/adr/0001-nexus3-compat-adapter.md'],
  },
  {
    index: 'D5',
    title: '发行制品与离线验签一并纳入自动化门禁',
    choice:
      'Release 流水线同时产出血统一致的 arka 主镜像、arka-scanner 边车镜像、OCI Helm Chart、服务端与独立 arkactl 归档，并生成 release-manifest.json、SHA256SUMS.txt 与 Sigstore Cosign 3 离线验签脚本。',
    gaveUp: '只推二进制不签章、把构建通过等同于可交付。',
    why: '一个主打供应链扫描与签名的制品库，自身的发布链路也应该经得起离线校验。',
    sources: ['docs/zh-CN/release-verification.md', 'docs/API_STABILITY.md'],
  },
];

const implementations = [
  {
    index: '01',
    title: '9 条架构测试守住微内核边界',
    problem: '26 种包格式持续叠加时，很容易在核心层写进 format 特判、跨格式引用，或者把敏感字段直接序列化到 HTTP 响应。',
    approach:
      '在 internal/archtest 里用 Go AST 静态扫描做自动化门禁：禁止 core/httpapi/protocol/postgres 出现格式分支，禁止格式插件互引或直连 pgx，禁止 domain 模型挂 json tag 或出现 map[string]any，同时强制 SQL 迁移严格递增且无格式枚举，并同步校验 OpenAPI 与 Go/TS SDK 零漂移。',
    cost: '每次改动如果越界，单测直接失败，必须回到 SPI 抽象层解决，不能图省事打补丁。',
    sources: [
      { label: 'AGENTS.md', href: 'https://github.com/ccsert/arka/blob/main/AGENTS.md' },
      { label: 'API_STABILITY.md', href: 'https://github.com/ccsert/arka/blob/main/docs/API_STABILITY.md' },
    ],
  },
  {
    index: '02',
    title: '大包流式发布与零拷贝下载卸载',
    problem: '传统制品库在并发发布大体积 npm tarball / OCI layer 或高频拉取时，内存会随请求数线性暴涨，GC 抖动明显。',
    approach:
      '上传路径通过流式哈希与并行 SectionReader 分片写入 S3（32 MiB 并行 PUT 实测 304.28 MB/s），把 128 MiB npm 包发布时的堆内存从 892 MB 压降到 132 KB；下载路径在完成 RBAC、Portable CSEL 与安全隔离校验后，按后端能力签发 S3/RustFS 短期 302 预签名地址或本地代理 X-Accel-Redirect，同时支持 Range 206 与 ETag 304。',
    cost: '需要正确配置外部可达的 S3 publicEndpoint 或可信反向代理网段；对需要扫码门禁的流式代理下载，必须在放行前完成缓冲与校验。',
    sources: [
      { label: 'PERFORMANCE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md' },
      { label: 'README.zh-CN.md', href: 'https://github.com/ccsert/arka/blob/main/README.zh-CN.md' },
    ],
  },
  {
    index: '03',
    title: '按修订号索引的微秒级元数据 304 再验证',
    problem: 'APT、RPM、Helm、PyPI、npm 客户端频繁拉取索引文件，每次现算或回对象存储都会拖慢整个集群。',
    approach:
      '在 internal/spi/metadata_cache.go 实现按仓库修订号索引的 singleflight 元数据缓存，搭配 PostgreSQL LISTEN/NOTIFY 跨副本失效广播；缓存热态下处理 If-None-Match 304 再验证只需 3.41–4.17 µs，对象存储打开次数为 0。',
    cost: '所有写入和保留策略清理路径必须严格递增仓库修订号并触发失效通知，否则会返回过期索引。',
    sources: [
      { label: 'PERFORMANCE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md' },
      { label: 'ARCHITECTURE.md', href: 'https://github.com/ccsert/arka/blob/main/docs/ARCHITECTURE.md' },
    ],
  },
  {
    index: '04',
    title: '真实 Nexus 3 零停机迁移与对账闭环',
    problem: '存量 Nexus 3 往往混着多种格式、权限选择器（JEXL）、脏元数据和偶发上游 502，一次性全量导入极易半途报废。',
    approach:
      '把迁移拆成五段：预检与拓扑探测（preserve_topology）→ 按格式规划器跳过可再生元数据并断点同步 → 单项失败重试（retry-failed，不重复拉取已成功资产）→ 增量水位线同步 → SHA-256 校验与抽样字节流影子读对账（arkactl migration cutover-check）。无法自动翻译的权限规则会显式标记为 manual_required 或 blocked，默认阻断放行。',
    cost: '实机切换前必须正视所有 manual_required / blocked 项，不能靠静默跳过凑「100% 迁移成功」。',
    sources: [
      { label: 'migration-nexus3.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/migration-nexus3.md' },
      { label: 'OPERATIONS.md', href: 'https://github.com/ccsert/arka/blob/main/docs/OPERATIONS.md' },
    ],
  },
  {
    index: '05',
    title: '多副本无状态高可用与防竞态 Blob GC',
    problem: '多个副本同时跑定时清理和垃圾回收时，既可能重复扫描，也可能在并发上传瞬间误删刚写入的物理字节。',
    approach:
      '定时维护任务用 PostgreSQL 会话级 advisory lock 与 scheduler_leases 保证单点执行；Blob GC 采用两阶段防竞态设计——先在事务中原子删除不再被 assets 引用的 blobs 记录，再清理对象存储里的物理字节，并配合语义级 Maven Build / OCI Manifest Graph 保留策略避免删断镜像层引用链。',
    cost: '对大仓库的清理策略需要控制批大小并监控长事务，确保不拖慢在线写入。',
    sources: [
      { label: 'OPERATIONS.md', href: 'https://github.com/ccsert/arka/blob/main/docs/OPERATIONS.md' },
      { label: 'security-and-governance.md', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/security-and-governance.md' },
    ],
  },
];

const metrics = [
  { label: 'Idle / Migration RSS', value: '35 / 50.95 MiB', note: 'Linux Arka 二进制 + 5 个异步 worker，3,356 项实时迁移峰值。' },
  { label: '1M Assets · SHA-256', value: 'p95 1.58 ms', note: '1,000 仓库 / 100 万资产，PostgreSQL 16.14，773.6 ops/s。' },
  { label: 'Global Search · 1M', value: 'p95 3.96 ms', note: 'Trigram + RBAC 过滤检索，较加索引前提速 261 倍。' },
  { label: 'Nexus 3.76.1 Cutover', value: '3,376 / 3,376', note: '100% SHA-256 校验通过，增量同步 4.64 s，重试 0 重复拉取。' },
];

const gates = [
  { label: 'make verify && pnpm --dir console test', body: 'Go -race 单测、9 条 archtest 架构守卫、OpenAPI 3.1 与 Go/TS SDK 零漂移校验、Console Vitest 与按路由拆包构建、11 份部署清单渲染与 3 个二进制编译。' },
  { label: 'make db-up && make test-e2e && make test-s3', body: '真实 PostgreSQL 16 + RustFS 集成测试，覆盖认证、多格式协议、S3 分片与 302 预签名、迁移与扫描闭环。' },
  { label: './scripts/cli-matrix-all.sh --wave all', body: '26 / 26 官方原生包管理器矩阵验收（0 失败 / 0 跳过），覆盖发布、冷拉取、Proxy / Group 与字节一致性。' },
  { label: './scripts/verify-real-projects.sh & verify-nexus3-live-migration.sh', body: '754 节点 npm/pnpm/Yarn + Go sumdb + PyPI + Maven 真实工程离线安装，以及真实 sonatype/nexus3:3.76.1 故障注入与切流实机验证。' },
  { label: './scripts/perf/run_ab_bench.sh & ./scripts/backup-drill.sh', body: '100 万资产 / 1,000 仓库可复现基准，以及 PostgreSQL + RustFS + 凭据密钥整套备份与裸机恢复演练。' },
];

const boundaries = [
  '当前最新发布为候选版 v1.0.0-rc.2（2026-11-29），许可证 Apache-2.0，正在走 1.0.0 GA 正式发布前的最终核验。',
  '26 种格式全部在隔离 Quickstart 环境通过官方原生 CLI 验证，但长尾生态的极端冷门客户端参数仍需按实际工作负载持续回归。',
  '100 万资产基准和 Nexus 3.76.1 实机迁移均在隔离本地容器栈（Apple Silicon / Linux 容器、PostgreSQL 16.14、RustFS 1.0.4）上可复现测得，不是跨机房生产压测承诺。',
  'Nexus 3 兼容适配器默认关闭，仅覆盖 12 条核心 CI 路由，不打算复刻 Nexus 3 私有管理接口或 Groovy 脚本体系。',
  '离线漏洞扫描边车要求外部运维提供定期更新的只读 Grype 漏洞库，过期后会按策略拒绝放行，不会偷偷联网拉取。',
];

const linkGroups = [
  {
    title: '项目与发行',
    links: [
      { label: 'GitHub 仓库', href: 'https://github.com/ccsert/arka' },
      { label: 'Releases (v1.0.0-rc.2)', href: 'https://github.com/ccsert/arka/releases' },
      { label: '中文在线文档', href: 'https://ccsert.github.io/arka/zh-CN/' },
      { label: '中文 README', href: 'https://github.com/ccsert/arka/blob/main/README.zh-CN.md' },
    ],
  },
  {
    title: '这份案例引用的文档',
    links: [
      { label: '工程宪法 (AGENTS.md)', href: 'https://github.com/ccsert/arka/blob/main/AGENTS.md' },
      { label: '系统架构说明', href: 'https://github.com/ccsert/arka/blob/main/docs/ARCHITECTURE.md' },
      { label: '百万资产性能与调优', href: 'https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md' },
      { label: '运维与灾备手册', href: 'https://github.com/ccsert/arka/blob/main/docs/OPERATIONS.md' },
      { label: 'Nexus 3 迁移与切换指南', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/migration-nexus3.md' },
      { label: '安全治理与供应链扫描', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/security-and-governance.md' },
      { label: '独立扫描边车指南', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/guides/scanner.md' },
      { label: '发行离线验签指南', href: 'https://github.com/ccsert/arka/blob/main/docs/zh-CN/release-verification.md' },
    ],
  },
  {
    title: '本站',
    links: [
      { label: '首页项目区', href: '/#projects' },
      { label: '实验场动手试', href: '/archive#play=arka' },
      { label: '实验场读设计思路', href: '/archive#read=arka' },
    ],
  },
];

export default function ArkaCaseStudyPage() {
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>{'// CASE STUDY · 公开项目'}</p>
          <h1 className={styles.title}>用格式无关的 Go 微内核接住 26 种制品协议</h1>
          <p className={styles.lede}>
            Arka 是一个采用洁净室方式实现的云原生通用制品库，目标是平滑替代动辄占用数 GB 内存的 Sonatype Nexus Repository 3。
            它用单个 Go 二进制、PostgreSQL 16 和可插拔对象存储承接 26 种原生包协议，同时把架构边界、零停机迁移与供应链隔离做成可复现的验证链。
          </p>

          <div className={styles.cover}>
            <Image
              src="/projects/arka/cover.jpg"
              alt="Arka 封面：多条协议流汇入极简拱门，再分流到数据库与对象存储块"
              width={1600}
              height={900}
              priority
              sizes="(max-width: 1400px) 100vw, 1340px"
              className={styles.coverImage}
            />
          </div>

          <dl className={styles.metaStrip}>
            {metaItems.map(item => (
              <div className={styles.metaItem} key={item.label}>
                <dt className={styles.metaLabel}>{item.label}</dt>
                <dd className={styles.metaValue}>{item.value}</dd>
              </div>
            ))}
          </dl>

          <ul className={styles.stackList}>
            {stackItems.map(item => (
              <li className={styles.stackTag} key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className={styles.shell}>
        <div className={styles.layout}>
          <div className={styles.content}>
            <section className={styles.section} id="problem">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>01</span>
                <h2 className={styles.sectionTitle}>问题</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>
                  通用制品库真正难驯服的地方，往往不在协议本身，而在「膨胀的运行时」和「脆弱的迁移成本」。
                </p>
                <p>
                  传统 JVM 制品库常驻就要吃掉 4–8 GB 内存，升级和冷启动沉重；而另起炉灶重写一个仓库时，团队又容易陷入两种极端：
                  要么为了覆盖更多生态在核心代码和数据库里写满格式特判，最后演变成难以维护的大泥球；要么堆进 Redis、MQ、Elasticsearch 一整套中间件，
                  顺带把所有现有 CI 流水线的仓库地址全部推翻重来。
                </p>
                <p>
                  Arka 想验证的是另一条路径：能不能只保留 <strong>单个 Go 二进制 + PostgreSQL 16 + 对象存储</strong>，用严格隔离的 SPI 插件承接
                  26 种原生包格式，同时原生兼容 <code>/repository/{'{repo}'}/...</code> 路径，让存量 Nexus 3 能够带着校验凭证平滑切流？
                </p>
              </div>
            </section>

            <section className={styles.section} id="constraints">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>02</span>
                <h2 className={styles.sectionTitle}>约束</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>
                  动手之前先把不可妥协的工程红线写进{' '}
                  <a href="https://github.com/ccsert/arka/blob/main/AGENTS.md" target="_blank" rel="noopener noreferrer">
                    AGENTS.md
                  </a>
                  ，再交给自动化架构测试盯着执行。
                </p>
              </div>
              <ul className={styles.constraintList} data-reveal-group>
                {constraintItems.map(item => (
                  <li className={styles.constraintItem} key={item.title}>
                    <h3 className={styles.constraintTitle}>{item.title}</h3>
                    <p className={styles.constraintBody}>{item.body}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.section} id="decisions">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>03</span>
                <h2 className={styles.sectionTitle}>关键决策</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>每张卡片写三件事：选了什么，放弃了什么，为什么。</p>
              </div>
              <div className={styles.decisionGrid} data-reveal-group>
                {decisions.map(decision => (
                  <article className={styles.decisionCard} key={decision.index}>
                    <header className={styles.decisionHead}>
                      <span className={styles.decisionIndex}>{decision.index}</span>
                      <h3 className={styles.decisionTitle}>{decision.title}</h3>
                    </header>
                    <dl className={styles.decisionRows}>
                      <div className={styles.decisionRow}>
                        <dt className={styles.decisionLabel}>选择</dt>
                        <dd className={styles.decisionValue}>{decision.choice}</dd>
                      </div>
                      <div className={styles.decisionRow}>
                        <dt className={styles.decisionLabel}>放弃了</dt>
                        <dd className={styles.decisionValue}>{decision.gaveUp}</dd>
                      </div>
                      <div className={styles.decisionRow}>
                        <dt className={styles.decisionLabel}>为什么</dt>
                        <dd className={styles.decisionValue}>{decision.why}</dd>
                      </div>
                    </dl>
                    <p className={styles.decisionSource}>
                      {decision.sources.map((source, index) => (
                        <span key={source}>
                          {index > 0 ? ' · ' : ''}
                          <a href={`https://github.com/ccsert/arka/blob/main/${source}`} target="_blank" rel="noopener noreferrer">
                            {source}
                          </a>
                        </span>
                      ))}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className={styles.section} id="implementation">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>04</span>
                <h2 className={styles.sectionTitle}>实现要点</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>下面是几个决定系统能否真正跑稳的工程细节，每一条都能在公开仓库里直接对照源码与脚本核验。</p>
              </div>
              <ol className={styles.implList} data-reveal-group>
                {implementations.map(item => (
                  <li className={styles.implItem} key={item.index}>
                    <div className={styles.implHead}>
                      <span className={styles.implIndex}>{item.index}</span>
                      <h3 className={styles.implTitle}>{item.title}</h3>
                    </div>
                    <p className={styles.implRow}>
                      <span className={styles.implLabel}>问题</span>
                      <span className={styles.implValue}>{item.problem}</span>
                    </p>
                    <p className={styles.implRow}>
                      <span className={styles.implLabel}>做法</span>
                      <span className={styles.implValue}>{item.approach}</span>
                    </p>
                    <p className={styles.implRow}>
                      <span className={styles.implLabel}>代价</span>
                      <span className={styles.implValue}>{item.cost}</span>
                    </p>
                    <p className={styles.implSources}>
                      {item.sources.map(source => (
                        <a key={source.label} href={source.href} target="_blank" rel="noopener noreferrer">
                          {source.label} ↗
                        </a>
                      ))}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.section} id="verification">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>05</span>
                <h2 className={styles.sectionTitle}>怎么验证</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>
                  下面的实测数据来自仓库内可复现的黑盒脚本与{' '}
                  <a href="https://github.com/ccsert/arka/blob/main/docs/PERFORMANCE.md" target="_blank" rel="noopener noreferrer">
                    PERFORMANCE.md
                  </a>
                  ，测试环境为 Apple Silicon 宿主机上的 Linux 容器、PostgreSQL 16.14 与 RustFS 1.0.4。它们用于记录回归基线与瓶颈优化前后对比，
                  不替代目标生产集群的容量压测。
                </p>
              </div>
              <div className={styles.metricGrid} data-reveal-group>
                {metrics.map(metric => (
                  <div className={styles.metric} key={metric.label}>
                    <span className={styles.metricLabel}>{metric.label}</span>
                    <strong className={styles.metricValue}>{metric.value}</strong>
                    <span className={styles.metricNote}>{metric.note}</span>
                  </div>
                ))}
              </div>
              <div className={styles.prose} data-reveal>
                <p>
                  在真实大型项目验收中，754 节点的 <code>npm ci</code> 在双并发热缓存下耗时 <strong>6.55 s</strong>，
                  彻底断网的隔离模式下耗时 <strong>3.79 s</strong>（上游调用 0 次）；26 种包格式全部通过隔离 Quickstart 实例上的官方原生客户端读写验证。
                </p>
                <p>每次提交与发版主要依赖这五道自动化闸门：</p>
              </div>
              <ul className={styles.gateList} data-reveal-group>
                {gates.map(gate => (
                  <li className={styles.gateItem} key={gate.label}>
                    <code className={styles.gateCommand}>{gate.label}</code>
                    <span className={styles.gateBody}>{gate.body}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.prose} data-reveal>
                <p>
                  发行产物同样遵循「构建通过 ≠ 交付完成」：<code>v1.0.0-rc.2</code> 的服务端归档、独立 <code>arkactl</code>、
                  <code>arka</code> 与 <code>arka-scanner</code> 多架构镜像以及 OCI Helm Chart 均附带 <code>release-manifest.json</code> 与
                  Sigstore Cosign 3 签名包，可通过 <code>scripts/verify-release-offline.sh</code> 在隔离环境独立校验。
                </p>
              </div>
            </section>

            <section className={styles.section} id="status">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>06</span>
                <h2 className={styles.sectionTitle}>现在的状态与边界</h2>
              </header>
              <ul className={styles.boundaryList} data-reveal-group>
                {boundaries.map(item => (
                  <li className={styles.boundaryItem} key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.prose} data-reveal>
                <p>
                  中文在线文档已托管在{' '}
                  <a href="https://ccsert.github.io/arka/zh-CN/" target="_blank" rel="noopener noreferrer">
                    ccsert.github.io/arka/zh-CN/
                  </a>
                  ，包含全部 26 种格式的客户端接入配置、Nexus 3 切换演练与灾备恢复脚本。
                </p>
              </div>
            </section>

            <section className={styles.section} id="links">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>07</span>
                <h2 className={styles.sectionTitle}>相关链接</h2>
              </header>
              <div className={styles.linkGrid} data-reveal-group>
                {linkGroups.map(group => (
                  <section className={styles.linkGroup} key={group.title}>
                    <h3 className={styles.linkGroupTitle}>{group.title}</h3>
                    <ul className={styles.linkList}>
                      {group.links.map(link => (
                        <li key={link.href}>
                          <a href={link.href}>{link.label}</a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </section>
          </div>

          <nav className={styles.toc} aria-label="本文目录">
            <p className={styles.tocTitle}>目录</p>
            <ol className={styles.tocList}>
              {tocItems.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ol>
            <p className={styles.tocNote}>
              事实核对自公开仓库与 v1.0.0-rc.2 Release，记录于 2026-11-29。
            </p>
          </nav>
        </div>
      </div>

      <section className={styles.diagramSection} aria-labelledby="diagram-title">
        <div className={styles.shell}>
          <h2 className={styles.diagramTitle} id="diagram-title" data-reveal>
            一张图：微内核、控制面与零拷贝字节面
          </h2>
          <div className={styles.diagram} data-reveal role="img" aria-label="26 种原生客户端经由 Arka 微内核访问 PostgreSQL 控制面与 S3/Azure/FS 字节面">
            <div className={styles.diagramNode} data-kind="client">
              <span className={styles.diagramKind}>26 种原生客户端</span>
              <strong className={styles.diagramName}>/repository/* · /v2/*</strong>
              <span className={styles.diagramList}>Maven · npm · PyPI · OCI · Go · Cargo</span>
              <span className={styles.diagramList}>APT · RPM · NuGet · Helm · HF · …</span>
              <span className={styles.diagramList}>Console · arkactl · 可选 Nexus REST</span>
            </div>
            <span className={styles.arrowHorizontal} aria-hidden="true" />
            <div className={styles.diagramNode} data-kind="gateway">
              <span className={styles.diagramKind}>单个 Go 静态二进制</span>
              <strong className={styles.diagramName}>Arka Micro-Kernel</strong>
              <span className={styles.diagramList}>26 Format SPI · Hosted / Proxy / Group</span>
              <span className={styles.diagramList}>RBAC / CSEL · Migration · 扫描边车协同</span>
            </div>
            <span className={styles.arrowHorizontal} aria-hidden="true" />
            <div className={styles.diagramStack}>
              <div className={styles.diagramNode} data-kind="control">
                <span className={styles.diagramKind}>控制面与协调层</span>
                <strong className={styles.diagramName}>PostgreSQL 16</strong>
                <span className={styles.diagramList}>元数据 · 权限 · 审计 · pg_trgm 检索</span>
                <span className={styles.diagramList}>SKIP LOCKED 队列 · LISTEN/NOTIFY</span>
              </div>
              <div className={styles.diagramNode} data-kind="bytes">
                <span className={styles.diagramKind}>零拷贝字节面</span>
                <strong className={styles.diagramName}>S3 / RustFS · Azure · FS</strong>
                <span className={styles.diagramList}>SHA-256 去重 · 302 预签名 / X-Accel 卸载</span>
                <span className={styles.diagramList}>旁路边车：arka-scanner (Syft + Grype)</span>
              </div>
            </div>
          </div>
          <p className={styles.diagramNote}>
            Arka 副本本身完全无状态：事务、锁、队列与搜索全部留在 PostgreSQL 16，已校验的不可变字节由对象存储或本地代理零拷贝直出。
          </p>
        </div>
      </section>
    </article>
  );
}
