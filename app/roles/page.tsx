import PageSeo from "../PageSeo";
import { pageMetadata } from "../seo-pages";
import { PageIntro } from "../InnerPage";
import { roles } from "../simplified-content";

export const metadata = pageMetadata("/roles");

export default function RolesPage() {
  return <main className="hpi-inner"><PageSeo path="/roles" />
    <PageIntro title="Nursing, Aged Care and Support Worker Roles in NSW">Explore the roles and checks HPI supports across NSW. This is a role guide, not a list of current vacancies. Register your interest and we’ll contact you if a suitable role comes up.</PageIntro>
    <nav className="inner-actions" aria-label="Position Categories"><a className="inner-link" href="#allied-health">Allied Health</a><a className="inner-link" href="#nurses">Nurses</a><a className="inner-link" href="#doctors">Doctors</a><a className="inner-link" href="#aged-care-workers">Aged Care Workers</a><a className="inner-link" href="#support-workers">Support Workers</a></nav>
    <section className="inner-block" id="nurses">
      <h2>Nursing and Care Placements</h2>
      <p>Healthplus International recruits, employs and places Registered Nurses, Enrolled Nurses and Assistants in Nursing for hospitals, residential aged care and community services across NSW. We coordinate role-specific compliance, rostering and commencement arrangements.</p>
      <ul>
        <li><strong>Placement settings:</strong> Hospital wards, residential aged care, respite, community and regional services.</li>
        <li><strong>Simple registration:</strong> Healthcare Workers register in two steps, providing their résumé, contact details, profession, preferred locations and availability. Compliance documents are requested after the initial review for a suitable role.</li>
        <li><strong>Employer readiness:</strong> We confirm the role brief, present suitable candidates and provide readiness information to support placement decisions.</li>
        <li><strong>Clear responsibilities:</strong> For an HPI-employed placement, HPI employs the worker and the host retains clinical governance, delegation and day-to-day supervision. For direct hire, the hiring organisation employs the worker.</li>
        <li><strong>Ongoing support:</strong> Start-date planning and early-placement follow-up support workers and facilities as the placement settles.</li>
      </ul>
      <a className="inner-link" href="#registered-nurses">Registered Nurses</a> · <a className="inner-link" href="#enrolled-nurses">Enrolled Nurses</a> · <a className="inner-link" href="#assistants-in-nursing">Assistants in Nursing</a>
    </section>
    <section className="inner-block inner-role" id="enrolled-nurses"><h2>Enrolled Nurses</h2><p>HPI considers Enrolled Nurse placements for hospital, residential aged care and community services across Sydney and regional NSW. Tell us the nursing duties, required experience, roster and supervision arrangements so we can assess suitable workers.</p><h3>Checked before placement</h3><p>We review current Ahpra registration and any conditions, qualifications, relevant experience, work rights, identity, references and role-specific screening. The host service retains clinical governance and supervision.</p><h3>Can an Enrolled Nurse cover a Registered Nurse shift?</h3><p>Not as an automatic substitute. The roles have different scopes of practice. An EN works under RN supervision; the facility must determine whether the duties and staffing arrangement are appropriate for the actual role. See the <a className="inner-link" href="https://www.nursingmidwiferyboard.gov.au/Codes-Guidelines-Statements/FAQ/Enrolled-nurse-standards-for-practice">NMBA guidance on EN practice</a> and <a className="inner-link" href="https://www.ahpra.gov.au/Registration/Registers-of-Practitioners.aspx">Ahpra register</a>.</p><div className="inner-actions"><a className="hpi-action" href="/employers?role=enrolled-nurses#request">Request Workers</a><a className="hpi-action hpi-action-outline" href="/work-with-us?profession=enrolled-nurses#apply">Find Healthcare Work</a></div></section>
    <section className="inner-block inner-role" id="doctors"><h2>Doctors</h2><p>HPI considers medical workforce enquiries where an employer provides a defined service, specialty, scope of practice, experience and supervision requirements. Availability and service capacity are assessed individually; this is not a list of current vacancies.</p><h3>What should a facility specify?</h3><p>Provide the specialty, duties, work location, roster and credentialing requirements. Verify relevant registration and any conditions through the <a className="inner-link" href="https://www.ahpra.gov.au/Registration/Registers-of-Practitioners.aspx">Ahpra register</a> and agree the facility’s credentialing and clinical governance responsibilities before commencement.</p><div className="inner-actions"><a className="hpi-action" href="/employers?role=doctors#request">Request Workers</a><a className="hpi-action hpi-action-outline" href="/work-with-us?profession=doctors#apply">Find Healthcare Work</a></div></section>
    {roles.map(role => <section className="inner-block inner-role" key={role.slug} id={role.slug}>
      <h2>{role.slug === "allied-health" ? "Selected Allied Health Placements" : role.name}</h2><p>{role.text}</p>
      {role.slug === "allied-health" ? <ul>
        <li><strong>Disciplines:</strong> Enquiries may include occupational therapy, physiotherapy, psychology, podiatry and dietetics, subject to the role requirements and suitable professional availability.</li>
        <li><strong>Service area:</strong> Sydney and regional NSW.</li>
        <li><strong>Role-specific checks:</strong> {role.checks}</li>
        <li><strong>Clinical responsibilities:</strong> The host service retains clinical governance, local induction and day-to-day professional supervision.</li>
        <li><strong>Response commitment:</strong> We acknowledge workforce requests and make initial contact within one business day to discuss requirements and next steps.</li>
      </ul> : <><h3>Checked before placement</h3><p>{role.checks}</p></>}
      {role.slug === "allied-health" && <p>Growing your allied health team? Tell us the discipline, service setting, work pattern and target start date. Looking for an allied health role? Register with your résumé, preferred locations and availability. <a href="/regional-nsw-healthcare-workforce">Explore our regional NSW workforce approach</a>.</p>}
      <div className="inner-actions"><a className="hpi-action" href={`/employers?role=${role.slug}#request`} aria-label={`Request Workers: ${role.name}`}>Request Workers</a><a className="hpi-action hpi-action-outline" href={`/work-with-us?profession=${role.slug}#apply`} aria-label={`Find Healthcare Work: ${role.name}`}>Find Healthcare Work</a></div>
    </section>)}
    <section className="inner-block" id="choosing-nursing-and-care-roles"><h2>Which role should an employer request: RN, EN or AIN?</h2><p>Start with the duties and the supervision needed, rather than assuming roles are interchangeable. Specify the clinical responsibilities and nursing classification in the request; for personal care or delegated support, describe the care tasks, required experience and supervision arrangements.</p><ul><li><a className="inner-link" href="#registered-nurses">Registered Nurses</a> — registered nursing scope and role-specific clinical requirements.</li><li><a className="inner-link" href="#enrolled-nurses">Enrolled Nurses</a> — nursing duties within individual scope with appropriate RN supervision.</li><li><a className="inner-link" href="#assistants-in-nursing">Assistants in Nursing</a> — defined support duties and delegation arrangements.</li></ul><p>For aged care, see our <a className="inner-link" href="/aged-care-workforce-nsw">aged care workforce guidance</a>. For regional facilities, prepare a <a className="inner-link" href="/blog/regional-healthcare-staffing-brief-nsw">regional staffing brief</a>.</p></section>
    <p className="inner-note">A certificate shows training was completed. It does not by itself prove competence or authority to work, so we look at more than one document.</p>
  </main>;
}
