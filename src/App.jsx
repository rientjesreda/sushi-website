import { useEffect, useMemo, useState } from 'react'
import './App.css'

const sushiItems = [
  { image: '/beyondsushi/sushi_rolls/sushi/pickle-me.png', title: 'Pickle me', alt: 'Vegan sushi roll Pickle Me van Beyond Sushi' },
  { image: '/beyondsushi/sushi_rolls/sushi/sushi.png', title: 'Sushi', alt: 'Verse vegan sushi selectie in Castricum' },
  { image: '/beyondsushi/sushi_rolls/sushi/sweet-tree.png', title: 'Sweet tree', alt: 'Sweet Tree vegan sushi rol met groente' },
  { image: '/beyondsushi/sushi_rolls/sushi/mighty-mushroom.png', title: 'Mighty-mushroom', alt: 'Mighty Mushroom vegan sushi met paddenstoel' },
  { image: '/beyondsushi/sushi_rolls/sushi/green-machine.png', title: 'Green machine', alt: 'Green Machine vegan sushi rol van Beyond Sushi' },
  { image: '/beyondsushi/sushi_rolls/sushi/chic_pea.png', title: 'Chick pea', alt: 'Chick Pea vegan sushi special van Beyond Sushi' },
]

const wrapsSoupsItems = [
  { image: '/beyondsushi/rice_paper_wraps/wraps/nutty_buddy.png', title: 'Nutty buddy', alt: 'Nutty Buddy vegan wrap met rijstpapier' },
  { image: '/beyondsushi/rice_paper_wraps/wraps/spicy_shroom_wrap.png', title: 'spicy shroom wrap', alt: 'Spicy Shroom vegan wrap van Beyond Sushi' },
  { image: '/beyondsushi/rice_paper_wraps/wraps/sweet-bean.png', title: 'Sweet bean"', alt: 'Sweet Bean vegan wrap als lichte lunch' },
  { image: '/beyondsushi/soups/soep/coconut_curry_starter_soup.png', title: 'Coconut curry starter soup', alt: 'Coconut curry vegan soep als starter' },
  { image: '/beyondsushi/soups/soep/dumpling_soup.png', title: 'dumpling soup', alt: 'Vegan dumpling soep met Aziatische smaken' },
  { image: '/beyondsushi/soups/soep/red_miso_noodle_soup.png', title: 'Red miso noodle soup', alt: 'Red miso noodle vegan soep van Beyond Sushi' },
]

const homeCards = [
  { image: '/beyondsushi/home/green-machine.png', title: 'Sushi', alt: 'Vegan sushi van Beyond Sushi' },
  { image: '/beyondsushi/rice_paper_wraps/wraps/nutty_buddy.png', title: 'Wraps', alt: 'Gezonde vegan wraps in Castricum' },
  { image: '/beyondsushi/home/chili_mushroom_noodle_soup.png', title: 'Soepen', alt: 'Vegan soepen met verse ingredienten' },
]

const openingRows = [
  ['Maandag', '9:00 - 22:00'],
  ['Dinsdag', '8:30 - 22:00'],
  ['Woensdag', '8:30 - 22:00'],
  ['Donderdag', '8:30 - 22:00'],
  ['Vrijdag', '8:30 - 22:00'],
  ['Zaterdag', '8:00 - 22:00 *'],
  ['Zondag', '12:00 - 22:00 **'],
]

const locations = [
  ['Burgemeester Mooijstraat 17', '1901 EP, Castricum', 'T 0251 - 652 386', 'info@beyondsushi.stateu.org'],
  ['Geesterduinweg 39', '1902 EJ, Castricum', 'T 0251 - 654683', 'info@beyondsushi.stateu.org'],
  ['Middenwaard 44', '1703 SH, Heerhugowaard', 'T 072 - 7370105', 'info@beyondsushi.stateu.org'],
]

function MenuCards({ items }) {
  return (
    <div className="row g-4 menu-grid" role="list">
      {items.map((item) => (
        <article className="col-lg-4 col-md-6 col-sm-12 menu-card-col" role="listitem" key={`${item.title}-${item.image}`}>
          <div className="food-card menu-card-card">
            <div className="food-image-wrap">
              <img src={item.image} alt={item.alt ?? item.title} className="food-image" loading="lazy" decoding="async" />
            </div>
            <h3>{item.title}</h3>
          </div>
        </article>
      ))}
    </div>
  )
}

