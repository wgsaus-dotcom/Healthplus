import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source = readFileSync(process.env.HPI_ANALYTICS_TEST_ASSET || 'public/hpi-analytics.js','utf8');
function page(stored, hostname='healthplusint.com.au', brokenStorage=false, {pathname='/', search='', hash='', referrer='', hasForm=false}={}) {
 const inserted=[], nodes=[], events={}, deletes=[]; let reloads=0, value=stored;
 const checkbox={checked:false}, replayBox={checked:false};
 const document={readyState:'complete', head:{appendChild:x=>inserted.push(x)}, body:{appendChild:x=>nodes.push(x)},
 referrer, querySelector:()=>hasForm ? {} : null,
 createElement:()=>({setAttribute(){},remove(){this.removed=true;},querySelector:(selector)=>selector==='#hpi-allow-replay' ? replayBox : checkbox,showModal(){this.open=true},close(){this.open=false}}),
 addEventListener:(n,f)=>events[n]=f};
 Object.defineProperty(document,'cookie',{get:()=> '_ga=old; _ga_EZVR5R6CX8=old; _clck=old; _clsk=old; necessary=keep',set:x=>deletes.push(x)});
 const window={navigation:{addEventListener:(n,f)=>events[n]=f},addEventListener:(n,f)=>events[n]=f};
 const location={hostname,origin:'https://'+hostname,pathname,search,hash,reload:()=>reloads++};
 const localStorage={getItem:()=>{if(brokenStorage) throw Error();return value},setItem:(k,v)=>{if(brokenStorage)throw Error();value=v}};
 const ctx=vm.createContext({window,document,location,localStorage,URL,URLSearchParams});vm.runInContext(source,ctx);
 return {window,location,inserted,nodes,deletes,events,checkbox,replayBox,get value(){return value}, get reloads(){return reloads},rerun:()=>vm.runInContext(source,ctx),setValue:v=>value=v};
}
const stored=(analytics,time=Date.now())=>JSON.stringify({version:1,analytics,time});
test('new visitors never load Google, and legacy analytics cookies are removed',()=>{const p=page();assert.equal(p.inserted.length,0);assert.equal(p.nodes[0].hidden,false);assert.ok(p.deletes.length);assert.ok(p.deletes.every(x=>!x.startsWith('necessary=')));});
test('accept loads once and rejects advertising consent',()=>{const p=page();p.window.HPIConsent.save(true);p.window.HPIConsent.save(true);p.rerun();assert.equal(p.inserted.length,2);assert.equal(JSON.parse(p.value).analytics,true);assert.equal(p.window.dataLayer[0][2].ad_storage,'denied');assert.equal(p.window.dataLayer[0][2].analytics_storage,'denied');assert.equal(p.window.dataLayer[1][2].analytics_storage,'granted');assert.equal(p.window.dataLayer.find(c=>c[0]==='config')[2].allow_google_signals,false);});
test('reject persists and never downloads analytics',()=>{const p=page();p.window.HPIConsent.save(false);assert.equal(p.inserted.length,0);assert.equal(page(p.value).inserted.length,0);assert.equal(p.nodes[0].hidden,true);});
test('saved acceptance runs but expired, malformed, future or unknown choices fail closed',()=>{assert.equal(page(stored(true)).inserted.length,2);for(const s of ['bad','null',stored(true,0),stored(true,Date.now()+86400000),'{"version":9,"analytics":true}']){const p=page(s);assert.equal(p.inserted.length,0);assert.equal(p.nodes[0].hidden,false)}});
test('withdrawal disables analytics, clears cookies and reloads to remove listeners',()=>{const p=page(stored(true));p.window.HPIConsent.save(false);assert.equal(p.window['ga-disable-G-EZVR5R6CX8'],true);assert.equal(p.reloads,1);assert.equal(page(p.value).inserted.length,0)});
test('preference changes in another tab revoke current tracking',()=>{const p=page(stored(true));p.setValue(stored(false));p.events.storage({key:'hpi-cookie-choice-v1'});assert.equal(p.reloads,1)});
test('blocked storage remains usable and previews do not pollute production analytics',()=>{const p=page(null,'healthplusint.com.au',true);assert.equal(p.inserted.length,0);p.window.HPIConsent.save(false);assert.equal(p.inserted.length,0);assert.equal(page(stored(true),'terminal.local').inserted.length,0)});
test('manage preferences reflects the saved selection without implicit acceptance',()=>{const p=page();p.window.HPIConsent.open();assert.equal(p.checkbox.checked,false);assert.equal(p.nodes[1].open,true);assert.equal(p.inserted.length,0)});

