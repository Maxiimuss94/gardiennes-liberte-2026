import Image from "next/image";
import Countdown from "./countdown";
import InstagramReel, { eventVideo } from "./components/InstagramReel";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Les+Groues+290+rue+de+la+Garenne+92000+Nanterre";

const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Les+Gardiennes+de+la+Libert%C3%A9+2026&dates=20260814T100000Z%2F20260814T220000Z&details=Une+femme+d%27aujourd%27hui+porte+la+m%C3%A9moire+d%27une+femme+d%27hier.&location=Les+Groues%2C+290+rue+de+la+Garenne%2C+92000+Nanterre";

const speakers = [
  {
    num: "01",
    name: "Cottecheese Pierre",
    role: "Auteure, conférencière et présidente de Fanm Eklere",
    figure: "Cécile Attiman Coidavid",
    figureDesc: "Prêtresse vodou de la cérémonie du Bois Caïman",
    image: "/images/cottecheese-pierre.jpeg",
  },
  {
    num: "02",
    name: "Daïna Mervilus",
    role: "Étudiante en ingénierie d’affaires et podcasteuse engagée",
    figure: "Suzanne Bel-Air",
    figureDesc: "Lieutenante et martyre de la résistance",
    image: "/images/daina-mervilus.jpeg",
  },
  {
    num: "03",
    name: "Jehyna Sahyeir Celestin",
    role: "Artiste et chercheuse",
    figure: "Victoria Montou",
    figureDesc: "Guerrière et protagoniste de la résistance",
    image: "/images/jehyna-sahyeir.jpeg",
  },
  {
    num: "04",
    name: "Kerish H. Roussel",
    role: "Politiste et présidente de PAC Social",
    figure: "Catherine Flon",
    figureDesc: "Couturière du drapeau de l’indépendance",
    image: "/images/kerish-roussel.jpeg",
  },
  {
    num: "05",
    name: "Kerline Morisseau",
    role: "Enseignante et présidente associative",
    figure: "Marie-Jeanne Lamartinière",
    figureDesc: "Guerrière de la Crête-à-Pierrot",
    image: "/images/kerline-morisseau.jpeg",
  },
  {
    num: "06",
    name: "Marie-Michelle Legrand",
    role: "Juriste en droits humains, designer et fondatrice de KISQUEYA",
    figure: "Marie-Claire Bonheur",
    figureDesc: "Soignante, protectrice et première impératrice d’Haïti",
    image: "/images/marie-michelle-legrand.jpeg",
  },
  {
    num: "07",
    name: "Vanessa Apollon",
    role: "Plasticienne, cheffe et fondatrice d’ARTPOLLON",
    figure: "Marie Sainte Dédée Bazile",
    figureDesc: "Gardienne de la mémoire de Dessalines",
    image: "/images/vanessa-appolon.jpeg",
  },
  {
    num: "08",
    name: "Vany Jean-Baptiste",
    role: "Infirmière et entrepreneure",
    figure: "Grann Guiton",
    figureDesc: "Initiatrice spirituelle et porteuse de mémoire",
    image: "/images/vany-jean-baptiste.jpeg",
  },
  {
    num: "09",
    name: "Woodshelle Comeau",
    role: "Entrepreneure culturelle et numérique, fondatrice de Bees Ayiti",
    figure: "Henriette Saint-Marc",
    figureDesc: "Espionne de la résistance",
    image: "/images/woodshelle-comeau.jpeg",
  },
] as const;

const programme = [
  {
    num: "01",
    time: "12:00",
    title: "Ouverture des portes",
    desc: "Accueil du public et découverte des espaces de l’événement.",
  },
  {
    num: "02",
    time: "TOUTE LA JOURNÉE",
    title: "Expositions & village associatif",
    desc: "Fanm Vanyan par BOSAL, exposants, associations et initiatives engagées.",
  },
  {
    num: "03",
    time: "EN CONTINU",
    title: "Espace enfants",
    desc: "Animations éducatives, jeux créatifs et moments de découverte avec Patricia Principal.",
  },
  {
    num: "04",
    time: "18:00",
    title: "Conférence — femmes d’hier, combats d’aujourd’hui",
    desc: "Neuf femmes prennent la parole en incarnant neuf figures féminines des luttes haïtiennes.",
  },
  {
    num: "05",
    time: "00:00",
    title: "Clôture de l’édition 2026",
    desc: "Fin d’une journée de mémoire, de dialogue et de transmission.",
  },
] as const;

