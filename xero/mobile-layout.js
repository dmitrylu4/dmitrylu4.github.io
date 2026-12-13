(() => {
  const panel = document.querySelector(".MobileQuick");
  const compact = matchMedia("(max-width:480px)");
  const caseFlow = window !== parent && new URLSearchParams(location.search).get("mode") === "case-flow";
  const root = document.getElementById("plugin-root");
  const origin = location.origin;
  const play = document.querySelector("#play");
  const tabs = [...root.querySelectorAll(".control-tabs button")];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  function sectionDisclosure(section, label, className) {
    const slot = document.createComment("desktop: " + section.id);
    section.before(slot);
    const group = document.createElement("details");
    group.className = className;
    const summary = document.createElement("summary");
    const svgNS = "http://www.w3.org/2000/svg";
    const chevron = document.createElementNS(svgNS, "svg");
    chevron.setAttribute("viewBox", "0 0 16 16");
    chevron.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M3 6l5 5 5-5");
    chevron.append(path);
    summary.append(label, chevron);
    group.append(summary);
    return { section, slot, group };
  }
  const motion = sectionDisclosure(document.getElementById("panel-video"), "Настройки движения", "FlowMotion");
  const output = sectionDisclosure(document.getElementById("panel-output"), "Настройки вывода", "FlowOutput");
  const actions = document.getElementById("shuffle").closest(".row");
  const actionsSlot = document.createComment("desktop: texture actions");
  actions.before(actionsSlot);
  const textureBody = document.querySelector("#panel-texture .settings-group-body");
  const sectionNames = ["Фактура и ось", "Движение оттиска", "Сохранить оттиск"];
  const groups = [...root.querySelectorAll(".settings-group")].map(group => [group, group.open]);
  const fields = ["mix", "scale", "contrast", "grain"].map(id => {
    const field = document.getElementById(id).closest("fig-field");
    const slot = document.createComment("desktop: " + id);
    field.before(slot);
    return { field, slot };
  });
  // Keep the native input for taps and keyboard. Track touch drags explicitly
  // so an embedded browser cannot reduce the control to tap-to-seek.
  let drag = null;
  const touchById = (list, id) => Array.from(list).find(touch => touch.identifier === id);
  function setRangeFromTouch(state, x) {
    const { range, rail } = state;
    if (range.disabled || !range.isConnected || rail.width <= 0) return;
    const inset = Math.min(7, rail.width / 8);
    const fraction = Math.max(0, Math.min(1, (x - rail.left - inset) / (rail.width - inset * 2)));
    const min = Number(range.min), max = Number(range.max);
    const value = min + fraction * (max - min);
    const before = range.value;
    range.valueAsNumber = value;
    if (range.value !== before) range.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function finishRangeDrag(event) {
    if (!drag) return;
    const touch = event && touchById(event.changedTouches, drag.id);
    if (event && !touch) return;
    const state = drag;
    drag = null;
    if (state.axis !== "horizontal" || !state.range.isConnected) return;
    if (event?.type === "touchend") {
      if (event.cancelable) event.preventDefault();
      setRangeFromTouch(state, touch.clientX);
    }
    state.range.dispatchEvent(new Event("change", { bubbles: true }));
  }
  root.addEventListener("touchstart", event => {
    if (!compact.matches || event.touches.length !== 1) {
      finishRangeDrag();
      return;
    }
    const range = event.target.closest?.("fig-slider input[type=range]");
    if (!range || range.disabled) return;
    const t = event.changedTouches[0];
    drag = { id: t.identifier, x: t.clientX, y: t.clientY,
      range, rail: range.getBoundingClientRect(), axis: null };
  }, {capture: true, passive: true});
  root.addEventListener("touchmove", event => {
    if (!drag) return;
    if (!compact.matches || event.touches.length !== 1) {
      finishRangeDrag();
      return;
    }
    const t = touchById(event.changedTouches, drag.id);
    if (!t) return;
    if (!drag.axis) {
      const dx = Math.abs(t.clientX - drag.x), dy = Math.abs(t.clientY - drag.y);
      if (Math.max(dx, dy) < 6) return;
      drag.axis = dx > dy ? "horizontal" : "vertical";
    }
    if (drag.axis !== "horizontal") return;
    if (event.cancelable) event.preventDefault();
    setRangeFromTouch(drag, t.clientX);
  }, {capture: true, passive: false});
  root.addEventListener("touchend", finishRangeDrag, {capture: true, passive: false});
  root.addEventListener("touchcancel", finishRangeDrag, {capture: true, passive: true});

  let heightSent;
  function notifyHeight() {
    if (!caseFlow || !compact.matches) return;
    const height = Math.ceil(root.getBoundingClientRect().height);
    if (height === heightSent || height < 400) return;
    heightSent = height;
    parent.postMessage({type: "lu4-xero-height", height}, origin);
  }
  const arrange = () => {
    const expanded = caseFlow && compact.matches;
    document.documentElement.classList.toggle("CaseFlow", expanded);
    for (const { field, slot } of fields) {
      if (compact.matches && field.parentElement !== panel) panel.append(field);
      if (!compact.matches && field.parentElement === panel) slot.after(field);
    }
    if (caseFlow) {
      for (const {section, slot, group} of [motion, output]) {
        if (expanded && section.parentElement !== group) {
          slot.after(group);
          group.append(section);
        } else if (!expanded && section.parentElement === group) {
          slot.after(section);
          group.remove();
        }
      }
      if (expanded && actions.parentElement !== textureBody) textureBody.append(actions);
      if (!expanded && actions.parentElement === textureBody) actionsSlot.after(actions);
      panels.forEach((section, i) => {
        section.hidden = !expanded && tabs[i].getAttribute("aria-selected") !== "true";
        if (expanded) {
          section.removeAttribute("role");
          section.removeAttribute("aria-labelledby");
          section.setAttribute("aria-label", sectionNames[i]);
        } else {
          section.setAttribute("role", "tabpanel");
          section.setAttribute("aria-labelledby", tabs[i].id);
          section.removeAttribute("aria-label");
        }
      });
      for (const [group, initial] of groups) group.open = !expanded && initial;
    }
    if (/^(▶︎ Движение|Запустить движение)$/.test(play.textContent.trim())) {
      play.textContent = compact.matches ? "▶︎ Движение" : "Запустить движение";
    }
    heightSent = undefined;
    requestAnimationFrame(notifyHeight);
  };
  arrange();
  compact.addEventListener("change", arrange);
  if (caseFlow) new ResizeObserver(notifyHeight).observe(root);
})();
