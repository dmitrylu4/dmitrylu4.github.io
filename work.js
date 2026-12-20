const kopitronMedia = [
  "59681d257546997.6adc9f5022e00.png",
  "afc229257546997.6adc9f502259d.png",
  "64c177257546997.6adca4d536d4e.png",
  "9e259d257546997.6adca4d538129.png",
  "7c923d257546997.6adca4d537a14.png",
  "0a51de257546997.6adca4d5369ba.png",
  "2ce472257546997.6adca4d537da4.png",
  "994077257546997.6adca4d535cc8.png",
  "ccc830257546997.6adca4d53769e.png",
  "ac3b8e257546997.6adca4d536624.png",
  1239063365,
  "a67813257546997.6adcb44ba4366.png",
  1239067457,
  "d22c12257546997.6adcb44ba3992.png",
  "7692bf257546997.6adcb44ba6e08.png",
  1239068991,
  "31e2bd257546997.6adcb44ba5150.png",
  "e63f68257546997.6adcb44ba6a81.png",
  "b25555257546997.6adcb44ba54b5.png",
  1239069383,
  "810718257546997.6adcb44ba5ee6.png",
  "b87d06257546997.6adcb44ba74e2.png",
  1239071122,
  "242b0f257546997.6adcb44ba7172.png",
  "3a9c58257546997.6adcb44ba5b8a.png",
  "474dd9257546997.6adcb44ba4dbf.png",
  "a8e455257546997.6ae0af699b0d1.png",
  "4895f4257546997.6adcb44ba48c1.png",
  1239072151,
  "059dc9257546997.6adcb44ba3f9c.png",
  "979a02257546997.6adcb44ba5834.png",
  "48a326257546997.6adcb44ba626a.png",
  "d95e03257546997.6ae0adef6521a.png",
  1239072874,
];

const humiMedia = [
  1232772223,
  "e37ad2256266543.6ac65f7c582a4.webp",
  "f9b138256266543.6ac65f7c54ba6.webp",
  "142a0c256266543.6ac65f7c57d80.webp",
  1233750521,
  "21b68c256266543.6ac65f7c5786a.webp",
  "089131256266543.6ac65f7c56f20.webp",
  "4afd0a256266543.6ad9bee75de02.webp",
  1233751481,
  "a91a5a256266543.6ac65f7c587f2.webp",
  1233751883,
  "34eb23256266543.6ac65f7c54619.webp",
  "8d08c6256266543.6ac65f7c56a5c.webp",
  1233752917,
  "7626a6256266543.6ac65f7c56538.webp",
  "8101d8256266543.6ac65f7c55b2b.webp",
  1233754028,
  "87b6d4256266543.6ac65f7c573c3.webp",
  "c3230d256266543.6ac65f7c56022.webp",
  "505a1c256266543.6ac65f7c55649.webp",
  1233754748,
];

