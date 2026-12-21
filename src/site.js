export const contact = {
  phone: "09 218 8670",
  phoneHref: "tel:+6492188670",
  email: "admin@cloudstudios.co.nz",
  address: "Level 2, 109 Great South Road, Epsom, Auckland 1051, New Zealand",
  brand: "Cloud Studios",
  latitude: -36.8844193,
  longitude: 174.7862103,
  maps: "https://www.google.com/maps?cid=14328732366073356675",
  profiles: [
    "https://www.instagram.com/cloudstudios.co.nz/",
    "https://www.facebook.com/profile.php?id=61586357158635",
    "https://nz.linkedin.com/company/cloud-studios-nz",
  ],
};

export const siteUrl = "https://cloudstudios.co.nz";

export const assets = {
  logo: "/assets/cloud-studios/logo.webp",
  office: "/assets/cloud-studios/office-o3-v4.webp",
  officeOne: "/assets/cloud-studios/office-o1-v4.webp",
  officeTwo: "/assets/cloud-studios/office-o2-v4.webp",
  officeThree: "/assets/cloud-studios/office-o3-v4.webp",
  desks: "/assets/cloud-studios/desks-hero-v4.webp",
  desksWide: "/assets/cloud-studios/desks-wide-v4.webp",
  desksTwo: "/assets/cloud-studios/desks-d2-v4.webp",
  meeting: "/assets/cloud-studios/meeting-hero-v2.webp",
  meetingM1: "/assets/cloud-studios/meeting-m1.webp",
  meetingClassroom: "/assets/cloud-studios/meeting-classroom-v3.webp",
  meetingTwo: "/assets/cloud-studios/meeting-2-v2.webp",
  meetingFour: "/assets/cloud-studios/meeting-4-v2.webp",
  virtual: "/assets/cloud-studios/virtual-hero-v2.webp",
  experiences: "/assets/cloud-studios/experiences-hero-v4.webp",
  community: "/assets/cloud-studios/community-hero-v3.webp",
  building: "/assets/cloud-studios/building-v4.webp",
  location: "/assets/cloud-studios/location-building-hd-v6.webp",
  location4k: "/assets/cloud-studios/location-building-hd-v6-4k.webp",
  mosaicOffice: "/assets/cloud-studios/mosaic-office-v2.webp",
  mosaicMeeting: "/assets/cloud-studios/mosaic-meeting-v2.webp",
  mosaicAddress: "/assets/cloud-studios/location-building-hd-v6.webp",
  mosaicCommunity: "/assets/cloud-studios/mosaic-community-v2.webp",
};

export const imageDimensions = {
  "/assets/cloud-studios/logo.webp": [1161, 1280],
  "/assets/cloud-studios/office-o1-v4.webp": [1467, 1072],
  "/assets/cloud-studios/office-o2-v4.webp": [1672, 940],
  "/assets/cloud-studios/office-o3-v4.webp": [1672, 941],
  "/assets/cloud-studios/desks-hero-v4.webp": [1536, 1024],
  "/assets/cloud-studios/desks-wide-v4.webp": [1672, 941],
  "/assets/cloud-studios/desks-d2-v4.webp": [1672, 941],
  "/assets/cloud-studios/meeting-hero-v2.webp": [1538, 1023],
  "/assets/cloud-studios/meeting-m1.webp": [1448, 1086],
  "/assets/cloud-studios/meeting-classroom-v3.webp": [1280, 729],
  "/assets/cloud-studios/meeting-2-v2.webp": [1528, 1029],
  "/assets/cloud-studios/meeting-4-v2.webp": [1710, 919],
  "/assets/cloud-studios/virtual-hero-v2.webp": [1537, 1023],
  "/assets/cloud-studios/experiences-hero-v4.webp": [1448, 1086],
  "/assets/cloud-studios/community-hero-v3.webp": [1536, 1024],
  "/assets/cloud-studios/building-v4.webp": [1660, 948],
  "/assets/cloud-studios/location-building-hd-v6.webp": [2048, 1170],
  "/assets/cloud-studios/location-building-hd-v6-4k.webp": [4096, 2340],
  "/assets/cloud-studios/mosaic-office-v2.webp": [1468, 1071],
  "/assets/cloud-studios/mosaic-meeting-v2.webp": [1402, 1122],
  "/assets/cloud-studios/mosaic-community-v2.webp": [1529, 1028],
};

