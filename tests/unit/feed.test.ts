import { describe, expect, it } from 'vitest';
import { categories } from '../../src/data/categories.ts';
import { projects } from '../../src/data/projects.ts';
import { site } from '../../src/data/site.ts';
import { FEED_VERSION, buildFeed } from '../../src/feed.ts';

const feed = buildFeed({ projects, categories, site });

describe('the public catalogue feed', () => {
  it('lists every project exactly once', () => {
    expect(feed.projects).toHaveLength(projects.length);
    expect(new Set(feed.projects.map((p) => p.id)).size).toBe(projects.length);
  });

  it('carries its version and the site details', () => {
    expect(feed.version).toBe(FEED_VERSION);
    expect(feed.url).toBe(site.url);
    expect(feed.categories.map((c) => c.id)).toEqual(['reimagined', 'audio', 'video', 'photo', 'misc']);
  });

  it('uses absolute URLs for info pages and screenshots', () => {
    for (const p of feed.projects) {
      expect(p.url).toBe(`${site.url}#info/${p.id}`);
      if (p.screenshot) {
        expect(p.screenshot.thumb).toMatch(/^https:\/\/.+-thumb\.webp$/);
        expect(p.screenshot.full).toMatch(/^https:\/\/.+\.webp$/);
      }
    }
  });

  it('names each project’s department', () => {
    const emmm = feed.projects.find((p) => p.id === 'emmm');
    expect(emmm).toMatchObject({ category: 'reimagined', categoryName: 'Reimagined Instruments' });
  });

  it('survives a JSON round trip unchanged', () => {
    expect(JSON.parse(JSON.stringify(feed))).toEqual(feed);
  });
});
