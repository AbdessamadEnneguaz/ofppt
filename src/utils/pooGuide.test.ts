import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAPTERS,
  CODE_EXAMPLES,
  DOWNLOAD_URL,
  LANGUAGE_LABELS,
  PILLAR_LABELS,
  QUIZ_QUESTIONS,
  calculateQuizResult,
  getChapterById,
  getChaptersByIds,
  getCodeExampleByPillar,
  isSafeExternalUrl,
  type PillarKey,
  type ProgrammingLanguage,
} from './pooGuide';

test('download url matches requested CPAGrip destination and passes validation', () => {
  assert.equal(DOWNLOAD_URL, 'https://installyourfiles.com/1925339');
  assert.equal(isSafeExternalUrl(DOWNLOAD_URL), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('http://installyourfiles.com/1925339'), false);
  assert.equal(isSafeExternalUrl('https://evil.example/1925339'), false);
  assert.equal(isSafeExternalUrl(''), false);
});

test('chapters have unique ids and ordered editorial numbers', () => {
  const ids = CHAPTERS.map((chapter) => chapter.id);
  assert.equal(new Set(ids).size, CHAPTERS.length);
  assert.deepEqual(
    CHAPTERS.map((c) => c.number),
    ['01', '02', '03', '04', '05'],
  );
  assert.equal(getChapterById('heritage')?.title, 'Héritage et Hiérarchies UML');
  assert.equal(getChapterById('unknown'), undefined);
});

test('getChaptersByIds deduplicates and skips unknown entries', () => {
  const result = getChaptersByIds(['classes-objets', 'classes-objets', 'missing', 'polymorphisme']);
  assert.deepEqual(
    result.map((c) => c.id),
    ['classes-objets', 'polymorphisme'],
  );
});

test('every pillar and language combination provides non-empty code', () => {
  const pillars = Object.keys(PILLAR_LABELS) as PillarKey[];
  const languages = Object.keys(LANGUAGE_LABELS) as ProgrammingLanguage[];

  assert.equal(CODE_EXAMPLES.length, pillars.length);
  for (const pillar of pillars) {
    const example = getCodeExampleByPillar(pillar);
    assert.ok(example.title.length > 0);
    for (const language of languages) {
      const snippet = example.snippets[language];
      assert.ok(snippet.filename.length > 0);
      assert.ok(snippet.code.trim().length > 40);
    }
  }
});

test('calculateQuizResult handles all score tiers and recommends relevant chapters', () => {
  const allCorrect: Record<string, string> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctOptionId;
  }
  const perfect = calculateQuizResult(allCorrect);
  assert.equal(perfect.score, 3);
  assert.equal(perfect.total, 3);
  assert.deepEqual(perfect.recommendedChapterIds, ['polymorphisme', 'solid-patrons']);

  const noneCorrect = calculateQuizResult({
    'q1-encapsulation': 'b',
    'q2-heritage': 'a',
    'q3-polymorphisme': 'a',
  });
  assert.equal(noneCorrect.score, 0);
  assert.deepEqual(noneCorrect.recommendedChapterIds, [
    'classes-objets',
    'encapsulation',
    'heritage',
  ]);

  const partial = calculateQuizResult({
    'q1-encapsulation': 'a',
    'q2-heritage': 'a',
    'q3-polymorphisme': 'c',
  });
  assert.equal(partial.score, 2);
  assert.deepEqual(partial.recommendedChapterIds, ['heritage']);
});
