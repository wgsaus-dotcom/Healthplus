import "./about.css";
import PageSeo from "../PageSeo";
import { pageMetadata, pageLastModified } from "../seo-pages";
import { businessRegistration, leadership } from "../business-profile";
import { PageIntro } from "../InnerPage";
import { responseStandards } from "../simplified-content";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return <main className="hpi-inner"><PageSeo path="/about" />
    <PageIntro title="About HPI" />
    <p className="about-updated">Last updated <time dateTime={pageLastModified["/about"]}>22 December 2026</time></p>
    <section className="inner-block"><h2>Who we are</h2><p>Healthplus International is a healthcare workforce development business in Helensburgh, NSW. We recruit, employ and place healthcare workers.</p></section>
    <section className="inner-block" id="business-details" aria-labelledby="business-details-heading">
      <h2 id="business-details-heading">Our business details</h2>
      <p>Healthplus International is the public brand of {businessRegistration.legalName}, trading under the registered business name {businessRegistration.businessName}.</p>
      <div className="inner-table-wrap"><table><caption>Business identity and contact details</caption><tbody>
        <tr><th scope="row">Legal entity</th><td>{businessRegistration.legalName}</td></tr>
        <tr><th scope="row">ABN</th><td>{businessRegistration.abn}</td></tr>
        <tr><th scope="row">HPI business name registered from</th><td><time dateTime={businessRegistration.registeredFrom}>{businessRegistration.registeredFromLabel}</time></td></tr>
        <tr><th scope="row">Based in</th><td>Helensburgh, NSW 2508, Australia</td></tr>
        <tr><th scope="row">Phone</th><td><a href="tel:+61411459755">+61 411 459 755</a></td></tr>
        <tr><th scope="row">Email</th><td><a href="mailto:info@healthplusint.com.au">info@healthplusint.com.au</a></td></tr>
      </tbody></table></div>
      <p><a className="inner-link" href={businessRegistration.source} target="_blank" rel="noopener noreferrer">Verify our business details on ABN Lookup</a></p>
    </section>
    <section className="inner-block" id="abhay-kumar" aria-labelledby="leadership-heading">
      <h2 id="leadership-heading">Leadership</h2>
      <h3>{leadership.name}</h3>
      <p>{leadership.jobTitle}</p>
      <p>For operational or compliance enquiries, contact HPI on <a href="tel:+61411459755">+61 411 459 755</a> or <a href="mailto:info@healthplusint.com.au">info@healthplusint.com.au</a>.</p>
    </section>
    <section className="inner-block"><h2>We are the bridge</h2><p>Healthplus International was established following consultation with <a href="https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/business-industry-and-regional-outreach" target="_blank" rel="noopener noreferrer" className="inner-link">the Department of Home Affairs’ Business, Industry and Regional Outreach (BIRO) team</a>, placing healthcare workforce development at the centre of our purpose. We bridge the gap between healthcare organisations needing dependable workers and people seeking pathways into sustainable healthcare careers. Our approach brings together workforce planning, professional readiness, role-specific compliance, coordinated commencement and ongoing support.</p><a className="inner-link" href="/why-hpi">Discover why HPI is different</a></section>
    <section className="inner-block" id="how-we-work"><h2>How we work</h2><p>We confirm the role, check each worker’s credentials, plan their start and follow up to support them in the role. We check that workers hold current registration and the evidence their role requires. Staff CPD does not replace registration, induction or supervision.</p></section>
    <section className="inner-block" id="charter"><h2>Service charter</h2><ul>{["Respectful service", "Clear communication", "Fair access", "Compliance-led delivery", "Privacy and consent", "Honest expectations"].map(item=><li key={item}>{item}</li>)}</ul>
      <div className="inner-table-wrap"><table><caption>Response standards</caption><thead><tr><th scope="col">Contact</th><th scope="col">Commitment</th></tr></thead><tbody>{responseStandards.map(([contact, standard])=><tr key={contact}><th scope="row">{contact}</th><td>{standard}</td></tr>)}</tbody></table></div>
    </section>
    <section className="inner-block" aria-labelledby="buy-nsw-heading">
      <div className="buy-nsw-registration">
        <p className="buy-nsw-eyebrow">Supplier registration</p>
        <h2 id="buy-nsw-heading">Buy NSW</h2>
        <p>Healthplus International is registered on the buy.nsw Supplier Hub.</p>
        <a className="buy-nsw-link" href="https://buy.nsw.gov.au/supplier/profile/12466498" target="_blank" rel="noopener noreferrer">View HPI’s supplier profile <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <section className="inner-block" id="public-profiles" aria-labelledby="public-profiles-heading">
      <h2 id="public-profiles-heading">Where can employers verify HPI’s business identity?</h2>
      <p>Healthplus International is the public brand of Westminster Green Solutions Pty Ltd, ABN 13 155 901 723, based in Helensburgh, NSW. Our workforce enquiries cover Sydney and regional NSW. These public records and profiles help you identify the business before discussing a workforce arrangement.</p>
      <ul>
        <li><a className="inner-link" href={businessRegistration.source} target="_blank" rel="noopener noreferrer">ABN Lookup</a> — Australian business registration details.</li>
        <li><a className="inner-link" href="https://buy.nsw.gov.au/supplier/profile/12466498" target="_blank" rel="noopener noreferrer">Buy NSW supplier profile</a> — our listing on the NSW Government procurement platform.</li>
        <li><a className="inner-link" href="https://au.linkedin.com/company/health-plus-international-australia" target="_blank" rel="noopener noreferrer">LinkedIn company profile</a> — company information and workforce updates.</li>
        <li><a className="inner-link" href="https://www.crunchbase.com/organization/healthplus-international" target="_blank" rel="noopener noreferrer">Crunchbase company profile</a> — an external business directory record.</li>
      </ul>
      <p>A listing does not imply government endorsement, an approved contract or guaranteed workforce availability. For current service scope and responsibilities, see our <a className="inner-link" href="/employers">employer information</a> and <a className="inner-link" href="#charter">Service Charter</a>.</p>
    </section>
    <section className="inner-block" id="partners"><h2>Partners</h2><p>We work with the Multicultural Communities Support Centre (MCCSC) to support candidates into healthcare work. The pathway has three steps: HPI, MCCSC, host facility. No visa category or overseas origin is assumed; each person&apos;s work rights and qualifications are verified individually.</p><a className="inner-partner-logo" href="https://mccsc.org.au" aria-label="Multicultural Communities Support Centre Website"><img src="/assets/mccsc-logo-small.webp" alt="Multicultural Communities Support Centre" width="160" height="160" loading="lazy" /></a></section>
  </main>;
}
