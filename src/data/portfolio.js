// All site copy lives here. Edit this file to update the portfolio.
// Style rules: plain language, no em dashes, no client/employer/people names.

export const profile = {
  name: 'Glenn',
  title: 'Building things for the web',
  tagline:
    'I\'m a Full-Stack Web Developer with over 6 years of experience who builds reliable, clean, and modern website solutions.',
  location: 'Taiwan market focus',
  // Files in /public are served from the site root, so /public/idsquare.png is '/idsquare.png'.
  photo: '/idsquare.png',
  // Put the PDF in /public with this exact name.
  resume: '/resume-deleon-2027.pdf',
  email: 'glennjosephdl@gmail.com',
  journey: [
    { years: '2021 - 2026', role: 'Web Developer Supervisor', note: 'Leading the dev team, integrations and harder technical work.' },
    { years: '2020 - 2021', role: 'Web Developer', note: 'Custom workarounds on the Duda platform with HTML, CSS, JS, jQuery and PHP.' },
    { years: '2019 - 2020', role: 'Web Designer', note: 'Website mock-ups and logos in Photoshop, then building the sites in Duda.' },
    { years: '2014 - 2018', role: 'BS Computer Science', note: 'Batangas State University' },
  ],
  about: [
    'I like spike-first planning, clear failure logging and writing things down so the next person does not have to guess.',
    'Years of hands-on work as a Full-Stack Web Developer with the Duda website platform, Taiwan payment and logistics providers, multi-tenant Firebase and Firestore architecture, and various API integrations.',
    'I also have a background in web design from creating website mock-ups and logos in Adobe Photoshop.',
  ],
  // Small label/value tiles at the bottom of the About card.
  facts: [
    { label: 'Experience', value: '6+ years' },
    { label: 'Focus', value: 'Web Development' },
    { label: 'Stack', value: 'Full-Stack' },
    { label: 'Off the clock', value: 'Videos, games, maps' },
  ],
}

// Secondary links shown under the email button in the contact section.
export const links = [
  { label: 'GitHub', href: 'https://github.com/GlennJoseph' },
  { label: 'YouTube', href: 'https://www.youtube.com/@noirph' },
  // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
]

export const hobbies = [
  {
    title: 'Noir PH on YouTube',
    body: 'I dabble in making videos on my own channel. Shooting, editing in DaVinci Resolve and making the thumbnails in Photoshop.',
    href: 'https://www.youtube.com/@noirph',
    cta: 'Visit the channel',
    icon: 'play',
  },
  {
    title: 'Gaming',
    body: 'I play a wide mix of games. Good for unwinding, and they shape how I think about UI and feedback.',
    icon: 'gamepad',
  },
  {
    title: 'Geography',
    body: 'Maps, flags, borders and capitals. Name a country and I will probably have a fact about it.',
    icon: 'globe',
  },
]

export const skills = [
  {
    group: 'Languages and frameworks',
    items: ['PHP', 'Laravel', 'Composer', 'JavaScript', 'jQuery', 'HTML5', 'CSS', 'Node.js', 'Vue.js'],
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
      'Cloud Run',
      'Secret Manager',
      'Cloud Scheduler',
    ],
  },
  {
    group: 'Integrations',
    items: [
      'ECPay',
      'NewebPay',
      'LINEPay',
      'Stripe',
      'Duda APIs',
      'Perplexity API',
      'Affiliate webhooks',
      'Google Geocoding',
    ],
  },
  {
    group: 'Design and video',
    items: [
      'Adobe Photoshop',
      'DaVinci Resolve',
      'Website mock-ups',
      'Logo design',
      'Responsive web design',
    ],
  },
  {
    group: 'Tools and practices',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Gitea',
      'Postman',
      'ngrok',
    ],
  },
]

