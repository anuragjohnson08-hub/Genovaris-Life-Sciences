import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INGREDIENT_MONOGRAPHS,
  MEDICAL_PRODUCTS,
  THERAPEUTIC_SEGMENTS,
} from '../data/catalog';
import {
  buildMonographsCsv,
  filterMonographs,
  sortProducts,
  splitPortfolio,
  validateEnquiryContact,
} from './portfolio';

test('splitPortfolio separates 4 active products and 1 pipeline product', () => {
  const { active, pipeline } = splitPortfolio(MEDICAL_PRODUCTS);
  assert.equal(active.length, 4);
  assert.equal(pipeline.length, 1);
  assert.equal(pipeline[0].name, 'CARDIOVARIS-Q');
  assert.deepEqual(
    active.map((p) => p.name),
    ['BONEBRO', 'RED-XT', 'CEREBRA-CB', 'PROTIZEN-HP']
  );
});

test('sortProducts orders active formulations alphabetically and by metric', () => {
  const { active } = splitPortfolio(MEDICAL_PRODUCTS);

  const asc = sortProducts(active, 'name-asc');
  assert.deepEqual(
    asc.map((p) => p.name),
    ['BONEBRO', 'CEREBRA-CB', 'PROTIZEN-HP', 'RED-XT']
  );

  const desc = sortProducts(active, 'name-desc');
  assert.deepEqual(
    desc.map((p) => p.name),
    ['RED-XT', 'PROTIZEN-HP', 'CEREBRA-CB', 'BONEBRO']
  );

  const byMetric = sortProducts(active, 'metric');
  assert.equal(byMetric[0].name, 'BONEBRO');
});

test('filterMonographs matches query text and every configured segment has results', () => {
  const redOnly = filterMonographs(INGREDIENT_MONOGRAPHS, 'red-xt', 'ALL');
  assert.equal(redOnly.length, 1);
  assert.equal(redOnly[0].formulation, 'RED-XT');

  for (const segment of THERAPEUTIC_SEGMENTS) {
    const matches = filterMonographs(INGREDIENT_MONOGRAPHS, '', segment);
    assert.ok(matches.length >= 1, `Expected at least one monograph in segment ${segment}`);
  }
});

test('buildMonographsCsv generates header and escaped rows', () => {
  const csv = buildMonographsCsv(INGREDIENT_MONOGRAPHS.slice(0, 2));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].startsWith('ID,Formulation,Active Compound'));
  assert.ok(lines[1].includes('"BONEBRO"'));
  assert.ok(lines[2].includes('"RED-XT"'));
});

test('validateEnquiryContact accepts valid emails and phones and rejects blank/invalid input', () => {
  assert.equal(validateEnquiryContact('').valid, false);
  assert.equal(validateEnquiryContact('   ').valid, false);
  assert.equal(validateEnquiryContact('abc').valid, false);
  assert.equal(validateEnquiryContact('+91 8102946105').valid, true);
  assert.equal(validateEnquiryContact('8102946105').valid, true);
  assert.equal(validateEnquiryContact('doctor@hospital.in').valid, true);
});
