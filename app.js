import { inject } from "./vendor/vercel-analytics.mjs";
import { CHAPTERS, PAGES, GROUPS } from "./data.js";

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const pad = (n) => String(n).padStart(2, "0");
const TOTAL = PAGES.length;

/* ---------- 목록 만들기 ---------- */

const chapterButtons = CHAPTERS.map(({ title, page }) => {
  const button = el("button", { type: "button" }, title, el("span", {}, `${page}쪽`));
  button.addEventListener("click", () => {
    show(page);
    $("portfolio").scrollIntoView();
  });
  $("chapters").append(el("li", {}, button));
  return button;
});

const thumbs = PAGES.map((alt, i) => {
  const button = el("button", { type: "button", className: "thumb", ariaLabel: `${i + 1}쪽으로 이동` },
    el("img", { src: `portfolio/thumb-${pad(i + 1)}.webp`, width: 320, height: 180, alt: "" }));
  button.addEventListener("click", () => show(i + 1));
  $("thumbs").append(button);
  return button;
});

$("count").textContent = GROUPS.reduce((sum, g) => sum + g.items.filter((s) => s.url).length, 0) + "개";

const groupLinks = new Map();
for (const group of GROUPS) {
  const link = el("a", { href: `#${group.id}` }, group.title);
  groupLinks.set(group.id, link);
  $("index").append(
    el("dt", {}, link),
    el("dd", {}, ...group.items.map((s) => el("a", { href: `#s-${s.img}` }, s.url ? s.name : `${s.name} (제작 중)`))),
  );

  const cards = group.items.map((s) =>
    el(s.url ? "a" : "div", { className: "card", id: `s-${s.img}`, ...(s.url && { href: s.url, target: "_blank", rel: "noopener" }) },
      el("img", { loading: "lazy", width: 1280, height: 800, src: `services/${s.img}.webp`, alt: "" }),
      el("h3", {}, s.name, ...(s.url ? [] : [" ", el("span", { className: "wip" }, "제작 중")])),
      el("p", {}, s.desc)));
  const section = el("section", { id: group.id, className: `group ${group.tone}${cards.length === 3 ? " three" : ""}` },
    el("h2", {}, group.title),
    el("div", { className: "cards" }, ...cards));
  $("services").append(section);
}

// 지금 보고 있는 묶음을 왼쪽 메뉴에 표시
const spy = new IntersectionObserver((entries) => {
  for (const e of entries) groupLinks.get(e.target.id)?.setAttribute("aria-current", e.isIntersecting);
}, { rootMargin: "-30% 0px -70% 0px" });
document.querySelectorAll(".group").forEach((s) => spy.observe(s));

/* ---------- 포트폴리오 넘겨 보기 ---------- */

const small = matchMedia("(max-width: 899px)");
const spread = matchMedia("(min-width: 1500px) and (min-aspect-ratio: 23/10)");
const viewer = $("viewer");
let current = 1;

const src = (n) => `portfolio/page-${pad(n)}${small.matches && !viewer.open ? "-m" : ""}.webp`;
const put = (img, n) => {
  if (img.getAttribute("src") !== src(n)) img.src = src(n);
  img.alt = `${n}쪽. ${PAGES[n - 1]}`;
};

function show(n) {
  const last = spread.matches && !viewer.open ? TOTAL - 1 : TOTAL;
  current = Math.min(last, Math.max(1, n));
  put($("slideA"), current);
  if (spread.matches) put($("slideB"), Math.min(TOTAL, current + 1));
  if (viewer.open) put($("slideFull"), current);

  const text = `${current} / ${TOTAL}`;
  $("label").textContent = $("fullLabel").textContent = text;
  $("prev").disabled = $("fullPrev").disabled = current === 1;
  $("next").disabled = $("fullNext").disabled = current === last;

  thumbs.forEach((b, i) => b.setAttribute("aria-current",
    i + 1 === current || (spread.matches && i === current)));
  const chapter = CHAPTERS.findLastIndex((c) => c.page <= current);
  chapterButtons.forEach((b, i) => b.setAttribute("aria-current", i === chapter));

  if (current < last) new Image().src = src(current + 1);
}
const step = (d) => show(current + d);

$("prev").onclick = $("fullPrev").onclick = () => step(-1);
$("next").onclick = $("fullNext").onclick = () => step(1);
$("open").onclick = () => { viewer.showModal(); show(current); };
$("close").onclick = () => viewer.close();
viewer.addEventListener("close", () => show(current));
small.addEventListener("change", () => show(current));
spread.addEventListener("change", () => show(current));

// 왼쪽 3분의 1을 누르면 이전, 나머지는 다음. 손가락으로 밀어도 넘어갑니다.
for (const area of [$("slides"), $("slideFull")]) {
  let startX = null;
  let swiped = false;
  area.addEventListener("click", (e) => {
    if (swiped) { swiped = false; return; }
    const box = area.getBoundingClientRect();
    step(e.clientX - box.left < box.width / 3 ? -1 : 1);
  });
  area.addEventListener("touchstart", (e) => {
    swiped = false;
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, { passive: true });
  area.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) { swiped = true; step(dx < 0 ? 1 : -1); }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const onStage = viewer.open || $("portfolio").getBoundingClientRect().bottom > innerHeight / 2;
  if (!onStage) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

show(1);

// Vercel Web Analytics (@vercel/analytics)
inject();