export function imageSizeFor(source) {
  const pair = imageDimensions[source];
  return pair ? { width: pair[0], height: pair[1] } : {};
}

// Exclude the 4096w high-DPR srcset derivative from background cache warming; browsers request it via srcSet only when needed.
export const allImageSources = [
  ...new Set(Object.entries(assets).filter(([key]) => key !== "location4k").map(([, source]) => source)),
];

export const routes = [
  ["/", "Home"],
  ["/office-suites", "Office Suites"],
  ["/dedicated-desks", "Dedicated Desks"],
  ["/meeting-rooms", "Meeting Rooms"],
  ["/virtual-office-auckland", "Virtual Office"],
  ["/experiences", "Experiences"],
  ["/community", "Community"],
  ["/contact", "Contact"],
  ["/book-a-tour", "Book a Tour"],
  ["/pricing", "Pricing"],
  ["/faq", "FAQ"],
  ["/privacy-policy", "Privacy Policy"],
  ["/workplace-policy", "Workplace Policy"],
  ["/terms-of-service", "Terms of Service"],
  ["/location", "Location"],
];

export const services = [
  {
    path: "/office-suites",
    eyebrow: "Private, serviced and ready",
    title: "Private Office Suites",
    summary: "Premium serviced offices in Epsom, Auckland, for people who value privacy, focus and a polished place to meet clients.",
    price: "From $1,200 + GST / month",
    offer: { price: 1200, unit: "month", from: true },
    availability: "Waitlist open · M2 team suite POA",
    image: assets.office,
    imageAlt: "Furnished private office at Cloud Studios",
    features: ["Furnished, lockable rooms", "Internet, utilities and shared amenities", "Flexible terms and room to scale"],
  },
  {
    path: "/dedicated-desks",
    eyebrow: "Your own desk, every day",
    title: "Dedicated Desks",
    summary: "A fixed, reserved workstation in a calm Epsom coworking space, available part-time or full-time.",
    price: "From $300 + GST / month",
    offer: { price: 300, unit: "month", from: true },
    image: assets.desks,
    imageAlt: "Dedicated desk workspace at Cloud Studios",
    features: ["A desk that stays yours", "Meeting-room options", "A clear path into a private office"],
  },
  {
    path: "/meeting-rooms",
    eyebrow: "Meet, present and train",
    title: "Meeting Rooms",
    summary: "A practical, professional meeting and training room in Epsom with fast internet and straightforward booking.",
    price: "From $60 + GST / hour",
    offer: { price: 60, unit: "hour", from: true },
    image: assets.meeting,
    imageAlt: "Cloud Studios meeting room set for a workshop",
    features: ["Up to 12 boardroom-style", "20+ for presentations", "65-inch interactive display and HDMI"],
  },
  {
    path: "/virtual-office-auckland",
    eyebrow: "A credible Auckland presence",
    title: "Virtual Office",
    summary: "Use a professional Epsom business address with mail handling, without taking a permanent office.",
    price: "$108 + GST / month",
    offer: { price: 108, unit: "month" },
    image: assets.virtual,
    imageAlt: "Cloud Studios staff member sorting mail for virtual office clients",
    features: ["Professional business address", "Mail handling", "Upgrade when your workspace needs change"],
  },
];

export const pricing = {
  offices: [
    { name: "O1", detail: "Private office", status: "Leased" },
    { name: "O2", detail: "Private office", status: "Leased" },
    { name: "O3", detail: "Private office", status: "Leased" },
    { name: "P2", detail: "Private office", status: "Leased" },
    { name: "P1", detail: "Private office", status: "Leased" },
    { name: "M2", detail: "Team suite · whole room", status: "POA" },
  ],
  desks: [
    ["Part-time dedicated desk", "From $300 + GST / month"],
    ["Full-time dedicated desk", "From $430 + GST / month"],
    ["M2 team suite · up to 8", "POA"],
  ],
  meeting: [
    ["Hourly", "$60 / hour (+GST)"],
    ["Half day (up to 4 hours)", "$200 / half day (+GST)"],
    ["Full day (up to 8 hours)", "$360 / day (+GST)"],
  ],
};

