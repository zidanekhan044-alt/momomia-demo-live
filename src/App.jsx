import { useEffect, useMemo, useRef, useState } from 'react'
import { loadPublishedMenu, supabaseConfigured } from './lib/supabase'
import './App.css'

const publicAsset = (name) => `${import.meta.env.BASE_URL}${name}`
const heroImage = publicAsset('momo-hero.jpg')
const steamedImage = publicAsset('momo-steamed.jpg')
const searedImage = publicAsset('momo-seared.jpg')
const chilliImage = publicAsset('momo-chilli.jpg')
const jholImage = publicAsset('momo-jhol.jpg')
const tandooriImage = publicAsset('momo-tandoori.jpg')
const kotheyImage = publicAsset('momo-kothey.jpg')

const conceptMenu = [
  {
    id: 'concept-steamed',
    name: 'The soft fold',
    category: 'Steamed',
    description: 'Soft folds, warm steam and a little comfort in every bite.',
    image_url: steamedImage,
    is_demo: true,
  },
  {
    id: 'concept-seared',
    name: 'The golden edge',
    category: 'Seared',
    description: 'A golden, crisp edge gives way to a tender middle.',
    image_url: searedImage,
    is_demo: true,
  },
  {
    id: 'concept-chilli',
    name: 'The chilli finish',
    category: 'Chilli',
    description: 'Glossy chilli, a slow glow of heat and one more bite.',
    image_url: chilliImage,
    is_demo: true,
  },
  {
    id: 'concept-jhol',
    name: 'The jhol bowl',
    category: 'Jhol',
    description: 'A fragrant bowl, delicate folds and a vivid, warming broth.',
    image_url: jholImage,
    is_demo: true,
  },
  {
    id: 'concept-tandoori',
    name: 'The tandoori glow',
    category: 'Tandoori',
    description: 'Smoky edges, bright chutney and warmth from the first bite.',
    image_url: tandooriImage,
    is_demo: true,
  },
  {
    id: 'concept-kothey',
    name: 'The kothey crunch',
    category: 'Kothey',
    description: 'Crisp on the base, soft at the top and made to be shared.',
    image_url: kotheyImage,
    is_demo: true,
  },
  {
    id: 'concept-classic',
    name: 'The classic pocket',
    category: 'Classic',
    description: 'The comfort of a familiar fold, wrapped in a little warmth.',
    image_url: heroImage,
    is_demo: true,
  },
  {
    id: 'concept-garden',
    name: 'The garden fold',
    category: 'Garden',
    description: 'Fresh green notes meet tender folds and gentle steam.',
    image_url: steamedImage,
    is_demo: true,
  },
  {
    id: 'concept-sesame',
    name: 'The sesame gloss',
    category: 'Sesame',
    description: 'Toasted sesame, a delicate shine and a nutty finish.',
    image_url: chilliImage,
    is_demo: true,
  },
  {
    id: 'concept-ember',
    name: 'The ember fold',
    category: 'Ember',
    description: 'Fire-kissed colour and a deep, smoky warmth.',
    image_url: tandooriImage,
    is_demo: true,
  },
]

