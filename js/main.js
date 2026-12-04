const image = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const CONTACT_EMAIL = "semeonyonye929@gmail.com";
const CONTACT_WHATSAPP = "2348025917506";
const demoProperties = [
  { id: "aurelia", name: "The Aurelia Residence", location: "Lekki Phase 1, Lagos", type: "Luxury Homes", price: 450000000, beds: 5, baths: 6, garages: 2, size: 850, status: "For Sale", featured: true, images: ["photo-1600210492486-724fe5c67fb0", "photo-1600607687939-ce8a6c25118c", "photo-1600566753086-00f18fb6b3ea"], description: "A considered contemporary residence designed around generous light, calm interiors and effortless entertaining. Set in the heart of Lekki Phase 1, it offers the rare balance of privacy and access to the city.", features: ["Swimming Pool", "Smart Home", "Private Security", "Parking", "Fitted Kitchen", "Garden", "Generator", "CCTV"] },
  { id: "haven", name: "The Haven Apartments", location: "Ikoyi, Lagos", type: "Apartments", price: 280000000, beds: 3, baths: 4, garages: 2, size: 420, status: "For Sale", featured: true, images: ["photo-1600607687920-4e2a09cf159d", "photo-1600566753190-17f0baa2a6c3", "photo-1600210491369-e753d80a41f3"], description: "A quietly refined apartment with warm natural finishes, generous living spaces and a thoughtful approach to city living in Ikoyi.", features: ["Residents' Pool", "Concierge", "Private Security", "Parking", "Fitted Kitchen", "Gym", "Backup Power", "CCTV"] },
  { id: "grand-oak", name: "The Grand Oak Villa", location: "Banana Island, Lagos", type: "Luxury Homes", price: 750000000, beds: 6, baths: 7, garages: 3, size: 1120, status: "Reserved", featured: true, images: ["photo-1600607687644-c7171b42498f", "photo-1600607687920-4e2a09cf159d", "photo-1600566753190-17f0baa2a6c3"], description: "An impressive private villa shaped for family life and gracious entertaining, with beautifully proportioned interiors and a lush garden setting.", features: ["Swimming Pool", "Smart Home", "Private Security", "Three-car Garage", "Fitted Kitchen", "Garden", "Generator", "CCTV"] },
  { id: "palmwood", name: "The Palmwood Manor", location: "Lekki Phase 1, Lagos", type: "Luxury Homes", price: 620000000, beds: 5, baths: 6, garages: 3, size: 940, status: "For Sale", featured: true, images: ["photo-1600607687939-ce8a6c25118c", "photo-1600210492486-724fe5c67fb0", "photo-1600566753086-00f18fb6b3ea"], description: "A private family home with broad terraces, a landscaped garden and generous entertaining spaces in a sought-after Lekki neighbourhood.", features: ["Swimming Pool", "Private Security", "Three-car Garage", "Fitted Kitchen", "Garden", "Generator", "CCTV"] },
  { id: "alara-penthouse", name: "The Alara Penthouse", location: "Victoria Island, Lagos", type: "Apartments", price: 385000000, beds: 4, baths: 5, garages: 2, size: 510, status: "For Sale", featured: true, images: ["photo-1600607687920-4e2a09cf159d", "photo-1600210491369-e753d80a41f3", "photo-1600566753190-17f0baa2a6c3"], description: "A top-floor city residence with expansive windows, a generous balcony and considered contemporary finishes.", features: ["Private Terrace", "Concierge", "Private Security", "Parking", "Fitted Kitchen", "Residents' Gym", "Backup Power"] },
  { id: "pearl-courtyard", name: "The Pearl Courtyard", location: "Ikeja GRA, Lagos", type: "Luxury Homes", price: 295000000, beds: 4, baths: 5, garages: 2, size: 680, status: "For Sale", featured: true, images: ["photo-1600566753086-00f18fb6b3ea", "photo-1600607687644-c7171b42498f", "photo-1600210492486-724fe5c67fb0"], description: "A welcoming contemporary home arranged around a leafy private courtyard, with room for family life and easy entertaining.", features: ["Private Security", "Parking", "Fitted Kitchen", "Courtyard Garden", "Generator", "CCTV"] },
  { id: "oniru-harbour", name: "Oniru Harbour Suites", location: "Oniru, Lagos", type: "Apartments", price: 245000000, beds: 3, baths: 4, garages: 2, size: 390, status: "For Sale", featured: false, images: ["photo-1600566753190-17f0baa2a6c3", "photo-1600607687939-ce8a6c25118c", "photo-1600607687920-4e2a09cf159d"], description: "Well-planned apartments with calm interiors, secure parking and convenient access to Victoria Island and the waterfront.", features: ["Residents' Lounge", "Private Security", "Parking", "Fitted Kitchen", "Backup Power", "CCTV"] },
  { id: "orchard-land", name: "The Orchard Estate Plot", location: "Epe, Lagos", type: "Land", price: 65000000, beds: 0, baths: 0, garages: 0, size: 600, status: "For Sale", featured: false, images: ["photo-1500382017468-9049fed747ef", "photo-1470252649378-9c29740c9fa8", "photo-1510798831971-661eb04b3739"], description: "A 600 sqm residential plot in a developing Lagos corridor. Title and site details are illustrative and have not been verified.", features: ["600 sqm Plot", "Residential Use", "Road Access"] },
  { id: "vi-office", name: "Victoria Island Office Loft", location: "Victoria Island, Lagos", type: "Commercial", price: 520000000, beds: 0, baths: 3, garages: 8, size: 760, status: "For Sale", featured: false, images: ["photo-1486406146926-c627a92ad1ab", "photo-1497366754035-f200968a6e72", "photo-1497366811353-6870744d04b2"], description: "A bright commercial floorplate suited to a modern office, with flexible work areas and secure on-site parking.", features: ["Flexible Office Floor", "Meeting Rooms", "Reception", "Eight Parking Spaces", "Backup Power", "CCTV"] },
  { id: "laurel-house", name: "The Laurel House", location: "Banana Island, Lagos", type: "Luxury Homes", price: 895000000, beds: 6, baths: 7, garages: 3, size: 1280, status: "For Sale", featured: true, images: ["photo-1600607688969-a5bfcd646154", "photo-1600607687644-c7171b42498f", "photo-1600210492486-724fe5c67fb0"], description: "A spacious private home with layered gardens, broad entertaining rooms and quiet family spaces in Banana Island.", features: ["Swimming Pool", "Private Security", "Three-car Garage", "Fitted Kitchen", "Landscaped Garden", "Generator", "CCTV"] },
  { id: "courtyard-ikoyi", name: "The Courtyard at Ikoyi", location: "Ikoyi, Lagos", type: "Apartments", price: 340000000, beds: 3, baths: 4, garages: 2, size: 465, status: "For Sale", featured: true, images: ["photo-1600210491369-e753d80a41f3", "photo-1600607687920-4e2a09cf159d", "photo-1600566753190-17f0baa2a6c3"], description: "A well-proportioned city apartment with a sheltered courtyard, considered finishes and secure resident parking.", features: ["Residents' Courtyard", "Concierge", "Private Security", "Parking", "Fitted Kitchen", "Backup Power"] },
  { id: "crest-villas", name: "The Crest Villas, Phase One", location: "Lekki, Lagos", type: "New Developments", price: 410000000, beds: 4, baths: 5, garages: 2, size: 720, status: "For Sale", featured: true, images: ["photo-1600585154340-be6161a56a0c", "photo-1600566753086-00f18fb6b3ea", "photo-1600607687939-ce8a6c25118c"], description: "A new collection of contemporary family villas with private outdoor space and shared estate security. Illustrative development listing.", features: ["Private Garden", "Estate Security", "Parking", "Fitted Kitchen", "Green Spaces", "Backup Power"] },
  { id: "shoreline-residences", name: "Shoreline Residences", location: "Oniru, Lagos", type: "Apartments", price: 225000000, beds: 2, baths: 3, garages: 1, size: 315, status: "For Sale", featured: false, images: ["photo-1600607687939-ce8a6c25118c", "photo-1600210491369-e753d80a41f3", "photo-1600607687920-4e2a09cf159d"], description: "A compact, light-filled residence with an efficient layout and convenient access to the waterfront and business districts.", features: ["Waterfront Access", "Private Security", "Parking", "Fitted Kitchen", "Residents' Lounge", "Backup Power"] },
  { id: "osborne-plot", name: "Osborne Garden Plot", location: "Ikoyi, Lagos", type: "Land", price: 180000000, beds: 0, baths: 0, garages: 0, size: 750, status: "For Sale", featured: false, images: ["photo-1590725121839-892b458a74fe", "photo-1500382017468-9049fed747ef", "photo-1470252649378-9c29740c9fa8"], description: "A 750 sqm residential plot in Ikoyi. Plot boundaries, title and planning information are not verified; demo listing only.", features: ["750 sqm Plot", "Residential Use", "Urban Access"] },
  { id: "marina-house", name: "Marina House Offices", location: "Marina, Lagos Island", type: "Commercial", price: 680000000, beds: 0, baths: 4, garages: 12, size: 980, status: "For Sale", featured: false, images: ["photo-1497366216548-37526070297c", "photo-1486406146926-c627a92ad1ab", "photo-1497366754035-f200968a6e72"], description: "A flexible commercial floorplate with open work areas, meeting suites and secure parking near the Lagos Island business district.", features: ["Open Office Floor", "Meeting Suites", "Reception", "Twelve Parking Spaces", "Backup Power", "CCTV"] }
];
const categories = [
  ["Luxury Homes", "photo-1600210492486-724fe5c67fb0"], ["Apartments", "photo-1600607687920-4e2a09cf159d"], ["Land", "photo-1500382017468-9049fed747ef"],
  ["Commercial", "photo-1486406146926-c627a92ad1ab"], ["New Developments", "photo-1600566753086-00f18fb6b3ea"]
];
const readStore = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const properties = () => [...demoProperties, ...readStore("senest.customProperties", [])];
let activeUser = null;
let csrfToken = null;
let paymentHistory = [];
let adminOverview = null;
let backendAvailable = false;
const user = () => activeUser;
const saved = () => readStore("senest.saved", []);
const reservations = () => paymentHistory;
const money = amount => `₦${Number(amount).toLocaleString("en-NG")}`;
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[character]);
const app = document.querySelector("#app");
let filters = { location: "", type: "", min: "", max: "", beds: "", baths: "", status: "", sort: "featured" };

