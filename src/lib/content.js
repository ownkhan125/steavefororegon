// Central content store for the campaign site.
// Keeping copy here means sections stay clean and content is easy to update.

export const brand = {
  name: "Steave for Oregon",
  short: "Steave",
  candidate: "Steave Anderson",
  office: "U.S. Senate · Oregon",
  cycle: "2026",
  tagline: "A new chapter for the Beaver State.",
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Posts", href: "/social-media-posts" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/contact" },
];

const PHOTO = (id, w = 900, h = 1100) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&q=80&auto=format&fit=crop`;

export const portraitImage = PHOTO("1507003211169-0a1dd7228f2d", 900, 1200);

// Stock photography used as professional placeholders for narrative
// blocks where a real campaign photo would otherwise sit.
export const stockImages = {
  classroom: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80&auto=format&fit=crop",
  workshop: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&q=80&auto=format&fit=crop",
  hearing: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=1200&q=80&auto=format&fit=crop",
  rural: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80&auto=format&fit=crop",
  doorknock: "https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=1200&q=80&auto=format&fit=crop",
  rally: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80&auto=format&fit=crop",
  forest: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1600&q=80&auto=format&fit=crop",
  flag: "https://images.unsplash.com/photo-1518481852452-9415b262eba4?w=1600&q=80&auto=format&fit=crop",
};

export const hero = {
  eyebrow: `Campaign ${brand.cycle} · Oregon`,
  headline: ["Oregon", "deserves real", "action — not", "more waiting."],
  body:
    "Steave Anderson is a small-business owner, lifelong Oregonian, and candidate running on a simple promise: show up, listen hard, and deliver practical solutions for the people of this state.",
  ctaPrimary: { label: "Donate" }, // opens modal
  ctaSecondary: { label: "Meet Steave", href: "/about" },
  meta: [
    { k: "EST.", v: "2026" },
    { k: "DIST.", v: "Oregon" },
    { k: "PACS", v: "Zero" },
  ],
};

export const about = {
  eyebrow: "About the candidate",
  headline: "A voice rooted in Oregon — not in Washington.",
  paragraphs: [
    "Steave was raised in the Willamette Valley, taught high school history for twelve years, and built a small lumber-products cooperative that today employs forty-seven of his neighbors.",
    "He's the candidate Oregonians have been waiting for: someone who understands a balance sheet, a classroom, and a community meeting — and refuses to take a single dollar from corporate PACs.",
  ],
  signature: "— Steave Anderson",
  portrait: portraitImage,
};

// Extended biography content used by the /about page. Section ideas
// (Oregon native, business years, expert testimony, "why I'm running")
// are adapted to Steave's profile. All copy original.
export const aboutPage = {
  hero: {
    eyebrow: "About",
    title: "Built in Oregon. Accountable to Oregon.",
    body:
      "Steave Anderson grew up in the Willamette Valley, taught in its public schools, and built a small business in its mill towns. He is running for U.S. Senate because Oregonians deserve a representative who has done the work — and who answers to them, not to lobbyists.",
    portrait: portraitImage,
  },
  blocks: [
    {
      kicker: "Oregon native",
      title: "Five generations on this land.",
      body:
        "The Anderson family settled west of Salem in 1894 and never left. Steave learned to read at the kitchen table of the same farmhouse his great-grandfather framed. That continuity informs everything he believes about Oregon: this isn't a place you visit, it's a place you steward.",
      image: stockImages.rural,
    },
    {
      kicker: "Two decades in business",
      title: "Forty-seven jobs, signed every paycheck.",
      body:
        "After twelve years teaching history at Cascade Union High, Steave bought a struggling lumber-products cooperative outside Sweet Home. Today the co-op employs forty-seven Oregonians, builds for buyers from Astoria to Klamath Falls, and has never missed payroll — even through the worst of the 2020 shutdown.",
      image: stockImages.workshop,
    },
    {
      kicker: "In the classroom",
      title: "Twelve years grading the essays.",
      body:
        "Steave knows what an underfunded classroom looks like — he stood in front of one for a decade. He's seen what works (small classes, real workforce paths, parents who feel heard) and what doesn't (curriculum mandated by people who've never met a fifteen-year-old).",
      image: stockImages.classroom,
    },
    {
      kicker: "Expert witness",
      title: "A voice the legislature already trusts.",
      body:
        "Over the past six years Steave has testified four times in front of the Oregon Legislature on workforce, forest management, and rural broadband — twice at the explicit invitation of the committee chair. He shows up with numbers, not slogans.",
      image: stockImages.hearing,
    },
    {
      kicker: "Why the Senate",
      title: "Because Oregon can't afford another quiet decade.",
      body:
        "Oregon's federal delegation has, for too long, treated the state as scenery. Steave is running because the people who plant the trees, pour the concrete, run the small clinics, and teach the third graders deserve a senator who fights for them out loud — and who reports back, in plain English, every single quarter.",
      image: stockImages.flag,
    },
  ],
  awards: {
    eyebrow: "Track record",
    title: "Recognition from neighbors, not lobbyists.",
    items: [
      {
        year: "2018",
        title: "Linn County Small Business of the Year",
        body: "Awarded to Anderson Lumber Co-op by the regional chamber.",
      },
      {
        year: "2021",
        title: "Oregon Workforce Champion",
        body: "Honored for sustained investment in shop-class apprenticeships.",
      },
      {
        year: "2023",
        title: "Wildfire Stewardship Citation",
        body: "From the Oregon Forest Resources Institute for active-management work.",
      },
      {
        year: "2024",
        title: "Civic Voice Award",
        body: "From the Willamette Valley Civic Forum for plain-language town halls.",
      },
    ],
  },
  timeline: {
    eyebrow: "Career of service",
    title: "A path that runs through Oregon — not around it.",
    items: [
      { year: "1996", text: "Born and raised on the family farm outside Independence, OR." },
      { year: "2002", text: "Graduates with honors from Oregon State University, history major." },
      { year: "2003", text: "Begins teaching U.S. history at Cascade Union High School." },
      { year: "2010", text: "Co-founds the South Santiam Workforce Coalition." },
      { year: "2015", text: "Acquires the struggling Anderson Lumber Co-op; saves 22 jobs." },
      { year: "2018", text: "Named Linn County Small Business of the Year." },
      { year: "2021", text: "Begins regular invited testimony before Oregon Legislature committees." },
      { year: "2024", text: "Files paperwork to run for U.S. Senate." },
    ],
  },
};

export const pillars = [
  {
    n: "01",
    title: "Working Oregon",
    body: "Cut red tape for small businesses, lower the cost of building things, and put trade skills back into our high schools.",
  },
  {
    n: "02",
    title: "Accountable Government",
    body: "Earmark transparency, term-limited committee chairs, and a hard line on wasteful federal spending — published, line by line.",
  },
  {
    n: "03",
    title: "Land & Livelihood",
    body: "Active forest management, water rights for working farms, and a serious housing strategy for every county in the state.",
  },
];

export const platform = [
  {
    n: "01",
    title: "Economic growth",
    body: "Lower regulatory load on small employers, expand rural broadband, and incentivize in-state manufacturing.",
  },
  {
    n: "02",
    title: "Education & school choice",
    body: "Real workforce pathways in every high school. Parents deserve options; teachers deserve respect.",
  },
  {
    n: "03",
    title: "Healthcare for families & veterans",
    body: "Price transparency, faster VA appointments, and rural hospital protections that actually hold.",
  },
  {
    n: "04",
    title: "Forest & land management",
    body: "Treat fire as the policy issue it is. Active management, not symbolic management.",
  },
  {
    n: "05",
    title: "Housing",
    body: "A statewide plan for buildable land, permit reform, and incentives for the missing middle.",
  },
  {
    n: "06",
    title: "Maritime & transport",
    body: "Modernize the Columbia corridor. Oregon's economy moves by water, rail, and road — fund all three.",
  },
  {
    n: "07",
    title: "Public safety",
    body: "Support local law enforcement, fund mental-health response teams, and prosecute organized retail crime.",
  },
];

export const stats = [
  { value: 36, suffix: "", label: "Counties visited" },
  { value: 12, suffix: "", label: "Years in the classroom" },
  { value: 47, suffix: "", label: "Oregonians employed" },
  { value: 0, suffix: "", label: "Corporate PAC dollars" },
];

// Picsum is used for event venue thumbnails — guaranteed-loading
// placeholders with stable seeds so each event has a consistent image.
const VENUE = (seed) => `https://picsum.photos/seed/${seed}/1600/1000`;

