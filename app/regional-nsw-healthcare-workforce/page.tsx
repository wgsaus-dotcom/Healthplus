import PageSeo from "../PageSeo";
import { pageMetadata } from "../seo-pages";
import { regions } from "../simplified-content";
import "./regional.css";

export const metadata = pageMetadata("/regional-nsw-healthcare-workforce");

function RegionalActions() {
  return <div className="regional-actions"><a className="hpi-action" href="/employers#request">Request Workers</a><a className="hpi-action hpi-action-outline" href="/work-with-us#apply">Register for Regional Work</a></div>;
}

export default function RegionalWorkforcePage() {
  return <main className="regional-page">
    <PageSeo path="/regional-nsw-healthcare-workforce" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "ImageObject",
      "@id": "https://healthplusint.com.au/assets/regions/murrumbidgee.webp#image",
      contentUrl: "https://healthplusint.com.au/assets/regions/murrumbidgee.webp",
      name: "Wagga Wagga, NSW", description: "Panoramic view across Wagga Wagga in regional New South Wales",
      creator: { "@type": "Person", name: "Bidgee" },
      creditText: "Photo: Bidgee. Cropped and resized.",
      copyrightNotice: "© Bidgee. Licensed under CC BY 3.0.",
      license: "https://creativecommons.org/licenses/by/3.0/",
      acquireLicensePage: "https://commons.wikimedia.org/wiki/File:Wagga_Wagga_WNW_panorama.jpg",
      width: 960, height: 480, encodingFormat: "image/webp"
    }) }} />
    <header className="regional-hero">
      <div><p className="regional-eyebrow">PEOPLE · CARE · COMPLIANCE</p>
        <h1>Delivering Dedicated Healthcare Professionals to Regional NSW</h1>
        <p>Supporting regional communities through healthcare workforce development, role-specific readiness and planned placements across nursing, allied health and aged care. We recruit, employ and place Healthcare Workers where their skills match the needs of the service.</p>
        <RegionalActions />
        <p><a className="regional-text-link" href="#regional-gap">How we help employers</a> · <a className="regional-text-link" href="#regional-journey">What to expect as a Healthcare Worker</a></p>
      </div>
      <figure><img src="/assets/regions/murrumbidgee.webp" alt="Panoramic view across Wagga Wagga in the Riverina, regional NSW" width="960" height="480" fetchPriority="high" /><figcaption>Wagga Wagga, Riverina · Photo: <a href="https://commons.wikimedia.org/wiki/File:Wagga_Wagga_WNW_panorama.jpg" target="_blank" rel="noopener noreferrer">Bidgee</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a> · Cropped and resized</figcaption></figure>
    </header>
    <section className="regional-section" aria-labelledby="regional-gap"><p className="regional-eyebrow">FOR REGIONAL EMPLOYERS</p><h2 id="regional-gap">Where can regional NSW hospitals find nurses?</h2><p>Hospital workforce teams can send HPI a <a className="regional-text-link" href="/blog/regional-healthcare-staffing-brief-nsw">regional staffing brief</a> through their approved procurement process. Include the ward, shift pattern, clinical competencies, supervision arrangements and earliest induction date. HPI checks availability, credentials and site requirements before confirming a placement.</p>
      <h3>Can HPI help in Dubbo, Bathurst or Wagga Wagga?</h3><p>Yes. HPI considers requests in all three cities. For Dubbo or Bathurst, specify the Western NSW facility and whether the role involves travel to another town. For Wagga Wagga, distinguish hospital shifts from community visits across the Riverina and include the expected travel time.</p>
      <p>For a block of shifts, list the first handover time, last shift finish and accommodation dates. A Sunday night arrival for a Monday morning start may require an extra night. Agree travel costs and responsibilities before booking.</p><p><a className="regional-text-link" href="/employers#request">Request a regional staffing assessment</a></p><a className="regional-text-link" href="/why-hpi">How our workforce development approach works</a></section>
    <section className="regional-section" aria-labelledby="regional-planning">
      <h2 id="regional-planning">Practical questions before a regional placement</h2>
      <h3>Who arranges accommodation and travel?</h3>
      <p>Tell us whether your facility can provide accommodation and how the worker will reach the workplace. Before confirming a placement, we agree who makes bookings, who pays, any reimbursement terms and transport between accommodation and shifts. Travel and accommodation arrangements are specific to each engagement; do not assume they are included in the staffing rate.</p>
      <h3>Is there a minimum engagement?</h3>
      <p>Send the proposed shift length, weekly hours, roster pattern and total duration with your request. Any minimum hours or engagement period are confirmed in the written proposal, along with rates and cancellation terms. We assess whether the proposed roster is practical for the location and available workers before confirming an arrangement.</p>
      <h3>What supervision must the facility provide?</h3>
      <p>The host service retains day-to-day clinical direction and supervision. Identify the supervisor, escalation contact, induction arrangements and support available on each shift, including after hours. We use the role brief to assess the worker’s experience, registration where required and scope before commencement.</p>
      <h3>How soon can a worker start?</h3>
      <p>We acknowledge your request and make initial contact within one business day. A start date depends on suitable worker availability, completed role-specific checks, agreed terms, travel and accommodation, and the facility’s induction arrangements. We confirm the commencement plan with you before the worker starts.</p>
      <p><a className="regional-text-link" href="/employers#request">Send your regional workforce brief</a></p>
    </section>
    <section className="regional-section" aria-labelledby="regional-guides"><h2 id="regional-guides">Employer guides for regional healthcare staffing</h2><ul><li><a className="regional-text-link" href="/blog/regional-healthcare-staffing-brief-nsw">Prepare a regional staffing brief</a></li><li><a className="regional-text-link" href="/blog/regional-healthcare-first-shift-onboarding">Plan a safe first shift</a></li></ul></section>
    <section className="regional-section regional-pathway" aria-labelledby="regional-pathway"><p className="regional-eyebrow">PEOPLE + COMMUNITY</p><h2 id="regional-pathway">The Regional Healthcare Employment Pathway</h2><p>Through collaboration with the <a href="https://mccsc.org.au" target="_blank" rel="noopener noreferrer">Multicultural Communities Support Centre (MCCSC)</a>, the Regional Healthcare Employment Pathway aims to connect migrant and refugee healthcare professionals with suitable opportunities across regional New South Wales.</p><p>The pathway focuses on professional readiness, employment opportunities and community connection. Each candidate’s qualifications, registration where required, work rights and suitability are assessed against the specific role.</p>
      <div className="regional-grid"><article><h3>Developing a Regional Talent Pool</h3><p>Connecting with professionals interested in building careers in regional communities, with readiness and eligibility considered individually.</p></article><article><h3>Supported Integration</h3><p>Coordinating workplace preparation, onboarding and practical settlement considerations with candidates, employers and community partners.</p></article><article><h3>Stronger Communities</h3><p>Supporting workforce continuity while helping Healthcare Workers establish professional and community connections.</p></article></div>
    </section>
    <section className="regional-section" aria-labelledby="regional-partner"><h2 id="regional-partner">Why Regional Facilities Partner with Us</h2><div className="regional-grid"><article><h3>A Clear Response</h3><p>Tell us the role and location. We acknowledge your request and make initial contact within one business day to discuss requirements and next steps.</p></article><article><h3>Role-Specific Compliance</h3><p>Checks include Ahpra registration where required, qualifications, work rights and relevant screening. Required checks are completed before commencement; the host service retains clinical governance and day-to-day supervision.</p></article><article><h3>Placements Planned for Your Service</h3><p>We support Registered Nurses, Enrolled Nurses, Assistants in Nursing, Aged Care Workers and Allied Health Professionals, matched to your service scope and role requirements.</p></article></div><p><a className="regional-text-link" href="/roles">Explore healthcare roles and checks</a> · <a className="regional-text-link" href="/about#charter">Read our Service Charter</a></p></section>
    <section className="regional-section regional-locations" aria-labelledby="regional-locations"><h2 id="regional-locations">Explore Regional NSW</h2><p>Planning reflects the workplace, roster, travel, accommodation and supervision arrangements for each engagement. These locations describe our regional focus; current opportunities are discussed individually.</p><div className="regional-grid">{regions.map(region=><article key={region.slug}><h3>{region.name}</h3><p>{region.places}.</p><p>{region.detail}</p><a className="regional-text-link" href={`/work-with-us?region=${region.slug}#apply`}>Register interest in {region.name}</a></article>)}</div></section>
    <section className="regional-section" aria-labelledby="regional-journey"><p className="regional-eyebrow">FOR HEALTHCARE WORKERS</p><h2 id="regional-journey">Start Your Journey in Regional NSW</h2><p>Looking for nursing jobs in regional NSW, aged care opportunities or an allied health placement? Tell us about your experience and preferred location. We discuss suitable opportunities as they become available and help you prepare for the next step.</p><ol className="regional-steps"><li><h3>Register Simply</h3><p>Upload your résumé, select your preferred region and tell us your availability in two short steps.</p></li><li><h3>Discuss a Suitable Role</h3><p>We review your details first, then explain the registration and compliance documents needed for relevant opportunities. Please keep sensitive identity, banking and health documents out of your initial enquiry.</p></li><li><h3>Prepare and Settle In</h3><p>We plan commencement with the facility and follow up early in the placement. Travel, accommodation and any role-specific assistance are discussed before you commit.</p></li></ol><p>Planning a move? Read our <a className="regional-text-link" href="/blog/life-in-rural-australia-healthcare-workers">regional living guide</a> and <a className="regional-text-link" href="/blog/first-regional-nursing-job-checklist">questions to ask before accepting a regional role</a>.</p><p><a className="regional-text-link" href="/work-with-us">Explore working with Healthplus</a> · <a className="regional-text-link" href="/ahpra-registration-support">Ahpra registration support for overseas nurses</a></p></section>
    <section className="regional-section regional-contact" aria-labelledby="regional-contact"><h2 id="regional-contact">Ready to Move Forward?</h2><p>Whether you need Healthcare Workers for your regional facility or are exploring your next role, our team is ready to discuss the next steps.</p><RegionalActions /><p><a href="tel:+61411459755">+61 411 459 755</a> · <a href="mailto:info@healthplusint.com.au">info@healthplusint.com.au</a></p><p>Monday–Friday, 8:30 am–5:00 pm Sydney time, excluding NSW public holidays. Regional after-hours arrangements are agreed for individual engagements.</p></section>
    <section className="regional-section"><h2>Healthcare staffing in Orange</h2><p>Planning nursing, aged care or community support staffing in Orange, NSW? <a href="/healthcare-staffing-orange-nsw">Explore our Orange workforce support and prepare your local staffing brief</a>.</p></section>
  </main>;
}