const authors = [
  {
    num: "01",
    name: "Cottecheese Pierre",
    role: "Autrice",
    book: "Être mariée n’est pas le plan A",
    image: "/images/authors/cottecheese-pierre.jpeg",
    alt: "Cottecheese Pierre et son ouvrage Être mariée n’est pas le plan A",
  },
  {
    num: "02",
    name: "Mondy Methelus",
    role: "Auteur",
    book: "Haïti, le prix d’avoir brisé les chaînes",
    image: "/images/authors/mondy-methelus.jpeg",
    alt: "Mondy Methelus et son ouvrage Haïti, le prix d’avoir brisé les chaînes",
  },
  {
    num: "03",
    name: "Pierre Louis",
    role: "Auteur",
    book: "Vie spirituelle et initiatique serpentée",
    image: "/images/authors/pierre-louis.jpeg",
    alt: "Pierre Louis et son ouvrage Vie spirituelle et initiatique serpentée",
  },
  {
    num: "04",
    name: "Roberson Pierre",
    role: "Auteur",
    book: "J’ai vengé la race & Malouk",
    image: "/images/authors/roberson-pierre.jpeg",
    alt: "Roberson Pierre et ses ouvrages J’ai vengé la race et Malouk",
  },
  {
    num: "05",
    name: "Watson Germain",
    role: "Auteur",
    book: "Là où tout a commencé",
    image: "/images/authors/watson-germain.jpeg",
    alt: "Watson Germain et son ouvrage Là où tout a commencé",
  },
] as const;