// Each event has a stable slug used as the URL segment.
export const events = [
  {
    slug: "downtown-womens-republican-meeting",
    date: "Jun 10",
    fullDate: "Tuesday, June 10, 2026",
    title: "Downtown Women's Republican Meeting",
    where: "Portland, OR",
    venue: "The Sentinel Hotel · Governor Ballroom",
    address: "614 SW 11th Ave, Portland, OR 97205",
    time: "6:30 PM",
    endTime: "8:30 PM",
    image: VENUE("steave-portland-downtown"),
    summary:
      "An evening of plain-language Q&A with the Downtown Women's Republican Club. Doors at 6:00 PM, remarks at 6:30, an hour of audience questions, then coffee until close.",
    schedule: [
      { t: "6:00 PM", label: "Doors and registration" },
      { t: "6:30 PM", label: "Welcome from the host committee" },
      { t: "6:45 PM", label: "Remarks from Steave Anderson" },
      { t: "7:15 PM", label: "Open Q&A with the audience" },
      { t: "8:15 PM", label: "Coffee, photos, signatures" },
      { t: "8:30 PM", label: "Close" },
    ],
    expect: [
      "Plain-language remarks — no teleprompter, no jargon.",
      "Open mic for any question from any attendee.",
      "Voter registration tables in the lobby.",
      "Coffee, light refreshments, and the candidate sticking around until everyone has been heard.",
    ],
  },
  {
    slug: "columbia-county-gop-town-hall",
    date: "Jun 12",
    fullDate: "Thursday, June 12, 2026",
    title: "Columbia County GOP Town Hall",
    where: "St. Helens, OR",
    venue: "Columbia County Fairgrounds · Pavilion B",
    address: "58892 Saulser Rd, St. Helens, OR 97051",
    time: "7:00 PM",
    endTime: "9:00 PM",
    image: VENUE("steave-st-helens"),
    summary:
      "A working-county town hall with a 90-minute floor for resident questions. Bring a question. Bring a friend. Bring an opinion — Steave will answer in front of the room.",
    schedule: [
      { t: "6:30 PM", label: "Doors and check-in" },
      { t: "7:00 PM", label: "Welcome from the Columbia County GOP" },
      { t: "7:10 PM", label: "Brief remarks from Steave" },
      { t: "7:25 PM", label: "Audience questions" },
      { t: "8:45 PM", label: "Meet-and-greet and photos" },
      { t: "9:00 PM", label: "Close" },
    ],
    expect: [
      "A 90-minute audience question block — moderated by the county chair.",
      "A printed copy of Steave's seven-point platform for every attendee.",
      "Open coffee station and dessert table.",
      "Yard signs available for residents who want one.",
    ],
  },
  {
    slug: "washington-county-250th-celebration",
    date: "Jun 13",
    fullDate: "Friday, June 13, 2026",
    title: "Washington County 250th Celebration",
    where: "Hillsboro, OR",
    venue: "Shute Park · Main Pavilion",
    address: "750 SE 8th Ave, Hillsboro, OR 97123",
    time: "4:00 PM",
    endTime: "8:00 PM",
    image: VENUE("steave-hillsboro-250"),
    summary:
      "An afternoon family event marking America's 250th birthday. Live music, food trucks, a kids' history corner, and a Q&A with Steave at 6:00.",
    schedule: [
      { t: "4:00 PM", label: "Gates open, music begins" },
      { t: "4:30 PM", label: "Welcome and color guard" },
      { t: "5:15 PM", label: "Kids' history corner opens" },
      { t: "6:00 PM", label: "Remarks and Q&A with Steave" },
      { t: "7:00 PM", label: "Community dinner" },
      { t: "8:00 PM", label: "Close" },
    ],
    expect: [
      "Family-friendly — kids' activities run the full afternoon.",
      "Five food trucks confirmed.",
      "Free, no ticket needed, parking on-site.",
      "Bring a lawn chair if you prefer to sit on the grass.",
    ],
  },
  {
    slug: "coffee-with-steave-bend",
    date: "Jun 18",
    fullDate: "Wednesday, June 18, 2026",
    title: "Coffee with Steave",
    where: "Bend, OR",
    venue: "Backporch Coffee Roasters · Back Room",
    address: "1815 NE 2nd St, Bend, OR 97701",
    time: "8:00 AM",
    endTime: "9:30 AM",
    image: VENUE("steave-bend-coffee"),
    summary:
      "A small-group breakfast meetup in Bend. Limited to forty seats — first come, first served. Bring questions about anything: workforce, fire policy, the Senate race.",
    schedule: [
      { t: "7:45 AM", label: "Doors and coffee" },
      { t: "8:00 AM", label: "Brief welcome" },
      { t: "8:10 AM", label: "Open conversation with Steave" },
      { t: "9:15 AM", label: "Photos and one-on-one time" },
      { t: "9:30 AM", label: "Close" },
    ],
    expect: [
      "Limited to forty seats — please RSVP.",
      "Coffee and pastries from Backporch.",
      "No prepared remarks — this is a conversation.",
      "Steave will stay until every question has been answered.",
    ],
  },
  {
    slug: "coastal-listening-tour-astoria",
    date: "Jun 22",
    fullDate: "Sunday, June 22, 2026",
    title: "Coastal communities listening tour",
    where: "Astoria, OR",
    venue: "Liberty Theatre · Lobby Hall",
    address: "1203 Commercial St, Astoria, OR 97103",
    time: "11:00 AM",
    endTime: "1:00 PM",
    image: VENUE("steave-astoria-coast"),
    summary:
      "Part of a five-stop coastal tour. Two hours of resident testimony and discussion focused on the fishing industry, working ports, and coastal housing.",
    schedule: [
      { t: "10:45 AM", label: "Doors and check-in" },
      { t: "11:00 AM", label: "Welcome from the host committee" },
      { t: "11:15 AM", label: "Resident testimony block" },
      { t: "12:15 PM", label: "Response and Q&A with Steave" },
      { t: "12:50 PM", label: "Photos and meet-and-greet" },
      { t: "1:00 PM", label: "Close" },
    ],
    expect: [
      "Resident-testimony format: each speaker has three minutes.",
      "Open to anyone — fisherman, port worker, retiree, student.",
      "Free coffee from the lobby kiosk.",
      "Steave will personally respond to every comment offered.",
    ],
  },
];

