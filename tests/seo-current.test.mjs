import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import worker from '../dist/server/index.js';
const routes=['/healthcare-staffing-orange-nsw','/','/employers','/work-with-us','/roles','/about','/why-hpi','/ahpra-registration-support','/faq','/privacy','/regional-nsw-healthcare-workforce','/aged-care-workforce-nsw','/blog','/blog/nursing-registration-australia-overseas-nurses','/blog/life-in-rural-australia-healthcare-workers','/blog/first-regional-nursing-job-checklist','/blog/aged-care-staffing-checklist-nsw','/blog/regional-healthcare-staffing-brief-nsw','/blog/regional-healthcare-first-shift-onboarding'];
const env={ASSETS:{fetch:async()=>new Response('Not found',{status:404})}};
const ctx={waitUntil(){},passThroughOnException(){}};
const fetchPage=(path)=>worker.fetch(new Request(`https://healthplusint.com.au${path}`),env,ctx);
function schemas(html){return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap(m=>{const data=JSON.parse(m[1]);return data['@graph']??[data];});}
test('all public pages have unique metadata, self canonicals and one H1',async()=>{
 const titles=new Set(),descriptions=new Set();
 for(const path of routes){
  const res=await fetchPage(path);assert.equal(res.status,200,path);
  const html=await res.text();const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
  const desc=html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  assert.ok(title&&desc,path);assert.ok(!titles.has(title),path);assert.ok(!descriptions.has(desc),path);titles.add(title);descriptions.add(desc);
  assert.ok(html.includes(`rel="canonical" href="https://healthplusint.com.au${path}"`),path);
  assert.equal([...html.matchAll(/<h1\b/g)].length,1,path);
  assert.doesNotMatch(html,/<meta[^>]+content="[^"]*noindex/);
  const data=schemas(html);assert.ok(data.some(d=>d['@id']===`https://healthplusint.com.au${path}#webpage`),path);
  if(path!=='/')assert.ok(data.some(d=>d['@type']==='BreadcrumbList'),path);
  if(['/employers','/work-with-us'].includes(path)){const images=data.filter(d=>d['@type']==='ImageObject');assert.equal(images.length,6);for(const image of images)assert.ok(image.copyrightNotice&&image.license);}
  if(['/employers','/ahpra-registration-support'].includes(path))assert.ok(data.some(d=>d['@id']===`https://healthplusint.com.au${path}#service`));
 }
});
test('sitemap includes all canonical public routes and robots advertises it',async()=>{
 const xml=await(await fetchPage('/sitemap.xml')).text();assert.equal((xml.match(/<url>/g)??[]).length,routes.length);
 for(const path of routes)assert.ok(xml.includes(`<loc>https://healthplusint.com.au${path==='/'?'':path}</loc>`),path);
 const robots=await(await fetchPage('/robots.txt')).text();assert.match(robots,/Sitemap: https:\/\/healthplusint.com.au\/sitemap.xml/);
});
test('HTTP and www permanently consolidate on HTTPS apex preserving path and query',async()=>{
 for(const origin of ['http://healthplusint.com.au','http://www.healthplusint.com.au','https://www.healthplusint.com.au']){
  const res=await worker.fetch(new Request(`${origin}/roles?region=western-nsw`),env,ctx);
  assert.equal(res.status,308);assert.equal(res.headers.get('location'),'https://healthplusint.com.au/roles?region=western-nsw');
 }
});
test('unknown public URLs return 404',async()=>{assert.equal((await fetchPage('/not-a-real-page')).status,404);});

