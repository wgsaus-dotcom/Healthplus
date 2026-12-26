import PageSeo from "../PageSeo";
import { pageMetadata } from "../seo-pages";
import "./faq.css";

export const metadata = pageMetadata("/faq");

const faqGroups = [
  {
    title: "About HPI",
    id: "about",
    items: [
      ["What is Healthplus International?", "Healthplus International is an Australian healthcare workforce development organisation based in Helensburgh, NSW. We support employers and Healthcare Workers through recruitment, role-specific readiness checks, placement coordination, professional development pathways and ongoing workforce support."],
      ["Which healthcare professions does HPI support?", "Depending on the employer and role requirements, we work with Registered Nurses, Enrolled Nurses, Assistants in Nursing, Aged Care Workers, community Support Workers, selected Allied Health Professionals and other defined healthcare roles. Every engagement is subject to applicable registration, qualifications and screening."],
      ["Which areas does HPI service?", "We support healthcare services across Sydney and regional NSW, including the Central Coast, Hunter and Riverina, with regional and remote engagements assessed individually. Listing a location does not mean that a vacancy or workforce supply is currently available."],
      ["Does HPI offer training and professional development?", "HPI can coordinate professional readiness, workplace orientation, learning resources and professional-development pathways relevant to a role. Some learning or examination preparation may be delivered by suitably qualified external partners. These services do not replace accredited qualifications, professional registration, employer induction or clinical supervision."],
    ],
  },
  {
    title: "Employers and Facilities",
    id: "employers",
    items: [
      ["How do I request Healthcare Workers?", "Use Request Workers to give us your organisation and contact details, service location, roles, number of workers and when you need them. You can add roster and screening details if you have them."],
      ["What happens after I request workers?", "When we receive your request, the form shows a reference. We’ll acknowledge your request and contact you within one business day to discuss availability, checks and next steps. This does not confirm a placement or start date."],
      ["How does HPI verify Healthcare Workers?", "Checks are tailored to the role and may include relevant Ahpra registration, qualifications, work rights, identity, screening, references and required training or clearances. Requirements are confirmed against the role and service setting."],
      ["Who is responsible for clinical supervision?", "The host healthcare service is responsible for day-to-day clinical direction, supervision and its own site-specific clinical governance. HPI coordinates its agreed employment, workforce and compliance responsibilities."],
      ["Can HPI help with regional workforce requirements?", "Yes. HPI works with employers to understand regional and remote workforce requirements, including role scope, availability, compliance and practical commencement arrangements. We assess each request before confirming an approach."],
      ["What should a residential aged care facility include in a staffing request?", "Include the facility and region, required RN, EN, AIN or care worker mix, shift dates, duties, relevant experience, the host supervisor, induction and expected duration. For recurring shifts, send the complete roster and continuity preference. Availability and role-specific readiness are assessed before confirming placement."],
      ["Can HPI assess community and in-home support worker staffing?", "Yes, for defined community and in-home workforce roles within HPI’s service scope. Include duties, visit locations, travel, experience, roster and supervision requirements. HPI does not deliver NDIS services. Each request is assessed before an engagement is agreed."],
      ["Where can government buyers find HPI?", "Our business profile is available on the NSW Government Buy NSW supplier platform. View HPI on Buy NSW to open our listing directly."],
    ],
  },
  {
    title: "Healthcare Workers and Applications",
    id: "workers",
    items: [
      ["How do I register for work?", "Choose Register your interest. Upload your résumé, enter your contact details, profession and preferred NSW region, then tell us your availability."],
      ["Which documents are needed when I first register?", "Upload your résumé as a PDF, DOC or DOCX up to 5 MB. You don’t need to upload compliance documents at this stage. Please don’t include identity documents, banking details, police checks or health records in your initial registration."],
      ["What happens after I register?", "If we receive your registration, the confirmation screen shows a reference. Keep it for follow-up. We review your résumé and contact you if a suitable role comes up. If you don’t see a reference and are unsure whether your registration went through, contact HPI before submitting again."],
      ["Can I choose where I want to work?", "Yes. Tell us your preferred NSW location and availability. We discuss relevant opportunities when available, but selecting a region does not mean a vacancy exists."],
      ["Does registering with HPI guarantee employment?", "No. Registration lets us know you’re interested in work. Our roles guide explains the types of work we support; it does not list current vacancies. Any placement depends on a suitable opening, employer requirements and the checks for that role."],
      ["Does HPI deliver NDIS services?", "HPI does not currently provide NDIS supports as an NDIS service provider. Community and in-home support workforce opportunities are assessed within the scope of an individual engagement."],
    ],
  },
  {
    title: "AHPRA Registration Support",
    id: "ahpra",
    items: [
      ["Can HPI assist internationally qualified nurses with Ahpra registration?", "HPI offers administrative coordination and professional readiness support, including pathway orientation, documentation checklists, milestone tracking and links to current official guidance. Ahpra and the Nursing and Midwifery Board of Australia (NMBA) alone determine registration requirements and outcomes."],
      ["Can HPI assist me with my Ahpra Self-check and registration process?", "Yes. HPI offers a fee-for-service registration support service, including guided Self-check preparation, qualification-information review, document coordination, milestone tracking and authorised communication support where permitted. You must personally complete and submit your Ahpra Self-check; Ahpra does not allow a third party or agent to complete it on your behalf. HPI cannot guarantee a registration outcome."],
      ["Does HPI help with English tests, NCLEX-RN or OSCE preparation?", "Where relevant to the candidate's pathway, we can help identify official requirements, organise study planning and connect candidates with suitable external preparation providers. We do not guarantee examination results or imply that all applicants need the same assessments."],
      ["Can HPI assist with Australian healthcare workplace readiness?", "Yes. Support can include workplace communication, professional expectations, interview preparation, regional orientation and professional-development planning. This is not a substitute for clinical training, registration or employer competency assessment."],
      ["Does registration support guarantee a job, visa or Ahpra approval?", "No. Registration support is separate from recruitment and employment decisions. HPI does not guarantee a job, sponsorship, visa, registration or assessment result, and does not provide regulated migration advice."],
    ],
  },
  {
    title: "Contact, Privacy and Support",
    id: "general",
    items: [
      ["How does HPI handle my personal information?", "We collect and use information for defined service and workforce purposes and seek appropriate authorisation before sharing relevant information. Please read our Privacy Policy for details and avoid submitting sensitive documents in an initial enquiry."],
      ["What are HPI's operating hours?", "Our standard hours are Monday to Friday, 8:30 am to 5:00 pm Sydney time, excluding NSW public holidays. After-hours arrangements, where applicable, are agreed for individual engagements. Our contact channels are not emergency or clinical services."],
      ["How can I contact HPI?", "Email info@healthplusint.com.au or use the contact details on this website. If you cannot find what you are looking for, please contact us directly and our team will direct your enquiry."],
    ],
  },
] as const;

