const test = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
// Tests deliberately run without any production connection or email credentials.
delete process.env.TURSO_DATABASE_URL; delete process.env.TURSO_AUTH_TOKEN;
delete process.env.RESEND_API_KEY; delete process.env.SMTP_HOST; delete process.env.SITE_GATE_PASSWORD;
const app = require('../server');
const servicePaths = ['automation', 'custom-pcs', 'local-ai', 'websites', 'networks-cabling', 'ai-phone-agents']
  .map(slug => '/services/' + slug);
let server, origin;
test.before(async () => { server = app.listen(0, '127.0.0.1'); await new Promise(resolve => server.once('listening', resolve)); origin = 'http://127.0.0.1:' + server.address().port; });
test.after(() => server.close());
test('pages, self-hosted 3D libraries, and service sitemap are available', async () => {
  for (const path of ['/pc-builder', ...servicePaths, '/phone-agents.css', '/site-nav.css', '/vendor/three/three.module.js', '/vendor/three-addons/environments/RoomEnvironment.js', '/builder-scene.mjs']) assert.equal((await fetch(origin + path)).status, 200, path);
  assert.match(await (await fetch(origin + '/sitemap.xml')).text(), /services\/local-ai/);
});
test('homepage AVIF images are served with the AVIF media type', async () => {
  for (const filename of ['studio-motherboard-mobile.avif', 'studio-motherboard.avif']) {
    const response = await fetch(`${origin}/images/${filename}`, { method: 'HEAD' });
    assert.equal(response.status, 200, filename);
    assert.equal(response.headers.get('content-type'), 'image/avif', filename);
  }
});
test('audience journeys retain content, valid destinations, metadata, and inquiry handoffs', async () => {
  const paths = ['/', '/about', ...servicePaths, '/pc-builder', '/resources'];
  const docs = new Map();
  for (const path of paths) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    docs.set(path, new JSDOM(await response.text()).window.document);
  }
  const home = docs.get('/');
  const introduction = home.querySelector('main > section');
  assert.equal(introduction.id, 'meet-mike');
  assert.match(introduction.querySelector('h1').textContent, /Mike Ahern/i);
  assert.match(introduction.textContent, /found(?:er|ed)/i);
  assert.match(introduction.textContent, /Ahern\s*AI/i);
  assert.ok(introduction.querySelector('img[alt*="Mike" i]'), 'founder portrait');
  assert.ok(introduction.querySelector('.studio-hardware img').alt.trim(), 'describe the featured hardware');
  assert.ok(introduction.querySelector('a[href="/about"]'), 'founder biography');
  assert.ok(introduction.querySelector('a[href="#services"], a[href="/#services"]'), 'all services');
  const cards = [...home.querySelectorAll('#services .home-services > .pillar-card')];
  assert.equal(cards.length, servicePaths.length);
  const cardServices = cards.map(card => {
    const destinations = [...card.querySelectorAll('a[href]')].map(link => link.getAttribute('href'));
    return destinations.find(href => servicePaths.includes(href));
  });
  assert.deepEqual(cardServices.sort(), [...servicePaths].sort(), 'each service has its own pillar');
  assert.equal(home.querySelectorAll('.grid-pricing, .web-tiers, #hero-demo, [data-workflow-demo]').length, 0);
  assert.ok(docs.get('/services/automation').querySelector('#pricing .grid-pricing'));
  assert.ok(docs.get('/services/automation').querySelector('[data-workflow-demo]'));
  assert.ok(docs.get('/services/websites').querySelector('#web .web-tiers'));
  const network = docs.get('/services/networks-cabling').querySelector('main').textContent;
  assert.match(network, /quoted after an on-site assessment/);
  assert.match(network, /approve the quote before installation/i);
  assert.doesNotMatch(network, /\$[0-9]|Website Starter|The Front Door/);
  const pc = docs.get('/services/custom-pcs');
  assert.equal(pc.querySelector('#hero-demo').dataset.defaultTrack, 'gaming');
  const scripts = [...pc.querySelectorAll('script[src]')].map(el => el.getAttribute('src'));
  assert.ok(scripts.findIndex(src => src.startsWith('/pricing.js')) < scripts.findIndex(src => src.startsWith('/script.js')));
  const titles = new Set();
  const interests = [...home.querySelectorAll('#interest option')].map(el => el.value);
  const sitemap = await (await fetch(origin + '/sitemap.xml')).text();
  for (const [path, doc] of docs) {
    assert.ok(doc.querySelector('.nav a[href="/about"]'), 'desktop founder biography: ' + path);
    assert.ok(doc.querySelector('.nav a[href="/#services"], .nav a[href="#services"]'), 'desktop service directory: ' + path);
    assert.ok(doc.querySelector('.header-contact[href="/#audit"], .header-contact[href="#audit"]'), 'project inquiry: ' + path);
    for (const service of servicePaths) {
      assert.ok(doc.querySelector('.mobile-menu a[href="' + service + '"]'), 'mobile link to ' + service + ' on ' + path);
      assert.ok(doc.querySelector('.footer-nav a[href="' + service + '"]'), 'footer link to ' + service + ' on ' + path);
    }
    const mobileCall = doc.querySelector('.mobile-menu a[href="tel:+12546934919"]');
    assert.equal(mobileCall.textContent.trim(), 'Call', 'compact mobile call link: ' + path);
    assert.equal(mobileCall.getAttribute('aria-label'), 'Call Jaylene at (254) 693-4919', 'accessible call destination: ' + path);
    assert.ok(doc.querySelector('.mobile-menu a[href="/pc-builder"]'), 'mobile PC Builder navigation: ' + path);
    assert.ok(doc.querySelector('.footer-nav a[href="/pc-builder"]'), 'footer PC Builder navigation: ' + path);
    assert.equal(doc.querySelectorAll('h1').length, 1, path);
    const ids = [...doc.querySelectorAll('[id]')].map(el => el.id);
    assert.equal(new Set(ids).size, ids.length, 'duplicate id on ' + path);
    for (const el of doc.querySelectorAll('a[href]')) {
      const url = new URL(el.getAttribute('href'), origin + path);
      if (url.origin !== origin) continue;
      const target = docs.get(url.pathname);
      if (target && url.hash) assert.ok(target.getElementById(decodeURIComponent(url.hash.slice(1))), path + ' → ' + url.href);
      if (url.searchParams.has('interest')) assert.ok(interests.includes(url.searchParams.get('interest')), url.href);
    }
    if (path.startsWith('/services/')) {
      titles.add(doc.title);
      assert.ok(doc.querySelector('meta[name="description"]').content);
      assert.equal(new URL(doc.querySelector('link[rel="canonical"]').href).pathname, path);
      assert.equal(new URL(doc.querySelector('meta[property="og:url"]').content).pathname, path);
      assert.ok(sitemap.includes(path), path);
      assert.ok(doc.querySelector('a[href*="interest="]'), 'service consultation: ' + path);
    }
  }
  assert.equal(titles.size, 6);
});

