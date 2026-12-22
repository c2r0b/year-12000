const { test, expect } = require('./fixtures');

const EXPECTED = {
  'us-slash': '12/31/12014',
  'us-dot': '12.31.12014',
  'us-hyphen': '12-31-12014',
  iso: '12014-12-31',
  'iso-slash': '12014/12/31',
  'eu-dot': '31.12.12014',
  long: 'November 12, 12026',
  'long-eu': '12 November 12026',
  short: 'Nov 12, 12026',
  sentence: 'Posted on 12/31/12014 at 10:30',
  nested: '12/31/12014',
  button: 'November 12, 12026',
  'no-href': '12.31.12014',
  'split-long': 'November 12, 12026',
  'split-month': 'Published November 12026',
  'split-inner': 'November 12, 12026',
  'split-round': 'November 12, 12000',
};

test.describe('dates in links', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/links.html');
    await expect(page.locator('#done')).toHaveText('© 12026');
  });

  for (const [id, text] of Object.entries(EXPECTED)) {
    test(`converts #${id}`, async ({ page }) => {
      await expect(page.locator(`#${id}`)).toHaveText(text);
    });
  }

  // Known gap: a numeric date whose parts sit in separate inline elements
  // (<span>12</span>/<span>31</span>/<span>2014</span>) is not converted yet,
  // unlike the same split for a date with a month name.
  test.fixme('converts #split-numeric', async ({ page }) => {
    await expect(page.locator('#split-numeric')).toHaveText('12/31/12014');
  });

  test('never changes the address of a link', async ({ page }) => {
    await expect(page.locator('#us-slash')).toHaveAttribute('href', '/a/12/31/2014');
    await expect(page.locator('#us-dot')).toHaveAttribute('href', '/a?d=12.31.2014');
    await expect(page.locator('#iso')).toHaveAttribute('href', '/a/2014-12-31');
  });
});
