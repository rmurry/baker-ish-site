import { useState } from 'react'
import { ArrowRight, CakeSlice, CalendarDays, ChevronDown, Mail, MapPin, Menu, Sparkles, X } from 'lucide-react'
import logo from './assets/baker-ish-logo.jpeg'

import gallery1a from './assets/gallery/pink_new.jpeg'
import gallery1b from './assets/gallery/green_new.jpeg'
import gallery1c from './assets/gallery/brown_new.jpeg'
import gallery1d from './assets/gallery/pumpkin.jpeg'
import gallery1 from './assets/gallery/choc_chip_lemon.jpg'
import gallery5 from './assets/gallery/orange_funfetti.JPG'
import gallery3 from './assets/gallery/football2.jpg'
import gallery4 from './assets/gallery/mahjong.jpg'
import gallery2 from './assets/gallery/banana_nut2.jpg'

import gallery0a from './assets/gallery/thanksgiving.jpg'
import gallery0b from './assets/gallery/icon.jpg'
import gallery0c from './assets/gallery/halloween3.jpg'
import gallery0d from './assets/gallery/halloween2.jpg'
import gallery0e from './assets/gallery/halloween1.jpg'
import gallery0f from './assets/gallery/pink2.jpg'
import gallery0g from './assets/gallery/houses.PNG'
import gallery0h from './assets/gallery/baptism.jpg'

import galleryz1 from './assets/gallery/brown_butter_vanilla.png'
import galleryz2 from './assets/gallery/cinnamon_streusel.png'
import galleryz3 from './assets/gallery/pumpkin.png'

import gallerypre2 from './assets/gallery/pre2.jpeg'

const galleryImages = [

  {
    src: gallery0a
  },
  {
    src: gallery0b
  },
  {
    src: gallery0c
  },
  {
    src: gallery0d
  },
  {
    src: gallery0e,
  },
  {
    src: gallery0f,
  },
  {
    src: gallery0g
  },
  {
    src: gallery0h
  },
  {
    src: gallery1a
  },
  {
    src: gallery1b
  },
  {
    src: gallery1c
  },
  {
    src: gallery1d
  },
  {
    src: gallery1,
    alt: 'Customized Chocolate Chip Cookie Dough (left) and Lemon (right).'
  },
  {
    src: gallery2,
    alt: 'Orange Creamsicle with delicious candied oranges.'
  },
  {
    src: gallery3
  },
  {
    src: gallery4
  },
  {
    src: gallery5
  }
]

// Change to false when this preorder release is unavailable.
const preorderOpen = false
const preorderDetails = {
  name: 'Baker-ish Preorder Box',
  price: 20,
  cakesiclesPerBox: 6,
  flavors: 'Two of each of the following: Brown Butter Butterscotch, Chocolate Peppermint, and Hot Chocolate',
  pickupDate: 'Dec 20-21',
}

// Reuse existing gallery photos until you select release-specific images.
const preorderPhotos = [gallerypre2]

const flavors = [
  { name: 'Chocolate', note: 'Rich chocolate cake + smooth coating', accent: 'Chocolate' },
  { name: 'Vanilla', note: 'Classic vanilla with a soft, sweet finish', accent: 'Classic' },
  { name: 'Funfetti', note: 'Colorful, celebratory, and always a favorite', accent: 'Party pick' },
]

const occasions = [
  ['Birthdays', 'Custom colors, sprinkles, themes, and party-ready sets.'],
  ['Baby + Bridal Showers', 'Soft palettes and polished designs for your sweetest celebrations.'],
  ['Holidays', 'Seasonal drops that make gifting and dessert tables extra fun.'],
  ['Just Because', 'Because a Tuesday can absolutely deserve cake pops.'],
]