const projects = {
  xero: {
    title: "XERO",
    summary: ["Плагин для имитации печати в Figma", "A print simulation plugin for Figma"],
    role: ["Дизайн и разработка", "Design and development"],
    result: ["Опубликован в Figma Community", "Published in Figma Community"],
    link: ["Открыть XERO в Figma Community", "Open XERO in Figma Community", "https://www.figma.com/community/generative-plugin/1703352624450145294/xero-print-distortion-lab"]
  },
  kopitron: {
    title: "KOPITRON",
    summary: ["Мини-приложение в Telegram для регулярных инвестиций", "A Telegram mini app for regular investing"],
    role: ["Исследование, продуктовый дизайн и разработка MVP", "Research, product design and MVP development"],
    result: ["Запустил приложение в Telegram. Напоминание ведёт к покупке в один свайп.", "Launched in Telegram. A reminder leads to a one-swipe purchase."],
    link: ["Открыть Копитрон в Telegram", "Open Kopitron in Telegram", "https://t.me/kopitronbot"]
  },
  humi: {
    conclusion: [
      [
        "За месяц я создал айдентику Humi, переработал интерфейс клиентского прототипа и собрал UI-кит.",
        "In one month, I created Humi’s visual identity, redesigned the interface of the client’s prototype, and built a UI kit."
      ],
      [
        "В Humi можно попросить о помощи или откликнуться на просьбу человека поблизости. За час помощи начисляется один токен. Его можно потратить, когда помощь понадобится тебе самому.",
        "In Humi, you can ask for help or respond to a request from someone nearby. An hour of helping earns one token. You can spend it when you need help yourself."
      ]
    ],
    title: "Humi",
    summary: ["Приложение для взаимопомощи", "An app for mutual aid"],
    role: ["Продуктовый дизайн и айдентика", "Product design and visual identity"],
    result: ["Создал фирменный стиль, интерфейс и UI-кит", "Created the visual identity, interface and UI kit"]
  },
  "the-missions": {
    title: "THE MISSION",
    summary: ["Приложение для закрытого сообщества предпринимателей", "An app for a private community of entrepreneurs"],
    role: ["Айдентика, продуктовый дизайн и прототипирование", "Visual identity, product design and prototyping"],
    result: ["Прототип взяли в разработку", "The prototype went into development"],
    conclusion: [[
      "За 10 рабочих дней я создал айдентику The Mission и собрал рабочий прототип. Команда взяла его в разработку и сейчас делает на его основе мини-приложение для Telegram.",
      "In 10 working days, I designed the visual identity for The Mission and built a working prototype. The team is now using it to develop a Telegram Mini App."
    ]],
    panels: [
      ["The Mission", "The Mission"],
      ["От знакомства к результату", "From introductions to outcomes"],
      ["Демо: от задачи до знакомства", "Demo: from task to introduction"],
      ["Анимация логотипа THE MISSION", "THE MISSION logo animation"],
      ["Каталог участников", "Member directory"],
      ["ИИ-подбор", "AI matching"],
      ["Профиль: контакт по согласию", "Profile: contact details by consent"],
      ["Заявка на вступление", "Membership application"],
      ["Что даёт сообщество", "Membership benefits"],
      ["Этапы сотрудничества", "Collaboration steps"],
      ["Состояния кнопок", "Button states"],
      ["139 экранов и состояний", "139 screens and states"],
      ["Архитектура приложения", "App architecture"],
      ["Эскизы знака", "Logo sketches"],
      ["Метафора стыковки", "Connecting shapes"],
      ["Знак и логотип", "Symbol and wordmark"],
      ["Графический язык", "Visual language"],
      ["Цвет и типографика", "Colour and typography"],
      ["Вход по приглашению", "Invitation screen"],
      ["Карточки участников", "Member stories"],
      ["Фирменный плакат", "Brand poster"],
      ["Люди способны на большее, когда находят друг друга", "People can achieve more when they find each other"]
    ]
  },
  archive: {
    title: ["Архив", "Archive"],
    summary: ["Айдентика, графика, эксперименты", "Identity, graphics, experiments"],
    media: [{ image: "xero.png", caption: ["Эксперимент с печатной фактурой · XERO", "Print texture experiment · XERO"] }]
  }
};

const params = new URLSearchParams(location.search);
const english = params.get("lang") !== "ru";
const translate = value => Array.isArray(value) ? value[Number(english)] : value;
const key = params.get("project");

// Project footage is an inline illustration, not a native full-screen player.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const caseClips = new Map();
const caseObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        const state = caseClips.get(entry.target);
        state.visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        syncCaseVideo(entry.target);
      }
    }, { threshold: [0, 0.25] })
  : null;

function playCaseVideo(video) {
  video.play().catch(() => {
    // Low Power Mode and some embedded browsers require a manual tap.
    caseClips.get(video).updateButton();
  });
}

function syncCaseVideo(video) {
  const state = caseClips.get(video);
  if (!state.visible || document.hidden || state.paused || (reducedMotion.matches && !state.enabled)) {
    video.pause();
  } else {
    playCaseVideo(video);
  }
}

function wrapCaseVideo(video) {
  video.controls = false;
  video.defaultMuted = video.muted = video.loop = video.playsInline = true;
  video.disablePictureInPicture = true;
  video.disableRemotePlayback = true;
  video.preload = video.poster ? "none" : "metadata";
  const wrap = document.createElement("div");
  wrap.className = "CaseMotion";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "CaseMotionToggle";
  const state = {
    visible: !caseObserver,
    paused: false,
    enabled: false,
    updateButton() {
      const idle = video.paused || video.ended;
      button.textContent = idle ? translate(["Включить анимацию", "Play animation"]) : translate(["Пауза", "Pause"]);
      button.setAttribute("aria-label", button.textContent + ": " + video.getAttribute("aria-label"));
    },
  };
  caseClips.set(video, state);
  button.onclick = () => {
    state.paused = !video.paused;
    state.enabled = !state.paused;
    if (state.paused) video.pause();
    else playCaseVideo(video);
    state.updateButton();
  };
  for (const event of ["play", "pause", "ended"]) video.addEventListener(event, state.updateButton);
  state.updateButton();
  wrap.append(video, button);
  if (caseObserver) caseObserver.observe(video);
  return wrap;
}

