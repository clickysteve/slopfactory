/**
 * The public machine-readable catalogue, published at /catalogue.json.
 *
 * Other sites (iamsteve.in/projects, for one) read this to list Slop Factory titles without
 * keeping their own copy. Treat the shape as a public API: add fields freely, but do not
 * rename or remove one without bumping FEED_VERSION.
 */
import { projectsInCategory, screenshotPaths, sortedCategories } from './catalogue.ts';
import type { Category, Project, ProjectLinks, Status } from './data/types.ts';

export const FEED_VERSION = 1;
export const FEED_PATH = 'catalogue.json';

export interface FeedProject {
  id: string;
  name: string;
  /** The project's information window on Slop Factory. */
  url: string;
  category: Category['id'];
  categoryName: string;
  status: Status;
  platform: string;
  summary: string;
  tags: string[];
  links: ProjectLinks;
  /** Button text for a link when the standard one would mislead, e.g. "Emulator". */
  linkLabels?: Partial<Record<keyof ProjectLinks, string>>;
  screenshot?: { thumb: string; full: string; alt: string };
  featured: boolean;
}

export interface Feed {
  version: number;
  name: string;
  description: string;
  url: string;
  categories: { id: Category['id']; name: string; blurb: string }[];
  projects: FeedProject[];
}

export function buildFeed(input: {
  projects: readonly Project[];
  categories: readonly Category[];
  site: { title: string; subtitle: string; url: string };
}): Feed {
  const { site } = input;
  const abs = (path: string) => new URL(path, site.url).href;
  const cats = sortedCategories(input.categories);
  return {
    version: FEED_VERSION,
    name: site.title,
    description: site.subtitle,
    url: site.url,
    categories: cats.map((c) => ({ id: c.id, name: c.name, blurb: c.blurb })),
    // Page order: by department, then position within it.
    projects: cats.flatMap((c) =>
      projectsInCategory(input.projects, c.id).map((p): FeedProject => {
        const shot = p.screenshot ? screenshotPaths(p.screenshot.file) : undefined;
        return {
          id: p.id,
          name: p.name,
          url: abs(`#info/${p.id}`),
          category: c.id,
          categoryName: c.name,
          status: p.status,
          platform: p.platform,
          summary: p.summary,
          tags: p.tags ?? [],
          links: { ...p.links },
          ...(p.linkLabels ? { linkLabels: { ...p.linkLabels } } : {}),
          ...(shot && p.screenshot
            ? { screenshot: { thumb: abs(shot.thumb), full: abs(shot.full), alt: p.screenshot.alt } }
            : {}),
          featured: !!p.featured,
        };
      }),
    ),
  };
}