export default function FaqPage() {
  const allQuestions = faqGroups.flatMap(group => group.items);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allQuestions.map(([question, answer]) => ({
      "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return (
    <main className="hpi-inner hpi-faq-page">
      <PageSeo path="/faq" />
      <header className="hpi-faq-hero">
        <p className="hpi-faq-eyebrow">HELP &amp; INFORMATION</p>
        <h1>Healthcare Workforce FAQs</h1>
        <p>Clear answers for employers, Healthcare Workers and internationally qualified nurses exploring registration support.</p>
      </header>

      <div className="hpi-faq-content">
        <nav className="hpi-faq-categories" aria-label="FAQ categories">
          {faqGroups.map(group => <a key={group.id} href={`#faq-${group.id}`}>{group.title}</a>)}
        </nav>
        {faqGroups.map(group => (
          <section className="hpi-faq-group" key={group.id} id={`faq-${group.id}`} aria-labelledby={`faq-heading-${group.id}`}>
            <div className="hpi-faq-group-heading">
              <h2 id={`faq-heading-${group.id}`}>{group.title}</h2>
              {group.id === "ahpra" && <a href="/ahpra-registration-support">Explore AHPRA Support</a>}
              {group.id === "employers" && <a href="/employers#request">Request Workers</a>}
              {group.id === "workers" && <a href="/work-with-us#apply">Register your interest</a>}
              {group.id === "general" && <a href="/privacy">Read our Privacy Policy</a>}
            </div>
            <div className="hpi-faq-items">
              {group.items.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{question === "Where can government buyers find HPI?" ? <>Our business profile is available on the NSW Government Buy NSW supplier platform. <a className="inner-link" href="https://buy.nsw.gov.au/supplier/profile/12466498" target="_blank" rel="noopener noreferrer">View HPI on Buy NSW</a> to open our listing directly.</> : question === "Can HPI assist me with my Ahpra Self-check and registration process?" ? <>Yes. HPI offers a <strong>fee-for-service registration support</strong> service, including guided Self-check preparation, qualification-information review, document coordination, milestone tracking and authorised communication support where permitted. You must personally complete and submit your Ahpra Self-check; Ahpra does not allow a third party or agent to complete it on your behalf. HPI cannot guarantee a registration outcome.</> : answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <section className="hpi-faq-contact" aria-labelledby="faq-contact-heading">
          <h2 id="faq-contact-heading">Still have a question?</h2>
          <p>If you can&apos;t find what you&apos;re looking for, please don&apos;t hesitate to contact us directly.</p>
          <a href="mailto:info@healthplusint.com.au?subject=HPI%20Website%20Enquiry">Email the HPI team</a>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
