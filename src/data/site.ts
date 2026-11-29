// Site-wide config — NOT a content collection. Webflow models this as two
// CMS collections (Practice Information, Practice Social Links) but both
// are effectively singletons, not repeatable content. See
// Skeleton-Build-Spec.md §4.2. Per-client values get filled in here (or in
// a sibling .json this module imports) during client intake.
//
// NOTE (2026-09-08): direct social-profile links used to live here as a
// plain array (`socialLinks`). They're now their own real content
// collection (src/content/social-links/, accessed via
// getAllSocialLinks()) so each platform's icon renders from the inline-SVG
// library in src/lib/icons/social.ts instead of a name string — see
// content.config.ts. googleReviewsLink/facebookReviewsLink/yelpReviewLink
// below are a different thing (review-platform CTA links used by
// ReputationWidget), unaffected by that move.

export interface SiteInfo {
  practiceName: string;
  // The number SHOWN everywhere. Every tel: link dials callTrackingNumber when
  // set, else this — always build links with phoneHref() from
  // src/lib/utils/phone.ts, never by hand (check:links enforces one number).
  phoneNumber?: string;
  callTrackingNumber?: string; // e.g. "+18635914728" — dialed, never displayed
  email?: string;
  address?: string; // street line — see showStreetAddress
  addressLine2?: string; // "City, ST 00000"
  addressLocality?: string; // city, for the schema PostalAddress
  addressRegion?: string; // state, e.g. "FL"
  postalCode?: string;
  addressLink?: string;
  // Publish the street address? Defaults to true, or to FALSE when mobileVet
  // is true (a mobile/home-based business usually works from a private home).
  // When false, getSiteInfo() drops address, addressLink and mapEmbedLink, so
  // no component, page or schema node can leak it; city/ZIP stay.
  // Confirm with the client at intake — never publish a home address by default.
  showStreetAddress?: boolean;
  mobileVet?: boolean;
  serviceAreaOfCoverage?: string; // comma-separated cities; becomes schema areaServed
  // Primary booking action — every "book" CTA (header button, service pages'
  // closing block, CTA bands) reads these instead of hard-coding a route.
  bookingUrl?: string;
  bookingLabel?: string;
  businessDescription?: string; // one or two plain sentences for the schema Business node
  // Machine-readable hours for schema (hours above is display HTML), e.g.
  // [{ dayOfWeek: ["Monday","Tuesday"], opens: "08:00", closes: "18:00" }]
  openingHoursSpecification?: { dayOfWeek: string[]; opens: string; closes: string }[];
  hours?: string; // rich text/HTML — formatted hours table, not a plain string
  afterHours?: string; // rich text/HTML
  mapEmbedLink?: string;
  googleReviewsLink?: string;
  facebookReviewsLink?: string;
  yelpReviewLink?: string;
  googleRating?: number; // static fallback shown until googleWidgetId is configured
  googleReviewCount?: number;
  logoColor?: string; // asset path
  logoWhite?: string; // asset path
  footerAbout?: string; // ~160-char practice blurb, Footer's About Us column
  cityState?: string; // "[CITY, ST]" display string
  googleWidgetId?: string;
  // UserWay accessibility-widget account id. Optional override only — leave
  // unset to use the agency's own company-wide account (E6izlREqK3, baked
  // into AccessibilityWidget.astro as the default); set this only if a
  // specific client needs their own separate UserWay account.
  userwayAccountId?: string;
  url?: string; // site's canonical origin, e.g. "https://example.com" — the SINGLE
  // place the domain is configured. astro.config.mjs imports this file directly
  // and sets Astro's `site` from this field, so canonical URLs, OG/Twitter tags,
  // and the sitemap all derive from it automatically — never hard-code the
  // domain anywhere else. MUST be the real production domain (no trailing
  // slash) before launch, or canonical/sitemap URLs will point at the
  // placeholder below.
  // Schema.org @type for the site-wide Business node (see Skeleton-Build-Spec.md
  // §9/§14 item 8). Set it from intake — defaults to "VeterinaryCare", but a
  // non-clinic client (trainer, groomer, boarding) is NOT VeterinaryCare:
  // use e.g. ["LocalBusiness", "ProfessionalService"]. A mobile business
  // also sets mobileVet + serviceAreaOfCoverage (→ areaServed).
  businessSchemaType?: string | string[];
  // Google Tag Manager container id (e.g. "GTM-XXXXXXX"). BaseLayout loads it when set.
  gtmId?: string;
  // Thin promo bar above the header (Webflow "info side bar"). Omit to hide it.
  announcement?: { text: string; linkText?: string; href?: string };
  // Header "Pet portal" button and For Pet Owners menu item (Webflow navbar).
  petPortalUrl?: string;
  // "Order Food and Meds" nav item — the practice's online pharmacy.
  pharmacyUrl?: string;
}