test('dedicated phone page preserves per-agent pricing, included receptionist automation, and human decisions', async () => {
  const expected = [
    { name: 'Answering', monthly: '$349', setup: '$750', minutes: '300', additional: '$0.75' },
    { name: 'Receptionist', monthly: '$549', setup: '$1,250', minutes: '500', additional: '$0.75' },
    { name: 'Manager', monthly: '$749', setup: '$1,750', minutes: '700', additional: '$0.95' }
  ];
  const text = element => element.textContent.replace(/\s+/g, ' ').trim();
  const dom = new JSDOM(await (await fetch(origin + '/services/ai-phone-agents')).text());
  const doc = dom.window.document;
  const cards = [...doc.querySelectorAll('.ph-package')];
  assert.equal(cards.length, 3);
  for (const [index, price] of expected.entries()) {
    const card = cards[index];
    assert.equal(text(card.querySelector('h3')), price.name);
    assert.equal(text(card.querySelector('.ph-price strong')), price.monthly);
    assert.equal(text(card.querySelector('.ph-price span')), '/month per agent');
    assert.equal(text(card.querySelector('.ph-setup')), price.setup + ' setup');
    assert.deepEqual([...card.querySelectorAll('.ph-allowance dd')].map(text), [price.minutes, price.additional + '/min']);
  }
  assert.match(text(cards[1]), /Supporting automation and integration work for the agreed receptionist duties included/);
  assert.match(text(cards[1]), /Order-taking, appointment booking and changes, and customer-record updates/);
  assert.match(text(cards[2]), /Approved employee coordination/);
  const main = text(doc.querySelector('main'));
  assert.match(main, /Financial decisions and policy exceptions (?:stay|remain) with (?:your |the )?business owner(?:\/team| or team)/);
  assert.match(main, /Each additional agent has its own setup fee, subscription, and minute allowance/);
  assert.match(main, /Included minutes cover AI-handled call time/);
  assert.match(main, /without an additional AhernAI automation or integration-build fee/);
  assert.match(main, /Naming a POS does not establish compatibility or automatically add an integration fee/);
  assert.doesNotMatch(main, /one standard calendar OR CRM|two standard integrations total/i);
  assert.match(main, /[Oo]ne business location and one language/);
  assert.match(main, /[Uu]p to 30 minutes of routine configuration updates each month/);
  assert.match(main, /USD per agent, before applicable taxes/);
  assert.match(main, /compatible call forwarding/);
  assert.match(main, /Jaylene.*AI receptionist/);
  assert.match(main, /Hideo.*AI manager/);
  assert.match(main, /does not automatically include two agents/);
  for (const link of doc.querySelectorAll('a[href^="tel:"]')) assert.equal(link.getAttribute('href'), 'tel:+12546934919');
  dom.window.close();
});
test('database outage returns a recoverable error, never a false success', async () => {
  const response = await fetch(origin + '/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Example', email: 'example@example.test', interest: 'AI phone agents' }) });
  assert.equal(response.status, 503); const body = await response.json(); assert.ok(body.error); assert.notEqual(body.ok, true);
});
test('private inbox stays inaccessible without separate credentials', async () => {
  delete process.env.LEADS_DASHBOARD_PASSWORD; assert.equal((await fetch(origin + '/leads')).status, 404);
  process.env.LEADS_DASHBOARD_PASSWORD = 'a-long-test-only-password';
  const response = await fetch(origin + '/leads'); assert.equal(response.status, 401); assert.equal(response.headers.get('cache-control'), 'no-store');
  const invalid = await fetch(origin + '/leads', { headers: { Authorization: 'Basic ' + Buffer.from('mike:incorrect').toString('base64') } }); assert.equal(invalid.status, 401);
  delete process.env.LEADS_DASHBOARD_PASSWORD;
});
test('calls.ahernai.com hops to the sales desk on the main origin', async () => {
  // fetch() refuses to override Host, so use a raw request.
  const res = await new Promise((resolve, reject) => require('node:http').get(origin + '/anything', { headers: { Host: 'calls.ahernai.com' } }, r => { r.resume(); resolve(r); }).on('error', reject));
  assert.equal(res.statusCode, 302);
  assert.equal(res.headers.location, 'https://ahernai.com/portal/call-desk');
  assert.notEqual((await fetch(origin + '/', { redirect: 'manual' })).status, 302);
});
