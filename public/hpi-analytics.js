// Optional analytics stays completely unloaded until the visitor opts in.
(function () {
  if (window.HPIConsent) return;
  var KEY = 'hpi-cookie-choice-v1', MAX_AGE = 180 * 86400000;
  var ID = 'G-EZVR5R6CX8';
  var production = ['healthplusint.com.au', 'www.healthplusint.com.au'].includes(location.hostname);
  var CLARITY_ID = 'zk2c9x902o';
  var replayPages = ['/', '/about', '/roles', '/why-hpi', '/aged-care-workforce-nsw', '/regional-nsw-healthcare-workforce',
    '/healthcare-staffing-orange-nsw', '/faq', '/ahpra-registration-support', '/blog',
    '/blog/life-in-rural-australia-healthcare-workers', '/blog/nursing-registration-australia-overseas-nurses',
    '/blog/regional-healthcare-first-shift-onboarding', '/blog/first-regional-nursing-job-checklist',
    '/blog/regional-healthcare-staffing-brief-nsw', '/blog/aged-care-staffing-checklist-nsw'];
  var loaded = false, replayLoaded = false, replaySuspended = false, replayReloading = false, replayTag, choice = readChoice(), banner, dialog;
  function readChoice() {
    try {
      var value = JSON.parse(localStorage.getItem(KEY));
      if (value && value.version === 1 && typeof value.analytics === 'boolean' &&
          typeof value.time === 'number' && value.time <= Date.now() && Date.now() - value.time < MAX_AGE) {
        // Existing analytics consent did not include replays.
        return { version: 1, analytics: value.analytics, replay: value.replay === true, replayDecided: typeof value.replay === 'boolean', time: value.time };
      }
    } catch (_) {}
    return null;
  }
  function needsChoice() {
    // Ask only legacy analytics opt-ins; keep explicit replay refusals and
    // essentials-only choices respected without asking again.
    return !choice || (choice.analytics && choice.replayDecided === false);
  }
  function clearCookies(pattern) {
    document.cookie.split(';').forEach(function (item) {
      var name = item.split('=')[0].trim();
      if (!pattern.test(name)) return;
      ['', location.hostname, 'healthplusint.com.au', '.healthplusint.com.au'].forEach(function (domain) {
        document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax' + (domain ? '; domain=' + domain : '');
      });
    });
  }
  // Count confirmed business outcomes only after a successful server response.
  // Never forward a submission reference, form contents, or uploaded file details.
  function canTrack() {
    var current = readChoice();
    return production && loaded && choice && choice.analytics && current && current.analytics &&
      typeof window.gtag === 'function';
  }
  function trackOutcome(name, method) {
    if (!canTrack()) return;
    try {
      var params = { send_to: ID };
      if (method) params.contact_method = method;
      window.gtag('event', name, params);
    } catch (_) { /* Tracking must never affect an enquiry or navigation. */ }
  }
  window.addEventListener('hpi:employer-request-confirmed', function () {
    if (/^\/employers\/?$/.test(location.pathname)) trackOutcome('employer_request_confirmed');
  });
  window.addEventListener('hpi:candidate-application-confirmed', function () {
    if (/^\/work-with-us\/?$/.test(location.pathname)) trackOutcome('candidate_application_confirmed');
  });
  function trackContactClick(event) {
    if (!canTrack() || !event.target || typeof event.target.closest !== 'function') return;
    var link = event.target.closest('a[href]');
    if (!link) return;
    // Identify only published HPI contact destinations. Ignore arbitrary links and
    // omit the destination, subject, message, query, fragment and registration reference.
    var href = link.getAttribute('href') || '', method;
    if (/^tel:\+61411459755$/i.test(href)) method = 'phone';
    else if (/^mailto:info@healthplusint\.com\.au(?:\?|$)/i.test(href)) method = 'email';
    else if (/^https:\/\/wa\.me\/61411459755(?:\?|$)/i.test(href)) method = 'whatsapp';
    if (!method) return;
    if (/^\/ahpra-registration-support\/?$/.test(location.pathname)) {
      trackOutcome('ahpra_contact_click', method);
    } else {
      trackOutcome(method + '_click');
    }
  }
  // Keep referral attribution useful without exposing referring paths, search
  // terms, fragments, credentials or private HPI/staff hostnames. This runs
  // only after consent; nothing about the visitor's source is persisted here.
  function safeReferrer() {
    try {
      var source = new URL(document.referrer);
      if (!/^https?:$/.test(source.protocol) || source.username || source.password ||
          !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(source.hostname) ||
          /\.(local|internal|localhost|test|invalid|example)$/i.test(source.hostname)) return '';
      if (source.hostname.endsWith('.healthplusint.com.au') && source.hostname !== 'www.healthplusint.com.au') return '';
      return source.origin + '/';
    } catch (_) { return ''; }
  }
  // Only recognise predefined marketing source/medium labels. Never pass
  // arbitrary campaign names, identifiers, search terms or click IDs.
  function safeCampaign() {
    var params = new URLSearchParams(location.search);
    var source = (params.get('utm_source') || '').toLowerCase();
    var medium = (params.get('utm_medium') || '').toLowerCase();
    var sources = ['google', 'bing', 'facebook', 'instagram', 'linkedin', 'meta', 'mccsc', 'newsletter', 'email', 'whatsapp'];
    var media = ['organic', 'cpc', 'ppc', 'paid_social', 'social', 'organic_social', 'email', 'referral'];
    return sources.includes(source) && media.includes(medium) ?
      { campaign_source: source, campaign_medium: medium } : null;
  }
  function consentState(allowed) {
    return { analytics_storage: allowed ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  }
  function startAnalytics() {
    if (!production || loaded || !choice || !choice.analytics) return;
    loaded = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', consentState(false));
    window.gtag('consent', 'update', consentState(true));
    window.gtag('js', new Date());
    var campaign = safeCampaign();
    if (campaign) window.gtag('set', campaign);
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 15552000,
      cookie_update: false,
      // Preserve the referring website's origin, never its URL parameters.
      // The landing URL sent to GA still excludes query strings and fragments.
      page_location: location.origin + location.pathname,
      page_referrer: safeReferrer()
    });
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(tag);
    var metricool = document.createElement('script');
    metricool.async = true;
    metricool.src = 'https://tracker.metricool.com/resources/be.js';
    var tracked = false;
    metricool.onload = function () {
      // Recheck permission in case it changed while the script downloaded.
      if (tracked || !choice || !choice.analytics || !window.beTracker) return;
      tracked = true;
      window.beTracker.t({ hash: 'c8e5c8f57752e29b2baf29f4b8e3aa6c' });
    };
    document.head.appendChild(metricool);
  }
  function hasUnsafeQuery(search) {
    // Permit known campaign keys only; personal fields and arbitrary query
    // parameters must never reach session replay.
    var params = new URLSearchParams(search);
    for (var entry of params) {
      if (!/^(utm_source|utm_medium|utm_campaign|utm_id|utm_content|utm_term|gclid|dclid|gbraid|wbraid|fbclid|msclkid)$/.test(entry[0]) ||
          !/^[a-zA-Z0-9_.~ -]{1,512}$/.test(entry[1])) return true;
    }
    return false;
  }
  function allowsReplay() {
    var path = location.pathname.replace(/\/$/, '') || '/';
    if (!production || !replayPages.includes(path) || hasUnsafeQuery(location.search) || location.hash ||
        document.querySelector('form, input[type="file"], [contenteditable="true"]')) return false;
    try {
      if (document.referrer) {
        var source = new URL(document.referrer);
        if (hasUnsafeQuery(source.search) || source.hash) return false;
        if (source.origin === location.origin &&
            !replayPages.includes(source.pathname.replace(/\/$/, '') || '/')) return false;
      }
    } catch (_) { return false; }
    return true;
  }
  function replayConsent(allowed) {
    if (!window.clarity) return;
    window.clarity('consentv2', {
      ad_Storage: 'denied', analytics_Storage: allowed ? 'granted' : 'denied'
    });
  }
  function startReplay() {
    if (replayLoaded || replaySuspended || !choice || !choice.replay || !allowsReplay()) return;
    replayLoaded = true;
    window.clarity = window.clarity || function () {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    replayConsent(true);
    replayTag = document.createElement('script');
    replayTag.async = true;
    replayTag.referrerPolicy = 'no-referrer';
    replayTag.src = 'https://www.clarity.ms/tag/' + CLARITY_ID;
    document.head.appendChild(replayTag);
  }
  function suspendReplay() {
    if (!replayLoaded || replaySuspended) return;
    replaySuspended = true;
    // Stop before a same-document navigation where the browser exposes it.
    // If the tag is still loading, drop the queued consent and detach it.
    try {
      if (window.clarity && window.clarity.v) window.clarity('stop');
      else if (window.clarity) window.clarity.q = [];
    } catch (_) {}
    if (replayTag) replayTag.remove();
  }
  function onAddressChange() {
    if (!replayLoaded || replayReloading || allowsReplay()) return;
    replayReloading = true;
    suspendReplay();
    // Leave the visitor's choice intact. The new document will fail the URL guard.
    location.reload();
  }
  if (window.navigation && typeof window.navigation.addEventListener === 'function') {
    window.navigation.addEventListener('navigate', function (event) {
      if (!replayLoaded || !event.destination || !event.destination.sameDocument) return;
      try {
        var target = new URL(event.destination.url);
        if (target.hash || target.search || target.pathname !== location.pathname) suspendReplay();
      } catch (_) { suspendReplay(); }
    });
  }
  window.addEventListener('hashchange', onAddressChange, { capture: true });
  window.addEventListener('popstate', onAddressChange, { capture: true });
  function applyChoice() {
    var optInAnalytics = !!(choice && choice.analytics);
    var optInReplay = !!(choice && choice.replay);
    if (!optInAnalytics) {
      window['ga-disable-' + ID] = true;
      if (loaded && typeof window.gtag === 'function') window.gtag('consent', 'update', consentState(false));
      clearCookies(/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/);
    }
    if (!optInReplay) {
      if (replayLoaded) replayConsent(false);
      clearCookies(/^_cl(?:ck|sk)$/);
    }
    // Reload to stop trackers already attached to this document.
    if ((loaded && !optInAnalytics) || (replayLoaded && !optInReplay)) {
      location.reload();
      return;
    }
    startAnalytics();
    startReplay();
  }
  function save(analytics, replay) {
    choice = { version: 1, analytics: !!analytics, replay: !!replay, replayDecided: true, time: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch (_) {}
    if (banner) banner.hidden = true;
    if (dialog && dialog.open) dialog.close();
    applyChoice();
  }
  function preferences() {
    dialog.querySelector('#hpi-allow-analytics').checked = !!(choice && choice.analytics);
    dialog.querySelector('#hpi-allow-replay').checked = !!(choice && choice.replay);
    dialog.showModal();
  }
  window.HPIConsent = { open: preferences, save: save };
  window['ga-disable-' + ID] = !(choice && choice.analytics);
  function mount() {
    banner = document.createElement('section');
    banner.className = 'hpi-cookie-banner';
    banner.setAttribute('aria-label', 'Cookie choices');
    banner.hidden = !needsChoice();
    banner.innerHTML = '<div><strong>Your privacy, your choice</strong><p>We use essential cookies to keep this site working. Accept all to allow visitor analytics and Microsoft Clarity session replays on selected public pages. <a href="/privacy#cookies">Cookie information</a></p></div><div class="hpi-cookie-actions"><button type="button" data-choice="accept">Accept all</button><button type="button" data-choice="reject">Essentials only</button></div>';
    dialog = document.createElement('dialog');
    dialog.className = 'hpi-cookie-dialog';
    dialog.setAttribute('aria-labelledby', 'hpi-cookie-title');
    dialog.innerHTML = '<h2 id="hpi-cookie-title">Cookie preferences</h2><p>Choose what you allow. Optional cookies are off until you agree.</p><div class="hpi-cookie-option"><strong>Essential — always on</strong><p>Security and remembering your cookie choice for 180 days.</p></div><div class="hpi-cookie-option"><label><input id="hpi-allow-analytics" type="checkbox"> <strong>Analytics</strong></label><p>Allow Google Analytics and Metricool to measure visits and website usage. These providers may process information overseas.</p></div><div class="hpi-cookie-option"><label><input id="hpi-allow-replay" type="checkbox"> <strong>Session replay</strong></label><p>Allow Microsoft Clarity to record clicks, scrolling and page interactions on selected public pages. We exclude forms and use strict text masking. Microsoft may process information overseas.</p></div><div class="hpi-cookie-option"><strong>Marketing — not in use</strong><p>Advertising cookies are not currently installed. We will ask for a separate choice before introducing them.</p></div><p><a href="/privacy#cookies">Read our cookie information</a>. Change your choice anytime using Cookie settings in the footer.</p><div class="hpi-cookie-actions"><button type="button" data-choice="save">Save preferences</button><button type="button" data-choice="reject">Essentials only</button><button type="button" data-choice="close">Close</button></div>';
    document.body.appendChild(banner);
    document.body.appendChild(dialog);
    document.addEventListener('click', function (event) {
      trackContactClick(event);
      var target = event.target.closest('[data-choice], [data-cookie-settings]');
      if (!target) return;
      if (target.hasAttribute('data-cookie-settings')) { event.preventDefault(); preferences(); return; }
      var action = target.getAttribute('data-choice');
      if (action === 'accept') save(true, true);
      if (action === 'reject') save(false);
      if (action === 'manage') preferences();
      if (action === 'save') save(dialog.querySelector('#hpi-allow-analytics').checked, dialog.querySelector('#hpi-allow-replay').checked);
      if (action === 'close') dialog.close();
    });
    applyChoice();
  }
  function refreshChoice() {
    choice = readChoice();
    if (banner) banner.hidden = !needsChoice();
    if (dialog) applyChoice();
  }
  window.addEventListener('storage', function (event) {
    if (event.key === KEY || event.key === null) refreshChoice();
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) refreshChoice();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