const faqs = [
  ['How far ahead should I order?', 'For custom orders, 2 weeks of notice is ideal. Larger or highly detailed orders may need additional lead time.'],
  ['Where is pickup?', 'Baker-ish is a home-based cottage food business in the Omaha area. Exact pickup details are shared after your order is confirmed.'],
  ['Do you offer custom colors and themes?', 'Yes. Share your colors, inspiration, event theme, and quantity in the order request form and we’ll work from there.'],
  ['Do you deliver?', 'Pickup is the default. For select larger local orders, delivery may be available by arrangement.'],
  ['How do the preorders work?', 'For holidays and special occasions, we will pre-design cakesicles and offer a variety box at a special price. These will be announced on social media, so make sure to follow!'],
]

const getToday = () => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const get = (type) => parts.find((part) => part.type === type).value
  return `${get('year')}-${get('month')}-${get('day')}`
}

// Holiday closure: both dates are inclusive.
const holidayStart = '2026-12-21'
const holidayEnd = '2027-01-03'
const holidayMessage = 'Custom orders are unavailable December 21 through January 3. Please select another date.'

const validateEventDate = (input) => {
  input.min = getToday()
  const blocked = input.value >= holidayStart && input.value <= holidayEnd
  input.setCustomValidity(blocked ? holidayMessage : '')
}

function App() {
  const today = getToday()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const scrollToOrder = () => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })

  const [formStatus, setFormStatus] = useState('idle')
  const [preorderStatus, setPreorderStatus] = useState('idle')
  const [preorderQuantity, setPreorderQuantity] = useState(1)

  const handlePreorderSubmit = async (e) => {
    e.preventDefault()
    if (!preorderOpen || preorderStatus === 'sending') return
    const form = e.currentTarget
    const formData = new FormData(form)
    setPreorderStatus('sending')
    try {
      const response = await fetch('https://formspree.io/f/xaeywqwd', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Preorder submission failed')
      setPreorderStatus('success')
      setPreorderQuantity(1)
      form.reset()
    } catch (error) {
      console.error('Preorder error:', error)
      setPreorderStatus('error')
    }
  }


const handleSubmit = async (e) => {
  e.preventDefault();
  const eventDate = e.currentTarget.elements.namedItem('event-date');
  validateEventDate(eventDate);
  if (!eventDate.reportValidity()) return;
  setFormStatus('sending');

  const form = e.currentTarget;
  const formData = new FormData(form);

  // Get selected inspiration files
  const files = formData
    .getAll('inspiration-files')
    .filter((file) => file && file.size > 0);

  // Optional safety limit
  if (files.length > 5) {
    alert('Please upload no more than 5 inspiration files.');
    setFormStatus(null);
    return;
  }

  try {
    const uploadedUrls = [];

    // Upload each file to Cloudinary
    for (const file of files) {
      const uploadData = new FormData();

      uploadData.append('file', file);
      uploadData.append('upload_preset', 'bakerish_orders');

      const uploadResponse = await fetch(
        'https://api.cloudinary.com/v1_1/r4r0nv6g/auto/upload',
        {
          method: 'POST',
          body: uploadData,
        }
      );

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok) {
        console.error('Cloudinary upload error:', uploadResult);
        throw new Error(
          uploadResult?.error?.message || 'File upload failed'
        );
      }

      uploadedUrls.push(uploadResult.secure_url);
    }

    // IMPORTANT:
    // Remove the files themselves before sending to Formspree.
    // Formspree free does not permit file attachments.
    formData.delete('inspiration-files');

    // Send Cloudinary URLs to Formspree as normal text
    if (uploadedUrls.length > 0) {
      formData.append(
        'inspiration-file-links',
        uploadedUrls.join('\n')
      );
    }

    // Submit order information to Formspree
    const response = await fetch(
      'https://formspree.io/f/xaeywqwd',
      {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      }
    );

    const result = await response.json();

    if (response.ok) {
      setFormStatus('success');
      form.reset();
    } else {
      console.error('Formspree error:', result);
      setFormStatus('error');
    }
  } catch (error) {
    console.error('Submission error:', error);
    setFormStatus('error');
  }
};

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Baker-ish home">
          <span className="brand-mark">B</span>
          <span>Baker-ish</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#gallery">Gallery</a>
          <a href="#preorders">Preorders</a>
          <a href="#occasions">Occasions</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button className="nav-cta desktop-only" onClick={scrollToOrder}>Order cake pops <ArrowRight size={17} /></button>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        {menuOpen && (
          <div className="mobile-menu">
            {['gallery','preorders','occasions','about','faq'].map((item) => (
              <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}>{item[0].toUpperCase()+item.slice(1)}</a>
            ))}
            <button onClick={() => { setMenuOpen(false); scrollToOrder(); }}>Order cake pops</button>
          </div>
        )}
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={16}/> Handcrafted in Omaha</div>
            <h1>Not a bakery.<br/><em>Just really good cake pops.</em></h1>
            <p className="hero-lede">Small-batch cake pops made for birthdays, showers, holidays, celebrations—or whenever you need something a little sweeter.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={scrollToOrder}>Start an order <ArrowRight size={18}/></button>
            </div>
            <div className="hero-meta">
              <span><MapPin size={16}/> Omaha, Nebraska</span>
              <span><CalendarDays size={16}/> Custom orders welcome</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Baker-ish logo artwork">
            <div className="art-blob blob-one" />
            <div className="art-blob blob-two" />
            <div className="logo-frame">
              <img src={logo} alt="Baker-ish — Not a bakery, just really good cake pops." />
            </div>
            <div className="mini-card card-top">Made locally<br/><strong>with a little flair.</strong></div>
            <div className="mini-card card-bottom">Perfect for<br/><strong>your next party.</strong></div>
          </div>
        </section>

        <section className="marquee" aria-label="Baker-ish specialties">
          <div>CAKE POPS ✦ CUSTOM COLORS ✦ OMAHA PICKUP ✦ SMALL BATCH ✦ REALLY GOOD CAKE POPS ✦</div>
        </section>

        <section className="gallery section-pad" id="gallery">
  <div className="section-heading centered">
    <span className="kicker">Made by Baker-ish</span>
    <h2>A little look at what we’ve made.</h2>
    <p>
      Custom cakesicles made for birthdays, showers, holidays, and everything
      in between.
    </p>
  </div>

  <div className="gallery-grid">
    {galleryImages.map((image, i) => (
      <div className="gallery-item" key={i}>
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
        />
      </div>
    ))}
  </div>