function App() {
  const [homeSlides, setHomeSlides] = useState([])
  const [slideIndex, setSlideIndex] = useState(0)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const activeSlide = useMemo(() => homeSlides[slideIndex] ?? null, [homeSlides, slideIndex])
  const isSimpleSlide = activeSlide?.simple ?? false

  useEffect(() => {
    document.title = 'Beyond Sushi | Vegan sushi, wraps en soepen in Castricum'

    const setMeta = (name, content) => {
      let meta = document.querySelector(`meta[name="${name}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', name)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    }

    setMeta(
      'description',
      'Beyond Sushi in Castricum en Heerhugowaard: vegan sushi, verse wraps, soepen en workshops. Bekijk het menu en plan je bezoek.',
    )
    setMeta('keywords', 'vegan sushi Castricum, vegan wraps Castricum, sushi workshop Castricum')
  }, [])

  useEffect(() => {
    let isMounted = true

    const loadSlides = async () => {
      const response = await fetch(`${import.meta.env.BASE_URL}beyondsushi/home/carousel/data.json`)
      const data = await response.json()

      if (!isMounted) {
        return
      }

      const mappedSlides = data.map((item) => ({
        id: item.id,
        image: `${import.meta.env.BASE_URL}beyondsushi/home/carousel/${item.sourcename}`,
        title: item.photoname,
        info: item.photo_info,
        simple: item.id === 0,
      }))

      setHomeSlides(mappedSlides)
    }

    loadSlides().catch(() => {
      if (isMounted) {
        setHomeSlides([])
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (!homeSlides.length) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % homeSlides.length)
    }, 3000)

    return () => window.clearInterval(timer)
  }, [homeSlides])

  const prevSlide = () => {
    if (!homeSlides.length) {
      return
    }
    setSlideIndex((current) => (current - 1 + homeSlides.length) % homeSlides.length)
  }

  const nextSlide = () => {
    if (!homeSlides.length) {
      return
    }
    setSlideIndex((current) => (current + 1) % homeSlides.length)
  }

  return (
    <>
      <header className="top-nav">
        <div className="top-nav-inner">
          <a href="#home" className="brand">Beyond Sushi</a>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Menu openen/sluiten"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((current) => !current)}
          >
            &#9776;
          </button>
          <nav className={`main-nav ${mobileNavOpen ? 'open' : ''}`}>
            <a href="#home" className="active">Home</a>
            <div
              className={`menu-dropdown ${dropdownOpen ? 'open' : ''}`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <a
                href="#sushi"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                onClick={(event) => {
                  if (window.innerWidth <= 768) {
                    event.preventDefault()
                    setDropdownOpen((current) => !current)
                  }
                }}
              >
                Menu
              </a>
              <div className="dropdown-list">
                <a href="#sushi">Sushi</a>
                <a href="#wraps_soups">wraps en soep</a>
              </div>
            </div>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="section section-home">
          <div className="container content-box">
            <div className="row">
              <div className="col-12">
                <article className="panel panel-title">
                  <h1>Vegan sushi in Castricum en Heerhugowaard</h1>
                  <h2>Specialiteiten deze week</h2>
                </article>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <article className={`panel panel-carousel ${isSimpleSlide ? 'is-simple' : 'is-gradient'}`}>
                  {activeSlide && (
                    <>
                      <button type="button" className="carousel-arrow left" onClick={prevSlide} aria-label="Vorige slide">
                        &#8249;
                      </button>
                      <img src={activeSlide.image} alt={activeSlide.title} className="carousel-image" loading="eager" fetchPriority="high" decoding="async" />
                      <div className={`carousel-overlay ${activeSlide.simple ? 'simple' : ''}`}>
                        <p className="carousel-title">{activeSlide.title}</p>
                        <p className="carousel-info">{activeSlide.info}</p>
                      </div>
                      <button type="button" className="carousel-arrow right" onClick={nextSlide} aria-label="Volgende slide">
                        &#8250;
                      </button>
                    </>
                  )}
                </article>
              </div>
            </div>

            <div className="row g-4 menu-grid home-grid" role="list">
              {homeCards.map((item) => (
                <article className="col-lg-4 col-md-6 col-sm-12 home-card-col" role="listitem" key={item.title}>
                  <div className="food-card home-card-card">
                    <h3>{item.title}</h3>
                    <div className="food-image-wrap">
                      <img src={item.image} alt={item.alt ?? item.title} className="food-image" loading="lazy" decoding="async" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sushi" className="section section-sushi">
          <div className="container content-box">
            <div className="row">
              <div className="col-12">
                <h2>Vegan sushi menu</h2>
                <MenuCards items={sushiItems} />
              </div>
            </div>
          </div>
        </section>

        <section id="wraps_soups" className="section section-wraps">
          <div className="container content-box">
            <div className="row">
              <div className="col-12">
                <h2>Wraps en soepen</h2>
                <MenuCards items={wrapsSoupsItems} />
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact">
          <div className="container content-box contact-box">
            <article className="panel panel-title"><h2>contact</h2></article>
            <div className="row g-4 contact-main-grid">
              <article className="col-lg-8 col-md-6 col-sm-12 contact-col">
                <div className="panel contact-photo">
                  <img src="/beyondsushi/contact/reglandingpage.png" alt="Interieur van Beyond Sushi restaurant in Castricum" loading="lazy" decoding="async" />
                </div>
              </article>
              <article className="col-lg-4 col-md-6 col-sm-12 contact-col">
                <div className="panel contact-hours">
                  <table>
                    <thead>
                      <tr><th>Dag</th><th>Openingstijden</th></tr>
                    </thead>
                    <tbody>
                      {openingRows.map(([day, hours]) => (
                        <tr key={day}><td>{day}</td><td>{hours}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </div>

            <div className="row g-4 contact-locations">
              {locations.map((location) => (
                <article key={location[0]} className="col-md-4 col-sm-12 location-col">
                  <div className="panel location-card">
                    {location.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>Beyond Sushi - pure and simple</footer>
    </>
  )
}

export default App