export const availabilityChecked = "1 September 2026";

// One price list for /pricing, built only from the published figures above so the page cannot drift from the service pages.
const [deskPartTime, deskFullTime, teamSuite] = pricing.desks;
const [meetingHourly, meetingHalfDay, meetingFullDay] = pricing.meeting;
export const priceList = [
  { service: "Private office suite", path: "/office-suites", option: "Furnished, lockable suite for 1–4 people", price: services[0].price, detail: "Internet, utilities, coffee and shared amenities included · all five suites leased, waitlist open" },
  { service: "M2 team suite", path: "/office-suites", option: "Whole room for up to 8 people", price: teamSuite[1], detail: "Priced on application" },
  { service: "Dedicated desk", path: "/dedicated-desks", option: deskPartTime[0], price: deskPartTime[1], detail: "A reserved desk a few days per week" },
  { service: "Dedicated desk", path: "/dedicated-desks", option: deskFullTime[0], price: deskFullTime[1], detail: "Your desk every weekday" },
  { service: "Meeting & training room", path: "/meeting-rooms", option: meetingHourly[0], price: meetingHourly[1], detail: "Seats 12 boardroom-style or 20+ for presentations" },
  { service: "Meeting & training room", path: "/meeting-rooms", option: meetingHalfDay[0], price: meetingHalfDay[1], detail: "65-inch interactive display, HDMI and fast internet included" },
  { service: "Meeting & training room", path: "/meeting-rooms", option: meetingFullDay[0], price: meetingFullDay[1], detail: "Ask about recurring or multi-day bookings" },
  { service: "Virtual office", path: "/virtual-office-auckland", option: "Business address and mail handling", price: services[3].price, detail: "A professional Epsom address without a permanent office" },
];

// Short, quotable answers for /pricing and llms.txt. Every figure matches the price data above (tests check it); the other
// lines repeat facts the owner confirmed and the FAQ already publishes. Opening hours stay out of structured data.
export const quickAnswers = [
  ["Private office suites", `${services[0].price} for 1–4 people, with internet, utilities, coffee and shared amenities included. All five suites are leased and the waitlist is open. The M2 team suite for up to 8 people is priced on application.`],
  ["Dedicated desks", `${deskPartTime[1]} part-time (a reserved desk a few days a week) or ${deskFullTime[1].replace("From ", "")} full-time (every weekday). Fixed seating, so you can leave your setup in place.`],
  ["Meeting & training room", "$60 + GST an hour, $200 a half day (up to 4 hours) or $360 a full day (up to 8 hours). Seats 12 boardroom-style or 20+ for presentations, with a 65-inch interactive display, HDMI and fast internet."],
  ["Virtual office", `${services[3].price} for a professional Epsom business address with mail handling.`],
  ["What's on the price list", "Private office suites, dedicated desks (part-time or full-time), meeting and training room hire and a virtual office. Hot desks and day passes are not on the published price list."],
  ["Parking", "Free street parking nearby. On-site parking by arrangement, subject to availability."],
  ["Hours and facilities", "Open 8:00 am to 2:00 am, seven days a week. Showers, lockers, printing and air conditioning."],
  ["Where", "Level 2, 109 Great South Road, Epsom, Auckland 1051, close to Newmarket. All prices are in NZD and exclude GST."],
];

export const pricingSummary ="Cloud Studios prices in Epsom, Auckland: private office suites from $1,200 + GST a month, dedicated desks from $300 + GST a month part-time or $430 + GST full-time, meeting and training room hire at $60 + GST an hour, $200 a half day or $360 a full day, and a virtual office (business address and mail handling) at $108 + GST a month.";

