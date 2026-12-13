(() => {
  const scriptUrl = document.currentScript.src;
  const hoverPointer = matchMedia("(hover: hover) and (pointer: fine)");
  const layer = document.createElement("div");
  layer.className = "CursorLayer";
  layer.setAttribute("aria-hidden", "true");
  const position = document.createElement("div");
  position.className = "CursorPosition";
  const corner = document.createElement("img");
  corner.className = "CursorCorner";
  corner.src = new URL("assets/Cursor.svg", scriptUrl).href;
  corner.width = 17;
  corner.height = 17;
  corner.alt = "";
  const pixel = document.createElement("span");
  pixel.className = "CursorPixel";
  position.append(corner, pixel);
  layer.append(position);
  document.body.append(layer);

  const root = document.documentElement;
  let cursorIdleTimer;
  document.addEventListener("pointermove", event => {
    if (!hoverPointer.matches || event.pointerType !== "mouse") return;
    const x = Math.round(event.clientX);
    const y = Math.round(event.clientY);
    root.style.setProperty("--cursor-x", `${x}px`);
    root.style.setProperty("--cursor-y", `${y}px`);
    // Preserve the flight distance while giving both axes the same offset.
    const drift = Math.hypot(x, y) * Math.SQRT1_2 / 2;
    root.style.setProperty("--cursor-drift", `${drift}px`);
    root.classList.remove("CursorIdle");
    if (!root.classList.contains("CursorActive") && parent !== window) {
      parent.postMessage({ type: "lu4-cursor-enter" }, location.origin);
    }
    root.classList.add("CursorActive");
    clearTimeout(cursorIdleTimer);
    cursorIdleTimer = setTimeout(() => root.classList.add("CursorIdle"), 160);
  }, { passive: true });

  function hideCursorPixel() {
    clearTimeout(cursorIdleTimer);
    root.classList.remove("CursorActive", "CursorIdle");
  }

  root.addEventListener("pointerleave", hideCursorPixel);
  window.addEventListener("blur", hideCursorPixel);
  hoverPointer.addEventListener("change", hideCursorPixel);
  window.addEventListener("message", event => {
    if (event.data?.type !== "lu4-cursor-enter") return;
    if ([...document.querySelectorAll("iframe")].some(frame =>
      frame.contentWindow === event.source &&
      (event.origin === location.origin || (
        event.origin === "null" && frame.classList.contains("XeroPlugin") &&
        frame.getAttribute("sandbox") === "allow-scripts allow-downloads" &&
        frame.src === new URL("xero/index.html?v=align-10&mode=case-flow", scriptUrl).href
      ))
    )) {
      hideCursorPixel();
    }
  });
})();
