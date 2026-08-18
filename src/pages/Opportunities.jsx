import './Opportunities.css'

const opportunities = [
  ['Farm Hand Opportunities', 'General livestock, fencing, maintenance, and farm support work.'],
  ['Livestock Support Roles', 'Assisting with cattle handling, feeding, monitoring, and paddock operations.'],
  ['Seasonal Work', 'Seasonal agricultural and farm-based opportunities depending on operational requirements.'],
  ['Work Experience Opportunities', 'Hands-on agricultural experience opportunities for motivated individuals interested in farming operations.'],
]

function Opportunities() {
  return (
    <div className="opportunities-page" id="top">
      <section className="opportunities-hero" aria-labelledby="opportunities-heading">
        <img src="/images/opportunities-hero.webp" alt="Farm worker checking cattle in Tasmanian pasture" />
        <div className="opportunities-hero__overlay" />
        <div className="container opportunities-hero__content">
          <p className="eyebrow eyebrow--light">Work With Us</p>
          <h1 id="opportunities-heading">Job Opportunities</h1>
          <p>We are interested in connecting with hardworking and motivated individuals who are passionate about agriculture, livestock, and farm operations.</p>
        </div>
      </section>

      <section className="job-opportunities" aria-labelledby="available-heading">
        <div className="container">
          <div className="job-opportunities__heading">
            <div>
              <p className="eyebrow">Careers on the Farm</p>
              <h2 id="available-heading">Available Opportunities</h2>
            </div>
            <div className="job-opportunities__image">
              <img src="/images/opportunities-work.webp" alt="Practical fencing work on a cattle property" loading="lazy" />
            </div>
          </div>
          <div className="job-opportunities__grid">
            {opportunities.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <aside className="opportunities-note" aria-labelledby="additional-heading">
            <h3 id="additional-heading">Additional Information</h3>
            <p>Opportunities may vary depending on seasonal operations and farm requirements.</p>
          </aside>
        </div>
      </section>

      <section className="partnership-opportunities" aria-labelledby="partnership-heading">
        <div className="partnership-opportunities__image">
          <img src="/images/opportunities-partnership.webp" alt="Agricultural partners discussing farmland" loading="lazy" />
        </div>
        <div className="partnership-opportunities__content">
          <p className="eyebrow eyebrow--light">Working Together</p>
          <h2 id="partnership-heading">Partnership Opportunities</h2>
          <p>Auton&apos;s Free-Roam Farm is open to discussing selected agricultural partnership opportunities related to livestock growth and farm development.</p>
          <p>These opportunities are approached on an individual basis and may involve livestock raising arrangements, operational collaboration, or long-term agricultural development discussions.</p>
          <p>We value transparency, practical planning, and mutually beneficial agricultural partnerships.</p>
        </div>
      </section>
    </div>
  )
}

export default Opportunities
