import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractLangFromPath,
  isInsideSiteBase,
  resolveRootRedirectTarget,
  SITE_BASE_PATH,
  SITE_BASE_PREFIX,
  stripBasePath,
  switchPathLanguage,
  withBasePath,
  withLangBasePath,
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

test('stripBasePath removes /iptv-uk-1, legacy /iptv-uk, and optional language directory prefix cleanly', () => {
  assert.equal(stripBasePath('/iptv-uk-1'), '/');
  assert.equal(stripBasePath('/iptv-uk-1/'), '/');
  assert.equal(stripBasePath('/iptv-uk-1/pricing'), '/pricing');
  assert.equal(stripBasePath('/iptv-uk-1/pricing/'), '/pricing');
  assert.equal(stripBasePath('/iptv-uk-1/blog/my-article'), '/blog/my-article');
  assert.equal(stripBasePath('/iptv-uk-1/fr/'), '/');
  assert.equal(stripBasePath('/iptv-uk-1/fr/pricing'), '/pricing');
  assert.equal(stripBasePath('/iptv-uk-1/ar/channel-list'), '/channel-list');
  assert.equal(stripBasePath('/iptv-uk-1/zh/iptv-subscription-12-months-english-premier-league'), '/iptv-subscription-12-months-english-premier-league');
  assert.equal(stripBasePath('/iptv-uk/pricing'), '/pricing');
  assert.equal(stripBasePath('/pricing'), '/pricing');
  assert.equal(stripBasePath('/'), '/');
});

test('language directory helpers extract, build, and switch URLs across all 9 languages', () => {
  assert.equal(extractLangFromPath('/iptv-uk-1/'), 'en');
  assert.equal(extractLangFromPath('/iptv-uk-1/pricing'), 'en');
  assert.equal(extractLangFromPath('/iptv-uk-1/fr/'), 'fr');
  assert.equal(extractLangFromPath('/iptv-uk-1/ar/pricing'), 'ar');
  assert.equal(extractLangFromPath('/iptv-uk-1/de/channel-list'), 'de');
  assert.equal(extractLangFromPath('/iptv-uk-1/zh/free-iptv-trial-uk'), 'zh');

  assert.equal(withLangBasePath('/', 'en'), '/iptv-uk-1/');
  assert.equal(withLangBasePath('/pricing', 'en'), '/iptv-uk-1/pricing');
  assert.equal(withLangBasePath('/', 'fr'), '/iptv-uk-1/fr/');
  assert.equal(withLangBasePath('/pricing', 'ar'), '/iptv-uk-1/ar/pricing');
  assert.equal(withLangBasePath('/iptv-uk-1/es/devices', 'de'), '/iptv-uk-1/de/devices');

  assert.equal(switchPathLanguage('/iptv-uk-1/pricing', 'fr'), '/iptv-uk-1/fr/pricing');
  assert.equal(switchPathLanguage('/iptv-uk-1/fr/pricing', 'en'), '/iptv-uk-1/pricing');
  assert.equal(switchPathLanguage('/iptv-uk-1/', 'ar'), '/iptv-uk-1/ar/');
  assert.equal(switchPathLanguage('/iptv-uk-1/ar/', 'es'), '/iptv-uk-1/es/');
});

test('resolveRootRedirectTarget redirects root, legacy /iptv-uk/*, language aliases, and AI manifests cleanly', () => {
  assert.equal(resolveRootRedirectTarget('/'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/', '?utm_source=google'), '/iptv-uk-1/?utm_source=google');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1', '?ref=1'), '/iptv-uk-1/?ref=1');

  // Canonicalize /iptv-uk-1/en* -> /iptv-uk-1/* and bare /iptv-uk-1/{lang} -> /iptv-uk-1/{lang}/
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/en'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/en/'), '/iptv-uk-1/');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/en/pricing'), '/iptv-uk-1/pricing');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/fr'), '/iptv-uk-1/fr/');
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/ar'), '/iptv-uk-1/ar/');
  assert.equal(resolveRootRedirectTarget('/fr/pricing'), '/iptv-uk-1/fr/pricing');
  assert.equal(resolveRootRedirectTarget('/ar/'), '/iptv-uk-1/ar/');

  // AI / LLM manifests at root redirect cleanly to /iptv-uk-1/*
  assert.equal(resolveRootRedirectTarget('/llms.txt'), '/iptv-uk-1/llms.txt');
  assert.equal(resolveRootRedirectTarget('/llms-full.txt'), '/iptv-uk-1/llms-full.txt');
  assert.equal(resolveRootRedirectTarget('/ai-index.json'), '/iptv-uk-1/ai-index.json');
  assert.equal(resolveRootRedirectTarget('/.well-known/ai-plugin.json'), '/iptv-uk-1/ai-index.json');
  assert.equal(resolveRootRedirectTarget('/sitemap-languages.xml'), '/iptv-uk-1/sitemap-languages.xml');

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
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/fr/'), null);
  assert.equal(resolveRootRedirectTarget('/iptv-uk-1/ar/pricing'), null);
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
  assert.equal(isInsideSiteBase('/iptv-uk-1/fr/pricing'), true);
  assert.equal(isInsideSiteBase('/'), false);
  assert.equal(isInsideSiteBase('/pricing'), false);
  assert.equal(isInsideSiteBase('/iptv-uk'), false);
  assert.equal(isInsideSiteBase('/iptv-uk/'), false);
  assert.equal(isInsideSiteBase('/iptv-uk-10'), false);
});