export function getEventBySlug(slug) {
  return events.find((e) => e.slug === slug) ?? null;
}

export function getRelatedEvents(slug, limit = 3) {
  return events.filter((e) => e.slug !== slug).slice(0, limit);
}

export const testimonials = [
  {
    quote:
      "Steave actually showed up at our cooperative meeting and listened for two hours. Two hours. Then he answered. Every question.",
    name: "Margaret Hollis",
    role: "Lumber-products cooperative member",
    where: "Lane County",
    avatar: "https://i.pravatar.cc/240?img=47",
  },
  {
    quote:
      "He doesn't talk like a politician — he talks like someone who has signed the front of a paycheck. That matters.",
    name: "James Okafor",
    role: "Small business owner",
    where: "Multnomah County",
    avatar: "https://i.pravatar.cc/240?img=12",
  },
  {
    quote:
      "I'm a lifelong teacher. When he explained his education plan, I realized he'd actually graded a stack of essays before.",
    name: "Diana Reyes",
    role: "High school teacher",
    where: "Deschutes County",
    avatar: "https://i.pravatar.cc/240?img=32",
  },
  {
    quote:
      "What sold me was the zero-PAC pledge — and the published donor list. You can argue with him, but you can't bribe him.",
    name: "Robert Whitfield",
    role: "Retired Navy commander",
    where: "Clatsop County",
    avatar: "https://i.pravatar.cc/240?img=68",
  },
  {
    quote:
      "We've waited a long time for a candidate who answers questions in complete sentences. That's Steave.",
    name: "Anna Pham",
    role: "Healthcare administrator",
    where: "Washington County",
    avatar: "https://i.pravatar.cc/240?img=23",
  },
];

