import { readFileSync } from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { imageSize } from 'image-size';

export const SITE = {
  title: 'David Gildeh',
  /** Used for meta descriptions, RSS and the footer. */
  tagline: 'Engineer, founder and endlessly curious builder. Writing and talks on observability, startups, security and local-first software.',
  /** Home page hero; each entry is one line of the headline. */
  heroTitle: ['Engineer & Founder'],
  heroTagline: 'Thoughts on startups, technology and the world.',
  author: 'David Gildeh',
  avatar: '/imgs/site/profile-96.jpg',
  avatarLarge: '/imgs/site/profile-192.jpg',
  postsPerPage: 12,
  /** Google Analytics 4 measurement ID, added to every page in production builds. */
  googleAnalyticsId: 'G-1BF9MNFJ7T',
};

/** Top navigation. */
export const NAV = [
  { label: 'Blog', href: '/' },
  { label: 'About', href: '/about/' },
];

/**
 * Social profiles shown as icons in the header, mobile menu and footer.
 * `icon` picks the SVG in src/components/SocialIcon.astro. Remove a line to hide it.
 */
export const SOCIAL: { label: string; href: string; icon: 'linkedin' | 'github' | 'youtube' | 'x' }[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/davidgildeh', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/dgildeh', icon: 'github' },
  { label: 'YouTube', href: 'https://www.youtube.com/user/dgildeh', icon: 'youtube' },
  { label: 'X', href: 'https://x.com/dgildeh', icon: 'x' },
];

/**
 * Post categories, in the order the filter chips show them. A post lists one or
 * two of these names in its `categories` frontmatter. `primary` ones get their
 * own chip; the rest sit under "More".
 */
export const CATEGORIES: { name: string; primary?: boolean }[] = [
  { name: 'Observability', primary: true },
  { name: 'Startups', primary: true },
  { name: 'Enterprise & Cloud', primary: true },
  { name: 'Engineering', primary: true },
  { name: 'Security & Identity', primary: true },
  { name: 'Tech & Gadgets' },
  { name: 'Politics & Society' },
  { name: 'Social Impact' },
  { name: 'Life & Career' },
];

/** Pseudo-category for posts with a `venue` (talks and presentations). */
export const TALKS = { name: 'Talks', slug: 'talks' };

export type Post = CollectionEntry<'blog'>;

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Talks are posts with a `venue`. */
export function isTalk(post: Post): boolean {
  return Boolean(post.data.venue);
}

/**
 * The post's publish date, e.g. { iso: '2026-07-14', label: 'Jul 14, 2026' }.
 * Taken from the permalink so it is the author's local date rather than UTC.
 */
export function postDate(post: Post): { iso: string; label: string } {
  const [, y, m, d] = post.data.permalink.match(/^\/(\d{4})\/(\d{2})\/(\d{2})\//)!;
  const date = new Date(Date.UTC(+y, +m - 1, +d));
  return {
    iso: `${y}-${m}-${d}`,
    label: date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }),
  };
}

/** Estimated reading time in minutes, from the Markdown source. */
export function readTime(post: Post): number {
  const text = (post.body ?? '').replace(/<[^>]+>/g, ' ').replace(/\]\([^)]*\)/g, ']');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** Up to `n` other posts, preferring ones that share a category, then tags, newest first. */
export function relatedPosts(posts: Post[], post: Post, n = 3): Post[] {
  const score = (p: Post) =>
    p.data.categories.filter((c) => post.data.categories.includes(c)).length * 10 +
    p.data.tags.filter((t) => post.data.tags.includes(t)).length;
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, s: score(p) }))
    .filter(({ s }) => s > 0)
    .sort((a, b) => b.s - a.s || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, n)
    .map(({ p }) => p);
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

/** Lowercase, hyphenated URL slug. */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-');
}

/** URL slug for a category, e.g. 'Enterprise & Cloud' -> 'enterprise-and-cloud'. */
export function categorySlug(name: string): string {
  return slugify(name.replace(/&/g, 'and'));
}

/** Posts in a category, or every talk for the "talks" slug. */
export function postsInCategory(posts: Post[], slug: string): Post[] {
  if (slug === TALKS.slug) return posts.filter(isTalk);
  return posts.filter((p) => p.data.categories.some((c) => categorySlug(c) === slug));
}

// ---------------------------------------------------------------------------
// Images
// ---------------------------------------------------------------------------

/** Pixel size of an image in public/, read at build time so cards reserve space before it loads. */
export function publicImageSize(src: string): { width: number; height: number } | undefined {
  try {
    const { width, height } = imageSize(readFileSync(path.join(process.cwd(), 'public', decodeURI(src))));
    return width && height ? { width, height } : undefined;
  } catch {
    return undefined;
  }
}

/**
 * How a card should frame an image: wide images fill the frame, anything much
 * taller or wider (book covers, logos, slides with text) is shown whole on a
 * blurred copy of itself so nothing is cropped.
 */
export function imageFit(src: string | undefined, frame = 16 / 9): 'cover' | 'contain' {
  const size = src ? publicImageSize(src) : undefined;
  if (!size) return 'cover';
  const r = size.width / size.height;
  return r >= frame * 0.82 && r <= frame * 1.2 ? 'cover' : 'contain';
}