test('regional landing page includes pathway, region links, working CTAs and licensed image', async()=>{
 const html=await(await fetchPage('/regional-nsw-healthcare-workforce')).text();
 assert.match(html,/Healthcare Staffing and Nursing Recruitment in Regional NSW/);
 assert.match(html,/href="https:\/\/mccsc.org.au"/);
 assert.match(html,/href="\/employers#request"/);
 assert.match(html,/href="\/work-with-us#apply"/);
 assert.match(html,/Ahpra registration where required/);
 assert.ok(schemas(html).some(d=>d['@type']==='ImageObject' && d.copyrightNotice && d.license));
 assert.ok(schemas(html).some(d=>d['@id']==='https://healthplusint.com.au/regional-nsw-healthcare-workforce#service'));
});

test('regional SEO follows Healthcare Workers hierarchy and uses the regional social image',async()=>{
 const html=await(await fetchPage('/regional-nsw-healthcare-workforce')).text();
 const breadcrumb=schemas(html).find(d=>d['@type']==='BreadcrumbList');
 assert.deepEqual(breadcrumb.itemListElement.map(i=>[i.position,i.item]),[[1,'https://healthplusint.com.au/'],[2,'https://healthplusint.com.au/work-with-us'],[3,'https://healthplusint.com.au/regional-nsw-healthcare-workforce']]);
 assert.match(html,/<meta property="og:image" content="https:\/\/healthplusint.com.au\/assets\/regions\/murrumbidgee.webp"/);
 assert.match(html,/<title>Regional NSW Healthcare Staffing &amp; Nursing Recruitment \| Healthplus<\/title>/);
});

test('worker metadata explains resume-first recruitment while visible sponsorship stays conditional', async()=>{
 const employers=await(await fetchPage('/employers')).text();
 assert.match(employers,/<title>Healthcare Staffing &amp; Nursing Recruitment NSW/);
 assert.match(employers,/<h1>Healthcare Staffing for NSW Employers<\/h1>/);
 const workers=await(await fetchPage('/work-with-us')).text();
 const description=workers.match(/<meta name="description" content="([^"]*)"/)?.[1];
 assert.match(description,/Upload your résumé/);
 assert.match(description,/where and when you can work/);
 assert.doesNotMatch(description,/sponsorship|482/i);
 assert.match(workers,/Build Your Healthcare Career with Healthplus\./);
 assert.match(workers,/sponsorship is not guaranteed/);
});

test('retired static links and URL variants redirect once to working canonical pages and anchors',async()=>{
 const links=[
  ['/ahpra-verify','/ahpra-registration-support',''],['/ahpra-verify.html','/ahpra-registration-support',''],
  ['/index.html','/',''],['/about.html','/about',''],
  ['/contact','/','#contact'],['/contact.html','/','#contact'],
  ['/join','/work-with-us','#apply'],['/join.html','/work-with-us','#apply'],
  ['/submit-a-request','/employers','#request'],['/submit-a-request.html','/employers','#request'],
  ['/aged-care','/aged-care-workforce-nsw',''],['/aged-care.html','/aged-care-workforce-nsw',''],
  ['/ain','/roles','#assistants-in-nursing'],['/ain.html','/roles','#assistants-in-nursing'],
  ['/allied-health','/roles','#allied-health'],['/allied-health.html','/roles','#allied-health'],
  ['/services-remote','/regional-nsw-healthcare-workforce',''],['/services-remote.html','/regional-nsw-healthcare-workforce',''],
  ['/how-we-work','/about','#how-we-work'],['/how-we-work.html','/about','#how-we-work'],
  ['/our-pillars','/why-hpi',''],['/our-pillars.html','/why-hpi',''],
  ['/workforce/enrolled-nurses','/roles','#enrolled-nurses'],['/workforce/allied-health','/roles','#allied-health'],
  ['/regions/far-west-nsw.html','/employers','#region-far-west-nsw'],['/regions/northern-nsw','/employers','#region-northern-nsw'],
  ['/partnership/employer-role-requirements','/employers','#request'],
  ['/partnership/readiness-credential-controls','/employers',''],
  ['/partnership/deployment-workforce-support','/employers',''],
  ['/partnership/performance-retention-reporting','/employers',''],
 ];
 for(const [from,path,hash] of links){
  const response=await worker.fetch(new Request(`http://www.healthplusint.com.au${from}?source=legacy`),env,ctx);
  assert.equal(response.status,301,from);
  const target=new URL(response.headers.get('location'));
  assert.equal(target.origin,'https://healthplusint.com.au');
  assert.equal(target.pathname,path);assert.equal(target.hash,hash);assert.equal(target.search,'?source=legacy');
  const page=await fetchPage(target.pathname+target.search);assert.equal(page.status,200,from);
  if(hash)assert.ok((await page.text()).includes(`id="${hash.slice(1)}"`),from);
 }
 const slash=await fetchPage('/employers/?role=registered-nurses');
 assert.equal(slash.status,308);assert.equal(slash.headers.get('location'),'https://healthplusint.com.au/employers?role=registered-nurses');
 const unknown=await fetchPage('/not-a-real-page/');
 assert.equal(unknown.status,308);
 assert.equal((await fetchPage(new URL(unknown.headers.get('location'),'https://healthplusint.com.au').pathname)).status,404);
});

