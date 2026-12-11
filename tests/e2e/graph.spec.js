import {test, expect} from '@playwright/test';

const DFA_A = `#states
q0
q1
#initial
q0
#accepting
q1
#alphabet
0
1
#transitions
q0:0>q0
q0:1>q1
q1:0>q0
q1:1>q1`;

const NFA_B = `#states
s
f
#initial
s
#accepting
f
#alphabet
a
b
#transitions
s:a>s,f
f:b>f`;

test.beforeEach(async ({page}) => {
  await page.goto('/');
});

test('E2E-GRAPH-01 DFA A renders a graph and synchronizes Forward, Backward and Reset', async ({page}) => {
  await page.locator('#definition').fill(DFA_A);
  await page.locator('#word').fill('01');
  await page.getByRole('button', {name: 'Create Automaton'}).click();
  await expect(page.locator('.graph')).toHaveAttribute('data-status', 'READY');
  await expect(page.locator('#graph-mount canvas').first()).toBeVisible();

  await page.getByRole('button', {name: 'Start', exact: true}).click();
  await expect(page.locator('#active')).toContainText('{q0}');
  await page.getByRole('button', {name: 'Step Forward'}).click();
  await expect(page.locator('#active')).toContainText('{q0}');
  await page.getByRole('button', {name: 'Step Forward'}).click();
  await expect(page.locator('#active')).toContainText('{q1}');
  await expect(page.locator('#status')).toHaveText('ACCEPTED');

  await page.getByRole('button', {name: 'Step Backward'}).click();
  await expect(page.locator('#active')).toContainText('{q0}');
  await page.getByRole('button', {name: 'Reset'}).click();
  await expect(page.locator('#active')).toContainText('belum mulai');
  await expect(page.locator('.graph')).toHaveAttribute('data-status', 'READY');
  await page.getByRole('button', {name: 'Zoom in'}).click();
  await page.getByRole('button', {name: 'Zoom out'}).click();
  await page.getByRole('button', {name: 'Fit to screen'}).click();
});

test('E2E-GRAPH-02 NFA B preserves both branches and empty active set semantics', async ({page}) => {
  await page.locator('input[name="machine-type"][value="NFA"]').check();
  await page.locator('#definition').fill(NFA_B);
  await page.locator('#word').fill('ab');
  await page.getByRole('button', {name: 'Create Automaton'}).click();
  await expect(page.locator('.graph')).toHaveAttribute('data-status', 'READY');
  await expect(page.locator('#graph-mount canvas').first()).toBeVisible();

  await page.getByRole('button', {name: 'Start', exact: true}).click();
  await page.getByRole('button', {name: 'Step Forward'}).click();
  await expect(page.locator('#active')).toContainText('{s, f}');
  await page.getByRole('button', {name: 'Step Forward'}).click();
  await expect(page.locator('#active')).toContainText('{f}');
  await expect(page.locator('#status')).toHaveText('ACCEPTED');

  await page.locator('#word').fill('ba');
  await page.getByRole('button', {name: 'Start', exact: true}).click();
  await page.getByRole('button', {name: 'Step Forward'}).click();
  await expect(page.locator('#active')).toContainText('∅');
  await expect(page.locator('#status')).toHaveText('RUNNING');
  await page.getByRole('button', {name: 'Step Forward'}).click();
  await expect(page.locator('#status')).toHaveText('REJECTED');
  await expect(page.locator('.graph')).toHaveAttribute('data-status', 'READY');
});

test('E2E-GRAPH-03 one-state initial-final machine renders without adding a mathematical state', async ({page}) => {
  const oneState = `#states
q0
#initial
q0
#accepting
q0
#alphabet
#transitions`;
  await page.locator('#definition').fill(oneState);
  await page.locator('#word').fill('');
  await page.getByRole('button', {name: 'Create Automaton'}).click();
  await expect(page.locator('.graph')).toHaveAttribute('data-status', 'READY');
  await expect(page.locator('#graph-mount canvas').first()).toBeVisible();
  await expect(page.locator('#graph-text')).toContainText('Q = {q0}');
  await page.getByRole('button', {name: 'Start', exact: true}).click();
  await expect(page.locator('#status')).toHaveText('ACCEPTED');
});

// Regression for the actual browser-reported half-width canvas displacement.
async function expectCanvasOrigin(page) {
  await expect.poll(async () => page.locator('#graph-mount').evaluate(mount => {
    const r = mount.getBoundingClientRect();
    const layers = [...mount.querySelectorAll('canvas')];
    return layers.length === 3 && r.width > 0 && r.height > 0 && layers.every(layer => {
      const b = layer.getBoundingClientRect();
      return Math.abs(b.left - r.left) <= 1 && Math.abs(b.top - r.top) <= 1 &&
        Math.abs(b.width - r.width) <= 1 && Math.abs(b.height - r.height) <= 1;
    });
  })).toBe(true);
}

for (const width of [360, 427, 768, 1280]) {
  test(`E2E-GRAPH-OFFSET-${width} canvas layers align after Create, Fit and zoom`, async ({page}) => {
    const warnings = [];
    page.on('console', msg => {
      if (/selector.*invalid|custom wheel sensitivity/i.test(msg.text())) warnings.push(msg.text());
    });
    await page.setViewportSize({width, height: 900});
    for (const [type, definition, word] of [['DFA', DFA_A, '01'], ['NFA', NFA_B, 'ab'],
      ['DFA', '#states\nq0\n#initial\nq0\n#accepting\nq0\n#alphabet\n#transitions', '']]) {
      await page.locator(`input[name="machine-type"][value="${type}"]`).check();
      await page.locator('#definition').fill(definition);
      await page.locator('#word').fill(word);
      await page.getByRole('button', {name: 'Create Automaton'}).click();
      await expect(page.locator('.graph')).toHaveAttribute('data-status', 'READY');
      await expectCanvasOrigin(page);
      await page.getByRole('button', {name: 'Zoom in'}).click();
      await page.getByRole('button', {name: 'Fit to screen'}).click();
      await expectCanvasOrigin(page);
    }
    expect(warnings).toEqual([]);
  });
}

test('E2E-GRAPH-STYLE actual Cytoscape styles, highlights and Fit bounds', async ({page}) => {
  const warnings = [];
  page.on('console', msg => { if (/selector.*invalid/i.test(msg.text())) warnings.push(msg.text()); });
  for (const type of ['DFA', 'NFA']) {
    const result = await page.evaluate(async type => {
      const {inspectRealGraph} = await import('/tests/fixtures/graph-runtime-check.js');
      return inspectRealGraph(type, 350);
    }, type);
    expect(result.initial.map(n => n.border)).toEqual(['solid', 'double']);
    expect(result.active.map(n => n.border)).toEqual(['solid', 'double']);
    expect(result.initial.every(n => !n.active)).toBe(true);
    expect(result.active.every(n => n.active)).toBe(true);
    expect(result.active.every((n, i) => n.color !== result.initial[i].color)).toBe(true);
    expect(result.empty).toEqual(result.initial);
    expect(result.loops).toBe(2);
    expect(result.visible, JSON.stringify(result.bounds)).toBe(true);
  }
  expect(warnings).toEqual([]);
});
