import './Operations.css'

const livestockItems = [
  'Livestock monitoring',
  'Feeding management',
  'Grazing rotation',
  'Water access management',
  'Seasonal paddock planning',
  'Animal handling and care',
]

const expansionItems = [
  'Pasture improvement',
  'Crop farming opportunities',
  'Land productivity enhancement',
  'Sustainable agricultural expansion',
]

const infrastructureItems = [
  'Fencing systems',
  'Water systems',
  'Machinery support',
  'Paddock access',
  'Operational upgrades',
]

const seasonalItems = [
  'Pasture preparation',
  'Livestock movement',
  'Feed planning',
  'Fencing maintenance',
  'Water monitoring',
  'Land management activities',
]

function DetailList({ items }) {
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function Operations() {
  return (
    <div className="operations-page" id="top">
      <section className="operations-hero" aria-labelledby="operations-heading">
        <img src="/images/one.png" alt="Auton's farm landscape in Tasmania" />
        <div className="operations-hero__overlay" />
        <div className="container operations-hero__content">
          <p className="eyebrow eyebrow--light">Tasmania, Australia</p>
          <h1 id="operations-heading">Farm Operations</h1>
        </div>
      </section>

      <section className="operations-feature" aria-labelledby="cattle-heading">
        <div className="container operations-feature__grid">
          <div className="operations-feature__image">
            <img src="/images/three.png" alt="Beef cattle at Auton's Free-Roam Farm" />
          </div>
          <div className="operations-feature__content">
            <p className="eyebrow">Livestock Management</p>
            <h2 id="cattle-heading">Beef Cattle Operations</h2>
            <p>Our livestock operations focus on free-roam beef cattle management, daily monitoring, grazing rotation, feeding programs, and maintaining animal health throughout the year.</p>
            <p className="operations-list-label">Operations include:</p>
            <DetailList items={livestockItems} />
          </div>
        </div>
      </section>

      <section className="operations-development" aria-label="Grazing and agricultural development">
        <div className="container operations-development__grid">
          <div className="operations-development__content">
            <article>
              <p className="eyebrow">Land Management</p>
              <h2>Grazing &amp; Pasture Development</h2>
              <p>Pasture management plays an important role in maintaining livestock productivity and land sustainability.</p>
              <p>The farm continues to improve grazing systems, paddock usage, and land management practices to support long-term agricultural growth.</p>
            </article>
            <article>
              <p className="eyebrow">Future Development</p>
              <h2>Crop &amp; Agricultural Expansion</h2>
              <p>Alongside livestock operations, the farm is also working toward future crop and pasture production opportunities to support long-term agricultural development.</p>
              <p className="operations-list-label">Future development plans include:</p>
              <DetailList items={expansionItems} />
            </article>
          </div>
          <div className="operations-development__image">
            <img src="/images/two.png" alt="Open farmland and grazing country in Tasmania" />
          </div>
        </div>
      </section>

      <section className="operations-practical" aria-label="Farm infrastructure and seasonal activities">
        <div className="container operations-practical__grid">
          <article>
            <p className="eyebrow">Supporting the Farm</p>
            <h2>Farm Infrastructure</h2>
            <p className="operations-list-label">Ongoing infrastructure improvements include:</p>
            <DetailList items={infrastructureItems} />
          </article>
          <article>
            <p className="eyebrow">Throughout the Year</p>
            <h2>Seasonal Farm Activities</h2>
            <p className="operations-list-label">Seasonal operations may include:</p>
            <DetailList items={seasonalItems} />
          </article>
        </div>
      </section>
    </div>
  )
}

export default Operations