export const servicePages = {
  offices: {
    title: "Private Office Suites",
    intro: "Cloud Studios private office suites in Epsom, Auckland are furnished, lockable rooms for 1–4 people, with Wi-Fi, utilities and shared amenities included.",
    kicker: "From $1,200 + GST / month · all-inclusive · waitlist open",
    action: { label: "Book a viewing", to: "/book-a-tour?interest=Office%20Suites#tour-form" },
    gallery: [assets.officeOne, assets.officeTwo, assets.officeThree],
    facts: [
      ["Team fit", "Private suites for 1–4 people"],
      ["Included", "Fast Wi-Fi, utilities, coffee and shared amenities"],
      ["Ready to use", "Furnished, lockable rooms with meeting rooms available"],
      ["Terms & access", "Flexible terms; on-site parking by arrangement"],
    ],
    faqs: [
      ["Do you offer flexible terms?", "Yes. Office suites can be arranged on flexible terms without a long lease lock-in. Availability depends on suite size."],
      ["What is included?", "High-speed Wi-Fi, utilities, coffee, shared amenities and a furnished setup are included."],
      ["How do I check availability?", "All five private suites are currently leased. Join the waitlist or ask about the M2 team suite, which is available by quote."],
    ],
  },
  desks: {
    title: "Dedicated Desks in Epsom",
    intro: "A Cloud Studios dedicated desk is your own reserved workstation in a quiet Epsom coworking space near Newmarket, part-time or full-time.",
    kicker: "From $300 + GST / month",
    action: { label: "Book a desk tour", to: "/book-a-tour?interest=Dedicated%20Desks#tour-form" },
    gallery: [assets.desksWide, assets.desks, assets.desksTwo],
    facts: [
      ["Part-time", "A reserved desk a few days per week from $300 + GST"],
      ["Full-time", "Your desk every weekday from $430 + GST"],
      ["Consistent setup", "Fixed seating means you can leave your setup in place"],
      ["Room to grow", "Meeting rooms are available, with a path into a private office"],
    ],
    faqs: [
      ["What is a dedicated desk?", "It is a reserved workstation that stays yours, avoiding the daily pack-down of casual hot desking."],
      ["Can a small team sit together?", "Ask about grouped desks or the M2 team suite for up to eight people."],
      ["Can I meet clients here?", "Yes. Professional meeting rooms can be booked when you need them."],
    ],
  },
  meeting: {
    title: "Meeting & Training Room Hire",
    image: assets.meetingM1,
    intro: "Cloud Studios hires out a meeting and training room in Epsom, near Newmarket, seating 12 boardroom-style or 20+ for presentations.",
    kicker: "$60 / hour (+GST) · clear confirmation",
    action: { label: "Check availability", to: "/contact?interest=Meeting%20Rooms#enquiry" },
    gallery: [assets.meetingM1, assets.meetingFour, assets.meetingClassroom],
    facts: [
      ["Capacity", "12 boardroom-style or 20+ in presentation format"],
      ["AV included", "65-inch interactive display, HDMI and fast internet"],
      ["Flexible sessions", "Hourly, half-day, full-day and recurring bookings"],
      ["Access", "Epsom near Newmarket, with on-site parking by arrangement and free street parking nearby"],
    ],
    faqs: [
      ["What are the rates?", "Rates are $60 per hour, $200 per half day (up to 4 hours) or $360 per full day (up to 8 hours), all plus GST. Ask about recurring or multi-day pricing."],
      ["How many people fit?", "The room seats 12 comfortably in boardroom format and can accommodate more than 20 for presentations."],
      ["What technology is included?", "A 65-inch interactive display, professional screen, HDMI connection and fast internet are included."],
    ],
  },
  virtual: {
    title: "Virtual Office Services",
    intro: "A Cloud Studios virtual office gives your business a professional Epsom, Auckland address with mail handling, without renting a permanent office.",
    kicker: "$108 + GST / month · address and mail handling",
    action: { label: "Ask about virtual office", to: "/contact?interest=Virtual%20Office#enquiry" },
    gallery: [assets.virtual, assets.building, assets.community],
    facts: [
      ["Professional presence", "A real Epsom business address near Newmarket"],
      ["Mail handling", "A practical address service without a full-time office"],
      ["Cost control", "An alternative to renting space you do not need every day"],
      ["Upgrade path", "Move into a dedicated desk or office suite as you grow"],
    ],
    faqs: [
      ["What is a virtual office?", "It provides a professional business address without renting a full-time physical office, with mail handling available."],
      ["How much is a virtual office?", "A Cloud Studios virtual office is $108 + GST per month for a professional Epsom business address with mail handling."],
      ["Is Epsom a suitable business address?", "Epsom is a central, well-known Auckland location close to Newmarket."],
      ["Can I upgrade later?", "Yes. You can move into a dedicated desk or private office when you need physical workspace."],
    ],
  },
};

