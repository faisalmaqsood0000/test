import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isInsideSiteBase,
  resolveRootRedirectTarget,
  SITE_BASE_PATH,
  SITE_BASE_PREFIX,
  stripBasePath,
  withBasePath,
} from './siteBase';

test('withBasePath prefixes routes, assets, and API paths under /iptv-uk-1 cleanly', () => {
  assert.equal(SITE_BASE_PATH, '/iptv-uk-1');
  assert.equal(SITE_BASE_PREFIX, '/iptv-uk-1/');

  assert.equal(withBasePath('/'), '/iptv-uk-1/');
  assert.equal(withBasePath('/pricing'), '/iptv-uk-1/pricing');
  assert.equal(withBasePath('/channel-list'), '/iptv-uk-1/channel-list');
  assert.equal(
    withBasePath('/assets/aistudio/Main_Logo_2_997422bf.png'),
    '/iptv-uk-1/assets/aistudio/Main_Logo_2_997422bf.png'
  );
  assert.equal(withBasePath('/api/reviews'), '/iptv-uk-1/api/reviews');
  assert.equal(withBasePath('/data/catalog/manifest.json'), '/iptv-uk-1/data/catalog/manifest.json');

  // Normalizes legacy /src/assets/images/ and legacy /iptv-uk/ paths to /iptv-uk-1/
  assert.equal(
    withBasePath('/src/assets/images/hero_premier_league_1792306503169.jpg'),
    '/iptv-uk-1/assets/images/hero_premier_league_1792306503169.jpg'
  );
  assert.equal(
    withBasePath('/iptv-uk/pricing'),
    '/iptv-uk-1/pricing'
  );
  assert.equal(
    withBasePath('/iptv-uk/assets/images/hero_premier_league_1792306503169.jpg'),
    '/iptv-uk-1/assets/images/hero_premier_league_1792306503169.jpg'
  );

  // Idempotent when already prefixed or external
  assert.equal(withBasePath('/iptv-uk-1'), '/iptv-uk-1/');
  assert.equal(withBasePath('/iptv-uk-1/'), '/iptv-uk-1/');
  assert.equal(withBasePath('/iptv-uk-1/pricing'), '/iptv-uk-1/pricing');
  assert.equal(withBasePath('https://wa.me/447418378240'), 'https://wa.me/447418378240');
  assert.equal(withBasePath('data:image/png;base64,abc'), 'data:image/png;base64,abc');
});

test('stripBasePath removes /iptv-uk-1 (and legacy /iptv-uk) prefix cleanly for SPA routing', () => {
  assert.equal(stripBasePath('/iptv-uk-1'), '/');
  assert.equal(stripBasePath('/iptv-uk-1/'), '/');
  assert.equal(stripBasePath('/iptv-uk-1/pricing'), '/pricing');
  assert.equal(stripBasePath('/iptv-uk-1/pricing/'), '/pricing');
  assert.equal(stripBasePath('/iptv-uk-1/blog/my-article'), '/blog/my-article');
  assert.equal(stripBasePath('/iptv-uk/pricing'), '/pricing');
  assert.equal(stripBasePath('/pricing'), '/pricing');
  assert.equal(stripBasePath('/'), '/');
});

test('resolveRootRedirectTarget redirects main domain root, legacy /iptv-uk/*, and unprefixed routes to /iptv-uk-1/', () => {
  assert.equal(resolveRootRedirectTarget('/'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/', '?utm_source=google'), '/iptv-uk-1/?utm_source=google');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1', '?ref=1'), '/iptv-uk-1/?ref=1');

  // Legacy /iptv-uk directory MUST redirect to /iptv-uk-1/
  assert.equal(resolveRootRedirectTarget('/iptv-uk'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/iptv-uk/'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/iptv-uk/pricing'), '/iptv-uk-1/pricing');
  assert.equal(resolveRootRedirectTarget('/iptv-uk/blog/ally-pally-darts', '?ref=old'), '/iptv-uk-1/blog/ally-pally-darts?ref=old');

  // ALL sibling/numbered directories (/iptv-uk-2, 3, 4, 5, 10, 20, 30, 40, etc.) MUST redirect to /iptv-uk-1/
  for (const dir of ['/iptv-uk-2', '/iptv-uk-2/', '/iptv-uk-3', '/iptv-uk-4', '/iptv-uk-5', '/iptv-uk-10', '/iptv-uk-20', '/iptv-uk-30/', '/iptv-uk-40']) {
    assert.equal(resolveRootRedirectTarget(dir), '/iptv-uk-1/', `Expected ${dir} to redirect to /iptv-uk-1/`);
  }
  assert.equal(resolveRootRedirectTarget('/iptv-uk-2/pricing'), '/iptv-uk-1/pricing');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-20/reviews', '?utm=x'), '/iptv-uk-1/reviews?utm=x');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-40/unknown-page'), '/iptv-uk-1/');

  // ANY arbitrary root directory outside /iptv-uk-1/ MUST redirect to /iptv-uk-1/
  assert.equal(resolveRootRedirectTarget('/random-directory'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/uk-iptv/old-folder/page'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/v2', '?src=ad'), '/iptv-uk-1/?src=ad');

  // Unprefixed root paths MUST redirect to /iptv-uk-1/*
  assert.equal(resolveRootRedirectTarget('/pricing'), '/iptv-uk-1/pricing');
  assert.equal(resolveRootRedirectTarget('/pricing/'), '/iptv-uk-1/pricing');
  assert.equal(resolveRootRedirectTarget('/channel-list', '?q=sky'), '/iptv-uk-1/channel-list?q=sky');
  assert.equal(resolveRootRedirectTarget('/blog/ally-pally-darts'), '/iptv-uk-1/blog/ally-pally-darts');
  assert.equal(resolveRootRedirectTarget('/free-iptv-trial-uk'), '/iptv-uk-1/free-iptv-trial-uk');
  assert.equal(resolveRootRedirectTarget('/reviews'), '/iptv-uk-1/reviews');
  assert.equal(resolveRootRedirectTarget('/admin'), '/iptv-uk-1/admin');
  assert.equal(resolveRootRedirectTarget('/sitemap.xml'), '/iptv-uk-1/sitemap.xml');

  // Must NOT redirect paths already under /iptv-uk-1/, API routes, /robots.txt, /favicon.ico, or Vite internals
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/'), null);
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/pricing'), null);
  assert.equal(resolveRootRedirectTarget('/api/health'), null);
  assert.equal(resolveRootRedirectTarget('/robots.txt'), null);
  assert.equal(resolveRootRedirectTarget('/favicon.ico'), null);
  assert.equal(resolveRootRedirectTarget('/@vite/client'), null);
  assert.equal(resolveRootRedirectTarget('/src/main.tsx'), null);
});

test('isInsideSiteBase accurately detects /iptv-uk-1 directory paths', () => {
  assert.equal(isInsideSiteBase('/iptv-uk-1'), true);
  assert.equal(isInsideSiteBase('/iptv-uk-1/'), true);
  assert.equal(isInsideSiteBase('/iptv-uk-1/blog/post-1'), true);
  assert.equal(isInsideSiteBase('/'), false);
  assert.equal(isInsideSiteBase('/pricing'), false);
  assert.equal(isInsideSiteBase('/iptv-uk'), false);
  assert.equal(isInsideSiteBase('/iptv-uk/'), false);
  assert.equal(isInsideSiteBase('/iptv-uk-10'), false);
});
