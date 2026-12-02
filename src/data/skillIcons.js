// Icons for the skill chips, keyed by the exact item text in portfolio.js.
// Three kinds:
//   si    a brand logo from the simple-icons package (only imported ones are bundled)
//   mono  a 1-2 letter badge, for tools simple-icons does not carry
//   glyph a simple outline icon for things that are not products
// An item with no entry here still shows, with a small generic dot.
import {
  siPhp,
  siLaravel,
  siJavascript,
  siJquery,
  siHtml5,
  siCss,
  siNodedotjs,
  siVuedotjs,
  siFirebase,
  siAirtable,
  siGooglecloud,
  siStripe,
  siLine,
  siPerplexity,
  siGooglemaps,
  siDavinciresolve,
  siGit,
  siGithub,
  siGitea,
  siPostman,
} from 'simple-icons'

const si = (icon) => ({ type: 'si', path: icon.path, color: `#${icon.hex}` })
const mono = (text, color) => ({ type: 'mono', text, color })
const glyph = (name) => ({ type: 'glyph', name })

export const skillIcons = {
  PHP: si(siPhp),
  Laravel: si(siLaravel),
  // Composer's logo is a 40 KB illustration that is unreadable at icon size.
  Composer: mono('C', '#c48a5a'),
  JavaScript: si(siJavascript),
  jQuery: si(siJquery),
  HTML5: si(siHtml5),
  CSS: si(siCss),
  'Node.js': si(siNodedotjs),
  'Vue.js': si(siVuedotjs),

  Firestore: si(siFirebase),
  'Firebase Realtime Database': si(siFirebase),
  'Firebase Auth': si(siFirebase),
  'Firebase Storage': si(siFirebase),
  Airtable: si(siAirtable),
  Typesense: mono('T', '#d52cc0'),

  'Cloud Run': si(siGooglecloud),
  'Secret Manager': si(siGooglecloud),
  'Cloud Scheduler': si(siGooglecloud),

  ECPay: mono('EC', '#2ea44f'),
  NewebPay: mono('NP', '#e8382f'),
  LINEPay: si(siLine),
  Stripe: si(siStripe),
  'Duda APIs': mono('D', '#5b8def'),
  'Perplexity API': si(siPerplexity),
  'Affiliate webhooks': glyph('webhook'),
  'Google Geocoding': si(siGooglemaps),

  'Adobe Photoshop': mono('Ps', '#31a8ff'),
  'DaVinci Resolve': si(siDavinciresolve),
  'Website mock-ups': glyph('layout'),
  'Logo design': glyph('pen'),
  'Responsive web design': glyph('devices'),

  Git: si(siGit),
  GitHub: si(siGithub),
  'VS Code': mono('VS', '#2f80ed'),
  Gitea: si(siGitea),
  Postman: si(siPostman),
  // ngrok's logo is a wordmark, too small to read as an icon.
  ngrok: mono('ng', '#8ea2ff'),
}

// Outline icons (24x24, stroked) for the glyph type.
export const glyphPaths = {
  webhook: 'M9 7a3 3 0 1 1 4.5 2.6L16 14M7 17a3 3 0 1 1 2-5.2L12 7M17 17h-7a3 3 0 1 1 0-.01M17 17a3 3 0 1 0 0-6',
  layout: 'M4 4h16v16H4zM4 9h16M9 9v11',
  pen: 'M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6M11 13a2 2 0 1 0 0-.01',
  devices: 'M3 5h13v10H3zM1 19h17M19 9h4v11h-4z',
  dot: 'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
}
