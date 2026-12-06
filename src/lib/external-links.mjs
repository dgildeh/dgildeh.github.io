// Make links to other sites open in a new tab.
// `externalLinks` is a Sätteri hast plugin for Markdown content: it covers Markdown
// links and raw <a> tags written in posts. `isExternal` is also used by templates.
const SITE_HOSTS = new Set(['davidgildeh.com', 'www.davidgildeh.com']);

export function isExternal(href) {
  if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return false;
  try {
    return !SITE_HOSTS.has(new URL(href).hostname.toLowerCase());
  } catch {
    return false;
  }
}

function mergeRel(existing) {
  const rel = new Set(
    [].concat(existing ?? []).flatMap((r) => String(r).split(/\s+/)).filter(Boolean),
  );
  rel.add('noopener');
  rel.add('noreferrer');
  return [...rel];
}

// Opening <a ...> tags inside raw HTML.
const RAW_A_TAG = /<a\b[^>]*>/gi;
const attr = (tag, name) =>
  tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));

function rewriteRawTag(tag) {
  const href = attr(tag, 'href');
  if (!href || !isExternal(href[1] ?? href[2] ?? href[3])) return tag;
  let out = tag;
  if (!attr(out, 'target')) out = out.replace(/^<a\b/i, '<a target="_blank"');
  const rel = attr(out, 'rel');
  const merged = mergeRel(rel ? (rel[1] ?? rel[2] ?? rel[3]) : undefined).join(' ');
  out = rel ? out.replace(rel[0], ` rel="${merged}"`) : out.replace(/^<a\b/i, `<a rel="${merged}"`);
  return out;
}

export const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      if (!isExternal(node.properties?.href)) return;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', mergeRel(node.properties.rel));
    },
  },
  raw(node, ctx) {
    if (!/<a\b/i.test(node.value)) return;
    const value = node.value.replace(RAW_A_TAG, rewriteRawTag);
    if (value !== node.value) ctx.replaceNode(node, { type: 'raw', value });
  },
};