function route() {
  const fragment = location.hash.replace(/^#\/?/, "").split("?")[0];
  const parts = fragment.split("/").filter(Boolean);
  return { page: parts[0] || "home", id: parts[1] || "", tab: parts[1] || "overview" };
}
function propertyById(id) { return properties().find(property => property.id === id); }
function header(solid = false) {
  const signedIn = user();
  return `<header class="site-header ${solid ? "solid" : ""}"><div class="shell header-inner">
    <a class="brand" href="#home" aria-label="LE SENEST home"><strong>LE SENEST</strong><span>Spaces. Investments. Legacy.</span></a>
    <nav class="nav-links" id="nav-links"><a href="#home">Home</a><a href="#properties">Properties</a><a href="#developments">Developments</a><a href="#investments">Investments</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    <div class="header-actions"><a class="saved-link" href="#dashboard/saved">♡ Saved (${saved().length})</a>${backendAvailable ? `<a href="${signedIn ? "#dashboard" : "#login"}">${signedIn ? "My Account" : "Sign In"}</a><a class="button button-gold" href="#signup">Create Account</a>` : ""}</div>
    <div class="mobile-tools"><a href="#properties" aria-label="Search properties">⌕</a>${backendAvailable ? `<a href="${signedIn ? "#dashboard" : "#login"}" aria-label="Account">♙</a>` : ""}<button class="menu-toggle" data-action="menu" aria-label="Open navigation">☰</button></div>
  </div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="shell"><div class="footer-main"><div class="footer-brand"><a class="brand" href="#home"><strong>LE SENEST</strong><span>Spaces. Investments. Legacy.</span></a><p>Thoughtful spaces for the life you're building.</p>${backendAvailable ? `<a href="#admin" class="text-link">Admin preview</a>` : ""}</div>
    <div class="footer-col"><h3>Explore</h3><a href="#home">Home</a><a href="#properties">Properties</a><a href="#developments">Developments</a><a href="#investments">Investments</a></div>
    <div class="footer-col"><h3>LE SENEST</h3><a href="#about">About</a><a href="#contact">Contact</a><a href="https://wa.me/${CONTACT_WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a><a href="#contact">Instagram</a></div>
    <div class="footer-col"><h3>${backendAvailable ? "Your account" : "Your shortlist"}</h3>${backendAvailable ? `<a href="#login">Sign In</a><a href="#signup">Create Account</a>` : ""}<a href="#dashboard/saved">Saved Properties</a></div></div>
    <div class="footer-bottom"><span>© 2026 LE SENEST. All rights reserved.</span><span>${backendAvailable ? "Demo listings · Payments processed securely by Paystack" : "Static preview · Demo listings only"}</span></div></div></footer>`;
}
function card(property) {
  const isSaved = saved().includes(property.id);
  const propertyFacts = property.type === "Land"
    ? [`${property.size} sqm plot`]
    : property.type === "Commercial"
      ? [`${property.size} sqm`, `${property.garages} Parking`]
      : [`${property.beds} Beds`, `${property.baths} Baths`, `${property.size} sqm`];
  return `<article class="property-card"><div class="property-photo"><a href="#property/${property.id}"><img src="${image(property.images[0])}" alt="${property.name}" loading="lazy"></a><span class="property-status ${property.status.toLowerCase().replaceAll(" ", "-")}">${property.status}</span><button class="property-fav ${isSaved ? "is-saved" : ""}" data-action="save" data-id="${property.id}" aria-label="${isSaved ? "Remove from" : "Add to"} saved properties">${isSaved ? "♥" : "♡"}</button></div>
  <div class="property-info"><div class="property-title-row"><h3>${property.name}</h3><span class="property-price">${money(property.price)}</span></div><p class="property-location">${property.location}</p><div class="property-meta">${propertyFacts.map(fact => `<span>${fact}</span>`).join("")}</div><a class="text-link" href="#property/${property.id}">View Property</a></div></article>`;
}
function home() {
  return `${header()}<main><section class="hero"><div class="hero-content"><div class="hero-copy"><span class="eyebrow">Spaces. Investments. Legacy.</span><h1>Find a Place Worth Coming Home To.</h1><p>Discover exceptional homes, strategic investments and beautifully developed spaces.</p><div class="hero-actions"><a class="button button-gold" href="#properties">Explore Properties <span>→</span></a><a class="button button-outline" href="#contact">List Your Property</a></div></div></div>
  <form class="search-panel" id="hero-search"><h2 class="search-title">Where are you looking?</h2><div class="search-fields"><div class="field"><label for="search-location">Location</label><input id="search-location" name="location" placeholder="City or neighbourhood"></div><div class="field"><label for="search-type">Property Type</label><select id="search-type" name="type"><option value="">Any type</option>${["Luxury Homes", "Apartments", "Land", "Commercial", "New Developments"].map(type => `<option>${type}</option>`).join("")}</select></div><div class="field"><label for="search-price">Price Range</label><select id="search-price" name="max"><option value="">Any price</option><option value="300000000">Up to ₦300M</option><option value="500000000">Up to ₦500M</option><option value="1000000000">Up to ₦1B</option></select></div><div class="field"><label for="search-beds">Bedrooms</label><select id="search-beds" name="beds"><option value="">Any</option><option>2</option><option>3</option><option>4</option><option>5</option></select></div><button class="button" type="submit">Search Properties</button></div></form></section>
  <section class="section featured"><div class="shell"><div class="section-head"><div><span class="eyebrow">Considered living</span><h2>Exceptional Properties</h2><p>Explore a curated selection of homes and investment opportunities.</p></div><a class="text-link" href="#properties">View all properties</a></div><div class="property-grid">${properties().filter(item => item.featured).slice(0, 3).map(card).join("")}</div><p class="muted" style="font-size:10px;margin-top:16px">Illustrative demo listings. Availability and property details are not verified.</p></div></section>
  <section class="section category-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">Find your fit</span><h2>Spaces for every possibility</h2></div></div><div class="category-grid">${categories.map(([name, photo]) => `<a class="category-tile" href="#properties?type=${encodeURIComponent(name)}" style="background-image:url('${image(photo, 800)}')"><span>${name} <span aria-hidden="true">↗</span></span></a>`).join("")}</div></div></section>
  <section id="developments" class="editorial"><div class="editorial-image" style="background-image:url('${image("photo-1600566753086-00f18fb6b3ea", 1200)}')"></div><div class="editorial-copy"><span class="eyebrow">A LE SENEST development</span><h2>LE SENEST RESIDENCES</h2><p>Lekki, Lagos · Coming Soon</p><p>Twelve considered residences with private security, smart infrastructure, green spaces and room to unwind.</p><a class="button button-gold" href="#contact">Explore Development</a></div></section>
  <section id="investments" class="section"><div class="shell"><div class="section-head"><div><span class="eyebrow">Invest with intention</span><h2>Property Should Create Value.</h2><p>Opportunities selected with the long view in mind.</p></div><a class="text-link" href="#properties">Explore Investments</a></div><div class="investment-grid">${["Residential Investment", "Land Investment", "Commercial Property", "Development Opportunities"].map((item, i) => `<a class="investment-item" href="#properties"><span>0${i + 1} / OPPORTUNITY</span><h3>${item}</h3></a>`).join("")}</div></div></section>
  <section id="about" class="section" style="background:var(--cream)"><div class="shell"><div class="section-head"><div><span class="eyebrow">A more thoughtful approach</span><h2>More Than Property.<br>A Place for the Future.</h2><p>We bring people and places together through clear information, considered spaces and a more personal experience from discovery to transaction.</p></div></div><div class="benefit-grid">${[["Trust", "Transparent property information and processes."], ["Quality", "Carefully selected properties and developments."], ["Experience", "A structured experience from discovery to transaction."], ["Value", "Properties selected with long-term value in mind."]].map(([title, copy]) => `<article class="benefit"><span class="eyebrow">LE SENEST / ${title}</span><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div></div></section>
  <section id="contact" class="contact-band"><div class="shell contact-band-inner"><div><span class="eyebrow">A good place to begin</span><h2>Let's Find Your Next Property.</h2><p>Lagos, Nigeria · <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> · <a href="https://wa.me/${CONTACT_WHATSAPP}" target="_blank" rel="noopener">+234 802 591 7506</a></p></div><a class="button" href="#contact-form">Send an Enquiry</a></div></section><section class="section" id="contact-form"><div class="shell"><div class="section-head"><div><span class="eyebrow">Get in touch</span><h2>Your Next Chapter Starts Here.</h2></div></div>${contactForm()}</div></section></main>${footer()}`;
}
function contactForm() {
  return `<form class="form-card" id="contact-form-submit"><div class="form-grid"><div class="field"><label>Name</label><input name="name" required></div><div class="field"><label>Email</label><input name="email" type="email" required></div><div class="field"><label>Phone</label><input name="phone" type="tel"></div><div class="field"><label>Property Interested In</label><input name="property"></div><div class="field wide"><label>Message</label><textarea name="message" required></textarea></div></div><button class="button form-submit">Send Enquiry</button></form>`;
}
function marketplace() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const category = params.get("type") || "";
  const types = ["Luxury Homes", "Apartments", "Land", "Commercial", "New Developments"];
  if (types.includes(category)) filters.type = category;
  let results = properties().filter(property => (!filters.location || property.location.toLowerCase().includes(filters.location.toLowerCase())) && (!filters.type || property.type === filters.type) && (!filters.min || property.price >= Number(filters.min)) && (!filters.max || property.price <= Number(filters.max)) && (!filters.beds || property.beds >= Number(filters.beds)) && (!filters.baths || property.baths >= Number(filters.baths)) && (!filters.status || property.status === filters.status));
  if (filters.sort === "low") results.sort((a, b) => a.price - b.price);
  if (filters.sort === "high") results.sort((a, b) => b.price - a.price);
  if (filters.sort === "newest") results.reverse();
  else if (filters.sort === "featured") results.sort((a, b) => Number(b.featured) - Number(a.featured));
  return `${header(true)}<main><section class="page-top"><div class="shell page-heading"><span class="eyebrow">The collection</span><h1>Find a Place That Feels Like Yours.</h1><p>Explore homes, land and investment opportunities across Lagos.</p></div></section><section class="marketplace shell"><div class="market-controls">
    <div class="field"><label>Location</label><input data-filter="location" value="${filters.location}" placeholder="Any location"></div><div class="field"><label>Property Type</label><select data-filter="type"><option value="">All types</option>${types.map(type => `<option ${filters.type === type ? "selected" : ""}>${type}</option>`).join("")}</select></div>
    <div class="field"><label>Min Price (₦)</label><input data-filter="min" type="number" value="${filters.min}" placeholder="No minimum"></div><div class="field"><label>Max Price (₦)</label><input data-filter="max" type="number" value="${filters.max}" placeholder="No maximum"></div><div class="field"><label>Bedrooms</label><select data-filter="beds"><option value="">Any</option>${[1, 2, 3, 4, 5, 6].map(n => `<option ${filters.beds == n ? "selected" : ""}>${n}</option>`).join("")}</select></div><div class="field"><label>Bathrooms</label><select data-filter="baths"><option value="">Any</option>${[1, 2, 3, 4, 5, 6].map(n => `<option ${filters.baths == n ? "selected" : ""}>${n}</option>`).join("")}</select></div><div class="field"><label>Availability</label><select data-filter="status"><option value="">Any status</option>${["For Sale", "Reserved", "Sold"].map(status => `<option ${filters.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></div></div>
    <div class="results-line"><span>${results.length} properties</span><div class="field" style="display:flex;align-items:center;gap:8px"><label style="margin:0">Sort</label><select data-filter="sort"><option value="featured" ${filters.sort === "featured" ? "selected" : ""}>Featured</option><option value="newest" ${filters.sort === "newest" ? "selected" : ""}>Newest</option><option value="low" ${filters.sort === "low" ? "selected" : ""}>Price: Low to High</option><option value="high" ${filters.sort === "high" ? "selected" : ""}>Price: High to Low</option></select></div></div>${results.length ? `<div class="property-grid">${results.map(card).join("")}</div>` : `<div class="empty-state"><h2>No properties found</h2><p>Try changing your filters to see more listings.</p><button class="button button-light" data-action="clear-filters">Clear filters</button></div>`}</section></main>${footer()}`;
}
function detail(property) {
  const detailFacts = property.type === "Land"
    ? [`${property.size} sqm Land`]
    : property.type === "Commercial"
      ? [`${property.size} sqm`, `${property.garages} Parking Spaces`]
      : [`${property.beds} Bedrooms`, `${property.baths} Bathrooms`, `${property.garages} Garages`, `${property.size} sqm`];
  const actionPanel = backendAvailable
    ? `<button class="button button-gold" data-action="reserve" data-id="${property.id}" ${property.status !== "For Sale" ? "disabled" : ""}>Reserve Property</button><button class="button button-light" data-action="purchase" data-id="${property.id}">Make Purchase Request</button><div class="notice" style="margin-top:13px">Demo experience. No payment will be collected and ownership is not transferred.</div>`
    : `<div class="notice" style="margin-top:13px">This static preview cannot accept reservations or payments. Contact LE SENEST to enquire about this property.</div><a class="button button-gold" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Enquiry about ${property.name}`)}">Enquire about this property</a>`;
  return `${header(true)}<main class="shell detail-wrap"><div class="breadcrumbs"><a href="#properties">Properties</a> / ${property.name}</div><div class="gallery">${property.images.map((photo, index) => `<img src="${image(photo)}" alt="${property.name}, view ${index + 1}">`).join("")}</div><div class="detail-layout"><div class="detail-content"><span class="eyebrow">${property.status} · ${property.type}</span><h1 class="detail-title">${property.name}</h1><p class="detail-location">${property.location}</p><div class="detail-price">${money(property.price)}</div><div class="detail-specs">${detailFacts.map(fact => `<span>${fact}</span>`).join("")}</div><h2>Description</h2><p>${property.description || "A considered property in a sought-after Lagos neighbourhood. Contact our team for more details."}</p><h2>Features</h2><ul class="features-list">${(property.features || []).map(feature => `<li>${feature}</li>`).join("")}</ul><h2>Location</h2><p>${property.location}</p><iframe class="map-panel" title="Map of ${property.location}" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=3.35%2C6.35%2C3.55%2C6.55&layer=mapnik"></iframe><div class="verification"><h3>LE SENEST PROPERTY VERIFICATION</h3><p>Verification records will appear here only after checks have actually been completed. No verification has been recorded for this demo listing.</p></div></div><aside class="purchase-box"><span class="eyebrow">A place to call yours</span><div class="detail-price">${money(property.price)}</div>${actionPanel}<button class="button button-light" data-action="save" data-id="${property.id}">${saved().includes(property.id) ? "♥ Saved Property" : "♡ Save Property"}</button></aside></div></main>${footer()}`;
}
function passwordField(name, label, autocomplete, wide = false, showLengthHint = false) {
  return `<div class="field ${wide ? "wide" : ""}"><label for="auth-${name}">${label}</label><div class="password-control"><input id="auth-${name}" name="${name}" type="password" required minlength="12" autocomplete="${autocomplete}"><button type="button" class="password-toggle" data-action="toggle-password" data-target="auth-${name}" aria-controls="auth-${name}" aria-pressed="false">Show</button></div>${showLengthHint ? `<small class="password-hint">Use at least 12 characters.</small>` : ""}</div>`;
}
function authPage(signup) {
  return `${header(true)}<main class="form-page"><form class="form-card" id="${signup ? "signup-form" : "login-form"}"><span class="eyebrow">LE SENEST account</span><h1>${signup ? "Create your LE SENEST account" : "Welcome Back"}</h1><p>${signup ? "Save properties and keep your enquiries together." : "Sign in to continue to your account."}</p><div class="form-grid">${signup ? `<div class="field"><label>First Name</label><input name="first" required autocomplete="given-name"></div><div class="field"><label>Last Name</label><input name="last" required autocomplete="family-name"></div>` : ""}<div class="field wide"><label>Email</label><input name="email" type="email" required autocomplete="email"></div>${signup ? `<div class="field wide"><label>Phone Number</label><input name="phone" type="tel" required autocomplete="tel"></div>` : ""}${passwordField("password", "Password", signup ? "new-password" : "current-password", !signup, signup)}${signup ? passwordField("confirm", "Confirm Password", "new-password") : ""}</div>${signup ? `<label class="check-row"><input type="checkbox" name="terms" required><span>I agree to the Terms &amp; Privacy Policy.</span></label>` : `<label class="check-row"><input type="checkbox" name="remember"><span>Remember me</span></label>`}<button class="button button-gold form-submit">${signup ? "Create Account" : "Sign In"}</button><div class="form-foot">${signup ? `Already have an account? <a href="#login">Sign In</a>` : `Don't have an account? <a href="#signup">Create Account</a>`}</div><p class="notice" style="margin-top:20px">Your password is hashed on the server and is never stored in browser storage.</p></form></main>${footer()}`;
}
function dashboard(tab = "overview") {
  if (!user()) {
    if (backendAvailable) return authPage(false);
    if (tab === "saved") {
      const items = saved().map(propertyById).filter(Boolean);
      return `${header(true)}<main class="shell" style="padding-block:46px 90px"><div class="page-heading"><span class="eyebrow">Your shortlist</span><h1>Saved Properties</h1><p>Saved on this device only.</p></div>${items.length ? `<div class="property-grid" style="margin-top:30px">${items.map(card).join("")}</div>` : `<div class="empty-state"><h2>No saved properties yet</h2><p>Save a property to keep it on this device.</p><a class="button" href="#properties">Explore Properties</a></div>`}</main>${footer()}`;
    }
    return staticUnavailable("Account features");
  }
  const currentUser = user();
  const nav = [["overview", "Overview"], ["properties", "My Properties"], ["saved", "Saved Properties"], ["reservations", "Reservations"], ["payments", "Payments"], ["documents", "Documents"], ["profile", "Profile"], ["settings", "Settings"]];
  let content = "";
  if (tab === "saved") {
    const items = saved().map(propertyById).filter(Boolean);
    content = `<h1>My Saved Properties</h1>${items.length ? `<div class="saved-grid">${items.map(card).join("")}</div>` : `<div class="empty-state"><h2>Your saved properties will be here</h2><p>Keep the places you love close at hand.</p><a class="button" href="#properties">Explore Properties</a></div>`}`;
  } else if (tab === "reservations" || tab === "payments" || tab === "documents") {
    const entries = reservations();
    content = `<h1>${tab === "reservations" ? "Reservations" : tab === "payments" ? "Payment History" : "Documents"}</h1>${tab === "documents" ? `<div class="empty-state"><h2>No documents available</h2><p>Documents will appear here when they have been issued for a transaction.</p></div>` : entries.length ? `<div class="table-wrap"><table><thead><tr><th>Property</th><th>Amount</th><th>Date</th><th>Status</th>${tab === "payments" ? "<th>Receipt</th>" : ""}</tr></thead><tbody>${entries.map(item => `<tr><td>${item.name}</td><td>${money(item.amount)}</td><td>${item.date}</td><td>${item.status}</td>${tab === "payments" ? `<td><button class="text-link" data-action="receipt" data-id="${item.id}">View receipt</button></td>` : ""}</tr>`).join("")}</tbody></table></div>` : `<div class="empty-state"><h2>No ${tab} yet</h2><p>Your property activity will be listed here.</p><a class="button" href="#properties">Explore Properties</a></div>`}`;
  } else if (tab === "profile" || tab === "settings") {
    content = `<h1>${tab === "profile" ? "Profile" : "Settings"}</h1><div class="form-card" style="margin:0"><p>${escapeHtml(currentUser.first)} ${escapeHtml(currentUser.last)}<br>${escapeHtml(currentUser.email)}<br>${escapeHtml(currentUser.phone || "")}</p><button class="button button-light" data-action="logout">Sign Out</button></div>`;
  } else if (tab === "properties") {
    content = `<h1>My Properties</h1><div class="empty-state"><h2>No listed properties</h2><p>Contact our team to discuss listing a property with LE SENEST.</p><a class="button" href="#contact">Contact Us</a></div>`;
  } else {
    const entries = reservations();
    const totalPaid = entries.filter(item => item.status === "success").reduce((sum, item) => sum + item.amount, 0);
    content = `<h1>Welcome back, ${escapeHtml(currentUser.first)}</h1><div class="stats-grid"><div class="stat"><span>Saved Properties</span><strong>${saved().length}</strong></div><div class="stat"><span>Active Reservations</span><strong>${entries.filter(item => item.status === "pending").length}</strong></div><div class="stat"><span>Properties Purchased</span><strong>${entries.filter(item => item.purpose === "purchase" && item.status === "success").length}</strong></div><div class="stat"><span>Total Paid</span><strong>${money(totalPaid)}</strong></div></div><h2 class="serif" style="font-size:24px;font-weight:400">Recent activity</h2>${entries.length ? `<div class="table-wrap"><table><thead><tr><th>Property</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead><tbody>${entries.slice(0, 5).map(item => `<tr><td>${escapeHtml(item.name)}</td><td>${money(item.amount)}</td><td>${new Date(item.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</td><td>${escapeHtml(item.status)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">Your reservations and purchase requests will appear here.</p>`}`;
  }
  return `${header(true)}<main class="dashboard"><aside class="dash-side"><h2>My Account</h2><nav class="dash-nav">${nav.map(([id, label]) => `<a class="${tab === id ? "active" : ""}" href="#dashboard/${id}">${label}</a>`).join("")}<a href="#" data-action="logout">Logout</a></nav></aside><section class="dash-main">${content}</section></main>${footer()}`;
}
function checkout(id, purchase = false) {
  const property = propertyById(id);
  if (!property) return `${header(true)}<main class="form-page"><div class="empty-state"><h2>Property not found</h2><a href="#properties" class="button">Browse Properties</a></div></main>${footer()}`;
  return `${header(true)}<main class="form-page"><form class="form-card" id="checkout-form" data-id="${id}" data-purchase="${purchase}"><span class="eyebrow">${purchase ? "Purchase request" : "Property reservation"}</span><h1>${purchase ? "Make a Purchase Request" : `Reserve ${property.name}`}</h1><p>${property.name} · ${property.location}</p><div class="notice"><strong>Property price:</strong> ${money(property.price)}<br><strong>${purchase ? "Purchase amount:" : "Reservation amount:"}</strong> ${money(purchase ? property.price : 5000000)}</div><div class="form-grid" style="margin-top:18px"><div class="field wide"><label>Full Name</label><input name="name" required value="${user() ? `${user().first} ${user().last}` : ""}"></div><div class="field"><label>Email</label><input name="email" type="email" required value="${user()?.email || ""}"></div><div class="field"><label>Phone</label><input name="phone" type="tel" required value="${user()?.phone || ""}"></div></div><p class="notice" style="margin-top:15px">Secure payment is handled by Paystack. Card or bank details are never entered on this site. Property ownership still requires a separate legal and documentation process.</p><button class="button button-gold form-submit">Continue to Secure Payment</button></form></main>${footer()}`;
}
function admin() {
  if (!user() || user().role !== "admin") return `${header(true)}<main class="form-page"><div class="empty-state"><h2>Admin access required</h2><p>This area is restricted to authorized administrators.</p><a class="button" href="#login">Sign In</a></div></main>${footer()}`;
  const listing = adminOverview?.properties || [];
  return `${header(true)}<main class="shell" style="padding-block:46px 90px"><div class="section-head"><div><span class="eyebrow">Operations</span><h1 class="serif" style="font-size:40px;margin:8px 0">Admin Dashboard</h1><p>Server-verified account and payment overview.</p></div><a class="text-link" href="#home">Return to site</a></div><div class="stats-grid"><div class="stat"><span>Total Properties</span><strong>${adminOverview?.propertyCount ?? "..."}</strong></div><div class="stat"><span>Registered Customers</span><strong>${adminOverview?.userCount ?? "..."}</strong></div><div class="stat"><span>Payments</span><strong>${adminOverview?.paymentCount ?? "..."}</strong></div><div class="stat"><span>Verified Revenue</span><strong>${money(adminOverview?.revenue || 0)}</strong></div></div><h2 class="serif" style="font-size:26px;font-weight:600">Property availability</h2><div class="table-wrap"><table><thead><tr><th>Property</th><th>Price</th><th>Status</th></tr></thead><tbody>${listing.map(item => `<tr><td>${escapeHtml(item.name)}</td><td>${money(item.price)}</td><td><select data-status="${escapeHtml(item.id)}"><option ${item.status === "For Sale" ? "selected" : ""}>For Sale</option><option ${item.status === "Reserved" ? "selected" : ""}>Reserved</option><option ${item.status === "Sold" ? "selected" : ""}>Sold</option></select></td></tr>`).join("")}</tbody></table></div></main>${footer()}`;
}
function render() {
  const { page, id, tab } = route();
  const sectionAnchors = new Set(["developments", "investments", "about", "contact-form"]);
  const routes = { home, properties: marketplace, login: () => authPage(false), signup: () => authPage(true), dashboard: () => dashboard(tab), checkout: () => checkout(id), purchase: () => checkout(id, true), admin };
  if (!backendAvailable && ["login", "signup", "checkout", "purchase", "admin"].includes(page)) {
    app.innerHTML = staticUnavailable(page === "login" || page === "signup" ? "Account access" : page === "admin" ? "Admin tools" : "Reservations and payments");
    window.scrollTo(0, 0);
    return;
  }
  if (page === "property") { const item = propertyById(id); app.innerHTML = item ? detail(item) : `${header(true)}<main class="form-page"><div class="empty-state"><h2>Property not found</h2><a href="#properties" class="button">Browse Properties</a></div></main>${footer()}`; }
  else if (sectionAnchors.has(page)) app.innerHTML = home();
  else app.innerHTML = (routes[page] || home)();
  if (page === "contact") app.innerHTML = `${header(true)}<main><section class="page-top"><div class="shell page-heading"><span class="eyebrow">Start a conversation</span><h1>Let's Find Your Next Property.</h1><p>Lagos, Nigeria · <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> · <a href="https://wa.me/${CONTACT_WHATSAPP}" target="_blank" rel="noopener">+234 802 591 7506</a></p></div></section><section class="section shell">${contactForm()}</section></main>${footer()}`;
  if (sectionAnchors.has(page)) {
    requestAnimationFrame(() => document.getElementById(page)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    return;
  }
  window.scrollTo(0, 0);
}
function staticUnavailable(feature) {
  return `${header(true)}<main class="form-page"><div class="empty-state"><span class="eyebrow">Static preview</span><h1>${feature} unavailable</h1><p>This GitHub Pages preview has no application server. Contact LE SENEST directly for assistance.</p><a class="button button-gold" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("LE SENEST enquiry")}">Contact LE SENEST</a><p style="margin-top:12px"><a class="text-link" href="#properties">Browse properties</a></p></div></main>${footer()}`;
}
function toast(message) {
  document.querySelector(".toast")?.remove();
  const element = document.createElement("div"); element.className = "toast"; element.textContent = message; document.body.append(element);
  setTimeout(() => element.remove(), 2800);
}
function persist(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function explainApiError(error, action) {
  if (error instanceof TypeError && /fetch|network/i.test(error.message)) {
    return `Can't reach the ${action} server. Keep python server.py running and open the site at http://localhost:8000.`;
  }
  return error.message || `Could not ${action}. Please try again.`;
}
async function apiFetch(url, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.method && options.method !== "GET" && csrfToken) headers.set("X-CSRF-Token", csrfToken);
  return fetch(url, { credentials: "same-origin", ...options, headers });
}

async function handlePaymentReturn() {
  if (!backendAvailable) return;
  const query = new URLSearchParams(location.search);
  const reference = query.get("reference") || query.get("trxref");
  if (query.get("payment") !== "return" || !reference) return;
  history.replaceState(null, "", location.pathname);
  try {
    const response = await apiFetch(`/api/payments/verify?reference=${encodeURIComponent(reference)}`);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not verify payment");
    const status = result.status === "success" ? "Successful" : result.status === "failed" ? "Failed" : "Pending Payment";
    const historyResponse = await apiFetch("/api/payments");
    if (historyResponse.ok) paymentHistory = (await historyResponse.json()).payments;
    location.hash = "dashboard/payments";
    toast(status === "Successful" ? "Payment verified successfully" : `Payment status: ${status}`);
  } catch (error) {
    location.hash = "dashboard/payments";
    toast(error.message || "Payment verification failed. Contact support with your reference.");
  }
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-action]");
  if (!control) return;
  const { action, id } = control.dataset;
  if (action === "menu") document.querySelector("#nav-links")?.classList.toggle("open");
  if (action === "toggle-password") {
    const input = document.getElementById(control.dataset.target);
    if (input) {
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      control.textContent = reveal ? "Hide" : "Show";
      control.setAttribute("aria-pressed", String(reveal));
      control.setAttribute("aria-label", `${reveal ? "Hide" : "Show"} ${input.name === "confirm" ? "confirmation" : "password"}`);
    }
  }
  if (action === "save") {
    let current = saved();
    current = current.includes(id) ? current.filter(item => item !== id) : [...current, id];
    persist("senest.saved", current); render(); toast(current.includes(id) ? "Property saved" : "Removed from saved properties");
  }
  if (action === "reserve") { location.hash = `checkout/${id}`; }
  if (action === "purchase") { location.hash = `purchase/${id}`; }
  if (action === "logout") {
    apiFetch("/api/auth/logout", { method: "POST" }).finally(() => {
      activeUser = null; csrfToken = null; location.hash = "home"; render(); toast("You have signed out");
    });
  }
  if (action === "clear-filters") { filters = { location: "", type: "", min: "", max: "", beds: "", baths: "", status: "", sort: "featured" }; render(); }
  if (action === "delete-property") { persist("senest.customProperties", readStore("senest.customProperties", []).filter(item => item.id !== id)); render(); }
  if (action === "receipt") { toast("Demo receipt: no payment has been processed"); }
});

document.addEventListener("change", event => {
  const key = event.target.dataset.filter;
  if (key) {
    filters[key] = event.target.value;
    if (key === "type" && location.hash.includes("?type=")) {
      history.replaceState(null, "", `${location.pathname}${location.search}#properties`);
    }
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  const id = event.target.dataset.status;
  if (id) {
    apiFetch("/api/admin/property-status", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ propertyId: id, status: event.target.value })
    }).then(async response => {
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update property");
      toast("Property status updated");
      return loadAdminOverview();
    }).catch(error => { toast(error.message); render(); });
  }
});

document.addEventListener("submit", async event => {
  const form = event.target;
  event.preventDefault();
  if (form.id === "hero-search") {
    const data = new FormData(form);
    filters = { ...filters, location: data.get("location"), type: data.get("type"), max: data.get("max"), beds: data.get("beds") };
    location.hash = "properties";
  }
  if (form.id === "signup-form") {
    const data = new FormData(form);
    if (data.get("password") !== data.get("confirm")) { toast("Passwords do not match"); return; }
    try {
      const response = await apiFetch("/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not create account");
      activeUser = result.user; csrfToken = result.csrfToken; location.hash = "dashboard"; toast("Account created");
    } catch (error) { toast(explainApiError(error, "create your account")); }
  }
  if (form.id === "login-form") {
    const data = new FormData(form);
    try {
      const response = await apiFetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Email or password is incorrect");
      activeUser = result.user; csrfToken = result.csrfToken; location.hash = "dashboard"; toast("Welcome back");
    } catch (error) { toast(explainApiError(error, "sign-in")); }
  }
  if (form.id === "checkout-form") {
    const data = new FormData(form), button = form.querySelector("button[type='submit'], button:not([type])");
    button.disabled = true;
    button.textContent = "Connecting to Paystack...";
    try {
      const response = await apiFetch("/api/payments/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: form.dataset.id,
          purpose: form.dataset.purchase === "true" ? "purchase" : "reservation",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone")
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not start payment");
      location.assign(result.authorizationUrl);
    } catch (error) {
      button.disabled = false;
      button.textContent = "Continue to Secure Payment";
      toast(explainApiError(error, "payment"));
    }
  }
  if (form.id === "admin-add") {
    toast("Property creation requires the authorized server admin workflow");
  }
  if (form.id === "contact-form-submit") {
    if (backendAvailable) {
      toast("Enquiry noted in this demo. Connect a backend to receive submissions.");
    } else {
      const details = Object.fromEntries(new FormData(form));
      const body = [
        `Name: ${details.name}`,
        `Email: ${details.email}`,
        `Phone: ${details.phone || "Not provided"}`,
        `Property: ${details.property || "Not specified"}`,
        "",
        details.message
      ].join("\n");
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("LE SENEST property enquiry")}&body=${encodeURIComponent(body)}`;
      toast("Your email app will open with your enquiry.");
    }
    form.reset();
  }
});

window.addEventListener("hashchange", () => {
  render();
  if (route().page === "admin") loadAdminOverview().catch(error => toast(error.message));
});
async function loadAdminOverview() {
  if (user()?.role !== "admin") return;
  const response = await apiFetch("/api/admin/overview");
  if (!response.ok) throw new Error("Could not load admin data");
  adminOverview = await response.json();
  if (route().page === "admin") render();
}
async function startApp() {
  try {
    const response = await fetch("/api/auth/session", { credentials: "same-origin" });
    if (response.status === 404 && !response.headers.get("content-type")?.includes("application/json")) {
      backendAvailable = false;
    } else {
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load the site session");
      backendAvailable = true;
      activeUser = result.user;
      csrfToken = result.csrfToken;
      if (activeUser) {
        const paymentResponse = await apiFetch("/api/payments");
        if (paymentResponse.ok) paymentHistory = (await paymentResponse.json()).payments;
        if (activeUser.role === "admin") await loadAdminOverview();
      }
    }
  } catch (error) {
    activeUser = null; csrfToken = null; backendAvailable = false;
    toast(explainApiError(error, "start the site"));
  }
  render();
  if (backendAvailable) handlePaymentReturn();
}
startApp();