// ===== Business details: replace the placeholders with the real ones =====
const CONFIG = {
  name: "Zabwina Electricals",
  whatsapp: "254700000000",          // international format, no + or spaces
  phone: "+254700000000",
  phoneDisplay: "+254 700 000 000",
  email: "info@zabwina.co.ke",
};

// ===== Products: edit names, prices and images here (price: null = "Price on request") =====
const PRODUCTS = [
  { name: "Distribution Board (12-way)", cat: "Switchgear", price: 6500, img: "images/switchboard.jpg" },
  { name: "Circuit Breakers (MCB), set of 3", cat: "Switchgear", price: 2400, img: "images/breakers.jpg" },
  { name: "Solar Panel 450W Mono", cat: "Solar", price: 18500, img: "images/project-solar.jpg" },
  { name: "Hybrid Inverter 5kVA", cat: "Solar", price: null, img: "images/solar-install.jpg" },
  { name: "2-Bedroom House Wiring Kit", cat: "Kits", price: 38000, img: "images/installation.jpg" },
  { name: "Shop Solar Kit (1kW)", cat: "Kits", price: 95000, img: "images/solar.jpg" },
  { name: "Industrial Motor & Controls", cat: "Industrial", price: null, img: "images/industrial.jpg" },
  { name: "Armoured Cable 16mm² (per m)", cat: "Cables", price: 950, img: "images/powerlines.jpg" },
];

// ===== Estimator rates: HE should set these. Price per room in KES [low, high] =====
const RATES = {
  house: [18000, 25000],
  apartment: [15000, 20000],
  commercial: [25000, 35000],
  institution: [30000, 45000],
};
const PHASE_FACTOR = { single: 1, three: 1.25 };      // three-phase costs ~25% more
const FINISH_FACTOR = { standard: 1, premium: 1.4 };  // premium fittings ~40% more

// ---------------------------------------------------------------------------
const ksh = (n) => "KES " + Math.round(n).toLocaleString("en-KE");
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function setLink(a, href, newTab) {
  a.href = href;
  if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
}

// Contact links
$$(".js-whatsapp").forEach((a) => setLink(a, waLink(`Hello ${CONFIG.name}, I'd like to ask about your services.`), true));
$$(".js-emergency").forEach((a) => setLink(a, waLink("EMERGENCY: I have an urgent electrical fault at (location): "), true));
$$(".js-call").forEach((a) => setLink(a, "tel:" + CONFIG.phone));
$$(".js-phone-text").forEach((a) => (a.textContent = CONFIG.phoneDisplay));
$$(".js-email").forEach((a) => {
  setLink(a, "mailto:" + CONFIG.email);
  a.textContent = CONFIG.email;
});

// Maintenance plan buttons
$$(".js-plan").forEach((a) => {
  const plan = a.dataset.plan;
  setLink(a, waLink(`Hi, I'm interested in the ${plan} maintenance plan.\nBuilding type: \nLocation: `), true);
});

// Mobile menu
const menuBtn = $(".menu-btn");
const navLinks = $(".nav-links");
function closeMenu() {
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
}
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav")) closeMenu();
});

// Products catalogue
$("#product-grid").innerHTML = PRODUCTS.map((p) => {
  const priceText = p.price ? ksh(p.price) : "Price on request";
  const msg = p.price
    ? `Hi, I'd like to order: ${p.name}, ${ksh(p.price)}.\nQuantity: \nDelivery location: `
    : `Hi, please send me a quote for: ${p.name}.\nQuantity: \nLocation: `;
  return `
    <div class="product">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="product-body">
        <span class="cat">${p.cat}</span>
        <h4>${p.name}</h4>
        <div class="p-price">${priceText}</div>
        <a class="btn" href="${waLink(msg)}" target="_blank" rel="noopener">${p.price ? "Order on WhatsApp" : "Request a Quote"}</a>
      </div>
    </div>`;
}).join("");

// Cost estimator
const est = {
  type: $("#est-type"), rooms: $("#est-rooms"), phase: $("#est-phase"),
  finish: $("#est-finish"), result: $("#est-result"), wa: $("#est-whatsapp"),
};
function updateEstimate() {
  const rooms = Math.max(1, parseInt(est.rooms.value, 10) || 1);
  const f = PHASE_FACTOR[est.phase.value] * FINISH_FACTOR[est.finish.value];
  const [lo, hi] = RATES[est.type.value].map((r) => r * rooms * f);
  const range = `${ksh(lo)} – ${ksh(hi)}`;
  est.result.textContent = `Estimated cost: ${range}`;
  const t = (el) => el.options[el.selectedIndex].text;
  setLink(est.wa, waLink(
    `Hi, I used the cost estimator on your website.\n` +
    `Building: ${t(est.type)}, ${rooms} rooms\nSupply: ${t(est.phase)}\nFinish: ${t(est.finish)}\n` +
    `Estimate: ${range}\n\nI'd like an exact quote. My location: `
  ), true);
}
[est.type, est.phase, est.finish].forEach((el) => el.addEventListener("change", updateEstimate));
est.rooms.addEventListener("input", updateEstimate);
updateEstimate();

// Quote / maintenance form → WhatsApp (or email fallback)
const form = $("#request-form");
function formMessage() {
  const d = Object.fromEntries(new FormData(form));
  return (
    `New request: ${d.type}\n` +
    `Name: ${d.name}\nPhone: ${d.phone}\n` +
    (d.email ? `Email: ${d.email}\n` : "") +
    `Building: ${d.building}\nLocation: ${d.location}\n` +
    `Urgency: ${d.urgency}\n\n${d.details}`
  );
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  window.open(waLink(formMessage()), "_blank", "noopener");
});
$("#send-email").addEventListener("click", () => {
  if (!form.reportValidity()) return;
  const subject = "Website request: " + form.elements.type.value;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formMessage())}`;
});

$("#year").textContent = new Date().getFullYear();
