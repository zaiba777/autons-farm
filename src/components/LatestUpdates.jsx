const updates = [
  ['01', 'Autumn Grazing Preparation', 'Preparing paddocks and grazing areas for seasonal livestock rotation.', '/images/update-grazing.png'],
  ['02', 'Infrastructure Improvements', 'Ongoing work on fencing, water access, and operational efficiency.', '/images/update-infrastructure.png'],
  ['03', 'Farm Expansion Planning', 'Developing future crop and livestock opportunities within the property.', '/images/update-expansion.png'],
]

function LatestUpdates() {
  return (
    <section className="section updates" aria-labelledby="updates-heading"><div className="container"><div className="section-heading"><div><p className="eyebrow">Field Notes</p><h2 id="updates-heading">Latest From the Farm</h2></div></div>
      <div className="updates__grid">{updates.map(([number, title, copy, image]) => <article className="update" key={number}><div className="update__image image-placeholder"><img src={image} alt="" onError={(event) => { event.currentTarget.hidden = true }} /></div><div className="update__body"><span>{number}</span><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </div></section>
  )
}
export default LatestUpdates
