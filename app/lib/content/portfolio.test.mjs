import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

async function loadTsModule(relativePath, replacements = {}) {
  let source = await readFile(new URL(relativePath, import.meta.url), 'utf8');
  for (const [from, to] of Object.entries(replacements)) {
    source = source.replaceAll(from, to);
  }
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: relativePath,
  });
  return `data:text/javascript;base64,${Buffer.from(transpiled.outputText).toString('base64')}`;
}

const portfolioUrl = await loadTsModule('./portfolio.ts');
const caseStudiesUrl = await loadTsModule('./case-studies.ts', {
  "'./portfolio'": JSON.stringify(portfolioUrl),
});

const {
  PORTFOLIO_PROJECTS,
  PUBLIC_EVIDENCE_CHECKED_AT,
  SITE_CONFIG,
} = await import(portfolioUrl);
const { CASE_STUDIES, getCaseStudy } = await import(caseStudiesUrl);

test('站点身份集中在单一配置源', () => {
  assert.deepEqual(SITE_CONFIG, {
    domain: 'me.ccsert.top',
    url: 'https://me.ccsert.top',
    email: 'ccsert@foxmail.com',
  });
});

test('公开项目索引只包含唯一、可追溯的 ccsert GitHub 仓库，且均关联完整案例', () => {
  assert.equal(PORTFOLIO_PROJECTS.length, 4);
  assert.equal(new Set(PORTFOLIO_PROJECTS.map(project => project.id)).size, PORTFOLIO_PROJECTS.length);
  assert.equal(new Set(PORTFOLIO_PROJECTS.map(project => project.slug)).size, PORTFOLIO_PROJECTS.length);

  for (const project of PORTFOLIO_PROJECTS) {
    assert.equal(project.repositoryUrl, `https://github.com/ccsert/${project.slug}`);
    assert.match(project.updated, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(project.capabilities.length >= 3);
    assert.equal(project.evidence.length, 3);
    assert.match(project.caseStudy, /^\/work\/[a-z0-9-]+$/);
    assert.ok(getCaseStudy(project.slug), `missing case study for ${project.slug}`);
  }
});

test('工程博客与完整案例覆盖全部公开项目且按发布时间倒序排列', () => {
  assert.equal(CASE_STUDIES.length, PORTFOLIO_PROJECTS.length);
  assert.equal(new Set(CASE_STUDIES.map(study => study.slug)).size, CASE_STUDIES.length);

  for (let i = 0; i < CASE_STUDIES.length; i += 1) {
    const study = CASE_STUDIES[i];
    assert.equal(study.href, `/work/${study.slug}`);
    assert.match(study.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(study.decisions.items.length >= 4);
    assert.ok(study.reflections.items.length >= 2);
    assert.ok(study.verification.metrics.length === 4);
    if (i > 0) {
      assert.ok(CASE_STUDIES[i - 1].publishedAt >= study.publishedAt, 'case studies should be sorted newest-first');
    }
  }
});

test('内容证据快照日期明确记录，避免把静态页面误认为实时数据', () => {
  assert.equal(PUBLIC_EVIDENCE_CHECKED_AT, '2026-12-07');
});
