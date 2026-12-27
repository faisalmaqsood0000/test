import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  analyzeUploadedKeywords,
  deleteBlogById,
  deleteQueuedTopic,
  generateAndPublishArticle,
  getBlogBySlug,
  getBlogDashboard,
  runAutoPublishBatch,
  syncSchedulerTimer,
  updateAutoBlogScheduler,
} from './server/blogEngine';
import {
  checkLoginRateLimit,
  claimInitialAdminPasscode,
  clearFailedLogins,
  extractBearerToken,
  getAdminAuthStatus,
  issueAdminToken,
  recordFailedLogin,
  requireAdminAuth,
  revokeAdminToken,
  verifyAdminPasscode,
  verifyAdminToken,
} from './server/adminAuth';
import {
  generatePublicReviewsSchemaPayload,
  generateReviewsRssXml,
  generateRobotsTxt,
  generateRssXml,
  injectSeoIntoHtml,
  normalizeOrigin,
  resolveSeoMetadata,
} from './src/seo/seoEngine';
import {
  buildSsrSemanticHtml,
  generateBlogsLanguagesSitemapXml,
  generateBlogsSitemapXml,
  generateChannelsSitemapXml,
  generateLanguagesSitemapXml,
  generateMoviesLanguagesSitemapXml,
  generateMoviesSitemapXml,
  generatePagesSitemapXml,
  generateSeriesLanguagesSitemapXml,
  generateSeriesSitemapXml,
  generateSitemapIndexXml,
} from './src/seo/catalogSeo';
import {
  generateAiIndexJson,
  generateLlmsFullTxt,
  generateLlmsTxt,
} from './src/seo/aiOptimization';
import {
  getCatalogIndex,
  resolveCanonicalCountryRedirect,
  resolveServerCatalogContext,
} from './server/catalogStore';
import {
  checkReviewSubmitRateLimit,
  deleteReviewById,
  deleteReviewReplyById,
  getAdminReviewsPayload,
  getDiscussionBridgeStatus,
  getPublicReviewsPayload,
  getSeoReviewsPayload,
  ingestDiscussionBatch,
  mimeTypeFromFilename,
  recordReviewSubmissionAttempt,
  resolveConfinedUploadPath,
  submitCustomerReview,
  syncDiscussionBridgeTimer,
  syncFromExternalDiscussionBoard,
  updateReviewById,
  updateReviewReplyStatus,
  updateReviewStatus,
} from './server/reviewsEngine';
import {
  buildDirectoryProductFeedJson,
  buildDirectoryProductFeedXml,
} from './server/productFeed';
import { verifyDiscussionWebhookSignature } from './server/discussionSecurity';
import { resolveHealthyFrontendDir } from './server/distResolver';
import {
  extractLangFromPath,
  NON_DEFAULT_LANG_DIRS,
  resolveRootRedirectTarget,
  SITE_BASE_PATH,
  SITE_BASE_PREFIX,
  SiteLangCode,
  stripBasePath,
} from './src/utils/siteBase';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveRequestOrigin(req: Request): string {
  const host = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
  const isLocalHost = /^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(host);
  if (host && !isLocalHost) {
    const protoHeader = (req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
    const proto = protoHeader === 'http' || protoHeader === 'https' ? protoHeader : 'https';
    return normalizeOrigin(`${proto}://${host}`);
  }
  const configured = (process.env.APP_URL || '').trim();
  if (/^https?:\/\/[^/\s]+$/i.test(configured.replace(/\/+$/, ''))) {
    return normalizeOrigin(configured);
  }
  if (host) {
    const protoHeader = (req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
    const proto = protoHeader === 'http' || protoHeader === 'https' ? protoHeader : 'https';
    return normalizeOrigin(`${proto}://${host}`);
  }
  return normalizeOrigin(undefined);
}

async function startServer() {
  const app = express();
  const isProduction = process.env.NODE_ENV === 'production';
  const PORT = Number(process.env.PORT || 3000);

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(
    express.json({
      limit: '6mb',
      verify: (req, _res, buf) => {
        (req as Request & { rawBody?: string }).rawBody = buf.toString('utf8');
      },
    })
  );

  // Redirect main domain root (`/`), legacy `/iptv-uk/*`, ALL numbered/other directories (`/iptv-uk-2`,
  // `/iptv-uk-3`, ..., `/iptv-uk-20`, `/iptv-uk-40`, etc.), and every non-active path permanently (301)
  // into `/iptv-uk-1/` with strict `noindex` headers so ONLY `/iptv-uk-1/` can ever be crawled or indexed.
  app.use((req: Request, res: Response, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const qIndex = req.originalUrl.indexOf('?');
    const rawSearch = qIndex >= 0 ? req.originalUrl.slice(qIndex) : '';
    const redirectTarget =
      resolveRootRedirectTarget(req.path, rawSearch) ||
      resolveCanonicalCountryRedirect(req.path, rawSearch);
    if (redirectTarget) {
      res.setHeader('X-Robots-Tag', 'noindex, noarchive, follow');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.redirect(301, redirectTarget);
      return;
    }
    next();
  });

  // Dynamic Technical SEO Endpoints
  // /robots.txt is served at domain root and /iptv-uk-1/robots.txt pointing strictly to /iptv-uk-1/sitemap.xml
  app.get(['/robots.txt', `${SITE_BASE_PATH}/robots.txt`], (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    res
      .status(200)
      .setHeader('Cache-Control', 'public, max-age=3600')
      .type('text/plain; charset=utf-8')
      .send(generateRobotsTxt(origin));
  });

  // Modular Google Search Central Master Sitemap Index + 17 Child Sitemaps (served strictly under /iptv-uk-1/)
  app.get(`${SITE_BASE_PATH}/sitemap_index.xml`, (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    res.redirect(301, `${SITE_BASE_PATH}/sitemap.xml`);
  });

  app.get(`${SITE_BASE_PATH}/sitemap.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews } = getSeoReviewsPayload();
    const candidateDates = [
      new Date().toISOString().slice(0, 10),
      posts[0]?.publishedAt ? new Date(posts[0].publishedAt).toISOString().slice(0, 10) : '',
      reviews[0]?.createdAt ? new Date(reviews[0].createdAt).toISOString().slice(0, 10) : '',
    ].filter(Boolean);
    const lastmod = candidateDates.sort().reverse()[0] || new Date().toISOString().slice(0, 10);
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateSitemapIndexXml(origin, lastmod));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-pages.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews } = getSeoReviewsPayload();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generatePagesSitemapXml(origin, posts, reviews));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-languages.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews } = getSeoReviewsPayload();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateLanguagesSitemapXml(origin, posts, reviews));
  });

  // AI & LLM Knowledge Discovery Endpoints (llms.txt, llms-full.txt, ai-index.json)
  app.get(`${SITE_BASE_PATH}/llms.txt`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews, summary } = getSeoReviewsPayload();
    res
      .status(200)
      .setHeader('Access-Control-Allow-Origin', '*')
      .setHeader('Cache-Control', 'public, max-age=600')
      .type('text/markdown; charset=utf-8')
      .send(generateLlmsTxt({ origin, posts, reviews, summary }));
  });

  app.get(`${SITE_BASE_PATH}/llms-full.txt`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews, summary } = getSeoReviewsPayload();
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Access-Control-Allow-Origin', '*')
      .setHeader('Cache-Control', 'public, max-age=600')
      .type('text/markdown; charset=utf-8')
      .send(
        generateLlmsFullTxt({
          origin,
          posts,
          reviews,
          summary,
          manifest: catalog.manifest,
        })
      );
  });

  app.get(`${SITE_BASE_PATH}/ai-index.json`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews, summary } = getSeoReviewsPayload();
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Access-Control-Allow-Origin', '*')
      .setHeader('Cache-Control', 'public, max-age=600')
      .type('application/json; charset=utf-8')
      .json(
        generateAiIndexJson({
          origin,
          posts,
          reviews,
          summary,
          manifest: catalog.manifest,
        })
      );
  });

  app.get(`${SITE_BASE_PATH}/sitemap-blogs.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateBlogsSitemapXml(origin, posts));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-blogs-languages.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateBlogsLanguagesSitemapXml(origin, posts));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-channels.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateChannelsSitemapXml(origin, catalog.manifest, 'en'));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-channels-:lang.xml`, (req: Request, res: Response) => {
    const rawLang = String(req.params.lang || '').toLowerCase();
    if (!(NON_DEFAULT_LANG_DIRS as readonly string[]).includes(rawLang)) {
      res.status(404).type('text/plain; charset=utf-8').send('Not Found');
      return;
    }
    const langParam = rawLang as SiteLangCode;
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateChannelsSitemapXml(origin, catalog.manifest, langParam));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-movies.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateMoviesSitemapXml(origin, catalog.movies));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-movies-languages.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateMoviesLanguagesSitemapXml(origin, catalog.movies));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-series.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateSeriesSitemapXml(origin, catalog.series));
  });

  app.get(`${SITE_BASE_PATH}/sitemap-series-languages.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res
      .status(200)
      .setHeader('Cache-Control', 'no-cache, must-revalidate')
      .type('application/xml; charset=utf-8')
      .send(generateSeriesLanguagesSitemapXml(origin, catalog.series));
  });

  app.get(`${SITE_BASE_PATH}/rss.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    res
      .status(200)
      .setHeader('Cache-Control', 'public, max-age=600')
      .type('application/rss+xml; charset=utf-8')
      .send(generateRssXml(origin, posts));
  });

  app.get(`${SITE_BASE_PATH}/reviews-feed.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { reviews } = getSeoReviewsPayload();
    res
      .status(200)
      .setHeader('Cache-Control', 'public, max-age=300')
      .type('application/rss+xml; charset=utf-8')
      .send(generateReviewsRssXml(origin, reviews));
  });

  app.get(`${SITE_BASE_PATH}/reviews-schema.json`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { reviews, summary } = getSeoReviewsPayload();
    res
      .status(200)
      .setHeader('Cache-Control', 'public, max-age=300')
      .type('application/ld+json; charset=utf-8')
      .json(generatePublicReviewsSchemaPayload(origin, reviews, summary));
  });

  // Public Read-Only Product Directory Feed for External Discussion Board Platforms
  app.get(`${SITE_BASE_PATH}/product-feed.json`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { reviews, summary } = getSeoReviewsPayload();
    res
      .status(200)
      .setHeader('Access-Control-Allow-Origin', '*')
      .setHeader('Cache-Control', 'public, max-age=120')
      .type('application/json; charset=utf-8')
      .json(
        buildDirectoryProductFeedJson({
          origin,
          approvedReviews: reviews,
          summary,
        })
      );
  });

  app.get(`${SITE_BASE_PATH}/product-feed.xml`, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const { reviews, summary } = getSeoReviewsPayload();
    res
      .status(200)
      .setHeader('Access-Control-Allow-Origin', '*')
      .setHeader('Cache-Control', 'public, max-age=120')
      .type('application/xml; charset=utf-8')
      .send(
        buildDirectoryProductFeedXml({
          origin,
          approvedReviews: reviews,
          summary,
        })
      );
  });

  // =========================================================================
  // API Router (mounted at both /iptv-uk-1/api and /api)
  // =========================================================================
  const apiRouter = express.Router();

  // Prevent search engines from indexing API responses
  apiRouter.use((_req: Request, res: Response, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  // Public health endpoint
  apiRouter.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'ok',
      service: 'royal-british-iptv',
      basePath: SITE_BASE_PREFIX,
      environment: isProduction ? 'production' : 'development',
      uptimeSeconds: Math.floor(process.uptime()),
    });
  });

  // =========================================================================
  // Admin Authentication Endpoints (Server-Verified Bearer Sessions)
  // =========================================================================
  apiRouter.get('/admin/status', (req: Request, res: Response) => {
    const status = getAdminAuthStatus();
    const token = extractBearerToken(req);
    const authenticated = verifyAdminToken(token) !== null;
    res.status(200).json({
      configured: status.configured,
      source: status.source,
      authenticated,
    });
  });

  apiRouter.post('/admin/setup', (req: Request, res: Response) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const result = claimInitialAdminPasscode(passcode);
    if (!result.ok || !result.token) {
      res.status(400).json({ error: result.error || 'Unable to set up admin password.' });
      return;
    }
    res.status(200).json({
      authenticated: true,
      token: result.token,
      dashboard: getBlogDashboard(),
    });
  });

  apiRouter.post('/admin/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    const rate = checkLoginRateLimit(clientIp);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Too many failed login attempts. Please try again in ${rate.retryAfterSec || 60} seconds.`,
      });
      return;
    }

    const status = getAdminAuthStatus();
    if (!status.configured) {
      res.status(400).json({
        error: 'Admin password has not been set yet. Complete the first-time setup form.',
      });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (!verifyAdminPasscode(passcode)) {
      recordFailedLogin(clientIp);
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }

    clearFailedLogins(clientIp);
    const token = issueAdminToken();
    res.status(200).json({
      authenticated: true,
      token,
      dashboard: getBlogDashboard(),
    });
  });

  apiRouter.post('/admin/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    revokeAdminToken(token);
    res.status(200).json({ authenticated: false });
  });

  apiRouter.get('/admin/dashboard', requireAdminAuth, (_req: Request, res: Response) => {
    res.status(200).json(getBlogDashboard());
  });

  // =========================================================================
  // Public Read-Only Blog Endpoints
  // =========================================================================
  apiRouter.get('/blogs', (_req: Request, res: Response) => {
    const dashboard = getBlogDashboard();
    res.status(200).json({ posts: dashboard.posts });
  });

  apiRouter.get('/blogs/:slug', (req: Request, res: Response) => {
    const post = getBlogBySlug(req.params.slug);
    if (!post) {
      res.status(404).json({ error: 'Blog article not found' });
      return;
    }
    res.status(200).json({ post });
  });

  // =========================================================================
  // Admin-Locked Auto-Blogging & Keyword Upload API Endpoints
  // =========================================================================
  apiRouter.delete('/blogs/:id', requireAdminAuth, (req: Request, res: Response) => {
    const deleted = deleteBlogById(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Blog article not found' });
      return;
    }
    res.status(200).json({ deleted: true, dashboard: getBlogDashboard() });
  });

  apiRouter.post('/blogs/upload-keywords', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const filename = typeof req.body?.filename === 'string' ? req.body.filename : 'keywords.txt';
      const content = typeof req.body?.content === 'string' ? req.body.content : '';
      const maxTopics = Number(req.body?.maxTopics) || 8;
      const autoPublishCount = Math.min(Math.max(0, Number(req.body?.autoPublishCount) || 0), 3);

      if (!content.trim()) {
        res.status(400).json({ error: 'Please upload a keyword file or paste at least one keyword.' });
        return;
      }

      const result = await analyzeUploadedKeywords(filename, content, maxTopics);
      let autoPublished: ReturnType<typeof getBlogDashboard>['posts'] = [];
      let autoPublishErrors: string[] = [];

      if (autoPublishCount > 0) {
        const batchRes = await runAutoPublishBatch(autoPublishCount, true);
        autoPublished = batchRes.published;
        autoPublishErrors = batchRes.errors;
      }

      res.status(200).json({
        ...result,
        autoPublished,
        autoPublishErrors,
        dashboard: getBlogDashboard(),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to analyze uploaded keywords';
      console.error('Upload keywords error:', err);
      res.status(500).json({ error: message });
    }
  });

  apiRouter.post('/blogs/publish-topic', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const body = req.body || {};
      const post = await generateAndPublishArticle({
        topicId: typeof body.topicId === 'string' ? body.topicId : undefined,
        title: typeof body.title === 'string' ? body.title : undefined,
        targetKeyword: typeof body.targetKeyword === 'string' ? body.targetKeyword : undefined,
        secondaryKeywords: Array.isArray(body.secondaryKeywords) ? body.secondaryKeywords : undefined,
        category: typeof body.category === 'string' ? body.category : undefined,
        angle: typeof body.angle === 'string' ? body.angle : undefined,
        imageSearchQuery: typeof body.imageSearchQuery === 'string' ? body.imageSearchQuery : undefined,
        sourceType: body.sourceType === 'keyword-file' ? 'keyword-file' : body.sourceType === 'auto-pilot' ? 'auto-pilot' : undefined,
      });

      res.status(200).json({
        post,
        dashboard: getBlogDashboard(),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate and publish blog post';
      console.error('Publish topic error:', err);
      res.status(500).json({ error: message });
    }
  });

  apiRouter.post('/blogs/auto-publish', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const count = Math.min(Math.max(1, Number(req.body?.count) || 1), 3);
      const useKeywordQueue = req.body?.useKeywordQueue !== false;
      const result = await runAutoPublishBatch(count, useKeywordQueue);

      if (result.published.length === 0 && result.errors.length > 0) {
        res.status(500).json({
          error: result.errors[0],
          ...result,
          dashboard: getBlogDashboard(),
        });
        return;
      }

      res.status(200).json({
        ...result,
        dashboard: getBlogDashboard(),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Auto-publish batch failed';
      console.error('Auto-publish error:', err);
      res.status(500).json({ error: message });
    }
  });

  apiRouter.post('/blogs/scheduler', requireAdminAuth, (req: Request, res: Response) => {
    const enabled = Boolean(req.body?.enabled);
    const intervalMinutes = Number(req.body?.intervalMinutes) || 60;
    const scheduler = updateAutoBlogScheduler(enabled, intervalMinutes);
    res.status(200).json({
      scheduler,
      dashboard: getBlogDashboard(),
    });
  });

  apiRouter.delete('/blogs/queue/:topicId', requireAdminAuth, (req: Request, res: Response) => {
    const deleted = deleteQueuedTopic(req.params.topicId);
    res.status(200).json({
      deleted,
      dashboard: getBlogDashboard(),
    });
  });

  // =========================================================================
  // Customer Reviews API (Public Submission & Approved Feed + Admin Approval)
  // =========================================================================
  apiRouter.get('/reviews', (_req: Request, res: Response) => {
    res.status(200).json(getPublicReviewsPayload());
  });

  // Full SEO archive feed (curated + approved external discussion forum reviews & verified replies)
  apiRouter.get('/community-reviews', (_req: Request, res: Response) => {
    res.status(200).json(getSeoReviewsPayload());
  });

  apiRouter.post('/reviews', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    const rate = checkReviewSubmitRateLimit(clientIp);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Too many review submissions from your network. Please wait ${rate.retryAfterSec || 60} seconds and try again.`,
      });
      return;
    }

    recordReviewSubmissionAttempt(clientIp);
    const result = submitCustomerReview(req.body || {});
    if (!result.ok) {
      res.status(400).json({ error: result.error || 'Unable to submit your review.' });
      return;
    }

    res.status(201).json({
      review: result.review,
      message: 'Thank you! Your review and TV setup photo have been submitted and are waiting for admin approval.',
    });
  });

  apiRouter.get('/review-uploads/:filename', (req: Request, res: Response) => {
    const resolvedPath = resolveConfinedUploadPath(req.params.filename);
    if (!resolvedPath || !fs.existsSync(resolvedPath)) {
      res.status(404).type('text/plain').send('Not Found');
      return;
    }
    res.setHeader('Content-Type', mimeTypeFromFilename(req.params.filename));
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(resolvedPath);
  });

  apiRouter.get('/admin/reviews', requireAdminAuth, (_req: Request, res: Response) => {
    res.status(200).json(getAdminReviewsPayload());
  });

  apiRouter.patch('/admin/reviews/:id', requireAdminAuth, (req: Request, res: Response) => {
    const result = updateReviewById(req.params.id, req.body || {});
    if (!result.ok) {
      const code = result.notFound ? 404 : 400;
      res.status(code).json({ error: result.error || 'Unable to update review.' });
      return;
    }
    res.status(200).json({
      review: result.review,
      reviewsData: getAdminReviewsPayload(),
    });
  });

  apiRouter.patch('/admin/reviews/:id/status', requireAdminAuth, (req: Request, res: Response) => {
    const nextStatus = req.body?.status;
    const result = updateReviewStatus(req.params.id, nextStatus);
    if (!result.ok) {
      const code = result.notFound ? 404 : 400;
      res.status(code).json({ error: result.error || 'Unable to update review status.' });
      return;
    }
    res.status(200).json({
      review: result.review,
      reviewsData: getAdminReviewsPayload(),
    });
  });

  apiRouter.delete('/admin/reviews/:id', requireAdminAuth, (req: Request, res: Response) => {
    const deleted = deleteReviewById(req.params.id);
    if (!deleted.ok) {
      res.status(404).json({ error: 'Review not found.' });
      return;
    }
    res.status(200).json({
      deleted: true,
      reviewsData: getAdminReviewsPayload(),
    });
  });

  // =========================================================================
  // Discussion Board Bridge (Signed Push Webhook + SSRF-Safe Pull Sync + Replies)
  // =========================================================================
  const applyDiscussionCors = (req: Request, res: Response): void => {
    const reqOrigin = (req.get('origin') || '').trim();
    if (!reqOrigin) return;
    const allowedOrigins = (process.env.DISCUSSION_ALLOWED_ORIGINS || '')
      .split(/[\s,;]+/)
      .map((s) => s.trim().replace(/\/+$/, '').toLowerCase())
      .filter(Boolean);
    const normalizedReqOrigin = reqOrigin.replace(/\/+$/, '').toLowerCase();
    if (allowedOrigins.includes(normalizedReqOrigin)) {
      res.setHeader('Access-Control-Allow-Origin', reqOrigin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader(
        'Access-Control-Allow-Headers',
        'Content-Type, X-Discussion-Signature, X-Discussion-Timestamp, X-Discussion-Nonce'
      );
    }
  };

  apiRouter.options('/discussion/ingest', (req: Request, res: Response) => {
    applyDiscussionCors(req, res);
    res.status(204).end();
  });

  apiRouter.post('/discussion/ingest', (req: Request, res: Response) => {
    applyDiscussionCors(req, res);

    const bridgeSecret = (process.env.DISCUSSION_BRIDGE_SECRET || '').trim();
    if (bridgeSecret.length < 16) {
      res.status(503).json({
        error:
          'Discussion board bridge is not activated yet. Configure DISCUSSION_BRIDGE_SECRET (min 16 chars) in server environment secrets.',
      });
      return;
    }

    const clientIp = req.ip || 'unknown';
    const rate = checkReviewSubmitRateLimit(clientIp);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Rate limit exceeded. Retry after ${rate.retryAfterSec || 60} seconds.`,
      });
      return;
    }

    const rawBody =
      typeof (req as Request & { rawBody?: string }).rawBody === 'string'
        ? (req as Request & { rawBody?: string }).rawBody!
        : JSON.stringify(req.body || {});

    const sigCheck = verifyDiscussionWebhookSignature({
      rawBody,
      signatureHeader: req.get('x-discussion-signature'),
      timestampHeader: req.get('x-discussion-timestamp'),
      nonceHeader: req.get('x-discussion-nonce'),
      secret: bridgeSecret,
    });

    if (!sigCheck.ok) {
      recordReviewSubmissionAttempt(clientIp);
      res.status(401).json({ error: sigCheck.error || 'Unauthorized discussion webhook signature.' });
      return;
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      res.status(400).json({ error: 'Payload must be a JSON object containing reviews and/or replies arrays.' });
      return;
    }

    recordReviewSubmissionAttempt(clientIp);
    const result = ingestDiscussionBatch({
      reviews: Array.isArray(req.body.reviews) ? req.body.reviews : [],
      replies: Array.isArray(req.body.replies) ? req.body.replies : [],
    });

    const totalAccepted = result.acceptedReviews.length + result.acceptedReplies.length;
    const statusCode =
      result.scanned > 0 && totalAccepted === 0 && result.duplicatesSkipped === 0 && result.blocked.length > 0
        ? 422
        : 200;

    res.status(statusCode).json({
      ok: statusCode === 200,
      scanned: result.scanned,
      acceptedReviewsCount: result.acceptedReviews.length,
      acceptedRepliesCount: result.acceptedReplies.length,
      duplicatesSkipped: result.duplicatesSkipped,
      blocked: result.blocked,
    });
  });

  apiRouter.get('/admin/discussion/status', requireAdminAuth, (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    res.status(200).json(getDiscussionBridgeStatus(origin));
  });

  apiRouter.post('/admin/discussion/sync', requireAdminAuth, async (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const syncOutcome = await syncFromExternalDiscussionBoard();
    res.status(syncOutcome.ok ? 200 : 400).json({
      ok: syncOutcome.ok,
      error: syncOutcome.error,
      result: syncOutcome.result,
      status: getDiscussionBridgeStatus(origin),
      reviewsData: getAdminReviewsPayload(),
    });
  });

  apiRouter.patch(
    '/admin/reviews/:id/replies/:replyId/status',
    requireAdminAuth,
    (req: Request, res: Response) => {
      const result = updateReviewReplyStatus(req.params.id, req.params.replyId, req.body?.status);
      if (!result.ok) {
        res.status(result.notFound ? 404 : 400).json({ error: result.error });
        return;
      }
      res.status(200).json({
        reply: result.reply,
        reviewsData: getAdminReviewsPayload(),
      });
    }
  );

  apiRouter.delete(
    '/admin/reviews/:id/replies/:replyId',
    requireAdminAuth,
    (req: Request, res: Response) => {
      const result = deleteReviewReplyById(req.params.id, req.params.replyId);
      if (!result.ok) {
        res.status(404).json({ error: 'Reply not found.' });
        return;
      }
      res.status(200).json({
        deleted: true,
        reviewsData: getAdminReviewsPayload(),
      });
    }
  );

  // Unknown API routes must return JSON 404 rather than frontend HTML
  apiRouter.all('*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  app.use([`${SITE_BASE_PATH}/api`, '/api'], apiRouter);

  const STATIC_EXT_PATTERN =
    /\.(js|mjs|ts|tsx|jsx|css|map|png|jpg|jpeg|webp|svg|ico|woff2?|ttf|json|xml|txt|webmanifest)$/i;

  const renderSsrPage = (req: Request, res: Response, templateHtml: string): string => {
    const reqPath = req.path || SITE_BASE_PREFIX;
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const isCommunityArchive = stripBasePath(reqPath) === '/community-reviews';
    const { reviews, summary } = isCommunityArchive
      ? getSeoReviewsPayload()
      : getPublicReviewsPayload();
    const catalogContext = resolveServerCatalogContext(reqPath);
    const hasSearchQuery = Object.keys(req.query || {}).length > 0;
    const pageLang = extractLangFromPath(reqPath);
    const seo = resolveSeoMetadata({
      origin,
      pathname: reqPath,
      posts,
      reviews,
      reviewsSummary: summary,
      languageCode: pageLang,
      catalogContext,
      hasSearchQuery,
    });
    res.setHeader('Content-Language', seo.htmlLang);
    if (seo.pageKey === 'admin') {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    } else {
      res.setHeader(
        'Link',
        `<${seo.aiDiscovery.llmsTxt}>; rel="alternate"; type="text/markdown", <${seo.aiDiscovery.aiIndexJson}>; rel="alternate"; type="application/json"`
      );
      if (hasSearchQuery) {
        res.setHeader('X-Robots-Tag', 'noindex, follow');
      }
    }
    const activePost =
      seo.pageKey === 'blog-post'
        ? posts.find((p) => reqPath.endsWith(`/${p.slug}`) || reqPath.endsWith(`/${encodeURIComponent(p.slug)}`)) || null
        : null;
    const ssrBodyHtml =
      seo.pageKey === 'admin'
        ? undefined
        : buildSsrSemanticHtml({
            pathname: reqPath,
            title: seo.title,
            description: seo.description,
            posts,
            activePost,
            reviews,
            catalog: catalogContext,
          });
    return injectSeoIntoHtml(templateHtml, seo, ssrBodyHtml);
  };

  if (!isProduction) {
    // Dynamic Vite import in development only so production never loads Vite
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    // Intercept HTML route requests inside /iptv-uk/ before Vite SPA fallback so SSR SEO & semantic HTML match prod
    app.get([SITE_BASE_PATH, `${SITE_BASE_PATH}/*`], async (req: Request, res: Response, next) => {
      const reqPath = req.path || SITE_BASE_PREFIX;
      if (
        STATIC_EXT_PATTERN.test(reqPath) ||
        reqPath.includes('/@') ||
        reqPath.includes('/src/') ||
        reqPath.includes('/node_modules/') ||
        reqPath.startsWith(`${SITE_BASE_PATH}/assets/`) ||
        reqPath.startsWith(`${SITE_BASE_PATH}/data/`)
      ) {
        next();
        return;
      }
      const accept = String(req.headers.accept || '');
      if (accept && !accept.includes('text/html') && !accept.includes('*/*')) {
        next();
        return;
      }
      try {
        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const hydrated = renderSsrPage(req, res, transformed);
        res.status(200).type('text/html; charset=utf-8').send(hydrated);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const entryDir = process.argv[1] ? path.dirname(path.resolve(process.argv[1])) : null;
    const candidateDistDirs = Array.from(
      new Set([
        path.resolve(__dirname, 'dist'),
        ...(entryDir ? [path.resolve(entryDir, 'dist')] : []),
        path.resolve(process.cwd(), 'dist'),
        path.resolve(__dirname, 'frontend-dist'),
        ...(entryDir ? [path.resolve(entryDir, 'frontend-dist')] : []),
        path.resolve(process.cwd(), 'frontend-dist'),
      ])
    );
    const resolvedFrontend = resolveHealthyFrontendDir(candidateDistDirs);
    const distDir = resolvedFrontend.dir || candidateDistDirs[0];
    const indexHtmlPath = path.join(distDir, 'index.html');

    if (resolvedFrontend.healthy) {
      console.log(`Serving verified compiled frontend from ${distDir}`);
    } else if (fs.existsSync(indexHtmlPath)) {
      console.error(
        `Compiled frontend at ${distDir} is missing referenced assets (${resolvedFrontend.missingAssets.join(', ')}). Run "npm run build".`
      );
    } else {
      console.error(
        `Compiled frontend (dist/index.html) not found. Checked: ${candidateDistDirs.join(', ')}. Run "npm run build".`
      );
    }

    // Serve compiled assets and public static files STRICTLY under /iptv-uk-1/ (never at domain root)
    app.use(`${SITE_BASE_PATH}/assets`, (req: Request, res: Response, next) => {
      const hasVersionParam = typeof req.query.v === 'string' && /^[a-f0-9]{6,16}$/i.test(req.query.v);
      const isHashedChunk = /-[A-Za-z0-9_-]{8}\.(js|css)$/i.test(req.path);
      if (hasVersionParam || isHashedChunk) {
        res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=3600, must-revalidate');
      }
      next();
    });

    app.use(
      `${SITE_BASE_PATH}/assets`,
      express.static(path.join(distDir, 'assets'), {
        etag: true,
        lastModified: true,
        setHeaders: () => {
          // Cache-Control is explicitly managed by the middleware above
        },
      })
    );

    app.use(
      SITE_BASE_PATH,
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      })
    );

    // Cache index.html template in memory (refreshes automatically if mtime changes)
    let cachedIndexTemplate: { mtimeMs: number; html: string } | null = null;
    const readIndexTemplate = (): string | null => {
      if (!fs.existsSync(indexHtmlPath)) return null;
      const stat = fs.statSync(indexHtmlPath);
      if (!cachedIndexTemplate || cachedIndexTemplate.mtimeMs !== stat.mtimeMs) {
        cachedIndexTemplate = {
          mtimeMs: stat.mtimeMs,
          html: fs.readFileSync(indexHtmlPath, 'utf-8'),
        };
      }
      return cachedIndexTemplate.html;
    };

    // SPA fallback inside /iptv-uk-1/ with dynamic server-side SEO, JSON-LD & semantic catalog HTML injection
    app.get([SITE_BASE_PATH, `${SITE_BASE_PATH}/*`], (req: Request, res: Response) => {
      const reqPath = req.path || SITE_BASE_PREFIX;
      if (STATIC_EXT_PATTERN.test(reqPath)) {
        res.status(404).type('text/plain').send('Not Found');
        return;
      }
      const templateHtml = readIndexTemplate();
      if (!templateHtml) {
        res.status(500).type('text/plain').send('Compiled frontend (dist/index.html) not found. Run npm run build.');
        return;
      }
      const hydratedHtml = renderSsrPage(req, res, templateHtml);
      res.status(200).type('text/html; charset=utf-8').send(hydratedHtml);
    });

    // Any remaining unknown non-file path outside /iptv-uk-1/ redirects permanently (301) to /iptv-uk-1/
    app.get('*', (req: Request, res: Response) => {
      const reqPath = req.path || '/';
      if (STATIC_EXT_PATTERN.test(reqPath)) {
        res.status(404).type('text/plain').send('Not Found');
        return;
      }
      const qIndex = req.originalUrl.indexOf('?');
      const rawSearch = qIndex >= 0 ? req.originalUrl.slice(qIndex) : '';
      res.setHeader('X-Robots-Tag', 'noindex, noarchive, follow');
      res.redirect(301, `${SITE_BASE_PREFIX}${rawSearch}`);
    });
  }

  const httpServer = http.createServer(app);
  httpServer.listen(PORT, '0.0.0.0', () => {
    syncSchedulerTimer();
    syncDiscussionBridgeTimer();
    console.log(
      `Royal British IPTV server listening on http://0.0.0.0:${PORT} (${isProduction ? 'production' : 'development'})`
    );
  });
}

startServer().catch((error) => {
  console.error('Server initialization failed:', error);
  process.exit(1);
});
