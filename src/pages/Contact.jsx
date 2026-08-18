import './Contact.css'

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const message = [
      'Contact inquiry from Auton’s Free-Roam Farm website',
      '',
      `Name: ${form.get('firstName')} ${form.get('lastName')}`,
      `Email: ${form.get('email')}`,
      '',
      `Comment: ${form.get('comment')}`,
    ].join('\n')

    window.open(`https://wa.me/61476054954?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="contact-page" id="top">
      <section className="contact-hero" aria-labelledby="contact-heading">
        <div className="container contact-hero__inner">
          <p className="eyebrow eyebrow--light">Get in Touch</p>
          <h1 id="contact-heading">Contact Us</h1>
          <p>For general inquiries, agricultural discussions, partnership opportunities, or employment inquiries, feel free to contact us.</p>
        </div>
      </section>

      <section className="contact-main">
        <div className="container contact-main__grid">
          <div className="contact-details">
            <p className="eyebrow">Direct Contact</p>
            <h2>Contact Details</h2>
            <dl>
              <div>
                <dt>Phone</dt>
                <dd><a href="tel:+61476054954">0476 054 954</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href="mailto:joseph.auton91@gmail.com">joseph.auton91@gmail.com</a></dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>56 Camden Road, Tayene Tas 7259</dd>
              </div>
            </dl>
          </div>

          <div className="contact-form-wrap">
            <p className="eyebrow">Send an Inquiry</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__row">
                <label>
                  <span>First Name</span>
                  <input type="text" name="firstName" autoComplete="given-name" required />
                </label>
                <label>
                  <span>Last Name</span>
                  <input type="text" name="lastName" autoComplete="family-name" required />
                </label>
              </div>
              <label>
                <span>Email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <label>
                <span>Comment</span>
                <textarea name="comment" rows="5" required />
              </label>
              <button className="button contact-form__submit" type="submit">Send via WhatsApp</button>
              <p className="contact-form__note">Submitting opens WhatsApp with your inquiry ready to send.</p>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
