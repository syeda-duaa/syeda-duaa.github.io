export const SITE = {
  name: 'Syeda Dua Bukhari',
  displayName: 'Dua Bukhari',
  role: 'ML Engineer & NLP Researcher',
  tagline: 'Honest metrics. Shipped systems.',
  email: 'syedaduaabukhari@gmail.com',
  location: 'Dera Ismail Khan, Khyber Pakhtunkhwa, Pakistan (UTC+5)',
  locationShort: 'Dera Ismail Khan, PK (UTC+5)',
  availability: 'Open to ML internships and junior roles — remote or Pakistan-based.',
} as const;

export const LINKS = {
  github: 'https://github.com/syeda-duaa',
  huggingface: 'https://huggingface.co/Aimysky',
  linkedin: 'https://www.linkedin.com/in/syeda-duaa-bukhari-783911352/',
  medium: 'https://medium.com/@syedaduaabukhari',
  fraudRepo: 'https://github.com/syeda-duaa/fraud-detection',
  fraudCostCsv:
    'https://github.com/syeda-duaa/fraud-detection/blob/main/cost_sensitivity_results.csv',
  fraudShapDir: 'https://github.com/syeda-duaa/fraud-detection/tree/main/models',
  fraudDockerfile: 'https://github.com/syeda-duaa/fraud-detection/blob/main/Dockerfile',
  fraudReadme: 'https://github.com/syeda-duaa/fraud-detection#readme',
  guardherRepo: 'https://github.com/syeda-duaa/guardher-pakistan',
  agrisenseRepo: 'https://github.com/Huzaifah-Imran/AgriSense',
  esp32Repo: 'https://github.com/muhammaddaniyal0020/ESP32-Smart-Lighting',
  nasaPower: 'https://power.larc.nasa.gov/',
  certsDrive: 'https://drive.google.com/drive/folders/10K4SmvzTlzLtbftIfRb__IZ3V-TyG8wK',
  offersDrive: 'https://drive.google.com/drive/folders/1WYrrT4B6rplRVuvRW_DyWcIot7oyLAqO',
  awsVerify:
    'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_XuNwWXJdfys28y8w8_1742412100927_completion_certificate.pdf',
  cvPdf: '/Syeda_Dua_Bukhari_CV.pdf',
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an absolute-from-root public path with the deploy base. */
export const withBase = (path: string): string =>
  `${base}${path.startsWith('/') ? path : `/${path}`}`;

export const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Research', href: '/research' },
  { label: 'Tools', href: '/tools/' },
  { label: 'Credentials', href: '/credentials' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Small utilities that live outside the Astro app, as static pages under /tools/. */
export const TOOLS = [
  {
    name: 'GuardHer Pakistan',
    href: '/tools/guardher/',
    kind: 'case study',
    blurb: 'Route-safety scoring for women commuters. 11 features, 3 routes ranked per trip.',
  },
  {
    name: 'Weather lookup',
    href: '/tools/weather/',
    kind: 'live',
    blurb: 'Current conditions for any city. Open-Meteo in the browser, no API key.',
  },
  {
    name: 'Password generator',
    href: '/tools/password-generator/',
    kind: 'live',
    blurb: 'Exact-length passwords from the OS CSPRNG. Entropy readout included.',
  },
  {
    name: 'Chatroom',
    href: '/tools/chatroom/',
    kind: 'write-up',
    blurb: 'Flask + Socket.IO broadcast room. Architecture and the limits it accepts.',
  },
  {
    name: 'Voice assistant',
    href: '/tools/voice-assistant/',
    kind: 'write-up',
    blurb: 'Speech in, action out. Where keyword dispatch breaks down.',
  },
] as const;

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Project {
  slug: string;
  /** Short label for breadcrumbs. */
  short: string;
  title: string;
  kicker: string;
  stack: string;
  cardBlurb: string;
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'fraud-detection',
    short: 'Fraud detection',
    title: 'The one-line bug that quietly halved my model',
    kicker: '01 · Applied ML · Solo build',
    stack: 'IEEE-CIS · LightGBM · SHAP · FastAPI · Docker · MLflow · pytest',
    cardBlurb:
      "Only ~3.5% of transactions are fraud, so I optimized AUC-PR, not ROC, and validated through time — random splits leak the future. Then my AUC-PR sat at 0.2538 and I couldn't explain why: LightGBM was early-stopping on logloss, not AUC. Training halted at round 1 while the logs looked healthy. Setting `metric=\"auc\"` moved the best iteration to round 288 and AUC-PR to 0.5216 — more than double. SHAP then showed my engineered `card1_amt_mean` outranking all 439 of Vesta's own features.",
    links: [
      { label: 'REPO ↗', href: LINKS.fraudRepo, external: true },
      { label: 'SHAP PLOTS ↗', href: LINKS.fraudShapDir, external: true },
      { label: 'DOCKERFILE ↗', href: LINKS.fraudDockerfile, external: true },
      { label: 'COST CSV ↗', href: LINKS.fraudCostCsv, external: true },
    ],
  },
  {
    slug: 'guardher-pakistan',
    short: 'GuardHer Pakistan',
    title: 'Safety scores with the uncertainty left in',
    kicker: '02 · ML for good · Solo build',
    stack: 'Streamlit · scikit-learn Random Forest · Folium · geopy',
    cardBlurb:
      "A route-safety app for women commuters: pick a start, a destination and a time of day, and it scores three candidate routes 0–100 (A–F) with a Random Forest over 11 features — distance to police, hospitals and bus stops, incident density at 500 m / 1 km, time-of-day and isolation. The honest part: it's trained on synthetic incident data, and the app says so on every screen. Decision support, not a guarantee — sourcing real incident data is the next milestone.",
    links: [{ label: 'REPO ↗', href: LINKS.guardherRepo, external: true }],
  },
  {
    slug: 'agrisense',
    short: 'AgriSense',
    title: "Will this crop grow here? Ask NASA's climate data.",
    kicker: '03 · NASA Space Apps Challenge 2026 · Team AEONIX',
    stack: 'CrewAI multi-agent system · NASA POWER API · Flet · Ollama on a free Kaggle GPU',
    cardBlurb:
      "Enter a place and a crop; a crew of AI agents geocodes the location, pulls daily NASA POWER agroclimatology — temperature, rainfall, solar radiation, soil moisture — and returns a suitability verdict with alternative crops, while a live feed shows every agent's reasoning in real time. Runs on a hosted model or a self-hosted Ollama backend tunneled from a free Kaggle GPU — the whole stack can cost $0.",
    links: [
      { label: 'TEAM REPO ↗', href: LINKS.agrisenseRepo, external: true },
      { label: 'NASA POWER ↗', href: LINKS.nasaPower, external: true },
    ],
  },
  {
    slug: 'esp32-smart-lighting',
    short: 'ESP32 smart lighting',
    title: 'Four lights, a browser, no cloud',
    kicker: 'IoT · Team project with Muhammad Daniyal',
    stack: 'ESP32 · MQTT · local network · login authentication',
    cardBlurb:
      'Control up to 4 lights from a web browser on the local network — no internet or app install needed — with a login so only the owner can operate it.',
    links: [{ label: 'TEAM REPO ↗', href: LINKS.esp32Repo, external: true }],
  },
  {
    slug: 'weather-detector',
    short: 'Weather detector',
    title: 'Weather for any city, in real time',
    kicker: 'Web · Solo build · First API integration',
    stack: 'HTML · CSS · JavaScript · live weather API',
    cardBlurb:
      'Real-time weather for any city via a live weather API — dynamic icons, conditions and temperature. My first API-integration project; responsive by design.',
    links: [{ label: 'ON LINKEDIN ↗', href: LINKS.linkedin, external: true }],
  },
];

/** Next-project pager order (spec: Fraud → GuardHer → AgriSense → Fraud). */
export const PAGER_NEXT: Record<string, string> = {
  'fraud-detection': 'guardher-pakistan',
  'guardher-pakistan': 'agrisense',
  'agrisense': 'fraud-detection',
  'esp32-smart-lighting': 'weather-detector',
  'weather-detector': 'fraud-detection',
};