test('unknown retired-looking routes stay 404 and HEAD redirects preserve enquiry parameters',async()=>{
 for(const path of ['/partnership/not-a-real-page','/regions/not-a-real-region','/workforce/not-a-real-role','/regions/regions/not-a-real-page.html','/regions/regions/regions/regions/join.html']){
  assert.equal((await fetchPage(path)).status,404,path);
 }
 const response=await worker.fetch(new Request('http://www.healthplusint.com.au/allied-health/?source=search&role=allied-health',{method:'HEAD'}),env,ctx);
 assert.equal(response.status,301);
 assert.equal(response.headers.get('location'),'https://healthplusint.com.au/roles?source=search&role=allied-health#allied-health');
});

test('all 56 retired content URLs in the Search Console export redirect directly to working canonical pages',async()=>{
 const reportedPaths=JSON.parse(readFileSync(new URL('./fixtures/search-console-404-paths.json',import.meta.url),'utf8'));
 assert.equal(reportedPaths.length,57);
 const pages=new Map();let redirected=0;
 for(const path of reportedPaths){
  const response=await fetchPage(`${path}?source=google&campaign=legacy`);
  if(path==='/cdn-cgi/l/email-protection'){
   // This Cloudflare utility is not website content and has no replacement page.
   assert.equal(response.status,404,path);assert.equal(response.headers.get('location'),null);continue;
  }
  assert.equal(response.status,301,path);redirected++;
  const target=new URL(response.headers.get('location'));
  assert.equal(target.origin,'https://healthplusint.com.au',path);
  assert.equal(target.search,'?source=google&campaign=legacy',path);
  assert.ok(routes.includes(target.pathname),`${path} must land on a current canonical page`);
  if(!pages.has(target.pathname)){
   const page=await fetchPage(target.pathname);assert.equal(page.status,200,target.pathname);
   pages.set(target.pathname,await page.text());
  }
  const html=pages.get(target.pathname);
  assert.ok(html.includes(`rel="canonical" href="https://healthplusint.com.au${target.pathname}"`),path);
  if(target.hash)assert.ok(html.includes(`id="${target.hash.slice(1)}"`),`${path} anchor must exist`);
 }
 assert.equal(redirected,56);
 const expected=new Map([
  ['/regions/regions/regions/join.html','/work-with-us#apply'],
  ['/regions/regions/regions/far-west-nsw.html','/employers#region-far-west-nsw'],
  ['/regions/regions/aged-care.html','/aged-care-workforce-nsw'],
  ['/regions/northern-nsw.html','/employers#region-northern-nsw'],
  ['/services.html','/employers'],['/nurses.html','/roles#nurses'],
 ]);
 for(const [path,destination] of expected){
  const target=new URL((await fetchPage(path)).headers.get('location'));
  assert.equal(target.pathname+target.hash,destination,path);
 }
});

