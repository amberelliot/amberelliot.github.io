/* ==========================================================
   Life photos — drop your own photos into /images and edit below.
   ========================================================== */
const PHOTOS = [
  { src: "images/beidaihe-2025-1.jpg", en: "Shadows by the sea, roller skating in Beidaihe", zh: "北戴河轮滑 · 海边的影子", meta: "2025.05" },
  { src: "images/beidaihe-2025-2.jpg", en: "Skating under the streetlights, Beidaihe", zh: "北戴河轮滑 · 路灯下", meta: "2025.05", pos: "center 60%" },
  { src: "images/cfa-wkw-2025.jpg",    en: "Wong Kar-wai exhibition, Film Archive", zh: "资料馆 · 王家卫电影展", meta: "2025.06" },
  { src: "images/shenzhen-2026.jpg",   en: "Sunset over Shenzhen Bay", zh: "深圳的晚霞", meta: "2026.08", pos: "center 35%" },
  { src: "images/tanzhesi-2026.jpg",   en: "Tanzhe Temple in autumn", zh: "潭柘寺", meta: "2026.10", pos: "center 40%" },
];

/* ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const base = root.dataset.base || "";
const isZh = root.dataset.lang === "zh";

// gallery
const gallery = $("#gallery");
PHOTOS.forEach((p, i) => {
  const fig = document.createElement("figure");
  fig.className = "photo reveal";
  fig.style.transitionDelay = `${(i % 3) * 0.08}s`;
  const caption = isZh ? p.zh : p.en;
  fig.innerHTML = `
    <div class="photo__img"><img src="${base + p.src}" alt="${caption}" loading="lazy"${p.pos ? ` style="object-position:${p.pos}"` : ""} /></div>
    <figcaption><span>${caption}</span><span class="mono">${p.meta}</span></figcaption>`;
  fig.addEventListener("click", () => openLightbox(p));
  gallery.appendChild(fig);
});

// lightbox
const lb = $("#lightbox");
function openLightbox(p) {
  $("img", lb).src = base + p.src;
  $("figcaption", lb).textContent = `${isZh ? p.zh : p.en} — ${p.meta}`;
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
}
function closeLightbox() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__close")) closeLightbox(); });
document.addEventListener("keydown", (e) => e.key === "Escape" && closeLightbox());
$$("[data-zoom]").forEach((el) => el.addEventListener("click", () => {
  const img = $("img", el);
  $("img", lb).src = img.src;
  $("figcaption", lb).textContent = img.alt;
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
}));

// theme
const themeBtn = $("#themeToggle");
const syncThemeIcon = () => (themeBtn.textContent = root.dataset.theme === "dark" ? "☀" : "☾");
if (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";
syncThemeIcon();
themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme); syncThemeIcon();
});

// reveal on scroll
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
$$(".reveal").forEach((el) => io.observe(el));

// nav state + active link
const nav = $(".nav");
const links = $$(".nav__links a");
const sections = links.map((a) => $(a.getAttribute("href")));
function onScroll() {
  nav.classList.toggle("scrolled", scrollY > 10);
  let cur = -1;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) cur = i; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = sections.length - 1;
  links.forEach((a, i) => a.classList.toggle("active", i === cur));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
