import { posts } from "./blog/posts";
import type { Metadata } from "next";

export const siteUrl = "https://healthplusint.com.au";
export const seoPages: Record<string, { label: string; title: string; description: string }> = {
  "/blog": { label: "Blog & Guides", title: "Nursing & Healthcare Workforce Guides", description: "Practical guides for NSW healthcare employers and workers: aged care staffing, nursing registration, regional careers and rural living." },
  ...Object.fromEntries(posts.map(post => [`/blog/${post.slug}`, { label: post.title, title: post.seoTitle, description: post.description }])),
  "/": {
    "label": "Home",
    "title": "Healthplus International | NSW Healthcare Staffing",
    "description": "Healthplus International recruits and places nurses, aged care and support workers in Sydney and regional NSW. Request staff or register for healthcare work."
  },
  "/employers": {
    "label": "Employers",
    "title": "Healthcare Staffing & Nursing Recruitment NSW",
    "description": "Request nurses, Support Workers or allied health staff for Sydney and regional NSW. Share your roster needs and HPI will respond within one business day."
  },
  "/work-with-us": {
    "label": "Healthcare Workers",
    "title": "Nursing, Aged Care & Support Work NSW",
    "description": "Register for nursing, aged care or community support work in Sydney and regional NSW. Upload your résumé and tell us where and when you can work."
  },
  "/roles": {
    "label": "Roles We Support",
    "title": "Nursing, Aged Care & Support Worker Roles NSW",
    "description": "Explore roles for nurses, aged care workers and support workers in NSW, including community roles for people with disability support worker experience."
  },
  "/about": {
    "label": "About HPI",
    "title": "About Healthplus International | NSW Healthcare Workforce",
    "description": "Meet Healthplus International, a healthcare workforce development business in Helensburgh, NSW. Read how we work and our service charter."
  },
  "/why-hpi": {
    "label": "Why HPI",
    "title": "Healthcare Staffing vs Workforce Development",
    "description": "Comparing staffing agencies and labour hire? Explore HPI's NSW workforce development approach: role readiness, placement and ongoing support."
  },
  "/faq": {
    "label": "FAQ",
    "title": "Healthcare Recruitment & Job FAQs",
    "description": "How to request healthcare workers or register for work in NSW. Find out what to submit, what happens next and how HPI handles role checks."
  },
  "/ahpra-registration-support": {
    "label": "AHPRA Support",
    "title": "Ahpra Registration Support for Overseas Nurses",
    "description": "Fee-for-service Ahpra registration support for overseas nurses, including document organisation, pathway guidance and workplace readiness."
  },
  "/regional-nsw-healthcare-workforce": {
    label: "Regional NSW",
    title: "Regional NSW Healthcare Staffing & Nursing Recruitment",
    description: "Request nursing, aged care or community healthcare workers for regional NSW facilities. Discuss your roster, location, role checks and placement requirements."
  },
  "/aged-care-workforce-nsw": {
    label: "Aged Care Workforce",
    title: "Aged Care Staffing NSW | Nurses & Care Workers",
    description: "Request RNs, ENs, AINs and Aged Care Workers for residential facilities in Sydney and regional NSW. Discuss leave cover, recurring shifts and site induction."
  },
  "/healthcare-staffing-orange-nsw": {
    label: "Orange NSW",
    title: "Healthcare Staffing & Nursing Recruitment Orange NSW",
    description: "Request nurses, aged care workers and community support workers in Orange, NSW. HPI coordinates recruitment, role-specific checks and placement planning."
  },
  "/privacy": {
    "label": "Privacy Policy",
    "title": "Privacy Policy",
    "description": "How Healthplus International collects, uses, stores and protects personal information supplied through healthcare workforce enquiries and registration."
  }
};

// Dates of meaningful page content or search-metadata updates, in Sydney time.
// Change only affected entries when those pages change, never on every build.
export const pageLastModified: Record<string, string> = {
  "/healthcare-staffing-orange-nsw": "2026-12-26",
  "/": "2026-12-26",
  "/employers": "2026-12-26",
  "/work-with-us": "2026-11-27",
  "/roles": "2026-12-22",
  "/about": "2026-12-22",
  "/why-hpi": "2026-11-13",
  "/faq": "2026-12-26",
  "/ahpra-registration-support": "2026-11-27",
  "/regional-nsw-healthcare-workforce": "2026-12-26",
  "/aged-care-workforce-nsw": "2026-12-26",
  "/blog": "2026-11-27",
  "/blog/regional-healthcare-staffing-brief-nsw": "2026-12-20",
  "/blog/regional-healthcare-first-shift-onboarding": "2026-11-27",
  "/blog/aged-care-staffing-checklist-nsw": "2026-12-20",
  "/blog/nursing-registration-australia-overseas-nurses": "2026-12-26",
  "/blog/life-in-rural-australia-healthcare-workers": "2026-11-13",
  "/blog/first-regional-nursing-job-checklist": "2026-11-13",
  "/privacy": "2026-11-12",
};

export function pageMetadata(path: string): Metadata {
  const page = seoPages[path];
  const post = posts.find(post => path === `/blog/${post.slug}`);
  const title = path === "/" || path === "/about" ? page.title : `${page.title} | Healthplus`;
  const socialImage = path === "/aged-care-workforce-nsw"
    ? { url: `${siteUrl}/assets/aged-care-workforce-community.webp`, width: 1440, height: 810, alt: "Healthcare workers forming two hands around a heart made of older adults" }
    : path === "/regional-nsw-healthcare-workforce"
    ? { url: `${siteUrl}/assets/regions/murrumbidgee.webp`, width: 960, height: 480, alt: "Wagga Wagga in the Riverina, regional New South Wales" }
    : { url: `${siteUrl}/assets/hero-hpi-care.webp`, width: 900, height: 600, alt: "Healthcare professional supporting an older woman" };
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      ...(post ? { type: "article" as const, publishedTime: post.published, modifiedTime: post.modified ?? post.published, authors: [`${siteUrl}/about`], section: post.category } : { type: "website" as const }), locale: "en_AU", siteName: "Healthplus International",
      title,
      description: page.description, url: `${siteUrl}${path}`,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image", title,
      description: page.description, images: [socialImage.url],
    },
  };
}
