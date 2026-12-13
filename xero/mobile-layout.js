(() => {
  const panel = document.querySelector(".MobileQuick");
  document.documentElement.classList.toggle("CaseDemo", new URLSearchParams(location.search).get("mode") === "case");
  const compact = matchMedia("(max-width:480px)");
  const play = document.querySelector("#play");
  const fields = ["mix", "scale", "contrast", "grain"].map(id => {
    const field = document.getElementById(id).closest("fig-field");
    const slot = document.createComment("desktop: " + id);
    field.before(slot);
    return { field, slot };
  });
  const arrange = () => {
    for (const { field, slot } of fields) {
      if (compact.matches && field.parentElement !== panel) panel.append(field);
      if (!compact.matches && field.parentElement === panel) slot.after(field);
    }
    if (/^(▶︎ Движение|Запустить движение)$/.test(play.textContent.trim())) {
      play.textContent = compact.matches ? "▶︎ Движение" : "Запустить движение";
    }
  };
  arrange();
  compact.addEventListener("change", arrange);
})();
