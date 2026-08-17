function FarmStory() {
  return (
    <section className="farm-story" aria-labelledby="story-heading">
      <div className="farm-story__image image-placeholder"><img src="/images/farm-landscape.png" alt="The landscape at Auton's Free-Roam Farm" onError={(event) => { event.currentTarget.hidden = true }} /></div>
      <div className="farm-story__content"><p className="eyebrow eyebrow--light">Our Approach</p><h2 id="story-heading">Farming With the Future in Mind</h2><p>Responsible farming, healthy pastures and thoughtful long-term agricultural development.</p></div>
    </section>
  )
}
export default FarmStory