const sliderItems = conceptMenu.map((item, index) => ({
  id: item.id,
  title: item.name,
  note: item.category,
  image: item.image_url,
  alt: `${item.category} momo with vivid colour and handmade texture`,
  kind: index === 2 ? 'motion' : undefined,
}))

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className="arrow-icon">
      {diagonal ? (
        <path d="M4 14 14 4M5 4h9v9" />
      ) : (
        <path d="M2.5 9h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={['reveal', className].filter(Boolean).join(' ')}
      style={{ '--reveal-delay': delay + 'ms' }}
    >
      {children}
    </div>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    const closeOnOutsidePress = (event) => {
      if (!headerRef.current?.contains(event.target)) closeMenu()
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsidePress)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className={['site-header', menuOpen ? 'menu-open' : ''].filter(Boolean).join(' ')}>
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Momomia, home">
        <span className="wordmark-main">momomia</span>
        <span className="wordmark-note">MOMO · MOOD · MOMENTS</span>
      </a>

      <div className="header-actions">
        <a className="nav-cta header-explore" href="#menu" onClick={closeMenu}>Explore the menu <ArrowIcon /></a>
        <button
          className="navigation-toggle"
          type="button"
          aria-label={menuOpen ? 'Close site menu' : 'Open site menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="primary-navigation" className="primary-navigation" aria-label="Main navigation">
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#menu" onClick={closeMenu}>The menu</a>
        <a href="#story" onClick={closeMenu}>The idea</a>
        <a href="#contact" onClick={closeMenu}>The feeling</a>
      </nav>
    </header>
  )
}
function Hero() {
  const visualRef = useRef(null)

  useEffect(() => {
    let frameId = 0
    const onScroll = () => {
      window.cancelAnimationFrame(frameId)
      frameId = window.requestAnimationFrame(() => {
        if (!visualRef.current) return
        const depth = Math.min(window.scrollY * 0.035, 26)
        visualRef.current.style.setProperty('--scroll-depth', depth.toFixed(1) + 'px')
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  const moveVisual = (event) => {
    if (!window.matchMedia('(pointer: fine)').matches || !visualRef.current) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    visualRef.current.style.setProperty('--tilt-x', (x * 3.4).toFixed(2) + 'deg')
    visualRef.current.style.setProperty('--tilt-y', (y * -3.2).toFixed(2) + 'deg')
    visualRef.current.style.setProperty('--drift-x', (x * 10).toFixed(1) + 'px')
    visualRef.current.style.setProperty('--drift-y', (y * 10).toFixed(1) + 'px')
  }

  const resetVisual = () => {
    if (!visualRef.current) return
    visualRef.current.style.setProperty('--tilt-x', '0deg')
    visualRef.current.style.setProperty('--tilt-y', '0deg')
    visualRef.current.style.setProperty('--drift-x', '0px')
    visualRef.current.style.setProperty('--drift-y', '0px')
  }

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={moveVisual}
      onPointerLeave={resetVisual}
    >
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-copy">
        <Reveal className="hero-copy-inner">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> A little glow. A table full of feeling.</p>
          <h1 id="hero-title">Follow the glow.<br /><em>Find your momo.</em></h1>
          <p className="hero-intro">
            A rush of steam, a flash of chilli, the kind of first bite that makes the whole table lean in.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#menu">Find your flavour <ArrowIcon /></a>
            <a className="text-link text-link-light" href="#story">Discover the idea <span>↓</span></a>
          </div>
        </Reveal>
      </div>

      <div className="hero-visual" ref={visualRef}>
        <div className="floating-garnish floating-garnish-chilli" aria-hidden="true">
          <svg viewBox="0 0 180 90" role="presentation">
            <defs>
              <linearGradient id="chilli-skin" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f49a52" />
                <stop offset="0.3" stopColor="#dc3c27" />
                <stop offset="0.72" stopColor="#a91620" />
                <stop offset="1" stopColor="#68121d" />
              </linearGradient>
              <linearGradient id="chilli-leaf" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#83a83b" />
                <stop offset="1" stopColor="#315c2d" />
              </linearGradient>
            </defs>
            <path d="M34 39C67 11 133 15 154 39c14 16-4 34-33 35C88 75 56 61 32 49c-9-4-8-7 2-10Z" fill="url(#chilli-skin)" />
            <path d="M34 39c-7-11-4-23 8-31-1 10 5 17 13 19-6 3-13 7-21 12Z" fill="url(#chilli-leaf)" />
            <path d="M48 41c25-17 68-19 91-8" fill="none" stroke="#ffd08a" strokeOpacity=".66" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="hero-food-stack" aria-label="Three layered photographs of handmade momo">
          <figure className="hero-food-card hero-food-card-back">
            <img src={steamedImage} alt="Soft steamed momo on a handmade plate" loading="eager" />
            <figcaption><span>STEAM</span><strong>Soft folds</strong></figcaption>
          </figure>
          <figure className="hero-food-card hero-food-card-front">
            <img src={searedImage} alt="Golden pan-seared momo on a dark plate" loading="eager" />
            <figcaption><span>SEAR</span><strong>Golden edges</strong></figcaption>
          </figure>
          <figure className="hero-food-card hero-food-card-main">
            <img src={heroImage} alt="Handmade momo with red chutney on deep red linen" fetchPriority="high" />
            <figcaption><span>SHARE</span><strong>A little handmade magic</strong></figcaption>
          </figure>
          <span className="steam-ribbon steam-ribbon-one" aria-hidden="true" />
          <span className="steam-ribbon steam-ribbon-two" aria-hidden="true" />
          <span className="hero-stack-stamp" aria-hidden="true">FOLDED<br />BY HAND</span>
        </div>
      </div>

      <div className="hero-bottomline" aria-hidden="true">
        <span>Made to be shared</span>
        <span>Scroll to take a closer look <b>↓</b></span>
      </div>
    </section>
  )
}

function Marquee() {
  const loop = [...sliderItems, ...sliderItems]

  return (
    <section id="showcase" className="showcase section-pad" aria-labelledby="showcase-title">
      <div className="showcase-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" /> An edible little daydream</p>
          <h2 id="showcase-title">A little heat.<br /><em>A lot of heart.</em></h2>
        </div>
        <p className="showcase-sidecopy">Soft folds. Bright heat.<br />That first bite you remember.</p>
      </div>
      <div className="showcase-window" role="region" aria-label="Continuously moving food showcase">
        <div className="showcase-track">
          {loop.map((item, index) => (
            <article className={['showcase-card', item.kind === 'motion' ? 'showcase-card-motion' : '', index % 3 === 1 ? 'showcase-card-tall' : '', index % 3 === 2 ? 'showcase-card-wide' : ''].filter(Boolean).join(' ')} key={item.id + '-' + index} aria-hidden={index >= sliderItems.length}>
              {item.kind === 'motion' ? (
                <div className="showcase-motion-scene" role="img" aria-label="Looping food motion graphic">
                  <img className="motion-still motion-still-one" src={item.image} alt="" />
                  <img className="motion-still motion-still-two" src={item.image} alt="" />
                  <img className="motion-still motion-still-three" src={item.image} alt="" />
                  <span className="motion-steam motion-steam-one" />
                  <span className="motion-steam motion-steam-two" />
                  <span className="motion-light-sweep" />
                </div>
              ) : (
                <img src={item.image} alt={index >= sliderItems.length ? '' : item.alt} loading="lazy" />
              )}
              <div className="showcase-card-caption">
                <span>{item.note}</span>
                <strong>{item.title}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function useMenuCatalog() {
  const [items, setItems] = useState(conceptMenu)

  useEffect(() => {
    let active = true
    if (!supabaseConfigured) return undefined

    const loadCatalog = async () => {
      let data
      try {
        data = await loadPublishedMenu()
      } catch {
        data = null
      }

      if (!active) return
      if (!data?.length) {
        setItems(conceptMenu)
        return
      }

      setItems(data.map((item) => ({
        ...item,
        image_url: item.image_url || steamedImage,
        description: item.description || 'A delicious little moment, ready to be shared.',
      })))
    }

    loadCatalog()
    return () => { active = false }
  }, [])

  return { items }
}

function MenuSection() {
  const { items } = useMenuCatalog()
  const categories = useMemo(() => ['All', ...new Set(items.map((item) => item.category))], [items])
  const [activeCategory, setActiveCategory] = useState('All')
  const [shareOpen, setShareOpen] = useState(false)
  const [shareFeedback, setShareFeedback] = useState('')
  const shareDialogRef = useRef(null)
  const [selectedIds, setSelectedIds] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('momomia-menu-picks') || '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('momomia-menu-picks', JSON.stringify(selectedIds))
    } catch {
      // Keep the interactive selection working when browser storage is unavailable.
    }
  }, [selectedIds])

  useEffect(() => {
    const dialog = shareDialogRef.current
    if (!dialog) return
    if (shareOpen && !dialog.open) dialog.showModal()
    if (!shareOpen && dialog.open) dialog.close()
  }, [shareOpen])

  const selectedCategory = categories.includes(activeCategory) ? activeCategory : 'All'
  const filteredItems = selectedCategory === 'All' ? items : items.filter((item) => item.category === selectedCategory)
  const selectedItems = items.filter((item) => selectedIds.includes(item.id))
  const shareUrl = `${window.location.origin}${window.location.pathname}#menu`
  const shareText = `My Momomia plate is ready: ${selectedItems.map((item) => item.name).join(', ')}. Pick your favourites too.`

  const toggleSelected = (id) => {
    setSelectedIds((current) => current.includes(id)
      ? current.filter((selectedId) => selectedId !== id)
      : [...current, id])
  }

  const sharePlate = async () => {
    const payload = { title: 'My Momomia plate', text: shareText, url: shareUrl }
    if (navigator.share) {
      try {
        await navigator.share(payload)
        setShareFeedback('Your plate is on its way.')
        return
      } catch (error) {
        if (error?.name === 'AbortError') return
      }
    }
    await copyInvite()
  }

  const copyInvite = async () => {
    const invite = `${shareText}\n${shareUrl}`
    try {
      await navigator.clipboard.writeText(invite)
      setShareFeedback('Invite copied. Send it to your table.')
    } catch {
      const field = document.createElement('textarea')
      field.value = invite
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      const copied = document.execCommand('copy')
      field.remove()
      setShareFeedback(copied ? 'Invite copied. Send it to your table.' : 'Copy is unavailable here. Select and copy the link below.')
    }
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareFeedback('Momomia link copied.')
    } catch {
      setShareFeedback('Select the link below to copy it.')
    }
  }

  return (
    <section id="menu" className="menu-section section-pad" aria-labelledby="menu-title">
      <div className="menu-intro">
        <Reveal>
          <p className="eyebrow"><span className="eyebrow-rule" /> Follow the cravings</p>
          <h2 id="menu-title">Pick your mood.<br /><em>Follow the flavour.</em></h2>
        </Reveal>
        <Reveal delay={100} className="menu-sidecopy">
          <p>A table full of flavour, a little heat, and something worth sharing.</p>
        </Reveal>
      </div>

      <div className="menu-filter-row" role="group" aria-label="Filter menu by category">
        <span className="filter-label">Browse by</span>
        <div className="menu-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? 'is-active' : ''}
              aria-pressed={selectedCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <nav className="menu-view-switch" aria-label="Jump to menu section">
          <a href="#menu-dishes">All dishes</a>
          <a href="#your-picks">Your picks <span className="menu-pick-count" aria-live="polite">{selectedItems.length}</span></a>
        </nav>
      </div>

      <div id="menu-dishes" className="menu-grid" aria-live="polite">
        {filteredItems.map((item) => {
          const isSelected = selectedIds.includes(item.id)
          return (
          <article className={['menu-card', isSelected ? 'is-selected' : ''].filter(Boolean).join(' ')} key={item.id}>
            <div className="menu-card-image">
              <img src={item.image_url} alt={`${item.name} with ${item.category.toLowerCase()} style`} loading="lazy" />
              <span className="menu-card-category">{item.category}</span>
              <button
                type="button"
                className={['dish-select-button', isSelected ? 'is-selected' : ''].filter(Boolean).join(' ')}
                aria-label={isSelected ? `Remove ${item.name} from your picks` : `Add ${item.name} to your picks`}
                aria-pressed={isSelected}
                onClick={() => toggleSelected(item.id)}
              >
                <svg aria-hidden="true" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" /><path d="m5.2 9.2 2.4 2.4 5.2-5.1" /></svg>
                <span>{isSelected ? 'Picked' : 'Add to picks'}</span>
              </button>
            </div>
            <div className="menu-card-copy">
              <div>
                <h3>{item.name}</h3>
              </div>
              <span className="menu-card-arrow" aria-hidden="true"><ArrowIcon diagonal /></span>
              <p>{item.description}</p>
            </div>
          </article>
          )
        })}
      </div>

      <section id="your-picks" className="saved-picks" aria-labelledby="saved-picks-title" aria-live="polite">
        <div className="saved-picks-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" /> Your saved selection</p>
            <h3 id="saved-picks-title">Your picks <span className="saved-picks-count">{selectedItems.length}</span></h3>
          </div>
          <div className="saved-picks-actions">
            <a className="saved-picks-browse" href="#menu-dishes">Browse dishes <ArrowIcon /></a>
            <button
              className="share-plate-trigger"
              type="button"
              disabled={selectedItems.length === 0}
              onClick={() => { setShareFeedback(''); setShareOpen(true) }}
            >
              <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="15" cy="4" r="2.4" /><circle cx="5" cy="10" r="2.4" /><circle cx="15" cy="16" r="2.4" /><path d="m7.2 8.9 5.6-3.8M7.2 11.1l5.6 3.8" /></svg>
              Share your plate
            </button>
          </div>
        </div>

        {selectedItems.length > 0 ? (
          <div className="saved-picks-grid">
            {selectedItems.map((item) => (
              <article className="saved-pick-card" key={item.id}>
                <img src={item.image_url} alt={`${item.name}, ${item.category.toLowerCase()} style`} loading="lazy" />
                <div className="saved-pick-copy">
                  <span>{item.category}</span>
                  <h4>{item.name}</h4>
                </div>
                <button
                  type="button"
                  className="saved-pick-remove"
                  aria-label={`Remove ${item.name} from your picks`}
                  onClick={() => toggleSelected(item.id)}
                >
                  <svg aria-hidden="true" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" /><path d="m5.2 9.2 2.4 2.4 5.2-5.1" /></svg>
                  Picked
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="saved-picks-empty">
            <span className="menu-empty-orbit" aria-hidden="true">✦</span>
            <div>
              <h4>Your plate is waiting</h4>
              <p>Tap “Add to picks” on a dish and it will stay saved here.</p>
            </div>
            <a className="menu-empty-action" href="#menu-dishes">Choose a dish</a>
          </div>
        )}
      </section>

      {(
          <dialog
            ref={shareDialogRef}
            className="share-plate-dialog"
            aria-labelledby="share-plate-title"
            onCancel={(event) => { event.preventDefault(); setShareOpen(false) }}
            onClose={() => setShareOpen(false)}
            onClick={(event) => { if (event.target === event.currentTarget) setShareOpen(false) }}
          >
            <button className="share-plate-close" type="button" aria-label="Close share card" onClick={() => setShareOpen(false)}>×</button>
            <div className="share-plate-card">
              <div className="share-plate-orbit share-plate-orbit-one" aria-hidden="true" />
              <div className="share-plate-orbit share-plate-orbit-two" aria-hidden="true" />
              <p className="share-plate-kicker">MOMOMIA <span>·</span> YOUR TABLE, YOUR MOOD</p>
              <h3 id="share-plate-title">A plate made<br /><em>for sharing.</em></h3>
              <p className="share-plate-count">{selectedItems.length} {selectedItems.length === 1 ? 'little favourite' : 'little favourites'} picked for the table</p>
              <div className="share-plate-items">
                {selectedItems.map((item) => (
                  <div className="share-plate-item" key={item.id}>
                    <img src={item.image_url} alt="" />
                    <span><small>{item.category}</small><strong>{item.name}</strong></span>
                  </div>
                ))}
              </div>
              <p className="share-plate-signoff">Good food. Good company.</p>
            </div>
            <div className="share-plate-controls">
              <button className="share-plate-send" type="button" onClick={sharePlate}>Share this plate <ArrowIcon /></button>
              <button className="share-plate-copy" type="button" onClick={copyInvite}>Copy invite</button>
              <button className="share-plate-copy" type="button" onClick={copyLink}>Copy link</button>
              <a className="share-plate-link" href={shareUrl} target="_blank" rel="noreferrer">{shareUrl}</a>
              <p className="share-plate-feedback" role="status" aria-live="polite">{shareFeedback}</p>
            </div>
          </dialog>
      )}
    </section>
  )
}

function StorySection() {
  return (
    <section id="story" className="story-section" aria-labelledby="story-title">
      <div className="story-image">
        <img src={steamedImage} alt="Steamed momo with delicate folds and a warm, handmade finish" loading="lazy" />
        <span className="story-image-title">Food &amp;<br /><em>feeling.</em></span>
      </div>
      <div className="story-copy">
        <Reveal>
          <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> The pleasure of sharing</p>
          <h2 id="story-title">Come for a bite.<br /><em>Stay for the feeling.</em></h2>
          <p className="story-body">A shared plate has its own kind of magic: the lift of steam, the spark of chilli, the little pause before everyone reaches for one more. A good table has a rhythm all its own.</p>
          <a className="text-link text-link-light" href="#showcase">See the visual story <ArrowIcon /></a>
        </Reveal>
      </div>
    </section>
  )
}

function Interlude() {
  return (
    <section className="interlude" aria-label="Food and feeling">
      <Reveal className="interlude-inner">
        <p className="eyebrow"><span className="eyebrow-rule" /> Built around a simple feeling</p>
        <p className="interlude-line"><span className="interlude-line-first">Stay a little.</span><br /><em>Feel a lot.</em></p>
        <span className="interlude-aside">Good food.<br />Good company.<br />That’s the whole mood.</span>
      </Reveal>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="contact-section section-pad" aria-labelledby="contact-title">
      <div className="contact-topline">
        <p className="eyebrow"><span className="eyebrow-rule" /> Make room for one more</p>
        <span className="contact-index">THE FINALE</span>
      </div>
      <div className="contact-content">
        <Reveal>
          <h2 id="contact-title">Your next good<br />food memory starts <em>here.</em></h2>
        </Reveal>
        <Reveal delay={100} className="contact-details">
          <div className="closing-reel" role="img" aria-label="A thirty-second looping food reel cycling through all ten featured momo dishes">
            {conceptMenu.map((item, index) => (
              <img
                className="closing-reel-frame"
                key={item.id}
                src={item.image_url}
                alt=""
                loading="lazy"
                style={{
                  animationDelay: `${(index - conceptMenu.length) * 3}s, ${-index * 1.15}s`,
                  objectPosition: `${42 + (index % 4) * 5}% ${45 + (index % 3) * 5}%`,
                }}
              />
            ))}
            <span className="closing-reel-steam closing-reel-steam-one" aria-hidden="true" />
            <span className="closing-reel-steam closing-reel-steam-two" aria-hidden="true" />
            <span className="closing-reel-glint" aria-hidden="true" />
            <span className="closing-reel-caption" aria-hidden="true">A TABLE WORTH GATHERING FOR</span>
          </div>
          <p>Follow the scent, find your favourite, and leave a little room for one more.</p>
          <a className="button button-dark" href="#menu">Explore the menu <ArrowIcon /></a>
        </Reveal>
      </div>
    </section>
  )
}

function MomoFoldScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let disposed = false
    let teardown = () => {}
    let sceneObserver
    let visible = false
    let startPlayback = () => {}
    let pausePlayback = () => {}
    let startFallbackPlayback = () => {}
    let pauseFallbackPlayback = () => {}

    const fallbackAnimationTargets = () => [
      ...mount.querySelectorAll('.momo-prep-fallback, .momo-prep-fallback *, .momo-scene-stage span'),
    ]

    startFallbackPlayback = () => {
      mount.dataset.scenePlaying = 'true'
      fallbackAnimationTargets().forEach((element) => {
        element.getAnimations?.().forEach((animation) => {
          animation.cancel()
          animation.play()
        })
      })
    }

    pauseFallbackPlayback = () => {
      mount.dataset.scenePlaying = 'false'
      fallbackAnimationTargets().forEach((element) => {
        element.getAnimations?.().forEach((animation) => animation.pause())
      })
    }

    const boot = async () => {
      let THREE
      try {
        THREE = await import('three')
        if (disposed) return
      } catch {
        mount.dataset.fallback = 'true'
        if (visible && !document.hidden) startFallbackPlayback()
        return
      }

      let renderer
      let frameId
      let resizeObserver
      const maxPixelRatio = Math.min(window.devicePixelRatio || 1, 2.25)
      let activePixelRatio = maxPixelRatio

      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
        })
      } catch {
        mount.dataset.fallback = 'true'
        if (visible && !document.hidden) startFallbackPlayback()
        return
      }
      mount.dataset.sceneReady = 'true'

    renderer.setPixelRatio(activePixelRatio)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)
    const handleContextLost = (event) => {
      event.preventDefault()
      mount.dataset.fallback = 'true'
      pausePlayback()
      if (visible && !document.hidden) startFallbackPlayback()
    }
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20)
    camera.position.set(2.15, 2.05, 3.0)
    camera.lookAt(0.05, 0.47, 0)

    scene.add(new THREE.HemisphereLight(0xffe8ca, 0x35212d, 2.15))
    const keyLight = new THREE.DirectionalLight(0xffd7a1, 3.1)
    keyLight.position.set(-2.5, 4, 3)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0x53dfff, 2.3)
    rimLight.position.set(2.7, 2.8, -2.5)
    scene.add(rimLight)
    const fillLight = new THREE.PointLight(0xff4c96, 1.15, 5)
    fillLight.position.set(-2, 1.6, -1.5)
    scene.add(fillLight)

    const rig = new THREE.Group()
    scene.add(rig)

    const plateMaterial = new THREE.MeshStandardMaterial({ color: 0x211d24, metalness: 0.32, roughness: 0.31 })
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.63, 0.09, 72), plateMaterial)
    plate.position.y = 0.08
    rig.add(plate)
    const plateRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.635, 0.012, 8, 80),
      new THREE.MeshStandardMaterial({ color: 0xe9b874, metalness: 0.65, roughness: 0.27 }),
    )
    plateRim.rotation.x = Math.PI / 2
    plateRim.position.y = 0.132
    rig.add(plateRim)
    const plateTop = new THREE.Mesh(
      new THREE.CircleGeometry(0.625, 72),
      new THREE.MeshStandardMaterial({ color: 0x33242a, metalness: 0.12, roughness: 0.62, side: THREE.DoubleSide }),
    )
    plateTop.rotation.x = -Math.PI / 2
    plateTop.position.y = 0.128
    rig.add(plateTop)

    const burnerMetal = new THREE.MeshStandardMaterial({ color: 0x28252c, metalness: 0.72, roughness: 0.28 })
    const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.13, 64), burnerMetal)
    burner.position.y = 0.185
    rig.add(burner)
    const burnerEdge = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.018, 8, 72),
      new THREE.MeshStandardMaterial({ color: 0xb87847, metalness: 0.62, roughness: 0.3, emissive: 0x7c2b19, emissiveIntensity: 0.5 }),
    )
    burnerEdge.rotation.x = Math.PI / 2
    burnerEdge.position.y = 0.25
    rig.add(burnerEdge)
    const heatGlow = new THREE.PointLight(0xff6b28, 1.9, 2.6)
    heatGlow.position.set(0, 0.22, 0.1)
    rig.add(heatGlow)

    const bamboo = new THREE.MeshStandardMaterial({ color: 0x9a633e, roughness: 0.82 })
    const bambooLight = new THREE.MeshStandardMaterial({ color: 0xc08b58, roughness: 0.68 })
    const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.465, 0.28, 72, 1, true), bamboo)
    basket.position.y = 0.39
    rig.add(basket)
    for (const y of [0.255, 0.35, 0.485]) {
      const weave = new THREE.Mesh(new THREE.TorusGeometry(y === 0.485 ? 0.5 : 0.48, 0.014, 8, 80), bambooLight)
      weave.rotation.x = Math.PI / 2
      weave.position.y = y
      rig.add(weave)
    }
    for (let i = 0; i < 24; i += 1) {
      const angle = i / 24 * Math.PI * 2
      const strip = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.235, 6), i % 3 === 0 ? bambooLight : bamboo)
      strip.position.set(Math.cos(angle) * 0.478, 0.39, Math.sin(angle) * 0.478)
      rig.add(strip)
    }
    const steamerTray = new THREE.Mesh(
      new THREE.CylinderGeometry(0.448, 0.448, 0.026, 72),
      new THREE.MeshStandardMaterial({ color: 0xd1a36d, roughness: 0.78 }),
    )
    steamerTray.position.y = 0.535
    rig.add(steamerTray)
    for (let i = 0; i < 13; i += 1) {
      const angle = i / 13 * Math.PI * 2
      const vent = new THREE.Mesh(
        new THREE.CircleGeometry(0.012, 10),
        new THREE.MeshBasicMaterial({ color: 0x754b36, transparent: true, opacity: 0.48 }),
      )
      vent.rotation.x = -Math.PI / 2
      vent.position.set(Math.cos(angle) * 0.4, 0.55, Math.sin(angle) * 0.4)
      rig.add(vent)
    }

    const lid = new THREE.Group()
    const lidDome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), bambooLight)
    lidDome.scale.y = 0.62
    lidDome.position.y = 0.035
    lid.add(lidDome)
    const lidRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.018, 8, 56), bamboo)
    lidRim.rotation.x = Math.PI / 2
    lidRim.position.y = 0.03
    lid.add(lidRim)
    const lidKnob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), burnerMetal)
    lidKnob.position.y = 0.2
    lid.add(lidKnob)
    lid.position.set(0.72, 0.17, -0.16)
    lid.rotation.z = -0.2
    lid.rotation.x = -0.14
    rig.add(lid)

    const sauceBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.115, 0.13, 40), burnerMetal)
    sauceBowl.position.set(-0.56, 0.22, 0.24)
    rig.add(sauceBowl)
    const sauce = new THREE.Mesh(
      new THREE.CircleGeometry(0.12, 40),
      new THREE.MeshStandardMaterial({ color: 0xb83331, roughness: 0.32, metalness: 0.04, emissive: 0x310606, emissiveIntensity: 0.18, side: THREE.DoubleSide }),
    )
    sauce.rotation.x = -Math.PI / 2
    sauce.position.set(-0.56, 0.29, 0.24)
    rig.add(sauce)
    const sauceRim = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.009, 6, 48), bambooLight)
    sauceRim.rotation.x = Math.PI / 2
    sauceRim.position.set(-0.56, 0.29, 0.24)
    rig.add(sauceRim)

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.47, 48),
      new THREE.MeshBasicMaterial({ color: 0x09060c, transparent: true, opacity: 0.38, depthWrite: false }),
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.139
    rig.add(shadow)

    const prepBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.055, 0.42),
      new THREE.MeshStandardMaterial({ color: 0x9c6744, roughness: 0.72 }),
    )
    prepBoard.position.set(-0.28, 0.17, 0.53)
    prepBoard.rotation.y = -0.08
    rig.add(prepBoard)
    for (let i = 0; i < 3; i += 1) {
      const grainLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.002, 0.004),
        new THREE.MeshBasicMaterial({ color: 0xd29b67, transparent: true, opacity: 0.42 }),
      )
      grainLine.position.set(-0.28, 0.199, 0.42 + i * 0.095)
      grainLine.rotation.y = -0.08
      rig.add(grainLine)
    }
    const flourDust = new THREE.Mesh(
      new THREE.CircleGeometry(0.18, 40),
      new THREE.MeshBasicMaterial({ color: 0xf1dfc6, transparent: true, opacity: 0.13, depthWrite: false }),
    )
    flourDust.rotation.x = -Math.PI / 2
    flourDust.position.set(-0.28, 0.201, 0.53)
    rig.add(flourDust)

    const rollingPin = new THREE.Group()
    const pinBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.4, 20),
      new THREE.MeshStandardMaterial({ color: 0xd4a16a, roughness: 0.48 }),
    )
    pinBody.rotation.z = Math.PI / 2
    rollingPin.add(pinBody)
    for (const side of [-1, 1]) {
      const pinHandle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.016, 0.11, 12),
        new THREE.MeshStandardMaterial({ color: 0x66412d, roughness: 0.55 }),
      )
      pinHandle.rotation.z = Math.PI / 2
      pinHandle.position.x = side * 0.25
      rollingPin.add(pinHandle)
    }
    rollingPin.position.set(-0.28, 0.265, 0.53)
    rollingPin.visible = false
    rig.add(rollingPin)

    const handMaterial = new THREE.MeshStandardMaterial({ color: 0xb97f66, roughness: 0.72 })
    const hands = [-1, 1].map((side) => {
      const hand = new THREE.Group()
      const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), handMaterial)
      palm.scale.set(0.067, 0.026, 0.048)
      hand.add(palm)
      for (let finger = 0; finger < 3; finger += 1) {
        const digit = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.047, 3, 7), handMaterial)
        digit.rotation.z = side * 0.22
        digit.position.set(-side * (0.032 + finger * 0.008), -0.003, -0.027 + finger * 0.026)
        hand.add(digit)
      }
      hand.position.set(-0.28 + side * 0.22, 0.28, 0.53)
      hand.rotation.y = side * -0.2
      rig.add(hand)
      return hand
    })

    const featuredMomo = new THREE.Group()
    featuredMomo.position.set(0, 0.57, 0)
    rig.add(featuredMomo)
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(1, 36, 24),
      new THREE.MeshStandardMaterial({ color: 0xe0c091, roughness: 0.74 }),
    )
    body.scale.set(0.135, 0.065, 0.12)
    body.position.y = 0.075
    featuredMomo.add(body)

    const filling = new THREE.Mesh(
      new THREE.SphereGeometry(1, 24, 18),
      new THREE.MeshStandardMaterial({ color: 0x9a492d, roughness: 0.88 }),
    )
    filling.scale.set(0.075, 0.025, 0.06)
    filling.position.y = 0.105
    featuredMomo.add(filling)

    const herbs = []
    const herbMaterial = new THREE.MeshStandardMaterial({ color: 0x76964b, roughness: 0.9 })
    const spiceMaterial = new THREE.MeshStandardMaterial({ color: 0xc88746, roughness: 0.8 })
    for (let i = 0; i < 13; i += 1) {
      const angle = i * 2.399
      const radius = 0.025 + (i % 4) * 0.021
      const herb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.013 + (i % 3) * 0.003, 0), i % 4 === 0 ? spiceMaterial : herbMaterial)
      herb.position.set(Math.cos(angle) * radius, 0.135 + (i % 3) * 0.002, Math.sin(angle) * radius)
      featuredMomo.add(herb)
      herbs.push(herb)
    }

    const radialSegments = 34
    const angularSegments = 84
    const positions = new Float32Array((radialSegments + 1) * (angularSegments + 1) * 3)
    const colors = new Float32Array((radialSegments + 1) * (angularSegments + 1) * 3)
    const indices = []
    for (let radial = 0; radial <= radialSegments; radial += 1) {
      for (let angular = 0; angular <= angularSegments; angular += 1) {
        const index = (radial * (angularSegments + 1) + angular) * 3
        const theta = angular / angularSegments * Math.PI * 2
        const grain = (Math.sin(theta * 17 + radial * 2.7) + Math.cos(theta * 29 - radial * 1.3)) * 0.012
        colors[index] = 0.92 + grain
        colors[index + 1] = 0.79 + grain
        colors[index + 2] = 0.61 + grain
        if (radial < radialSegments && angular < angularSegments) {
          const a = radial * (angularSegments + 1) + angular
          const b = a + angularSegments + 1
          indices.push(a, b, a + 1, b, b + 1, a + 1)
        }
      }
    }

    const skinGeometry = new THREE.BufferGeometry()
    skinGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    skinGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    skinGeometry.setIndex(indices)
    const skin = new THREE.Mesh(
      skinGeometry,
      new THREE.MeshStandardMaterial({ color: 0xf2d7ac, vertexColors: true, roughness: 0.86, side: THREE.DoubleSide }),
    )
    featuredMomo.add(skin)

    const drawSkin = (progress) => {
      const attribute = skinGeometry.attributes.position
      for (let radial = 0; radial <= radialSegments; radial += 1) {
        const t = radial / radialSegments
        const flatRadius = (1 - t) * 0.13
        const wrappedRadius = 0.13 * Math.cos(t * Math.PI * 0.5) + 0.003
        const wrappedHeight = 0.025 + 0.145 * Math.sin(t * Math.PI * 0.5)
        for (let angular = 0; angular <= angularSegments; angular += 1) {
          const theta = angular / angularSegments * Math.PI * 2
          const pleat = Math.sin(theta * 14 + t * 1.4) * 0.009 * progress * Math.sin(Math.PI * t)
          const ridge = Math.pow(Math.max(0, Math.cos(theta * 14 + t * 1.4)), 4) * 0.012 * progress * t
          const radius = flatRadius + (wrappedRadius - flatRadius) * progress + pleat + ridge
          const flatHeight = 0.025
          const y = flatHeight + (wrappedHeight - flatHeight) * progress + ridge * 0.85
          attribute.setXYZ(radial * (angularSegments + 1) + angular, Math.cos(theta) * radius, y, Math.sin(theta) * radius)
        }
      }
      attribute.needsUpdate = true
      skinGeometry.computeVertexNormals()
    }
    drawSkin(1)

    const momoGroups = [featuredMomo]
    const momoRing = [
      [-0.28, -0.12], [-0.28, 0.15], [0, 0.29], [0.28, 0.15], [0.28, -0.12], [0, -0.29],
    ]
    momoRing.forEach(([x, z]) => {
      const group = new THREE.Group()
      group.position.set(x, 0.57, z)
      group.scale.setScalar(0.82)
      const secondBody = body.clone()
      const secondSkin = skin.clone()
      group.add(secondBody, secondSkin)
      herbs.slice(0, 4).forEach((herb) => group.add(herb.clone()))
      group.visible = false
      rig.add(group)
      momoGroups.push(group)
    })

    const steamCount = 160
    const steamGeometry = new THREE.BufferGeometry()
    const steamPositions = new Float32Array(steamCount * 3)
    const steamSeeds = new Float32Array(steamCount)
    const steamSizes = new Float32Array(steamCount)
    for (let i = 0; i < steamCount; i += 1) {
      const angle = i * 2.399
      const radius = 0.035 + ((i * 7) % 19) / 100
      steamPositions[i * 3] = Math.cos(angle) * radius
      steamPositions[i * 3 + 1] = 0.56 + (i % 5) * 0.018
      steamPositions[i * 3 + 2] = Math.sin(angle) * radius
      steamSeeds[i] = (i * 0.61803398875) % 1
      steamSizes[i] = 0.58 + ((i * 11) % 13) / 20
    }
    steamGeometry.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3))
    steamGeometry.setAttribute('aSeed', new THREE.BufferAttribute(steamSeeds, 1))
    steamGeometry.setAttribute('aSize', new THREE.BufferAttribute(steamSizes, 1))
    const steamMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uStrength: { value: 0.22 } },
      vertexShader: `
        uniform float uTime;
        attribute float aSeed;
        attribute float aSize;
        varying float vOpacity;
        varying float vHeight;
        void main() {
          float life = fract(uTime * 0.085 + aSeed);
          vec3 p = position;
          p.y += life * 1.42;
          p.x += sin(uTime * 0.62 + aSeed * 23.0) * (0.025 + life * 0.15);
          p.z += cos(uTime * 0.54 + aSeed * 17.0) * (0.025 + life * 0.13);
          vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * viewPosition;
          gl_PointSize = aSize * (190.0 / max(1.0, -viewPosition.z));
          vHeight = life;
          vOpacity = smoothstep(0.0, 0.11, life) * (1.0 - smoothstep(0.76, 1.0, life)) * (0.48 + 0.24 * sin(life * 3.14159));
        }
      `,
      fragmentShader: `
        uniform float uStrength;
        varying float vOpacity;
        varying float vHeight;
        void main() {
          float radius = length(gl_PointCoord - vec2(0.5));
          float softEdge = 1.0 - smoothstep(0.08, 0.5, radius);
          float wisp = 0.88 + 0.12 * sin((gl_PointCoord.y + vHeight) * 15.0);
          vec3 steamTint = mix(vec3(0.68, 0.79, 0.87), vec3(1.0, 0.93, 0.83), vHeight);
          gl_FragColor = vec4(steamTint, softEdge * vOpacity * wisp * uStrength * 0.48);
        }
      `,
    })
    const steamCloud = new THREE.Points(steamGeometry, steamMaterial)
    rig.add(steamCloud)

    const condensationMaterial = new THREE.MeshStandardMaterial({ color: 0xb9d9dc, metalness: 0.18, roughness: 0.16, transparent: true, opacity: 0.56 })
    for (let i = 0; i < 18; i += 1) {
      const angle = i * 2.399
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.009 + (i % 3) * 0.002, 10, 8), condensationMaterial)
      drop.position.set(Math.cos(angle) * 0.493, 0.3 + (i % 5) * 0.038, Math.sin(angle) * 0.493)
      drop.scale.y = 1.55
      rig.add(drop)
    }
    const resize = () => {
      const width = Math.max(1, mount.clientWidth)
      const height = Math.max(1, mount.clientHeight)
      renderer.setPixelRatio(activePixelRatio)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    resize()
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(mount)
    } else {
      window.addEventListener('resize', resize)
    }

    let playbackStartedAt = 0
    let playing = false
    let fpsWindowStartedAt = 0
    let framesInFpsWindow = 0
    let lowFpsWindows = 0
    let highFpsWindows = 0
    let lastFoldProgress = -1
    const animate = (now) => {
      if (!playing) return
      if (!fpsWindowStartedAt) fpsWindowStartedAt = now
      framesInFpsWindow += 1
      if (now - fpsWindowStartedAt >= 1500) {
        const fps = framesInFpsWindow * 1000 / (now - fpsWindowStartedAt)
        fpsWindowStartedAt = now
        framesInFpsWindow = 0
        lowFpsWindows = fps < 50 ? lowFpsWindows + 1 : 0
        highFpsWindows = fps > 58 ? highFpsWindows + 1 : 0

        if (lowFpsWindows >= 1 && activePixelRatio > 1) {
          activePixelRatio = Math.max(1, activePixelRatio - 0.15)
          lowFpsWindows = 0
          resize()
        } else if (highFpsWindows >= 3 && activePixelRatio < maxPixelRatio) {
          activePixelRatio = Math.min(maxPixelRatio, activePixelRatio + 0.1)
          highFpsWindows = 0
          resize()
        }
      }
      const elapsed = (now - playbackStartedAt) / 1000
      const cycle = elapsed % 60
      const longCycle = elapsed / 60 * Math.PI * 2
      const smooth = (value) => {
        const clamped = Math.min(1, Math.max(0, value))
        return clamped * clamped * (3 - 2 * clamped)
      }
      const mix = (from, to, amount) => from + (to - from) * amount
      const setStage = (stage) => {
        if (mount.dataset.stage !== stage) mount.dataset.stage = stage
      }

      let foldProgress = 0
      if (cycle >= 14 && cycle < 27) foldProgress = smooth((cycle - 14) / 13)
      else if (cycle >= 27 && cycle < 58) foldProgress = 1
      if (Math.abs(foldProgress - lastFoldProgress) > 0.012) {
        drawSkin(foldProgress)
        lastFoldProgress = foldProgress
      }

      const knead = cycle < 6 ? Math.sin(cycle * 2.1) : 0
      const rolling = cycle >= 6 && cycle < 11 ? smooth((cycle - 6) / 1.2) * (1 - smooth((cycle - 9.8) / 1.2)) : 0
      const fillingReveal = cycle >= 11 && cycle < 15 ? smooth((cycle - 11) / 1.4) : cycle >= 15 && cycle < 58 ? 1 : 0
      body.scale.set(0.135 + (cycle < 11 ? 0.025 * rolling : 0), mix(0.014, 0.065, foldProgress) + Math.abs(knead) * 0.006, 0.12 + (cycle < 11 ? 0.025 * rolling : 0))
      body.position.y = 0.045 + foldProgress * 0.03 + Math.abs(knead) * 0.004
      filling.scale.set(0.075 * fillingReveal, 0.025 * fillingReveal, 0.06 * fillingReveal)
      filling.position.y = 0.05 + foldProgress * 0.014
      const herbReveal = cycle < 16 ? 0 : smooth((cycle - 16) / 4)
      herbs.forEach((herb) => herb.scale.setScalar(herbReveal))

      const prepPosition = { x: -0.28, y: 0.22, z: 0.53 }
      const flightStart = 27
      const flightEnd = 31
      let heroFlight = 0
      if (cycle >= flightStart && cycle < flightEnd) heroFlight = smooth((cycle - flightStart) / (flightEnd - flightStart))
      const returnToPrep = cycle >= 58 ? 1 : 0
      const heroPrepX = mix(prepPosition.x, 0, heroFlight)
      const heroPrepY = mix(prepPosition.y, 0.57, heroFlight) + (cycle >= flightStart && cycle < flightEnd ? Math.sin((cycle - flightStart) / (flightEnd - flightStart) * Math.PI) * 0.34 : 0)
      const heroPrepZ = mix(prepPosition.z, 0, heroFlight)
      featuredMomo.visible = cycle < 58
      featuredMomo.position.set(mix(heroPrepX, prepPosition.x, returnToPrep), mix(heroPrepY, prepPosition.y, returnToPrep), mix(heroPrepZ, prepPosition.z, returnToPrep))
      const isCooking = cycle >= flightStart && cycle < 58
      featuredMomo.scale.setScalar(isCooking ? 1 : 1.18)
      if (cycle >= 58) {
        const resetFold = 1 - smooth((cycle - 58) / 2)
        if (Math.abs(resetFold - lastFoldProgress) > 0.012) {
          drawSkin(resetFold)
          lastFoldProgress = resetFold
        }
      }

      const stage = cycle < 6 ? 'KNEAD THE DOUGH'
        : cycle < 11 ? 'ROLL IT THIN'
          : cycle < 14 ? 'ADD THE FILLING'
            : cycle < 27 ? 'FOLD EVERY PLEAT'
              : cycle < 38 ? 'INTO THE BASKET'
                : cycle < 47 ? 'SLOW-STEAMED'
                  : cycle < 58 ? 'READY TO SHARE' : 'STARTING FRESH'
      setStage(stage)

      rollingPin.visible = cycle >= 6 && cycle < 11
      rollingPin.position.x = -0.28 + Math.sin(Math.max(0, cycle - 6) * 2.7) * 0.12
      rollingPin.position.y = 0.255 + Math.abs(Math.sin(Math.max(0, cycle - 6) * 2.7)) * 0.018
      rollingPin.rotation.z = Math.PI / 2 + Math.sin(Math.max(0, cycle - 6) * 2.7) * 0.18
      hands.forEach((hand, index) => {
        const side = index === 0 ? -1 : 1
        const pressing = cycle < 6 ? Math.max(0, knead * side) * 0.055 : 0
        const fold = cycle >= 14 && cycle < 27 ? smooth((cycle - 14) / 13) : 0
        hand.visible = cycle < 29
        hand.position.set(-0.28 + side * (0.22 - fold * 0.105), 0.28 - pressing - rolling * 0.015, 0.53)
        hand.rotation.z = side * (-0.12 - fold * 0.35)
      })

      momoGroups.slice(1).forEach((group, index) => {
        const launchAt = 29 + index * 1.28
        const travel = cycle >= launchAt ? smooth((cycle - launchAt) / 1.45) : 0
        const target = momoRing[index]
        const arrives = cycle >= launchAt + 1.45
        group.visible = cycle >= launchAt && cycle < 58
        const arc = cycle >= launchAt && cycle < launchAt + 1.45
          ? Math.sin((cycle - launchAt) / 1.45 * Math.PI) * 0.3
          : 0
        const bounce = cycle >= 50 && cycle < 58 ? Math.max(0, Math.sin((cycle - 50) * 3.2 + index * 0.9)) * 0.055 : 0
        group.position.set(mix(prepPosition.x, target[0], travel), mix(prepPosition.y, 0.57, travel) + arc + bounce, mix(prepPosition.z, target[1], travel))
        group.rotation.z = cycle >= launchAt && cycle < launchAt + 1.45 ? Math.sin((cycle - launchAt) * 4.1) * 0.24 : 0
        group.scale.setScalar(0.82 * (cycle >= 56 ? 1 - smooth((cycle - 56) / 2) : 1))
        if (!arrives && cycle < launchAt) group.visible = false
      })

      const lidClose = cycle >= 38 && cycle < 42 ? smooth((cycle - 38) / 4) : cycle >= 42 && cycle < 47 ? 1 : cycle >= 47 && cycle < 51 ? 1 - smooth((cycle - 47) / 4) : 0
      lid.position.set(mix(0.72, 0, lidClose), mix(0.17, 0.52, lidClose), mix(-0.16, 0, lidClose))
      lid.rotation.z = mix(-0.2, 0, lidClose)
      lid.rotation.x = mix(-0.14, 0, lidClose)

      steamMaterial.uniforms.uTime.value = elapsed
      const steamRamp = cycle < 37 ? 0 : cycle < 40 ? mix(0, 1.1, smooth((cycle - 37) / 3)) : cycle < 52 ? 1.1 : cycle < 57 ? 1.1 + smooth((cycle - 52) / 5) * 0.55 : cycle < 58 ? 1.65 * (1 - smooth(cycle - 57)) : 0
      steamMaterial.uniforms.uStrength.value = steamRamp
      camera.position.set(2.15 + Math.sin(longCycle) * 0.12, 2.05 + Math.sin(longCycle * 2) * 0.035, 3 + Math.cos(longCycle) * 0.1)
      camera.lookAt(0.05, 0.47, 0)
      rig.rotation.y = Math.sin(longCycle) * 0.035
      rig.position.y = Math.sin(longCycle * 2) * 0.008
      heatGlow.intensity = 1.8 + Math.sin(elapsed * 1.25) * 0.28
      burnerEdge.material.emissiveIntensity = 0.36 + Math.sin(elapsed * 1.25) * 0.13
      condensationMaterial.opacity = 0.48 + Math.sin(elapsed * 0.8) * 0.08
      momoGroups.forEach((group, index) => {
        group.rotation.y = Math.sin(elapsed * 0.32 + index * 1.7) * 0.018
      })
      renderer.render(scene, camera)
      if (playing) frameId = window.requestAnimationFrame(animate)
    }

    startPlayback = () => {
      playbackStartedAt = performance.now()
      fpsWindowStartedAt = 0
      framesInFpsWindow = 0
      lowFpsWindows = 0
      highFpsWindows = 0
      if (!playing) {
        playing = true
        frameId = window.requestAnimationFrame(animate)
      }
    }
    pausePlayback = () => {
      playing = false
      if (frameId) window.cancelAnimationFrame(frameId)
      frameId = undefined
    }
    const handlePageVisibility = () => {
      if (document.hidden) {
        pausePlayback()
        pauseFallbackPlayback()
      } else if (visible) {
        if (mount.dataset.sceneReady === 'true') startPlayback()
        else startFallbackPlayback()
      }
    }
    document.addEventListener('visibilitychange', handlePageVisibility)
    if (visible) startPlayback()

      teardown = () => {
        pausePlayback()
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost)
        document.removeEventListener('visibilitychange', handlePageVisibility)
        resizeObserver?.disconnect()
        window.removeEventListener('resize', resize)
        skinGeometry.dispose()
        scene.traverse((object) => {
          if (object.geometry && object.geometry !== skinGeometry) object.geometry.dispose()
          if (object.material) {
            const materials = Array.isArray(object.material) ? object.material : [object.material]
            materials.forEach((material) => material.dispose())
          }
        })
        renderer.dispose()
        renderer.domElement.remove()
      }
    }

    if ('IntersectionObserver' in window) {
      sceneObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !visible) {
            visible = true
            if (mount.dataset.sceneReady === 'true') startPlayback()
            else if (mount.dataset.fallback === 'true') startFallbackPlayback()
            else void boot()
          } else if (!entry.isIntersecting && visible) {
            visible = false
            pausePlayback()
            pauseFallbackPlayback()
          }
        }
      })
      sceneObserver.observe(mount)
    } else {
      visible = true
      if (mount.dataset.fallback === 'true') startFallbackPlayback()
      else void boot()
    }

    return () => {
      disposed = true
      sceneObserver?.disconnect()
      teardown()
    }
  }, [])

  return (
    <div className="momo-fold-scene" ref={mountRef} role="img" aria-label="A continuous momo preparation animation: dough is kneaded and rolled, filled, hand-pleated, placed into a bamboo steamer, steamed and served">
      <div className="momo-prep-fallback" aria-hidden="true">
        <div className="fallback-prep-board" />
        <div className="fallback-dough"><i /></div>
        <div className="fallback-filling" />
        <div className="fallback-wrapper" />
        <div className="fallback-hand fallback-hand-left"><i /><i /><i /></div>
        <div className="fallback-hand fallback-hand-right"><i /><i /><i /></div>
        <div className="fallback-rolling-pin" />
        <div className="fallback-steamer">
          <div className="fallback-steamer-tray" />
          <div className="fallback-steamer-body" />
          <div className="fallback-basket-momos">
            <i /><i /><i /><i /><i /><i />
          </div>
        </div>
        <div className="fallback-lid" />
        <div className="fallback-steam"><i /><i /><i /><i /></div>
        <div className="fallback-fire" />
      </div>
      <span className="momo-scene-caption">HAND-PREPARED · STEAMED TO SHARE</span>
      <span className="momo-scene-glow" aria-hidden="true" />
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-mood-scene">
        <p className="footer-motto">Folded with feeling.<br /><em>Made for moments worth sharing.</em></p>
        <MomoFoldScene />
      </div>
      <div className="footer-main">
        <p className="footer-thought">Made to share.<br /><em>Made to remember.</em></p>
        <div className="creator-credit" aria-label="Creator credit">
          <img className="creator-credit-logo" src={publicAsset('tarshid-logo-cutout.png')} alt="Tarshid premium web design and motion graphics logo" loading="lazy" />
          <div className="creator-credit-copy">
            <span className="creator-credit-byline">CRAFTED BY</span>
            <strong className="creator-credit-name">[TARSHID]</strong>
          </div>
        </div>
        <a href="#home" className="back-to-top">Back to top <span>↑</span></a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Momomia. All rights reserved.</span>
      </div>
    </footer>
  )
}

