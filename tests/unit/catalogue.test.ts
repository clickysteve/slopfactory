import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  STATUSES,
  catalogueStats,
  featuredProjects,
  projectActions,
  projectsInCategory,
  screenshotLink,
  screenshotPaths,
  sortedCategories,
  validateCatalogue,
} from '../../src/catalogue.ts';
import { categories } from '../../src/data/categories.ts';
import { places } from '../../src/data/places.ts';
import { projects } from '../../src/data/projects.ts';
import type { Project } from '../../src/data/types.ts';

const publicFile = (path: string) => existsSync(fileURLToPath(new URL(`../../public/${path}`, import.meta.url)));
const data = { projects, categories, places };

function project(overrides: Partial<Project> = {}): Project {
  return {
    id: 'test-tool',
    name: 'Test Tool',
    category: 'audio',
    status: 'live',
    platform: 'Browser',
    summary: 'Does a thing.',
    description: ['Does a thing, at length.'],
    links: { launch: 'https://example.com/' },
    order: 99,
    ...overrides,
  };
}

describe('the catalogue data', () => {
  it('passes validation, including screenshot files on disk', () => {
    expect(validateCatalogue(data, { fileExists: publicFile })).toEqual([]);
  });

  it('has unique project ids', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only uses known categories and statuses', () => {
    const known = new Set(categories.map((c) => c.id));
    for (const p of projects) {
      expect(known.has(p.category), p.id).toBe(true);
      expect(STATUSES).toContain(p.status);
    }
  });

  it('has no Games department', () => {
    expect(categories.map((c) => c.name.toLowerCase()).join(' ')).not.toMatch(/game/);
  });

  it('files LC-1X+ under Video & Visual, not Audio', () => {
    expect(projects.find((p) => p.id === 'lc-1x-plus')?.category).toBe('video');
  });

  it('has the five departments, in order', () => {
    expect(sortedCategories(categories).map((c) => c.name)).toEqual([
      'Reimagined Instruments',
      'Audio & Music Tools',
      'Video & Visual Tools',
      'Photography & Imaging',
      'Miscellany',
    ]);
    expect(sortedCategories(categories).map((c) => c.navLabel)).toEqual(['Reimagined', 'Audio', 'Video', 'Photo', 'Miscellany']);
  });

  it('files every title in the right department, in order', () => {
    const names = (id: Parameters<typeof projectsInCategory>[1]) => projectsInCategory(projects, id).map((p) => p.name);
    expect(names('reimagined')).toEqual(['emmm', 'Feelers', 'FrakMC', 'ANVIL', 'DOWNBEAT', 'SQUARED', 'PICTURESCUE', 'Sal-Mar Superstar', 'TRIADEX-TRA']);
    expect(names('audio')).toEqual([
      'The Breakery',
      'CLATTER',
      'CLATTER Pocket',
      'The Good Bits',
      'Loop Saboteur',
      'Grid Theory',
      'M8 Librarian',
      'picoTracker Librarian',
      'Mega-Tools',
      'OpenNura for Mac',
      'AMFAS Music Library',
      'ECHOLALIA',
      'Garden Hose',
      'Again and Again',
    ]);
    expect(names('video')).toEqual(['BENDR', 'LC-1X+ MIDI2DMX']);
    expect(names('photo')).toEqual(['DMG Darkroom']);
    expect(names('misc')).toEqual(['Cartridge Index', 'Oh Mother']);
  });

  it('counts 28 titles in 5 departments, with featured projects counted once', () => {
    expect(catalogueStats(projects, categories)).toMatchObject({ titles: 28, departments: 5 });
    expect(new Set(projects.map((p) => p.name)).size).toBe(28);
    expect(featuredProjects(projects, categories).map((p) => p.name)).toEqual(['emmm', 'CLATTER Pocket', 'The Good Bits', 'BENDR', 'DMG Darkroom']);
  });

  it('keeps old section ids as aliases', () => {
    expect(categories.find((c) => c.id === 'reimagined')?.aliases).toContain('generative');
    expect(categories.find((c) => c.id === 'misc')?.aliases).toContain('other');
  });

  it('links every Reimagined Instrument to its live app', () => {
    // TRIADEX-TRA has no custom domain yet, so it launches from GitHub Pages.
    for (const p of projectsInCategory(projects, 'reimagined')) {
      if (p.id === 'triadex-tra') expect(p.links.launch).toBe('https://clickysteve.github.io/triadex-tra/');
      else expect(p.links.launch).toMatch(/allmyfriendsaresynths\.com\/$/);
    }
  });

  it('marks the Reimagined Instruments with their expected status', () => {
    const experimental = ['feelers', 'frakmc', 'anvil', 'squared', 'picturescue', 'sal-mar-superstar', 'triadex-tra'];
    for (const p of projectsInCategory(projects, 'reimagined')) {
      expect(p.status, p.id).toBe(experimental.includes(p.id) ? 'experimental' : 'live');
    }
  });

  it('lists the AMFAS Music Library as an audio tool, and Music Collection DB as another place', () => {
    expect(projects.find((p) => p.id === 'amfas-music-library')?.category).toBe('audio');
    expect(places.some((pl) => pl.url.includes('musiclibrary'))).toBe(false);
    expect(projects.some((p) => p.links.launch?.includes('music.clickysteve.com'))).toBe(false);
    expect(places.find((pl) => pl.id === 'music-collection')?.url).toBe('https://music.clickysteve.com/');
  });

  it('includes the EarthBound save editor in Miscellany', () => {
    expect(projects.find((p) => p.id === 'oh-mother')?.category).toBe('misc');
  });

  it('includes The Good Bits', () => {
    expect(projects.find((p) => p.id === 'good-bits')?.links.launch).toBe('https://thegoodbits.allmyfriendsaresynths.com/');
  });

  it('only links to https destinations', () => {
    const urls = [...projects.flatMap((p) => Object.values(p.links)), ...places.map((pl) => pl.url)];
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });

  it('has every screenshot as a thumbnail and a full-size image', () => {
    for (const p of projects.filter((x) => x.screenshot)) {
      const { thumb, full } = screenshotPaths(p.screenshot!.file);
      expect(publicFile(thumb), thumb).toBe(true);
      expect(publicFile(full), full).toBe(true);
    }
  });
});

