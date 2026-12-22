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
    slug: 'residential-community-platform',
    title: 'Luxury Residential Community Platform',
    kicker: 'FEATURED · PROOF OF CONCEPT',
    summary:
      'Bilingual English and Arabic platform for a luxury villa community in Saudi Arabia, with a manager web app, a mobile app, and an orbitable 3D masterplan.',
    featured: true,
    lede:
      'A proof of concept for a luxury villa community in Saudi Arabia. Property managers use a web app. Residents, guards, technicians and cleaners use a mobile app for iOS and Android. Web and mobile share one live data store, so a change on one device shows up on the others within seconds. The product is bilingual — English and Arabic, with full right-to-left layout — and prices are in SAR.',
    chips: ['Featured', 'English + Arabic', 'Web + iOS + Android', 'Prices in SAR'],
    actions: [{ label: 'Explore in 3D ↓', href: '#explore-3d', variant: 'primary' }],
    heroAnchor: 'explore-3d',
    hero: shot(
      '/images/residential-community/masterplan.webp',
      1440,
      900,
      'Orbitable 3D masterplan of a luxury villa community in English, with buildings, villas, roads, a swimming pool, a filters panel and a list of units',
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
            '/images/residential-community/masterplan-ar.webp',
            1440,
            900,
            'The same 3D masterplan in Arabic, with the interface laid out from right to left',
            'The explorer in Arabic, right to left.',
            true,
          ),
          shot(
            '/images/residential-community/building.webp',
            1440,
            900,
            'Camera moved onto a courtyard building, with a pool, roads, palms and the filters panel still open',
            'Tap a building and the camera flies to it. This is Block E.',
            true,
          ),
          shot(
            '/images/residential-community/filters.webp',
            1440,
            900,
            'Masterplan with the 3 bedroom filter selected and matching units listed beside the model',
            'Filters for status, bedrooms, area and price. Here, 3 bedrooms is selected.',
            true,
          ),
          shot(
            '/images/residential-community/unit-sheet.webp',
            1440,
            900,
            'Unit sheet for E-121 in English, with price in SAR, a USD and EUR toggle, area, beds, floor, view, specs, payment plan and gallery',
            'Unit sheet: price in SAR, USD or EUR, specs, payment plan, gallery, floor plan, 3D model and 360° tour.',
          ),
          shot(
            '/images/residential-community/unit-sheet-ar.webp',
            1440,
            900,
            'The same unit sheet in Arabic, right to left, with the price in riyals and the currency toggle',
            'The same sheet in Arabic, right to left.',
          ),
          shot(
            '/images/residential-community/tour-360.webp',
            1440,
            900,
            '360 degree interior tour of a living room, with rooms to switch between',
            '360° interior tour. Drag to look around.',
          ),
          shot(
            '/images/residential-community/unit-model.webp',
            1440,
            900,
            'Isometric 3D model of a two-bedroom apartment, with rooms labelled and their areas',
            'Isometric 3D model of the unit. Drag to rotate.',
          ),
          shot(
            '/images/residential-community/floor-plan.webp',
            1440,
            900,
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
          'Screenshots of the manager web app.',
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
            '/images/residential-community/dashboard.webp',
            1600,
            1000,
            'Manager dashboard in English, with occupancy, open requests, warranty claims, visitors today and a unit summary',
            'Dashboard: occupancy, open requests, visitors today, warranty claims.',
          ),
          shot(
            '/images/residential-community/dashboard-ar.webp',
            1600,
            1000,
            'The manager dashboard in Arabic, with the layout mirrored right to left',
            'The same dashboard in Arabic, right to left.',
          ),
          shot(
            '/images/residential-community/units.webp',
            1600,
            1000,
            'Units list in the manager web app, with filters for status, type and lease end',
            'Units, with filters for status, type and lease end.',
          ),
          shot(
            '/images/residential-community/unit.webp',
            1600,
            1000,
            'Unit page for A-101 showing interior photos, the resident, lease end date and asset warranties',
            'A unit page: photos, resident, lease dates and warranties.',
          ),
          shot(
            '/images/residential-community/requests.webp',
            1600,
            1000,
            'Service requests list with open, assigned, in progress and done counts, and who each request is assigned to',
            'Service requests, including assignment.',
          ),
          shot(
            '/images/residential-community/visitors.webp',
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
    slug: 'ai-virtual-try-on',
    title: 'AI Virtual Try-On Platform',
    kicker: 'INDEPENDENT PRODUCT · AI FASHION-TECH',
    summary:
      'Independent AI fashion-tech product: a cross-platform try-on app, Supabase backend, AI image pipeline, in-app credit packs, and embeddable storefront plugins.',
    lede:
      'An independent AI fashion-tech product. Shoppers upload their own photo and any product photo — clothing, footwear, bags, jewellery and more — and see themselves wearing it within seconds. The product includes a cross-platform iOS and Android app, a Supabase/Postgres backend, an AI try-on pipeline, pay-per-try-on credit packs, and embeddable plugins for fashion storefronts.',
    chips: ['AI try-on', 'iOS + Android', 'Storefront plugins', 'Credit packs'],
    actions: [{ label: 'Back to work', href: '/#projects', variant: 'ghost' }],
    hero: shot(
      '/images/ai-virtual-try-on/hero.webp',
      1600,
      1000,
      'Abstract wireframe of an AI virtual try-on flow: a shopper photo, a product garment, and a phone showing the try-on result',
      'Shopper photo plus product photo, then a try-on result. Visuals are abstract and unbranded.',
    ),
    sections: [
      {
        kind: 'gallery',
        label: 'HOW IT WORKS',
        title: 'Your photo, then the product',
        intro: [
          'A try-on takes a photo of the shopper and a product photo — clothes, shoes, bags, jewellery and more — and shows the shopper wearing it, in seconds.',
          'Shopper photos are processed in memory and never stored.',
        ],
        layout: 'stack',
        shots: [
          shot(
            '/images/ai-virtual-try-on/steps.webp',
            1600,
            900,
            'Abstract three-step wireframe: upload a shopper photo, add a product photo, then see the try-on result',
            'Three steps: shopper photo, product photo, then the try-on.',
            true,
          ),
        ],
      },
      {
        kind: 'gallery',
        label: 'MOBILE APP',
        title: 'Cross-platform try-on',
        intro: [
          'The consumer app is React Native and Expo, for iOS and Android. It is backed by Supabase (PostgreSQL and authentication) and an AI image-generation try-on pipeline. Pay-per-try-on credit packs are handled through in-app payments with RevenueCat.',
        ],
        points: [
          'Upload a shopper photo and a product photo from the camera roll or camera',
          'Run the try-on through the AI image pipeline and show the result in the app',
          'Sell credit packs for try-ons instead of a subscription',
          'Keep shopper photos in memory for processing only',
        ],
        layout: 'stack',
        shots: [
          shot(
            '/images/ai-virtual-try-on/hero.webp',
            1600,
            1000,
            'Abstract mobile try-on wireframe with upload cards on either side of a phone result screen',
            'The mobile flow: photo in, garment in, try-on result on the phone.',
            true,
          ),
        ],
      },
      {
        kind: 'gallery',
        label: 'STOREFRONT PLUGINS',
        title: 'Try it on, without a shopper login',
        intro: [
          'Embeddable storefront integrations add a “Try it on” button to third-party fashion e-commerce product pages. A shopper does not need an account on the try-on product.',
        ],
        points: [
          'A lightweight universal JavaScript widget: a small async loader with a lazy-loaded Shadow DOM UI isolated from host-site CSS',
          'A Shopify theme app extension with an app embed, app block, app proxy and GDPR webhooks',
          'A WooCommerce plugin, with the public endpoints served by Supabase Edge Functions',
        ],
        layout: 'stack',
        shots: [
          shot(
            '/images/ai-virtual-try-on/storefront.webp',
            1600,
            900,
            'Abstract storefront product page wireframe with a Try it on button beside Add to cart, plus JavaScript, Shopify and WooCommerce plugin labels',
            'A product page can host a Try it on button through a JS widget, Shopify extension, or WooCommerce plugin.',
            true,
          ),
        ],
      },
      {
        kind: 'gallery',
        label: 'PAYMENTS AND PROTECTION',
        title: 'Credits, metering, and abuse controls',
        intro: [
          'Public, unauthenticated AI usage needs both payments and protection. Credit packs are sold in the app. Storefront usage is metered per brand, with safeguards against abuse.',
        ],
        points: [
          'Domain-allowlisted publishable keys and Cloudflare Turnstile on public storefront flows',
          'Short-lived signed session tokens',
          'Per-IP, per-device and per-brand rate limits',
          'Atomic credit reservation with daily caps and kill switches',
        ],
        layout: 'stack',
        shots: [
          shot(
            '/images/ai-virtual-try-on/credits.webp',
            1600,
            720,
            'Abstract cards for credit packs, brand metering, abuse controls and in-memory photo handling',
            'Credit packs, per-brand metering, abuse protection, and photos that are never stored.',
            true,
          ),
        ],
      },
      {
        kind: 'tech',
        label: 'STACK',
        title: 'How it’s built',
        items: [
          'React Native',
          'Expo',
          'TypeScript',
          'Supabase (Postgres, Auth, Edge Functions)',
          'AI image generation',
          'RevenueCat',
          'Shopify Theme App Extension',
          'WooCommerce / WordPress (PHP)',
          'Vercel',
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
