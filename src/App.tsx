import david from './images/david-slutsky.webp'
import volunteers from './images/volunteers.webp'
import naturals from './images/naturals.webp'
import foodDrive from './images/fill-the-truck.webp'
import truckloads from './images/truckloads.webp'
import amber from './images/amber-reed.webp'
import gameNight from './images/game-night.webp'
import playmat from './images/playmat.webp'
import groceries from './images/groceries.webp'
import pantryTeam from './images/pantry-team.webp'
import { useEffect, useState, useRef } from 'react'
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from 'react-router-dom'
import organizers from './images/Trevor-Isaac.webp'
import logo from './images/logo/PIFLogo.png'
import { team } from './team'
import prince from './images/prince.jpg'
import byars from './images/byars.jpg'
import crowd from './images/floor.webp'
import auction from './images/auction.webp'
import crew from './images/crew.webp'
import cameron from './images/cameron.webp'
import truck from './images/truck.webp'
import './App.css'

const highlights = [
  {
    src: crowd,
    alt: 'Collectors filling the Jones Center gym at Trade It Forward',
  },
  {
    src: auction,
    alt: 'Silent auction prizes and bid sheets overlooking the show floor',
  },
  { src: crew, alt: 'The Play It Forward crew at the Jones Center' },
  {
    src: cameron,
    alt: 'Volunteer Cameron with Drake Welch at Trade It Forward',
  },
  {
    src: truck,
    alt: 'A pickup truck filled with food donated at Trade It Forward',
  },
]

const foodTotal = '5,000'
const driveNews = 'https://www.5newsonline.com/article/news/local/outreach/nwa-nonprofit-play-it-forward-games-store-holiday-toys-food-drive/527-23344d62-5847-4f52-8e70-5cb44e6cb003'
const volunteerAlt = 'The Trade It Forward volunteers together in the Jones Center gym'