test('current navigation uses rooted links and never recreates the reported legacy URLs',async()=>{
 const pages=new Map();
 for(const path of routes)pages.set(path,await(await fetchPage(path)).text());
 for(const [path,html] of pages){
  for(const match of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)){
   const href=match[1].replaceAll('&amp;','&');
   if(/^(?:https?:|mailto:|tel:)/i.test(href))continue;
   assert.ok(href.startsWith('/')||href.startsWith('#'),`${path}: relative link ${href} can create nested paths`);
   const target=new URL(href,`https://healthplusint.com.au${path}`);
   assert.equal(target.origin,'https://healthplusint.com.au',href);
   assert.ok(pages.has(target.pathname),`${path}: ${href} must point directly to a current page`);
   if(target.hash)assert.ok(pages.get(target.pathname).includes(`id="${decodeURIComponent(target.hash.slice(1))}"`),`${path}: missing anchor ${href}`);
  }
  assert.doesNotMatch(html,/href="[^\"]*\/cdn-cgi\/l\/email-protection/);
 }
});

test('all 59 parameter URLs in the canonical export retain useful form choices and clean canonical URLs',async()=>{
 const urls=JSON.parse(readFileSync(new URL('./fixtures/search-console-canonical-urls.json',import.meta.url),'utf8'));
 const parameterUrls=urls.map(url=>new URL(url)).filter(url=>url.search);
 assert.equal(parameterUrls.length,59);
 const roleValues={'registered-nurses':'Registered Nurse','assistants-in-nursing':'Assistant in Nursing','aged-care-workers':'Aged Care Worker','support-workers':'Support Worker','allied-health':'Allied Health'};
 const regionLabels={'sydney':'Sydney metropolitan area','far-west-nsw':'Far West NSW','western-nsw':'Western NSW','murrumbidgee':'Murrumbidgee','hunter-new-england':'Hunter New England','northern-nsw':'Northern NSW','mid-north-coast':'Mid North Coast','central-coast':'Central Coast'};
 for(const url of parameterUrls){
  const response=await fetchPage(url.pathname+url.search);assert.equal(response.status,200,url.href);
  assert.equal(response.headers.get('location'),null,url.href);
  const html=await response.text();
  const canonicals=[...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(canonicals,[url.origin+url.pathname],url.href);
  assert.doesNotMatch(html,/<meta[^>]+content="[^"]*noindex/);
  const profession=url.searchParams.get('profession');
  if(profession){
   const select=html.match(/<select\b[^>]*name="profession"[^>]*>(.*?)<\/select>/s)?.[1];
   assert.ok(select?.includes(`value="${roleValues[profession]}" selected=""`),url.href);
  }
  const region=url.searchParams.get('region');
  if(region){
   const select=html.match(/<select\b[^>]*name="preferredLocations"[^>]*>(.*?)<\/select>/s)?.[1];
   assert.ok(select?.includes(`<option selected="">${regionLabels[region]}</option>`),url.href);
  }
  const role=url.searchParams.get('role');
  if(role){
   const checkboxes=[...html.matchAll(/<input\b[^>]*>/g)].map(match=>match[0]);
   assert.ok(checkboxes.some(input=>input.includes('name="roles"')&&input.includes('checked=""')&&input.includes(`value="${roleValues[role]}"`)),url.href);
  }
 }
 const sitemap=await(await fetchPage('/sitemap.xml')).text();
 assert.doesNotMatch(sitemap,/<loc>[^<]*\?/);
});