</section>

        <section className="occasions section-pad" id="occasions">
          <div className="section-heading centered">
            <span className="kicker">Made for moments</span>
            <h2>There’s always a reason<br/>for cake pops.</h2>
          </div>
          <div className="occasion-grid">
            {occasions.map(([title, copy], i) => (
              <article className="occasion-card" key={title}>
                <div className="occasion-icon"><CakeSlice size={22}/></div>
                <span>0{i+1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="about-panel visual-panel">
            <img src={logo} alt="Baker-ish logo" />
          </div>
          <div className="about-panel copy-panel">
            <span className="kicker">A little baker-ish</span>
            <h2>Homemade, playful,<br/>and made with care.</h2>
            <p>Baker-ish is an Omaha-area home cake pop business built around one simple idea: dessert should look fun, taste great, and feel personal.</p>
            <p>Every order is made in small batches with attention to the colors, details, and occasion that make it yours.</p>
            <button className="secondary-btn" onClick={scrollToOrder}>Tell us what you’re planning <ArrowRight size={18}/></button>
          </div>
        </section>

        <section className="preorders section-pad" id="preorders">
          <div className="section-heading centered">
            <span className="kicker">Limited Releases</span>
            <h2>Something sweet is coming.</h2>
            <p>Six handcrafted cakesicles for $20. Available during select preorder releases.</p>
          </div>
          <div className="preorder-card">
            <span className={`preorder-status ${preorderOpen ? 'open' : 'closed'}`}>
              {preorderOpen ? 'Preorders Open' : 'Preorders Closed'}
            </span>
            <div className="preorder-photos">
              {preorderPhotos.map((photo, index) => (
                <img key={index} src={photo} alt={`Baker-ish preorder cakesicles ${index + 1}`} loading="lazy" />
              ))}
            </div>
            <div className="preorder-price">
              ${preorderDetails.price}<span> / box of {preorderDetails.cakesiclesPerBox}</span>
            </div>
            <p>{preorderDetails.flavors}</p>
            <p>Pickup: {preorderDetails.pickupDate}</p>
            {preorderOpen ? (
              <form className="preorder-form" onSubmit={handlePreorderSubmit}>
                <input type="hidden" name="order-type" value="PREORDER" />
                <input type="hidden" name="preorder-item" value={preorderDetails.name} />
                <label>Name<input name="name" type="text" required /></label>
                <label>Email<input name="email" type="email" required /></label>
                <label>Number of boxes
                  <select name="boxes" value={preorderQuantity} onChange={(e) => setPreorderQuantity(Number(e.target.value))}>
                    {[1, 2, 3, 4, 5].map((qty) => (
                      <option key={qty} value={qty}>{qty} {qty === 1 ? 'box' : 'boxes'}</option>
                    ))}
                  </select>
                </label>
                <input type="hidden" name="total-price" value={`$${preorderQuantity * preorderDetails.price}`} />
                <div className="preorder-total">
                  <span>Total</span>
                  <strong>${preorderQuantity * preorderDetails.price}</strong>
                </div>
                <button className="form-submit" type="submit" disabled={preorderStatus === 'sending'}>
                  {preorderStatus === 'sending' ? 'Sending...' : 'Submit Preorder Request'}
                </button>
                {preorderStatus === 'success' && (
                  <p className="form-success" role="status">Your preorder request has been sent! We'll contact you to confirm availability and pickup details.</p>
                )}
                {preorderStatus === 'error' && (
                  <p className="form-error" role="alert">Something went wrong. Please try again.</p>
                )}
              </form>
            ) : (
              <p className="preorder-closed-message">No preorders available right now. Follow @baker.ish.omaha for our next release!</p>
            )}
          </div>
        </section>

        <section className="order section-pad" id="order">
          <div className="order-copy">
            <span className="kicker light">Custom orders</span>
            <h2>Let’s make something<br/><em>really good.</em></h2>
            <p>Tell us what you’re celebrating, how many cake pops you need, and the look you have in mind. Starting at $30/dozen for standard designs or $36/dozen for customization.</p>
            <div className="contact-stack">
              <a href="mailto:inquiry@baker-ish.com"><Mail size={18}/> inquiry@baker-ish.com</a>
              <span><MapPin size={18}/> Omaha-area pickup</span>
              <a href="https://instagram.com/baker.ish.omaha" target="_blank" rel="noreferrer" aria-label="Instagram"> @baker.ish.omaha </a>
            </div>
          </div>
<form
  className="order-form"
  onSubmit={handleSubmit}
  encType="multipart/form-data"
>
  <label>
    Name
    <input
      name="name"
      type="text"
      placeholder="Your name"
      required
    />
  </label>

  <label>
    Email
    <input
      name="email"
      type="email"
      placeholder="you@example.com"
      required
    />
  </label>

 <div className="form-row">
  <div className="form-field">
    <label htmlFor="event-date">Event date</label>

    <input
      id="event-date"
      name="event-date"
      type="date"
      min={today}
      onFocus={(e) => validateEventDate(e.currentTarget)}
      onChange={(e) => {
        validateEventDate(e.currentTarget)
        e.currentTarget.reportValidity()
      }}
      required
    />
    {today <= holidayEnd && (
      <span className="form-hint">
        Holiday closure: December 21, 2026 – December 29, 2026. No custom orders during this time.
      </span>
    )}
  </div>

  <div className="form-field">
    <label htmlFor="quantity">Quantity</label>

    <select
      id="quantity"
      name="quantity"
      defaultValue=""
    >
      <option value="" disabled>
        Select
      </option>
      <option value="12">12</option>
      <option value="24">24</option>
      <option value="36">36</option>
      <option value="48+">48+</option>
    </select>
  </div>

  <div className="rush-notice">
    <strong>Rush Order Notice:</strong> Rush Order Notice: Orders requested with less than two weeks notice may incur an additional rush fee based on quantity, complexity, and design. Any additional fee will be communicated before the order is confirmed.
  </div>
</div>

  <label>
    What are you thinking? Give as much detail as you would like - otherwise you can leave the creativity up to me!
    <textarea
      name="details"
      rows="5"
      placeholder="Theme, colors, flavors, inspiration, occasion..."
    />
  </label>

  <fieldset className="flavor-fieldset">
  <legend>
    Flavors <span className="form-hint">Pick one flavor per dozen</span>
  </legend>

  <div className="flavor-options">
    {[
      'Funfetti',
      'Orange Creamsicle',
      'Vanilla',
      'Lemon',
      'Strawberry',
      'Chocolate',
    ].map((flavor) => (
      <label key={flavor} className="flavor-option">
        <input
          type="checkbox"
          name="flavors"
          value={flavor}
          onChange={(e) => {
            const form = e.currentTarget.form;

            if (!form) return;

            const checked = form.querySelectorAll(
              'input[name="flavors"]:checked'
            );

            if (checked.length > 2) {
              e.currentTarget.checked = false;
            }
          }}
        />
        <span>{flavor}</span>
      </label>
    ))}
  </div>
</fieldset>

<label>
  Inspiration files (optional)

  <input
    name="inspiration-files"
    type="file"
    accept="image/png, image/jpeg, image/webp, application/pdf"
    multiple
  />

  <span className="form-hint">
    Upload up to 5 photos.
  </span>
</label>

  <button
    className="form-submit"
    type="submit"
    disabled={formStatus === 'sending'}
  >
    {formStatus === 'sending'
      ? 'Sending...'
      : 'Send order request'}

    {formStatus !== 'sending' && <ArrowRight size={18} />}
  </button>

  {formStatus === 'success' && (
    <p className="form-success">
      Thanks! Your order request has been sent. We'll be in touch soon.
    </p>
  )}

  {formStatus === 'error' && (
    <p className="form-error">
      Something went wrong. Please try again or email us directly.
    </p>
  )}
</form>
        </section>

        <section className="faq section-pad" id="faq">
          <div className="section-heading">
            <span className="kicker">Good to know</span>
            <h2>Questions, answered.</h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], i) => (
              <button className={`faq-item ${openFaq===i ? 'open' : ''}`} key={question} onClick={() => setOpenFaq(openFaq===i ? -1 : i)}>
                <span className="faq-q"><span>{question}</span><ChevronDown size={20}/></span>
                {openFaq===i && <span className="faq-a">{answer}</span>}
              </button>
            ))}
          </div>
        </section>
<section className="cottage-disclaimer">
  <div className="disclaimer-inner">
    <span className="disclaimer-label">Cottage Food Disclaimer</span>
    <p>
      Prepared in a home kitchen where peanuts and other allergens may be
      present. Prepared in a kitchen that is not subject to regulation and
      inspection by a regulatory authority.
    </p>
  </div>
</section>
      </main>

      <footer>
        <div className="footer-brand">
          <div className="brand"><span className="brand-mark">B</span><span>Baker-ish</span></div>
          <p>Not a bakery, just really good cake pops.</p>
        </div>
        <div className="footer-links">
          <a href="mailto:inquiry@baker-ish.com">Email</a>
          <a href="#order">Order</a>
          <a href="#faq">FAQ</a>
        </div>
        <p className="legal">© {new Date().getFullYear()} Baker-ish. Home-based cottage food operation in Nebraska.</p>
      </footer>
    </div>
  )
}

export default App
