// All site copy lives here. Edit this file to update the portfolio.
// Style rules: plain language, no em dashes, no client/employer/people names.

export const profile = {
  name: 'Glenn',
  title: 'Full-Stack Web Developer',
  tagline:
    'I build the backend that keeps online stores running: multi-tenant data, search, payments, logistics and the webhooks that tie them together.',
  location: 'Taiwan market focus',
  // Put a photo in /public (for example /public/photo.jpg) and set the path here.
  photo: '',
  about: [
    'Full-stack web developer, strongest on the PHP and Laravel backend.',
    'Team lead on a 3-person e-commerce engineering team inside a larger dev organization.',
    'Years of hands-on work with the Duda website platform, Taiwan payment and logistics providers, and multi-tenant Firebase and Firestore architecture.',
    'I like spike-first planning, clear failure logging and writing things down so the next person does not have to guess.',
  ],
  highlights: [
    { value: '7', label: 'featured projects' },
    { value: '100k+', label: 'products backfilled into search' },
    { value: '4', label: 'checkout flows shipped' },
    { value: '3', label: 'devs on my team' },
  ],
}

export const links = [
  { label: 'GitHub', href: 'https://github.com/GlennJoseph' },
  // Add more when ready, for example:
  // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  // { label: 'Email', href: 'mailto:you@example.com' },
]

export const skills = [
  {
    group: 'Languages and frameworks',
    items: ['PHP', 'Laravel', 'Composer', 'JavaScript', 'jQuery', 'HTML', 'CSS', 'Node.js', 'Next.js'],
  },
  {
    group: 'Data and search',
    items: [
      'Firestore',
      'Firebase Realtime Database',
      'Firebase Auth',
      'Firebase Storage',
      'Airtable',
      'Typesense',
    ],
  },
  {
    group: 'Cloud and infrastructure',
    items: [
      'Google App Engine',
      'Cloud Run',
      'Secret Manager',
      'Cloud Scheduler',
      'Linux (LAMP)',
      'Windows (XAMPP)',
      'Gitea',
      'Bitwarden',
    ],
  },
  {
    group: 'Integrations',
    items: [
      'ECPay',
      'NewebPay',
      'LINE Pay',
      'Stripe',
      'Duda APIs',
      'Perplexity API',
      'Affiliate webhooks',
      'Google Geocoding',
    ],
  },
  {
    group: 'Tools and practices',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'ngrok',
      'Webhook design',
      'Idempotency',
      'Failure logging',
    ],
  },
]