test('seven obsolete paths from the canonical export redirect to their relevant current pages',async()=>{
 const urls=JSON.parse(readFileSync(new URL('./fixtures/search-console-canonical-urls.json',import.meta.url),'utf8'));
 const obsolete=urls.map(url=>new URL(url)).filter(url=>!url.search);
 assert.equal(obsolete.length,7);
 const destinations={'services-remote.html':'/regional-nsw-healthcare-workforce','ahpra-verify.html':'/ahpra-registration-support','submit-a-request.html':'/employers#request','about.html':'/about','our-pillars.html':'/why-hpi','index.html':'/','aged-care.html':'/aged-care-workforce-nsw'};
 for(const url of obsolete){
  const response=await fetchPage(url.pathname+'?source=legacy');assert.equal(response.status,301,url.href);
  const target=new URL(response.headers.get('location'));
  assert.equal(target.origin,'https://healthplusint.com.au');
  assert.equal(target.pathname+target.hash,destinations[url.pathname.split('/').pop()],url.href);
  assert.equal(target.search,'?source=legacy');
  const page=await fetchPage(target.pathname);assert.equal(page.status,200,url.href);
  const html=await page.text();
  assert.ok(html.includes(`rel="canonical" href="https://healthplusint.com.au${target.pathname}"`),url.href);
  if(target.hash)assert.ok(html.includes(`id="${target.hash.slice(1)}"`),url.href);
 }
});

test('remaining public indexing reports resolve to canonical content without redirect chains',async()=>{
 const report=JSON.parse(readFileSync(new URL('./fixtures/search-console-remaining-public-urls.json',import.meta.url),'utf8'));
 assert.equal(report.redirected.length,21);assert.equal(report.notIndexed.length,2);
 for(const url of [...report.redirected,...report.notIndexed]){
  const original=new URL(url);
  const response=await worker.fetch(new Request(url),env,ctx);
  assert.equal(response.status,original.protocol==='http:'?308:301,url);
  const target=new URL(response.headers.get('location'));
  assert.equal(target.origin,'https://healthplusint.com.au',url);
  assert.equal(target.search,original.search,url);
  const page=await fetchPage(target.pathname+target.search);assert.equal(page.status,200,url);
  const html=await page.text();
  assert.ok(html.includes(`rel="canonical" href="https://healthplusint.com.au${target.pathname}"`),url);
  if(target.hash)assert.ok(html.includes(`id="${target.hash.slice(1)}"`),url);
  if(original.pathname.endsWith('/allied-health.html'))assert.equal(target.pathname+target.hash,'/roles#allied-health');
 }
});

test('search-focused content connects allied health, overseas nurse guidance and HPI Instagram',async()=>{
 const roles=await(await fetchPage('/roles?source=search')).text();
 assert.match(roles,/rel="canonical" href="https:\/\/healthplusint.com.au\/roles"/);
 assert.match(roles,/<h2>Selected Allied Health Placements<\/h2>/);
 assert.match(roles,/Ahpra registration where the profession requires it/);
 assert.match(roles,/href="\/employers\?role=allied-health#request"/);
 assert.match(roles,/href="\/work-with-us\?profession=allied-health#apply"/);
 const employers=await(await fetchPage('/employers')).text();
 assert.match(employers,/href="\/roles#allied-health"/);
 const support=await(await fetchPage('/ahpra-registration-support')).text();
 assert.match(support,/<h1>AHPRA Registration <em>Support for Overseas Nurses<\/em><\/h1>/);
 assert.match(support,/href="\/blog\/nursing-registration-australia-overseas-nurses"/);
 const home=await(await fetchPage('/')).text();
 const org=schemas(home).find(d=>d['@id']==='https://healthplusint.com.au/#organization');
 assert.ok(org.sameAs.includes('https://www.instagram.com/healthplusint/'));
 assert.match(home,/href="https:\/\/www.instagram.com\/healthplusint\/"/);
});

test('alternate Worker host remains excluded while canonical public pages stay indexable',async()=>{
 const preview=await worker.fetch(new Request('https://hpi-website.example.workers.dev/roles'),env,ctx);
 assert.equal(preview.status,200);
 assert.equal(preview.headers.get('x-robots-tag'),'noindex, follow');
 const production=await fetchPage('/roles');
 assert.equal(production.status,200);
 assert.doesNotMatch(production.headers.get('x-robots-tag')??'',/noindex/i);
});


