import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { categoryToSlug } from '../src/utils/slugify.ts';
import { getSoftwareSlug, getUniqueCategories, sortSoftwareEntries } from '../src/utils/software.ts';

const ROOT = path.resolve(import.meta.dirname, '..');

test('categoryToSlug transliterates Greek categories to clean URL slugs', () => {
  assert.equal(categoryToSlug('Επεξεργασία Εικόνας'), 'epexergasia-eikonas');
  assert.equal(categoryToSlug('3D Μοντελοποίηση'), '3d-montelopoiisi');
  assert.equal(categoryToSlug('Πλατφόρμες Μάθησης'), 'platformes-mathisis');
  assert.equal(categoryToSlug('  Γραφείο & Παραγωγικότητα  '), 'grafeio-paragogikotita');
});

test('getSoftwareSlug strips trailing .md extension', () => {
  assert.equal(getSoftwareSlug({ id: 'libreoffice.md' }), 'libreoffice');
  assert.equal(getSoftwareSlug({ id: 'uptime-kuma' }), 'uptime-kuma');
});

test('getUniqueCategories deduplicates and sorts in Greek locale', () => {
  const entries = [
    { data: { categories: ['Πολυμέσα', 'Γραφείο'] } },
    { data: { categories: ['Γραφείο', 'Ασφάλεια'] } },
  ];
  assert.deepEqual(getUniqueCategories(entries), ['Ασφάλεια', 'Γραφείο', 'Πολυμέσα']);
});

test('sortSoftwareEntries places featured items first, then sorts alphabetically', () => {
  const entries = [
    { data: { title: 'Zulip', featured: false } },
    { data: { title: 'Blender', featured: true } },
    { data: { title: 'Audacity', featured: false } },
    { data: { title: 'Apache', featured: true } },
  ];
  const sorted = sortSoftwareEntries(entries).map((e) => e.data.title);
  assert.deepEqual(sorted, ['Apache', 'Blender', 'Audacity', 'Zulip']);
});

test('required public assets exist', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'public/images/placeholder.svg')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'public/librehub.png')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'public/librehub_logo.png')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'public/favicon.ico')), true);
});

test('built dist output contains expected pages and security metadata', () => {
  const distDir = path.join(ROOT, 'dist');
  assert.equal(fs.existsSync(path.join(distDir, 'index.html')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'suggest/index.html')), true);
  assert.equal(fs.existsSync(path.join(distDir, '404.html')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'success/index.html')), true);

  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  assert.ok(!indexHtml.includes('/og-image.png'), 'og-image.png should not be referenced');
  assert.ok(!indexHtml.includes('Μάθε για το ΕΛ/ΛΑΚ'), 'old og:title should not be present');
  assert.ok(indexHtml.includes('filterSoftwareGrid'), 'unified filter function should be present');
  assert.ok(indexHtml.includes('https://compass.librehub.gr/'), 'LibreCompass link should be present');
});