export const join = {
  eyebrow: "Get involved",
  headline: "Oregon's moment is now.",
  body:
    "This campaign is funded by Oregonians, ten and twenty and fifty dollars at a time. No corporate PACs. No out-of-state machine. Just neighbors.",
  primary: { label: "Donate" }, // modal
  secondary: { label: "Volunteer", href: "/volunteer" },
};

export const volunteerPage = {
  hero: {
    eyebrow: "Volunteer",
    title: "Your time is what wins this seat.",
    body:
      "Oregon's 36 counties are too many for any one person to reach alone. Every door knocked, every yard sign planted, and every coffee shop conversation moves this campaign forward.",
    image: stockImages.doorknock,
  },
  ways: {
    eyebrow: "Ways to help",
    title: "Pick what fits your week.",
    items: [
      {
        title: "Knock doors",
        body: "Saturday and Sunday afternoons across every county. We provide the list, the script, and the snacks.",
      },
      {
        title: "Phone bank",
        body: "Two-hour shifts from your kitchen table. Headset optional; we'll teach you the rest.",
      },
      {
        title: "Host a house party",
        body: "Invite ten neighbors. We bring the candidate, the food, and the printed materials.",
      },
      {
        title: "Yard sign captain",
        body: "Help us place signs around your block, your apartment complex, or your county line.",
      },
      {
        title: "Help at events",
        body: "Greeters, registration, parking, photos — all the unglamorous work that makes a rally feel polished.",
      },
      {
        title: "Translate",
        body: "We need volunteers comfortable in Spanish, Russian, Vietnamese, and Mandarin.",
      },
    ],
  },
  form: {
    eyebrow: "Sign up",
    title: "Join the team",
    body:
      "Fill this out and a county field organizer will be in touch within 48 hours. Required fields are marked with an asterisk.",
  },
  donate: {
    eyebrow: "Not the right week?",
    title: "Chip in instead.",
    body:
      "If your calendar is full, a small contribution funds yard signs, gas cards for volunteers, and venue rentals. Every dollar comes from Oregonians.",
  },
  counties: [
    "Baker", "Benton", "Clackamas", "Clatsop", "Columbia", "Coos", "Crook",
    "Curry", "Deschutes", "Douglas", "Gilliam", "Grant", "Harney", "Hood River",
    "Jackson", "Jefferson", "Josephine", "Klamath", "Lake", "Lane", "Lincoln",
    "Linn", "Malheur", "Marion", "Morrow", "Multnomah", "Polk", "Sherman",
    "Tillamook", "Umatilla", "Union", "Wallowa", "Wasco", "Washington",
    "Wheeler", "Yamhill",
  ],
  regions: [
    "Portland metro",
    "Willamette Valley",
    "Central Oregon",
    "Eastern Oregon",
    "Southern Oregon",
    "Coastal Oregon",
    "Columbia River Gorge",
  ],
  interestOptions: [
    "Knock doors",
    "Phone banking",
    "Host a house party",
    "Yard sign captain",
    "Event greeter",
    "Translator",
    "Data entry",
    "Social media",
  ],
  availabilityOptions: [
    "Weekday evenings",
    "Saturday mornings",
    "Saturday afternoons",
    "Sunday afternoons",
    "Flexible — call me",
  ],
};