export const faqs = [
  ["What kind of workspace is Cloud Studios?", "Cloud Studios is a managed serviced office and coworking space in Epsom. It is designed as a quiet, low-density, work-focused environment rather than a large social coworking floor."],
  ["Where is Cloud Studios located?", contact.address],
  ["What are the opening hours?", "Cloud Studios is open from 8:00 am to 2:00 am, seven days a week."],
  ["Is parking available?", "Free street parking is available nearby. On-site parking may be available by arrangement and is subject to availability."],
  ["What facilities are available?", "Members can use showers, lockers, printing and air conditioning, alongside fast Wi-Fi, coffee and the shared amenities."],
  ["Who is the space best suited to?", "The space suits consultants, advisers, brokers, accountants, agencies, remote professionals and small teams who want a calm professional base."],
  ["What is included with a private office?", "Private suites are furnished and lockable, with internet, utilities and access to shared amenities included."],
  ["What is a dedicated desk?", "A dedicated desk is a fixed workstation reserved for you, so you can leave your setup in place between visits."],
  ["How many people fit in the meeting room?", "The main room seats up to 12 boardroom-style and can accommodate more than 20 people for presentations."],
  ["Can I use Cloud Studios as my business address?", "Yes. Virtual office services include a professional Epsom business address and mail handling."],
  ["How much does it cost to hire the meeting room?", "Meeting and training room hire at Cloud Studios in Epsom is $60 per hour, $200 per half day (up to 4 hours) or $360 per full day (up to 8 hours), all plus GST. Ask about recurring or multi-day bookings."],
  ["How much is a dedicated desk?", "Dedicated desks start from $300 + GST per month part-time and from $430 + GST per month full-time."],
  ["How much is a virtual office?", "A virtual office at Cloud Studios is $108 + GST per month, for a professional Epsom business address with mail handling."],
  ["How much is a private office?", "Private office suites start from $1,200 + GST per month, including internet, utilities and shared amenities. The M2 team suite for up to eight people is priced on application."],
];