// Alpharetta Animal Hospital — from the Webflow "Practice Information" and "Practice Social Links"
// collections and the live homepage (site 636eb8ae9dfd656ba09364e6), 2026-11-29.
// The header/location section show (770) 475-7613 but every tel: link on the live site dials the
// call-tracking number +17703434121 — on purpose (see phoneHref()). No email on the live site.
// Booking: desktop "Book Now" = GreatPetCare portal (bookingUrl); the phone header's Book Now opens
// Covetrus online scheduling (Header.astro). Online Pharmacy = Vets First Choice.
export const siteInfo: SiteInfo = {
  practiceName: "Alpharetta Animal Hospital",
  phoneNumber: "(770) 475-7613",
  callTrackingNumber: "+17703434121",
  address: "80 Milton Avenue",
  addressLine2: "Alpharetta, GA 30009",
  addressLocality: "Alpharetta",
  addressRegion: "GA",
  postalCode: "30009",
  addressLink: "https://goo.gl/maps/4a93XkE8Ue5z6wwK9",
  mobileVet: false,
  businessSchemaType: "VeterinaryCare",
  bookingUrl: "https://account.greatpetcare.com/?cvetId=C0062532&destination=portal",
  bookingLabel: "Book Now",
  businessDescription:
    "Alpharetta Animal Hospital has provided compassionate, full-service veterinary care for pets in Alpharetta, GA since 1973.",
  openingHoursSpecification: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "18:00" },
    { dayOfWeek: ["Saturday"], opens: "07:00", closes: "12:00" },
  ],
  hours: "<p>Monday to Friday 7 am - 6 pm</p><p>Saturdays 7 am - 12 pm</p>",
  afterHours:
    "<p>The clinic is open Monday through Friday from 7:00 am to 6:00 pm, and Saturdays from 7:00 am to 12:00 pm for scheduled appointments, same-day appointments, and walk-ins.</p>",
  mapEmbedLink:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3304.77401012844!2d-84.296403!3d34.075307!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xad6d3d5d9647056d!2sAlpharetta%20Animal%20Hospital!5e0!3m2!1sen!2sus!4v1669137696103!5m2!1sen!2sus",
  googleReviewsLink:
    "https://www.google.com/search?q=alpharetta+animal+hospital&rlz=1C5CHFA_enDO934DO936&oq=alpharetta+animal+hospital&aqs=chrome.0.0i355i512j46i175i199i512j0i512l2j69i61j69i60.6690j0j7&sourceid=chrome&ie=UTF-8#lrd=0x88f575a4bf2c2d77:0xad6d3d5d9647056d,3,,,",
  facebookReviewsLink: "https://www.facebook.com/AlpharettaAnimalVetHospital/reviews",
  yelpReviewLink:
    "https://www.yelp.com/writeareview/biz/lrdeOGsGsv8yOQb2Spk7_w?return_url=%2Fbiz%2FlrdeOGsGsv8yOQb2Spk7_w&review_origin=biz-details-war-button",
  googleRating: 4.8, // the floating pill's static fallback on live
  googleWidgetId: "ChIJdy0sv6R19YgRbQVHll09ba0",
  cityState: "Alpharetta, GA",
  url: "https://www.alpharettaanimalhospital.com", // live apex redirects to www
  logoColor: "/logo-color.png",
  gtmId: "GTM-KX4VZWN",
  pharmacyUrl: "https://alpharettaah.vetsfirstchoice.com/",
};