test('Metricool uses the supplied account only once after permission',()=>{const p=page();p.window.HPIConsent.save(true);const tag=p.inserted.find(x=>x.src==='https://tracker.metricool.com/resources/be.js');assert.ok(tag);const calls=[];p.window.beTracker={t:x=>calls.push(x)};tag.onload();tag.onload();assert.equal(calls.length,1);assert.equal(calls[0].hash,'c8e5c8f57752e29b2baf29f4b8e3aa6c');});
test('Metricool download finishing after withdrawal sends nothing',()=>{const p=page(stored(true));const tag=p.inserted.find(x=>x.src.includes('metricool'));const calls=[];p.window.beTracker={t:x=>calls.push(x)};p.window.HPIConsent.save(false);tag.onload();assert.equal(calls.length,0);});


const clarityURL = 'https://www.clarity.ms/tag/zk2c9x902o';
const hasClarity = p => p.inserted.some(tag => tag.src === clarityURL);
const replayChoice = {version:1, analytics:true, replay:true, time:Date.now()};
test('existing analytics choices never opt in to replays',()=>{
 const p=page(stored(true));
 assert.equal(p.inserted.length,2);
 assert.equal(hasClarity(p),false);
 p.window.HPIConsent.open();
 assert.equal(p.checkbox.checked,true);
 assert.equal(p.replayBox.checked,false);
});
test('express replay permission loads once and never allows ads',()=>{
 const p=page();
 p.window.HPIConsent.save(true,true);
 p.window.HPIConsent.save(true,true);
 p.rerun();
 assert.equal(p.inserted.filter(t=>t.src===clarityURL).length,1);
 assert.equal(p.window.clarity.q[0][0],'consentv2');
 assert.equal(p.window.clarity.q[0][1].analytics_Storage,'granted');
 assert.equal(p.window.clarity.q[0][1].ad_Storage,'denied');
 assert.equal(JSON.parse(p.value).replay,true);
});
test('replay can be enabled independently of ordinary analytics',()=>{
 const p=page();
 p.window.HPIConsent.save(false,true);
 assert.deepEqual(p.inserted.map(t=>t.src),[clarityURL]);
});
test('replays fail closed on forms, unsafe URLs and all nonproduction hosts',()=>{
 const fresh=JSON.stringify(replayChoice);
 for(const pathname of ['/work-with-us','/employers','/api/worker-applications','/staff','/privacy','/unknown']){
  assert.equal(hasClarity(page(fresh,'healthplusint.com.au',false,{pathname})),false,pathname);
 }
 for(const hostname of ['staff.healthplusint.com.au','crm.healthplusint.com.au','preview.workers.dev']){
  assert.equal(hasClarity(page(fresh,hostname)),false,hostname);
 }
 for (const opts of [{search:'?email=example'},{hasForm:true},{referrer:'https://healthplusint.com.au/work-with-us'},{referrer:'https://www.example.com/?identifier=example'}]) {
  assert.equal(hasClarity(page(fresh,'healthplusint.com.au',false,opts)),false);
 }
 assert.equal(hasClarity(page(fresh,'healthplusint.com.au',false,{pathname:'/about',referrer:'https://healthplusint.com.au/'})),true);
 assert.equal(hasClarity(page(fresh,'www.healthplusint.com.au')),true);
});
test('withdrawing replay revokes consent, clears Clarity cookies, and reloads without replay',()=>{
 const p=page(JSON.stringify(replayChoice));
 p.window.HPIConsent.save(true,false);
 assert.equal(p.window.clarity.q[1][1].analytics_Storage,'denied');
 assert.ok(p.deletes.some(item=>item.startsWith('_clck=')));
 assert.ok(p.deletes.some(item=>item.startsWith('_clsk=')));
 assert.equal(p.reloads,1);
 assert.equal(hasClarity(page(p.value)),false);
 assert.equal(page(p.value).inserted.length,2);
});
test('reopening a cached page after replay withdrawal reloads tracking-free',()=>{
 const p=page(JSON.stringify(replayChoice));
 p.setValue(stored(false));
 p.events.pageshow({persisted:true});
 assert.equal(p.reloads,1);
});

test('fragment landing pages never request the replay tag even when opted in',()=>{
 const p=page(JSON.stringify(replayChoice),'healthplusint.com.au',false,{hash:'#qa-inert'});
 assert.equal(hasClarity(p),false);
 assert.equal(p.inserted.length,2);
});
test('same-document fragment navigation stops replay before the URL commits',()=>{
 const p=page(JSON.stringify(replayChoice));
 const calls=[];
 p.window.clarity=(...args)=>calls.push(args);
 p.window.clarity.v='test';
 p.events.navigate({destination:{sameDocument:true,url:'https://healthplusint.com.au/#qa-inert'}});
 assert.deepEqual(calls,[['stop']]);
 assert.equal(p.location.hash,'');
 assert.equal(p.inserted.find(t=>t.src===clarityURL).removed,true);
 p.location.hash='#qa-inert';
 p.events.hashchange();
 p.events.popstate();
 assert.equal(p.reloads,1);
 assert.equal(JSON.parse(p.value).replay,true);
});
test('hashchange fallback clears queued consent and reloads without toggling preference',()=>{
 const p=page(JSON.stringify(replayChoice));
 p.location.hash='#qa-inert';
 p.events.hashchange();
 assert.equal(p.window.clarity.q.length,0);
 assert.equal(p.inserted.find(t=>t.src===clarityURL).removed,true);
 assert.equal(p.reloads,1);
 assert.equal(JSON.parse(p.value).replay,true);
});


