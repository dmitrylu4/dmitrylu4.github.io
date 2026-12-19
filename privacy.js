{
  const ru = new URLSearchParams(location.search).get("lang") === "ru";
  if (ru) {
    for (const link of document.querySelectorAll(".PrivacyLink")) {
      link.href = "privacy.html?lang=ru";
      link.textContent = "Конфиденциальность";
    }
    if (document.querySelector(".PrivacyPage")) {
      document.documentElement.lang = "ru";
      document.title = "Конфиденциальность · Дмитрий Луч";
      document.querySelectorAll(".PrivacyPage [lang]").forEach(node => {
        node.hidden = node.lang !== "ru";
      });
    }
  }
}
