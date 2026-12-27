import test from 'node:test';
import assert from 'node:assert/strict';
import { LANGUAGES } from './translations';
import { GLOBAL_STRINGS, getGlobalStrings } from './globalStrings';
import { SUBPAGE_STRINGS, getSubpageStrings } from './subpageStrings';
import { PLANS } from '../data/pricing';
import { resolvePlanDurationKey } from '../utils/multiDevicePricing';

test('GLOBAL_STRINGS provides complete non-empty translations for all 9 supported languages', () => {
  for (const lang of LANGUAGES) {
    const dict = getGlobalStrings(lang.code);
    assert.ok(dict, `Missing dictionary for ${lang.code}`);
    assert.ok(dict.nav.reviews.trim().length > 0, `Missing nav.reviews for ${lang.code}`);
    assert.ok(dict.festive.headline.trim().length > 0, `Missing festive.headline for ${lang.code}`);
    assert.ok(dict.home.h1Part1.trim().length > 0, `Missing home.h1Part1 for ${lang.code}`);
    assert.ok(dict.home.whyCards.length === 4, `Expected 4 whyCards for ${lang.code}`);
    assert.ok(dict.home.suiteCards.length === 6, `Expected 6 suiteCards for ${lang.code}`);
    assert.ok(dict.home.categoryNames.length === 10, `Expected 10 categoryNames for ${lang.code}`);
    assert.ok(dict.home.steps.length === 3, `Expected 3 steps for ${lang.code}`);
    assert.ok(dict.home.faqs.length >= 6, `Expected >= 6 faqs for ${lang.code}`);
    assert.ok(dict.reviews.titleHighlight.trim().length > 0, `Missing reviews.titleHighlight for ${lang.code}`);
    assert.ok(dict.checkout.kicker.trim().length > 0, `Missing checkout.kicker for ${lang.code}`);
    assert.ok(dict.trialModal.title.trim().length > 0, `Missing trialModal.title for ${lang.code}`);
    assert.ok(dict.footer.desc.trim().length > 0, `Missing footer.desc for ${lang.code}`);
    assert.ok(dict.contact.h1Highlight.trim().length > 0, `Missing contact.h1Highlight for ${lang.code}`);
    assert.ok(dict.freeTrialPage.h1.trim().length > 0, `Missing freeTrialPage.h1 for ${lang.code}`);
    assert.ok(dict.blog.title.trim().length > 0, `Missing blog.title for ${lang.code}`);
  }
});

test('non-English languages actually translate global site copy rather than echoing English', () => {
  const en = GLOBAL_STRINGS.en;
  for (const lang of LANGUAGES) {
    if (lang.code === 'en') continue;
    const dict = GLOBAL_STRINGS[lang.code];
    assert.notEqual(dict.home.ctaPrimary, en.home.ctaPrimary, `${lang.code} home.ctaPrimary not translated`);
    assert.notEqual(dict.home.pricingTitleHighlight, en.home.pricingTitleHighlight, `${lang.code} pricingTitleHighlight not translated`);
    assert.notEqual(dict.reviews.placeReviewBtn, en.reviews.placeReviewBtn, `${lang.code} reviews.placeReviewBtn not translated`);
    assert.notEqual(dict.footer.exploreTitle, en.footer.exploreTitle, `${lang.code} footer.exploreTitle not translated`);
    assert.notEqual(dict.festive.headline, en.festive.headline, `${lang.code} festive.headline not translated`);
  }
});

test('resolvePlanDurationKey maps every plan in PLANS to a valid localized planDurations entry', () => {
  for (const plan of PLANS) {
    const key = resolvePlanDurationKey(plan.id, plan.durationMonths);
    for (const lang of LANGUAGES) {
      const loc = getGlobalStrings(lang.code).home.planDurations[key];
      assert.ok(loc, `Missing planDurations[${key}] for ${lang.code}`);
      assert.ok(loc.duration.trim().length > 0, `Empty duration for ${plan.id} in ${lang.code}`);
      assert.ok(loc.periodLabel.trim().length > 0, `Empty periodLabel for ${plan.id} in ${lang.code}`);
      if (lang.code !== 'en') {
        assert.notEqual(
          loc.duration,
          GLOBAL_STRINGS.en.home.planDurations[key].duration,
          `Plan duration for ${plan.id} not translated in ${lang.code}`
        );
      }
    }
  }
});

