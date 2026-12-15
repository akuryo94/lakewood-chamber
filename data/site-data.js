/* =====================================================================
   SITE DATA — edit this file to update the website content.
   No coding needed: change the text between quotes and save.
   ===================================================================== */

window.SITE = {
  name: "The Lakewood Chamber",                 // brand name (used everywhere on the site)
  legalName: "Lakewood Chamber of Commerce",    // legal name (shown in the footer)
  shortName: "The Lakewood Chamber",
  city: "Lakewood, California",
  email: "info@lakewoodchamber.org",            // TODO: placeholder domain; confirm when the real domain is registered
  volunteerCredit: "Gonzalo Naval",             // attribution name in the footer

  disclaimer: "The Lakewood Chamber is an independent business organization. It is not part of the City of Lakewood and is not endorsed by the City.",

  links: {
    join: "",       // TODO: Zeffy membership form URL
    contactForm: "" // TODO: Formspree endpoint, e.g. https://formspree.io/f/xxxxxx
  },

  /* Membership tiers. PROPOSED dues, pending approval by the Board of Directors. */
  tiersNote: "These are proposed dues, pending approval by the Board of Directors. Final amounts will be confirmed before membership opens.",
  tiers: [
    { name: "Micro / Solo", who: "Solo owners, freelancers, consultants", size: "1–2 employees", price: 50 },
    { name: "Small Business", who: "Local retail, dining, service firms", size: "3–10 employees", price: 100 },
    { name: "Mid-Size", who: "Multi-unit and professional firms", size: "11–30 employees", price: 200 },
    { name: "Major Employer", who: "Large commercial employers", size: "31+ employees", price: 300 },
    { name: "Civic Anchor", who: "Banking, health care, utilities", size: "Any size", price: 500 }
  ],

  /* Events: date format YYYY-MM-DD. Past events hide automatically.
     tentative: true shows a "Tentative" tag. Remove it once the date is confirmed. */
  events: [
    {
      date: "2027-01-21", time: "7:30 AM", tentative: true,
      title: "Rise & Shine Lakewood: kickoff breakfast",
      place: "Host venue to be announced",
      description: "Our first morning networking breakfast. Bring business cards and a 30-second introduction.",
      link: ""
    },
    {
      date: "2027-02-10", time: "12:00 PM", tentative: true,
      title: "Networking at Noon",
      place: "Host restaurant to be announced",
      description: "A relaxed lunchtime roundtable hosted at a Lakewood restaurant. Meet fellow owners over a meal.",
      link: ""
    },
    {
      date: "2027-02-18", time: "7:30 AM", tentative: true,
      title: "Rise & Shine Lakewood",
      place: "Host venue to be announced",
      description: "Monthly breakfast with member introductions and a guest speaker.",
      link: ""
    },
    {
      date: "2027-03-04", time: "5:30 PM", tentative: true,
      title: "The MIX: evening business mixer",
      place: "Host business to be announced",
      description: "An evening mixer at a member business. Light refreshments and plenty of introductions.",
      link: ""
    },
    {
      date: "2027-04-12", time: "All week", tentative: true,
      title: "Shop & Dine Lakewood Restaurant Week",
      place: "Participating Lakewood restaurants",
      description: "A week-long campaign to bring neighbors back to Lakewood restaurants and shops.",
      link: ""
    }
  ],

  /* Discover Lakewood. Details come from public sources and can change.
     featured: true shows the item on the home page. */
  discoverIntro: "Lakewood is a planned community built in the early 1950s, known for tree-lined streets, neighborhood parks and one of California's oldest regional malls. Here are a few places that make it a good place to shop, gather and spend a Saturday.",
  discoverDisclaimer: "Information comes from public sources and may change, so please check with each place before you go. The Lakewood Chamber is independent and is not part of, or endorsed by, the City of Lakewood.",
  discover: [
    {
      group: "Shop & eat",
      name: "Lakewood Farmers Market",
      featured: true,
      blurb: "Fresh California-certified produce, flowers, crafts, hot food and packaged goods, every Saturday.",
      details: ["Saturdays, 8 a.m. to 1 p.m., rain or shine", "Del Amo Blvd. and Clark Ave., by the Civic Center"],
      link: { label: "Details from the City", url: "https://www.lakewoodca.gov/News/Annual-programs-community-event-stories/Farmers-Market" }
    },
    {
      group: "Shop & eat",
      name: "Lakewood Center",
      featured: true,
      blurb: "A large regional shopping center that has served the area since the early 1950s, with department stores, specialty shops and a food court.",
      details: ["500 Lakewood Center Mall", "Lakewood Blvd. and Del Amo Blvd."],
      link: { label: "Visit Lakewood Center", url: "http://www.shoplakewoodcenter.com" }
    },
    {
      group: "Gather",
      name: "The Centre at Sycamore Plaza",
      featured: true,
      blurb: "The city's meeting and banquet venue for receptions, conferences and community events, with free parking and audio/visual services.",
      details: ["5000 Clark Avenue"],
      link: { label: "About The Centre", url: "https://www.lakewoodca.gov/Things-to-Do/Reserve-a-Facility/The-Centre" }
    },
    {
      group: "Parks & outdoors",
      name: "Mayfair Park",
      blurb: "Lakewood's flagship park since 1951, in the center of the city.",
      details: ["Clark Ave. and South St."],
      link: { label: "Parks and pools", url: "https://www.lakewoodca.gov/Things-to-Do/Parks-Pools-Community-Centers" }
    },
    {
      group: "Parks & outdoors",
      name: "Mae Boyar Park",
      blurb: "A 12-acre park with a playground, wading pool and picnic areas, connected to the San Gabriel River trail system.",
      details: [],
      link: { label: "Parks and pools", url: "https://www.lakewoodca.gov/Things-to-Do/Parks-Pools-Community-Centers" }
    },
    {
      group: "Parks & outdoors",
      name: "Del Valle Park",
      blurb: "Home of the Lakewood Youth Center and the setting for many summer concerts.",
      details: ["Woodruff Ave. and Arbor Rd. (Youth Center)"],
      link: { label: "Parks and pools", url: "https://www.lakewoodca.gov/Things-to-Do/Parks-Pools-Community-Centers" }
    },
    {
      group: "Parks & outdoors",
      name: "Rynerson Park",
      blurb: "Open space along the San Gabriel River with a bike trail head, walking trails, a picnic shelter and baseball diamonds.",
      details: [],
      link: { label: "Parks and pools", url: "https://www.lakewoodca.gov/Things-to-Do/Parks-Pools-Community-Centers" }
    },
    {
      group: "Parks & outdoors",
      name: "Palms Park and Community Center",
      blurb: "An east Lakewood park with a community center, ball diamonds and picnic facilities.",
      details: [],
      link: { label: "Parks and pools", url: "https://www.lakewoodca.gov/Things-to-Do/Parks-Pools-Community-Centers" }
    }
  ],

  /* Member directory. Delete the sample entries when real members join. */
  members: [
    { name: "Sample Bakery (example)", category: "Food & Dining", address: "Lakewood, CA", phone: "", website: "", description: "Example listing. Delete me." },
    { name: "Sample Accounting Group (example)", category: "Professional Services", address: "Lakewood, CA", phone: "", website: "", description: "Example listing. Delete me." },
    { name: "Sample Dental Care (example)", category: "Health", address: "Lakewood, CA", phone: "", website: "", description: "Example listing. Delete me." }
  ],

  /* Board of Directors */
  board: [
    { name: "To be announced", role: "Board Chair" },
    { name: "To be announced", role: "Treasurer" },
    { name: "To be announced", role: "Secretary" }
  ],

  /* Transparency documents. Put PDFs in the /docs folder. */
  documents: [
    // { title: "Board meeting minutes — October 2026", type: "Minutes", date: "2026-10-20", file: "docs/minutes-2026-10.pdf" }
  ]
};