export const pageMeta = {
  "/": { title: "Cloud Studios | Serviced Offices & Coworking Epsom", description: "Premium serviced offices, dedicated desks, meeting rooms and virtual office services at 109 Great South Road, Epsom, Auckland." },
  "/office-suites": { title: "Private Office Suites Epsom | Cloud Studios", description: "Furnished, lockable serviced offices for small teams in Epsom, with flexible terms, included utilities and free street parking nearby." },
  "/dedicated-desks": { title: "Dedicated Desks Epsom Auckland | Cloud Studios", description: "Part-time and full-time reserved desks in a quiet professional workspace near Newmarket, from $300 + GST per month." },
  "/meeting-rooms": { title: "Meeting & Training Room Hire Epsom | Cloud Studios", description: "Hire a meeting and training room near Newmarket for up to 12 boardroom-style or 20+ presentation-style, from $60 + GST per hour." },
  "/virtual-office-auckland": { title: "Virtual Office & Business Address Epsom | Cloud Studios", description: "A professional Epsom business address with mail handling for $108 + GST a month, for Auckland businesses that do not need a permanent office." },
  "/experiences": { title: "Training, Workshops & Private Sessions | Cloud Studios", description: "A premium Epsom setting for training, workshops, presentations and carefully planned private sessions." },
  "/community": { title: "Professional Workspace Community Epsom | Cloud Studios", description: "A calm, work-oriented community for independent professionals and small teams in Epsom, Auckland." },
  "/contact": { title: "Contact Cloud Studios Epsom", description: "Contact Cloud Studios about serviced offices, desks, meeting rooms, virtual office services or experiences in Epsom." },
  "/book-a-tour": { title: "Book a Cloud Studios Tour | Epsom Auckland", description: "Request a quick, no-pressure tour of Cloud Studios at 109 Great South Road, Epsom." },
  "/pricing": { title: "Workspace Prices Epsom Auckland | Cloud Studios", description: "Cloud Studios prices in Epsom, Auckland: offices from $1,200/mo, dedicated desks from $300/mo, meeting rooms from $60/hr and virtual office $108/mo + GST." },
  "/faq": { title: "Cloud Studios FAQ | Epsom Workspace", description: "Answers about Cloud Studios office suites, dedicated desks, meeting rooms, virtual office services, access and parking." },
  "/privacy-policy": { title: "Privacy Policy | Cloud Studios", description: "How Cloud Studios handles information submitted through enquiries, tour requests and website use." },
  "/workplace-policy": { title: "Workplace Policy | Cloud Studios", description: "Professional conduct, access, shared-space, guest, safety and privacy expectations at Cloud Studios." },
  "/terms-of-service": { title: "Terms of Service | Cloud Studios", description: "Terms governing use of the Cloud Studios website, enquiries and confirmed bookings." },
  "/location": { title: "Cloud Studios Location | Epsom Auckland", description: "Find Cloud Studios at Level 2, 109 Great South Road, Epsom, Auckland, close to Newmarket, with free street parking nearby and on-site parking by arrangement." },
};

export function imagePreloadsForPath(path) {
  const routeImages = {
    "/": [assets.desksTwo, assets.officeTwo, assets.meeting],
    "/office-suites": [assets.office],
    "/dedicated-desks": [assets.desks],
    "/meeting-rooms": [assets.meetingM1],
    "/virtual-office-auckland": [assets.virtual],
    "/experiences": [assets.experiences],
    "/community": [assets.community],
    "/contact": [assets.building],
    "/book-a-tour": [assets.meetingFour],
    "/location": [assets.location],
  };
  return [assets.logo, ...(routeImages[path] || [])];
}

export function normalizePath(path = "/") {
  return path.length > 1 ? path.replace(/\/+$/, "") || "/" : "/";
}

export function socialImageForPath(path) {
  const [, hero] = imagePreloadsForPath(normalizePath(path));
  return `${siteUrl}${hero && normalizePath(path) !== "/" ? hero : assets.location}`;
}