export const contactPage = {
  hero: {
    eyebrow: "Contact",
    title: "We answer every message.",
    body:
      "The campaign reads every email and listens to every voicemail. Send us a note — about a policy question, a press request, or a problem we can help solve.",
    image: stockImages.rally,
  },
  channels: [
    { kind: "Press", value: "press@steavefororegon.com" },
    { kind: "Volunteers", value: "team@steavefororegon.com" },
    { kind: "Phone", value: "(503) 555-0142" },
    { kind: "Mail", value: "PO Box 2026, Salem, OR 97301" },
  ],
  faq: {
    eyebrow: "Frequently asked",
    title: "Questions we hear a lot.",
    items: [
      {
        q: "How do I volunteer?",
        a: "Fill out the form on the volunteer page and a county field organizer will follow up within 48 hours.",
      },
      {
        q: "How do I request a yard sign?",
        a: "Yard signs go out twice a month from county hubs. Mention sign in the contact form and we'll put you on the next delivery.",
      },
      {
        q: "Where do donations actually go?",
        a: "Sixty-three cents of every dollar goes to direct voter contact (signs, doors, mailers). The rest covers staff salaries, venue rentals, and FEC compliance. The line-item breakdown is published each quarter.",
      },
      {
        q: "Does the campaign accept corporate PAC money?",
        a: "Not one dollar. Steave has signed a public pledge refusing all corporate PAC contributions for the duration of the campaign.",
      },
      {
        q: "Can Steave attend my community event?",
        a: "Send the date, location, expected attendance, and host organization through the contact form and the scheduling team will get back to you with availability.",
      },
      {
        q: "How do I opt out of SMS updates?",
        a: "Reply STOP to any text message from the campaign. You can also email team@steavefororegon.com and we'll remove you within one business day.",
      },
    ],
  },
  form: {
    eyebrow: "Send a message",
    title: "Reach the campaign directly.",
    body:
      "We aim to respond within two business days. For press inquiries, please mention press in the subject line so it routes correctly.",
  },
};

