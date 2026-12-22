import { email, linkedin, profile, projects, type Language } from "./content";
import Icon from "./components/Icon";
import Scene from "./components/Scene";
import Study from "./components/Study";

export default function App({ lang }: { lang: Language }) {
  const it = lang === "it";
  const l = it ? 0 : 1;
  const t = (italian: string, english: string) => (it ? italian : english);
  const linked = (label: string, url: string, project?: string) => (
    <a
      className="text-link"
      href={url}
      aria-label={project ? `${label} · ${project}` : undefined}
    >
      {label} <Icon name="arrow" />
    </a>
  );

  return (
    <>
      <a className="skip" href="#main-content">
        {t("Vai al contenuto", "Skip to content")}
      </a>
      <header id="home">
        <div className="wrap mast">
          <a
            className="brand"
            href="#home"
            aria-label="TitanGra16 · Giuseppe Maglione"
          >
            <img src="/gamepad.svg" width="42" height="28" alt="" />
            <span>
              TitanGra<span>16</span>
            </span>
          </a>
          <nav
            id="nav"
            aria-label={t("Navigazione principale", "Main navigation")}
          >
            <a href="#projects">{t("Progetti", "Projects")}</a>
            <a href="#about">{t("Chi sono", "About me")}</a>
            <a href="#contact">{t("Contatti", "Contact")}</a>
          </nav>
          <div className="controls">
            <div
              className="language"
              role="group"
              aria-label={t("Lingua", "Language")}
            >
              <a
                aria-current={it ? "page" : undefined}
                href="/"
                hrefLang="it"
                lang="it"
                aria-label="IT · Italiano"
              >
                IT
              </a>
              <span aria-hidden="true">/</span>
              <a
                aria-current={it ? undefined : "page"}
                href="/en/"
                hrefLang="en"
                lang="en"
                aria-label="EN · English"
              >
                EN
              </a>
            </div>
            <button
              type="button"
              className="sound-toggle"
              aria-pressed="false"
              aria-label={t("Effetti sonori", "Sound effects")}
              title={t("Effetti sonori", "Sound effects")}
              hidden
            >
              <Icon name="mute" />
              <Icon name="sound" />
            </button>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded="false"
              aria-controls="nav"
              aria-label="Menu"
              hidden
            >
              <Icon name="menu" />
              <Icon name="close" />
            </button>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="name">
          <div className="wrap">
            <div className="intro">
              <p className="availability">
                <Icon name="heart" />
                {t(
                  "Disponibile per tirocini e ruoli junior",
                  "Open to internships and junior roles",
                )}
              </p>
              <h1 id="name">
                <b className="ln">Giuseppe</b>
                <br />
                <span className="ln">Maglione</span>
                <i aria-hidden="true" />
              </h1>
              <p className="lede">
                {t(
                  "Studio Informatica all’Università dell’Aquila. Mi occupo di backend, database relazionali e strumenti per sviluppatori.",
                  "I study Computer Science at the University of L’Aquila. I build backends, relational databases and developer tools.",
                )}
              </p>
              <div className="actions">
                <a className="button primary" href="#projects">
                  {t("Vedi i progetti", "View projects")} <Icon name="down" />
                </a>
                <a className="button" href={profile}>
                  <Icon name="github" /> GitHub
                </a>
              </div>
            </div>
          </div>
          <Scene lang={lang} />
        </section>
        <section id="projects" className="wrap work" aria-labelledby="progetti">
          <div className="section-head">
            <h2 id="progetti">
              <Icon name="folder" />
              {t("Progetti selezionati", "Selected projects")}
            </h2>
            {linked(
              t("Tutti su GitHub", "All on GitHub"),
              profile + "?tab=repositories",
            )}
          </div>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.title}>
                <a
                  className="project-link"
                  href={p.repo}
                  aria-label={`${p.title} · GitHub`}
                >
                  <div className="preview">
                    <img
                      width="640"
                      height="360"
                      src={`/projects/${p.image}.webp`}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <h3>
                    {p.title} <Icon name="arrow" />
                  </h3>
                </a>
                <p>{p.body[l]}</p>
                <small>{p.tech}</small>
                <div className="links">
                  {linked(p.action[l], p.proof, p.title)}
                  {linked(t("Codice", "Source"), p.repo, p.title)}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          className="wrap about"
          id="about"
          aria-labelledby="about-title"
        >
          <div id="process">
            <h2 id="about-title">
              <Icon name="user" />
              {t("Chi sono", "About me")}
            </h2>
            <p className="about-lead">
              {t(
                "Come fa un ordine a ricordare il prezzo di ieri? Cosa succede se un pagamento arriva due volte?",
                "How does an order remember yesterday’s price? What happens if a payment arrives twice?",
              )}
            </p>
            <p>
              {t(
                "Studio Informatica all’Università dell’Aquila. Mi piace partire da domande come queste e tradurle in schemi, query e test.",
                "I study Computer Science at the University of L’Aquila. I like starting with questions like these and turning them into schemas, queries and tests.",
              )}
            </p>
            <p>
              {t(
                "Nei progetti personali costruisco gli strumenti che mi mancano mentre studio o programmo. È così che sono nati Simplex Tutor e un piccolo telecomando web per il tasto Home della mia PS3.",
                "My personal projects are tools I wish I’d had while studying or coding. That’s how I came up with Simplex Tutor and a small web remote for the Home button on my PS3.",
              )}
            </p>
            {linked(
              "PS3 Home Button Helper",
              "https://titangra16.github.io/ps3-home-button-helper/",
            )}
          </div>
          <Study lang={lang} />
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <div className="wrap contact">
            <div>
              <h2 id="contact-title">
                <Icon name="mail" />
                {t("Scrivimi", "Get in touch")}
              </h2>
              <p>
                {t(
                  "Cerco un tirocinio o un ruolo junior nello sviluppo software, all’Aquila o da remoto. Mi fa piacere anche confrontarmi su un progetto.",
                  "I’m looking for an internship or junior software role in L’Aquila or remotely. I’m also happy to exchange ideas about a project.",
                )}
              </p>
            </div>
            <div className="contact-links">
              {linked(email, "mailto:" + email)}
              {linked("LinkedIn", linkedin)}
              {linked("GitHub", profile)}
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>Giuseppe Maglione · TitanGra16</span>
        <a href="#home">
          {t("Torna su", "Back to top")} <Icon name="down" />
        </a>
      </footer>
    </>
  );
}