function faqEntity(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function structuredDataForPath(rawPath) {
  const path = normalizePath(rawPath);
  const businessId = `${siteUrl}/#business`;
  const pageUrl = `${siteUrl}${path}`;
  const meta = pageMeta[path];
  const graph = [];

  if (path === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: contact.brand,
      // Fallback Google may use as the search-result site name if it declines the preferred name.
      alternateName: "Cloud Studios Epsom",
      inLanguage: "en-NZ",
      publisher: { "@id": businessId },
    });
  }

  graph.push({
    "@type": "LocalBusiness",
    "@id": businessId,
    name: contact.brand,
    description: pageMeta["/"].description,
    url: `${siteUrl}/`,
    logo: `${siteUrl}${assets.logo}`,
    image: [assets.location, assets.office, assets.meetingM1, assets.desks].map((source) => `${siteUrl}${source}`),
    telephone: "+6492188670",
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Level 2, 109 Great South Road",
      addressLocality: "Epsom",
      addressRegion: "Auckland",
      postalCode: "1051",
      addressCountry: "NZ",
    },
    geo: { "@type": "GeoCoordinates", latitude: contact.latitude, longitude: contact.longitude },
    hasMap: contact.maps,
    sameAs: [contact.maps, ...contact.profiles],
    areaServed: "Auckland",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+6492188670",
      email: contact.email,
      areaServed: "NZ",
      availableLanguage: "en",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Workspace services",
      itemListElement: services.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item.title, url: `${siteUrl}${item.path}` } })),
    },
  });

  if (meta) {
    graph.push({
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: "en-NZ",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": businessId },
      primaryImageOfPage: socialImageForPath(path),
    });
  }

  const label = routes.find(([route]) => route === path)?.[1];
  if (label && path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: label, item: pageUrl },
      ],
    });
  }

  const service = services.find((item) => item.path === path);
  if (service) {
    const entity = {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.summary,
      url: pageUrl,
      image: `${siteUrl}${service.image}`,
      areaServed: "Auckland",
      provider: { "@id": businessId },
    };
    if (service.offer) {
      entity.offers = {
        "@type": "Offer",
        url: pageUrl,
        priceCurrency: "NZD",
        price: service.offer.price,
        description: service.price,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceCurrency: "NZD",
          price: service.offer.price,
          unitText: service.offer.unit,
          valueAddedTaxIncluded: false,
        },
      };
    }
    graph.push(entity);
    const page = servicePages[servicePageKeys[path]];
    if (page) graph.push(faqEntity(page.faqs));
  }

  if (path === "/meeting-rooms") {
    graph.push({
      "@type": "MeetingRoom",
      name: "Cloud Studios meeting and training room",
      description: servicePages.meeting.intro,
      maximumAttendeeCapacity: 20,
      containedInPlace: { "@id": businessId },
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "65-inch interactive display", value: true },
        { "@type": "LocationFeatureSpecification", name: "HDMI connection", value: true },
        { "@type": "LocationFeatureSpecification", name: "Fast internet", value: true },
      ],
    });
  }

  // Opening hours stay in page text only; structured data never states them.
  if (path === "/faq") graph.push(faqEntity(faqs.filter(([question]) => !/opening hours/i.test(question))));

  if (path === "/pricing") {
    const pricedTiers = [
      { name: "Private Office Suites", url: `${siteUrl}/office-suites`, description: services[0].price, price: 1200, unit: "month" },
      { name: "Part-time dedicated desk", url: `${siteUrl}/dedicated-desks`, description: deskPartTime[1], price: 300, unit: "month" },
      { name: "Full-time dedicated desk", url: `${siteUrl}/dedicated-desks`, description: deskFullTime[1], price: 430, unit: "month" },
      { name: "Meeting & training room (hourly)", url: `${siteUrl}/meeting-rooms`, description: meetingHourly[1], price: 60, unit: "hour" },
      { name: "Meeting & training room (half day, up to 4 hours)", url: `${siteUrl}/meeting-rooms`, description: meetingHalfDay[1], price: 200, unit: "half day" },
      { name: "Meeting & training room (full day, up to 8 hours)", url: `${siteUrl}/meeting-rooms`, description: meetingFullDay[1], price: 360, unit: "day" },
      { name: "Virtual Office", url: `${siteUrl}/virtual-office-auckland`, description: services[3].price, price: 108, unit: "month" },
    ];
    graph.push({
      "@type": "OfferCatalog",
      "@id": `${pageUrl}#prices`,
      name: "Cloud Studios workspace prices",
      url: pageUrl,
      itemListElement: pricedTiers.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        url: tier.url,
        description: tier.description,
        priceCurrency: "NZD",
        price: tier.price,
        priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "NZD", price: tier.price, unitText: tier.unit, valueAddedTaxIncluded: false },
        itemOffered: { "@type": "Service", name: tier.name, url: tier.url, provider: { "@id": businessId } },
      })),
    });
    graph.push(faqEntity(faqs.filter(([question]) => question.startsWith("How much"))));
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

const servicePageKeys = { "/office-suites": "offices", "/dedicated-desks": "desks", "/meeting-rooms": "meeting", "/virtual-office-auckland": "virtual" };

export function validateForm(values, required) {
  const errors = Object.fromEntries(required.filter((name) => !String(values[name] || "").trim()).map((name) => [name, "This field is required."]));
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  return errors;
}

export function classifyIntent(href = "", explicit = "") {
  return explicit || (href.startsWith("tel:") ? "phone_click" : href.startsWith("mailto:") ? "email_click" : href.includes("google.com/maps") ? "map_click" : "");
}