for (const target of [document, reducedMotion]) {
  target.addEventListener(target === document ? "visibilitychange" : "change", () => {
    for (const video of caseClips.keys()) syncCaseVideo(video);
  });
}

const kopitronSizes = {
  1239063365: [1400, 1232], 1239067457: [2800, 2128],
  1239068991: [2176, 2176], 1239069383: [2800, 1792],
  1239071122: [2800, 1792], 1239072151: [2800, 1792], 1239072874: [2176, 2176],
};

const project = Object.hasOwn(projects, key) ? projects[key] : null;
if (!english) {
  document.documentElement.lang = "ru";
  for (const back of document.querySelectorAll(".BackLink")) {
    back.href = "./?lang=ru";
    back.removeAttribute("aria-label");
    back.querySelector("span").textContent = "На главную";
  }
}
if (project) {
  document.title = `${translate(project.title)} · LU4`;
  document.querySelector(".WorkTitle").textContent = translate(project.title);
  document.querySelector(".WorkSummary").textContent = translate(project.summary);

  const notes = document.querySelector(".WorkNotes");
  if (project.role) {
    for (const [label, value] of [
      [["Роль", "Role"], project.role], [["Результат", "Outcome"], project.result]
    ]) {
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = translate(label);
      description.textContent = translate(value);
      notes.append(term, description);
    }
    notes.hidden = false;
  }

  for (const item of project.media ?? []) {
    const figure = document.createElement("figure");
    const caption = document.createElement("figcaption");
    const media = document.createElement(item.video ? "video" : "img");
    caption.textContent = translate(item.caption);
    if (item.video) {
      media.src = `assets/${item.video}`;
      media.poster = `assets/${item.poster}`;
      media.setAttribute("aria-label", caption.textContent);
    } else {
      media.src = `assets/${item.image}`;
      media.alt = caption.textContent;
      media.loading = "lazy";
    }
    figure.append(item.video ? wrapCaseVideo(media) : media, caption);
    document.querySelector(".WorkMedia").append(figure);
  }

  if (project.panels) {
    const gallery = document.querySelector(".WorkMedia");
    gallery.classList.add("MissionMedia");
    project.panels.forEach((label, index) => {
      const number = index + 1;
      const path = `assets/the-missions/v2/${String(number).padStart(2, "0")}`;
      const clips = { 3: "assets/the-missions/v2/demo.mp4", 4: "assets/the-missions/v2/logo.mp4", 13: "assets/the-missions/v2/architecture.mp4" };
      const clip = clips[number];
      const panel = document.createElement(clip ? "video" : "img");
      panel.width = 1080;
      panel.height = number === 4 ? 1370 : 1350;
      if (number === 4) panel.style.aspectRatio = "1080 / 1370";
      if (clip) {
        panel.poster = path + ".webp";
        panel.src = clip;
        panel.setAttribute("aria-label", translate(label));
      } else {
        panel.loading = index ? "lazy" : "eager";
        panel.alt = translate(label);
        panel.src = path + ".webp";
      }
      gallery.append(clip ? wrapCaseVideo(panel) : panel);
    });
  }

  if (key === "humi") {
    const gallery = document.querySelector(".WorkMedia");
    gallery.classList.add("KopitronMedia");
    for (const [index, item] of humiMedia.entries()) {
      if (typeof item === "string") {
        const image = document.createElement("img");
        image.src = `assets/humi/${item}`;
        image.alt = (english ? "Humi case study, panel " : "Кейс Humi, блок ") + (index + 1);
        image.loading = index === 1 ? "eager" : "lazy";
        gallery.append(image);
      } else {
        const player = document.createElement("iframe");
        player.src = `https://player.vimeo.com/video/${item}?badge=0&autopause=0&muted=1&autoplay=${reducedMotion.matches ? 0 : 1}&loop=1&controls=${reducedMotion.matches ? 1 : 0}&playsinline=1&dnt=1`;
        player.title = english ? "Humi animation" : "Анимация Humi";
        player.loading = "lazy";
        player.allow = "autoplay; fullscreen";
        player.allowFullscreen = true;
        gallery.append(player);
      }
    }
  }

  if (key === "kopitron") {
    const gallery = document.querySelector(".WorkMedia");
    gallery.classList.add("KopitronMedia");

    for (const [index, item] of kopitronMedia.entries()) {
      if (typeof item === "string") {
        const image = document.createElement("img");
        image.src = `assets/kopitron/${item}`;
        image.alt = (english ? "Kopitron case study, panel " : "Кейс Копитрона, блок ") + (index + 1);
        image.loading = index === 0 ? "eager" : "lazy";
        image.decoding = "async";
        gallery.append(image);
        continue;
      }

      const video = document.createElement("video");
      video.src = `assets/kopitron/${item}.mp4`;
      video.setAttribute("aria-label", english ? "Kopitron demo" : "Демонстрация Копитрона");
      [video.width, video.height] = kopitronSizes[item];
      video.poster = `assets/kopitron/${item}-poster.jpg`;
      gallery.append(wrapCaseVideo(video));
    }
  }

  if (key === "xero") {
    const title = document.querySelector(".WorkTitle");
    const icon = document.createElement("img");
    icon.src = "assets/xero-case-icon.png";
    icon.width = 48;
    icon.height = 48;
    icon.alt = "";
    title.classList.add("XeroTitle");
    title.prepend(icon);
    renderXeroStory(document.querySelector(".WorkMedia"));
  }

  if (project.conclusion) {
    const conclusion = document.createElement("div");
    conclusion.className = "WorkConclusion";
    for (const copy of project.conclusion) {
      const paragraph = document.createElement("p");
      paragraph.textContent = translate(copy);
      conclusion.append(paragraph);
    }
    document.querySelector(".WorkMedia").after(conclusion);
  }

  if (project.link) {
    const link = document.querySelector(".ExternalProjectLink");
    link.href = project.link[2];
    link.textContent = translate(project.link);
    link.hidden = false;
  }
} else {
  document.querySelector(".WorkTitle").textContent = english ? "Project unavailable" : "Проект не найден";
}


