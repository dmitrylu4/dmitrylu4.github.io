(() => {
  const panel = document.querySelector(".MobileQuick");
  const compact = matchMedia("(max-width:480px)");
  const caseFlow = window !== parent && new URLSearchParams(location.search).get("mode") === "case-flow";
  const root = document.getElementById("plugin-root");
  const origin = location.origin;
  const play = document.querySelector("#play");
  const tabs = [...root.querySelectorAll(".control-tabs button")];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  const output = document.getElementById("panel-output");
  const outputSlot = document.createComment("desktop: panel-output");
  output.before(outputSlot);
  const outputGroup = document.createElement("details");
  outputGroup.className = "FlowOutput";
  const outputSummary = document.createElement("summary");
  outputSummary.textContent = "Настройки вывода";
  outputGroup.append(outputSummary);
  const sectionNames = ["Фактура и ось", "Движение оттиска", "Сохранить оттиск"];
  const groups = [...root.querySelectorAll(".settings-group")].map(group => [group, group.open]);
  const fields = ["mix", "scale", "contrast", "grain"].map(id => {
    const field = document.getElementById(id).closest("fig-field");
    const slot = document.createComment("desktop: " + id);
    field.before(slot);
    return { field, slot };
  });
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
      if (expanded && output.parentElement !== outputGroup) {
        outputSlot.after(outputGroup);
        outputGroup.append(output);
      } else if (!expanded && output.parentElement === outputGroup) {
        outputSlot.after(output);
        outputGroup.remove();
      }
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
      for (const [group, initial] of groups) group.open = expanded || initial;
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
