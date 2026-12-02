export type Language = "it" | "en";

const git = "https://github.com/TitanGra16";
export const profile = git;
export const linkedin = "https://www.linkedin.com/in/giuseppe-maglione-cs";
export const email = "titangra.dev@gmail.com";

export const projects = [
  {
    title: "HAR Privacy Check",
    type: ["Strumenti di sviluppo", "Developer tools"],
    tech: "TypeScript · Playwright · GitHub Actions",
    body: [
      "Una registrazione HTTP usata nei test può contenere token o indirizzi email. Ho scritto un controllo che legge la copia preparata per il commit e segnala i campi sensibili senza mostrarne i valori.",
      "An HTTP recording used in tests can contain tokens or email addresses. I built a check that reads the copy staged for commit and flags sensitive fields without printing their values.",
    ],
    repo: git + "/har-privacy-check",
    proof: git + "/har-privacy-check-demo/pull/1",
    action: ["Guarda il test", "See the test"],
  },
  {
    title: "Delivery Database",
    type: ["Database relazionali", "Relational databases"],
    tech: "MySQL · SQL · ER modelling",
    body: [
      "Se cambia il prezzo di un piatto, il totale dei vecchi ordini deve restare corretto. In questo progetto di gruppo ho lavorato sul modello ER, sullo schema MySQL e sulle query che ricostruiscono i totali.",
      "When a dish changes price, past orders should still add up. In this team project I worked on the ER model, the MySQL schema and the queries that reconstruct order totals.",
    ],
    repo: git + "/delivery-database-project",
    proof:
      git +
      "/delivery-database-project/blob/Main/sql/01_schema/create_tables.sql",
    action: ["Esplora lo schema", "Explore the schema"],
  },
  {
    title: "FitSlot",
    type: ["Sviluppo backend", "Backend development"],
    tech: "PHP · MySQL · PHPUnit",
    body: [
      "Gestionale per un centro sportivo, sviluppato in un team universitario di quattro persone. Mi sono occupato della registrazione dei pagamenti e dei test che impediscono di pagare due volte lo stesso abbonamento.",
      "A sports centre management app built by a university team of four. I worked on recording payments and wrote tests to prevent a membership being paid for twice.",
    ],
    repo: git + "/Progetto_Agile",
    proof:
      git +
      "/Progetto_Agile/blob/Main/tests/Integration/PagamentoServiceIntegrationTest.php",
    action: ["Leggi il test", "Read the test"],
  },
  {
    title: "Simplex Tutor",
    type: ["Ricerca operativa", "Operations research"],
    tech: "JavaScript · HTML · CSS",
    body: [
      "Dopo aver risolto a mano gli esercizi sul simplesso, ho costruito uno strumento per seguire ogni pivot con frazioni esatte e vedere sul grafico come si arriva alla soluzione.",
      "After solving simplex exercises by hand, I built a tool to follow each pivot with exact fractions and see how a two-variable problem reaches its solution on a graph.",
    ],
    repo: git + "/simplex-tutor",
    proof: "https://titangra16.github.io/simplex-tutor/",
    action: ["Prova la demo", "Try the demo"],
  },
];
