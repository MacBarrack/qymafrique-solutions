export type ApproachStep = {
  title: string
  body: string
}

export type Project = {
  slug: string
  title: string
  shortTitle: string
  category: string
  description: string
  intro: string
  image: string
  detailImage?: string
  detailCaption?: string
  url: string
  tags: string[]
  year: string
  client: string
  location: string
  platform: string
  services: string[]
  challenge: string
  approach: ApproachStep[]
  built: string[]
  outcome: string
  results: string[]
  accent: string
}

export const projects: Project[] = [
  {
    slug: "digikadi",
    title: "DigiKadi",
    shortTitle: "DigiKadi",
    category: "Event Tech",
    description:
      "Digital invitation cards with RSVP, mobile-money contributions and QR gate check-in for events across Tanzania.",
    intro:
      "DigiKadi turns a printed invitation card into a complete event operating system: personalised digital cards delivered over WhatsApp and SMS, real-time RSVPs, direct mobile-money contributions, and offline-ready QR gate check-in.",
    image: "/work/digikadi.webp",
    detailImage: "/work/digikadi-detail.webp",
    detailCaption: "Platform figures and feature overview on the DigiKadi homepage",
    url: "https://digikadi.vercel.app",
    tags: ["Invitations", "Payments", "QR Check-in"],
    year: "2026",
    client: "DigiKadi Tanzania",
    location: "Dar es Salaam, Tanzania",
    platform: "Next.js · Vercel",
    services: ["Product design", "Web development", "Payments integration", "Bilingual UX (SW/EN)"],
    challenge:
      "Organisers of weddings, send-offs, kitchen parties, memorials and fundraisers were running the whole guest experience across printed cards, manual pledge spreadsheets and cash collections. Guests ranged from smartphone users to elders on basic phones, contributions arrived on several mobile-money rails, and gate entry on the day had to stay orderly even where the network was unreliable. Money also had to reach the organiser directly, without the platform holding funds.",
    approach: [
      {
        title: "Design the card first",
        body: "Templates are tailored to each kind of celebration — Swahili-coast weddings, send-offs, kitchen parties, memorials and fundraisers — and personalised with every guest's name, table and a unique QR code.",
      },
      {
        title: "Reach every guest",
        body: "Cards go out in one batch over WhatsApp, with automatic SMS fallback for guests on basic phones or elders. Language and delivery match how Tanzanian families actually communicate.",
      },
      {
        title: "Collect and verify on the day",
        body: "Guests RSVP and contribute on the same page via M-Pesa, Mixx by Yas, Airtel Money, HaloPesa or card. Ushers scan each guest's QR at the gate with an offline-ready scanner that prevents duplicate entry.",
      },
    ],
    built: [
      "Personalised digital invitation cards with guest names and seating",
      "WhatsApp delivery with automatic SMS fallback",
      "RSVP tracking and a live guest list",
      "Mobile-money and card contributions with instant confirmation",
      "Direct-to-organiser payouts with a transparent 3.5% platform fee",
      "Offline-ready QR gate check-in and lightweight scanner",
      "Bilingual English / Swahili interface",
      "Curated design gallery with request-a-design flow",
    ],
    outcome:
      "DigiKadi now handles the full event journey in one place — from the first invitation to the gate scan. Printed card logistics and manual pledge spreadsheets are replaced by one designed, trackable flow, and every contribution settles straight to the organiser's account.",
    results: [
      "1,420+ events hosted across Tanzania, as reported on the platform",
      "285,000+ digital cards delivered via WhatsApp & SMS",
      "198,000+ guests checked in with sub-second QR scans",
    ],
    accent: "bg-amber-600",
  },
  {
    slug: "wad-sms",
    title: "WAD SMS — School Management & Safe Transport",
    shortTitle: "WAD SMS",
    category: "EdTech",
    description:
      "A connected school operating system linking leadership, teachers, parents and safe school transport in Tanzania.",
    intro:
      "WAD SMS connects leadership, teachers, parents and school transport into one modern operating system for growing schools across Tanzania — from admissions and attendance to fees, notices and the journey home.",
    image: "/work/wad-sms.webp",
    detailImage: "/work/wad-sms-detail.webp",
    detailCaption: "The School, Family and Transport pillars of the WAD SMS ecosystem",
    url: "https://wad-sms-v2.vercel.app",
    tags: ["School Ops", "Parent Portal", "Transport"],
    year: "2026",
    client: "W.A.D Insight",
    location: "Tanzania",
    platform: "Next.js · Vercel",
    services: ["Product strategy", "Web design", "Frontend development", "Bilingual UX (EN/SW)"],
    challenge:
      "Growing schools were juggling admissions, learning, attendance, finance, staff operations and transport across paper files and disconnected tools. Leadership needed a clear view of the whole school, teachers needed to get on with teaching, parents wanted visibility of learning, fees and notices, and transport needed accountability from the school gate to home.",
    approach: [
      {
        title: "One connected ecosystem",
        body: "Three clear portals — School, Family and Transport — share the same student and school record instead of living as separate systems.",
      },
      {
        title: "Built for every user",
        body: "Leadership runs admissions, attendance, finance and staff; teachers manage learning; parents follow their children's progress, fees and notices; transport teams coordinate vehicles, routes and safe handovers.",
      },
      {
        title: "Designed for Tanzania",
        body: "The site and product are bilingual English/Swahili, with a live demo and clearly scoped pricing so a school can see the value before committing.",
      },
    ],
    built: [
      "School portal for admissions, learning, attendance, finance and staff",
      "Parent portal for learning, fees, notices and transport updates",
      "Transport module for vehicles, routes, trips and safe handovers",
      "Bilingual English / Swahili experience",
      "Live demo access and portal explorer",
      "Pricing and feature overview",
    ],
    outcome:
      "Schools get a single, accountable view of daily operations, families stay in the loop without calling the office, and every trip from campus to home is recorded. The site gives W.A.D Insight a clear story to take to schools across Tanzania.",
    results: [
      "Three portals on one connected school record",
      "Bilingual experience for English and Swahili speakers",
      "Live demo and pricing available from the first screen",
    ],
    accent: "bg-orange-600",
  },
  {
    slug: "snl-auditors",
    title: "SNL Auditors",
    shortTitle: "SNL Auditors",
    category: "Professional Services",
    description:
      "A trust-first website for an ICPAK-certified audit, tax and advisory firm helping Kenyan businesses stay compliant.",
    intro:
      "SNL Auditors helps Kenyan businesses stay compliant, grow confidently and make smarter financial decisions — from statutory audits to tax planning and advisory. The website reads the way those clients buy: credentials first, then proof.",
    image: "/work/snl-auditors.webp",
    detailImage: "/work/snl-auditors-detail.webp",
    detailCaption: "Client success stories and firm details on the SNL Auditors website",
    url: "https://snl-auditors.vercel.app",
    tags: ["Audit", "Tax", "Advisory"],
    year: "2026",
    client: "SNL Auditors",
    location: "Westlands, Nairobi",
    platform: "Next.js · Vercel",
    services: ["Web design", "Frontend development", "Content structure", "Lead capture"],
    challenge:
      "An accounting firm's website lives or dies on trust. SNL needed to communicate ICPAK certification and the depth of its services — auditing and assurance, tax and compliance, bookkeeping, payroll, ERP integration — and then turn that credibility into booked consultations. It also needed to show real client outcomes instead of generic slogans.",
    approach: [
      {
        title: "Lead with credentials",
        body: "ICPAK Certified, Tax & Compliance and Trusted Partner signals sit in the hero alongside the core promise: financial excellence for Kenyan businesses.",
      },
      {
        title: "Structure the services",
        body: "Service cards and a full services directory make it easy to find statutory audits, KRA filing, tax planning or ERP support in one step.",
      },
      {
        title: "Prove it with case studies",
        body: "Client success stories — an ERP integration for a Nairobi manufacturer and a tax restructure for a four-property hotel group — do the selling a services page alone cannot.",
      },
    ],
    built: [
      "Hero with a consultation booking call to action",
      "Service cards and full services overview",
      "Client case studies from manufacturing and hospitality",
      "About and insights pages",
      "Contact page with phone, email and Westlands address",
      "Mobile-first navigation with a persistent Get Started action",
    ],
    outcome:
      "SNL Auditors has a professional front door that qualifies enquiries before the first call: visitors see the certifications, the services and the outcomes, then book a consultation. The structure also gives the firm room to publish new insights and case studies over time.",
    results: [
      "Credential-led positioning on the very first screen",
      "Two client case studies surfaced on the homepage",
      "Direct path from visit to consultation booking",
    ],
    accent: "bg-blue-600",
  },
  {
    slug: "aqili",
    title: "AQILI",
    shortTitle: "AQILI",
    category: "Digital Publishing",
    description:
      "A publishing and marketplace platform for ebooks, audiobooks, writer awards and transparent payouts.",
    intro:
      "AQILI is a digital publishing platform built for serious publishing: writers release ebooks and chaptered audiobooks, readers buy without a subscription, and the community celebrates and pays its creators transparently.",
    image: "/work/aqili.webp",
    url: "https://aqili-woad.vercel.app",
    tags: ["Publishing", "Audiobooks", "Payments"],
    year: "2026",
    client: "AQILI",
    location: "Africa · USD & KES payouts",
    platform: "Next.js · Vercel · Paystack",
    services: ["Product design", "Web application development", "Payments integration", "Design system"],
    challenge:
      "Independent writers wanted a credible home for their work without putting readers behind yet another subscription wall. The platform had to protect quality before paid release, deliver a smooth reading and listening experience in sync, run a community awards programme with live voting, and settle earnings transparently in local and international currencies.",
    approach: [
      {
        title: "A quality gate before release",
        body: "Every paid ebook or audiobook passes editorial review — rights, metadata and payment settlement are verified before it goes live in the marketplace.",
      },
      {
        title: "Read and listen in sync",
        body: "Reflowable EPUB and archival PDF editions sit alongside chaptered audiobooks, sharing bookmarks and progress tracking across desktop and mobile.",
      },
      {
        title: "Pay writers transparently",
        body: "Writer packages with a 14-day trial and zero reader fees, a community awards vote for standout authors, and a Paystack payout ledger that logs every M-Pesa and bank transfer with references and timestamps.",
      },
    ],
    built: [
      "Marketplace discovery with top picks, ebooks, audiobooks, bundles and rankings",
      "Full ebook catalogue with genre filters, search and sorting",
      "Synced ebook and chaptered audiobook reader experience",
      "Writer onboarding, packages and pricing",
      "Community writer awards with live voting",
      "Paystack payout ledger for USD and KES earnings",
      "Dark editorial design system built on JetBrains Mono, Lora and Plus Jakarta Sans",
    ],
    outcome:
      "AQILI brings the whole publishing pipeline together — editorial review, distribution, reader experience, awards and payouts — in a single dark, editorial interface. Writers can publish once and earn from readers and listeners everywhere, while readers start without a subscription.",
    results: [
      "Zero reader subscription fees",
      "14-day writer trial with a transparent 15% commission on paid sales",
      "Each payout tracked to its Paystack transfer reference",
    ],
    accent: "bg-rose-600",
  },
  {
    slug: "evuptiki",
    title: "Evuptiki",
    shortTitle: "Evuptiki",
    category: "Events & Ticketing",
    description:
      "Event discovery and ticketing with QR gate scanning for concerts, summits and community events across Kenya.",
    intro:
      "Evuptiki is a Kenyan platform for concerts, festivals, tech summits and cultural gatherings — discover events, book a verified digital ticket, and get in with a QR scan at the gate.",
    image: "/work/evuptiki.webp",
    detailImage: "/work/evuptiki-detail.webp",
    detailCaption: "Featured and recent events on the Evuptiki platform",
    url: "https://evuptiki.vercel.app",
    tags: ["Ticketing", "QR Entry", "Events"],
    year: "2026",
    client: "Evuptiki",
    location: "Kenya",
    platform: "Web app · Vercel",
    services: ["Product design", "Platform development", "Organiser tools", "Gate scanner PWA"],
    challenge:
      "Event organisers were stitching together ticketing, promotion and door entry from different providers. They needed one place to publish events and sell tickets, a way to scan guests quickly without depending on the venue's network, and protection against duplicate and fraudulent tickets.",
    approach: [
      {
        title: "Discovery first",
        body: "A featured event carousel, clear categories and an archive of past events give the platform a real audience to sell to — not just another checkout link.",
      },
      {
        title: "A ticketing core that works at the door",
        body: "Tickets carry an instant QR code, and the gate scanner runs online or offline using the BarcodeDetector API, with double-entry prevention and an offline cache.",
      },
      {
        title: "One platform for every service",
        body: "Organisers get an organiser console, gate scanner and ticketing pages alongside event management and coordination services.",
      },
    ],
    built: [
      "Event discovery with featured carousel and category browsing",
      "Digital ticketing with instant QR codes",
      "Gate scanner PWA with offline cache and duplicate prevention",
      "Organiser console for creating and managing events",
      "Event archive for past events",
      "Event management and production services pages",
    ],
    outcome:
      "Evuptiki gives organisers one platform for discovery, ticketing and door entry, and gives attendees a fast, verified booking experience. Tickets are validated in milliseconds, even when the venue has poor connectivity.",
    results: [
      "Sub-100ms QR scanning at the gate",
      "Offline-ready check-in with double-entry prevention",
      "Discovery across community, business, tech, arts and education events",
    ],
    accent: "bg-indigo-600",
  },
  {
    slug: "nitibu-healthcare",
    title: "Nitibu Healthcare",
    shortTitle: "Nitibu Healthcare",
    category: "Healthcare Supply",
    description:
      "An institutional medical equipment and dialysis supply platform for hospitals across East & Central Africa.",
    intro:
      "Nitibu Healthcare supplies certified clinical equipment, dialysis systems and sterile consumables to hospitals across East & Central Africa — with technical specs, institutional quotes and 48-hour dispatch from its Nairobi warehouse.",
    image: "/work/nitibu-healthcare.webp",
    detailImage: "/work/nitibu-healthcare-detail.webp",
    detailCaption: "Verified medical stock with specification-led product cards",
    url: "https://www.nitibuhealthcare.com",
    tags: ["Medical Supply", "Dialysis", "B2B"],
    year: "2026",
    client: "Nitibu Healthcare",
    location: "AEA Plaza, Valley Rd, Nairobi",
    platform: "Web platform · Vercel",
    services: ["E-commerce development", "Product catalogue", "Quote-to-order flow", "Content architecture"],
    challenge:
      "Hospital procurement teams and county health networks buy on specification, not impulse. They need detailed technical data, certification dossiers and formal quotes. Nitibu needed a catalogue that could hold 91 products with full specs, replace slow email-based quotation, and present its dialysis care and distribution capability in one credible place.",
    approach: [
      {
        title: "A spec-first catalogue",
        body: "Every product carries a code, department, description, key specifications and a full spec sheet — from high-flux dialyzers to sterile syringes — so clinicians can compare on the numbers.",
      },
      {
        title: "A quote list, not just a cart",
        body: "Buyers add equipment and consumables to a quote list for formal proforma pricing within 24 hours, covering bulk quotes, county tenders and turnkey hospital setups.",
      },
      {
        title: "Show the supply chain",
        body: "The site tells the story of the catalogue, the 48-hour Nairobi dispatch, the dialysis network and compliance with ISO 13485 and PPB standards.",
      },
    ],
    built: [
      "91-product catalogue across six clinical departments",
      "Product pages with technical specifications and quote actions",
      "Quote cart and institutional RFQ form",
      "Dialysis and wholesale pages",
      "Nain Dialysis Center programme showcase",
      "Inquiry desk with ISO 13485 and PPB dossier notes",
    ],
    outcome:
      "Buyers can now research, specify and request a quote for clinical equipment in one flow. Quotes carry compliance dossiers, and stocked equipment dispatches from the Nairobi warehouse within 48 hours.",
    results: [
      "91 medical products published with full specifications",
      "24-hour quote turnaround stated on the site",
      "48-hour dispatch from the Nairobi warehouse",
    ],
    accent: "bg-cyan-600",
  },
  {
    slug: "destiny-gadgets",
    title: "Destiny Gadgets",
    shortTitle: "Destiny Gadgets",
    category: "E-Commerce",
    description:
      "A fast, mobile-friendly gadget storefront with category browsing, search, cart, orders and current offers.",
    intro:
      "Destiny is a Nairobi-based gadgets store — phones, laptops, headphones, smartwatches and accessories — with a storefront built for easy browsing and quick checkout.",
    image: "/work/destiny-gadgets.webp",
    detailImage: "/work/destiny-gadgets-detail.webp",
    detailCaption: "Free shipping, returns and support messaging on the Destiny storefront",
    url: "https://destiny-orcin.vercel.app",
    tags: ["Retail", "Storefront", "Cart"],
    year: "2026",
    client: "Destiny Gadgets",
    location: "Nairobi, Kenya",
    platform: "Next.js · Vercel",
    services: ["E-commerce development", "Storefront design", "Product browsing", "Cart & orders"],
    challenge:
      "An electronics shop competing online needs shoppers to find products quickly, trust the pricing and offers, and get to checkout without friction. Destiny needed a storefront covering phones, laptops, audio, wearables and accessories, with product search, offers and an account/orders area.",
    approach: [
      {
        title: "A promotional storefront",
        body: "A bright hero pairs a 'Gadgets you'll love. Prices you'll trust.' message with featured offers and a first-order discount banner.",
      },
      {
        title: "Categories that guide browsing",
        body: "Product rails for phones, laptops and computers, headphones, speakers, watches, earbuds, mouse and accessories make discovery comfortable on any screen.",
      },
      {
        title: "Trust before checkout",
        body: "Free shipping, 7-day returns and 24/7 support sit on the page next to search, cart and orders, so buyers know exactly what to expect.",
      },
    ],
    built: [
      "Hero with promo banner and featured offers",
      "Category browse rails",
      "Product search",
      "Cart and order history",
      "Login and account area",
      "Trust and service highlights",
      "Newsletter subscription",
    ],
    outcome:
      "Destiny has a clean, modern storefront that makes its catalogue easy to browse and keeps trust signals visible throughout — from the offer banner to the newsletter signup.",
    results: [
      "Nine product categories surfaced on the homepage",
      "Search, cart and orders available site-wide",
      "Free shipping, 7-day returns and 24/7 support messaging",
    ],
    accent: "bg-green-700",
  },
  {
    slug: "twin-compass-tours",
    title: "Twin Compass Tours",
    shortTitle: "Twin Compass Tours",
    category: "Travel & Tourism",
    description:
      "A cinematic safari booking site with 10 curated African destinations, guest reviews and direct WhatsApp booking.",
    intro:
      "Twin Compass Tours crafts personal journeys through Kenya, Tanzania, Uganda and beyond. Their website makes planning a safari feel like the trip itself.",
    image: "/work/twin-compass-tours.webp",
    detailImage: "/work/twin-compass-tours-detail.webp",
    detailCaption: "Filterable destination explorer on the Twin Compass Tours website",
    url: "https://twinapp.vercel.app",
    tags: ["Safari", "Booking", "Destinations"],
    year: "2025",
    client: "Twin Compass Tours",
    location: "Nairobi, Kenya",
    platform: "Next.js · Vercel",
    services: ["Web design", "Frontend development", "Destination content", "Direct booking flow"],
    challenge:
      "A young East African tour operator (est. 2025) was competing with established safari brands and global booking platforms. It needed to showcase ten destinations — from the Masai Mara and Serengeti to Zanzibar, Bwindi and Ngorongoro — with rich photography, clear trip durations, and a way to convert interest into a conversation over phone or WhatsApp.",
    approach: [
      {
        title: "Make the destination the hero",
        body: "A visual carousel opens on 'Every mile, a memory is made', with packages and destinations one tap away.",
      },
      {
        title: "Help travellers browse with filters",
        body: "Destination cards are tagged and filterable by region and experience — East Africa, Southern Africa, Gorilla, Islands — with durations and descriptions.",
      },
      {
        title: "Show real proof and keep booking human",
        body: "Verified Google reviews sit beside direct calling, WhatsApp and a Book a Tour flow, so a traveller can talk to a person within seconds.",
      },
    ],
    built: [
      "Cinematic destination carousel",
      "10 curated destination cards with filters",
      "Package and destination browsing",
      "Google review showcase",
      "WhatsApp, call and tour booking actions",
      "Newsletter subscription",
    ],
    outcome:
      "Twin Compass Tours now presents a polished, trustworthy safari brand online, with every destination and booking path connected to a real conversation.",
    results: [
      "10 curated destinations in one browsable hub",
      "5.0-star guest reviews featured on the homepage",
      "Direct WhatsApp and call booking on every screen",
    ],
    accent: "bg-emerald-600",
  },
  {
    slug: "le-jardin-deden",
    title: "Le Jardin D'Eden Daycare",
    shortTitle: "Le Jardin D'Eden",
    category: "Education & Childcare",
    description:
      "A warm, conversion-focused website for a state-licensed Bronx daycare with programs, tours and a parent portal.",
    intro:
      "Le Jardin D'Eden is a licensed childcare centre in the Bronx, NY, caring for children from 6 weeks to 12 years. The website helps parents feel confident before they pick up the phone.",
    image: "/work/le-jardin-deden.webp",
    detailImage: "/work/le-jardin-deden-detail.webp",
    detailCaption: "Programs by developmental stage on the Le Jardin D'Eden website",
    url: "https://le-jardin-brown.vercel.app",
    tags: ["Daycare", "Programs", "Enrolment"],
    year: "2026",
    client: "Le Jardin D'Eden Daycare",
    location: "544 Pugsley Ave, Bronx, NY",
    platform: "Next.js · Vercel",
    services: ["Web design", "Frontend development", "Local SEO content", "Parent portal link"],
    challenge:
      "Parents research childcare on their phones, often late at night, and make decisions on trust. The centre needed to communicate its licensing, age-appropriate programs, class ratios, meals, safety and hours clearly — while making it easy to call, email or schedule a tour.",
    approach: [
      {
        title: "Lead with warmth and proof",
        body: "A playful 'Learning Through Play & Joy' hero with a 4.9/5 rating and State Licensed badge, plus enrol and book-tour buttons.",
      },
      {
        title: "Programs by developmental stage",
        body: "Four clear program cards — infant care, toddler, preschool and after-school — spell out exactly what each stage includes.",
      },
      {
        title: "Answer the parent questions",
        body: "A 'Why Parents Choose' section covers safety, ratios, curriculum, nutritious meals and daily updates, backed by testimonials and tour slots.",
      },
    ],
    built: [
      "Warm, animated hero with enrolment and tour actions",
      "Programs for infants, toddlers, preschool and after-school care",
      "'Why Parents Choose' feature section",
      "Parent testimonials",
      "Contact section with address, phone, email and hours",
      "Parent portal link and page translation options",
    ],
    outcome:
      "Parents can answer most of their questions on one page and book a tour or call the centre immediately. The website also gives the daycare stronger local search content for the Bronx area.",
    results: [
      "Hours, address and phone available on every screen",
      "Four age-specific programs explained clearly",
      "Reviews and licensing surfaced above the fold",
    ],
    accent: "bg-pink-600",
  },
  {
    slug: "africa-sojourners-of-hope",
    title: "Africa Sojourners of Hope",
    shortTitle: "Africa Sojourners of Hope",
    category: "Non-Profit",
    description:
      "A donation-ready website sharing the mission, programs and impact of a community non-profit across Africa.",
    intro:
      "Africa Sojourners of Hope (ASOH) empowers vulnerable children, youth and communities across Africa through education, health, mentorship and sustainable development. Its website is built to turn compassion into action.",
    image: "/work/africa-sojourners-of-hope.webp",
    detailImage: "/work/africa-sojourners-of-hope-detail.webp",
    detailCaption: "Featured programs and impact stories on the ASOH website",
    url: "https://africasojournersofhope.org",
    tags: ["Donations", "Programs", "Community"],
    year: "2026",
    client: "Africa Sojourners of Hope",
    location: "Nairobi, Kenya",
    platform: "Next.js · Vercel",
    services: ["Web design", "Donation flow", "Program storytelling", "Content architecture"],
    challenge:
      "ASOH needed to tell a story that spans education, health, community and development programs — and convince supporters that their giving makes a measurable difference. Visitors needed an obvious path to donate, get involved or partner, plus evidence of impact across communities.",
    approach: [
      {
        title: "A mission you can feel",
        body: "A striking hero — 'Empowering Africa's Future' — with Get Involved and Donate Now actions immediately in view.",
      },
      {
        title: "Programs with place and people",
        body: "Featured programs such as Daraja Taraji – Bridge of Hope in Nairobi, C.L.I.T.S street families reintegration in Kibera and the HALI Wellness Program in Mathare are presented as distinct, credible initiatives.",
      },
      {
        title: "Make giving transparent",
        body: "Impact figures, a beneficiary testimonial and clear 'how your support helps' steps build confidence before a donor commits.",
      },
    ],
    built: [
      "Hero with donation and involvement calls to action",
      "Featured program cards",
      "'Impact Made Simple' steps",
      "Beneficiary testimonials",
      "Impact statistics and story sections",
      "Newsletter signup and contact information",
    ],
    outcome:
      "ASOH now has a home online that supporters can find, trust and act on — whether they want to donate, volunteer, partner or follow the impact stories. The organisation lives at africasojournersofhope.org.",
    results: [
      "Donate and Get Involved actions above the fold",
      "Three featured programs highlighted",
      "Newsletter and contact channels for ongoing engagement",
    ],
    accent: "bg-red-600",
  },
  {
    slug: "otieno-justus-advocates",
    title: "Otieno Justus & Co Advocates",
    shortTitle: "Otieno Justus & Co",
    category: "Legal Services",
    description:
      "A confident, consultation-driven website for a Nairobi law firm serving individuals, businesses and institutions.",
    intro:
      "Otieno Justus & Co Advocates is a Nairobi law firm delivering professional legal representation and comprehensive counsel across Kenya. The website turns the firm's expertise into a clear first impression.",
    image: "/work/otieno-justus-advocates.webp",
    detailImage: "/work/otieno-justus-advocates-detail.webp",
    detailCaption: "Practice areas and firm overview below the hero",
    url: "https://justus-otieno.vercel.app",
    tags: ["Law Firm", "Consultation", "Corporate"],
    year: "2025",
    client: "Otieno Justus & Co Advocates",
    location: "Viewpark Towers, Nairobi",
    platform: "Web app · Vercel",
    services: ["Web design", "Frontend development", "Content structure", "Lead capture"],
    challenge:
      "The firm wanted a digital presence that matched the authority of a 15th-floor Nairobi practice. Prospective clients needed to understand the practice areas quickly, verify the firm's credentials — licensed by the Law Society of Kenya, serving clients since 2022 — and find an easy way to book a consultation.",
    approach: [
      {
        title: "Authority above the fold",
        body: "A full-bleed office hero with a clear promise — 'Your Trusted Legal Partner' — and two direct actions: start a consultation or explore services.",
      },
      {
        title: "Practice areas at a glance",
        body: "Key services — insurance defense, corporate law, commercial litigation, employment law, banking and finance — are surfaced clearly for both individuals and businesses.",
      },
      {
        title: "Always easy to reach",
        body: "Phone numbers, office address, email and working hours sit with a persistent consultation call to action on every screen.",
      },
    ],
    built: [
      "Hero with consultation and services actions",
      "Services section covering five practice areas",
      "About and team sections",
      "Contact section with office details and hours",
      "Mobile-ready navigation",
    ],
    outcome:
      "The firm now has a credible, professional digital front door that positions it on trust and makes it effortless for a prospective client to start a conversation.",
    results: [
      "Clear practice-area overview for five specialisms",
      "One-tap consultation call to action",
      "Professional presence that reflects the firm's seniority",
    ],
    accent: "bg-violet-600",
  },
  {
    slug: "ems-gs",
    title: "EMS-GS — Employee Management System",
    shortTitle: "EMS-GS",
    category: "Enterprise Software",
    description:
      "A secure employee management system with separate admin and employee portals for attendance, payroll and workforce operations.",
    intro:
      "EMS-GS is an employee management system that streamlines workforce operations, tracks attendance, manages payroll and gives staff and administrators their own secure portals.",
    image: "/work/ems-gs.webp",
    url: "https://ems-gs.vercel.app",
    tags: ["HR", "Payroll", "Portals"],
    year: "2026",
    client: "GreatStack",
    location: "Enterprise",
    platform: "Web app · Vercel",
    services: ["Product design", "Web application development", "Access control", "Admin dashboard"],
    challenge:
      "Teams managing attendance, leave and payroll in spreadsheets have no single source of truth and no separation between who can see what. EMS-GS needed to put workforce data behind secure role-based access, with a simple entry point for staff and administrators.",
    approach: [
      {
        title: "Two doors, one system",
        body: "The landing experience splits cleanly into an Admin Portal and an Employee Portal, each with its own sign-in and permissions.",
      },
      {
        title: "Clear security signals",
        body: "The site leads with secure access and a calm, enterprise-grade interface that builds confidence before login.",
      },
      {
        title: "Everyday workforce tasks",
        body: "Attendance tracking, payroll management and employee records live behind the login so teams can run operations from one place.",
      },
    ],
    built: [
      "Role-based admin and employee portals",
      "Secure sign-in entry experience",
      "Attendance tracking",
      "Payroll management",
      "Employee records and workforce overview",
    ],
    outcome:
      "EMS-GS gives administrators a controlled, secure way to run attendance and payroll, and gives employees a straightforward portal for their own records — no spreadsheets, no shared passwords.",
    results: [
      "Separate admin and employee access from the first screen",
      "Attendance and payroll in one secure system",
      "Clean, mobile-ready entry experience",
    ],
    accent: "bg-slate-700",
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getRelatedProjects(slug: string, count = 3) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return projects.slice(0, count)
  return Array.from({ length: Math.min(count, projects.length - 1) }, (_, i) => {
    return projects[(index + i + 1) % projects.length]
  })
}
