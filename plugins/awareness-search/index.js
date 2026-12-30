import fs from 'node:fs';
import path from 'node:path';

function walk(directory) {
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : /\.mdx?$/.test(file) ? [file] : [];
  });
}

function clean(text) {
  return text
    .replace(/<figure[\s\S]*?<\/figure>/g, ' ')
    .replace(/<iframe[\s\S]*?\/>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^{}]*\}/g, ' ')
    .replace(/[`*_#>\[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function entry(file, docsDir) {
  const source = fs.readFileSync(file, 'utf8');
  const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  const metadata = frontmatter?.[1] || '';
  const value = key => metadata.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1]?.replace(/^['"]|['"]$/g, '') || '';
  const tags = (value('tags').match(/^\[(.*)\]$/)?.[1] || '')
    .split(',').map(tag => tag.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
  const body = source.slice(frontmatter?.[0].length || 0);
  const relative = path.relative(docsDir, file).replace(/\\/g, '/').replace(/\.mdx?$/, '');
  const route = relative.endsWith('/index') ? relative.slice(0, -6) : relative;
  return {
    title: value('title') || body.match(/^#\s+(.+)$/m)?.[1] || route,
    seoTitle: value('seo_title'),
    section: relative.includes('/') ? relative.split('/')[0] : '',
    isSection: relative.endsWith('/index'),
    description: value('description'),
    seoDescription: value('seo_description'),
    tags,
    body: clean(body),
    url: `/docs${value('slug') || `/${route}`}`,
  };
}

// A plain list of every guide, for AI tools that look for one: https://llmstxt.org
function llmsTxt(guides, {url, title}) {
  const line = guide => `- [${guide.seoTitle || guide.title}](${url}${guide.url}): ${guide.seoDescription || guide.description}`;
  const sections = guides.filter(guide => guide.isSection).sort((a, b) => a.title.localeCompare(b.title));
  return [
    `# ${title}`,
    '> Free guides to online scams, privacy, manipulation and digital safety, published by The Blue Signal. No login is needed.',
    `For emergency, fraud, child safety and mental health contacts by country, see ${url}/docs/get-help-in-your-country`,
    ...sections.map(section => [
      `## ${section.title}\n`,
      line(section),
      ...guides.filter(guide => guide.section === section.section && !guide.isSection).map(line),
    ].join('\n')),
  ].join('\n\n') + '\n';
}

export default function awarenessSearch(context) {
  const docsDir = path.join(context.siteDir, 'docs');
  return {
    name: 'awareness-search',
    getPathsToWatch() {
      return [path.join(docsDir, '**/*.{md,mdx}')];
    },
    async loadContent() {
      return walk(docsDir).map(file => entry(file, docsDir));
    },
    async contentLoaded({content, actions}) {
      await actions.createData('search-index.json', JSON.stringify(content));
    },
    async postBuild({content, outDir, siteConfig}) {
      fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt(content, siteConfig));
    },
  };
}