test('legacy analytics opt-ins see updated consent without enabling replay',()=>{
 const p=page(stored(true));
 assert.equal(p.nodes[0].hidden,false);
 assert.equal(hasClarity(p),false);
 p.window.HPIConsent.save(true,true);
 assert.equal(p.nodes[0].hidden,true);
 assert.equal(hasClarity(p),true);
 assert.equal(page(p.value).nodes[0].hidden,true);
});
test('essentials and explicit replay refusals are not prompted again',()=>{
 assert.equal(page(stored(false)).nodes[0].hidden,true);
 const p=page();p.window.HPIConsent.save(true,false);
 const returning=page(p.value);
 assert.equal(returning.nodes[0].hidden,true);
 assert.equal(hasClarity(returning),false);
});
test('consented campaign landings and campaign referrers can record',()=>{
 for (const search of ['?utm_source=facebook&utm_campaign=aged-care','?gclid=abc_123-456','?fbclid=abc123','?msclkid=123']) {
  assert.equal(hasClarity(page(JSON.stringify(replayChoice),'healthplusint.com.au',false,{search})),true,search);
  assert.equal(hasClarity(page(JSON.stringify(replayChoice),'healthplusint.com.au',false,{referrer:'https://healthplusint.com.au/'+search})),true);
  assert.equal(hasClarity(page(null,'healthplusint.com.au',false,{search})),false);
 }
});
test('campaign keys never bypass personal parameters, forms or excluded pages',()=>{
 for (const opts of [
  {search:'?utm_source=facebook&email=someone'},
  {search:'?utm_source=someone%40example.com'},
  {search:'?redirect=https%3A%2F%2Fexample.com'},
  {search:'?utm_source=facebook',hasForm:true},
  {search:'?utm_source=facebook',pathname:'/work-with-us'}
 ]) assert.equal(hasClarity(page(JSON.stringify(replayChoice),'healthplusint.com.au',false,opts)),false);
});

test('additional public information pages record only after replay consent',()=>{
 for (const pathname of ['/faq','/healthcare-staffing-orange-nsw','/ahpra-registration-support','/blog','/blog/aged-care-staffing-checklist-nsw']) {
  assert.equal(hasClarity(page(JSON.stringify(replayChoice),'healthplusint.com.au',false,{pathname})),true);
  assert.equal(hasClarity(page(null,'healthplusint.com.au',false,{pathname})),false);
  assert.equal(hasClarity(page(JSON.stringify(replayChoice),'healthplusint.com.au',false,{pathname,hasForm:true})),false);
 }
});

const gaConfig = p => p.window.dataLayer.find(c=>c[0]==='config')[2];
test('organic source is preserved only after analytics permission; URL data is minimised',()=>{
 const p=page(null,'healthplusint.com.au',false,{pathname:'/employers',search:'?email=private%40example.com',hash:'#private',referrer:'https://www.google.com.au/search?q=private#private'});
 assert.equal(p.inserted.length,0); assert.equal(p.window.dataLayer,undefined);
 p.window.HPIConsent.save(true,false);
 assert.equal(gaConfig(p).page_referrer,'https://www.google.com.au/');
 assert.equal(gaConfig(p).page_location,'https://healthplusint.com.au/employers');
 assert.equal(p.window.dataLayer.filter(c=>c[0]==='config').length,1);
 assert.ok(!JSON.stringify(p.window.dataLayer).includes('private'));
});
test('missing and private referrers do not invent attribution',()=>{
 for (const referrer of ['', 'https://staff.healthplusint.com.au/crm','http://localhost:3000/','https://192.168.0.1/','file:///private/path','https://user:secret@example.com/','https://server.internal/']){
  const p=page(stored(true),'healthplusint.com.au',false,{referrer});
  assert.equal(gaConfig(p).page_referrer,'',referrer);
 }
 const p=page(stored(true),'healthplusint.com.au',false,{referrer:'https://www.bing.com/search?q=care'});
 assert.equal(gaConfig(p).page_referrer,'https://www.bing.com/');
});
test('only predefined campaign source and medium labels survive analytics sanitisation',()=>{
 const p=page(stored(true),'healthplusint.com.au',false,{search:'?utm_source=facebook&utm_medium=paid_social&utm_campaign=private-name&utm_term=private-email&gclid=private'});
 const campaign=p.window.dataLayer.find(c=>c[0]==='set')[1];
 assert.equal(campaign.campaign_source,'facebook'); assert.equal(campaign.campaign_medium,'paid_social');
 assert.ok(!JSON.stringify(p.window.dataLayer).includes('private'));
 for(const search of ['?utm_source=someone%40example.com&utm_medium=email','?utm_source=google&utm_medium=private','?utm_source=google','?gclid=private']) {
  const bad=page(stored(true),'healthplusint.com.au',false,{search});
  assert.equal(bad.window.dataLayer.some(c=>c[0]==='set'),false);
 }
});
test('withdrawal queues denied consent and leaves no further tracking until reload',()=>{
 const p=page(stored(true)); p.window.HPIConsent.save(false,false);
 const last=p.window.dataLayer.at(-1); assert.equal(last[0],'consent');assert.equal(last[1],'update');assert.equal(last[2].analytics_storage,'denied');assert.equal(p.reloads,1);
});