export const projects = [
  {
    id: 'ecommerce-platform',
    title: 'Multi-tenant headless e-commerce platform',
    subtitle: 'Taiwan market',
    role: 'Backend lead',
    featured: true,
    stack: ['Laravel', 'PHP', 'Firestore', 'Typesense', 'Google Cloud', 'Next.js', 'ECPay'],
    problem:
      'Merchants needed a shared platform with their own catalog, orders, checkout and local delivery options, plus fast search over hundreds of thousands of products.',
    highlights: [
      'Designed a multi-tenant Firestore structure: each merchant is a tenant with products, variant subcollections, inventory, orders, coupons, shipping and payment settings.',
      'Built search on Typesense with a shared multi-tenant index, Chinese-language support, a mandatory tenant filter guard and zero-downtime schema changes.',
      'Ran platform-wide backfills across hundreds of thousands of products with throttling and resume support.',
      'Rewrote the product list endpoint on top of search while keeping the API contract, so the frontend needed no changes.',
      'Built delivery-first checkout covering four flows: store pickup or home delivery, each with cash on delivery or prepay.',
      'Integrated ECPay logistics: checksum signing, store selection, idempotent order creation and status webhooks that update order state.',
      'Moved invoicing into a provider-based system so merchants can run several invoice providers at once.',
      'Added configurable order notification emails with merchant and customer defaults.',
      'Extracted aggregate pricing and stock fields into a service, fixing falsy-zero and partial update bugs.',
    ],
    decisions: [
      'Tenant filter is enforced server-side on every search, never trusted from the client.',
      'Aliased collections let the search schema change without downtime.',
      'Kept the existing API contract during the search rewrite to avoid a coordinated frontend release.',
    ],
  },
  {
    id: 'hosting-dashboard',
    title: 'Hosting dashboard with billing automation',
    subtitle: 'Stripe driven site publishing',
    role: 'Backend automation developer',
    featured: true,
    stack: ['PHP', 'Stripe', 'Firebase RTDB', 'Firebase Auth', 'Airtable', 'Duda APIs'],
    problem:
      'Payments, site publishing and records lived in different systems, and when one step failed it was hard to tell which one or to recover the order.',
    highlights: [
      'Stripe checkout and invoice webhooks trigger site publishing and database updates.',
      'Added step-level failure logging with a stage field so broken steps are easy to query.',
      'Built a rerun tool for failed order postings, sourcing data from Airtable because payment events expire.',
      'Fixed a country-prefix bug where a parent account product code was applied to a member order in another country.',
      'Handled regional tax rules, including Taiwan tax-inclusive pricing.',
    ],
    decisions: [
      'Log the failing stage, not just the error, so support can filter by where things broke.',
      'Recovery reads from the durable record (Airtable), not from short-lived payment events.',
    ],
  },
  {
    id: 'payment-gateway-app',
    title: 'Embedded payment gateway app',
    subtitle: 'For a website builder checkout',
    role: 'Developer',
    featured: true,
    stack: ['PHP', 'JavaScript', 'Duda app framework', 'ECPay', 'LINE Pay'],
    problem:
      'The website builder native checkout did not support the payment methods Taiwan shoppers expect.',
    highlights: [
      'Built an app that enables ECPay embedded checkout and LINE Pay on the platform native ecommerce checkout.',
      'Debugged the ATM payment flow and redirect behavior tied to specific payment types.',
      'Worked through Laravel route ordering and PHP redirect handling for gateway callbacks.',
      'Implemented encrypted payload handling for logistics responses.',
    ],
    decisions: [
      'Store callback state server-side and rebuild it on return, since vendors can truncate callback URLs.',
    ],
  },
  {
    id: 'widget-library',
    title: 'Reusable storefront widget library',
    subtitle: 'Cart, product and checkout widgets',
    role: 'Developer and architect',
    featured: false,
    stack: ['JavaScript', 'jQuery', 'CSS', 'Widget API'],
    problem:
      'Storefront widgets had grown one at a time and duplicated a lot of logic across client sites.',
    highlights: [
      'Built cart, featured products, product details and related products widgets.',
      'Proposed a shared core plugin to cut duplicated logic and merge overlapping widgets.',
      'Split checkout into buyer and recipient information with delivery-specific fields.',
      'Audited widgets across 11 client sites to find hidden obsolete widgets without full API access.',
    ],
    decisions: ['One shared core instead of copy-pasted helpers in every widget.'],
  },
  {
    id: 'dealer-locator',
    title: 'Dealer locator and quote request system',
    subtitle: 'Furniture brand website',
    role: 'Full-stack developer',
    featured: false,
    stack: ['JavaScript', 'jQuery', 'PHP', 'PHPMailer', 'Google Geocoding', 'Slick.js'],
    problem:
      'Visitors needed to find a nearby dealer and send a quote request for several products in one go.',
    highlights: [
      'Dealer finder using pre-geocoded locations and Haversine distance, with the chosen dealer saved in sessionStorage.',
      'Quote cart in localStorage with a header dropdown, quantity controls and removal.',
      'Styled HTML email submission over SMTP with a confirmation popup.',
      'Product image slider with mobile fixes for center mode width bugs.',
    ],
    decisions: [
      'Geocoding goes through the PHP backend, since the API key cannot be restricted by referrer.',
      'Frontend validation is the main gate, backend validation stays as an API safeguard.',
    ],
  },
  {
    id: 'ai-product-copy',
    title: 'AI product copy generation service',
    subtitle: 'Stateless API on Cloud Run',
    role: 'Lead developer',
    featured: true,
    stack: ['Node.js', 'Cloud Run', 'Secret Manager', 'Perplexity API', 'Postman'],
    problem:
      'Product copy was written with tooling that had no export and no API, so it could not be automated.',
    highlights: [
      'Receives product data as JSON, calls an LLM with reconstructed prompts and returns strict JSON: heading, short copy, long copy and disclaimers.',
      'Started with a feasibility spike: minimal Cloud Run service, secrets wiring, one real call, then checked the output format.',
      'Versioned prompt files and a regression suite built from known failure cases.',
      'Calls run in about 4 seconds and cost a fraction of a cent each.',
      'My first Node.js and Google Cloud project, delivered with a spike-first approach.',
    ],
    decisions: [
      'Planned in nine phases with go/no-go checkpoints.',
      'Scope kept to the API layer only.',
    ],
  },
  {
    id: 'holiday-datepicker',
    title: 'Holiday-aware date picker',
    subtitle: 'Booking and delivery dates',
    role: 'Developer',
    featured: false,
    stack: ['Flatpickr', 'PHP', 'Airtable', 'localStorage'],
    problem: 'Customers could pick delivery or booking dates that fell on holidays.',
    highlights: [
      'Disables holidays using data from Airtable through a PHP intermediary.',
      'Caches the list in localStorage with a time-to-live to cut requests.',
      'Extended the holiday dataset through 2036.',
    ],
    decisions: ['PHP sits in front of Airtable so the API key never reaches the browser.'],
  },
]

export const smallerWork = [
  'Analyzed about 100 support tickets to find why developers get pulled in, and proposed a cleaner intake process.',
  'Audited Laravel file upload limits across PHP, web server and framework validation layers.',
  'Fixed Traditional Chinese character encoding issues.',
  'Set up Google Cloud Scheduler cron jobs.',
  'Translated and analyzed a 30-page member registration flow document for a software proposal.',
  'Set up a Linux dev machine with shared peripherals, DNS fixes and PHP extension troubleshooting.',
]

export const lessons = [
  {
    title: 'Fetch, then merge nested Firestore maps',
    body: 'Updating a nested map without reading it first overwrites sibling keys. Read, merge, then write.',
    tag: 'Firestore',
  },
  {
    title: '0 is a real value',
    body: 'PHP ?? keeps 0, so a price of 0 slips through. Price checks need an explicit > 0.',
    tag: 'PHP',
  },
  {
    title: 'No case-insensitive queries',
    body: 'Firestore cannot match case-insensitively on the server. Store a lowercase copy of the field.',
    tag: 'Firestore',
  },
  {
    title: 'Vendors truncate callback URLs',
    body: 'Payment providers can cut long return URLs without warning. Keep state server-side and rebuild it on return.',
    tag: 'Payments',
  },
  {
    title: 'Proxying can break hosted pages',
    body: 'Serving a vendor hosted page through your own server can break its assets. Link to their domain directly.',
    tag: 'Payments',
  },
  {
    title: 'Catch \\Throwable, not just \\Exception',
    body: 'Calling an undefined method is a fatal Error, which catch (\\Exception) misses.',
    tag: 'PHP',
  },
  {
    title: 'Check composer install first',
    body: 'A deploy that skipped composer install can look exactly like a config problem.',
    tag: 'Deploys',
  },
  {
    title: 'Throttle bulk search imports',
    body: 'Large imports can starve a shared search server. Pause between pages and make the job resumable.',
    tag: 'Search',
  },
]
