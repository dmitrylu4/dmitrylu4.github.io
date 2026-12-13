const params = new URLSearchParams(location.search);
const russian = params.get("lang") === "ru";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

if (russian) {
  document.documentElement.lang = "ru";
  document.title = "Дмитрий Луч · Designer | Product Builder";
  document.querySelector('meta[name="description"]').content =
    "Дмитрий Луч — дизайнер и Product Builder. Интерфейсы, айдентика и запуск продуктов.";
  document.querySelector(".Wordmark").setAttribute("aria-label", "LU4 — в начало страницы");
  document.querySelectorAll("[data-ru]").forEach(node => { node.textContent = node.dataset.ru; });
  document.querySelectorAll("[data-alt-ru]").forEach(node => { node.alt = node.dataset.altRu; });
  document.querySelector(".GraphLink").ariaLabel = "Открыть граф архива";
  document.querySelector(".Workflow").setAttribute("aria-label", "От идеи до запуска");
  const language = document.querySelector(".Language");
  language.href = "./";
  language.textContent = "EN";
  language.setAttribute("aria-label", "English");
  document.querySelectorAll(".ProjectLink, .Resume, .GraphLink").forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set("lang", "ru");
    link.href = url.href;
  });
}

// Sample the original LU4 paths on their 3 px grid so the resting mark stays exact.
const wordmark = document.querySelector(".Wordmark");
const logoSvg = wordmark.querySelector("svg");
let scattering = false;
function scatterLogo() {
  if (scattering || reducedMotion.matches) return;
  const pieces = [];
  const paths = [...logoSvg.querySelectorAll("path")];
  for (const path of paths) {
    const group = document.createElementNS(logoSvg.namespaceURI, "g");
    group.setAttribute("class", path.getAttribute("class") || "");
    for (let x = 0; x < 11; x++) {
      for (let y = 0; y < 5; y++) {
        if (!path.isPointInFill(new DOMPoint(x * 3 + 1.5, y * 3 + 1.5))) continue;
        const pixel = document.createElementNS(logoSvg.namespaceURI, "rect");
        pixel.setAttribute("x", x * 3);
        pixel.setAttribute("y", y * 3);
        pixel.setAttribute("width", 3);
        pixel.setAttribute("height", 3);
        group.append(pixel);
        pieces.push({ pixel, x, seed: x * 37 + y * 13 });
      }
    }
    logoSvg.append(group);
    path.style.opacity = "0";
  }
  scattering = true;
  const start = performance.now();
  function draw(now) {
    const elapsed = now - start;
    if (elapsed >= 1100 || reducedMotion.matches) {
      logoSvg.querySelectorAll("g").forEach(group => group.remove());
      paths.forEach(path => path.style.removeProperty("opacity"));
      scattering = false;
      return;
    }
    for (const { pixel, x, seed } of pieces) {
      const d = Math.max(0, 1 - Math.abs(elapsed - 430 - x * 24) / 430);
      const f = d * d * (3 - 2 * d);
      const dx = Math.round(f * 16 * Math.sin(seed));
      const dy = Math.round(f * 9 * Math.cos(seed * 7));
      pixel.setAttribute("transform", `translate(${dx} ${dy})`);
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
wordmark.addEventListener("pointerenter", event => {
  if (event.pointerType === "mouse" || event.pointerType === "pen") scatterLogo();
});
wordmark.addEventListener("focus", () => {
  if (wordmark.matches(":focus-visible")) scatterLogo();
});

const portrait = document.querySelector(".Portrait");
const workflow = document.querySelector(".Workflow");
const ideaTitle = workflow.querySelector(".StepTitle");
const mobileWorkflow = matchMedia("(max-width: 1099px)");
if (mobileWorkflow.matches && !params.has("still") && !reducedMotion.matches) {
  const cueObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < .55 || reducedMotion.matches || !mobileWorkflow.matches) return;
    workflow.classList.add("WorkflowCue");
    cueObserver.disconnect();
  }, { threshold: .55 });
  cueObserver.observe(workflow);
}
const portraitAlignment = new ResizeObserver(() => {
  const offset = ideaTitle.getBoundingClientRect().top - portrait.getBoundingClientRect().top;
  portrait.style.setProperty("--portrait-code-top", `${offset}px`);
});
portraitAlignment.observe(ideaTitle);
portraitAlignment.observe(portrait);
portraitAlignment.observe(document.querySelector(".Introduction"));
if (!params.has("still")) {
  import("./portrait.js?v=rim").then(({ mountPortrait }) => mountPortrait(portrait, reducedMotion));
  const codeTrack = portrait.querySelector(".PortraitCodeTrack");
  codeTrack.append(codeTrack.firstElementChild.cloneNode(true));
  const backdropObserver = new IntersectionObserver(([entry]) => {
    portrait.classList.toggle("PortraitCodeVisible", entry.isIntersecting);
  });
  backdropObserver.observe(portrait);
}