const outcomes = p => Array.from(p.window.dataLayer || []).filter(c => c[0] === 'event');
test('confirmed candidate and employer outcomes use only consented correct routes',()=>{
 for (const [pathname,signal,name] of [
  ['/work-with-us','hpi:candidate-application-confirmed','candidate_application_confirmed'],
  ['/employers','hpi:employer-request-confirmed','employer_request_confirmed']
 ]) {
  const p=page(null,'healthplusint.com.au',false,{pathname});
  p.events[signal]({detail:{private:'private@example.com'}});
  assert.equal(outcomes(p).length,0);
  p.window.HPIConsent.save(true,false);
  p.events[signal]({detail:{private:'private@example.com'}});
  assert.equal(outcomes(p).length,1);
  assert.equal(outcomes(p)[0][1],name);
  assert.equal(JSON.stringify(outcomes(p)[0][2]),'{"send_to":"G-EZVR5R6CX8"}');
  p.window.HPIConsent.save(false,false);
  p.events[signal]();
  assert.equal(outcomes(p).length,1);
  const wrong=page(stored(true),'healthplusint.com.au',false,{pathname:'/'});
  wrong.events[signal]();
  assert.equal(outcomes(wrong).length,0);
  const preview=page(stored(true),'preview.workers.dev',false,{pathname});
  preview.events[signal]();
  assert.equal(outcomes(preview).length,0);
 }
});
function clickLink(p,href) {
 const anchor={getAttribute:()=>href};
 p.events.click({target:{closest:selector=>selector==='a[href]'?anchor:null}});
}
test('HPI contact clicks are opt-in and never forward link query or registration details',()=>{
 const p=page(null,'healthplusint.com.au',false,{pathname:'/work-with-us'});
 clickLink(p,'https://wa.me/61411459755?text=private-reference');
 assert.equal(outcomes(p).length,0);
 p.window.HPIConsent.save(true,false);
 for(const href of ['tel:+61411459755','mailto:info@healthplusint.com.au?subject=private','https://wa.me/61411459755?text=private-reference']) clickLink(p,href);
 assert.deepEqual(outcomes(p).map(c=>c[1]),['phone_click','email_click','whatsapp_click']);
 for(const href of ['https://wa.me/123456','mailto:other@example.com','https://not-hpi.example/','tel:+123456']) clickLink(p,href);
 assert.equal(outcomes(p).length,3);
 assert.ok(!JSON.stringify(outcomes(p)).includes('private'));
 p.window.HPIConsent.save(false,false);
 clickLink(p,'tel:+61411459755');
 assert.equal(outcomes(p).length,3);
});
test('AHPRA contact clicks are distinct contact intent, not confirmed enquiries',()=>{
 const p=page(stored(true),'healthplusint.com.au',false,{pathname:'/ahpra-registration-support'});
 clickLink(p,'mailto:info@healthplusint.com.au?subject=Ahpra%20Registration%20Support%20Enquiry');
 assert.equal(outcomes(p).length,1);
 assert.equal(outcomes(p)[0][1],'ahpra_contact_click');
 assert.equal(JSON.stringify(outcomes(p)[0][2]),'{"send_to":"G-EZVR5R6CX8","contact_method":"email"}');
});
test('candidate confirmation signal follows server-confirmed registration and contains no detail',()=>{
 const form=readFileSync('app/WorkerApplicationForm.tsx','utf8');
 const confirmed=form.indexOf('const reference = await readRegistrationResponse(response);');
 const signal=form.indexOf('window.dispatchEvent(new Event("hpi:candidate-application-confirmed"));');
 assert.ok(confirmed>=0 && signal>confirmed);
 assert.ok(signal<form.indexOf('} catch (error) {',confirmed));
 assert.equal(form.match(/hpi:candidate-application-confirmed/g).length,1);
});
