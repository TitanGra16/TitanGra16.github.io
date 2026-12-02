import { email, linkedin, profile, projects, type Language } from "./content";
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
      {label} <span className="out-arrow" aria-hidden="true" />
    </a>
  );

  return (
    <>
      <a className="skip" href="#main-content">
        {t("Vai al contenuto", "Skip to content")}
      </a>
      <header id="home">
        <div className="wrap mast">
          <a className="brand" href="#home">
            <img
              className="monogram"
              src="/touch-icon.png"
              width="36"
              height="36"
              alt=""
            />
            <span>Giuseppe Maglione</span>
          </a>
          <nav aria-label={t("Navigazione principale", "Main navigation")}>
            <a href="#projects">{t("Progetti", "Work")}</a>
            <a href="#about">{t("Profilo", "About")}</a>
            <a href="#contact">{t("Contatti", "Contact")}</a>
          </nav>
          <div className="language" aria-label={t("Lingua", "Language")}>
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
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="wrap hero" aria-labelledby="name">
          <div className="intro">
            <p className="kicker">
              <i aria-hidden="true" />{" "}
              {t("Portfolio personale", "Personal portfolio")}
            </p>
            <h1 id="name">
              Giuseppe
              <br />
              Maglione<span>.</span>
            </h1>
            <p className="lede">
              {t(
                "Studio Informatica all’Università dell’Aquila. Mi interessano il backend, i database relazionali e gli strumenti che semplificano il lavoro di chi scrive codice.",
                "I study Computer Science at the University of L’Aquila. I’m interested in backend development, relational databases and tools that make developers’ work easier.",
              )}
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                {t("Esplora i progetti", "Explore my work")}{" "}
                <span aria-hidden="true">↓</span>
              </a>
              {linked("GitHub", profile)}
            </div>
            <p className="availability">
              <i aria-hidden="true" />
              {t(
                "Disponibile per tirocini e ruoli junior",
                "Open to internships and junior roles",
              )}
            </p>
          </div>
          <Study lang={lang} />
        </section>
        <section id="projects" className="work">
          <div className="wrap">
            <div className="section-head">
              <h2>
                {t("Progetti selezionati", "Selected work")}
                <em>.</em>
              </h2>
              {linked(
                t("Tutti su GitHub", "All on GitHub"),
                profile + "?tab=repositories",
              )}
            </div>
            <div className="projects">
              {projects.map((p, i) => (
                <article
                  key={p.title}
                  className={i < 2 ? "featured" : "compact"}
                >
                  {i < 2 && (
                    <div
                      className={"preview " + (i === 0 ? "terminal" : "schema")}
                      aria-hidden="true"
                    >
                      {i === 0 ? (
                        <div className="terminal-window">
                          <div className="window-title">
                            <b>›_</b> har-privacy-check
                          </div>
                          <code>$ npm run check:index</code>
                          <div className="terminal-row">
                            <span>synthetic fixture</span>
                            <strong>2 findings</strong>
                          </div>
                          <div className="terminal-row">
                            <span>clean fixture</span>
                            <strong>✓ passed</strong>
                          </div>
                        </div>
                      ) : (
                        <div className="tables">
                          <div>
                            <b>ORDINE</b>
                            <span>id_ordine</span>
                          </div>
                          <i />
                          <div>
                            <b>RIGA_ORDINE</b>
                            <span>id_ordine</span>
                            <span>
                              {t("prezzo applicato", "price charged")}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="project-copy">
                    <p className="meta">{p.type[l]}</p>
                    <h3>{p.title}</h3>
                    <p>{p.body[l]}</p>
                    <small>{p.tech}</small>
                    <div className="links">
                      {linked(p.action[l], p.proof, p.title)}
                      {linked(t("Codice", "Source"), p.repo, p.title)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap about" id="about">
          <div>
            <p className="kicker">
              <i /> {t("Profilo", "About")}
            </p>
            <h2>
              {t("Dal corso al codice", "From class to code")}
              <em>.</em>
            </h2>
          </div>
          <div id="process">
            <p className="about-lead">
              {t(
                "Mi piace partire da una domanda concreta. Come fa un ordine a ricordare il prezzo di ieri? Cosa succede se un pagamento arriva due volte?",
                "I like starting with a concrete question. How does an order remember yesterday’s price? What happens if a payment arrives twice?",
              )}
            </p>
            <p>
              {t(
                "All’università traduco queste domande in schemi, query e test. Nei progetti personali parto spesso da una piccola difficoltà incontrata studiando o programmando, poi costruisco qualcosa che avrei voluto avere a disposizione.",
                "At university I turn those questions into schemas, queries and tests. My personal projects often start with something I find awkward while studying or coding. Then I build the tool I wish I’d had.",
              )}
            </p>
            <p>
              {t(
                "È così che sono nati Simplex Tutor e un piccolo telecomando web per il tasto Home della mia PS3.",
                "That’s how Simplex Tutor started, as well as a small web remote for the Home button on my PS3.",
              )}
            </p>
            {linked(
              "PS3 Home Button Helper",
              "https://titangra16.github.io/ps3-home-button-helper/",
            )}
          </div>
        </section>
        <section id="contact">
          <div className="wrap contact">
            <div>
              <p className="kicker">
                <i />
                {t("Contatti", "Contact")}
              </p>
              <h2>
                {t("Scrivimi", "Get in touch")}
                <em>.</em>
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
        <a href="#home">{t("Torna su", "Back to top")} ↑</a>
      </footer>
    </>
  );
}
