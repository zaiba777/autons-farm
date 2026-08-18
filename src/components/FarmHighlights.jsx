const highlights = [
  ['Free-Roam Livestock', 'Cattle raised in open grazing environments focused on animal welfare and natural movement.'],
  ['Sustainable Operations', 'Ongoing improvements in pasture, land management, and farming efficiency.'],
  ['Crop Development', 'Expanding into crop and pasture production to support long-term agricultural growth.'],
  ['Future Opportunities', 'Exploring partnerships and agricultural development opportunities within the farming sector.'],
]

function FarmHighlights() {
  return (
    <section className="section highlights" aria-labelledby="highlights-heading">
      <div className="container"><p className="eyebrow">What We&apos;re Building</p><h2 id="highlights-heading">Built for Long-Term Growth</h2>
        <div className="highlights__grid">{highlights.map(([title, copy]) => <article className="highlight" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>
  )
}
export default FarmHighlights
