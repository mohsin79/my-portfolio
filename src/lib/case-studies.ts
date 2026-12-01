export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  wide?: boolean;
}

export interface CaseAction {
  label: string;
  href: string;
  variant: 'primary' | 'ghost';
}

interface GallerySection {
  kind: 'gallery';
  id?: string;
  label: string;
  title: string;
  intro?: string[];
  points?: string[];
  legend?: { label: string; color: string }[];
  layout: 'grid' | 'stack';
  shots: Shot[];
}

interface RolesSection {
  kind: 'roles';
  id?: string;
  label: string;
  title: string;
  intro?: string[];
  roles: { title: string; points: string[] }[];
}

interface TechSection {
  kind: 'tech';
  id?: string;
  label: string;
  title: string;
  intro?: string[];
  items: string[];
}

export type CaseSection = GallerySection | RolesSection | TechSection;

export interface CaseStudy {
  slug: string;
  title: string;
  kicker: string;
  lede: string;
  summary: string;
  featured?: boolean;
  chips: string[];
  actions: CaseAction[];
  hero: Shot;
  heroAnchor?: string;
  sections: CaseSection[];
}

function shot(
  src: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
  wide = false,
): Shot {
  return { src, width, height, alt, caption, wide };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'bonita-village',
    title: 'Bonita Village',
    kicker: 'FEATURED · CLIENT PROOF OF CONCEPT',
    summary:
      'Bilingual English and Arabic property-community platform for a community sold in Saudi Arabia, with a manager web app, a mobile app, and an orbitable 3D masterplan.',
    featured: true,
    lede:
      'A client proof of concept for a real estate community sold in Saudi Arabia. Property managers use a web app. Residents, guards, technicians and cleaners use a mobile app for iOS and Android. Web and mobile share one live data store, so a change on one device shows up on the others within seconds. The product is bilingual — English and Arabic, with full right-to-left layout — and prices are in SAR.',
    chips: ['Featured', 'English + Arabic', 'Web + iOS + Android', 'Prices in SAR'],
    actions: [
      { label: 'Live demo ↗', href: 'https://bonita-village-poc.vercel.app', variant: 'primary' },
      { label: 'Explore in 3D ↓', href: '#explore-3d', variant: 'ghost' },
    ],
    heroAnchor: 'explore-3d',
    hero: shot(
      '/images/bonita/masterplan.webp',
      1440,
      900,
      'Orbitable 3D masterplan of Bonita Village in English, with buildings, villas, roads, a swimming pool, a filters panel and a list of units',
      'Explore 3D. Drag to orbit the masterplan, pinch or scroll to zoom, then filter units or open one.',
    ),
    sections: [
      {
        kind: 'gallery',
        label: 'EXPLORE 3D',
        title: 'Web and in the native app',
        intro: [
          'The headline is an orbitable 3D masterplan of the community, on the web and inside the native app. Drag, pinch and zoom through buildings and villas, landscaping, roads and a pool, with lighting and shadows.',
          'Tap a building and the camera flies to it. Each unit on the facade is colour-coded: green Available, blue Reserved, orange Sold. A filters panel for status, bedrooms, area and price dims units that do not match. Favourites and recently viewed sit beside the model.',
          'A unit sheet shows the price with a SAR, USD and EUR toggle, plus area, beds, floor, view, specs and the payment plan. It also holds a gallery, the floor plan, an isometric 3D model of the unit, a 360° interior tour, and Inquire or WhatsApp to an advisor. Arabic runs right to left throughout, with English alongside.',
          'On the web the viewer is three.js and React Three Fiber. In the native app it is expo-gl and three.',
        ],
        legend: [
          { label: 'Available', color: '#3ddc97' },
          { label: 'Reserved', color: '#4c8dff' },
          { label: 'Sold', color: '#f5a524' },
        ],
        layout: 'grid',
        shots: [
          shot(
            '/images/bonita/masterplan-ar.webp',
            1440,
            900,
            'The same Bonita Village 3D masterplan in Arabic, with the interface laid out from right to left',
            'The explorer in Arabic, right to left.',
            true,
          ),
          shot(
            '/images/bonita/building.webp',
            1600,
            1000,
            'Camera moved onto Block E of Bonita Village, a courtyard building with a pool, roads, palms and the filters panel still open',
            'Tap a building and the camera flies to it. This is Block E.',
            true,
          ),
          shot(
            '/images/bonita/filters.webp',
            1600,
            1000,
            'Bonita Village masterplan with the 3 bedroom filter selected and matching units listed beside the model',
            'Filters for status, bedrooms, area and price. Here, 3 bedrooms is selected.',
            true,
          ),
          shot(
            '/images/bonita/unit-sheet.webp',
            1440,
            920,
            'Unit sheet for E-121 in English, with price in SAR, a USD and EUR toggle, area, beds, floor, view, specs, payment plan and gallery',
            'Unit sheet: price in SAR, USD or EUR, specs, payment plan, gallery, floor plan, 3D model and 360° tour.',
          ),
          shot(
            '/images/bonita/unit-sheet-ar.webp',
            1280,
            800,
            'The same unit sheet in Arabic, right to left, with the price in riyals and the currency toggle',
            'The same sheet in Arabic, right to left.',
          ),
          shot(
            '/images/bonita/tour-360.webp',
            1440,
            920,
            '360 degree interior tour of a Bonita Village living room, with rooms to switch between',
            '360° interior tour. Drag to look around.',
          ),
          shot(
            '/images/bonita/unit-model.webp',
            1440,
            920,
            'Isometric 3D model of a two-bedroom Bonita Village apartment, with rooms labelled and their areas',
            'Isometric 3D model of the unit. Drag to rotate.',
          ),
          shot(
            '/images/bonita/floor-plan.webp',
            1440,
            920,
            'Floor plan of the same two-bedroom apartment, with each room named and measured',
            'Floor plan for the same unit.',
          ),
        ],
      },
      {
        kind: 'gallery',
        label: 'WEB APP',
        title: 'For property managers',
        intro: [
          'The live demo is this manager web app. Screenshots below are from that demo.',
        ],
        points: [
          'Dashboard for occupancy, open requests, today’s visitors, warranty alerts and notifications',
          'Units with filters, and a page per unit: photos, the resident, lease dates, and a flag when the lease is ending',
          'Asset inventory with warranty tracking, and a warranty-claim workflow with the supplier — approve or reject',
          'Service requests with technician assignment, a progress timeline, before and after photos, and work notes',
          'Visitors with check-in and check-out, and a gate log',
          'Block or restore a resident’s access',
          'Schedules for staff and cleaners',
        ],
        layout: 'grid',
        shots: [
          shot(
            '/images/bonita/dashboard.webp',
            1600,
            1000,
            'Bonita Village manager dashboard in English, with occupancy, open requests, warranty claims, visitors today and a unit summary',
            'Dashboard: occupancy, open requests, visitors today, warranty claims.',
          ),
          shot(
            '/images/bonita/dashboard-ar.webp',
            1600,
            1000,
            'The Bonita Village manager dashboard in Arabic, with the layout mirrored right to left',
            'The same dashboard in Arabic, right to left.',
          ),
          shot(
            '/images/bonita/units.webp',
            1600,
            1000,
            'Units list in the Bonita Village web app, with filters for status, type and lease end',
            'Units, with filters for status, type and lease end.',
          ),
          shot(
            '/images/bonita/unit.webp',
            1600,
            1000,
            'Unit page for A-101 showing interior photos, the resident, lease end date and asset warranties',
            'A unit page: photos, resident, lease dates and warranties.',
          ),
          shot(
            '/images/bonita/requests.webp',
            1600,
            1000,
            'Service requests list with open, assigned, in progress and done counts, and who each request is assigned to',
            'Service requests, including assignment.',
          ),
          shot(
            '/images/bonita/visitors.webp',
            1600,
            1000,
            'Visitors screen with today’s expected guests, who is inside, who has left, and check-in buttons',
            'Visitors, with check-in and check-out.',
          ),
        ],
      },
      {
        kind: 'roles',
        label: 'MOBILE',
        title: 'Resident, guard, technician, cleaner',
        intro: [
          'The mobile app is Expo and React Native, for iOS and Android. It uses the same live data store as the web app. Sign-in is role-based: manager, resident, guard, technician and cleaner.',
        ],
        roles: [
          {
            title: 'Resident',
            points: [
              'Home with the unit, services and the guard on duty',
              'A 3-step service request with dependent dropdowns: service, then issue, then location and urgency',
              'A live tracker for the request',
              'Visitor invites that create a shareable QR pass image',
              'A personal entry QR and entry history',
              'Assets and warranty claims',
              'WhatsApp contact',
            ],
          },
          {
            title: 'Guard',
            points: [
              'Scan a QR or enter the code by hand',
              'See whether a pass is valid, expired or blocked',
              'Allow or deny',
              'Entry and exit are recorded automatically',
              'Walk-ins, and a gate log',
            ],
          },
          {
            title: 'Technician and cleaner',
            points: [
              'Today’s jobs',
              'Start and finish with before and after photos, and notes',
              'Report a problem',
              'A QR pass that follows the schedule',
            ],
          },
        ],
      },
      {
        kind: 'tech',
        label: 'STACK',
        title: 'How it’s built',
        items: [
          'React',
          'Vite',
          'TypeScript',
          'Expo',
          'React Native',
          'Shared TypeScript package',
          'three.js',
          'React Three Fiber',
          'expo-gl',
          'Vercel',
          'Neon Postgres',
          'EAS builds and OTA',
        ],
      },
    ],
  },
  {
    slug: 'trylou',
    title: 'Trylou',
    kicker: 'MOBILE · PAKISTAN',
    summary:
      'AI virtual try-on app for Pakistan. Upload a photo of yourself and a product photo, and see yourself wearing it in seconds. Pay per try-on in PKR.',
    lede:
      'Trylou is Mohsin’s AI virtual try-on app for Pakistan. You upload a photo of yourself and any product photo or screenshot, and see yourself wearing it in seconds. The marketing site is in English and Roman Urdu. The app is coming to iPhone and Android.',
    chips: ['AI try-on', 'Pakistan', 'English + Roman Urdu', 'Pay per try-on'],
    actions: [{ label: 'Visit site ↗', href: 'https://trylou.com', variant: 'primary' }],
    hero: shot(
      '/images/trylou/hero.webp',
      1600,
      1000,
      'Trylou website hero: the line Pehle try karo, phir buy karo, next to a phone showing a person in a light blue coat and the same person in a red traditional outfit',
      'trylou.com — see it on you before you buy.',
    ),
    sections: [
      {
        kind: 'gallery',
        label: 'HOW IT WORKS',
        title: 'Your photo, then the product',
        intro: [
          'A try-on takes a photo of you and a product photo or screenshot — clothes, shoes, bags, jewellery, watches, glasses, hats, dupattas, lawn suits, shalwar kameez or sherwanis — and shows you wearing it, in seconds.',
          'Photos are not stored.',
        ],
        layout: 'stack',
        shots: [
          shot(
            '/images/trylou/steps.webp',
            1600,
            1275,
            'Trylou how-it-works section: upload your photo, add the product photo, see yourself in it, beside a phone with two upload slots',
            'Three steps on the marketing site: your photo, the product photo, then the try-on.',
            true,
          ),
          shot(
            '/images/trylou/wearables.webp',
            1600,
            464,
            'Trylou section listing wearables it can try on: clothes, shoes, bags, jewellery, watches, glasses, hats and dupattas',
            'Clothes, shoes, bags, jewellery, watches, glasses, hats and dupattas.',
            true,
          ),
        ],
      },
      {
        kind: 'gallery',
        label: 'PRICING',
        title: 'Pay only for a try-on',
        intro: [
          'Pricing is pay-per-try-on in Pakistani rupees, from Rs 99, in packs of 5, 10 or 50. There is no subscription.',
        ],
        layout: 'stack',
        shots: [
          shot(
            '/images/trylou/pricing.webp',
            1600,
            772,
            'Trylou pricing cards on the marketing site for single, 5, 10 and 50 try-ons, in Pakistani rupees, with no subscription',
            'Packs on trylou.com. Prices are in PKR. No subscription.',
            true,
          ),
        ],
      },
      {
        kind: 'tech',
        label: 'STACK',
        title: 'How it’s built',
        items: [
          'Expo',
          'React Native',
          'Supabase',
          'AI image generation',
          'RevenueCat',
          'Vercel',
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
