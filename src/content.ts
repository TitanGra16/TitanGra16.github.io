export type Language = "it" | "en";

const git = "https://github.com/TitanGra16";
export const profile = git;
export const linkedin = "https://www.linkedin.com/in/giuseppe-maglione-cs";
export const email = "titangra.dev@gmail.com";

export const projects = [
  {
    title: "HAR Privacy Check",
    image: "har",
    tech: "TypeScript · Playwright · GitHub Actions",
    body: [
      "Ho scritto un controllo che trova email e token nei file HAR prima del commit, senza mostrare i dati sensibili.",
      "I built a check that flags emails and tokens in staged HAR files without displaying sensitive data.",
    ],
    repo: git + "/har-privacy-check",
    proof: git + "/har-privacy-check-demo/pull/1",
    action: ["Guarda il test", "See the test"],
  },
  {
    title: "Delivery Database",
    image: "delivery",
    tech: "MySQL · SQL · ER modelling",
    body: [
      "Ho progettato con il mio gruppo lo schema MySQL e le query per conservare i prezzi degli ordini anche quando cambia il menù.",
      "I helped design a MySQL schema and queries that keep past order totals correct even when menu prices change.",
    ],
    repo: git + "/delivery-database-project",
    proof:
      git +
      "/delivery-database-project/blob/Main/sql/01_schema/create_tables.sql",
    action: ["Esplora lo schema", "Explore the schema"],
  },
  {
    title: "FitSlot",
    image: "fitslot",
    tech: "PHP · MySQL · PHPUnit",
    body: [
      "Con tre colleghi ho sviluppato un gestionale per centri sportivi. Ho curato i pagamenti e i test contro i doppi addebiti.",
      "Three classmates and I built a sports centre management app. I handled payments and tests to prevent duplicate charges.",
    ],
    repo: git + "/Progetto_Agile",
    proof:
      git +
      "/Progetto_Agile/blob/Main/tests/Integration/PagamentoServiceIntegrationTest.php",
    action: ["Leggi il test", "Read the test"],
  },
  {
    title: "Simplex Tutor",
    image: "simplex",
    tech: "JavaScript · HTML · CSS",
    body: [
      "Ho creato uno strumento per seguire il simplesso passo dopo passo, con frazioni esatte e un grafico che mostra ogni pivot.",
      "I built a tool to explore the simplex method one step at a time, using exact fractions and plotting each pivot.",
    ],
    repo: git + "/simplex-tutor",
    proof: "https://titangra16.github.io/simplex-tutor/",
    action: ["Prova la demo", "Try the demo"],
  },
];