describe('queries', () => {
  it('filters a category and sorts it by order', () => {
    const audio = projectsInCategory(projects, 'audio');
    expect(audio.every((p) => p.category === 'audio')).toBe(true);
    const orders = audio.map((p) => p.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it('returns featured projects in page order', () => {
    const featured = featuredProjects(projects, categories);
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((p) => p.featured)).toBe(true);
    const categoryOrder = featured.map((p) => categories.find((c) => c.id === p.category)!.order);
    expect(categoryOrder).toEqual([...categoryOrder].sort((a, b) => a - b));
  });

  it('builds actions only from links that exist', () => {
    expect(projectActions(project({ links: {} }))).toEqual([]);
    expect(projectActions(project({ links: { source: 'https://example.com/src' } })).map((a) => a.kind)).toEqual(['source']);
    const all = projectActions(
      project({ links: { docs: 'https://e.com/d', source: 'https://e.com/s', download: 'https://e.com/dl', launch: 'https://e.com/' } }),
    );
    expect(all.map((a) => a.kind)).toEqual(['launch', 'download', 'source', 'docs']);
  });

  it('links screenshots to the live app first, then the source, else nowhere', () => {
    expect(screenshotLink(project({ links: { launch: 'https://e.com/', source: 'https://e.com/s' } }))?.url).toBe('https://e.com/');
    expect(screenshotLink(project({ links: { download: 'https://e.com/dl', source: 'https://e.com/s' } }))?.url).toBe('https://e.com/s');
    expect(screenshotLink(project({ links: { docs: 'https://e.com/d' } }))).toBeUndefined();
  });

  it('uses a project’s own button labels where it gives them', () => {
    const actions = projectActions(
      project({ links: { launch: 'https://e.com/', source: 'https://e.com/s' }, linkLabels: { launch: 'Emulator' } }),
    );
    expect(actions.map((a) => [a.label, !!a.custom])).toEqual([
      ['Emulator', true],
      ['Source', false],
    ]);
    expect(screenshotLink(project({ links: { launch: 'https://e.com/' }, linkLabels: { launch: 'Emulator' } }))?.label).toBe('Emulator');
  });

  it('links CLATTER Pocket to its emulator, installer, source and website', () => {
    const p = projects.find((x) => x.id === 'clatter-pocket')!;
    expect(p.status).toBe('experimental');
    expect(projectActions(p).map((a) => [a.label, a.url])).toEqual([
      ['Emulator', 'https://clatter-pocket.allmyfriendsaresynths.com/demo/'],
      ['Install', 'https://clatter-pocket.allmyfriendsaresynths.com/installer/'],
      ['Source', 'https://github.com/clickysteve/clatter-pocket'],
      ['Website', 'https://clatter-pocket.allmyfriendsaresynths.com/'],
    ]);
  });

  it('calls documentation a manual when there is nothing to launch or download', () => {
    const [docs] = projectActions(project({ links: { docs: 'https://e.com/manual' } }));
    expect(docs?.label).toBe('Manual');
  });

  it('counts titles and browser apps', () => {
    const stats = catalogueStats(projects, categories);
    expect(stats.titles).toBe(projects.length);
    expect(stats.inBrowser).toBe(projects.filter((p) => p.links.launch).length);
  });
});

describe('validation', () => {
  const withProject = (p: Project) => ({ projects: [...projects, p], categories, places });

  it('accepts a minimal project with only optional fields left out', () => {
    expect(validateCatalogue(withProject(project()))).toEqual([]);
  });

  it('rejects duplicate ids', () => {
    expect(validateCatalogue(withProject(project({ id: 'emmm' })))).toContainEqual(expect.stringContaining('duplicate id'));
  });

  it('rejects unknown categories', () => {
    const bad = project({ category: 'games' as Project['category'] });
    expect(validateCatalogue(withProject(bad))).toContainEqual(expect.stringContaining('unknown category'));
  });

  it('rejects malformed ids', () => {
    expect(validateCatalogue(withProject(project({ id: 'Bad Id' })))).toContainEqual(expect.stringContaining('id must be'));
  });

  it('rejects insecure or invalid links', () => {
    expect(validateCatalogue(withProject(project({ links: { launch: 'http://example.com/' } })))).toContainEqual(
      expect.stringContaining('must use https'),
    );
    expect(validateCatalogue(withProject(project({ links: { source: 'not a url' } })))).toContainEqual(
      expect.stringContaining('not a valid URL'),
    );
  });

  it('requires an availability note when there are no links', () => {
    expect(validateCatalogue(withProject(project({ links: {} })))).toContainEqual(expect.stringContaining('availabilityNote'));
    expect(validateCatalogue(withProject(project({ links: {}, availabilityNote: 'Soon' })))).toEqual([]);
  });

  it('rejects link labels for missing links, and labels too long for a button', () => {
    const errors = (linkLabels: Project['linkLabels']) =>
      validateCatalogue(withProject(project({ links: { launch: 'https://e.com/' }, linkLabels })));
    expect(errors({ launch: 'Emulator' })).toEqual([]);
    expect(errors({ download: 'Installer' })).toContainEqual(expect.stringContaining('missing download link'));
    expect(errors({ launch: 'Try the emulator now' })).toContainEqual(expect.stringContaining('too long'));
  });

  it('requires a screenshot for featured projects', () => {
    expect(validateCatalogue(withProject(project({ featured: true })))).toContainEqual(
      expect.stringContaining('featured projects need a screenshot'),
    );
  });

  it('reports missing screenshot files', () => {
    const p = project({ screenshot: { file: 'does-not-exist', alt: 'x', source: 'y' } });
    expect(validateCatalogue(withProject(p), { fileExists: publicFile })).toContainEqual(expect.stringContaining('missing image'));
  });

  it('requires alt text on screenshots', () => {
    const p = project({ screenshot: { file: 'emmm', alt: ' ', source: 'y' } });
    expect(validateCatalogue(withProject(p))).toContainEqual(expect.stringContaining('alt text'));
  });
});