export const eventsPage = {
  hero: {
    eyebrow: "Events",
    title: "Find Steave in your county.",
    body:
      "A schedule of public meetings, town halls, and small-group conversations across Oregon. RSVP for any event and we'll send a confirmation and a parking note.",
  },
  cta: {
    title: "Don't see your county on the list?",
    body:
      "We add events every week. Drop a note and the scheduling team will work with you to set one up.",
  },
};

export const privacyPolicy = {
  hero: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    updated: "Last updated June 1, 2026",
  },
  sections: [
    {
      h: "1. What we collect",
      body:
        "When you fill out a form on this site we collect the information you give us — typically your name, email, ZIP code, phone number, and any answers you provide. When you browse the site we collect standard server logs (IP address, browser type, pages visited) and a small set of first-party cookies used to remember your form progress.",
    },
    {
      h: "2. How we use it",
      body:
        "We use your information to contact you about the campaign, coordinate volunteer shifts, send event reminders, and (where you've opted in) text-message updates. We comply with all federal and Oregon election-law reporting requirements.",
    },
    {
      h: "3. Who we share it with",
      body:
        "We do not sell or rent your information. We share data with three categories of recipients: (a) campaign staff and contracted vendors who need it to do their job, (b) the Federal Election Commission as required by law, and (c) other entities only with your explicit consent.",
    },
    {
      h: "4. SMS / text-message terms",
      body:
        "By opting in to text messages from the campaign you agree to receive periodic updates from us. Message and data rates may apply. Frequency varies. Reply STOP to opt out, HELP for assistance. We do not share phone numbers with third parties.",
    },
    {
      h: "5. Your rights and choices",
      body:
        "You can request a copy of the data we hold about you, ask us to correct it, or ask us to delete it. Email team@steavefororegon.com with the subject line PRIVACY REQUEST and we'll respond within fifteen business days.",
    },
    {
      h: "6. Children",
      body:
        "This site is intended for adult voters. We do not knowingly collect information from anyone under thirteen.",
    },
    {
      h: "7. Updates to this policy",
      body:
        "We may revise this policy from time to time. When we do, we'll update the date at the top and publish a brief plain-language note describing what changed.",
    },
  ],
};

export const termsOfService = {
  hero: {
    eyebrow: "Legal",
    title: "Terms of Service",
    updated: "Last updated June 1, 2026",
  },
  sections: [
    {
      h: "1. The basics",
      body:
        "This site is operated by Steave for Oregon, a federally registered candidate committee. By using the site you agree to these terms. If you do not agree, please do not use the site.",
    },
    {
      h: "2. Contributions",
      body:
        "Contributions are made under federal election law. By contributing you confirm that you are a U.S. citizen or lawfully admitted permanent resident, that the contribution is from your own funds, and that you are at least eighteen years old. Federal limits apply.",
    },
    {
      h: "3. No outcome guarantees",
      body:
        "The campaign expresses opinions, plans, and intentions. None of these constitute a binding commitment to any specific legislative or policy outcome. Elections are decided by voters.",
    },
    {
      h: "4. Intellectual property",
      body:
        "All content on this site — text, graphics, photographs, and code — is owned by the campaign or used with permission. You may share short excerpts with attribution. You may not republish substantial portions without written consent.",
    },
    {
      h: "5. Photos and testimonials",
      body:
        "Photographs taken at campaign events may be used in campaign materials. If you do not want to appear, please let an organizer know on-site and we will work with you.",
    },
    {
      h: "6. SMS messaging",
      body:
        "Text-message participation is opt-in. By submitting a phone number with the SMS consent box checked, you agree to receive periodic campaign messages. Reply STOP to cancel. Message and data rates may apply.",
    },
    {
      h: "7. Limitation of liability",
      body:
        "The site is provided as-is. To the maximum extent permitted by law, the campaign is not liable for indirect, incidental, or consequential damages arising from your use of the site.",
    },
    {
      h: "8. Contact",
      body:
        "Questions about these terms? Email team@steavefororegon.com.",
    },
  ],
};

export const footerInfo = {
  address: "PO Box 2026, Salem, OR 97301",
  phone: "(503) 555-0142",
  email: "team@steavefororegon.com",
  legal: [
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms-of-service" },
    { label: "FEC filings", href: "/privacy-policy" },
  ],
  paid:
    "Paid for by Steave for Oregon. Not authorized by any candidate or candidate's committee.",
};
