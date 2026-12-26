import { posts } from "./posts";
import { siteUrl } from "../seo-pages";
import "./blog.css";
export default function Article({ slug }: { slug: string }) {
 const post = posts.find(p => p.slug === slug)!;
 const url = `${siteUrl}/blog/${slug}`;
 const relatedSlugs: Record<string, string[]> = {
   "regional-healthcare-staffing-brief-nsw": ["regional-healthcare-first-shift-onboarding", "aged-care-staffing-checklist-nsw"],
   "regional-healthcare-first-shift-onboarding": ["regional-healthcare-staffing-brief-nsw", "aged-care-staffing-checklist-nsw"],
   "aged-care-staffing-checklist-nsw": ["regional-healthcare-staffing-brief-nsw", "regional-healthcare-first-shift-onboarding"],
   "nursing-registration-australia-overseas-nurses": ["first-regional-nursing-job-checklist", "life-in-rural-australia-healthcare-workers"],
   "life-in-rural-australia-healthcare-workers": ["first-regional-nursing-job-checklist", "nursing-registration-australia-overseas-nurses"],
   "first-regional-nursing-job-checklist": ["life-in-rural-australia-healthcare-workers", "nursing-registration-australia-overseas-nurses"],
 };
 const relatedPosts = posts.filter(p => (relatedSlugs[slug] ?? []).includes(p.slug));
 const schema = { "@context": "https://schema.org", "@graph": [
 { "@type": "BlogPosting", "@id": `${url}#article`, headline: post.title, description: post.description, datePublished: post.published, dateModified: post.modified ?? post.published, author: { "@id": `${siteUrl}/#organization` }, publisher: { "@id": `${siteUrl}/#organization` }, mainEntityOfPage: { "@id": `${url}#webpage` }, inLanguage: "en-AU", url, articleSection: post.category, citation: post.sources.map(([, href]) => href), isPartOf: { "@id": `${siteUrl}/blog#webpage` } },
 { "@type": "WebPage", "@id": `${url}#webpage`, url, name: post.title, description: post.description, inLanguage: "en-AU", isPartOf: { "@id": `${siteUrl}/#website` }, mainEntity: { "@id": `${url}#article` }, relatedLink: relatedPosts.map(p => `${siteUrl}/blog/${p.slug}`), breadcrumb: { "@id": `${url}#breadcrumb` } },
 { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Blog & Guides", item: `${siteUrl}/blog` }, { "@type": "ListItem", position: 3, name: post.title, item: url }] }
 ] };
 return <main className="hpi-blog"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
 <nav className="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog &amp; Guides</a></nav>
 <article className="blog-article"><header><p className="blog-kicker">{post.category}</p><h1>{post.title}</h1><p className="blog-meta">By Healthplus International · Published {post.publishedLabel}{post.modifiedLabel && <> · Updated {post.modifiedLabel}</>}</p><p className="blog-lead">{post.intro}</p></header>
 {slug === "aged-care-staffing-checklist-nsw" && <section><h2>What should a facility include in a staffing request?</h2><p>Give the suburb, role, shift times, dates and duties. For example, a home in Orange might need one Registered Nurse for four Saturday nights, with handover at 9.30 pm and experience leading a dementia care team. Specify whether the same nurse is preferred. Keep resident details out of the request.</p><p>Review <a href="/aged-care-workforce-nsw">aged care staffing options in NSW</a> or <a href="/employers#request">send your roster requirements to HPI</a>.</p></section>}
 {slug === "regional-healthcare-staffing-brief-nsw" && <p>Planning cover in the Central West? See <a href="/healthcare-staffing-orange-nsw">healthcare staffing in Orange</a> and check <a href="/blog/regional-healthcare-first-shift-onboarding">what to arrange before the first shift</a>.</p>}
 {slug === "nursing-registration-australia-overseas-nurses" && <p>This guide is for nurses who qualified overseas and are exploring Australian registration. It is general information, not a promise of registration or work. If you need personalised administrative support, explore <a href="/ahpra-registration-support">HPI’s fee-for-service Ahpra registration support</a>. If you already hold the appropriate Australian registration and are looking for NSW work, <a href="/work-with-us#apply">register your interest with your résumé</a>.</p>}
 <nav className="blog-contents" aria-label="In this guide"><strong>In this guide</strong><ol>{post.sections.map(([heading],i)=><li key={heading}><a href={`#section-${i+1}`}>{heading}</a></li>)}</ol></nav>
 {post.sections.map(([heading,body],i)=><section id={`section-${i+1}`} key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
 <section className="blog-sources"><h2>Official sources and further reading</h2><p>Sources checked {post.sourcesChecked}. Requirements and local arrangements can change; use current official guidance for your circumstances.</p><ul>{post.sources.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></section>
 <aside className="blog-cta"><h2>Your next step</h2><a className="hpi-action" href={post.href}>{post.cta}</a></aside>
 </article><section className="blog-related"><h2>Related guides</h2><div className="blog-grid">{relatedPosts.map(p=><a className="blog-card" href={`/blog/${p.slug}`} key={p.slug}><span className="blog-kicker">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p><span>Read guide →</span></a>)}</div><p><a className="inner-link" href="/blog">Explore all healthcare workforce guides</a></p></section></main>;
}
