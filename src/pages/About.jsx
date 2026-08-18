import './About.css'

const values = [
  ['Animal Welfare', 'Maintaining responsible livestock care and healthy grazing systems.'],
  ['Sustainability', 'Supporting long-term land productivity and responsible farming practices.'],
  ['Hard Work', 'Applying practical effort and consistency throughout all farm operations.'],
  ['Long-Term Growth', 'Continuously improving the farm for future agricultural opportunities and development.'],
]

function About() {
  return (
    <div className="about-page" id="top">
      <section className="about-hero" aria-labelledby="about-heading">
        <img src="/images/about-1.png" alt="Cattle grazing at Auton's Free-Roam Farm" />
        <div className="about-hero__overlay" />
        <div className="container about-hero__content">
          <p className="eyebrow eyebrow--light">Tasmania, Australia</p>
          <h1 id="about-heading">About Our Farm</h1>
        </div>
      </section>

      <section className="about-intro">
        <div className="container about-intro__grid">
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2>A practical approach to long-term farming.</h2>
          </div>
          <div className="about-intro__copy">
            <p>Auton&apos;s Free-Roam Farm is a growing agricultural operation based in Tasmania, focused primarily on beef cattle farming with ongoing development in crop and pasture systems.</p>
            <p>The farm operates with a practical and hands-on approach to livestock management, pasture improvement, and long-term agricultural sustainability.</p>
            <p>Our vision is to continue building a reliable farming operation that supports livestock production, land improvement, and future agricultural opportunities.</p>
            <p>We believe in responsible farming practices, continuous operational improvement, and creating opportunities within the agricultural sector.</p>
          </div>
        </div>
      </section>

      <section className="about-purpose" aria-label="Our mission and vision">
        <div className="about-purpose__image">
          <img src="/images/about-livestock.png" alt="Beef cattle grazing freely in Tasmanian pasture" />
        </div>
        <div className="about-purpose__content">
          <article>
            <p className="eyebrow">Our Mission</p>
            <p>To develop a sustainable and productive farming operation focused on livestock welfare, agricultural growth, and long-term farm development.</p>
          </article>
          <article>
            <p className="eyebrow">Our Vision</p>
            <p>To build a modern and respected agricultural business that contributes to Tasmania&apos;s farming industry through practical operations and continuous improvement.</p>
          </article>
        </div>
      </section>

      <section className="about-values" aria-labelledby="values-heading">
        <div className="container">
          <div className="about-values__heading">
            <p className="eyebrow">What Guides Us</p>
            <h2 id="values-heading">Core Values</h2>
          </div>
          <div className="about-values__layout">
            <div className="about-values__image">
              <img src="/images/about-pasture.png" alt="Healthy pasture and farmland in Tasmania" />
            </div>
            <div className="about-values__grid">
              {values.map(([title, description]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