test('SUBPAGE_STRINGS covers Guide, FreeTrial, and Blog editorial copy across all 9 languages', () => {
  const en = SUBPAGE_STRINGS.en;
  for (const lang of LANGUAGES) {
    const sp = getSubpageStrings(lang.code);
    assert.ok(sp.guide.s1Title.trim().length > 0);
    assert.ok(sp.freeTrial.unlockedTitle.trim().length > 0);
    assert.equal(sp.freeTrial.steps.length, 3);
    assert.equal(sp.freeTrial.sportsBullets.length, 4);
    assert.ok(sp.blogExtra.moreArchive.trim().length > 0);
    if (lang.code !== 'en') {
      assert.notEqual(sp.guide.s1Title, en.guide.s1Title, `${lang.code} guide.s1Title not translated`);
      assert.notEqual(sp.freeTrial.unlockedTitle, en.freeTrial.unlockedTitle, `${lang.code} freeTrial.unlockedTitle not translated`);
      assert.notEqual(sp.blogExtra.moreArchive, en.blogExtra.moreArchive, `${lang.code} blogExtra.moreArchive not translated`);
    }
  }
});

test('EXTENDED_CONTENT_STRINGS translates devices, catalog, planFeatures, contact, and trial copy across all 9 languages with zero emails', async () => {
  const { EXTENDED_CONTENT_STRINGS } = await import('./extendedContentStrings');
  const en = EXTENDED_CONTENT_STRINGS.en;

  for (const lang of LANGUAGES) {
    const ec = EXTENDED_CONTENT_STRINGS[lang.code];
    assert.ok(ec, `Missing EXTENDED_CONTENT_STRINGS for ${lang.code}`);
    assert.ok(ec.dateLocale.length >= 2);
    assert.equal(ec.planFeatures['6-months'].length, en.planFeatures['6-months'].length);
    assert.equal(ec.planFeatures['12-months'].length, en.planFeatures['12-months'].length);
    assert.equal(ec.planFeatures['24-months'].length, en.planFeatures['24-months'].length);
    assert.ok(ec.devicesUi.byId.firestick.steps.length >= 4);
    assert.ok(ec.freeTrialExtra.faqs.length >= 4);
    assert.ok(ec.contactExtra.topics.length >= 4);
    assert.ok(ec.catalog.moviesHubTitle.trim().length > 0);
    assert.ok(ec.catalog.seriesHubTitle.trim().length > 0);

    if (lang.code !== 'en') {
      assert.notEqual(ec.catalog.moviesHubTitle, en.catalog.moviesHubTitle, `${lang.code} catalog.moviesHubTitle not translated`);
      assert.notEqual(ec.contactExtra.whatsappDeskTitle, en.contactExtra.whatsappDeskTitle, `${lang.code} whatsappDeskTitle not translated`);
      assert.notEqual(ec.planFeatures['12-months'][0], en.planFeatures['12-months'][0], `${lang.code} planFeatures not translated`);
    }

    const serializedAll = JSON.stringify({ g: GLOBAL_STRINGS[lang.code], ec });
    assert.equal(
      /mailto:|info@royalbritishiptv/i.test(serializedAll),
      false,
      `Email address or mailto leaked in ${lang.code} translations`
    );
  }
});

test('LOCALIZED_PAGES_AND_SEO translates EPL pages, Community Reviews, and SEO titles/descriptions across all 9 languages with zero emails', async () => {
  const { LOCALIZED_PAGES_AND_SEO, getLocalizedPagesAndSeo } = await import('./localizedPagesAndSeo');
  const en = LOCALIZED_PAGES_AND_SEO.en;

  for (const lang of LANGUAGES) {
    const lp = getLocalizedPagesAndSeo(lang.code);
    assert.ok(lp.epl.homeCard1Title.trim().length > 0);
    assert.ok(lp.epl.faqs12m.length >= 4, `Expected >=4 EPL 12m FAQs for ${lang.code}`);
    assert.ok(lp.epl.faqsSub.length >= 4, `Expected >=4 EPL sub FAQs for ${lang.code}`);
    assert.ok(lp.epl.bouquets.length === 6, `Expected 6 bouquets for ${lang.code}`);
    assert.ok(lp.communityReviews.h1.trim().length > 0);
    assert.ok(lp.seo.homeTitle.trim().length > 0);
    assert.ok(lp.seo.pricingTitle.trim().length > 0);

    if (lang.code !== 'en') {
      assert.notEqual(lp.epl.ctaTrial, en.epl.ctaTrial, `${lang.code} epl.ctaTrial not translated`);
      assert.notEqual(lp.communityReviews.h1, en.communityReviews.h1, `${lang.code} communityReviews.h1 not translated`);
      assert.notEqual(lp.seo.homeTitle, en.seo.homeTitle, `${lang.code} seo.homeTitle not translated`);
      assert.notEqual(lp.seo.pricingTitle, en.seo.pricingTitle, `${lang.code} seo.pricingTitle not translated`);
    }

    assert.equal(
      /mailto:|info@royalbritishiptv|telegram/i.test(JSON.stringify(lp)),
      false,
      `Email or Telegram leaked in LOCALIZED_PAGES_AND_SEO[${lang.code}]`
    );
  }
});

