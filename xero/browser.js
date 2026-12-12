window.addEventListener("message", event => {
  if (event.data?.pluginMessage && (event.source !== window || event.origin !== location.origin)) event.stopImmediatePropagation();
}, true);

document.addEventListener("click", event => {
  const figmaControl = event.composedPath().some(node =>
    ["load", "download-figma", "close-plugin"].includes(node.id)
  );
  if (!figmaControl) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  document.querySelector("#status").textContent = "Это действие доступно в Figma. В браузере можно загрузить изображение и скачать оттиск.";
}, true);

window.addEventListener("DOMContentLoaded", () => {
  window.dispatchEvent(new MessageEvent("message", { source: window, origin: location.origin, data: {
    pluginMessage: {
      type: "initial-empty",
      message: "Настройте оттиск или загрузите своё изображение."
    }
  } }));
});
