const isRussian = new URLSearchParams(location.search).get("lang") === "ru";
if (isRussian) {
  document.documentElement.lang = "ru";
  document.title = "Резюме · Дмитрий Луч";
  document.querySelector(".BackLink").href = "./?lang=ru";
  document.querySelector(".CvDownload").href = "assets/resume/Dmitry-Luch-Resume-RU.pdf?v=balanced-copy-42";
  for (const element of document.querySelectorAll("[data-ru]")) {
    element.textContent = element.dataset.ru;
  }
}