const partners = [
  {
    name: "Safety Promo",
    image: "/images/partners/safety-promo.png",
    format: "wide",
    alt: "Logo de Safety Promo",
  },
  {
    name: "EvasHair",
    image: "/images/partners/evashair.webp",
    format: "wide",
    alt: "Logo d’EvasHair",
  },
  {
    name: "UNESCO — Délégation permanente d’Haïti",
    image: "/images/partners/unesco-haiti.webp",
    format: "tall",
    alt: "Logo de l’UNESCO — Délégation permanente d’Haïti",
  },
  {
    name: "HI",
    image: "/images/partners/hi.png",
    format: "square",
    alt: "Logo de HI",
  },
  {
    name: "BOSAL",
    image: "/images/partners/bosal.png",
    format: "square",
    alt: "Logo de l’association BOSAL",
  },
  {
    name: "Botanika",
    image: "/images/partners/botanika.jpeg",
    format: "wide",
    alt: "Logo de Botanika",
  },
  {
    name: "UNITY",
    image: "/images/partners/unity.jpeg",
    format: "wide",
    alt: "Logo de UNITY",
  },
  {
    name: "KJade Hair",
    image: "/images/partners/kjade-hair.jpeg",
    format: "square",
    alt: "Logo de KJade Hair",
  },
  {
    name: "DJ Jaypee Ayiti",
    image: "/images/partners/dj-jaypee-ayiti.jpeg",
    format: "square",
    alt: "Logo de DJ Jaypee Ayiti",
  },
  {
    name: "Yin & Yang Ka",
    image: "/images/partners/yin-yang-ka.jpeg",
    format: "wide",
    alt: "Logo de Yin & Yang Ka",
  },
  {
    name: "AAS — Accompagnement à l’Aide Sociale",
    image: "/images/partners/aas.jpeg",
    format: "wide",
    alt: "Logo de l’association AAS — Accompagnement à l’Aide Sociale",
  },
  {
    name: "Brum’Hair",
    image: "/images/partners/brum-hair.jpeg",
    format: "square",
    alt: "Logo de Brum’Hair",
  },
  {
    name: "Artpollon",
    image: "/images/partners/artpollon.jpeg",
    format: "square",
    alt: "Logo d’Artpollon",
  },
] as const;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#accueil">
        Aller au contenu
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <a
            className="logo"
            href="#accueil"
            aria-label="Les Gardiennes de la Liberté — accueil"
          >
            <span className="logo__sigle">LDC</span>
            <span className="logo__text">
              Les Gardiennes de
              <br />
              la Liberté
            </span>
          </a>

          <nav className="nav" aria-label="Navigation principale">
            <a href="#programme">Programme</a>
            <a href="#conference">Conférence</a>
            <a href="#auteurs">Auteurs</a>
            <a href="#fanm-vanyan">Exposition</a>
            <a href="#partenaires">Partenaires</a>
            <a href="#infos">Infos pratiques</a>
          </nav>

          <a
            className="btn btn--header"
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
          >
            Itinéraire
          </a>
        </div>
      </header>

      <main>
        <section id="accueil" className="hero">
          <div className="hero__noise" aria-hidden="true" />
          <div className="hero__circles" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__content">
              <p className="eyebrow eyebrow--gold">Édition 2026 · Nanterre</p>
              <h1 className="hero__title">
                <span className="hero__title-main">Les Gardiennes</span>
                <span className="hero__title-sub">de la Liberté</span>
              </h1>
              <blockquote className="hero__quote">
                Une femme d’aujourd’hui porte la mémoire d’une femme d’hier.
              </blockquote>
              <p className="hero__lead">
                Une journée culturelle et familiale pour célébrer les femmes de
                lutte, relier les mémoires et transmettre un héritage vivant.
              </p>
              <div className="hero__actions">
                <a className="btn btn--gold" href="#programme">
                  Découvrir le programme
                </a>
                <a
                  className="btn btn--ghost"
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ajouter à l’agenda
                </a>
              </div>
              <dl className="hero__meta">
                <div>
                  <dt>Date</dt>
                  <dd>Vendredi 14 août 2026</dd>
                </div>
                <div>
                  <dt>Horaires</dt>
                  <dd>12h — minuit</dd>
                </div>
                <div>
                  <dt>Lieu</dt>
                  <dd>Les Groues, Nanterre</dd>
                </div>
              </dl>
            </div>

            <div className="hero__collage" aria-hidden="true">
              <span className="hero__year">2026</span>
              <Image
                className="flyer flyer--a"
                src="/images/daina-mervilus.jpeg"
                alt=""
                width={940}
                height={788}
                priority
              />
              <Image
                className="flyer flyer--b"
                src="/images/cottecheese-pierre.jpeg"
                alt=""
                width={940}
                height={788}
                priority
              />
              <Image
                className="flyer flyer--c"
                src="/images/jehyna-sahyeir.jpeg"
                alt=""
                width={940}
                height={788}
              />
            </div>
          </div>
          <Countdown />
        </section>

        <section className="manifeste section">
          <div className="container manifeste__grid">
            <div>
              <p className="eyebrow">6 ans d’engagement · 235 ans de mémoire</p>
              <h2 className="section-title">
                Un héritage à transmettre, une parole à faire vivre.
              </h2>
            </div>
            <div className="manifeste__texts">
              <p>
                Les Gardiennes de la Liberté réunit histoire, culture et
                engagement citoyen autour de celles qui ont résisté, soigné,
                protégé, organisé et transmis.
              </p>
              <p>
                Cette édition fait dialoguer les figures féminines de l’histoire
                haïtienne avec les combats de femmes engagées aujourd’hui.
              </p>
            </div>
          </div>
        </section>

        <section id="video-presentation" className="video-section">
          <div className="video-section__circles" aria-hidden="true" />
          <div className="container video-grid">
            <div className="video-copy">
              <p className="video-kicker">Présentation · Édition 2026</p>
              <h2>L’événement en images.</h2>
              <div className="video-description">
                <p>
                  Découvrez l’esprit des Gardiennes de la Liberté : une journée
                  de mémoire, de culture, de rencontres et de transmission,
                  consacrée aux femmes qui ont participé aux luttes et à la
                  construction de l’histoire haïtienne.
                </p>
                <p>
                  Le 14 août 2026, artistes, autrices, auteurs, associations,
                  intervenantes et familles se réuniront à Nanterre pour faire
                  vivre cet héritage et créer de nouveaux espaces de dialogue.
                </p>
              </div>
              <a
                className="instagram-link"
                href={eventVideo.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Voir le Reel sur Instagram
              </a>
            </div>
            <InstagramReel />
          </div>
        </section>

        <section id="programme" className="programme section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Vendredi 14 août</p>
                <h2 className="section-title">Le programme de la journée</h2>
              </div>
              <p>
                Dès midi, explorez les expositions et les espaces associatifs,
                puis rejoignez la conférence à 18h.
              </p>
            </div>
            <ol className="programme__list">
              {programme.map((item) => (
                <li key={item.num} className="programme__item">
                  <span className="programme__num" aria-hidden="true">
                    {item.num}
                  </span>
                  <div className="programme__body">
                    <p className="programme__time">{item.time}</p>
                    <h3 className="programme__title">{item.title}</h3>
                    <p className="programme__desc">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="conference" className="conference section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Conférence · 18h</p>
                <h2 className="section-title">
                  Neuf femmes. Neuf mémoires. Un même élan de liberté.
                </h2>
              </div>
              <p>
                Chaque intervenante incarne une figure féminine des luttes
                haïtiennes et construit un pont entre son héritage et son propre
                engagement.
              </p>
            </div>

            <div className="speakers">
              {speakers.map((speaker) => (
                <article key={speaker.name} className="panel-card speaker-card">
                  <a
                    className="speaker-card__media"
                    href={speaker.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Voir le visuel de ${speaker.name}`}
                  >
                    <Image
                      src={speaker.image}
                      alt=""
                      width={940}
                      height={788}
                      sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw"
                    />
                    <span className="speaker-card__overlay">Voir le visuel</span>
                  </a>
                  <div className="panel-copy speaker-card__body">
                    <span className="panel-number" aria-hidden="true">
                      {speaker.num}
                    </span>
                    <h3 className="speaker-card__name">{speaker.name}</h3>
                    <p className="speaker-card__role">{speaker.role}</p>
                    <div className="memory-line" aria-hidden="true" />
                    <p className="speaker-card__label">Elle représente</p>
                    <h4 className="speaker-card__figure">{speaker.figure}</h4>
                    <p className="speaker-card__figure-desc">
                      {speaker.figureDesc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="auteurs" className="authors-section">
          <div className="container">
            <div className="authors-heading">
              <div>
                <p className="authors-kicker">
                  Rencontres littéraires · Auteurs &amp; exposants
                </p>
                <h2>Des voix, des livres, des mémoires.</h2>
              </div>
              <p className="authors-intro">
                Découvrez les auteurs présents lors de cette édition et les
                ouvrages qu’ils viendront présenter. À travers leurs récits,
                leurs recherches et leurs réflexions, ils prolongent le travail
                de mémoire, de transmission et de dialogue porté par
                l’événement.
              </p>
            </div>

            <div className="authors-grid">
              {authors.map((author) => (
                <article key={author.name} className="author-card">
                  <a
                    href={author.image}
                    target="_blank"
                    rel="noreferrer"
                    className="author-image"
                    aria-label={`Voir la présentation de ${author.name}`}
                  >
                    <Image
                      src={author.image}
                      alt={author.alt}
                      width={940}
                      height={788}
                      sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw"
                    />
                    <span>Voir la présentation</span>
                  </a>
                  <div className="author-copy">
                    <p className="author-number">{author.num}</p>
                    <h3>{author.name}</h3>
                    <p className="author-role">{author.role}</p>
                    <div className="author-divider" aria-hidden="true" />
                    <p className="book-label">Ouvrage présenté</p>
                    <h4>{author.book}</h4>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="fanm-vanyan" className="fanm section">
          <div className="fanm__circles" aria-hidden="true" />
          <div className="container fanm__grid">
            <div>
              <p className="eyebrow eyebrow--gold">
                Exposition · Association BOSAL
              </p>
              <h2 className="fanm__title">Fanm Vanyan</h2>
              <p className="fanm__subtitle">Femmes vaillantes</p>
            </div>
            <div className="fanm__content">
              <p>
                Une exposition consacrée aux femmes qui ont compté dans
                l’histoire d’Haïti, mais dont les parcours restent trop souvent
                tus, réduits ou relégués au second plan.
              </p>
              <p>
                De la résistance d’Anacaona aux combats de l’indépendance,
                l’exposition remet ces voix au centre du récit. Elle invite à
                regarder l’histoire autrement, à reconnaître la pluralité des
                engagements et à transmettre ces mémoires aux générations
                futures.
              </p>
              <ul className="fanm__pills">
                <li>Résister</li>
                <li>Se souvenir</li>
                <li>Transmettre</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="discover section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Une journée ouverte à toutes et tous</p>
                <h2 className="section-title">
                  Découvrir, rencontrer, partager
                </h2>
              </div>
              <p>
                Bien au-delà de la conférence, l’événement rassemble des acteurs
                culturels, associatifs et des familles autour d’espaces vivants.
              </p>
            </div>

            <div className="experience-grid discover__grid">
              <article className="experience-card discover-card discover-card--text">
                <span className="card-wordmark" aria-hidden="true">
                  Ensemble
                </span>
                <p className="eyebrow">Village engagé</p>
                <h3 className="discover-card__title">
                  Associations &amp; exposants
                </h3>
                <p>
                  Rencontrez des associations, artistes, entrepreneurs et
                  porteurs de projets venus présenter leurs actions, leurs
                  créations et leurs engagements.
                </p>
              </article>

              <article className="experience-card children-card discover-card discover-card--media">
                <div className="discover-card__copy">
                  <p className="eyebrow">Pour les plus jeunes</p>
                  <h3 className="discover-card__title">
                    Un espace enfants dédié
                  </h3>
                  <p>
                    Animations éducatives, jeux, activités créatives,
                    accompagnement des familles et moments de découverte.
                  </p>
                </div>
                <Image
                  className="discover-card__image"
                  src="/images/espace-enfants.jpeg"
                  alt="Espace enfants de l’événement Les Gardiennes de la Liberté"
                  width={940}
                  height={788}
                />
              </article>
            </div>
          </div>
        </section>

        <section id="partenaires" className="partners-section">
          <div className="container">
            <div className="partners-heading section-heading">
              <div>
                <p className="partners-kicker">Partenaires de l’édition 2026</p>
                <h2>Sponsors &amp; partenaires</h2>
              </div>
              <p className="partners-intro">
                Nous remercions les organisations, entreprises et associations
                qui accompagnent cette édition et contribuent à faire vivre ses
                valeurs de mémoire, de culture et de transmission.
              </p>
            </div>

            <ul className="partners-grid">
              {partners.map((partner) => (
                <li
                  key={partner.name}
                  className="partner-card"
                  data-format={partner.format}
                >
                  <div className="partner-logo-frame">
                    <Image
                      src={partner.image}
                      alt={partner.alt}
                      width={220}
                      height={140}
                    />
                  </div>
                  <p className="partner-name">{partner.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="infos" className="infos practical-section section">
          <div className="container practical-grid">
            <div className="practical-intro">
              <p className="eyebrow eyebrow--gold">Informations pratiques</p>
              <h2 className="section-title section-title--light">
                Rendez-vous à Nanterre
              </h2>
              <address className="infos__address">
                Les Groues
                <br />
                290 rue de la Garenne
                <br />
                92000 Nanterre
              </address>
            </div>

            <div className="practical-cards infos__blocks">
              <div>
                <h3>Quand</h3>
                <p>
                  Vendredi 14 août 2026
                  <br />
                  De 12h à minuit
                </p>
              </div>
              <div>
                <h3>Conférence</h3>
                <p>
                  À partir de 18h
                  <br />
                  Panel de neuf intervenantes
                </p>
              </div>
              <div>
                <h3>Contact</h3>
                <p>
                  <a href="tel:+33766547386">07 66 54 73 86</a>
                  <br />
                  Pour toute information
                </p>
              </div>
            </div>

            <div className="practical-actions infos__actions">
              <a
                className="btn btn--gold"
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
              >
                Ouvrir l’itinéraire
              </a>
              <a className="btn btn--ghost" href="tel:+33766547386">
                Appeler l’organisateur
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid site-footer__inner">
          <div>
            <p className="site-footer__brand">Les Gardiennes de la Liberté</p>
            <p className="site-footer__tagline">
              Édition 2026 · Mémoire, engagement, transmission.
            </p>
          </div>
          <p className="site-footer__credit">
            Une initiative de Lutte des Choisis, avec BOSAL et les structures
            partenaires de l’événement.
          </p>
          <a className="site-footer__top" href="#accueil">
            Retour en haut ↑
          </a>
        </div>
      </footer>
    </>
  );
}
