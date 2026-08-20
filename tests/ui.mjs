import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

async function readOrEmpty(path) {
  try {
    return await readFile(join(process.cwd(), path), 'utf8');
  } catch {
    return '';
  }
}

test('renders five comments in the reference hierarchy', async () => {
  const html = await readOrEmpty('index.html');
  assert.equal((html.match(/data-comment(?:\s|>|=)/g) ?? []).length, 5);
  for (const label of ['무한 댓글은 참 좋아요', '1단계', '2단계', '3단계', '4단계']) {
    assert.match(html, new RegExp(`class="comment-text"[^>]*>${label}<`));
  }
});

test('renders two recommendation cards', async () => {
  const html = await readOrEmpty('index.html');
  assert.equal((html.match(/class="recommendation-card"/g) ?? []).length, 2);
  assert.match(html, /r\/Living_in_Korea/);
  assert.match(html, /r\/Hangukin/);
});

test('defines a centered 412px mobile canvas without horizontal overflow', async () => {
  const css = await readOrEmpty('styles.css');
  assert.match(css, /box-sizing:\s*border-box/);
  assert.match(css, /\.app-shell\s*{[^}]*width:\s*min\(100%,\s*412px\)/s);
  assert.match(css, /\.app-shell\s*{[^}]*margin:\s*0 auto/s);
  assert.match(css, /overflow-x:\s*hidden/);
});

test('toggles expanded state deterministically', async () => {
  const module = await import(pathToFileURL(join(process.cwd(), 'script.js'))).catch(() => ({}));
  assert.equal(typeof module.nextExpandedState, 'function');
  assert.equal(module.nextExpandedState(true), false);
  assert.equal(module.nextExpandedState(false), true);
});

test('calculates upvote, cancellation and downvote states', async () => {
  const module = await import(pathToFileURL(join(process.cwd(), 'script.js'))).catch(() => ({}));
  assert.equal(typeof module.nextVoteState, 'function');
  assert.deepEqual(module.nextVoteState({ score: 1, selected: null }, 'up'), {
    score: 2,
    selected: 'up',
  });
  assert.deepEqual(module.nextVoteState({ score: 2, selected: 'up' }, 'up'), {
    score: 1,
    selected: null,
  });
  assert.deepEqual(module.nextVoteState({ score: 2, selected: 'up' }, 'down'), {
    score: 0,
    selected: 'down',
  });
});

test('includes GitHub Pages deployment metadata', async () => {
  const readme = await readOrEmpty('README.md');
  const workflow = await readOrEmpty('.github/workflows/pages.yml');
  assert.match(readme, /https:\/\/bobae-art\.github\.io\/reddit-comment-tree-demo\//);
  assert.match(workflow, /actions\/configure-pages@v5/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /enablement:\s*true/);
});