function renderXeroStory(media) {
  function section(title, text) {
    const block = document.createElement("section");
    const heading = document.createElement("h2");
    const description = document.createElement("p");
    block.className = "XeroSection";
    heading.textContent = translate(title);
    description.textContent = translate(text);
    block.append(heading, description);
    return block;
  }

  const story = document.createElement("div");
  story.className = "XeroStory";
  story.append(section(
    ["От одного овала к плагину", "From a single oval to a plugin"],
    ["Я начал с овала, чтобы понять, как зерно и линии ведут себя на границе света и тени. Из этого эксперимента вырос плагин с тремя фактурами: органическая печать, сбой ксерокса и лабиринт.",
      "I started with an oval to see how grain and lines behave where light meets shadow. That experiment became a plugin with three textures: organic print, copier glitch and labyrinth."]
  ));

  const plugin = document.createElement("iframe");
  plugin.className = "XeroPlugin";
  plugin.title = translate(["Интерфейс плагина XERO", "XERO plugin interface"]);
  plugin.setAttribute("lang", "ru");
  plugin.setAttribute("sandbox", "allow-scripts allow-downloads");
  const pluginUrl = new URL("xero/index.html?v=align-10&mode=case-flow", location.href);
  const mobileFlow = matchMedia("(max-width:528px)");
  function resizeXero(event) {
    // The sandboxed iframe has an opaque origin. Trust only this frame and a bounded height.
    if (!mobileFlow.matches || event.source !== plugin.contentWindow || event.origin !== "null" ||
      plugin.src !== pluginUrl.href || event.data?.type !== "lu4-xero-height") return;
    const h = event.data.height;
    if (Number.isFinite(h) && h >= 400 && h <= 10000) plugin.style.height = Math.ceil(h) + "px";
  }
  window.addEventListener("message", resizeXero);
  mobileFlow.addEventListener("change", () => {
    if (!mobileFlow.matches) plugin.style.removeProperty("height");
  });
  plugin.src = pluginUrl.href;
  media.replaceWith(plugin);

  const poster = section(
    ["XERO в графике", "XERO in graphic design"],
    ["Например, в афише оттиск может стать главным визуалом. Здесь он задаёт контраст с крупной типографикой, а короткая петля оживляет печатную фактуру.",
      "A print can become the main visual in a poster. Here it contrasts with the large type, while a short loop brings the print texture to life."]
  );
  const video = document.createElement("video");
  video.src = "assets/xero-poster.mp4";
  video.width = 1080;
  video.height = 1350;
  video.poster = "assets/xero-poster-cover.png";
  video.setAttribute("aria-label", translate(["Анимационная афиша XERO.EXE", "Animated XERO.EXE poster"]));
  poster.append(wrapCaseVideo(video));

  story.append(poster);
  plugin.after(story);
}