const panel = document.querySelector(".InstrumentPanel");
const hoverPointer = matchMedia("(hover: hover) and (pointer: fine)");

function scanExperience() {
  if (reducedMotion.matches || params.has("still")) return;
  panel.classList.add("ExperienceScan");
}

panel.addEventListener("pointerenter", event => {
  if (hoverPointer.matches && event.pointerType === "mouse") scanExperience();
});

panel.addEventListener("animationend", event => {
  if (event.animationName === "PanelProfileRight") panel.classList.remove("ExperienceScan");
});

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) panel.classList.remove("ExperienceScan");
});

let panelScanned = false;
if (!params.has("still")) {
  const panelObserver = new IntersectionObserver(([entry]) => {
    panel.classList.toggle("PanelVisible", entry.isIntersecting);
    if (!panelScanned && !hoverPointer.matches && entry.intersectionRatio >= .6) {
      panelScanned = true;
      scanExperience();
    }
  }, { threshold: [0, .6] });
  panelObserver.observe(panel);
}

// The small network leads directly to the interactive archive.
function mountGraphLink(link) {
  const edges = link.querySelector("path");
  const pulse = link.querySelector(".GraphPulse");
  const nodes = [...link.querySelectorAll("g rect, .GraphHub")].map(rect => {
    const radius = Number(rect.getAttribute("width")) / 2;
    return { rect, radius, x: Number(rect.getAttribute("x")) + radius,
      y: Number(rect.getAttribute("y")) + radius };
  });
  const route = [0, 1, 6, 0, 2, 6, 3, 4, 6, 5, 4];
  let visible = false, frame = 0, last = 0;
  function paint(time) {
    const positions = nodes.map(({rect, radius, x, y}, i) => {
      const amplitude = time && i !== 6 ? 2 : 0;
      const px = x + amplitude * Math.sin(time * .86 + i * 2);
      const py = y + amplitude * Math.sin(time * 1.15 + i * 3);
      rect.setAttribute("x", px - radius);
      rect.setAttribute("y", py - radius);
      return [px, py];
    });
    edges.setAttribute("d", "M" + route.map(i => positions[i].join(",")).join("L"));
    const step = (time * 1.65) % (route.length - 1);
    const index = Math.floor(step);
    const a = positions[route[index]], b = positions[route[index + 1]];
    const mix = step - index;
    pulse.setAttribute("x", a[0] + (b[0] - a[0]) * mix - 1.5);
    pulse.setAttribute("y", a[1] + (b[1] - a[1]) * mix - 1.5);
  }
  function tick(now) {
    if (now - last >= 1000 / 30) {
      paint(now / 1000);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    pulse.setAttribute("visibility", reducedMotion.matches ? "hidden" : "visible");
    if (reducedMotion.matches) paint(0);
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(link);
  reducedMotion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
}
mountGraphLink(document.querySelector(".GraphLink"));