const photos = import.meta.glob('./images/{_DSC*,IMG_*}.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>
const photo = (id: number) =>
  photos[
    './images/' +
      (id > 1000 ? 'IMG_' + id : '_DSC' + String(id).padStart(4, '0')) +
      '.jpg'
  ]
const donation =
  'https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-13729'
const news =
  'https://www.5newsonline.com/video/news/nwa-trade-it-forward-event-fights-food-insecurity/527-ad169f22-618b-41aa-85fe-b4e4610f4180'
const email = 'drake@playitforwardnwa.com'
const paths = [
  ['/whoWeAre', 'Our Story'],
  ['/impact', 'Our Impact'],
  ['/events', 'Events'],
  ['/trade-it-forward', 'Trade It Forward'],
  ['/team', 'Our Team'],
  ['/contact', 'Contact'],
]
const slides: [number | string, string, string][] = [
  [
    3834,
    'Rogers Public Schools pantry',
    'Volunteers with boxes of donated groceries at the Rogers Public School District pantry',
  ],
  [
    77,
    'Trade It Forward • Springdale, AR',
    'Two collectors comparing cards across a table',
  ],
  [
    gameNight,
    'Riftbound Tournament at Gear Gaming',
    'Players gathered around card tables with a Play It Forward volunteer in front',
  ],
  [
    58,
    'The Jones Center • Springdale, AR',
    'The gym floor filled with vendor tables and visitors',
  ],
  [
    playmat,
    'Prizes at Final Boss Games',
    'Three players showing off their cards, a box of Riftbound boosters and a tournament playmat',
  ],
  [
    61,
    'The crew at Trade It Forward',
    'Three volunteers in blue shirts at the show',
  ],
  [crowd, 'On the show floor', highlights[0].alt],
  [131, 'Behind the tables', 'Volunteers sorting supplies at the show'],
]
function Wordmark() {
  return (
    <span className="logo">
      <img src={logo} alt="Play It Forward NWA home" />
      <img src={logo} alt="" />
    </span>
  )
}
function ShowDate() {
  return <p className="show-date">August 7–8, 2027 · Springdale, AR</p>
}
function Donate() {
  return (
    <a className="btn donate" href={donation} target="_blank" rel="noreferrer">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
      >
        <path d="M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z" />
      </svg>
      Donate
    </a>
  )
}
function Step({ dir, onClick }: { dir: number; onClick: () => void }) {
  return (
    <button
      className="step"
      aria-label={dir === 1 ? 'Next photo' : 'Previous photo'}
      onClick={onClick}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
      >
        <path d={dir === 1 ? 'M7 4L13 10 7 16' : 'M13 4L7 10 13 16'} />
      </svg>
    </button>
  )
}
function Snapshot() {
  const [i, set] = useState(0)
  const [id, title, alt] = slides[i]
  return (
    <div className="stack">
      <svg
        className="rays"
        viewBox="0 0 100 100"
        fill="#ffb70e"
        aria-hidden="true"
      >
        <path d="M10 61 19 1 33 4 20 64ZM33 70 74 12 86 24 41 76ZM50 84 96 65 99 79 51 93Z" />
      </svg>
      <figure>
        <img
          className="print"
          src={typeof id === 'number' ? photo(id) : id}
          alt={alt}
        />
        <figcaption>
          <span aria-live="polite">{title}</span>
          {[-1, 1].map((d) => (
            <Step
              key={d}
              dir={d}
              onClick={() => set((i + d + slides.length) % slides.length)}
            />
          ))}
        </figcaption>
      </figure>
    </div>
  )
}
function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>
            Play Local.
            <br />
            <em>
              Feed Local.
              <svg
                viewBox="0 0 400 24"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  fill="#ffc334"
                  d="M2 17Q166 -5 393 5L383 9 398 12Q170 10 7 24Z"
                />
              </svg>
            </em>
          </h1>
          <p>
            We bring people together around the hobbies they love to help put
            food on the table for kids and families across Northwest Arkansas.
          </p>
          <div className="actions">
            <Link className="btn" to="/events">
              Explore Events
            </Link>
            <Link className="underline" to="/whoWeAre">
              Our Story
            </Link>
          </div>
        </div>
        <Snapshot />
      </section>
      <section className="blue">
        <div className="wrap split">
          <img src={groceries} alt="Two people behind a game shop table piled with donated groceries" />
          <div>
            <h2>From the Card Table to the Pantry.</h2>
            <p>
              Together, our community has donated{' '}
              <strong>over {foodTotal} pounds of food</strong> to families
              across Northwest Arkansas.
            </p>
            <p>
              We partner with the Rogers Public School District, organize food
              and toy drives with local shops, and help neighbors recover after
              disasters.
            </p>
            <div className="actions impact-links">
              <Link to="/impact">See Our Impact</Link>
              <Donate />
            </div>
          </div>
        </div>
      </section>
      <section className="wrap split feature">
        <div>
          <div className="show-title">
            <h2>Trade It Forward&nbsp;2</h2>
          </div>
          <ShowDate />
          <p>
            Our first card show filled the Jones Center. This time, we’re
            getting together for two days. Bring your trade binder and join us
            in Springdale to help feed local families.
          </p>
          <Link className="btn" to="/trade-it-forward">
            Save the Date
          </Link>
        </div>
        <img src={photo(58)} alt={slides[3][2]} />
      </section>
    </>
  )
}
function Story() {
  return (
    <section className="wrap inner split">
      <div>
        <h1>It Started With a Phone Call.</h1>
        <p>
          Could a shared love of trading cards help feed kids in Northwest
          Arkansas? That question got Play It Forward started.
        </p>
        <p>
          For our founder, Drake Welch, it was personal. He knew what it felt
          like to grow up unsure where the next meal would come from.
        </p>
        <p>
          Think of the place you go after work or school where somebody knows
          your name. For a lot of us, that’s a game shop. We work with people in
          gathering places like these to organize food drives and fundraisers
          for local families.
        </p>
        <p>
          Our primary partner is the Rogers Public School District.{' '}
          <Link to="/impact">See where your donations go</Link>, from school
          pantry shelves to tornado relief in Siloam Springs.
        </p>
        <Link to="/team" className="btn">
          Meet Our Team
        </Link>
      </div>
      <img
        src={photo(61)}
        alt="Drake Welch with fellow volunteers at Trade It Forward"
      />
    </section>
  )
}
const facebook = 'https://www.facebook.com/profile.php?id=61588395566491'
const calendar =
  'data:text/calendar;charset=utf-8,' +
  encodeURIComponent(
    [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Play It Forward NWA//Events//EN',
      'BEGIN:VEVENT',
      'UID:trade-it-forward-2@playitforwardnwa.com',
      'DTSTAMP:20261216T000000Z',
      'DTSTART;VALUE=DATE:20270807',
      'DTEND;VALUE=DATE:20270809',
      'SUMMARY:Trade It Forward 2',
      'LOCATION:Springdale AR',
      'URL:' + facebook,
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n'),
  )
function Upcoming({ main = false }: { main?: boolean }) {
  const Heading = main ? 'h1' : 'h2'
  return (
    <div className="upcoming">
      <div className="show-title">
        <Heading>Trade It Forward&nbsp;2</Heading>
      </div>
      <ShowDate />
      <p>
        Bring your binder, find a trade and help feed local families. Our second
        card show runs all weekend, Saturday and Sunday.
      </p>
      <div className="actions">
        <a className="btn" download="Trade-It-Forward-2.ics" href={calendar}>
          Add to Calendar
        </a>
        {main ? (
          <a target="_blank" rel="noreferrer" href={facebook}>
            Updates on Facebook
          </a>
        ) : (
          <Link to="/trade-it-forward">Show Details</Link>
        )}
      </div>
    </div>
  )
}
const events = [
  [
    'Dec 5',
    'Gifts & Rifts',
    'Gear Gaming, Fayetteville',
    'Riftbound players brought donations for Operation: Stuff It NWA to cover their tournament entry.',
  ],
  [
    'Nov–Dec',
    'Operation: Stuff It NWA',
    'Northwest Arkansas',
    'From November 1 through December 12, local shops collected food and toys for Rogers Public Schools, Arkansas Children’s Northwest and the Boys & Girls Club of Benton County.',
  ],
  [
    'Aug 8',
    'Trade It Forward',
    'The Jones Center, Springdale',
    'A free card show with trading, local vendors and a silent auction supporting local schools.',
  ],
  [
    'Jun 19',
    'Play It Forward at Naturals Stadium',
    'Naturals Ball Park',
    'A night at the ballpark to bring local baseball fans into the effort to fight hunger.',
  ],
  [
    'Jun 6–13',
    'Fill the Truck Food Drive',
    'Gear Gaming, Fayetteville',
    'A food drive for local schools and hunger relief organizations.',
  ],
  [
    'Jun 13',
    'cEDH: Win a Tropical Island',
    'Gear Gaming, Fayetteville',
    'A competitive Magic tournament with a Tropical Island card as the grand prize.',
  ],
  [
    'May 24',
    'Cube for a Cause',
    'Final Boss Games, Springdale',
    'An all-day Magic draft with lunch at the shop.',
  ],
  [
    'Mar 21',
    'Riftbound Charity Win-a-Box',
    'Final Boss Games, Springdale',
    'Final Boss Games hosted a charity Riftbound tournament with 41 players on the roster.',
  ],
]
function Events() {
  return (
    <section className="wrap inner">
      <h1>Events</h1>
      <Upcoming />
      <p>
        Want to host an event in your neighborhood?{' '}
        <Link to="/contact">Get in touch.</Link>
      </p>
      <h2>2026 Archive</h2>
      {events.map(([date, name, where, desc]) => (
        <details key={name}>
          <summary>
            <b>{date}</b>
            <strong>{name}</strong>
            <span>{where}</span>
          </summary>
          <p>
            {desc}{' '}
            {name === 'Trade It Forward' && (
              <Link to="/trade-it-forward">View the Gallery</Link>
            )}
          </p>
          {name === 'Operation: Stuff It NWA' && (
            <a href={driveNews} target="_blank" rel="noreferrer">Read the 5NEWS Story</a>
          )}
          {name === 'Play It Forward at Naturals Stadium' && (
            <img className="archive-photo" loading="lazy" src={naturals} alt="Two volunteers at the Play It Forward table at the ballpark" />
          )}
          {name === 'Fill the Truck Food Drive' && (
            <img className="archive-photo" loading="lazy" src={foodDrive} alt="The Gear Gaming food drive crew with a cart stacked high with groceries" />
          )}
        </details>
      ))}
    </section>
  )
}
const captions = [
  'Vendor cases lined up along the aisle',
  'A view between display cases',
  'A wide view of the trade show',
  'Volunteers in blue',
  'A visitor at the show',
  'A collector looking down at the table',
  'A trade at the card table',
  'Visitors browsing vendor tables',
  'Collectors talking',
  'Graded cards',
  'Cards in protective cases',
  'Eevee on display',
  'A busy row of vendors',
  'A collector inspecting a card',
  'A giant Eevee among visitors',
  'Volunteer on the show floor',
  'A collector examining cards',
  'A visitor leaning over the case',
  'A straw hat at the display',
  'A crowd at the vendor tables',
  'Browsing a glass case',
  'Collectors shoulder to shoulder',
  'A vendor banner',
  'Poké-Zombie booth',
  'Karp Season booth',
  'Vendor signage',
  'Trade and sale banner',
  'Games Explosion banner',
  'Loot Goblin booth',
  'A banner overlooking the gym',
  'Visitors at a display case',
  'Items arranged on a table',
  'Volunteers working behind the tables',
]
function Trade() {
  const items = [
    ...highlights,
    { src: volunteers, alt: volunteerAlt },
    ...Object.keys(photos)
      .filter((p) => p.includes('_DSC'))
      .sort()
      .map((path, n) => ({ src: photos[path], alt: captions[n] })),
  ]
  const [i, set] = useState(0)
  const ref = useRef<HTMLDialogElement>(null)
  function step(d: number) {
    set((n) => (n + d + items.length) % items.length)
  }
  return (
    <section className="wrap inner">
      <Upcoming main />
      <h2>Our First Show</h2>
      <p className="show-date">August 8, 2026 · Springdale, AR</p>
      <p>
        Collectors and vendors took over the Jones Center for a free day of
        trading cards, door prizes and a silent auction to help feed local kids.
      </p>
      <a className="btn" href={news} target="_blank" rel="noreferrer">
        Watch the 5NEWS Story
      </a>
      <h2>2026 Photo Gallery</h2>
      <div className="gallery">
        {items.map(({ src, alt }, n) => (
          <button
            key={src}
            onClick={() => {
              set(n)
              ref.current?.showModal()
            }}
          >
            <img loading="lazy" src={src} alt={alt} />
          </button>
        ))}
      </div>
      <dialog
        aria-label="Show photos"
        ref={ref}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <button className="close" onClick={() => ref.current?.close()}>
          Close ×
        </button>
        <img src={items[i].src} alt={items[i].alt} />
        <div className="controls">
          <Step dir={-1} onClick={() => step(-1)} />
          <span aria-live="polite">
            {i + 1} / {items.length}
          </span>
          <Step dir={1} onClick={() => step(1)} />
        </div>
      </dialog>
    </section>
  )
}
function Impact() {
  return (
    <article className="impact">
      <section className="wrap split feature impact-lead">
        <div>
          <h1>
            <span>Over {foodTotal}</span> Pounds of Food Donated
          </h1>
          <p>
            A few cans at a game shop, a bag of groceries at a tournament.
            Together, those donations help stock pantry shelves for local
            families.
          </p>
          <div className="actions impact-links">
            <Donate />
            <Link to="/events">Explore Events</Link>
          </div>
        </div>
        <figure>
          <img src={truckloads} alt="Volunteers gathered beside pickup trucks loaded with donated food" />
          <figcaption>3,113 pounds of food in one collection</figcaption>
        </figure>
      </section>
      <section className="blue">
        <div className="wrap split">
          <div>
            <h2>Supporting Local Students</h2>
            <p>
              The <strong>Rogers Public School District</strong> is our primary
              partner. We deliver groceries collected at community events to the
              district pantry, helping keep its shelves stocked for students and
              their families.
            </p>
          </div>
          <div>
            <img
              src={pantryTeam}
              alt="The Rogers Public School District pantry team with a cart of donated food"
            />
            <p className="note">
              At the Rogers Public School District pantry
            </p>
          </div>
        </div>
        <div className="wrap outreach">
          <section>
            <h2>Siloam Springs Tornado Relief</h2>
            <p>
              When a tornado hit Siloam Springs, our community was in the middle
              of a food drive. We set aside part of the collection and donated
              it to help families in Siloam Springs as they began to recover.
            </p>
          </section>
          <section>
            <h2>Operation: Stuff It NWA</h2>
            <p>
              From November through December 2026, neighbors dropped off food
              and toys at local shops. We donated toys from the drive to the{' '}
              <strong>Boys &amp; Girls Club of Benton County</strong> for kids
              in our community.
            </p>
            <p><a href={driveNews} target="_blank" rel="noreferrer">Read the 5NEWS Story</a></p>
          </section>
        </div>
      </section>
      <section className="wrap split feature">
        <img src={truck} alt={highlights[4].alt} />
        <div>
          <h2>From Binders to Grocery Bags</h2>
          <p>
            In August 2026, collectors filled the Jones Center for Trade It
            Forward. They brought enough food to fill the bed of a pickup truck.
            A silent auction at the show supported local schools.
          </p>
          <div className="actions impact-links">
            <Link to="/trade-it-forward">See the 2026 Show</Link>
            <a href={news} target="_blank" rel="noreferrer">
              Watch on 5NEWS
            </a>
          </div>
        </div>
      </section>
      <section className="wrap honors">
        <h2>Community Member of the Year</h2>
        <p>
          Meet the people our community recognized in 2026 for helping
          feed our neighbors.
        </p>
        <div className="award-grid">
          {[
            [photo(4247), 'Adrian McCranie', 'Community Member of the Year'],
            [byars, 'Michael Byars', 'Finalist'],
            [prince, 'Michael Prince', 'Finalist'],
            [amber, 'Amber Reed', 'Finalist'],
            [david, 'David Slutsky', 'Finalist'],
          ].map(([image, name, title]) => (
            <div key={name}>
              {image ? (
                <img src={image} alt={name + ' with their ' + (title === 'Finalist' ? 'certificate' : 'award')} loading="lazy" />
              ) : (
                <div className="pending-photo">Image Coming Soon</div>
              )}
              <h3>{name}</h3>
              <span>{title}</span>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
function Team() {
  const [profile, select] = useState(team[0])
  const bio = useRef<HTMLDialogElement>(null)

  return (
    <section className="wrap inner">
      <h1>Meet the Team</h1>
      <p>
        We’re a group of friends, hobbyists, and Northwest Arkansas locals who
        believe the communities we build around our hobbies can do a little more
        good in the world.
      </p>
      <div className="portraits">
        {team.map((person) => (
          <button
            key={person.name}
            aria-haspopup="dialog"
            onClick={() => {
              select(person)
              bio.current?.showModal()
              bio.current?.scrollTo(0, 0)
            }}
          >
            <img src={person.portrait} alt="" />
            <strong>{person.name}</strong>
            <span>{person.role}</span>
            <span className="readbio">Read Bio</span>
          </button>
        ))}
      </div>
      <dialog
        ref={bio}
        className="biography"
        aria-labelledby="member-name"
        onClick={(event) => {
          if (event.target !== event.currentTarget) return
          const rect = event.currentTarget.getBoundingClientRect()
          if (
            event.clientX < rect.left ||
            event.clientX >= rect.right ||
            event.clientY < rect.top ||
            event.clientY >= rect.bottom
          )
            event.currentTarget.close()
        }}
      >
        <div className="bio-controls">
          <button className="close" onClick={() => bio.current?.close()}>
            Close ×
          </button>
        </div>
        <h2 id="member-name">{profile.name}</h2>
        <strong>{profile.role}</strong>
        {profile.bio.split('\n\n').map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </dialog>
      <section className="volunteer" aria-labelledby="volunteer-title">
        <h2 id="volunteer-title">Our Volunteers</h2>
        <p>To everyone who gave their time to make our first Trade It Forward happen at the Jones Center, thank you.</p>
        <img className="volunteer-group" loading="lazy" src={volunteers} alt={volunteerAlt} />
        <div className="split">
        <figure>
          <img src={cameron} alt={highlights[3].alt} />
          <figcaption>Cameron and Drake at Trade It Forward</figcaption>
        </figure>
        <div>
          <h3>Want to Lend a Hand?</h3>
          <p>
            Cameron volunteered at our first Trade It Forward and has offered to
            help at future events. We’re grateful to have him on the team.
          </p>
          <p>
            If you’d like to join Cameron and the crew at our next event, reach out to Drake.
          </p>
          <Link className="btn" to="/contact">
            Become a Volunteer
          </Link>
        </div>
        </div>
      </section>
      <img
        className="group"
        src={photo(7064)}
        alt="Play It Forward NWA receiving a Community Impact Award in Rogers"
      />
      <Link to="/impact">Meet Our 2026 Community Honorees</Link>
    </section>
  )
}
function Contact() {
  return (
    <section className="wrap inner split">
      <div>
        <h1>Let’s Talk.</h1>
        <p>
          Have an idea for a fundraiser? Want to volunteer or help sponsor a
          show? Reach out to Drake at <a href={'mailto:' + email}>{email}</a>.
        </p>
      </div>
      <img
        className="organizers"
        src={organizers}
        alt="Trevor Smith and Isaac Hass at Trade It Forward"
      />
    </section>
  )
}
function Shell() {
  const { pathname } = useLocation()
  const [open, toggle] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title =
      (paths.find(([url]) => url === pathname)?.[1] || 'Home') +
      ' | Play It Forward NWA'
  }, [pathname])
  return (
    <>
      <header>
        <div className="wrap bar">
          <Link to="/" onClick={() => toggle(false)}>
            <Wordmark />
          </Link>
          <nav className={open ? 'open' : ''}>
            {paths.map(([url, label]) => (
              <NavLink key={url} to={url} onClick={() => toggle(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Donate />
          <button
            className="menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/impact" element={<Impact />} />
          <Route path="/events" element={<Events />} />
          <Route path="/trade-it-forward" element={<Trade />} />
          <Route path="/team" element={<Team />} />
          <Route path="/whoWeAre" element={<Story />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer>
        <div className="wrap bar">
          <Link to="/">
            <Wordmark />
          </Link>
          <span>
            © {new Date().getFullYear()} Play It Forward NWA · 501(c)(3)
            nonprofit
          </span>
          <Link to="/contact">Volunteer or Partner With Us</Link>
        </div>
      </footer>
    </>
  )
}
export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  )
}
