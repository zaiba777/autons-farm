import './Gallery.css'

const galleryImages = [
  { src: '/images/one.png', alt: 'Tasmanian farmland beneath a mountain landscape', shape: 'wide' },
  { src: '/images/three.png', alt: 'Beef cattle on the farm', shape: 'portrait' },
  { src: '/images/eight.png', alt: 'Cattle gathered in open pasture', shape: 'wide' },
  { src: '/images/four.png', alt: 'Cattle standing together in the paddock', shape: 'portrait' },
  { src: '/images/two.png', alt: 'Open farmland and mountain views', shape: 'wide' },
  { src: '/images/six.png', alt: 'Cattle grazing near native woodland', shape: 'portrait' },
  { src: '/images/seven.png', alt: 'Cattle resting in the pasture', shape: 'portrait' },
  { src: '/images/eleven.png', alt: 'Highland cattle on the property', shape: 'portrait' },
]

function Gallery() {
  return (
    <div className="gallery-page" id="top">
      <section className="gallery-hero" aria-labelledby="gallery-heading">
        <div className="container gallery-hero__inner">
          <p className="eyebrow eyebrow--light">Tasmania, Australia</p>
          <h1 id="gallery-heading">Farm Gallery</h1>
          <p>A look into our livestock, land, farm operations, and daily agricultural activities across the property.</p>
        </div>
      </section>

      <section className="gallery-grid-section" aria-label="Farm photographs">
        <div className="container gallery-grid">
          {galleryImages.map(({ src, alt, shape }) => (
            <figure className={`gallery-item gallery-item--${shape}`} key={src}>
              <img src={src} alt={alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Gallery