test('aged care page has matching FAQ, service, employer hierarchy and working conversion links',async()=>{
 const html=await(await fetchPage('/aged-care-workforce-nsw')).text();
 const data=schemas(html);
 assert.match(html,/<h1>Aged Care Staffing for NSW Facilities<\/h1>/);
 assert.match(html,/<title>Aged Care Staffing NSW \| Nurses &amp; Care Workers \| Healthplus<\/title>/);
 assert.ok(data.some(d=>d['@id']==='https://healthplusint.com.au/aged-care-workforce-nsw#service'));
 const breadcrumb=data.find(d=>d['@type']==='BreadcrumbList');
 assert.deepEqual(breadcrumb.itemListElement.map(i=>i.item),['https://healthplusint.com.au/','https://healthplusint.com.au/employers','https://healthplusint.com.au/aged-care-workforce-nsw']);
 const faq=data.find(d=>d['@type']==='FAQPage');assert.equal(faq.mainEntity.length,6);
 for(const q of faq.mainEntity){assert.ok(html.includes(q.name));assert.ok(html.includes(q.acceptedAnswer.text));}
 assert.match(html,/href="\/employers#request"/);
 assert.match(html,/href="\/regional-nsw-healthcare-workforce"/);
 assert.doesNotMatch(html,/<form\b/);
 assert.match(html,/1 November 2025/);
 assert.match(html,/Your facility remains responsible/);
 const employer=await(await fetchPage('/employers')).text();assert.match(employer,/href="\/aged-care-workforce-nsw"/);assert.match(employer,/id="request"/);
 for(const link of [...html.matchAll(/href="(\/roles#[^"]+)"/g)]){const [path,id]=link[1].split('#');const target=await(await fetchPage(path)).text();assert.ok(target.includes(`id="${id}"`));}
});

test('guide metadata connects articles, visible sources and their collection', async()=>{
 const index=schemas(await(await fetchPage('/blog')).text()).find(d=>d['@type']==='CollectionPage');
 assert.equal(index.mainEntity.itemListElement.length,routes.filter(path=>path.startsWith("/blog/")).length);
 for(const item of index.mainEntity.itemListElement){
  const html=await(await fetchPage(new URL(item.url).pathname)).text();
  const graph=schemas(html),article=graph.find(d=>d['@type']==='BlogPosting'),page=graph.find(d=>d['@type']==='WebPage');
  assert.match(html,/<meta property="og:type" content="article"/);
  assert.ok(html.includes(`property="article:published_time" content="${article.datePublished}"`));
  assert.equal(article.author['@id'],'https://healthplusint.com.au/#organization');
  assert.equal(page.mainEntity['@id'],article['@id']);
  assert.ok(graph.some(d=>d['@id']===page.breadcrumb['@id']));
  assert.ok(article.citation.length>0);
  for(const url of article.citation) assert.ok(html.includes(`href="${url.replaceAll('&','&amp;')}"`));
 }
});

test('employer and candidate journeys land on clear, matching form targets', async()=>{
 const employers=await(await fetchPage('/employers')).text();
 assert.match(employers,/<header class="inner-intro employer-intro">.*?href="#request">Request Workers<\/a>/s);
 assert.match(employers,/<section class="inner-form" id="request" aria-labelledby="request-heading"><h2 id="request-heading">Request Healthcare Workers<\/h2>/);
 assert.match(employers,/hero-hpi-care-480-f082e10a\.webp 480w/);
 assert.doesNotMatch(employers,/href="\/work-with-us\?region=/);
 const workers=await(await fetchPage('/work-with-us?region=far-west-nsw&profession=aged-care-workers')).text();
 assert.match(workers,/href="#apply">Register your interest<\/a>/);
 assert.match(workers,/<section class="inner-form worker-register" id="apply" aria-labelledby="worker-apply-heading">/);
 assert.ok(workers.indexOf('id="apply"') < workers.indexOf('id="worker-feature-heading"'));
 assert.match(workers,/<option value="Aged Care Worker" selected="">/);
 assert.match(workers,/<option selected="">Far West NSW<\/option>/);
 assert.match(workers,/rel="canonical" href="https:\/\/healthplusint\.com\.au\/work-with-us"/);
 assert.doesNotMatch(workers,/"@type":"JobPosting"/);
 const region=await(await fetchPage('/regional-nsw-healthcare-workforce')).text();
 for(const id of ['regional-gap','regional-journey']) {
  assert.ok(region.includes('href="#'+id+'"'));
  assert.ok(region.includes('id="'+id+'"'));
 }
});

test('homepage leads with both actions and forms give audience-specific expectations',async()=>{
 const home=await(await fetchPage('/')).text();
 const hero=home.match(/<section class="home-hero"[^>]*>(.*?)<\/section>/s)?.[1];
 assert.ok(hero);
 for(const anchor of ['/employers#request','/work-with-us#apply'])
  assert.ok(hero.indexOf('href="'+anchor+'"')>=0&&hero.indexOf('href="'+anchor+'"')<hero.indexOf('class="home-hero-image"'));
 const employer=await(await fetchPage('/employers')).text();
 assert.match(employer,/class="form-trust">.*?one business day.*?\/about#charter.*?tel:\+61411459755/s);
 assert.match(employer,/<details class="form-optional"><summary>Add roster or other details \(optional\)<\/summary>.*?name="notes"/s);
 const workerPage=await(await fetchPage('/work-with-us')).text();
 assert.match(workerPage,/class="form-trust">.*?get a reference.*?contact you if a suitable role comes up.*?href="\/privacy"/s);
 const region=await(await fetchPage('/regional-nsw-healthcare-workforce')).text();
 for(const slug of ['regional-healthcare-staffing-brief-nsw','regional-healthcare-first-shift-onboarding']) {
  assert.ok(region.includes('href="/blog/'+slug+'"'));
  const guide=await(await fetchPage('/blog/'+slug)).text();
  assert.match(guide,/href="\/employers#request"/);
 }
});

test('FAQ reflects the current employer and candidate form journeys',async()=>{
 const html=await(await fetchPage('/faq')).text();
 for(const path of ['/employers#request','/work-with-us#apply','/privacy']) assert.ok(html.includes('href="'+path+'"'));
 const faq=schemas(html).find(d=>d['@type']==='FAQPage');
 for(const [name,expected] of [
  ['What happens after I request workers?', 'within one business day'],
  ['What happens after I register?', 'if a suitable role comes up'],
  ['Which documents are needed when I first register?', 'PDF, DOC or DOCX up to 5 MB'],
 ]){
  const question=faq.mainEntity.find(x=>x.name===name);
  assert.ok(question?.acceptedAnswer.text.includes(expected));
  assert.ok(html.includes('<summary>'+name+'</summary>'));
 }
});


test('entity corroboration and related role/guide passages are visible and connected', async()=>{
 const about=await(await fetchPage('/about')).text();
 const org=schemas(about).find(d=>d['@id']==='https://healthplusint.com.au/#organization');
 assert.ok(about.includes('id="public-profiles"'));
 for(const url of ['https://abr.business.gov.au/ABN/View?abn=13155901723','https://buy.nsw.gov.au/supplier/profile/12466498','https://www.crunchbase.com/organization/healthplus-international']){
  assert.ok(org.sameAs.includes(url),url);assert.ok(about.includes(`href="${url}"`),url);
 }
 const roleHtml=await(await fetchPage('/roles')).text();
 const page=schemas(roleHtml).find(d=>d['@type']==='CollectionPage');
 assert.equal(page.mainEntity.itemListElement.length,7);
 for(const role of page.mainEntity.itemListElement)assert.ok(roleHtml.includes(`id="${new URL(role.url).hash.slice(1)}"`),role.url);
 assert.ok(roleHtml.includes('id="choosing-nursing-and-care-roles"'));
 for(const route of routes.filter(r=>r.startsWith('/blog/'))){
  const html=await(await fetchPage(route)).text(),webpage=schemas(html).find(d=>d['@type']==='WebPage');
  assert.equal(webpage.relatedLink.length,2,route);
  for(const url of webpage.relatedLink){const path=new URL(url).pathname;assert.ok(routes.includes(path)&&path!==route,path);assert.ok(html.includes(`href="${path}"`),path);}
 }
});

test('homepage search metadata uses the complete brand and makes employer and worker pathways clear',async()=>{
 const html=await(await fetchPage('/')).text();
 assert.match(html,/<title>Healthplus International \| NSW Healthcare Staffing<\/title>/);
 assert.match(html,/<meta name="description" content="Healthplus International recruits and places nurses, aged care and support workers in Sydney and regional NSW\. Request staff or register for healthcare work\."/);
 assert.match(html,/href="\/employers#request"/);
 assert.match(html,/href="\/work-with-us#apply"/);
});

test('research-led staffing clusters lead to the correct employer and candidate pathways', async()=>{
 const pages=[
  ['/employers','Community and in-home support worker staffing','/employers?role=support-workers#request'],
  ['/aged-care-workforce-nsw','Aged care workforce solutions for different staffing needs','/employers?role=aged-care-workers#request'],
  ['/regional-nsw-healthcare-workforce','Healthcare Staffing and Nursing Recruitment in Regional NSW','/aged-care-workforce-nsw'],
  ['/healthcare-staffing-orange-nsw','Registered Nurse and Enrolled Nurse recruitment in Orange','/employers?role=registered-nurses#request'],
  ['/blog/nursing-registration-australia-overseas-nurses','Nursing registration in Australia for overseas nurses','/ahpra-registration-support']
 ];
 for(const [route, heading, href] of pages){
  const html=await(await fetchPage(route)).text();
  assert.ok(html.includes(heading),route);
  assert.ok(html.includes('href="'+href+'"'),route);
  assert.ok(html.includes('rel="canonical" href="https://healthplusint.com.au'+route+'"'),route);
 }
 const regional=await(await fetchPage('/regional-nsw-healthcare-workforce')).text();
 assert.ok(regional.includes('href="/work-with-us#apply"'));
 const faq=schemas(await(await fetchPage('/faq')).text()).find(d=>d['@type']==='FAQPage');
 assert.ok(faq.mainEntity.some(q=>q.name==='Can HPI assess community and in-home support worker staffing?'&&q.acceptedAnswer.text.includes('does not deliver NDIS services')));
});


test('Orange and Central West procurement evidence is connected to regional and aged care pages', async()=>{
 const route='/healthcare-staffing-orange-nsw';
 const html=await(await fetchPage(route)).text();
 assert.match(html,/Healthcare Staffing in Orange and Central West NSW/);
 assert.ok(html.includes('id="orange-provider-checks"'));
 for(const href of ['https://abr.business.gov.au/ABN/View?abn=13155901723','https://buy.nsw.gov.au/supplier/profile/12466498','https://www.health.gov.au/our-work/residential-aged-care/responsibilities-of-providers','/about#charter','/employers#request']){
  assert.ok(html.includes('href="'+href+'"'),href);
 }
 assert.ok(html.includes('not a guarantee of eligibility'));
 const service=schemas(html).find(d=>d['@id']==='https://healthplusint.com.au'+route+'#service');
 assert.equal(service.provider['@id'],'https://healthplusint.com.au/#organization');
 assert.equal(service.areaServed.name,'Orange');
 for(const path of ['/aged-care-workforce-nsw','/regional-nsw-healthcare-workforce']){
  assert.ok((await(await fetchPage(path)).text()).includes('href="'+route+'#orange-provider-checks"'),path);
 }
});