function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    document.documentElement.classList.add('motion-observer-ready')

    const selector = 'h1, h2, h3, h4, p, a:not(.skip-link), button, strong, small, span:not(:empty), img.creator-credit-logo'
    const observed = new WeakSet()
    const entranceObserver = new IntersectionObserver((entries) => {
      const entering = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

      entries
        .filter((entry) => !entry.isIntersecting)
        .forEach((entry) => entry.target.classList.remove('text-motion-entered'))

      entering.forEach((entry, batchIndex) => {
        const element = entry.target
        const siblings = [...element.parentElement.children]
          .filter((sibling) => sibling.matches(selector) && !sibling.parentElement.closest(selector))
        const order = Math.max(0, siblings.indexOf(element))
        const delay = Math.max(Math.min(order, 4) * 34, Math.min(batchIndex, 5) * 22)
        element.style.setProperty('--text-enter-delay', `${delay}ms`)
        element.style.setProperty('--text-enter-yaw', '16deg')
        element.classList.add('text-motion-entered')
      })
    }, { threshold: 0.04, rootMargin: '0px' })

    const motionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const section = entry.target
        const wasVisible = section.classList.contains('motion-visible')

        if (entry.isIntersecting) {
          section.classList.add('motion-visible')
          if (!wasVisible) {
            section.classList.add('motion-restart')
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(() => section.classList.remove('motion-restart'))
            })
          }
        } else {
          section.classList.remove('motion-visible')
        }
      })
    }, { threshold: 0, rootMargin: '140px 0px 140px 0px' })

    document.querySelectorAll('.hero, #showcase, #story, .interlude, #menu, #contact, .site-footer')
      .forEach((section) => motionObserver.observe(section))

    const registerText = (element) => {
      if (!(element instanceof Element) || observed.has(element)) return
      if (element.closest('.footer-bottom')) return
      if (!element.matches(selector) || element.parentElement?.closest(selector)) return

      observed.add(element)
      element.classList.add('text-motion-target')
      if (getComputedStyle(element).display === 'inline') element.classList.add('text-motion-inline')
      entranceObserver.observe(element)
    }

    const registerTree = (root) => {
      if (!(root instanceof Element)) return
      registerText(root)
      root.querySelectorAll(selector).forEach(registerText)
    }

    registerTree(document.body)
    const changes = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(registerTree))
    })
    changes.observe(document.body, { childList: true, subtree: true })

    return () => {
      changes.disconnect()
      entranceObserver.disconnect()
      motionObserver.disconnect()
      document.documentElement.classList.remove('motion-observer-ready')
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Marquee />
        <StorySection />
        <Interlude />
        <MenuSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App