// Screenshots: put files in /public/projects/<project id>/ and list them in that
// project's images array. Paths start at the site root (no /public prefix):
//   images: [
//     { src: '/projects/ecommerce-platform/checkout.png', alt: 'Checkout page with delivery options', caption: 'Delivery-first checkout' },
//   ],
// The first 4 show as thumbnails on the card; all of them open in the viewer.
// Blur or crop out client names, logos and customer data before adding.
export const projects = [
  {
    id: 'ecommerce-platform',
    title: 'Multi-tenant headless e-commerce platform',
    subtitle: 'Taiwan market',
    role: 'Lead developer',
    featured: true,
    images: [
      { src: '/projects/headless-ecommerce/headless.png', alt: 'Ecommerce Dashboard Attributes', caption: 'Ecommerce Dashboard - Attributes' },
    ],
    stack: ['Laravel', 'PHP', 'Firestore', 'Typesense', 'Google Cloud', 'Next.js', 'ECPay', 'ECPay Logistics', 'LinePay', 'NewebPay'],
    description:
      'A shared e-commerce platform where each merchant runs their own catalog, orders, checkout and local delivery, with fast search across hundreds of thousands of products.',
    highlights: [
      'Designed the Firestore database so each merchant has their own products, orders, coupons, shipping and payment settings.',
      'Built search on Typesense with a shared multi-tenant index and Traditional Chinese-language support.',
      'Loaded hundreds of thousands of existing products into search.',
      'Built a checkout for store pickup or home delivery, with cash on delivery or prepay.',
      'Integrated ECPay logistics for store selection, shipping orders and delivery status updates.',
      'Added order notification emails that merchants can customize.',
    ],
  },
  {
    id: 'hosting-dashboard',
    title: 'Hosting dashboard with billing automation',
    subtitle: 'Stripe driven site publishing',
    role: 'Lead developer',
    featured: true,
    images: [
      { src: '/projects/hosting-dashboard/hosting-dash.png', alt: 'Hosting Dashboard', caption: 'Hosting Dashboard' },
      { src: '/projects/hosting-dashboard/hosting-checkout.png', alt: 'Hosting Checkout', caption: 'Hosting Checkout' }
    ],
    stack: ['PHP', 'Stripe', 'Firebase RTDB', 'Firebase Auth', 'Airtable', 'Duda API'],
    description:
      'A hosting dashboard where a Stripe payment automatically publishes the customer\'s site and updates their records, with step-by-step logging and a way to recover failed orders.',
    highlights: [
      'Uses Firebase Auth for login, so the customer can see their hosting dashboard and order history.',
      'Connected Stripe payments to site publishing in Duda, so a paid order sets up the customer site automatically.',
      'Updates logs of each subscription in Firebase Realtime Database and Airtable, so the team can see what happened and recover failed orders.',
      'Handled regional tax rules, including Taiwan tax-inclusive pricing.',
    ],
  },
  {
    id: 'payment-gateway-app',
    title: 'Embedded payment gateway app',
    subtitle: 'For a website builder checkout',
    role: 'Lead developer',
    featured: true,
    images: [],
    stack: ['PHP', 'JavaScript', 'Duda App API', 'ECPay', 'LINEPay'],
    description:
      'An app that adds ECPay and LINEPay to a website builder\'s built-in checkout, so Taiwan shoppers can pay the way they expect.',
    highlights: [
      'Built an app that adds ECPay and LINEPay to the platform checkout.',
      'Handled the callbacks that payment providers send back after a payment.',
      'Handled encrypted responses from the logistics provider.',
    ],
  },
  {
    id: 'widget-library',
    title: 'Reusable storefront widget library',
    subtitle: 'Cart, product and checkout widgets',
    role: 'Lead developer',
    featured: false,
    images: [],
    stack: ['JavaScript', 'jQuery', 'CSS', 'Duda API'],
    description:
      'A set of cart, product and checkout widgets used across client storefronts, built around one shared core instead of copy-pasted code.',
    highlights: [
      'Built cart, featured products, product details and related products widgets.',
      'Split checkout into buyer and recipient details, with fields for each delivery type.',
    ],
  },
  {
    id: 'ai-product-copy',
    title: 'AI product copy generation service',
    subtitle: 'Stateless API on Cloud Run',
    role: 'Lead developer',
    featured: true,
    images: [],
    stack: ['Node.js', 'Cloud Run', 'Secret Manager', 'Perplexity API', 'Postman'],
    description:
      'An API on Cloud Run that turns product data into ready-to-use copy with an LLM: a heading, short and long descriptions, and disclaimers.',
    highlights: [
      'Takes product data and returns ready-to-use copy: a heading, short and long descriptions, and disclaimers.',
      'Started with a small proof of concept before building the full service.',
      'Kept prompts versioned and tested them against past problem cases.',
    ],
  },
  {
    id: 'pasabuy-tool',
    title: 'Pasabuy order tracker',
    subtitle: 'Family business tool',
    role: 'Solo developer',
    featured: true,
    images: [
      { src: '/projects/pasabuy/pasabuy-orders.png', alt: 'Orders tab on desktop with trip picker, totals and an order card', caption: 'Orders on desktop' },
      { src: '/projects/pasabuy/pasabuy-orders-mobile.png', alt: 'Orders tab on a phone with bottom navigation', caption: 'Orders on mobile' },
    ],
    stack: ['Vue', 'Vite', 'JavaScript', 'Google Sheets API', 'Google OAuth', 'Cloudflare Pages'],
    description:
      'An order tracker for Ate Lina\'s S&R Pasabuy, the small pasabuy business I run with my mom. It keeps orders, buyers, fees and payment status in one place, on desktop and phone.',
    highlights: [
      'Reads and writes orders in the Google Sheet we already used, so there is no separate database to maintain.',
      'Groups orders by buyer and trip, and works out the 10% pasabuy fee with a ₱100 minimum.',
      'Tracks whether each order is paid, bought and delivered, with filters for what still needs doing.',
      'Makes an order summary image that can be copied or shared straight to a buyer.',
      'Built to work well on a phone so my mom can use it too.',
      'Has tabs for buyers, items and trips.',
    ],
  },
]

export const smallerWork = [
  'Analyzed about 100 support tickets to find why developers get pulled in, and proposed a cleaner intake process.',
  'Audited Laravel file upload limits across PHP, web server and framework validation layers.',
  'Set up Google Cloud Scheduler cron jobs.',
  'Set up a Linux dev machine with DNS fixes and PHP extension troubleshooting.',
]
